import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Info, Lock, LockKeyhole, LogIn } from "lucide-react";
import AuthShell from "../../components/auth/AuthShell";
import { showToast } from "../../utils/toast";

const PASSCODE_LENGTH = 4;

export default function LockScreen() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("passcode");
  const [code, setCode] = useState(Array(PASSCODE_LENGTH).fill(""));
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isUnlocking, setIsUnlocking] = useState(false);
  const inputs = useRef([]);

  function focusAt(index) {
    inputs.current[index]?.focus();
  }

  function setDigit(index, value) {
    const digits = value.replace(/\D/g, "");
    const next = [...code];
    next[index] = digits.slice(-1);
    setCode(next);
    setError("");
    if (next[index] && index < PASSCODE_LENGTH - 1) focusAt(index + 1);
  }

  function handlePaste(event, index) {
    event.preventDefault();
    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, PASSCODE_LENGTH - index);
    if (!digits) return;
    const next = [...code];
    digits.split("").forEach((digit, offset) => {
      next[index + offset] = digit;
    });
    setCode(next);
    setError("");
    focusAt(Math.min(index + digits.length, PASSCODE_LENGTH - 1));
  }

  function handleKeyDown(event, index) {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      event.preventDefault();
      const next = [...code];
      next[index - 1] = "";
      setCode(next);
      focusAt(index - 1);
    }
  }

  function switchMode() {
    setMode((value) => (value === "passcode" ? "password" : "passcode"));
    setError("");
  }

  async function unlock(event) {
    event.preventDefault();
    const isValid = mode === "passcode" ? code.every(Boolean) : password.length >= 4;

    if (!isValid) {
      const message =
        mode === "passcode"
          ? "Enter all four digits to unlock."
          : "Use at least 4 characters for this demo.";
      setError(message);
      showToast.error(mode === "passcode" ? "Incomplete passcode" : "Incorrect password", {
        description: message,
      });
      if (mode === "passcode") focusAt(code.findIndex((digit) => !digit));
      return;
    }

    setError("");
    setIsUnlocking(true);
    const toastId = showToast.loading("Unlocking workspace…", {
      description: "Checking your demo session.",
    });
    await new Promise((resolve) => setTimeout(resolve, 650));
    setIsUnlocking(false);
    showToast.update(toastId, "success", "Workspace unlocked (demo)", {
      description: "Welcome back, Manish. This is a preview session.",
    });
    navigate("/dashboard");
  }

  return (
    <AuthShell
      badge="Locked"
      title="Manish Maurya"
      subtitle="Your demo session is locked. Use the four-digit passcode or switch to a password."
      asideTitle="A calm pause, even mid-session."
      asideText="The lock screen reuses the same authentication shell, so your product stays consistent from first sign-up to a quick coffee break."
      footer={
        <p>
          Forgot your password? <Link to="/forgot-password">Reset it</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={unlock} noValidate>
        <div className="lock-avatar">
          <span className="avatar avatar-xl">MM</span>
          <span className="avatar-status" aria-hidden="true" />
        </div>
        <p className="lock-identity">Signed in as manish@nexora.io</p>

        {mode === "passcode" ? (
          <>
            <div
              className="otp-row"
              role="group"
              aria-label="Four digit passcode"
              aria-describedby={error ? "lock-error" : "lock-hint"}
            >
              {code.map((digit, index) => (
                <input
                  key={index}
                  id={`lock-otp-${index}`}
                  ref={(element) => {
                    inputs.current[index] = element;
                  }}
                  className={`otp-input ${error ? "error" : ""}`}
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => setDigit(index, event.target.value)}
                  onPaste={(event) => handlePaste(event, index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  aria-label={`Passcode digit ${index + 1}`}
                  aria-invalid={error ? "true" : undefined}
                  autoFocus={index === 0}
                />
              ))}
            </div>
            {error ? (
              <span className="field-error" id="lock-error" role="alert">
                {error}
              </span>
            ) : (
              <span className="hint" id="lock-hint">
                Demo tip: any four digits will unlock.
              </span>
            )}
          </>
        ) : (
          <div className="field">
            <label htmlFor="unlock-password">Password</label>
            <div className="input-icon-wrap">
              <Lock size={15} aria-hidden="true" />
              <input
                id="unlock-password"
                type={showPassword ? "text" : "password"}
                className={`input has-suffix ${error ? "error" : ""}`}
                placeholder="Enter password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={error ? "lock-password-error" : undefined}
                autoFocus
              />
              <button
                type="button"
                className="auth-field-action"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                {showPassword ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            </div>
            {error ? (
              <span className="error" id="lock-password-error" role="alert">
                {error}
              </span>
            ) : (
              <span className="hint">Demo tip: any 4+ characters will unlock.</span>
            )}
          </div>
        )}

        <button type="submit" className="btn btn-block btn-lg" disabled={isUnlocking}>
          {isUnlocking ? (
            <>
              <span className="spinner light" aria-hidden="true" />
              Unlocking…
            </>
          ) : (
            <>
              <LogIn size={16} aria-hidden="true" /> Unlock workspace
            </>
          )}
        </button>

        <div className="auth-mode-switch">
          <LockKeyhole size={14} aria-hidden="true" />
          <button type="button" className="auth-inline-link" onClick={switchMode}>
            {mode === "passcode" ? "Use a password instead" : "Use a four-digit passcode instead"}
          </button>
        </div>

        <Link to="/login" className="btn btn-ghost btn-block">
          Sign in as someone else
        </Link>

        <p className="auth-demo-note">
          <Info size={14} aria-hidden="true" /> Demo only — the passcode is not
          checked and nothing is stored.
        </p>
      </form>
    </AuthShell>
  );
}
