import { z } from "zod";

export const discoverMovieSchema = z.object({
  id: z.number(),
  title: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  release_date: z.string(),
  vote_average: z.number(),
});

export const discoverResponseSchema = z.object({
  page: z.number(),
  total_pages: z.number(),
  results: z.array(discoverMovieSchema),
});

export const movieDetailsSchema = z.object({
  id: z.number(),
  runtime: z.number().nullable(),
  imdb_id: z.string().nullable(),
  genres: z.array(z.object({ id: z.number(), name: z.string() })),
});

export type DiscoverMovie = z.infer<typeof discoverMovieSchema>;
export type MovieDetails = z.infer<typeof movieDetailsSchema>;
