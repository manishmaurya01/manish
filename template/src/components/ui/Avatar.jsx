import { cx } from "../../utils/cx";

const palette = {
  1: "#367efd",
  2: "#8b5cf6",
  3: "#20beb8",
  4: "#e79b21",
  5: "#ef6461",
  6: "#de81f3",
};

function initialsOf(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Avatar({
  name,
  src,
  size = "md",
  status,
  tone,
  className,
  ...rest
}) {
  const color = palette[tone] || palette[(name?.length || 1) % 6 + 1];
  const classes = cx(
    "avatar",
    size !== "md" && `avatar-${size}`,
    className,
  );

  return (
    <span
      className={classes}
      style={
        !src
          ? {
              background: `color-mix(in srgb, ${color} 14%, transparent)`,
              color,
            }
          : undefined
      }
      {...rest}
    >
      {src ? <img src={src} alt={name || "Avatar"} /> : initialsOf(name)}
      {status ? (
        <span
          className="avatar-status"
          style={
            status === "online"
              ? undefined
              : { background: status === "busy" ? "var(--danger)" : "var(--muted)" }
          }
        />
      ) : null}
    </span>
  );
}
