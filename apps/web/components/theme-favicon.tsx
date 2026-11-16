"use client";

import { useEffect } from "react";

/** Keeps the tab icon in step with the site theme. The static icon can only follow the operating system's setting, so this swaps it when the site's own switch changes (the switch writes data-theme on <html>). */
export function ThemeFavicon() {
  useEffect(() => {
    const apply = () => {
      const href = document.documentElement.dataset.theme === "dark" ? "/logo-dark.svg" : "/logo-light.svg";
      const links = document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]');
      if (links.length) links.forEach((l) => { l.type = "image/svg+xml"; l.href = href; });
      else { const l = document.createElement("link"); l.rel = "icon"; l.type = "image/svg+xml"; l.href = href; document.head.appendChild(l); }
    };
    apply();
    const mo = new MutationObserver(apply);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return null;
}
