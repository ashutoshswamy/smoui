const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

export default {
  transpilePackages: ["@ashutoshswamy/smoui"],
  // The image route reads its fonts from disk at request time on Amplify.
  outputFileTracingIncludes: { "/components/*/opengraph-image": ["./assets/fonts/*.ttf"] },
  distDir: process.env.NEXT_DIST_DIR || ".next",
  poweredByHeader: false,
  compress: true,
  headers: async () => [{ source: "/:path*", headers: security }],
};
