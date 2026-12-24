"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { CommandPalette, Kbd } from "@ashutoshswamy/smoui";
import type { NavGroup } from "../lib/nav";

/** Site search: smoui's own CommandPalette over every docs page and component. */
export function SiteSearch({ groups, docs }: { groups: NavGroup[]; docs: readonly { href: string; name: string }[] }) {
  const router = useRouter();
  const all = useMemo(() => [
    { heading: "Docs", items: docs.map((d) => ({ id: d.href, label: d.name, onSelect: () => router.push(d.href) })) },
    ...groups.map((g) => ({ heading: g.name, items: g.items.map((i) => ({ id: i.slug, label: i.name, keywords: `${g.name} ${i.slug.replaceAll("-", " ")}`, onSelect: () => router.push(`/components/${i.slug}`) })) })),
  ], [groups, docs, router]);
  return (
    <CommandPalette
      groups={all}
      placeholder="Search docs and components"
      triggerClassName="flex h-9 items-center gap-2 rounded-lg bg-surface px-3 text-sm text-mute transition-colors hover:text-ink md:w-60"
      trigger={<><MagnifyingGlassIcon width={16} height={16} aria-hidden /><span className="max-md:sr-only">Search</span><span className="ml-auto max-md:hidden"><Kbd keys={["⌘", "K"]} /></span></>}
    />
  );
}
