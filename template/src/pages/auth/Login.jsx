import { Link } from "react-router-dom";
import { Globe, Lock, Mail } from "lucide-react";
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

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "manish@nexora.io", password: "nexora2026", remember: true },
  });

  async function onSubmit(values) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    showToast.success("Welcome back", {
      description: `Signed in as ${values.email} (demo).`,
    });
  }

  return (
    <AuthShell
      title="Sign in to NEXORA"
      subtitle="Use the pre-filled demo credentials or enter your own email."
      footer={
        <p>
          New here? <Link to="/register">Create an account</Link>
        </p>
      }
    >
      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormField label="Email address" htmlFor="email" error={errors.email?.message}>
          <div className="input-icon-wrap">
            <Mail size={15} />
            <input
              id="email"
              type="email"
              className={`input ${errors.email ? "error" : ""}`}
              placeholder="you@company.com"
              autoComplete="email"
              {...register("email")}
            />
          </div>
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <div className="input-icon-wrap">
            <Lock size={15} />
            <input
              id="password"
              type="password"
              className={`input ${errors.password ? "error" : ""}`}
              placeholder="••••••••"
              autoComplete="current-password"
              {...register("password")}
            />
          </div>
        </FormField>

        <div className="row-between">
          <label className="check">
            <input type="checkbox" {...register("remember")} /> Remember me
          </label>
          <Link to="/forgot-password" className="auth-inline-link">
            Forgot password?
          </Link>
        </div>

        <button type="submit" className="btn btn-block btn-lg" disabled={isSubmitting}>
          {isSubmitting ? <span className="spinner light" /> : "Sign in"}
        </button>

        <div className="auth-divider">
          <span>or continue with</span>
        </div>

        <div className="auth-social">
          <button type="button" className="btn btn-outline w-full" onClick={() => showToast.info("Demo only", { description: "OAuth is not connected in this template." })}>
            <Globe size={16} /> Single sign-on
          </button>
          <button type="button" className="btn btn-outline w-full" onClick={() => showToast.info("Demo only", { description: "OAuth is not connected in this template." })}>
            <span className="google-g">G</span> Google
          </button>
        </div>

        <p className="auth-hint">
          <strong>Demo credentials:</strong> manish@nexora.io / nexora2026
        </p>
      </form>
    </AuthShell>
  );
}
