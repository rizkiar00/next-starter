# Rizki Starter Console

Rizki Starter Console is a React administration dashboard for the
[Rizki Starter API](https://github.com/rizkiar00/go-starter). It provides a practical interface for
testing authentication, account recovery, protected sessions, and paginated database CRUD.

## Live Deployment

The project is deployed on Google Cloud Platform using Cloud Run.

- **Backend API:** [https://be.rizkistarter.com](https://be.rizkistarter.com)
- **Backend Swagger:** [https://be.rizkistarter.com/swagger](https://be.rizkistarter.com/swagger)
- **Frontend Website:** [https://rizkistarter.com](https://rizkistarter.com)
- **Backend GitHub:** [github.com/rizkiar00/go-starter](https://github.com/rizkiar00/go-starter)
- **Frontend GitHub:** [github.com/rizkiar00/next-starter](https://github.com/rizkiar00/next-starter)

## Features

- Registration and email verification
- Verification-code resend with a cooldown
- Login, session validation, and logout
- Forgot-password and reset-password flows
- Protected responsive dashboard
- Test DB create, read, update, and delete operations
- Pagination and server-side ordering
- Shared API error handling and toast notifications
- Token expiry and unauthorized-session handling

## Tech Stack

- Vite, React, and TypeScript
- Tailwind CSS
- React Router
- TanStack Query
- Axios
- React Hook Form and Zod
- Vitest and Testing Library
- Nginx and Docker
- Google Cloud Run

## Request Architecture

The browser uses a same-origin `/api` prefix instead of calling the backend domain directly:

```text
Browser request:  POST /api/auth/login
                         |
                         v
Frontend Nginx reverse proxy
                         |
                         v
Backend request: POST /auth/login
```

In production, Nginx reads `VITE_API_BASE_URL` from the Cloud Run runtime environment and proxies
all `/api/*` requests to that backend. During local development, Vite provides the equivalent proxy
using `.env.local`.

The backend URL is therefore not embedded in the production JavaScript bundle, and the same
frontend image can be deployed to different environments.

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- A running Rizki Starter API instance

## Local Development

Copy the example environment file:

```bash
cp .env.example .env.local
```

The default example targets a backend running locally on port `8081`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8081
```

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Restart the development server after changing
`.env.local`.

For WSL development, use a Linux installation of Node.js and keep the repository inside the WSL
filesystem (for example, `~/work/next-starter`) to avoid cross-platform native dependency issues.

## Available Commands

| Command                | Description                                  |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the Vite development server            |
| `npm run build`        | Type-check and create a production build     |
| `npm run preview`      | Preview the production build locally         |
| `npm run typecheck`    | Run TypeScript checks without emitting files |
| `npm run lint`         | Run ESLint                                   |
| `npm run format`       | Format the repository with Prettier          |
| `npm run format:check` | Verify formatting without changing files     |
| `npm test`             | Run the unit test suite                      |

## Docker

Create a runtime `.env` file:

```bash
cp .env.example .env
```

Build and run the application:

```bash
docker compose up --build
```

The frontend is available at [http://localhost:8080](http://localhost:8080). Set `PORT` in `.env`
to expose another host port.

Docker Compose passes `VITE_API_BASE_URL` to the running Nginx container. It is intentionally not a
Docker build argument because backend routing is configured at container startup.

## Cloud Run Configuration

Configure the following runtime environment variable on the frontend Cloud Run service:

```env
VITE_API_BASE_URL=https://be.rizkistarter.com
```

The frontend image can be built without this variable, but the Nginx container requires it when it
starts. The value is used only as the reverse-proxy upstream.

The backend Cloud Run service must be reachable by the frontend service. Browser CORS is not needed
for frontend API calls because the browser communicates with the same-origin `/api` endpoint.

## Project Structure

```text
src/
  app/          Routing and global providers
  components/   Shared layouts and UI primitives
  features/     Feature API functions, hooks, and types
  lib/          API client, token storage, and query configuration
  pages/        Route-level screens
  test/         Shared test setup
```

The backend OpenAPI contract is the source of truth for request payloads, response envelopes,
pagination metadata, and identifier types.
