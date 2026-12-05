import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Info, MailCheck, RefreshCw } from "lucide-react";
import AuthShell from "../../components/auth/AuthShell";
import { showToast } from "../../utils/toast";

const OTP_LENGTH = 4;

function formatCountdown(total) {
  return `0:${String(total).padStart(2, "0")}`;
}

export default function VerifyEmail() {
  const [code, setCode] = useState(Array(OTP_LENGTH).fill(""));
  const [seconds, setSeconds] = useState(30);
  const [error, setError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const inputs = useRef([]);

  useEffect(() => {
    if (seconds <= 0) return undefined;
    const timer = setTimeout(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  function focusAt(index) {
    inputs.current[index]?.focus();
  }

  function setDigit(index, value) {
    const digits = value.replace(/\D/g, "");
    const next = [...code];
    next[index] = digits.slice(-1);
    setCode(next);
    setError("");
    if (next[index] && index < OTP_LENGTH - 1) focusAt(index + 1);
  }

  function handlePaste(event, index) {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH - index);
    if (!digits) return;
    const next = [...code];
    digits.split("").forEach((digit, offset) => {
      next[index + offset] = digit;
    });
    setCode(next);
    setError("");
    focusAt(Math.min(index + digits.length, OTP_LENGTH - 1));
  }

  function handleKeyDown(event, index) {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      event.preventDefault();
      const next = [...code];
      next[index - 1] = "";
      setCode(next);
      focusAt(index - 1);
    }
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusAt(index - 1);
    }
    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusAt(index + 1);
    }
  }

  function resendCode() {
    setSeconds(30);
    setCode(Array(OTP_LENGTH).fill(""));
    setError("");
    showToast.info("Code resent (demo)", { description: "No email was actually sent." });
    focusAt(0);
  }

  async function submit(event) {
    event.preventDefault();
    const missingIndex = code.findIndex((digit) => !digit);
    if (missingIndex !== -1) {
      setError("Enter all four digits to continue.");
      showToast.warning("Incomplete code", { description: "Enter all four digits to verify." });
      focusAt(missingIndex);
      return;
    }

    setIsVerifying(true);
    const toastId = showToast.loading("Verifying code…", {
      description: "This is a demo check.",
    });
    await new Promise((resolve) => setTimeout(resolve, 650));
    setIsVerifying(false);
    setVerified(true);
    showToast.update(toastId, "success", "Email verified (demo)", {
      description: "Nothing was stored — continue to the dashboard to explore.",
    });
  }

  return (
    <AuthShell
      badge="Verify email"
      title="Confirm your email address"
      subtitle="We prepared a 4-digit code for manish@nexora.io. Enter it below to preview the activation flow."
      asideTitle="Onboarding that feels finished."
      asideText="Verification, reset, lock and error screens are all part of the template — so your first-run experience never falls back to a bare form."
      footer={
        <p>
          Wrong email? <Link to="/register">Start over</Link>
        </p>
      }
    >
      {verified ? (
        <div className="auth-success">
          <div className="auth-success-icon">
            <CheckCircle2 size={24} aria-hidden="true" />
          </div>
          <h3>Email verified</h3>
          <p>
            This is a demo confirmation. In a live product the account would now be active and ready
            to use.
          </p>
          <Link to="/dashboard" className="btn btn-block btn-lg">
            Continue to dashboard <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/login" className="btn btn-ghost btn-block">
            Back to sign in
          </Link>
          <p className="auth-demo-note">
            <Info size={14} aria-hidden="true" /> Demo only — verification is not
            persisted.
          </p>
        </div>
      ) : (
        <form className="auth-form" onSubmit={submit} noValidate>
          <div
            className="otp-row"
            role="group"
            aria-label="Verification code"
            aria-describedby={error ? "otp-error" : "otp-hint"}
          >
            {code.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                ref={(element) => {
                  inputs.current[index] = element;
                }}
                className={`otp-input ${error ? "error" : ""}`}
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit}
                onChange={(event) => setDigit(index, event.target.value)}
                onPaste={(event) => handlePaste(event, index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                aria-label={`Digit ${index + 1}`}
                aria-invalid={error ? "true" : undefined}
                autoFocus={index === 0}
              />
            ))}
          </div>

          {error ? (
            <span className="field-error" id="otp-error" role="alert">
              {error}
            </span>
          ) : (
            <span className="hint" id="otp-hint">
              Demo tip: any four digits will pass.
            </span>
          )}

          <div className="auth-inline-row auth-resend-row">
            <span className="muted text-xs" aria-live="polite">
              {seconds > 0 ? (
                <>
                  Resend code in <strong>{formatCountdown(seconds)}</strong>
                </>
              ) : (
                "Did not receive the code?"
              )}
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={resendCode}
              disabled={seconds > 0 || isVerifying}
            >
              <RefreshCw size={14} aria-hidden="true" />
              {seconds > 0 ? "Resend locked" : "Resend code"}
            </button>
          </div>

          <button type="submit" className="btn btn-block btn-lg" disabled={isVerifying}>
            {isVerifying ? (
              <>
                <span className="spinner light" aria-hidden="true" />
                Verifying…
              </>
            ) : (
              <>
                <MailCheck size={16} aria-hidden="true" /> Verify email
              </>
            )}
          </button>

          <Link to="/login" className="btn btn-ghost btn-block">
            Back to sign in
          </Link>

          <p className="auth-demo-note">
            <Info size={14} aria-hidden="true" /> Demo only — no email is sent and
            nothing is persisted.
          </p>
        </form>
      )}
    </AuthShell>
  );
}
