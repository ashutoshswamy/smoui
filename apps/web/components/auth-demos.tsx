"use client";
import { useRef, useState } from "react";
import { AccountSwitcher, ApiKeyField, MagicLinkForm, PasskeyButton, PasswordChecklist, PasswordInput, RecoveryCodes, SessionList, SignInCard, SignUpCard, UserMenu, VerifyCode } from "@ashutoshswamy/smoui";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function SignInDemo() {
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-3">
      <SignInCard
        title="Welcome back"
        description="Sign in to your workspace."
        onSubmit={async ({ email, password }) => {
          await wait(1100);
          if (email !== "demo@smoui.dev" || password !== "smoui123") throw new Error("That email and password do not match.");
        }}
        footer={<>New here? <a href="#" className="font-semibold underline">Create an account</a></>}
      />
      <p className="text-xs text-mute">Try demo@smoui.dev with smoui123, or anything else to see it fail.</p>
    </div>
  );
}

export function VerifyDemo() {
  return (
    <div className="grid justify-items-center gap-3">
      <VerifyCode sentTo="m***@smoui.dev" resendSeconds={20} onVerify={async (c) => { await wait(900); return c === "123456"; }} onResend={() => wait(300)} />
      <p className="text-xs text-mute">The right code is 123456.</p>
    </div>
  );
}

export function PasskeyDemo() {
  const tries = useRef(0); // every second attempt is refused, so both outcomes can be seen
  return <PasskeyButton onAuthenticate={async () => { await wait(1500); if (tries.current++ % 2 === 1) throw new Error("cancelled"); }} />;
}

export function ChecklistDemo() {
  const [v, setV] = useState("");
  return (
    <div className="grid w-full max-w-xs gap-4">
      <PasswordInput showStrength={false} value={v} onChange={(e) => setV(e.target.value)} label="New password" />
      <PasswordChecklist value={v} />
    </div>
  );
}

export function UserMenuDemo() {
  return (
    <div className="flex min-h-[330px] w-full justify-center pt-4">
      <UserMenu
        name="Mara Okonkwo"
        email="mara@smoui.dev"
        items={[{ id: "profile", label: "Your profile" }, { id: "settings", label: "Settings", hint: "Ctrl+," }, { id: "billing", label: "Billing" }]}
        onSignOut={() => {}}
      />
    </div>
  );
}

export function SignUpDemo() {
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-3">
      <SignUpCard
        terms={<>I agree to the <a href="#" className="font-semibold underline">terms</a></>}
        onSubmit={async ({ email }) => {
          await wait(1200);
          if (email === "taken@smoui.dev") throw new Error("An account with that email already exists.");
        }}
        footer={<>Have an account? <a href="#" className="font-semibold underline">Sign in</a></>}
      />
      <p className="text-xs text-mute">Use taken@smoui.dev to see it fail.</p>
    </div>
  );
}

export function MagicLinkDemo() {
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-3">
      <MagicLinkForm resendSeconds={15} onSend={async (e) => { await wait(900); if (e.startsWith("fail")) throw new Error("We could not reach that address."); }} />
      <p className="text-xs text-mute">Any email works. Start with "fail" to see an error.</p>
    </div>
  );
}

export function SessionsDemo() {
  return (
    <SessionList
      sessions={[
        { id: "mac", device: "MacBook Pro", detail: "Lisbon, active now", current: true },
        { id: "phone", device: "iPhone 15", detail: "Lisbon, 2 hours ago" },
        { id: "win", device: "Windows desktop", detail: "Porto, 3 days ago" },
        { id: "ipad", device: "iPad Air", detail: "Madrid, last week" },
      ]}
      onRevoke={async (id) => { await wait(900); if (id === "win") throw new Error("offline"); }}
      onRevokeOthers={() => wait(1000)}
    />
  );
}

export function AccountsDemo() {
  const [last, setLast] = useState("Mara Okonkwo");
  return (
    <div className="grid w-full max-w-sm justify-items-center gap-3">
      <AccountSwitcher
        accounts={[
          { id: "a", name: "Mara Okonkwo", email: "mara@smoui.dev" },
          { id: "b", name: "Studio Okonkwo", email: "hello@okonkwo.studio" },
          { id: "c", name: "Teo Marsh", email: "teo@marsh.dev" },
        ]}
        onSwitch={(id) => setLast({ a: "Mara Okonkwo", b: "Studio Okonkwo", c: "Teo Marsh" }[id] ?? "")}
        onAdd={() => {}}
      />
      <p className="text-xs text-mute">Acting as {last}.</p>
    </div>
  );
}

const CODES = ["7k2f-9qxa", "m3vd-81lp", "c9tz-4hre", "w5ns-d20b", "x8jy-6gqu", "p1fa-r7mc", "e4ob-k3wz", "h6ud-t95n"];
export const RecoveryDemo = () => <RecoveryCodes codes={CODES} onConfirm={() => wait(900)} />;

const mint = () => "demo_key_" + Array.from({ length: 24 }, () => "abcdefghijkmnpqrstuvwxyz23456789"[Math.floor(Math.random() * 32)]).join("");
export function ApiKeyDemo() {
  return <ApiKeyField value="demo_key_9f3kq2m7xv4ctb8wz1h6ypdn" meta="Created 12 Mar. Last used today." onRegenerate={async () => { await wait(1000); return mint(); }} />;
}
