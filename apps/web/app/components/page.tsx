import { Gallery } from "../../components/gallery";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { JsonLd } from "../../components/json-ld";
import { sortedRegistry } from "../../lib/registry";
import { SITE_URL, pageMeta } from "../../lib/site";

export const metadata = pageMeta(
  "/components",
  `${sortedRegistry.length} animated React components`,
  `Browse ${sortedRegistry.length} animated React components by category: buttons, inputs, navigation, charts, finance, auth, media and AI. Live previews and copyable code.`,
);

export default function Home() {
  return (
    <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "smoui components", url: `${SITE_URL}/components`, mainEntity: { "@type": "ItemList", numberOfItems: sortedRegistry.length, itemListElement: sortedRegistry.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${SITE_URL}/components/${c.slug}` })) } }} />
    <SiteHeader current="components" />
    <Gallery
      items={sortedRegistry.map(({ slug, name, category, description, code, demo }) => ({
        slug,
        name,
        category,
        description,
        code,
        demo,
      }))}
    />
    <SiteFooter />
    </>
  );
}