import { Gallery } from "../../components/gallery";
import { SiteFooter } from "../../components/site-footer";
import { JsonLd } from "../../components/json-ld";
import { sortedRegistry } from "../../lib/registry";
import { SITE_URL } from "../../lib/site";

export const metadata = {
  title: "All React components",
  description: `Browse ${sortedRegistry.length} animated React components by category: buttons, inputs, navigation, charts, finance, auth, media, AI and effects. Every one has a live preview and copyable code.`,
  alternates: { canonical: "/components" },
};

export default function Home() {
  return (
    <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "smoui components", url: `${SITE_URL}/components`, mainEntity: { "@type": "ItemList", numberOfItems: sortedRegistry.length, itemListElement: sortedRegistry.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: `${SITE_URL}/components/${c.slug}` })) } }} />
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