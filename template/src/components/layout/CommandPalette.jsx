import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft } from "lucide-react";
import { searchIndex } from "../../data/navigation";
import { cx } from "../../utils/cx";

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const deferredQuery = useDeferredValue(query);
  const navigate = useNavigate();
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    if (!needle) return searchIndex.slice(0, 8);
    return searchIndex
      .filter((item) => {
        const haystack = `${item.label} ${item.group}`.toLowerCase();
        return haystack.includes(needle);
      })
      .slice(0, 10);
  }, [deferredQuery]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActiveIndex(0);
    inputRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [deferredQuery]);

  function go(item) {
    if (!item) return;
    onClose();
    startTransition(() => {
      navigate(item.path);
    });
  }

  function onKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(results[activeIndex]);
    }
  }

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="cmd" role="dialog" aria-modal="true" aria-label="Global search">
        <div className="cmd-input-wrap">
          <Search size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search dashboards, apps, pages and settings…"
            aria-label="Search"
          />
          {isPending ? <span className="spinner" aria-label="Loading page" /> : null}
          <span className="kbd">ESC</span>
        </div>
        <div className="cmd-results">
          {results.length === 0 ? (
            <div className="cmd-empty">
              No results for <strong>“{deferredQuery}”</strong>
            </div>
          ) : (
            results.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={`${item.group}-${item.path}`}
                  type="button"
                  className={cx("cmd-item", index === activeIndex && "active")}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => go(item)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                  <span className="badge">{item.group}</span>
                </button>
              );
            })
          )}
        </div>
        <div className="cmd-foot">
          <span>
            <span className="kbd">↑</span>
            <span className="kbd">↓</span> navigate
          </span>
          <span>
            <CornerDownLeft size={12} /> open
          </span>
          <span style={{ marginLeft: "auto" }}>NEXORA command menu</span>
        </div>
      </div>
    </div>
  );
}
