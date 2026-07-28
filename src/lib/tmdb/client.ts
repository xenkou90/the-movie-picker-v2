import { discoverResponseSchema, movieDetailsSchema } from "./schemas";

const BASE_URL = "https://api.themoviedb.org/3";

async function tmdbFetch(path: string, params: Record<string, string> = {}) {
  const url = new URL(`${BASE_URL}${path}`);
  Object.entries(params).forEach(([key, value]) =>
    url.searchParams.set(key, value),
  );

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed: ${response.status} ${path}`);
  }

  return response.json();
}

export async function discoverMovies(params: Record<string, string>) {
  const json = await tmdbFetch("/discover/movie", params);
  return discoverResponseSchema.parse(json);
}

export async function getMovieDetails(tmdbId: number) {
  const json = await tmdbFetch(`/movie/${tmdbId}`);
  return movieDetailsSchema.parse(json);
}
