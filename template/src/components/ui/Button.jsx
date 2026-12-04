import { Link } from "react-router-dom";
import { cx } from "../../utils/cx";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  className,
  icon: Icon,
  type = "button",
  ...rest
}) {
  const classes = cx(
    "btn",
    variant !== "primary" && `btn-${variant}`,
    size !== "md" && `btn-${size}`,
    className,
  );

  const content = (
    <>
      {Icon ? <Icon size={size === "sm" ? 14 : 16} /> : null}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
