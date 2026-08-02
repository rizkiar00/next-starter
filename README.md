# Rizki Starter Console

React administration console for the Rizki Starter API. It implements the complete public authentication flow, authenticated user validation, and paginated Test DB CRUD.

## Requirements

- Node.js 20+
- npm 10+
- A running Rizki Starter API

## Local development

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Set `VITE_API_BASE_URL` to the local backend URL in `.env.local`. During development, Vite proxies
browser requests from `/api/*` to this backend and removes the `/api` prefix.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

## Docker

Copy the example environment file and set the API URL:

```bash
cp .env.example .env
docker compose up --build
```

Docker Compose reads `VITE_API_BASE_URL` from `.env` and supplies it to Nginx when the container
starts. Nginx proxies `/api/*` to that backend, so the same image can be used in every environment.
Set `PORT` in the same file when the host should expose another port. Nginx listens on port 8080
inside the container and is configured with SPA fallback and long-lived caching for hashed assets.

## Structure

- `src/app`: routing and global providers
- `src/components`: shared layout and UI primitives
- `src/features`: feature API functions, hooks, and types
- `src/pages`: route-level screens
- `src/lib`: API client, token storage, and React Query configuration

The backend OpenAPI contract is the source of truth for request, response, pagination, and identifier types.
