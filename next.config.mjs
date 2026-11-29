const legacyRoutes = [
  "/graduation",
  "/graduation/:path*",
  "/career-quest/:path*",
  "/products/gid-business-ai",
  "/build-with-gid",
];

const nextConfig = {
  reactStrictMode: true,

  images: {
    qualities: [75, 92],
  },

  async headers() {
    return legacyRoutes.map((source) => ({
      source,
      headers: [
        {
          key: "X-Robots-Tag",
          value: "noindex, follow",
        },
      ],
    }));
  },
};

export default nextConfig;
