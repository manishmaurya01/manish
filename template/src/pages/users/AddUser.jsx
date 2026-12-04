import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PageHeader from "../../components/ui/PageHeader";
import FormField from "../../components/ui/FormField";
import { Card, CardHeader } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import Badge from "../../components/ui/Badge";
import { showToast } from "../../utils/toast";

const schema = z.object({
  firstName: z.string().min(2, "Enter a first name"),
  lastName: z.string().min(2, "Enter a last name"),
  email: z.string().email("Enter a valid work email"),
  role: z.enum(["Admin", "Manager", "Editor", "Viewer"]),
  team: z.string().min(1, "Choose a team"),
  title: z.string().optional(),
  note: z.string().max(240, "Keep the note under 240 characters").optional(),
  sendInvite: z.boolean().optional(),
});

const teams = ["Product", "Design", "Engineering", "Growth", "Finance", "Support", "Sales"];

export default function AddUser() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      role: "Editor",
      team: "Design",
      sendInvite: true,
    },
  });

  const firstName = watch("firstName") || "New";
  const lastName = watch("lastName") || "Member";
  const role = watch("role") || "Editor";
  const team = watch("team") || "Design";

  async function onSubmit(values) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    showToast.success("User created", {
      description: values.sendInvite
        ? `An invitation was sent to ${values.email} (demo).`
        : `${values.firstName} was added to ${values.team}.`,
    });
    navigate("/users");
  }

  return (
    <div>
      <PageHeader
        eyebrow="User management"
        title="Add a team member"
        subtitle="Create an account, assign a role and choose the teams they belong to."
        actions={<Link to="/users" className="btn btn-outline btn-sm"><ArrowLeft size={15} /> Back to users</Link>}
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid-2-1">
          <div className="stack">
            <Card>
              <CardHeader title="Personal details" subtitle="How this person appears across the workspace." />
              <div className="card-body">
                <div className="form-grid">
                  <FormField label="First name" htmlFor="first-name" error={errors.firstName?.message}>
                    <input id="first-name" className={`input ${errors.firstName ? "error" : ""}`} placeholder="Jane" {...register("firstName")} />
                  </FormField>
                  <FormField label="Last name" htmlFor="last-name" error={errors.lastName?.message}>
                    <input id="last-name" className={`input ${errors.lastName ? "error" : ""}`} placeholder="Cooper" {...register("lastName")} />
                  </FormField>
                  <div className="full">
                    <FormField label="Work email" htmlFor="work-email" error={errors.email?.message}>
                      <input id="work-email" type="email" className={`input ${errors.email ? "error" : ""}`} placeholder="jane@company.com" {...register("email")} />
                    </FormField>
                  </div>
                  <FormField label="Job title" htmlFor="job-title" hint="Optional" error={errors.title?.message}>
                    <input id="job-title" className="input" placeholder="Product Designer" {...register("title")} />
                  </FormField>
                  <FormField label="Team" htmlFor="team" error={errors.team?.message}>
                    <select id="team" className={`select ${errors.team ? "error" : ""}`} {...register("team")}>
                      {teams.map((teamName) => <option key={teamName}>{teamName}</option>)}
                    </select>
                  </FormField>
                  <div className="full">
                    <FormField label="Role" htmlFor="role" error={errors.role?.message} hint="Roles control what the person can view and change.">
                      <select id="role" className={`select ${errors.role ? "error" : ""}`} {...register("role")}>
                        {["Admin", "Manager", "Editor", "Viewer"].map((roleName) => <option key={roleName}>{roleName}</option>)}
                      </select>
                    </FormField>
                  </div>
                  <div className="full">
                    <FormField label="Internal note" htmlFor="note" hint="Visible to admins only." error={errors.note?.message}>
                      <textarea id="note" className="textarea" placeholder="Why are you adding this person?" {...register("note")} />
                    </FormField>
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Notifications" subtitle="Choose what happens after the account is created." />
              <div className="card-body">
                <label className="check">
                  <input type="checkbox" {...register("sendInvite")} />
                  Send an invitation email immediately
                </label>
                <div className="alert alert-info mt-16">
                  <UserPlus size={16} />
                  <div>
                    <strong>Demo behaviour</strong>
                    No email is actually sent. The new user is only simulated.
                  </div>
                </div>
              </div>
            </Card>

            <div className="row gap-10">
              <button type="submit" className="btn" disabled={isSubmitting}>
                {isSubmitting ? <span className="spinner light" /> : <><UserPlus size={15} /> Create user</>}
              </button>
              <Link to="/users" className="btn btn-ghost">Cancel</Link>
            </div>
          </div>

          <div className="stack">
            <Card>
              <CardHeader title="Preview" subtitle="Live card preview" />
              <div className="card-body">
                <div className="add-user-preview">
                  <Avatar name={`${firstName} ${lastName}`} size="xl" />
                  <h3>{firstName} {lastName}</h3>
                  <p className="text-xs muted">jane@company.com</p>
                  <div className="row gap-6 mt-12">
                    <Badge tone="violet">{role}</Badge>
                    <Badge tone="primary">{team}</Badge>
                  </div>
                </div>
                <div className="divider my-16" />
                <div className="stack">
                  <div className="row-between">
                    <span className="text-xs muted">Seat type</span>
                    <strong className="text-xs">Full member</strong>
                  </div>
                  <div className="row-between">
                    <span className="text-xs muted">Billing</span>
                    <strong className="text-xs">$12 / month</strong>
                  </div>
                  <div className="row-between">
                    <span className="text-xs muted">Data access</span>
                    <strong className="text-xs">{role === "Viewer" ? "Read only" : "Scoped"}</strong>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="card-dark">
              <div className="card-body">
                <Badge tone="info">Tip</Badge>
                <h3 className="mt-12" style={{ fontSize: "1rem" }}>Least privilege first</h3>
                <p className="mt-8" style={{ color: "#aab5d0", fontSize: "0.8125rem" }}>
                  Start people as Viewer or Editor, then elevate to Manager only
                  when they need financial or team controls.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
