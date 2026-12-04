import { useState } from "react";
import { Link } from "react-router-dom";
import { MailCheck, RefreshCw } from "lucide-react";
import AuthShell from "../../components/auth/AuthShell";
import { showToast } from "../../utils/toast";

export default function VerifyEmail() {
  const [code, setCode] = useState(["", "", "", ""]);
  const [resent, setResent] = useState(false);

  function setDigit(index, value) {
    if (!/^\d?$/.test(value)) return;
    const next = [...code];
    next[index] = value;
    setCode(next);
    if (value && index < 3) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  }

  function submit(event) {
    event.preventDefault();
    if (code.some((digit) => !digit)) {
      showToast.warning("Incomplete code", { description: "Enter all four digits to verify." });
      return;
    }
    showToast.success("Email verified", { description: "Your account is ready to use." });
  }

  return (
    <AuthShell
      badge="Verify email"
      title="Confirm your email address"
      subtitle="We sent a 4-digit code to manish@nexora.io. Enter it below to activate your workspace."
      asideTitle="Onboarding that feels finished."
      asideText="Verification, reset, lock and error screens are all part of the template — so your first-run experience never falls back to a bare form."
    >
      <form className="auth-form" onSubmit={submit}>
        <div className="otp-row" role="group" aria-label="Verification code">
          {code.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              className="otp-input"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(event) => setDigit(index, event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digit && index > 0) {
                  document.getElementById(`otp-${index - 1}`)?.focus();
                }
              }}
              aria-label={`Digit ${index + 1}`}
            />
          ))}
        </div>

        <div className="auth-inline-row">
          <span className="muted text-xs">Did not receive it?</span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setResent(true);
              showToast.info("Code resent", { description: "A new code is on its way (demo)." });
            }}
            disabled={resent}
          >
            <RefreshCw size={14} /> {resent ? "Sent" : "Resend code"}
          </button>
        </div>

        <button type="submit" className="btn btn-block btn-lg">
          <MailCheck size={16} /> Verify email
        </button>

        <Link to="/login" className="btn btn-ghost btn-block">
          Back to sign in
        </Link>
      </form>
    </AuthShell>
  );
}
