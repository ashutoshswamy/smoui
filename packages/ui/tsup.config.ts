import { defineConfig } from "tsup";

const shared = { format: ["esm", "cjs"], dts: true, external: ["react", "react-dom", "motion"] } as const;

// Two builds, because only the components carry "use client": the style data has to stay readable from server files.
export default defineConfig([
  { ...shared, format: [...shared.format], external: [...shared.external], entry: ["src/index.ts"], banner: { js: '"use client";' } },
  { ...shared, format: [...shared.format], external: [...shared.external], entry: { styles: "src/components/styles.ts" } },
]);
