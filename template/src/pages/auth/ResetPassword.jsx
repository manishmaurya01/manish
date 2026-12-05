import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Circle, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthShell from "../../components/auth/AuthShell";
import FormField from "../../components/ui/FormField";
import { showToast } from "../../utils/toast";

const schema = z
  .object({
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .regex(/[A-Z]/, "Include at least one uppercase letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirm: z.string().min(1, "Confirm your password"),
  })
  .refine((values) => values.password === values.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });

export default function ResetPassword() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirm: "" },
  });

  const password = watch("password") || "";
  const confirm = watch("confirm") || "";
  const strength = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password)].filter(
    Boolean,
  ).length;
  const strengthLabel = password
    ? ["Too short", "Weak", "Good", "Strong"][strength]
    : "Start typing";

  const rules = [
    { label: "At least 8 characters", pass: password.length >= 8 },
    { label: "One uppercase letter", pass: /[A-Z]/.test(password) },
    { label: "One number", pass: /[0-9]/.test(password) },
    { label: "Passwords match", pass: password.length > 0 && password === confirm },
  ];

  async function onSubmit() {
    const toastId = showToast.loading("Updating your password…", {
      description: "Demo only — no password is stored.",
    });
    await new Promise((resolve) => setTimeout(resolve, 700));
    showToast.update(toastId, "success", "Password updated (demo)", {
      description: "Use the demo credentials to sign in again.",
    });
    navigate("/login");
  }

  return (
    <AuthShell
      badge="Almost there"
      title="Choose a new password"
      subtitle="Your reset link was verified. Set a strong password for your demo account."
      asideTitle="Security should not feel like friction."
      asideText="NEXORA includes every authentication screen your product needs — with validation, clear states and accessible form controls."
      footer={
        <p>
          Need a new link? <Link to="/forgot-password">Request another</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="auth-inline-row auth-verified-row">
          <span className="badge badge-success">
            <Check size={12} aria-hidden="true" /> Link verified
          </span>
          <Link to="/login" className="auth-inline-link">
            Back to sign in
          </Link>
        </div>

        <FormField label="New password" htmlFor="new-password" error={errors.password?.message}>
          <div className="input-icon-wrap">
            <Lock size={15} aria-hidden="true" />
            <input
              id="new-password"
              type={showPassword ? "text" : "password"}
              className={`input has-suffix ${errors.password ? "error" : ""}`}
              placeholder="New password"
              autoComplete="new-password"
              aria-invalid={errors.password ? "true" : undefined}
              {...register("password")}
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
        </FormField>

        <div className="auth-strength" aria-live="polite">
          <div className="strength-meter" data-strength={strength} aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <span key={index} className={strength > index ? "filled" : ""} />
            ))}
          </div>
          <span className="strength-label">
            Password strength: <strong>{strengthLabel}</strong>
          </span>
        </div>

        <FormField label="Confirm password" htmlFor="confirm-password" error={errors.confirm?.message}>
          <div className="input-icon-wrap">
            <Lock size={15} aria-hidden="true" />
            <input
              id="confirm-password"
              type={showConfirm ? "text" : "password"}
              className={`input has-suffix ${errors.confirm ? "error" : ""}`}
              placeholder="Repeat password"
              autoComplete="new-password"
              aria-invalid={errors.confirm ? "true" : undefined}
              {...register("confirm")}
            />
            <button
              type="button"
              className="auth-field-action"
              onClick={() => setShowConfirm((value) => !value)}
              aria-label={showConfirm ? "Hide confirmation password" : "Show confirmation password"}
              aria-pressed={showConfirm}
            >
              {showConfirm ? (
                <EyeOff size={16} aria-hidden="true" />
              ) : (
                <Eye size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </FormField>

        <ul className="password-rules" aria-live="polite">
          {rules.map((rule) => (
            <li key={rule.label} className={rule.pass ? "pass" : ""}>
              {rule.pass ? (
                <Check size={13} aria-hidden="true" />
              ) : (
                <Circle size={13} aria-hidden="true" />
              )}
              {rule.label}
            </li>
          ))}
        </ul>

        <button type="submit" className="btn btn-block btn-lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner light" aria-hidden="true" />
              Updating password…
            </>
          ) : (
            <>
              Update password <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>

        <Link to="/login" className="btn btn-ghost btn-block">
          <ArrowLeft size={15} aria-hidden="true" /> Return to sign in
        </Link>

        <p className="auth-demo-note">
          <ShieldCheck size={14} aria-hidden="true" /> Demo only — the password is
          never stored.
        </p>
      </form>
    </AuthShell>
  );
}
