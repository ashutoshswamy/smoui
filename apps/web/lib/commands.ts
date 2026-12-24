/** The shadcn CLI command that copies one component into a project. Kept apart from nav.ts so client code can import it without the registry. */
export const addCommand = (site: string, slug: string) => `npx shadcn@latest add ${site}/r/${slug}.json`;
