import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { cx } from "../../utils/cx";

const ELLIPSIS = "ellipsis";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Build an elliptic page list. A Set guarantees no page number is ever
 * rendered twice, and gaps are collapsed into a single ellipsis token.
 */
function buildPages(current, total) {
  if (total <= 0) return [];
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const include = new Set([1, total]);

  // Dense ranges at the edges keep first/last navigation predictable.
  if (current <= 4) {
    [2, 3, 4, 5].forEach((page) => {
      if (page < total) include.add(page);
    });
  }
  if (current >= total - 3) {
    [total - 4, total - 3, total - 2, total - 1].forEach((page) => {
      if (page > 1) include.add(page);
    });
  }

  // A small window around the active page.
  for (let page = current - 1; page <= current + 1; page += 1) {
    if (page > 1 && page < total) include.add(page);
  }

  const sorted = [...include].sort((a, b) => a - b);
  const items = [];
  let previous = 0;

  sorted.forEach((page) => {
    if (previous) {
      const gap = page - previous;
      if (gap === 2) items.push(previous + 1);
      else if (gap > 2) items.push(ELLIPSIS);
    }
    items.push(page);
    previous = page;
  });

  return items;
}

function normalizePageSizeOptions(options, currentSize) {
  const byValue = new Map();

  (Array.isArray(options) ? options : []).forEach((option) => {
    const value = Number(
      option && typeof option === "object" ? option.value : option,
    );
    if (!Number.isFinite(value) || value <= 0 || byValue.has(value)) return;
    byValue.set(
      value,
      option && typeof option === "object" && option.label
        ? option.label
        : `${value} / page`,
    );
  });

  const size = Number(currentSize);
  if (Number.isFinite(size) && size > 0 && !byValue.has(size)) {
    byValue.set(size, `${size} / page`);
  }

  return [...byValue.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([value, label]) => ({ value, label }));
}

