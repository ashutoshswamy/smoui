import Link from "next/link";
import { CodeBlock } from "../../../components/code-block";
import { DocsShell } from "../../../components/docs-shell";
import { addCommand } from "../../../lib/commands";
import { SITE_URL, pageMeta } from "../../../lib/site";

export const metadata = pageMeta("/docs/installation", "Install smoui in React or Next.js", "Add animated React components to your project with the shadcn CLI, or install the smoui npm package. Setup for React, Next.js and Tailwind CSS.");

export default function Page() {
  return (
    <DocsShell current="docs" toc={[{ id: "cli", name: "shadcn CLI" }, { id: "namespace", name: "Short names" }, { id: "npm", name: "npm package" }, { id: "which", name: "Which to pick" }]}>
      <article className="doc">
        <h1>Installation</h1>
        <p>Copy components into your project with the shadcn CLI, or install them all as a package. Both need React 18 or newer.</p>

        <h2 id="cli">shadcn CLI</h2>
        <p>Your project needs a <code>components.json</code>. If it has none, run <code>npx shadcn@latest init</code> first. Then add a component by its address:</p>
        <CodeBlock lang="bash" code={addCommand(SITE_URL, "button")} />
        <p>The files land in <code>components/smoui</code>, and <code>motion</code> is installed if it is missing. Shared helpers such as <code>tokens.ts</code> are written once and reused by the next component you add.</p>
        <CodeBlock code={`import { Button } from "@/components/smoui/button";\n\n<Button onClick={save}>Save changes</Button>`} />

        <h2 id="namespace">Short names</h2>
        <p>Register smoui once in <code>components.json</code>:</p>
        <CodeBlock lang="json" code={`{\n  "registries": {\n    "@smoui": "${SITE_URL}/r/{name}.json"\n  }\n}`} />
        <p>Then add components by name, several at a time:</p>
        <CodeBlock lang="bash" code="npx shadcn@latest add @smoui/button @smoui/field @smoui/toaster" />

        <h2 id="npm">npm package</h2>
        <CodeBlock lang="bash" code="npm install @ashutoshswamy/smoui" />
        <CodeBlock code={`import { Button } from "@ashutoshswamy/smoui";\n\n<Button onClick={save}>Save changes</Button>`} />

        <h2 id="which">Which to pick</h2>
        <p>Copy the source when you expect to change how a component looks or behaves. Install the package when you want fixes to arrive with an update. You can mix them: the props are the same.</p>
        <p>Next, <Link href="/docs/theming">match the components to your theme</Link>.</p>
      </article>
    </DocsShell>
  );
}
