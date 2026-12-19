# Rizki Starter Console

Rizki Starter Console is the Next.js frontend for the
[Rizki Starter API](https://github.com/rizkiar00/go-starter). Its public dashboard explains the project and ends
with a live Test DB table that anyone can try without an account; signing in unlocks more.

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
- Public dashboard: project overview, feature list, tech stack and links
- Live Test DB table for guests and signed-in users (see below)
- Pagination and server-side ordering
- Shared API error handling and toast notifications
- HttpOnly cookie session (the access token is never readable by page scripts)
- Server-rendered pages with metadata, so shared links show a title and description

## Tech Stack

- Next.js (App Router), React, and TypeScript
- Tailwind CSS
- TanStack Query
- Axios
- React Hook Form and Zod
- Vitest and Testing Library
- Docker
- Google Cloud Run

## Rendering

Pages live in `src/app` and render on the server first, so the HTML already contains the content.

- **Server components:** the profile page and the static parts of the dashboard (overview, features, tech
  stack). They also set the page metadata.
- **Client components** (`'use client'`): everything that depends on the visitor or reacts to input: the
  header's sign-in state, the greeting, the Test DB table, the forms and the toasts.
- Who the visitor is stays a browser-side question (`GET /auth/me`), so the server never needs the session.

## Request Architecture

The browser uses a same-origin `/api` prefix instead of calling the backend domain directly:

```text
Browser request:  POST /api/auth/login
                         |
                         v
Next.js route handler  src/app/api/[...path]/route.ts
                         |
                         v
Backend request: POST /auth/login
```

The route handler reads `API_BASE_URL` at request time and forwards every `/api/*` request to that
backend, passing cookies both ways. The backend URL is therefore not embedded in the JavaScript bundle, and
the same image can be deployed to different environments. The proxy logic and its tests are in
`src/lib/api-proxy.ts`.

## Dashboard And Test DB

`/dashboard` is the home page and needs no account. Sign-in and registration are separate pages linked from
the header. `/` and the old `/test-db` URL redirect here.

Guest records are shared by every visitor. Records a signed-in user creates are theirs alone: guests and other
users never see them.

|           | See and edit        | Create | Delete              | "My records" filter |
| --------- | ------------------- | ------ | ------------------- | ------------------- |
| Guest     | guest records       | yes    | no                  | no                  |
| Signed in | guest records + own | yes    | guest records + own | yes                 |
| Admin     | all records         | yes    | all records         | yes                 |

- Above the table, guests see what they can do and what signing in adds (deleting records, a much bigger change
  limit, private records, the "My records" filter, keeping records permanently). The page never shows exact limits,
  so the backend can change them freely.
- Next to the table, a request log lists what the page sent to the API (method, path, status, time and error
  code), newest first. It is kept in memory for the open tab only and never shows remaining limits.
- The delete button appears only on rows where the API returns `can_delete: true`.
- The author columns show a username, "Guest", or "Member" when another signed-in user edited a guest record
  (the API hides that name with `updated_by_hidden: true`).
- Descriptions are required and limited to 255 characters, counted the way the backend counts them (one emoji is
  one character). A live counter shows the length.
- When a guest reaches the change limit, the API answers `ERR_GUEST_LIMIT` and the editor offers sign-in and
  registration right next to the error.

## Session Handling

The backend sets the access token as an `HttpOnly`, `Secure`, `SameSite=Strict` cookie when you sign in.
The browser attaches it to every `/api` request on its own; the frontend never reads or stores the token,
so an injected script cannot steal it from `localStorage`.

- The page asks `GET /auth/me` who the visitor is. A `401` there simply means "guest".
- If a session ends while the page is open, the backend clears the cookie in its `401` response and the page
  re-checks `GET /auth/me`, so the visitor continues as a guest.
- Signing out calls `POST /auth/logout`, which clears the cookie, and the page stays on the dashboard.

This relies on the browser reaching the API through the same origin (`/api`), which the Next.js route
handler provides in development and production alike. Safari may refuse `Secure` cookies on
`http://localhost`; if you cannot stay signed in there during development, set `AUTH_COOKIE_SECURE=false` on
the local backend.

## Client IP Forwarding

The backend rate-limits per client IP. Because every browser request reaches the backend through this
server, the backend would otherwise see the frontend's address for everyone. The proxy therefore sends the
browser IP (the rightmost `X-Forwarded-For` entry, added by Cloud Run) in `X-Client-IP`, together with
`X-Proxy-Secret`. The backend trusts `X-Client-IP` only when the secret matches its `HTTP_PROXY_SECRET`, and
the proxy drops both headers when a browser sends them, so they cannot be forged.

Set `BACKEND_PROXY_SECRET` (frontend) and `HTTP_PROXY_SECRET` (backend) to the same random value, for
example from `openssl rand -base64 32`. When it is empty, the proxy sends neither header.

## Requirements

- Node.js 20.9 or newer (the Docker image uses Node.js 22)
- npm 10 or newer
- A running Rizki Starter API instance

## Local Development

Copy the example environment file:

```bash
cp .env.example .env.local
```

The default example targets a backend running locally on port `8081`:

```env
API_BASE_URL=http://127.0.0.1:8081
```

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Restart the development server after changing
`.env.local`.

To check the frontend without running the backend locally, point the proxy at the deployed API:

```env
API_BASE_URL=https://be.rizkistarter.com
```

Everything you create or edit this way is stored in the production database and counts against its limits.

For WSL development, use a Linux installation of Node.js and keep the repository inside the WSL
filesystem (for example, `~/work/next-starter`) to avoid cross-platform native dependency issues.

## Available Commands

| Command                | Description                                    |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the Next.js development server           |
| `npm run build`        | Type-check and create a production build       |
| `npm run start`        | Serve the production build locally             |
| `npm run typecheck`    | Generate route types and run TypeScript checks |
| `npm run lint`         | Run ESLint                                     |
| `npm run format`       | Format the repository with Prettier            |
| `npm run format:check` | Verify formatting without changing files       |
| `npm test`             | Run the unit test suite (Vitest)               |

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

The image runs the Next.js standalone server (`node server.js`). Docker Compose passes `API_BASE_URL` to the
running container; it is intentionally not a build argument because backend routing is read at runtime.

## Cloud Run Configuration

Configure the following runtime environment variables on the frontend Cloud Run service:

```env
API_BASE_URL=https://be.rizkistarter.com
BACKEND_PROXY_SECRET=<same value as the backend HTTP_PROXY_SECRET>
```

The container listens on port `8080`. 512 MiB of memory is enough for the demo. The frontend image can be
built without these variables; without `API_BASE_URL` the pages still load, but `/api` answers `500`.

The backend Cloud Run service must be reachable by the frontend service. Browser CORS is not needed
for frontend API calls because the browser communicates with the same-origin `/api` endpoint.

## Project Structure

```text
src/
  app/          Routes (App Router): pages, layouts, metadata and the /api proxy
  components/   Shared layouts and UI primitives
  features/     Feature API functions, hooks, types and client components
  lib/          API client, /api proxy logic, query configuration and site constants
  test/         Shared test setup
public/         Static files served as-is (the downloadable résumé)
```

The backend OpenAPI contract is the source of truth for request payloads, response envelopes,
pagination metadata, and identifier types.