export default function Pagination({
  page = 1,
  totalPages = 0,
  onChange,
  pageSize,
  totalRows,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  showSummary = false,
  showPageSize = false,
  showFirstLast = true,
  compact = false,
  disabled = false,
  className,
}) {
  const numericTotalPages = Number(totalPages);
  const numericTotalRows = Number(totalRows);
  const numericPageSize = Number(pageSize);

  const rows =
    Number.isFinite(numericTotalRows) && numericTotalRows > 0
      ? Math.floor(numericTotalRows)
      : 0;
  const size =
    Number.isFinite(numericPageSize) && numericPageSize > 0
      ? Math.floor(numericPageSize)
      : 0;

  // Prefer the explicit totalPages prop, but derive a safe value when only
  // totalRows/pageSize are supplied.
  let pageCount =
    Number.isFinite(numericTotalPages) && numericTotalPages > 0
      ? Math.floor(numericTotalPages)
      : 0;
  if (pageCount === 0 && rows > 0 && size > 0) {
    pageCount = Math.ceil(rows / size);
  }

  const safePage = clamp(Number(page) || 1, 1, Math.max(1, pageCount));
  const hasPager = pageCount > 1;
  const hasSummary = showSummary && Number.isFinite(numericTotalRows);
  const hasPageSize =
    showPageSize &&
    size > 0 &&
    typeof onPageSizeChange === "function" &&
    normalizePageSizeOptions(pageSizeOptions, size).length > 0;

  if (!hasPager && !hasSummary && !hasPageSize) return null;

  const from = rows === 0 ? 0 : (safePage - 1) * size + 1;
  const to = rows === 0 ? 0 : Math.min(safePage * size, rows);

  function goTo(nextPage) {
    if (disabled || typeof onChange !== "function") return;
    const target = clamp(Number(nextPage) || 1, 1, pageCount);
    if (target !== safePage) onChange(target);
  }

  function changePageSize(event) {
    if (disabled) return;
    const nextSize = Number(event.target.value);
    if (!Number.isFinite(nextSize) || nextSize <= 0) return;
    onPageSizeChange(nextSize);
  }

  const summary = hasSummary ? (
    <span className="pagination-summary-text muted text-xs" aria-live="polite">
      {rows === 0 ? "Showing 0 of 0" : `Showing ${from}–${to} of ${rows}`}
    </span>
  ) : null;

  const pageSizeControl = hasPageSize ? (
    <label className="pagination-page-size">
      <span className="pagination-page-size-label muted text-xs">
        Rows per page
      </span>
      <select
        className="select compact pagination-select focus-ring"
        style={{ minHeight: 32, width: "auto" }}
        value={size}
        onChange={changePageSize}
        disabled={disabled}
        aria-label="Rows per page"
      >
        {normalizePageSizeOptions(pageSizeOptions, size).map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  ) : null;

  let pager = null;

  if (hasPager && compact) {
    pager = (
      <nav
        className="pagination is-compact"
        aria-label="Pagination"
        aria-live="polite"
      >
        <button
          type="button"
          className="pagination-btn focus-ring"
          style={{ minHeight: 32 }}
          onClick={() => goTo(safePage - 1)}
          disabled={disabled || safePage <= 1}
          aria-label="Previous page"
        >
          <ChevronLeft size={15} aria-hidden="true" />
        </button>
        <span className="pagination-compact-label">
          Page {safePage} of {pageCount}
        </span>
        <button
          type="button"
          className="pagination-btn focus-ring"
          style={{ minHeight: 32 }}
          onClick={() => goTo(safePage + 1)}
          disabled={disabled || safePage >= pageCount}
          aria-label="Next page"
        >
          <ChevronRight size={15} aria-hidden="true" />
        </button>
      </nav>
    );
  } else if (hasPager) {
    const items = buildPages(safePage, pageCount);
    const showFirst = showFirstLast && pageCount > 7;

    pager = (
      <nav className="pagination" aria-label="Pagination">
        {showFirst ? (
          <button
            type="button"
            className="pagination-btn focus-ring"
            style={{ minHeight: 32 }}
            onClick={() => goTo(1)}
            disabled={disabled || safePage <= 1}
            aria-label="First page"
          >
            <ChevronsLeft size={15} aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="button"
          className="pagination-btn focus-ring"
          style={{ minHeight: 32 }}
          onClick={() => goTo(safePage - 1)}
          disabled={disabled || safePage <= 1}
          aria-label="Previous page"
        >
          <ChevronLeft size={15} aria-hidden="true" />
        </button>
        {items.map((item, index) =>
          item === ELLIPSIS ? (
            <span
              key={`gap-${index}`}
              className="pagination-ellipsis muted text-xs"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={cx(
                "pagination-btn focus-ring",
                item === safePage && "active",
              )}
              style={{ minHeight: 32 }}
              onClick={() => goTo(item)}
              disabled={disabled}
              aria-label={`Page ${item}`}
              aria-current={item === safePage ? "page" : undefined}
            >
              {item}
            </button>
          ),
        )}
        <button
          type="button"
          className="pagination-btn focus-ring"
          style={{ minHeight: 32 }}
          onClick={() => goTo(safePage + 1)}
          disabled={disabled || safePage >= pageCount}
          aria-label="Next page"
        >
          <ChevronRight size={15} aria-hidden="true" />
        </button>
        {showFirst ? (
          <button
            type="button"
            className="pagination-btn focus-ring"
            style={{ minHeight: 32 }}
            onClick={() => goTo(pageCount)}
            disabled={disabled || safePage >= pageCount}
            aria-label="Last page"
          >
            <ChevronsRight size={15} aria-hidden="true" />
          </button>
        ) : null}
      </nav>
    );
  }

  return (
    <div className={cx("pagination-bar", className)}>
      {summary}
      <div className="pagination-controls">
        {pageSizeControl}
        {pager}
      </div>
    </div>
  );
}
