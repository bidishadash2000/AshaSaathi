/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  // A fully static site: `npm run build` writes it to ./out, ready for GitHub Pages or any static host.
  output: "export",
  basePath,
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
