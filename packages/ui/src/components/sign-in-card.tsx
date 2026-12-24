import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, INVERSE, NEGATIVE, ON_INVERSE } from "./tokens";
import { FloatingInput } from "./floating-input";
import { PasswordInput } from "./password-input";
import { Checkbox } from "./checkbox";
import { StatefulButton } from "./stateful-button";

export interface SignInValues {
  email: string;
  password: string;
  remember: boolean;
}
export interface SignInCardProps {
  /** Your sign-in call. Resolve to succeed. Reject with an Error and its message is shown on the card, which shakes. */
  onSubmit: (values: SignInValues) => void | Promise<unknown>;
  title?: ReactNode;
  description?: ReactNode;
  /** Buttons for other ways in (single sign-on, passkey), shown above the form. */
  providers?: ReactNode;
  /** Below the button: "Create an account" and the like. */
  footer?: ReactNode;
  forgotHref?: string;
  submitLabel?: ReactNode;
  className?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Complete sign-in card. Real form semantics (Enter submits, autofill works), inline field errors, and a submit button that morphs through working, done and failed. A rejected sign-in shakes the card and shows your error message. */
export function SignInCard({ onSubmit, title = "Welcome back", description = "Sign in to continue.", providers, footer, forgotHref = "#", submitLabel = "Sign in", className }: SignInCardProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [failure, setFailure] = useState("");
  const shake = useAnimationControls();
  const reduce = useReducedMotion();
  const emailRef = useRef<HTMLInputElement>(null);

  const bad = () => { if (!reduce) shake.start({ x: [0, -9, 8, -5, 3, 0], transition: { duration: 0.4 } }); };
  const submit = async () => {
    const next: typeof errors = {};
    if (!EMAIL.test(email)) next.email = email ? "That does not look like an email address." : "Enter your email.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    setFailure("");
    if (next.email || next.password) { bad(); if (next.email) emailRef.current?.focus(); throw new Error("invalid"); }
    try {
      await onSubmit({ email: email.trim(), password, remember });
    } catch (e) {
      setFailure(e instanceof Error && e.message ? e.message : "Those details did not match.");
      bad();
      throw e;
    }
  };

  return (
    <motion.div animate={shake} className={className} style={{ width: "100%", maxWidth: 380, padding: 28, borderRadius: corner(28), background: FILL2, boxShadow: EDGE }}>
      <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>{title}</h2>
      {description && <p style={{ margin: "6px 0 0", fontSize: 14, opacity: 0.65 }}>{description}</p>}
      {providers && <div style={{ display: "grid", gap: 8, marginTop: 20 }}>{providers}</div>}
      <form noValidate onSubmit={(e) => e.preventDefault()} style={{ display: "grid", gap: 14, marginTop: providers ? 16 : 22 }}>
        <FloatingInput ref={emailRef} label="Email" type="email" name="email" autoComplete="username" value={email} onChange={(e) => { setEmail(e.target.value); setErrors((x) => ({ ...x, email: undefined })); }} error={errors.email} />
        <PasswordInput showStrength={false} name="password" autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setErrors((x) => ({ ...x, password: undefined })); }} error={errors.password} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, fontSize: 14 }}>
          <Checkbox checked={remember} onChange={setRemember}>Remember me</Checkbox>
          <a href={forgotHref} style={{ color: "inherit", opacity: 0.7 }}>Forgot password?</a>
        </div>
        {failure && <p role="alert" style={{ margin: 0, fontSize: 13, color: NEGATIVE }}>{failure}</p>}
        <StatefulButton type="submit" onClick={submit} loadingLabel="Signing in" successLabel="Signed in" errorLabel="Try again" resetMs={1600} style={{ width: "100%", height: 48, border: 0, background: INVERSE, color: ON_INVERSE, font: "inherit", fontSize: 15, fontWeight: 600 }}>
          {submitLabel}
        </StatefulButton>
      </form>
      {footer && <div style={{ marginTop: 18, fontSize: 14, textAlign: "center", opacity: 0.75 }}>{footer}</div>}
    </motion.div>
  );
}
