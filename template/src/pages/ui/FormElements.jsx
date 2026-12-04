import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AtSign, CalendarDays, Check, Paperclip, Search } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import FormField from "../../components/ui/FormField";
import { Card, CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { showToast } from "../../utils/toast";

const schema = z.object({
  fullName: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email address"),
  role: z.enum(["Admin", "Editor", "Viewer"]),
  startDate: z.string().min(1, "Pick a start date"),
  bio: z.string().max(180, "Keep the bio under 180 characters").optional(),
  newsletter: z.boolean().optional(),
  terms: z.literal(true, { error: "You must accept the terms" }),
});

export default function FormElements() {
  const [tag, setTag] = useState("");
  const [tags, setTags] = useState(["Design", "Frontend"]);
  const [choice, setChoice] = useState("standard");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: "Editor", newsletter: true, terms: false },
  });

  const bioLength = watch("bio")?.length || 0;

  function addTag(event) {
    event.preventDefault();
    if (!tag.trim()) return;
    setTags((current) => [...current, tag.trim()]);
    setTag("");
  }

  return (
    <div>
      <PageHeader
        eyebrow="UI Elements"
        title="Form Elements"
        subtitle="Inputs, selects, toggles and validation patterns built with React Hook Form and Zod."
      />

      <div className="grid-2-1">
        <div className="stack">
          <Card>
            <CardHeader title="Inputs" subtitle="Text fields with prefixes, suffixes and inline validation." />
            <div className="card-body">
              <div className="form-grid">
                <FormField label="Full name" htmlFor="f-name" error={errors.fullName?.message} hint="Shown on invoices and profile pages">
                  <input id="f-name" className={`input ${errors.fullName ? "error" : ""}`} placeholder="Olivia Rhye" {...register("fullName")} />
                </FormField>
                <FormField label="Email address" htmlFor="f-email" error={errors.email?.message}>
                  <div className="input-icon-wrap">
                    <AtSign size={14} />
                    <input id="f-email" className={`input ${errors.email ? "error" : ""}`} placeholder="name@company.com" {...register("email")} />
                  </div>
                </FormField>
                <FormField label="Role" htmlFor="f-role" error={errors.role?.message}>
                  <select id="f-role" className="select" {...register("role")}>
                    {["Admin", "Editor", "Viewer"].map((role) => <option key={role}>{role}</option>)}
                  </select>
                </FormField>
                <FormField label="Start date" htmlFor="f-date" error={errors.startDate?.message}>
                  <div className="input-icon-wrap">
                    <CalendarDays size={14} />
                    <input id="f-date" type="date" className={`input ${errors.startDate ? "error" : ""}`} {...register("startDate")} />
                  </div>
                </FormField>
                <div className="full">
                  <FormField label="Short bio" htmlFor="f-bio" error={errors.bio?.message} hint={`${bioLength}/180 characters`}>
                    <textarea id="f-bio" rows={3} className={`textarea ${errors.bio ? "error" : ""}`} placeholder="A short introduction for your profile…" {...register("bio")} />
                  </FormField>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Choices" subtitle="Checkboxes, radios and switches." />
            <div className="card-body">
              <div className="choice-grid">
                <div className="stack">
                  <div className="text-xs fw-700 mb-8">Checkboxes</div>
                  <label className="check"><input type="checkbox" defaultChecked /> Email notifications</label>
                  <label className="check"><input type="checkbox" /> Weekly digest</label>
                  <label className="check"><input type="checkbox" disabled /> SSO (Enterprise only)</label>
                </div>
                <div className="stack">
                  <div className="text-xs fw-700 mb-8">Radios</div>
                  {["standard", "priority", "express"].map((value) => (
                    <label className="radio" key={value}>
                      <input type="radio" name="demo-radio" checked={choice === value} onChange={() => setChoice(value)} />
                      {value.charAt(0).toUpperCase() + value.slice(1)}
                    </label>
                  ))}
                </div>
                <div className="stack">
                  <div className="text-xs fw-700 mb-8">Switches</div>
                  {["Public profile", "Two-factor auth", "Compact density"].map((label, index) => (
                    <label className="switch-row" key={label}>
                      <span className="text-sm">{label}</span>
                      <label className="switch">
                        <input type="checkbox" defaultChecked={index !== 2} />
                        <span className="switch-track" />
                      </label>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Tags, files and search" subtitle="Composite controls." />
            <div className="card-body">
              <div className="stack">
                <div>
                  <span className="text-xs fw-700">Tag input</span>
                  <div className="tag-input mt-8">
                    {tags.map((item) => (
                      <span className="tag" key={item}>
                        {item}
                        <button type="button" aria-label={`Remove ${item}`} onClick={() => setTags((current) => current.filter((value) => value !== item))}>×</button>
                      </span>
                    ))}
                    <input value={tag} onChange={(event) => setTag(event.target.value)} onKeyDown={addTag} placeholder="Add a tag and press Enter" aria-label="Add tag" />
                  </div>
                </div>
                <div>
                  <span className="text-xs fw-700">File input</span>
                  <div className="dropzone mt-8">
                    <Paperclip size={22} />
                    <div>
                      <strong className="text-sm">Attach a document</strong>
                      <p className="text-xs muted">PDF, PNG or CSV · up to 5 MB</p>
                    </div>
                    <label className="btn btn-outline btn-sm">
                      Browse
                      <input type="file" hidden onChange={() => showToast.info("File selected", { description: "Uploads are mocked in this demo." })} />
                    </label>
                  </div>
                </div>
                <div>
                  <span className="text-xs fw-700">Search field</span>
                  <div className="search-box mt-8">
                    <Search size={15} />
                    <input className="input" placeholder="Search components…" aria-label="Search components" />
                    <kbd>⌘ K</kbd>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <form onSubmit={handleSubmit(async () => {
            await new Promise((resolve) => setTimeout(resolve, 500));
            showToast.success("Form submitted", { description: "Validation passed with React Hook Form + Zod." });
          })} noValidate>
            <Card>
              <CardHeader title="Submit state" subtitle="Try submitting with empty required fields." action={<Badge tone="primary">Validated</Badge>} />
              <div className="card-body">
                <label className="check">
                  <input type="checkbox" {...register("terms")} />
                  I agree to the terms and privacy policy
                </label>
                {errors.terms ? <span className="error">{errors.terms.message}</span> : null}
                <div className="row gap-10 mt-16">
                  <Button type="submit" disabled={isSubmitting} icon={Check}>
                    {isSubmitting ? "Submitting…" : "Submit form"}
                  </Button>
                  <Button variant="ghost" onClick={() => window.location.reload()}>Reset</Button>
                </div>
              </div>
            </Card>
          </form>
        </div>

        <div className="stack">
          <Card>
            <CardHeader title="Inline field states" subtitle="Default, focus, error and disabled." />
            <div className="card-body">
              <div className="stack">
                <div className="field">
                  <label>Default</label>
                  <input className="input" placeholder="Type here…" />
                </div>
                <div className="field">
                  <label>Error</label>
                  <input className="input error" defaultValue="invalid@" />
                  <span className="error">Enter a valid value</span>
                </div>
                <div className="field">
                  <label>Disabled</label>
                  <input className="input" value="Locked by admin" disabled readOnly />
                </div>
              </div>
            </div>
          </Card>

          <Card className="card-dark">
            <CardHeader title="Form tips" />
            <div className="card-body">
              <ul className="dark-list">
                <li><Check size={13} /> Label every field and link htmlFor to id.</li>
                <li><Check size={13} /> Show validation next to the field, not only at the top.</li>
                <li><Check size={13} /> Disable the submit action while the request is running.</li>
                <li><Check size={13} /> Keep error text specific and actionable.</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
