import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import AuthShell from "../../components/auth/AuthShell";
import FormField from "../../components/ui/FormField";
import { showToast } from "../../utils/toast";

const schema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  remember: z.boolean().optional(),
});

const demoFlows = [
  { to: "/forgot-password", label: "Forgot password" },
  { to: "/reset-password", label: "Reset password" },
  { to: "/verify-email", label: "Verify email" },
  { to: "/lock-screen", label: "Lock screen" },
];

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "manish@nexora.io", password: "nexora2026", remember: true },
  });

  async function onSubmit(values) {
    const toastId = showToast.loading("Signing you in…", {
      description: "Checking your demo credentials.",
    });
    await new Promise((resolve) => setTimeout(resolve, 700));
    showToast.update(toastId, "success", "Welcome back", {
      description: `Signed in as ${values.email} (demo).`,
    });
  }

  function handleDemoProvider(provider) {
    showToast.info(`${provider} sign-in is demo only`, {
      description: "No OAuth provider is connected in this template.",
    });
  }

  return (
    <AuthShell
      title="Sign in to NEXORA"
      subtitle="Use the pre-filled demo credentials or enter your own email to preview the flow."
      footer={
        <p>
          New here? <Link to="/register">Create an account</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField label="Email address" htmlFor="email" error={errors.email?.message}>
          <div className="input-icon-wrap">
            <Mail size={15} aria-hidden="true" />
            <input
              id="email"
              type="email"
              className={`input ${errors.email ? "error" : ""}`}
              placeholder="you@company.com"
              autoComplete="email"
              aria-invalid={errors.email ? "true" : undefined}
              {...register("email")}
            />
          </div>
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <div className="input-icon-wrap">
            <Lock size={15} aria-hidden="true" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              className={`input has-suffix ${errors.password ? "error" : ""}`}
              placeholder="Enter your password"
              autoComplete="current-password"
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

        <div className="row-between auth-options">
          <label className="check">
            <input type="checkbox" {...register("remember")} /> Remember me
          </label>
          <Link to="/forgot-password" className="auth-inline-link">
            Forgot password?
          </Link>
        </div>

        <button type="submit" className="btn btn-block btn-lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner light" aria-hidden="true" />
              Signing in…
            </>
          ) : (
            <>
              Sign in <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <div className="auth-social">
          <button
            type="button"
            className="btn btn-outline w-full"
            onClick={() => handleDemoProvider("Single sign-on")}
          >
            <Globe size={16} aria-hidden="true" /> Single sign-on
          </button>
          <button
            type="button"
            className="btn btn-outline w-full"
            onClick={() => handleDemoProvider("Google")}
          >
            <span className="google-g" aria-hidden="true">
              G
            </span>
            Google
          </button>
        </div>

        <p className="auth-hint">
          <strong>Demo credentials:</strong> manish@nexora.io / nexora2026
        </p>

        <nav className="auth-quick-links" aria-label="Other authentication screens">
          <span>Preview demo screens</span>
          <div>
            {demoFlows.map((flow) => (
              <Link key={flow.to} to={flow.to}>
                {flow.label}
              </Link>
            ))}
          </div>
        </nav>

        <p className="auth-demo-note">
          <ShieldCheck size={14} aria-hidden="true" /> Demo only — nothing is
          saved and no real sign-in happens.
        </p>
      </form>
    </AuthShell>
  );
}
