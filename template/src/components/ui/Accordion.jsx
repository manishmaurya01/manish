import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "../../utils/cx";

export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.title} className={cx("acc-item", isOpen && "open")}>
            <button
              type="button"
              className="acc-trigger"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
            >
              {item.title}
              <ChevronDown size={16} />
            </button>
            {isOpen ? (
              <div className="acc-content">{item.content}</div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
