import Link from "next/link";
import { CodeBlock } from "../../../components/code-block";
import { DocsShell } from "../../../components/docs-shell";
import { addCommand } from "../../../lib/commands";
import { SITE_URL, pageMeta } from "../../../lib/site";

export const metadata = pageMeta("/docs/theming", "Theming React components with CSS variables", "The CSS variables smoui reads for colour, surfaces and type, and how to map them to an existing shadcn theme in light and dark mode.");

const VARS = [
  ["--smoui-accent, --smoui-on-accent", "Active states, highlights and bars, and the text on them"],
  ["--smoui-inverse, --smoui-on-inverse", "Primary buttons, tooltips and toasts, and the text on them"],
  ["--smoui-surface", "Opaque menus, popovers and dialogs"],
  ["--smoui-ink", "Text inside anything that opens over the page"],
  ["--smoui-positive, --smoui-warning, --smoui-negative", "Success, caution and error"],
  ["--smoui-object", "Free-standing objects such as the morphing island"],
  ["--smoui-knob", "Switch, slider and dial knobs"],
  ["--smoui-mono", "Typeface for code, keys and hex values"],
  ["--smoui-ring", "The gap color behind stacked avatars"],
];

export default function Page() {
  return (
    <DocsShell current="docs" toc={[{ id: "shadcn", name: "With shadcn" }, { id: "own", name: "Your own values" }, { id: "variables", name: "Variables" }]}>
      <article className="doc">
        <h1>Theming</h1>
        <p>Components follow the text color around them, so they work with no setup. Set a few CSS variables when you want your own accent and surfaces.</p>

        <h2 id="shadcn">With shadcn</h2>
        <p>If your project already has shadcn color variables on Tailwind v4, one command points smoui at them, in light and dark:</p>
        <CodeBlock lang="bash" code={addCommand(SITE_URL, "theme")} />

        <h2 id="own">Your own values</h2>
        <CodeBlock lang="css" code={`:root {\n  --smoui-accent: #2f3dff;\n  --smoui-on-accent: #ffffff;\n  --smoui-surface: #f3f4f6;\n}`} />
        <p>For corners, edges and fills, pick one of the <Link href="/docs/styles">named styles</Link> instead of setting values one by one.</p>
        <p>Variables cascade, so you can set them on any element to theme one part of a page. Menus and dialogs render at the end of the body: set <code>--smoui-surface</code> and <code>--smoui-ink</code> on <code>:root</code>, or on a <code>data-theme</code> selector, which they carry over from their trigger.</p>

        <h2 id="variables">Variables</h2>
        <p>All of them are optional and have a fallback.</p>
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-line text-mute"><th scope="col" className="py-2 pr-6 font-medium">Variable</th><th scope="col" className="py-2 font-medium">Used for</th></tr></thead>
          <tbody>{VARS.map(([v, use]) => <tr key={v} className="align-top"><th scope="row" className="py-2 pr-6 font-mono text-[13px] font-medium leading-relaxed">{v.split(", ").map((x) => <span key={x} className="block">{x}</span>)}</th><td className="py-2">{use}</td></tr>)}</tbody>
        </table>
      </article>
    </DocsShell>
  );
}
