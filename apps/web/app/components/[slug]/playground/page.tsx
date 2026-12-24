import { notFound } from "next/navigation";
import { Playground } from "../../../../components/playground";
import { registry } from "../../../../lib/registry";

export const dynamicParams = false;
export const generateStaticParams = () => registry.map((c) => ({ slug: c.slug }));

/** An editor shell with no copy of its own: keep it out of the index and point search at the component page. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = registry.find((e) => e.slug === slug);
  return { title: c ? `${c.name} playground` : "Playground", robots: { index: false, follow: true }, alternates: { canonical: `/components/${slug}/playground` } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = registry.find((e) => e.slug === slug);
  if (!c) notFound();
  return <Playground key={c.slug} slug={c.slug} name={c.name} code={c.code} />;
}
