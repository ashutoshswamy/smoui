import type { ReactElement, ReactNode } from "react";
import { cloneElement, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FADE_BLUR, INK, NEGATIVE } from "./tokens";

interface ControlProps {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
}

export interface FieldProps {
  label: ReactNode;
  /** One form control: Input, Textarea, NativeSelect or any element that accepts id and aria props. */
  children: ReactElement<ControlProps>;
  hint?: ReactNode;
  /** Replaces the hint and marks the control invalid. */
  error?: ReactNode;
  required?: boolean;
  className?: string;
}

/** Label, control and message, wired together for you: the label points at the control, and the hint or error is announced with it. */
export function Field({ label, children, hint, error, required, className }: FieldProps) {
  const auto = useId();
  const id = children.props.id ?? auto;
  const reduce = useReducedMotion();
  const message = error ?? hint;
  return (
    <div className={className} style={{ display: "grid", gap: 7, width: "100%" }}>
      <label htmlFor={id} style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>
        {label}
        {required && <span aria-hidden style={{ marginLeft: 3, opacity: 0.6 }}>*</span>}
      </label>
      {cloneElement(children, { id, required: required ?? children.props.required, "aria-describedby": message ? `${id}-msg` : children.props["aria-describedby"], "aria-invalid": error ? true : children.props["aria-invalid"] })}
      <AnimatePresence initial={false} mode="wait">
        {message && (
          <motion.p
            key={error ? "error" : "hint"}
            id={`${id}-msg`}
            role={error ? "alert" : undefined}
            initial={reduce ? false : { opacity: 0, y: -5, filter: "blur(3px)" }}
            animate={{ opacity: error ? 1 : 0.7, y: 0, filter: "blur(0px)" }}
            exit={reduce ? undefined : { opacity: 0, y: -3, filter: "blur(3px)" }}
            transition={FADE_BLUR}
            style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: error ? `color-mix(in srgb, ${NEGATIVE} 72%, ${INK})` : "inherit" }}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
