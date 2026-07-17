# The Movie Picker

> Can't decide what to watch? Get a random movie you haven't seen yet.

[![CI](https://github.com/xenkou90/the-movie-picker-v2/actions/workflows/ci.yml/badge.svg)](https://github.com/xenkou90/the-movie-picker-v2/actions/workflows/ci.yml)

A full-stack movie recommendation app that picks an unwatched film for you from a curated pool of popular and highly-rated titles. Import your Letterboxd history to exclude everything you've already seen.

This is a v2 rebuild of the original Flask app, re-architected as a modern full-stack TypeScript application. Currently in active development — see the Roadmap below.

<!-- TODO: add a screenshot / demo GIF once the UI is built -->

## Tech Stack

- **Framework:** Next.js (App Router) + React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL with Prisma
- **Validation:** Zod
- **External data:** TMDB API
- **Tooling:** ESLint, Prettier, GitHub Actions (CI)

## Features

- One-click random pick from a curated movie pool
- Letterboxd CSV import to exclude films you've already watched
- Rich movie details (poster, overview, genres, runtime, rating) from TMDB
- Quick links to IMDb and Letterboxd for each pick

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Local development

```bash
git clone https://github.com/xenkou90/the-movie-picker-v2.git
cd the-movie-picker-v2
npm install
npm run dev
```

Then open http://localhost:3000.

<!-- TODO: document environment variables (TMDB key, database URL) as they're added -->

## Scripts

| Command                | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start the development server     |
| `npm run build`        | Build for production             |
| `npm run lint`         | Run ESLint                       |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |
| `npm run typecheck`    | Type-check with TypeScript       |

## Architecture

The movie pool is synced from the TMDB API into PostgreSQL on a schedule, rather than fetched live on every request. The Next.js API serves random picks from that pool, and each visitor's watched list lives in the browser (localStorage) — so the app needs no accounts while still avoiding films you've already seen.

<!-- TODO: expand with an architecture diagram -->

## Roadmap

- [x] **v0.1** — Foundation: tooling, CI, design system
- [ ] **v0.2** — Database & schema (PostgreSQL + Prisma)
- [ ] **v0.3** — TMDB sync
- [ ] **v0.4** — "Pick for Me" core loop
- [ ] **v0.5** — Letterboxd CSV import
- [ ] **v0.6** — About page, polish, accessibility
- [ ] **v1.0** — Deployment & release

## Acknowledgements

This product uses the TMDB API but is not endorsed or certified by [TMDB](https://www.themoviedb.org/).
