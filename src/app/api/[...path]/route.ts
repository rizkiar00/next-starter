import { proxyRequest } from '../../../lib/api-proxy'

// Read the environment on every request, so one image works for any backend.
export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ path: string[] }> }

async function handle(request: Request, { params }: Context) {
  const { path } = await params
  return proxyRequest(request, path, {
    apiBaseUrl: process.env.API_BASE_URL,
    proxySecret: process.env.BACKEND_PROXY_SECRET,
  })
}

export { handle as DELETE, handle as GET, handle as PATCH, handle as POST, handle as PUT }
