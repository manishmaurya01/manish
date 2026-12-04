import { useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";

export default function Dropdown({ trigger, children, align = "right", className }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    function onPointer(event) {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    }
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={cx("dropdown", className)} ref={ref}>
      <div onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        {trigger}
      </div>
      {open ? (
        <div
          className="dropdown-menu"
          style={align === "left" ? { left: 0, right: "auto" } : undefined}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
