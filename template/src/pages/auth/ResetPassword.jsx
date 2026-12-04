import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, Eye, EyeOff, Lock } from "lucide-react";
import AuthShell from "../../components/auth/AuthShell";
import { showToast } from "../../utils/toast";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);

  const rules = [
    { label: "At least 8 characters", pass: password.length >= 8 },
    { label: "One uppercase letter", pass: /[A-Z]/.test(password) },
    { label: "One number", pass: /[0-9]/.test(password) },
    { label: "Passwords match", pass: password.length > 0 && password === confirm },
  ];

  function submit(event) {
    event.preventDefault();
    if (!rules.every((rule) => rule.pass)) {
      showToast.error("Password not ready", { description: "Complete every requirement below." });
      return;
    }
    showToast.success("Password updated", { description: "Sign in with your new password." });
    navigate("/login");
  }

  return (
    <AuthShell
      badge="Almost there"
      title="Choose a new password"
      subtitle="Your reset link was verified. Set a strong password for your account."
      asideTitle="Security should not feel like friction."
      asideText="NEXORA includes every authentication screen your product needs — with validation, clear states and accessible form controls."
      footer={
        <p>
          Need a new link? <Link to="/forgot-password">Request another</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={submit}>
        <div className="field">
          <label htmlFor="new-password">New password</label>
          <div className="input-icon-wrap">
            <Lock size={15} />
            <input
              id="new-password"
              type={show ? "text" : "password"}
              className="input"
              placeholder="New password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button type="button" className="input-suffix btn-icon sm" onClick={() => setShow((value) => !value)} aria-label={show ? "Hide password" : "Show password"}>
              {show ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </div>

        <div className="field">
          <label htmlFor="confirm-password">Confirm password</label>
          <div className="input-icon-wrap">
            <Lock size={15} />
            <input
              id="confirm-password"
              type={show ? "text" : "password"}
              className="input"
              placeholder="Repeat password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
            />
          </div>
        </div>

        <ul className="password-rules">
          {rules.map((rule) => (
            <li key={rule.label} className={rule.pass ? "pass" : ""}>
              <Check size={13} /> {rule.label}
            </li>
          ))}
        </ul>

        <button type="submit" className="btn btn-block btn-lg">
          Update password
        </button>
      </form>
    </AuthShell>
  );
}
