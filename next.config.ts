import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Lets a Cloudflare quick tunnel load dev-server assets when sharing the local site.
  allowedDevOrigins: ['*.trycloudflare.com'],
}

export default nextConfig
