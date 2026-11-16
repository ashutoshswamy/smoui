export const SITE_URL = "https://smoui.ashutoshswamy.in";
export const SITE_NAME = "smoui";
export const TAGLINE = "smoui: smooth motion, obvious UI";
export const SITE_DESCRIPTION = "Art-directed React components built on motion. Live previews, install commands, usage code and props for every component. Copy one into your project in minutes.";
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

export const SOCIALS = [
  { name: "GitHub", href: "https://github.com/ashutoshswamy" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ashutoshswamy" },
  { name: "X", href: "https://x.com/ashutoshswamy_" },
  { name: "Portfolio", href: "https://ashutoshswamy.in" },
] as const;
