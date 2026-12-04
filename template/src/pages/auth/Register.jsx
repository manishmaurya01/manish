import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, User } from "lucide-react";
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
  const strength = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password)].filter(Boolean).length;

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 700));
    showToast.success("Account created", {
      description: "Your demo workspace is ready. Redirecting to the dashboard.",
    });
    navigate("/dashboard");
  }

  return (
    <AuthShell
      badge="Create account"
      title="Start building with NEXORA"
      subtitle="Create a demo account to explore the full admin experience."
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
            <User size={15} />
            <input id="name" className={`input ${errors.name ? "error" : ""}`} placeholder="Manish Maurya" {...register("name")} />
          </div>
        </FormField>

        <FormField label="Work email" htmlFor="reg-email" error={errors.email?.message}>
          <div className="input-icon-wrap">
            <Mail size={15} />
            <input id="reg-email" type="email" className={`input ${errors.email ? "error" : ""}`} placeholder="you@company.com" {...register("email")} />
          </div>
        </FormField>

        <FormField label="Password" htmlFor="reg-password" error={errors.password?.message} hint="8+ characters, one uppercase letter and one number.">
          <div className="input-icon-wrap">
            <Lock size={15} />
            <input id="reg-password" type="password" className={`input ${errors.password ? "error" : ""}`} placeholder="Create a password" {...register("password")} />
          </div>
        </FormField>

        <div className="strength-meter" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <span key={index} className={strength > index ? "filled" : ""} />
          ))}
        </div>

        <FormField label="Confirm password" htmlFor="reg-confirm" error={errors.confirm?.message}>
          <div className="input-icon-wrap">
            <Lock size={15} />
            <input id="reg-confirm" type="password" className={`input ${errors.confirm ? "error" : ""}`} placeholder="Repeat your password" {...register("confirm")} />
          </div>
        </FormField>

        <label className="check">
          <input type="checkbox" {...register("terms")} />
          I agree to the demo terms and privacy policy
        </label>
        {errors.terms ? <span className="field-error">{errors.terms.message}</span> : null}

        <button type="submit" className="btn btn-block btn-lg" disabled={isSubmitting}>
          {isSubmitting ? <span className="spinner light" /> : "Create account"}
        </button>
      </form>
    </AuthShell>
  );
}
