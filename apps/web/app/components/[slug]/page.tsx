import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, CodeBracketIcon } from "@heroicons/react/24/outline";
import { notFound } from "next/navigation";
import { CodeBlock } from "../../../components/code-block";
import { DemoStage, SiteThemeSwitch } from "../../../components/theme-switch";
import { FitStage } from "../../../components/fit-stage";
import { Logo } from "../../../components/logo";
import { SiteFooter } from "../../../components/site-footer";
import { JsonLd } from "../../../components/json-ld";
import { registry, sortedRegistry } from "../../../lib/registry";
import { GITHUB_URL, NPM_URL, SITE_URL, clip } from "../../../lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => registry.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = registry.find((e) => e.slug === slug);
  if (!c) return {};
  const title = `${c.name}: animated React component`;
  const description = clip(`${c.description} Live demo, install, usage and props.`);
  const url = `/components/${c.slug}`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: "article", url, title, description }, twitter: { title, description } };
}

const sections = ["About", "Install", "Usage", "Props"] as const;
const h2 = "scroll-mt-8 text-2xl font-semibold tracking-tight";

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

  return (
    <>
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-10">
      <JsonLd data={schema} />
      <div className="flex items-center justify-between">
        <div className="flex min-w-0 items-center gap-5">
          <Link href="/" aria-label="smoui home" className="text-lg"><Logo size={26} /></Link>
          <Link href="/components" className="inline-flex items-center gap-1.5 text-sm text-mute hover:text-ink"><ArrowLeftIcon width={16} height={16} />All components</Link>
        </div>
        <SiteThemeSwitch />
      </div>

      <header className="mt-10 grid gap-x-12 gap-y-4 md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end">
        <h1 className="min-w-0 break-words text-5xl font-semibold tracking-tighter md:text-7xl">{c.name}</h1>
        <div className="space-y-5">
          <p className="text-lg leading-snug text-mute">{c.description} <span className="text-ink">{c.category}.</span></p>
          <Link href={`/components/${c.slug}/playground`} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none"><CodeBracketIcon width={16} height={16} />Open playground</Link>
        </div>
      </header>

      {/* ponytail: the stage is the page; it takes the full container before any text below */}
      <section aria-label="Live preview" className="mt-8 overflow-hidden rounded-[28px] md:mt-10">
        <DemoStage className="flex min-h-80 items-center justify-center p-6 md:min-h-[30rem] md:p-12"><FitStage>{c.demo}</FitStage></DemoStage>
      </section>

      <div className="mt-16 grid gap-12 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-8 space-y-1 text-sm">
            {sections.map((s) => (
              <li key={s}><a href={`#${s.toLowerCase()}`} className="block rounded-lg px-3 py-1.5 text-mute transition-colors hover:bg-surface hover:text-ink">{s}</a></li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-16">
          <section id="about" className="space-y-4">
            <h2 className={h2}>About</h2>
            <p className="text-lg leading-relaxed text-mute">
              <span className="text-ink">{c.name}</span> is a React component in the {c.category} category of smoui. It is typed, ships no stylesheet, follows your theme through CSS variables, and honors <code className="font-mono text-ink">prefers-reduced-motion</code>. Import it with <code className="font-mono text-ink">{`import { ${c.name} } from "@ashutoshswamy/smoui"`}</code>{c.props.length > 0 ? ` and set ${c.props.slice(0, 3).map((p) => p.name.split(" ")[0]).join(", ")}${c.props.length > 3 ? ` among its ${c.props.length} props` : ""}.` : "; it takes no props."}
            </p>
          </section>

          <section id="install" className="space-y-4">
            <h2 className={h2}>Install</h2>
            <CodeBlock lang="bash" code="npm i @ashutoshswamy/smoui" />
          </section>

          <section id="usage" className="space-y-4">
            <h2 className={h2}>Usage</h2>
            <CodeBlock code={c.code} />
          </section>

          <section id="props" className="space-y-4">
            <h2 className={h2}>Props <span className="ml-1 text-base font-normal text-mute">{c.props.length}</span></h2>
            {c.props.length === 0 ? (
              <p className="text-mute">No props. Drop it in.</p>
            ) : (
              <dl className="rounded-2xl bg-surface p-2">
                {c.props.map((p) => {
                  // ponytail: split plain unions only; generics/objects stay one chip
                  const types = /[<>(){}\[\]]/.test(p.type) ? [p.type] : p.type.split("|").map((t) => t.trim());
                  return (
                    <div key={p.name} className="grid gap-x-8 gap-y-3 rounded-xl p-4 transition-colors hover:bg-bg md:grid-cols-[11rem_minmax(0,1fr)]">
                      <dt className="min-w-0 font-mono text-sm font-semibold text-accent">{p.name}</dt>
                      <dd className="min-w-0 space-y-2">
                        <p className="text-[15px] leading-relaxed">{p.description}</p>
                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                          {types.map((t) => <code key={t} className="break-all rounded-md bg-bg px-2 py-1 text-mute">{t}</code>)}
                          {p.default != null && <span className="ml-1 font-sans text-mute">default <code className="rounded-md bg-accent/10 px-2 py-1 font-mono text-ink">{p.default}</code></span>}
                        </div>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            )}
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-24 space-y-4">
          <h2 id="related" className={h2}>More {c.category.toLowerCase()} components</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/components/${r.slug}`} className="block h-full rounded-2xl bg-surface p-5 transition-colors hover:bg-line/60">
                  <span className="block font-display text-lg font-semibold">{r.name}</span>
                  <span className="mt-1 line-clamp-2 block text-sm text-mute">{r.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="More components" className="mt-12 grid gap-3 sm:grid-cols-2">
        <Link href={`/components/${prev.slug}`} className="group flex items-center gap-3 rounded-2xl bg-surface p-5 transition-colors hover:bg-line/60">
          <ArrowLeftIcon width={18} height={18} className="shrink-0 text-mute transition-transform group-hover:-translate-x-1" />
          <span className="min-w-0"><span className="block text-sm text-mute">Previous</span><span className="block truncate font-display text-lg font-semibold">{prev.name}</span></span>
        </Link>
        <Link href={`/components/${next.slug}`} className="group flex items-center justify-end gap-3 rounded-2xl bg-surface p-5 text-right transition-colors hover:bg-line/60">
          <span className="min-w-0"><span className="block text-sm text-mute">Next</span><span className="block truncate font-display text-lg font-semibold">{next.name}</span></span>
          <ArrowRightIcon width={18} height={18} className="shrink-0 text-mute transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </main>
    <SiteFooter />
    </>
  );
}
