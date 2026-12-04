import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cx } from "../../utils/cx";

export default function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  side = "right",
  width = 380,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="drawer-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div
        className={cx("drawer", side)}
        style={{ maxWidth: width }}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Drawer"}
      >
        <div className="drawer-head">
          <h3>{title}</h3>
          <button
            type="button"
            className="btn-icon sm"
            onClick={onClose}
            aria-label="Close drawer"
          >
            <X size={15} />
          </button>
        </div>
        <div className="drawer-body">{children}</div>
        {footer ? <div className="drawer-foot">{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
