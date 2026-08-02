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

The default API URL is `https://rizkistarter.com`. Override `VITE_API_BASE_URL` in `.env.local` when using a local backend.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

## Docker

The API URL is embedded during the Vite build:

```bash
docker build --build-arg VITE_API_BASE_URL=https://rizkistarter.com -t rizki-starter-console .
docker run --rm -p 8080:8080 rizki-starter-console
```

Set `PORT` when the hosting platform requires another listening port. Nginx is configured with SPA fallback and long-lived caching for hashed assets.

## Structure

- `src/app`: routing and global providers
- `src/components`: shared layout and UI primitives
- `src/features`: feature API functions, hooks, and types
- `src/pages`: route-level screens
- `src/lib`: API client, token storage, and React Query configuration

The backend OpenAPI contract is the source of truth for request, response, pagination, and identifier types.
