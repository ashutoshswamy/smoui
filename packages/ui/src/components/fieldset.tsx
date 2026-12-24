import type { FieldsetHTMLAttributes, ReactNode } from "react";
import { useId } from "react";

export interface FieldsetProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend: ReactNode;
  description?: ReactNode;
}

/** A titled group of fields. Built on the native element, so disabling it disables every control inside. */
export function Fieldset({ legend, description, children, style, ...rest }: FieldsetProps) {
  const id = useId();
  return (
    <fieldset aria-describedby={description ? id : undefined} {...rest} style={{ minWidth: 0, width: "100%", margin: 0, padding: 0, border: 0, ...style }}>
      <legend style={{ padding: 0, fontSize: 16, fontWeight: 600, lineHeight: 1.3 }}>{legend}</legend>
      {description && <p id={id} style={{ margin: "4px 0 0", fontSize: 14, lineHeight: 1.5, opacity: 0.7 }}>{description}</p>}
      <div style={{ display: "grid", gap: 18, marginTop: 18 }}>{children}</div>
    </fieldset>
  );
}
