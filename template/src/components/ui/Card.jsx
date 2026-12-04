import { cx } from "../../utils/cx";

export function Card({ children, className, dark, hover, ...rest }) {
  return (
    <div
      className={cx(
        "card",
        dark && "card-dark",
        hover && "card-hover",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, border, children }) {
  return (
    <div className={cx("card-header", border && "with-border")}>
      <div>
        {title ? <h3 className="card-title">{title}</h3> : null}
        {subtitle ? <p className="card-subtitle">{subtitle}</p> : null}
        {children}
      </div>
      {action}
    </div>
  );
}

export function CardBody({ children, className }) {
  return <div className={cx("card-body", className)}>{children}</div>;
}

export function CardFooter({ children, className }) {
  return <div className={cx("card-footer", className)}>{children}</div>;
}

export default Card;
