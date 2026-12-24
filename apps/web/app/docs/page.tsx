import Link from "next/link";
import { DocsShell } from "../../components/docs-shell";
import { NAV } from "../../lib/nav";
import { registry } from "../../lib/registry";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta("/docs", "Introduction to smoui for React", "What smoui is, how its animated React components are distributed through the shadcn CLI and npm, and the rules every component follows.");

export default function Page() {
  return (
    <DocsShell current="docs" toc={[{ id: "own", name: "Own the code" }, { id: "rules", name: "House rules" }, { id: "inside", name: "What is inside" }]}>
      <article className="doc">
        <h1>Introduction</h1>
        <p>smoui is a set of animated React components, from buttons and fields to charts, checkout and AI agent interfaces. Every animation tells the user what just happened.</p>

        <h2 id="own">Own the code</h2>
        <p>Every component is published in a registry that the <a href="https://ui.shadcn.com/docs/cli" target="_blank" rel="noopener noreferrer">shadcn CLI</a> can read. One command writes the component&apos;s source into your project, along with the small helpers it imports. After that it is your file: rename it, restyle it, delete the parts you do not need.</p>
        <p>If you would rather take updates than edits, the same components ship as the npm package <code>@ashutoshswamy/smoui</code>. <Link href="/docs/installation">Installation</Link> covers both.</p>

        <h2 id="rules">House rules</h2>
        <ul>
          <li>Flat fills mixed from the current text color, so components sit on any background.</li>
          <li>A small shared set of springs, so movement feels the same across the library.</li>
          <li>Every animation honors <code>prefers-reduced-motion</code>.</li>
          <li>No stylesheet and no provider. Colors come from optional <Link href="/docs/theming">CSS variables</Link>.</li>
          <li>One runtime dependency: <code>motion</code>.</li>
        </ul>

        <h2 id="inside">What is inside</h2>
        <p>{registry.length} components in {NAV.length} categories. <Link href="/components">Browse them all running live</Link>, or open any one for its code and props.</p>
      </article>
    </DocsShell>
  );
}
