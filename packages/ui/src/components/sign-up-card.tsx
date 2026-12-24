import type { ReactNode } from "react";
import { useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { corner, EDGE, FILL2, INVERSE, NEGATIVE, ON_INVERSE } from "./tokens";
import { FloatingInput } from "./floating-input";
import { PasswordInput } from "./password-input";
import { Checkbox } from "./checkbox";
import { StatefulButton } from "./stateful-button";

export interface SignUpValues {
  name: string;
  email: string;
  password: string;
}
export interface SignUpCardProps {
  /** Create the account. Resolve to succeed. Reject with an Error and its message is shown on the card, which shakes. */
  onSubmit: (values: SignUpValues) => void | Promise<unknown>;
  title?: ReactNode;
  description?: ReactNode;
  /** Buttons for other ways in (single sign-on, passkey), shown above the form. */
  providers?: ReactNode;
  /** Below the button: "Already have an account?" and the like. */
  footer?: ReactNode;
  /** Label next to the required checkbox. Pass links to your terms here. */
  terms?: ReactNode;
  minLength?: number;
  submitLabel?: ReactNode;
  className?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Complete sign-up card. Name, email and a password with a live strength meter, a required terms checkbox, inline errors, and a submit button that morphs through working, done and failed. A rejected sign-up shakes the card and shows your message. */
export function SignUpCard({ onSubmit, title = "Create your account", description = "It takes less than a minute.", providers, footer, terms = "I agree to the terms", minLength = 8, submitLabel = "Create account", className }: SignUpCardProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; agree?: string }>({});
  const [failure, setFailure] = useState("");
  const shake = useAnimationControls();
  const reduce = useReducedMotion();
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const bad = () => { if (!reduce) shake.start({ x: [0, -9, 8, -5, 3, 0], transition: { duration: 0.4 } }); };
  const clear = (k: keyof typeof errors) => setErrors((x) => ({ ...x, [k]: undefined }));
  const submit = async () => {
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Enter your name.";
    if (!EMAIL.test(email)) next.email = email ? "That does not look like an email address." : "Enter your email.";
    if (password.length < minLength) next.password = `Use at least ${minLength} characters.`;
    if (!agree) next.agree = "Agree to the terms to continue.";
    setErrors(next);
    setFailure("");
    if (Object.keys(next).length) { bad(); (next.name ? nameRef : next.email ? emailRef : null)?.current?.focus(); throw new Error("invalid"); }
    try {
      await onSubmit({ name: name.trim(), email: email.trim(), password });
    } catch (e) {
      setFailure(e instanceof Error && e.message ? e.message : "We could not create that account.");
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
        <FloatingInput ref={nameRef} label="Full name" name="name" autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); clear("name"); }} error={errors.name} />
        <FloatingInput ref={emailRef} label="Email" type="email" name="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); clear("email"); }} error={errors.email} />
        <PasswordInput name="password" autoComplete="new-password" value={password} onChange={(e) => { setPassword(e.target.value); clear("password"); }} error={errors.password} />
        <div style={{ display: "grid", gap: 6, fontSize: 14 }}>
          <Checkbox checked={agree} onChange={(v) => { setAgree(v); clear("agree"); }}>{terms}</Checkbox>
          {errors.agree && <p role="alert" style={{ margin: 0, fontSize: 13, color: NEGATIVE }}>{errors.agree}</p>}
        </div>
        {failure && <p role="alert" style={{ margin: 0, fontSize: 13, color: NEGATIVE }}>{failure}</p>}
        <StatefulButton type="submit" onClick={submit} loadingLabel="Creating account" successLabel="Welcome aboard" errorLabel="Try again" resetMs={1600} style={{ width: "100%", height: 48, border: 0, background: INVERSE, color: ON_INVERSE, font: "inherit", fontSize: 15, fontWeight: 600 }}>
          {submitLabel}
        </StatefulButton>
      </form>
      {footer && <div style={{ marginTop: 18, fontSize: 14, textAlign: "center", opacity: 0.75 }}>{footer}</div>}
    </motion.div>
  );
}
