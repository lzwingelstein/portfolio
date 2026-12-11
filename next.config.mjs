/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is a single hand-written page served from public/index.html.
  async rewrites() {
    return { beforeFiles: [{ source: "/", destination: "/index.html" }] };
  },
};

export default nextConfig;
