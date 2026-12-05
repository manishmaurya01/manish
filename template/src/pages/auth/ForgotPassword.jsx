import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Info, Mail, MailCheck, RefreshCw, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthShell from "../../components/auth/AuthShell";
import FormField from "../../components/ui/FormField";
import { showToast } from "../../utils/toast";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

function formatCountdown(total) {
  return `0:${String(total).padStart(2, "0")}`;
}

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const [seconds, setSeconds] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  useEffect(() => {
    if (!sent || seconds <= 0) return undefined;
    const timer = setTimeout(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [sent, seconds]);

  async function onSubmit(values) {
    const toastId = showToast.loading("Preparing reset link…", {
      description: "This is a demo — no email is sent.",
    });
    await new Promise((resolve) => setTimeout(resolve, 650));
    setSentEmail(values.email);
    setSent(true);
    setSeconds(30);
    showToast.update(toastId, "success", "Reset link ready (demo)", {
      description: `If an account exists for ${values.email}, a link would be sent.`,
    });
  }

  function resendLink() {
    setSeconds(30);
    showToast.success("Link resent (demo)", {
      description: "Countdown restarted. No email was actually sent.",
    });
  }

  return (
    <AuthShell
      badge="Password help"
      title="Reset your password"
      subtitle="Enter the email associated with your workspace and we will prepare a reset link."
      asideTitle="A recovery flow that explains itself."
      asideText="Every recovery state is designed: clear validation, a calm confirmation screen, resend timing and a route back to sign in."
      footer={
        <p>
          Remembered it? <Link to="/login">Back to sign in</Link>
        </p>
      }
    >
      {sent ? (
        <div className="auth-success">
          <div className="auth-success-icon">
            <MailCheck size={22} aria-hidden="true" />
          </div>
          <h3>Check your inbox</h3>
          <p>
            We prepared a password reset link for <strong>{sentEmail}</strong>. In a live product
            the link would be valid for 30 minutes.
          </p>

          <div className="auth-resend" aria-live="polite">
            {seconds > 0 ? (
              <span>
                Resend available in <strong>{formatCountdown(seconds)}</strong>
              </span>
            ) : (
              <span>Did not receive it? You can resend the demo link.</span>
            )}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={resendLink}
              disabled={seconds > 0}
            >
              <RefreshCw size={14} aria-hidden="true" /> Resend link
            </button>
          </div>

          <Link to="/reset-password" className="btn btn-block btn-lg">
            <Send size={16} aria-hidden="true" /> Open reset screen (demo)
          </Link>

          <button type="button" className="btn btn-ghost btn-block" onClick={() => setSent(false)}>
            <ArrowLeft size={15} aria-hidden="true" /> Use a different email
          </button>

          <p className="auth-demo-note">
            <Info size={14} aria-hidden="true" /> Demo only — no email is sent and
            no reset link is stored.
          </p>
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormField label="Email address" htmlFor="forgot-email" error={errors.email?.message}>
            <div className="input-icon-wrap">
              <Mail size={15} aria-hidden="true" />
              <input
                id="forgot-email"
                type="email"
                className={`input ${errors.email ? "error" : ""}`}
                placeholder="you@company.com"
                autoComplete="email"
                aria-invalid={errors.email ? "true" : undefined}
                {...register("email")}
              />
            </div>
          </FormField>

          <button type="submit" className="btn btn-block btn-lg" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <span className="spinner light" aria-hidden="true" />
                Preparing link…
              </>
            ) : (
              <>
                <Send size={16} aria-hidden="true" /> Send reset link
              </>
            )}
          </button>

          <Link to="/login" className="btn btn-ghost btn-block">
            <ArrowLeft size={15} aria-hidden="true" /> Return to sign in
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
