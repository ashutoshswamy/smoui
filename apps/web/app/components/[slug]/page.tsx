import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, CodeBracketIcon } from "@heroicons/react/24/outline";
import { notFound } from "next/navigation";
import { CodeBlock } from "../../../components/code-block";
import { DemoStage } from "../../../components/theme-switch";
import { DocsShell } from "../../../components/docs-shell";
import { FitStage } from "../../../components/fit-stage";
import { InstallTabs } from "../../../components/install-tabs";
import { StylePicker } from "../../../components/style-picker";
import { Tabbed } from "../../../components/tabbed";
import { componentFile } from "../../../lib/shadcn";
import { JsonLd } from "../../../components/json-ld";
import { registry, sortedRegistry } from "../../../lib/registry";
import { GITHUB_URL, NPM_URL, SITE_NAME, SITE_URL, clip } from "../../../lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => registry.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = registry.find((e) => e.slug === slug);
  if (!c) return {};
  const title = `${c.name}: animated React component`;
  const description = clip(`${c.description} Live demo, install, usage and props.`);
  const url = `/components/${c.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: "article", siteName: SITE_NAME, locale: "en_US", url, title, description }, twitter: { card: "summary_large_image", title, description } };
}

const TOC = [{ id: "preview", name: "Preview" }, { id: "install", name: "Installation" }, { id: "props", name: "Props" }] as const;
const h2 = "scroll-mt-20 text-xl font-semibold";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = sortedRegistry.findIndex((e) => e.slug === slug);
  if (i < 0) notFound();
  const c = sortedRegistry[i];
  const prev = sortedRegistry[(i - 1 + sortedRegistry.length) % sortedRegistry.length];
  const next = sortedRegistry[(i + 1) % sortedRegistry.length];

  const related = sortedRegistry.filter((e) => e.category === c.category && e.slug !== c.slug).slice(0, 6);
  const url = `${SITE_URL}/components/${c.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "smoui", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Components", item: `${SITE_URL}/components` }, { "@type": "ListItem", position: 3, name: c.name, item: url }] },
      { "@type": "SoftwareSourceCode", name: c.name, description: c.description, url, codeSampleType: "snippet", programmingLanguage: "TypeScript", runtimePlatform: "React", codeRepository: GITHUB_URL, text: c.code, isPartOf: { "@id": `${SITE_URL}/#package` }, author: { "@id": `${SITE_URL}/#author` }, sameAs: [NPM_URL] },
    ],
  };

  const file = componentFile(c);

  return (
    <DocsShell current="components" toc={TOC}>
      <JsonLd data={schema} />
      <header>
        <p className="text-sm text-mute"><Link href={`/components?c=${encodeURIComponent(c.category)}`} className="hover:text-ink">{c.category}</Link></p>
        <h1 className="mt-1 break-words text-4xl font-semibold">{c.name}</h1>
        <p className="mt-3 max-w-[65ch] text-mute">{c.description}</p>
        <div className="mt-5 flex flex-wrap gap-2 text-sm font-medium">
          <Link href={`/components/${c.slug}/playground`} className="inline-flex items-center gap-2 rounded-lg bg-ink px-3.5 py-2 text-bg transition-opacity hover:opacity-85"><CodeBracketIcon width={16} height={16} />Playground</Link>
          <a href={`${GITHUB_URL}/blob/main/packages/ui/src/components/${file}.tsx`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-surface px-3.5 py-2 transition-colors hover:bg-line">Source</a>
        </div>
      </header>

      <section id="preview" aria-label="Preview" className="mt-8 scroll-mt-20">
        <div className="mb-4"><StylePicker /></div>
        <Tabbed
          label="Preview or code"
          tabs={[
            { id: "preview", name: "Preview", content: <DemoStage className="flex min-h-80 items-center justify-center overflow-hidden rounded-xl p-6 md:min-h-[26rem] md:p-10"><FitStage>{c.demo}</FitStage></DemoStage> },
            { id: "code", name: "Code", content: <CodeBlock code={c.code} /> },
          ]}
        />
      </section>

      <section className="mt-14 space-y-4">
        <h2 id="install" className={h2}>Installation</h2>
        <InstallTabs slug={c.slug} file={file} name={c.name} />
      </section>

      <section className="mt-14 space-y-4">
        <h2 id="props" className={h2}>Props</h2>
        {c.props.length === 0 ? <p className="text-mute">No props. Drop it in.</p> : (
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`${c.name} props`}>
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead><tr className="border-b border-line text-mute"><th scope="col" className="py-2 pr-6 font-medium">Name</th><th scope="col" className="py-2 pr-6 font-medium">Type</th><th scope="col" className="py-2 font-medium">Description</th></tr></thead>
              <tbody>
                {c.props.map((p) => (
                  <tr key={p.name} className="align-top">
                    <th scope="row" className="py-2.5 pr-6 font-mono text-[13px] font-medium">{p.name}</th>
                    <td className="max-w-[18rem] break-words py-2.5 pr-6 font-mono text-[13px] text-mute">{p.type}{p.default != null && <span className="block">= {p.default}</span>}</td>
                    <td className="py-2.5 leading-relaxed">{p.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-14">
          <h2 id="related" className={h2}>More {c.category === "AI" ? "AI" : c.category.toLowerCase()} components</h2>
          <ul className="mt-4 flex flex-wrap gap-2 text-sm">
            {related.map((r) => <li key={r.slug}><Link href={`/components/${r.slug}`} className="block rounded-lg bg-surface px-3 py-2 transition-colors hover:bg-line">{r.name}</Link></li>)}
          </ul>
        </section>
      )}

      <nav aria-label="Previous and next component" className="mt-14 flex justify-between gap-4 border-t border-line pt-5 text-sm font-medium">
        <Link href={`/components/${prev.slug}`} className="inline-flex min-w-0 items-center gap-2 rounded-lg text-mute transition-colors hover:text-ink"><ArrowLeftIcon width={16} height={16} className="shrink-0" /><span className="truncate">{prev.name}</span></Link>
        <Link href={`/components/${next.slug}`} className="inline-flex min-w-0 items-center gap-2 rounded-lg text-mute transition-colors hover:text-ink"><span className="truncate">{next.name}</span><ArrowRightIcon width={16} height={16} className="shrink-0" /></Link>
      </nav>
    </DocsShell>
  );
}
