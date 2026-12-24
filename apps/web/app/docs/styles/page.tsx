import Link from "next/link";
import { CodeBlock } from "../../../components/code-block";
import { DocsShell } from "../../../components/docs-shell";
import { StyleSample } from "../../../components/style-demos";
import { addCommand } from "../../../lib/commands";
import { SITE_URL, pageMeta } from "../../../lib/site";

export const metadata = pageMeta("/docs/styles", "Five styles for every React component", "Five named styles restyle every smoui component at once: soft, outline, raised, round and sharp. Buttons, fields, cards and menus always match.");

const STYLES = [
  ["soft", "Flat tinted fills and 12px corners. The default."],
  ["outline", "A hairline edge on every control and panel, with paler fills and tighter corners."],
  ["raised", "Soft fills with a small shadow, so controls sit above the page."],
  ["round", "Full pills for controls and wide corners for panels."],
  ["sharp", "Square corners everywhere."],
] as const;

const VARS = [
  ["--smoui-radius", "Multiplies the corners of controls. 1 is the default, 0 is square"],
  ["--smoui-radius-panel", "The same for cards, menus and dialogs. Follows --smoui-radius when unset"],
  ["--smoui-pill", "Corner of free-standing buttons, chips and tracks"],
  ["--smoui-edge", "Box shadow on controls and panels. Use an inset one for an outline"],
  ["--smoui-lift", "Box shadow on solid buttons"],
  ["--smoui-fill-1, --smoui-fill-2, --smoui-fill-3", "The three tints, from palest to strongest"],
];

export default function Page() {
  return (
    <DocsShell current="docs" toc={[...STYLES.map(([n]) => ({ id: n, name: n[0].toUpperCase() + n.slice(1) })), { id: "use", name: "Use a style" }, { id: "own", name: "Make your own" }]}>
      <article className="doc">
        <h1>Styles</h1>
        <p>A style sets the corners, edges, fills and shadows of every component at once. Whatever your buttons look like, your fields, cards and menus look the same.</p>

        {STYLES.map(([name, text]) => (
          <section key={name}>
            <h2 id={name} className="capitalize">{name}</h2>
            <p className="mb-4">{text}</p>
            <StyleSample name={name} />
          </section>
        ))}

        <h2 id="use">Use a style</h2>
        <p>With the package, wrap your app, or any part of it. Menus and dialogs opened from inside keep the style.</p>
        <CodeBlock code={`import { Button, Input, StyleProvider } from "@ashutoshswamy/smoui";\n\n<StyleProvider name="outline">\n  <Input placeholder="name@company.com" />\n  <Button>Subscribe</Button>\n</StyleProvider>`} />
        <p>With the shadcn CLI, one command writes the style to your <code>:root</code>. Run it again with another name to switch.</p>
        <CodeBlock lang="bash" code={addCommand(SITE_URL, "style-outline")} />

        <h2 id="own">Make your own</h2>
        <p>A style is a handful of CSS variables. Set them on <code>:root</code> and leave out <code>StyleProvider</code>. Colours are separate: see <Link href="/docs/theming">Theming</Link>.</p>
        <CodeBlock lang="css" code={`:root {\n  --smoui-radius: 0.5;\n  --smoui-pill: 6px;\n  --smoui-edge: inset 0 0 0 1px color-mix(in srgb, currentColor 20%, transparent);\n}`} />
        <table className="mt-6 w-full text-left text-sm">
          <thead><tr className="border-b border-line text-mute"><th scope="col" className="py-2 pr-6 font-medium">Variable</th><th scope="col" className="py-2 font-medium">Used for</th></tr></thead>
          <tbody>{VARS.map(([v, use]) => <tr key={v} className="align-top"><th scope="row" className="py-2 pr-6 font-mono text-[13px] font-medium leading-relaxed">{v.split(", ").map((x) => <span key={x} className="block">{x}</span>)}</th><td className="py-2">{use}</td></tr>)}</tbody>
        </table>
      </article>
    </DocsShell>
  );
}
