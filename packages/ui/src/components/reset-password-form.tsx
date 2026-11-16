import { useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { PasswordInput } from "./password-input";
import { PasswordChecklist } from "./password-checklist";
import { StatefulButton } from "./stateful-button";

export interface ResetPasswordFormProps {
  /** Save the new password. Resolve to succeed. Reject with an Error and its message is shown. */
  onSubmit: (password: string) => void | Promise<unknown>;
  title?: string;
  description?: string;
  minLength?: number;
  className?: string;
}

/** Choose a new password. The checklist ticks as rules are met, the second field says when it matches, and the button stays quiet until both are right. A rejected save shakes the form and shows why. */
export function ResetPasswordForm({ onSubmit, title = "Choose a new password", description = "You will be signed out of other devices.", minLength = 8, className }: ResetPasswordFormProps) {
  const reduce = useReducedMotion();
  const shake = useAnimationControls();
  const [pw, setPw] = useState("");
  const [again, setAgain] = useState("");
  const [error, setError] = useState("");
  const strong = pw.length >= minLength && /[a-z]/.test(pw) && /[A-Z]/.test(pw) && /\d/.test(pw);
  const mismatch = again.length > 0 && again !== pw;
  const ready = strong && again === pw;

  const save = async () => {
    if (!ready) { if (!reduce) shake.start({ x: [0, -9, 8, -5, 3, 0], transition: { duration: 0.4 } }); throw new Error("incomplete"); }
    setError("");
    try { await onSubmit(pw); } catch (e) { setError(e instanceof Error && e.message ? e.message : "We could not save that password."); if (!reduce) shake.start({ x: [0, -9, 8, -5, 3, 0], transition: { duration: 0.4 } }); throw e; }
  };

  return (
    <motion.form animate={shake} onSubmit={(e) => e.preventDefault()} className={className} style={{ display: "grid", gap: 16, width: "100%", maxWidth: 380 }} noValidate>
      <div style={{ display: "grid", gap: 4 }}>
        <h3 style={{ margin: 0, fontSize: 22, letterSpacing: "-0.02em" }}>{title}</h3>
        <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>{description}</p>
      </div>
      <PasswordInput label="New password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} showStrength />
      <PasswordChecklist value={pw} minLength={minLength} />
      <PasswordInput label="Confirm password" autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} error={mismatch ? "Passwords do not match." : undefined} hint={ready ? "Passwords match." : undefined} />
      <div aria-live="polite" style={{ minHeight: error ? 18 : 0, fontSize: 13, color: "var(--smoui-negative, #e5484d)" }}>{error}</div>
      <StatefulButton type="submit" onClick={save} loadingLabel="Saving" successLabel="Password updated" errorLabel="Try again" style={{ height: 48, width: "100%", opacity: ready ? 1 : 0.55 }}>Update password</StatefulButton>
    </motion.form>
  );
}
