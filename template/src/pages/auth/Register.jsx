import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthShell from "../../components/auth/AuthShell";
import FormField from "../../components/ui/FormField";
import { showToast } from "../../utils/toast";

const schema = z
  .object({
    name: z.string().min(2, "Enter your full name"),
    email: z.string().min(1, "Email is required").email("Enter a valid email address"),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .regex(/[A-Z]/, "Include at least one uppercase letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirm: z.string().min(1, "Confirm your password"),
    terms: z.boolean().refine((value) => value === true, "Accept the terms to continue"),
  })
  .refine((values) => values.password === values.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });

export default function Register() {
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
    defaultValues: { terms: false },
  });

  const password = watch("password") || "";
  const strength = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password)].filter(
    Boolean,
  ).length;
  const strengthLabel = password
    ? ["Too short", "Weak", "Good", "Strong"][strength]
    : "Start typing";

  async function onSubmit() {
    const toastId = showToast.loading("Creating your demo workspace…", {
      description: "Preparing the dashboard preview.",
    });
    await new Promise((resolve) => setTimeout(resolve, 700));
    showToast.update(toastId, "success", "Account created (demo)", {
      description: "Redirecting to the dashboard. Nothing was saved.",
    });
    navigate("/dashboard");
  }

  return (
    <AuthShell
      badge="Create account"
      title="Start building with NEXORA"
      subtitle="Create a demo account to explore the full admin experience. No data leaves this browser."
      asideTitle="A workspace your whole team can read."
      asideText="Invite teammates, assign roles and keep every dashboard legible. NEXORA ships with the layout, navigation and components already solved."
      footer={
        <p>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField label="Full name" htmlFor="name" error={errors.name?.message}>
          <div className="input-icon-wrap">
            <User size={15} aria-hidden="true" />
            <input
              id="name"
              className={`input ${errors.name ? "error" : ""}`}
              placeholder="Manish Maurya"
              autoComplete="name"
              aria-invalid={errors.name ? "true" : undefined}
              {...register("name")}
            />
          </div>
        </FormField>

        <FormField label="Work email" htmlFor="reg-email" error={errors.email?.message}>
          <div className="input-icon-wrap">
            <Mail size={15} aria-hidden="true" />
            <input
              id="reg-email"
              type="email"
              className={`input ${errors.email ? "error" : ""}`}
              placeholder="you@company.com"
              autoComplete="email"
              aria-invalid={errors.email ? "true" : undefined}
              {...register("email")}
            />
          </div>
        </FormField>

        <FormField
          label="Password"
          htmlFor="reg-password"
          error={errors.password?.message}
          hint="8+ characters, one uppercase letter and one number."
        >
          <div className="input-icon-wrap">
            <Lock size={15} aria-hidden="true" />
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              className={`input has-suffix ${errors.password ? "error" : ""}`}
              placeholder="Create a password"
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

        <FormField label="Confirm password" htmlFor="reg-confirm" error={errors.confirm?.message}>
          <div className="input-icon-wrap">
            <Lock size={15} aria-hidden="true" />
            <input
              id="reg-confirm"
              type={showConfirm ? "text" : "password"}
              className={`input has-suffix ${errors.confirm ? "error" : ""}`}
              placeholder="Repeat your password"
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

        <div className="auth-terms">
          <label className="check">
            <input type="checkbox" {...register("terms")} /> I agree to the demo terms and privacy
            policy
          </label>
          {errors.terms ? (
            <span className="field-error" role="alert">
              {errors.terms.message}
            </span>
          ) : null}
        </div>

        <button type="submit" className="btn btn-block btn-lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner light" aria-hidden="true" />
              Creating account…
            </>
          ) : (
            <>
              Create account <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>

        <p className="auth-demo-note">
          <ShieldCheck size={14} aria-hidden="true" /> Demo only — this form does
          not create or store an account.
        </p>
      </form>
    </AuthShell>
  );
}
