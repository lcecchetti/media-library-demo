# media-library-demo

This project is a small full-stack search demo built with `Next.js`, `TypeScript` and `Tailwind CSS`.

The idea is to take a dataset of media items with messy metadata and make it searchable in a way that still feels understandable and maintainable. The app uses a lightweight in-memory approach with a bit of preprocessing to make the data easier to work with.

On the backend, the app exposes a `GET /api/search` endpoint that supports free-text search, filtering, sorting and pagination. On the frontend, there is a debounced search experience with filters, results and a small analytics panel.

The search logic is intentionally minimal and uses a few simple weights. That keeps the scoring behavior easy to follow while still producing useful results. A preprocessing step runs once on the first request, normalizing the data and preparing the tokens used during search.

I did not add an inverted index in this version. At the moment, each item is preprocessed once and stores its own normalized fields and tokens, but queries still scan the in-memory dataset at request time. An inverted index would work by keeping a structure closer to `token -> items`, which would reduce the amount of items scanned per query. For this dataset size that felt like unnecessary complexity, but it would probably be the first in-memory optimization I would add if the dataset grew much more.

If new data was added every minute, the current approach would still be fine. Each new item could be normalized and processed before being inserted into the in-memory collection, so it would become searchable without rebuilding the whole dataset. If keeping the UI fresh was important, I would likely add a polling mechanism on the frontend so new items can appear without requiring a manual refresh.

<img width="1512" height="861" alt="image" src="https://github.com/user-attachments/assets/b2e15b48-62de-4ef6-8d04-e314dac5a301" />

## Installation

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## How It Is Organized

The repo is split into a few small pieces so the flow stays easy to follow.

The data generation and preprocessing live in `lib/`. That is where the mock dataset is created, normalized and prepared for search. The actual scoring, filtering, sorting and pagination logic also live there.

The API route lives under `app/api/search`, and the search UI lives in `components/search`. Shared request and response types are stored in `types/`, while the client-side search query logic sits in `hooks/use-media-search.ts`.

## Next steps

If I were extending this further, I would start with automated tests and a more durable analytics store. Tests would focus around preprocessing, scoring and the API response shape, since those parts carry most of the business logic in the app. After that, I would add a small set of UI tests for the main search flow, especially filtering and pagination. Eventually, I would move to a dedicated search backend for larger datasets with better performance and natural language support.
