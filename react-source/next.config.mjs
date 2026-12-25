// Static export. Set NEXT_PUBLIC_BASE_PATH when the site lives in a sub-folder
// (for example "/mena-hotels/react" on GitHub Pages); leave it empty for a domain root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  reactStrictMode: false,
};

export default nextConfig;
