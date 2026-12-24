import Link from "next/link";
import type { ReactNode } from "react";
import { DOCS, NAV } from "../lib/nav";
import { SideNav } from "./side-nav";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Three columns for anything you read: sidebar, page, and the sections on this page. Below lg only the page is left, and the header search does the finding. */
export function DocsShell({ current, toc, children }: { current: "docs" | "components"; toc: readonly { id: string; name: string }[]; children: ReactNode }) {
  return (
    <>
      <SiteHeader current={current} />
      <div data-shell className="mx-auto grid max-w-[1400px] px-4 md:px-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[14rem_minmax(0,1fr)_10rem]">
        <aside className="hidden lg:block"><SideNav groups={NAV} docs={DOCS} /></aside>
        <main className="min-w-0 pb-24 pt-8 md:pt-10">
          {current === "docs" && (
            <nav aria-label="Docs pages" className="-mx-1 mb-8 flex flex-wrap gap-x-5 gap-y-2 px-1 text-sm lg:hidden">
              {DOCS.map((d) => <Link key={d.href} href={d.href} className="text-mute underline hover:text-ink">{d.name}</Link>)}
            </nav>
          )}
          {children}
        </main>
        <aside className="hidden xl:block">
          <nav aria-label="On this page" className="sticky top-14 py-10 text-sm">
            <p className="font-semibold">On this page</p>
            <ul className="mt-2">{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="block rounded-md py-1 text-mute transition-colors hover:text-ink">{t.name}</a></li>)}</ul>
          </nav>
        </aside>
      </div>
      <SiteFooter />
    </>
  );
}
