import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main data-shell className="mx-auto grid min-h-[100dvh] max-w-xl content-center gap-5 px-4 py-16">
      <h1 className="text-4xl font-semibold">That page is not here</h1>
      <p className="text-lg text-mute">The component may have been renamed. Browse the full list or head back to the start.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/components" className="inline-flex rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-bg">Browse components</Link>
        <Link href="/" className="inline-flex rounded-lg bg-surface px-4 py-2.5 text-sm font-medium">Home</Link>
      </div>
    </main>
  );
}
