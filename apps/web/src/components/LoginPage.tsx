import { useState, type FormEvent } from "react";
import { requestEmailCode, submitEmailCode, isAllowedEmail } from "../auth";
import { useAuth } from "../AuthContext";

type Step = { kind: "email" } | { kind: "code"; email: string; session: string };

export function LoginPage() {
  const { login } = useAuth();
  const [step, setStep] = useState<Step>({ kind: "email" });
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleRequestCode(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!isAllowedEmail(email)) {
      setError("Sign-in is restricted to gft.com email addresses.");
      return;
    }
    setBusy(true);
    try {
      const session = await requestEmailCode(email);
      setStep({ kind: "code", email, session });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send a code — try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmitCode(e: FormEvent) {
    e.preventDefault();
    if (step.kind !== "code") return;
    setError(null);
    setBusy(true);
    try {
      const tokens = await submitEmailCode(step.email, code, step.session);
      login(step.email, tokens);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid or expired code — try again.");
    } finally {
      setBusy(false);
    }
  }

  if (step.kind === "email") {
    return (
      <div className="center-wrap">
        <div className="badge">Sign In</div>
        <p>Enter your gft.com email — we'll send you a one-time code, no password needed.</p>
        <form onSubmit={handleRequestCode} className="login-form">
          <input
            type="email"
            required
            placeholder="you@gft.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus
          />
          <button type="submit" disabled={busy}>
            {busy ? "Sending…" : "Send code"}
          </button>
        </form>
        {error && <p className="login-error">{error}</p>}
      </div>
    );
  }

  return (
    <div className="center-wrap">
      <div className="badge">Check Your Email</div>
      <p>
        We sent a code to <b>{step.email}</b>. Enter it below to sign in.
      </p>
      <form onSubmit={handleSubmitCode} className="login-form">
        <input
          type="text"
          inputMode="numeric"
          required
          placeholder="123456"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          autoFocus
        />
        <button type="submit" disabled={busy}>
          {busy ? "Verifying…" : "Verify code"}
        </button>
      </form>
      {error && <p className="login-error">{error}</p>}
      <button type="button" className="login-back" onClick={() => setStep({ kind: "email" })}>
        Use a different email
      </button>
    </div>
  );
}
