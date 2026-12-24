import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Icon } from "./icon";
import { corner, FILL1, FILL3, SPRING } from "./tokens";

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export interface TreeProps {
  nodes: TreeNode[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  /** Ids open on first render. */
  defaultOpen?: string[];
  label?: string;
  className?: string;
}

type Flat = { node: TreeNode; depth: number; parent?: string };

/** A file tree. Folders open with a spring and the chevron turns; the selected row glows. Arrow keys walk it: Right opens or steps in, Left closes or steps out, Enter selects. */
export function Tree({ nodes, value, defaultValue, onChange, defaultOpen = [], label = "Tree", className }: TreeProps) {
  const [inner, setInner] = useState(defaultValue);
  const sel = value ?? inner;
  const [open, setOpen] = useState(new Set(defaultOpen));
  const [focus, setFocus] = useState(nodes[0]?.id);
  const root = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  const flat: Flat[] = [];
  const walk = (ns: TreeNode[], depth: number, parent?: string) => ns.forEach((n) => { flat.push({ node: n, depth, parent }); if (n.children && open.has(n.id)) walk(n.children, depth + 1, n.id); });
  walk(nodes, 0);

  const toggle = (id: string) => setOpen((o) => { const s = new Set(o); s.has(id) ? s.delete(id) : s.add(id); return s; });
  const select = (id: string) => { setInner(id); onChange?.(id); };
  const go = (id?: string) => { if (!id) return; setFocus(id); requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-node="${id}"]`)?.focus()); };

  const key = (e: React.KeyboardEvent, i: number) => {
    const f = flat[i], has = !!f.node.children?.length, isOpen = open.has(f.node.id);
    if (e.key === "ArrowDown") { e.preventDefault(); go(flat[i + 1]?.node.id); }
    else if (e.key === "ArrowUp") { e.preventDefault(); go(flat[i - 1]?.node.id); }
    else if (e.key === "ArrowRight") { e.preventDefault(); if (has && !isOpen) toggle(f.node.id); else if (has) go(flat[i + 1]?.node.id); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); if (has && isOpen) toggle(f.node.id); else go(f.parent); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (has) toggle(f.node.id); else select(f.node.id); }
    else if (e.key === "Home") { e.preventDefault(); go(flat[0].node.id); }
    else if (e.key === "End") { e.preventDefault(); go(flat[flat.length - 1].node.id); }
  };

  const render = (ns: TreeNode[], depth: number): React.ReactNode => ns.map((n) => {
    const i = flat.findIndex((f) => f.node.id === n.id), has = !!n.children?.length, isOpen = open.has(n.id), on = sel === n.id;
    return (
      <li key={n.id} role="none">
        <div
          role="treeitem" data-node={n.id} aria-level={depth + 1} aria-expanded={has ? isOpen : undefined} aria-selected={on} tabIndex={focus === n.id ? 0 : -1}
          onClick={() => { setFocus(n.id); has ? toggle(n.id) : select(n.id); }} onFocus={() => setFocus(n.id)} onKeyDown={(e) => i >= 0 && key(e, i)}
          style={{ display: "flex", alignItems: "center", gap: 8, height: 36, padding: `0 10px 0 ${10 + depth * 18}px`, borderRadius: corner(12), cursor: "pointer", fontSize: 14, background: on ? FILL3 : "transparent", fontWeight: on ? 600 : 400, transition: reduce ? undefined : "background .2s", userSelect: "none" }}
          onPointerEnter={(e) => { if (!on) e.currentTarget.style.background = FILL1; }} onPointerLeave={(e) => { if (!on) e.currentTarget.style.background = "transparent"; }}
        >
          <motion.span aria-hidden animate={{ rotate: isOpen ? 90 : 0 }} transition={SPRING.settle} style={{ display: "grid", width: 16, opacity: has ? 0.7 : 0 }}><Icon name="chevronRight" size={14} strokeWidth={2.4} /></motion.span>
          <Icon name={has ? "folder" : "document"} size={17} style={{ opacity: 0.7, flexShrink: 0 }} />
          <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{n.label}</span>
        </div>
        {has && (
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.ul role="group" initial={reduce ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={reduce ? { duration: 0 } : { height: SPRING.calm, opacity: { duration: 0.2 } }} style={{ listStyle: "none", margin: 0, padding: 0, overflow: "hidden" }}>
                {render(n.children!, depth + 1)}
              </motion.ul>
            )}
          </AnimatePresence>
        )}
      </li>
    );
  });

  return <ul ref={root} role="tree" aria-label={label} className={className} style={{ listStyle: "none", margin: 0, padding: 0, width: "100%" }}>{render(nodes, 0)}</ul>;
}
