import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { discoverMovies, getMovieDetails } from "../src/lib/tmdb/client";
import type { DiscoverMovie } from "../src/lib/tmdb/schemas";

const PAGES_PER_QUERY = 2;
const REQUEST_DELAY_MS = 150;

type Tier = "MAINSTREAM" | "DEEP";
type Stratum = { tier: Tier; params: Record<string, string> };

const today = new Date().toISOString().slice(0, 10);

const commonFilters: Record<string, string> = {
  "vote_count.gte": "1000",
  "release_date.lte": today,
  "with_runtime.gte": "40",
  include_adult: "false",
  language: "en-US",
};

const strata: Stratum[] = [
  { tier: "MAINSTREAM", params: { sort_by: "popularity.desc" } },
  { tier: "MAINSTREAM", params: { sort_by: "vote_count.desc" } },
  { tier: "MAINSTREAM", params: { sort_by: "vote_average.desc" } },
  { tier: "MAINSTREAM", params: { sort_by: "release_date.desc" } },
];

for (let start = 1950; start <= 2000; start += 10) {
  strata.push({
    tier: "DEEP",
    params: {
      sort_by: "vote_average.desc",
      "primary_release_date.gte": `${start}-01-01`,
      "primary_release_date.lte": `${start + 9}-12-31`,
    },
  });
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const collected = new Map<number, { movie: DiscoverMovie; tier: Tier }>();

  for (const stratum of strata) {
    for (let page = 1; page <= PAGES_PER_QUERY; page++) {
      const response = await discoverMovies({
        ...commonFilters,
        ...stratum.params,
        page: String(page),
      });

      for (const movie of response.results) {
        if (!collected.has(movie.id)) {
          collected.set(movie.id, { movie, tier: stratum.tier });
        }
      }

      await sleep(REQUEST_DELAY_MS);
    }
  }

  console.log(`Collected ${collected.size} unique movies. Fetching details...`);

  let synced = 0;
  let failed = 0;

  for (const { movie, tier } of collected.values()) {
    try {
      const details = await getMovieDetails(movie.id);

      const data = {
        tmdbId: movie.id,
        title: movie.title,
        overview: movie.overview,
        posterPath: movie.poster_path,
        releaseDate: movie.release_date ? new Date(movie.release_date) : null,
        voteAverage: movie.vote_average,
        runtime: details.runtime,
        imdbId: details.imdb_id,
        genres: details.genres.map((genre) => genre.name),
        tier,
      };

      await prisma.movie.upsert({
        where: { tmdbId: movie.id },
        update: data,
        create: data,
      });

      synced++;
      if (synced % 50 === 0) {
        console.log(`Synced ${synced}/${collected.size}...`);
      }
    } catch (error) {
      failed++;
      console.error(`Failed to sync "${movie.title}" (${movie.id}):`, error);
    }

    await sleep(REQUEST_DELAY_MS);
  }

  console.log(`Done. Synced: ${synced}, failed: ${failed}.`);
  await prisma.$disconnect();
}

main();
