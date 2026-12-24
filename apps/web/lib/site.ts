export const SITE_URL = "https://smoui.ashutoshswamy.in";
export const SITE_NAME = "smoui";
export const TAGLINE = "smoui: smooth motion, obvious UI";
export const SITE_DESCRIPTION = "Animated React components built on motion. Add one with the shadcn CLI and own the source, or install the npm package. Live previews, usage code and props for each.";
export const HOME_TITLE = "smoui: animated React components you can own";
export const OG_IMAGE = { url: "/og-image.png", width: 1732, height: 908, alt: TAGLINE };
export const NPM_URL = "https://www.npmjs.com/package/@ashutoshswamy/smoui";
export const GITHUB_URL = "https://github.com/ashutoshswamy/smoui";
export const AUTHOR_URL = "https://ashutoshswamy.in";

/** Meta descriptions read best under about 155 characters; cut at a word, never mid-word. */
export const clip = (text: string, max = 155) => {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
};

/** A page's search and share tags together. A page that sets only title and description would inherit the home page's share title and address. */
export const pageMeta = (path: string, title: string, description: string) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website" as const, siteName: SITE_NAME, locale: "en_US", url: path, title, description, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" as const, title, description, images: [OG_IMAGE.url] },
});

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/ashutoshswamy" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ashutoshswamy" },
  { name: "X", href: "https://x.com/ashutoshswamy_" },
  { name: "Portfolio", href: "https://ashutoshswamy.in" },
] as const;
