/** @type {import('next').NextConfig} */
const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const oldHost = "sandybuns.netlify.app";

const nextConfig = {
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    return [
      // Once the custom domain is set, pass everything the old address has earned on to it.
      ...(site && !site.includes(oldHost)
        ? [{ source: "/:path*", has: [{ type: "host", value: oldHost }], destination: `${site}/:path*`, permanent: true }]
        : []),
      // The old gallery only held placeholder boxes. Temporary, so it can return with real photos.
      { source: "/gallery", destination: "/menu", permanent: false },
    ];
  },
};

export default nextConfig;
