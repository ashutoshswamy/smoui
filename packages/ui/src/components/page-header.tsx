import type { ReactNode } from "react";

export interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** Above the title: Breadcrumbs or a back link. */
  before?: ReactNode;
  /** Buttons on the right. They wrap under the title when there is no room. */
  actions?: ReactNode;
  /** Heading level. Default 1. */
  level?: 1 | 2 | 3;
  className?: string;
}

/** The top of a screen: where you are, what it is, and what you can do here. */
export function PageHeader({ title, description, before, actions, level = 1, className }: PageHeaderProps) {
  const H = `h${level}` as const;
  return (
    <header className={className} style={{ display: "grid", gap: 10, width: "100%" }}>
      {before}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
        <div style={{ display: "grid", gap: 4, flex: "1 1 220px", minWidth: 0 }}>
          <H style={{ margin: 0, fontSize: [28, 22, 18][level - 1], fontWeight: 600, lineHeight: 1.2, letterSpacing: "-0.02em", textWrap: "balance" }}>{title}</H>
          {description && <p style={{ margin: 0, maxWidth: "60ch", fontSize: 15, lineHeight: 1.5, opacity: 0.7 }}>{description}</p>}
        </div>
        {actions && <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{actions}</div>}
      </div>
    </header>
  );
}
