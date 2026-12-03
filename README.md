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
- HttpOnly cookie session (the access token is never readable by page scripts)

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

## Session Handling

The backend sets the access token as an `HttpOnly`, `Secure`, `SameSite=Strict` cookie when you sign in.
The browser attaches it to every `/api` request on its own; the frontend never reads or stores the token,
so an injected script cannot steal it from `localStorage`.

- Protected pages ask `GET /auth/me` whether the session is valid. A `401` sends the user to the login page;
  a network error shows a retry button instead of signing the user out.
- Any `401` from another API call clears cached data and returns to the login page.
- Signing out calls `POST /auth/logout`, which clears the cookie.

This relies on the browser reaching the API through the same origin (`/api`), which the Vite dev proxy and
the production Nginx proxy both provide. Safari may refuse `Secure` cookies on `http://localhost`; if you
cannot stay signed in there during development, set `AUTH_COOKIE_SECURE=false` on the local backend.

## Client IP Forwarding

The backend rate-limits per client IP. Because every browser request reaches the backend through this
Nginx, the backend would otherwise see the Nginx address for everyone. Nginx therefore sends the browser IP
in `X-Client-IP`, together with `X-Proxy-Secret`. The backend trusts `X-Client-IP` only when the secret
matches its `HTTP_PROXY_SECRET`, and Nginx overwrites both headers, so a browser cannot forge them.

Set `BACKEND_PROXY_SECRET` (frontend) and `HTTP_PROXY_SECRET` (backend) to the same random value, for
example from `openssl rand -base64 32`. When it is empty, Nginx sends neither header.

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
BACKEND_PROXY_SECRET=<same value as the backend HTTP_PROXY_SECRET>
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
