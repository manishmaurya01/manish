import { useState } from "react";
import { cx } from "../../utils/cx";

export default function Tabs({
  tabs,
  active,
  onChange,
  variant = "pill",
  className,
}) {
  const [internal, setInternal] = useState(tabs[0]?.id);
  const current = active ?? internal;

  function select(id) {
    if (onChange) onChange(id);
    else setInternal(id);
  }

  return (
    <div
      className={cx(
        variant === "line" ? "tabs-line" : "tabs",
        className,
      )}
      role="tablist"
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={current === tab.id}
          className={cx("tab", current === tab.id && "active")}
          onClick={() => select(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
