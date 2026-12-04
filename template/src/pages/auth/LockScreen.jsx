import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, LogIn } from "lucide-react";
import AuthShell from "../../components/auth/AuthShell";
import { showToast } from "../../utils/toast";

export default function LockScreen() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  function unlock(event) {
    event.preventDefault();
    if (password.length < 4) {
      showToast.error("Incorrect password", { description: "Use at least 4 characters for this demo." });
      return;
    }
    showToast.success("Workspace unlocked", { description: "Welcome back, Manish." });
    navigate("/dashboard");
  }

  return (
    <AuthShell
      badge="Locked"
      title="Manish Maurya"
      subtitle="Your session is locked. Enter your password to return to the dashboard."
      asideTitle="A calm pause, even mid-session."
      asideText="The lock screen reuses the same authentication shell, so your product stays consistent from first sign-up to a quick coffee break."
    >
      <form className="auth-form" onSubmit={unlock}>
        <div className="lock-avatar">
          <span className="avatar avatar-xl">MM</span>
          <span className="avatar-status" />
        </div>
        <div className="field">
          <label htmlFor="unlock-password">Password</label>
          <div className="input-icon-wrap">
            <Lock size={15} />
            <input
              id="unlock-password"
              type="password"
              className="input"
              placeholder="Enter password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoFocus
            />
          </div>
        </div>
        <button type="submit" className="btn btn-block btn-lg">
          <LogIn size={16} /> Unlock workspace
        </button>
        <Link to="/login" className="btn btn-ghost btn-block">
          Sign in as someone else
        </Link>
      </form>
    </AuthShell>
  );
}
