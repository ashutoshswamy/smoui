import { registry, sortedRegistry } from "../../lib/registry";
import { NPM_URL, SITE_DESCRIPTION, SITE_URL } from "../../lib/site";

export const dynamic = "force-static";

/** Plain-text index for AI crawlers: what the package is, how to install it, and every component with a one-line description. */
export function GET() {
  const cats = [...new Set(registry.map((c) => c.category))];
  const body = [
    "# smoui",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `Install: npm install @ashutoshswamy/smoui (${NPM_URL}). Requires React 18+; the motion package is installed with it. Every component honors prefers-reduced-motion.`,
    "",
    `- [All components](${SITE_URL}/components)`,
    "",
    ...cats.flatMap((cat) => [`## ${cat}`, "", ...sortedRegistry.filter((c) => c.category === cat).map((c) => `- [${c.name}](${SITE_URL}/components/${c.slug}): ${c.description}`), ""]),
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
