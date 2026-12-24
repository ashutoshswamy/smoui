import fs from "node:fs";
import path from "node:path";
import { STYLE_NAMES, styleVars } from "@ashutoshswamy/smoui/styles";
import { sortedRegistry, type Entry } from "./registry";
import { SITE_URL } from "./site";

// Built from the package source at build time, so the copied code can never drift from the published code.
// next build and next dev both run with apps/web as the working directory.
const SRC = path.join(process.cwd(), "../../packages/ui/src");

/** Export name to file name, read from the package's own index: DateRangePicker lives in date-picker. */
const fileOf = new Map<string, string>();
for (const [, names, file] of fs.readFileSync(path.join(SRC, "index.ts"), "utf8").matchAll(/export \{([^}]+)\} from "\.\/components\/([^"]+)"/g)) {
  for (const n of names.split(",")) fileOf.set(n.trim(), file);
}

function load(name: string) {
  const file = [`${name}.tsx`, `${name}.ts`].find((f) => fs.existsSync(path.join(SRC, "components", f)));
  if (!file) throw new Error(`No source file for "${name}" in packages/ui/src/components`);
  return { file, text: fs.readFileSync(path.join(SRC, "components", file), "utf8") };
}

/** The component's file and every local file it imports, directly or not. */
function closure(name: string, seen = new Map<string, { file: string; text: string }>()) {
  if (seen.has(name)) return seen;
  const src = load(name);
  seen.set(name, src);
  for (const [, dep] of src.text.matchAll(/from "\.\/([^"]+)"/g)) closure(dep, seen);
  return seen;
}

const base = (c: Entry) => ({
  name: c.slug,
  type: "registry:ui",
  title: c.name,
  description: c.description,
  categories: [c.category.toLowerCase()],
  dependencies: ["motion"],
  docs: `Import it from "@/components/smoui/${componentFile(c)}". Props: ${SITE_URL}/components/${c.slug}`,
});

export function componentFile(c: Entry) {
  const file = fileOf.get(c.name);
  if (!file) throw new Error(`${c.name} is not exported from packages/ui/src/index.ts`);
  return file;
}

/** Points smoui's variables at the ones a shadcn project already has. */
const theme = {
  name: "theme",
  type: "registry:theme",
  title: "smoui theme",
  description: "Maps smoui's variables onto your existing shadcn theme.",
  cssVars: {
    light: {
      "smoui-accent": "var(--primary)",
      "smoui-on-accent": "var(--primary-foreground)",
      "smoui-surface": "var(--popover)",
      "smoui-ink": "var(--foreground)",
      "smoui-inverse": "var(--foreground)",
      "smoui-on-inverse": "var(--background)",
      "smoui-object": "var(--muted)",
      "smoui-knob": "var(--background)",
      "smoui-ring": "var(--background)",
      "smoui-negative": "var(--destructive)",
    },
  },
};

/** One item per named style. It writes the style's variables to :root, which every copied component reads. */
const styles = STYLE_NAMES.map((n) => ({
  name: `style-${n}`,
  type: "registry:theme",
  title: `smoui ${n} style`,
  description: `Gives every smoui component the ${n} style.`,
  cssVars: { light: Object.fromEntries(Object.entries(styleVars(n)).map(([k, v]) => [k.slice(2), v])) },
}));

export const itemNames = ["registry", theme.name, ...styles.map((s) => s.name), ...sortedRegistry.map((c) => c.slug)];

/** One file of the shadcn registry: the index, the theme, or a component with its full source. */
export function registryFile(name: string) {
  if (name === "registry") {
    return { $schema: "https://ui.shadcn.com/schema/registry.json", name: "smoui", homepage: SITE_URL, items: [theme, ...styles, ...sortedRegistry.map((c) => ({ ...base(c), files: [...closure(componentFile(c)).values()].map(({ file }) => ({ path: `smoui/${file}`, type: "registry:ui", target: `components/smoui/${file}` })) }))] };
  }
  const $schema = "https://ui.shadcn.com/schema/registry-item.json";
  if (name === theme.name) return { $schema, ...theme };
  const style = styles.find((s) => s.name === name);
  if (style) return { $schema, ...style };
  const c = sortedRegistry.find((e) => e.slug === name);
  if (!c) return null;
  return {
    $schema,
    ...base(c),
    files: [...closure(componentFile(c)).values()].map(({ file, text }) => ({
      path: `smoui/${file}`,
      type: "registry:ui",
      target: `components/smoui/${file}`,
      // the npm build adds this line as a banner; copied files need their own
      content: file.endsWith(".tsx") ? `"use client";\n\n${text}` : text,
    })),
  };
}
