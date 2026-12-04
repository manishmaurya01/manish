import { cx } from "../../utils/cx";

const tones = {
  primary: "badge-primary",
  success: "badge-success",
  warning: "badge-warning",
  danger: "badge-danger",
  info: "badge-info",
  violet: "badge-violet",
  neutral: "",
  solid: "badge-solid",
};

export default function Badge({
  children,
  tone = "neutral",
  dot = false,
  className,
  ...rest
}) {
  return (
    <span
      className={cx("badge", tones[tone], dot && "badge-dot", className)}
      {...rest}
    >
      {children}
    </span>
  );
}

export function statusTone(status = "") {
  const value = status.toLowerCase();
  if (
    ["active", "completed", "paid", "success", "delivered", "approved"].includes(
      value,
    )
  ) {
    return "success";
  }
  if (["pending", "processing", "review", "in progress", "on hold"].includes(value)) {
    return "warning";
  }
  if (["failed", "cancelled", "overdue", "blocked", "declined"].includes(value)) {
    return "danger";
  }
  if (["draft", "new", "todo"].includes(value)) return "info";
  return "neutral";
}
