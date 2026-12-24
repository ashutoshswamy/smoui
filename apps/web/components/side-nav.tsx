"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import type { NavGroup } from "../lib/nav";

const row = "block truncate rounded-lg px-3 py-1.5 text-sm transition-colors";
const state = (on: boolean) => (on ? "bg-surface font-medium text-ink" : "text-mute hover:text-ink");

/** Docs sidebar. The current category starts open, and the current page is scrolled into the middle of the list, not the window. */
export function SideNav({ groups, docs }: { groups: NavGroup[]; docs: readonly { href: string; name: string }[] }) {
  const path = usePathname();
  const box = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = box.current, on = el?.querySelector<HTMLElement>("[aria-current=page]");
    if (el && on) el.scrollTop += on.getBoundingClientRect().top - el.getBoundingClientRect().top - el.clientHeight / 2;
  }, [path]);
  return (
    <nav ref={box} aria-label="Documentation" className="sticky top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain py-8 pr-2">
      <p className="px-3 pb-1.5 text-sm font-semibold">Get started</p>
      <ul>
        {docs.map((d) => <li key={d.href}><Link href={d.href} aria-current={path === d.href ? "page" : undefined} className={`${row} ${state(path === d.href)}`}>{d.name}</Link></li>)}
      </ul>
      <p className="px-3 pb-1.5 pt-6 text-sm font-semibold">Components</p>
      {groups.map((g) => (
        <details key={g.name} open={g.items.some((i) => path === `/components/${i.slug}`) || undefined} className="group">
          <summary className={`${row} flex cursor-pointer list-none items-center gap-2 text-mute hover:text-ink [&::-webkit-details-marker]:hidden`}>
            <ChevronRightIcon aria-hidden width={12} height={12} strokeWidth={2.4} className="shrink-0 transition-transform group-open:rotate-90 motion-reduce:transition-none" />
            {g.name}
            <span className="ml-auto text-xs tabular-nums">{g.items.length}</span>
          </summary>
          <ul className="pb-2 pl-5">
            {g.items.map((i) => {
              const href = `/components/${i.slug}`, on = path === href;
              return <li key={i.slug}><Link href={href} prefetch={false} aria-current={on ? "page" : undefined} className={`${row} ${state(on)}`}>{i.name}</Link></li>;
            })}
          </ul>
        </details>
      ))}
    </nav>
  );
}
