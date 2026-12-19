import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // A self-contained server in .next/standalone, copied into the Docker image.
  output: 'standalone',
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/', destination: '/dashboard', permanent: false },
      { source: '/test-db', destination: '/dashboard#demo', permanent: true },
    ]
  },
}

export default nextConfig
