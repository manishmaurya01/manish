import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Send } from "lucide-react";
import AuthShell from "../../components/auth/AuthShell";
import { showToast } from "../../utils/toast";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    if (!email.includes("@")) {
      showToast.error("Invalid email", { description: "Enter a valid email address to continue." });
      return;
    }
    setSent(true);
    showToast.success("Reset link sent", {
      description: `If an account exists for ${email}, a link is on its way.`,
    });
  }

  return (
    <AuthShell
      badge="Password help"
      title="Reset your password"
      subtitle="Enter the email associated with your workspace and we will send a reset link."
      footer={
        <p>
          Remembered it? <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      {sent ? (
        <div className="auth-success">
          <div className="auth-success-icon">
            <Send size={22} />
          </div>
          <h3>Check your inbox</h3>
          <p>
            We sent a password reset link to <strong>{email}</strong>. The link
            is valid for 30 minutes.
          </p>
          <button type="button" className="btn btn-outline w-full" onClick={() => setSent(false)}>
            Use a different email
          </button>
        </div>
      ) : (
        <form className="auth-form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="forgot-email">Email address</label>
            <div className="input-icon-wrap">
              <Mail size={15} />
              <input
                id="forgot-email"
                type="email"
                className="input"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-block btn-lg">
            Send reset link
          </button>
          <Link to="/login" className="btn btn-ghost btn-block">
            <ArrowLeft size={15} /> Return to sign in
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
