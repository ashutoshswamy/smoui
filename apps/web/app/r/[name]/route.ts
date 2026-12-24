import { itemNames, registryFile } from "../../../lib/shadcn";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => itemNames.map((n) => ({ name: `${n}.json` }));

/** The shadcn registry: /r/button.json is what `npx shadcn add` downloads. */
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const item = registryFile(name.replace(/\.json$/, ""));
  return item ? Response.json(item) : new Response("Not found", { status: 404 });
}
