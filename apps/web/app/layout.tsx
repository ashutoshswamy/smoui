import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { STYLE_NAMES, styleVars } from "@ashutoshswamy/smoui/styles";
import { JsonLd } from "../components/json-ld";
import { ThemeFavicon } from "../components/theme-favicon";
import { AUTHOR_URL, GITHUB_URL, NPM_URL, OG_IMAGE, SITE_DESCRIPTION, SOCIALS, SITE_NAME, SITE_URL, TAGLINE } from "../lib/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage", display: "swap" });
const text = DM_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TAGLINE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: ["React components", "animated components", "motion", "framer motion", "Tailwind CSS", "UI library", "shadcn registry", "React animation", "smoui"],
  authors: [{ name: "Ashutosh Swamy", url: AUTHOR_URL }],
  creator: "Ashutosh Swamy",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", url: "/", title: TAGLINE, description: SITE_DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TAGLINE, description: SITE_DESCRIPTION, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

// A finite revalidate makes pages ISR, so the Amplify adapter skips its per-file .html rules; those exceed the size the Amplify edge accepts.
export const revalidate = 31536000;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fcfcfd" }, { media: "(prefers-color-scheme: dark)", color: "#0e0f12" }],
};

/** The chosen component style lives on <html>, so the script below can apply it before first paint. */
const styleSheet = STYLE_NAMES.map((n) => `html[data-smoui-style="${n}"]{${Object.entries(styleVars(n)).map(([k, v]) => `${k}:${v}`).join(";")}}`).join("");

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, description: SITE_DESCRIPTION, inLanguage: "en", publisher: { "@id": `${SITE_URL}/#author` } },
    { "@type": "Person", "@id": `${SITE_URL}/#author`, name: "Ashutosh Swamy", url: AUTHOR_URL, sameAs: SOCIALS.map((x) => x.href) },
    { "@type": "SoftwareApplication", "@id": `${SITE_URL}/#package`, name: SITE_NAME, applicationCategory: "DeveloperApplication", operatingSystem: "Any", url: SITE_URL, downloadUrl: NPM_URL, sameAs: [NPM_URL, GITHUB_URL], codeRepository: GITHUB_URL, description: SITE_DESCRIPTION, author: { "@id": `${SITE_URL}/#author` }, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${text.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: styleSheet }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("smoui:theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;var s=localStorage.getItem("smoui:style");if(s)document.documentElement.dataset.smouiStyle=s}catch(e){}`,
          }}
        />
      </head>
      <body className="font-sans">
        <JsonLd data={siteSchema} />
        <ThemeFavicon />
        {children}
      </body>
    </html>
  );
}
