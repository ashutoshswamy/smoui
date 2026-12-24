import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

export interface ScrollAreaProps {
  children: ReactNode;
  /** Accessible name: the area takes keyboard focus so arrow keys can scroll it. */
  label: string;
  /** Tallest it gets before it scrolls: px or any CSS length. Default 240. */
  maxHeight?: number | string;
  /** Depth of the edge fade in px. Default 28. */
  fade?: number;
  className?: string;
}

/** Native scrolling with edges that fade only while there is more to see in that direction. */
export function ScrollArea({ children, label, maxHeight = 240, fade = 28, className }: ScrollAreaProps) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ top: false, bottom: false });
  const read = () => {
    const el = box.current;
    if (!el) return;
    const top = el.scrollTop > 1, bottom = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
    setEdge((o) => (o.top === top && o.bottom === bottom ? o : { top, bottom }));
  };
  useEffect(() => {
    read();
    const ro = new ResizeObserver(read);
    if (box.current) ro.observe(box.current);
    if (inner.current) ro.observe(inner.current);
    return () => ro.disconnect();
  }, []);
  const mask = `linear-gradient(to bottom, transparent, #000 ${edge.top ? fade : 0}px, #000 calc(100% - ${edge.bottom ? fade : 0}px), transparent)`;
  return (
    <div ref={box} role="region" aria-label={label} tabIndex={0} onScroll={read} className={className} style={{ maxHeight, overflowY: "auto", overscrollBehavior: "contain", scrollbarWidth: "thin", outline: "none", maskImage: mask, WebkitMaskImage: mask }}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
