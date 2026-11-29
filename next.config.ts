import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  output: 'export',
  // GitHub Pages serves a directory's index.html at /about/ and redirects
  // /about to it; a flat about.html answers /about only, so /about/ was a 404.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

export default withMDX(nextConfig);
