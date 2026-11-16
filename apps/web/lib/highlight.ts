import { createHighlighter, type Highlighter } from "shiki";

let pending: Promise<Highlighter> | undefined;

/** One highlighter for the whole build; creating it is the slow part. */
const get = () => (pending ??= createHighlighter({ themes: ["github-light", "github-dark"], langs: ["tsx", "bash"] }));

/** Highlighted HTML with both themes baked in as CSS variables (--shiki-light, --shiki-dark), so the site's theme switch recolours it with no re-render. */
export async function highlight(code: string, lang: "tsx" | "bash") {
  const h = await get();
  return h.codeToHtml(code, { lang, themes: { light: "github-light", dark: "github-dark" }, defaultColor: false });
}
