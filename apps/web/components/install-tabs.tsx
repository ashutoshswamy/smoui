import { addCommand } from "../lib/commands";
import { SITE_URL } from "../lib/site";
import { CodeBlock } from "./code-block";
import { Tabbed } from "./tabbed";

/** The two ways in, side by side: own the source, or depend on the package. */
export function InstallTabs({ slug, file, name }: { slug: string; file: string; name: string }) {
  return (
    <Tabbed
      label="Installation method"
      tabs={[
        { id: "cli", name: "Copy the source", content: (
          <div className="space-y-3">
            <CodeBlock lang="bash" code={addCommand(SITE_URL, slug)} />
            <CodeBlock code={`import { ${name} } from "@/components/smoui/${file}";`} />
          </div>
        ) },
        { id: "npm", name: "Install the package", content: (
          <div className="space-y-3">
            <CodeBlock lang="bash" code="npm install @ashutoshswamy/smoui" />
            <CodeBlock code={`import { ${name} } from "@ashutoshswamy/smoui";`} />
          </div>
        ) },
      ]}
    />
  );
}
