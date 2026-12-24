import { sortedRegistry } from "./registry";

export interface NavGroup {
  name: string;
  items: { slug: string; name: string }[];
}

/** Every component by category, for the sidebar, the search and the home page. One shared object, so a page ships it once. */
export const NAV: NavGroup[] = [...new Set(sortedRegistry.map((c) => c.category))].sort().map((name) => ({
  name,
  items: sortedRegistry.filter((c) => c.category === name).map((c) => ({ slug: c.slug, name: c.name })),
}));

export const DOCS = [
  { href: "/docs", name: "Introduction" },
  { href: "/docs/installation", name: "Installation" },
  { href: "/docs/styles", name: "Styles" },
  { href: "/docs/theming", name: "Theming" },
] as const;
