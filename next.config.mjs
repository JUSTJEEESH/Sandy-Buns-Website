/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    // The old gallery only held placeholder boxes. Temporary, so it can return with real photos.
    return [{ source: "/gallery", destination: "/menu", permanent: false }];
  },
};

export default nextConfig;
