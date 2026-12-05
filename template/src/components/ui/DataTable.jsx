import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Printer,
  Search,
} from "lucide-react";
import Pagination from "./Pagination";
import { cx } from "../../utils/cx";

const DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

function cellValue(row, key) {
  const value = row[key];
  if (value === null || value === undefined) return "";
  return String(value);
}

function toCsv(columns, rows) {
  const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const head = columns.map((column) => escape(column.label)).join(",");
  const body = rows.map((row) =>
    columns
      .map((column) =>
        escape(
          column.csvValue
            ? column.csvValue(row)
            : cellValue(row, column.key),
        ),
      )
      .join(","),
  );
  return [head, ...body].join("\n");
}

export default function DataTable({
  columns,
  rows,
  keyField = "id",
  searchable = true,
  searchPlaceholder = "Search…",
  searchKeys,
  filters = [],
  pageSize: initialPageSize = 10,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  onPageSizeChange,
  selectable = false,
  bulkActions,
  toolbar,
  exportFileName = "nexora-export",
  emptyText = "No records match your filters.",
  initialSort = null,
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(initialSort);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [selected, setSelected] = useState([]);
  const [filterValues, setFilterValues] = useState(() =>
    Object.fromEntries(filters.map((filter) => [filter.key, "all"])),
  );
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    setPage(1);
  }, [deferredQuery, filterValues]);

  const filtered = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    const keys = searchKeys || columns.map((column) => column.key);
    return rows.filter((row) => {
      const matchesQuery =
        !needle ||
        keys.some((key) => cellValue(row, key).toLowerCase().includes(needle));
      const matchesFilters = filters.every((filter) => {
        const value = filterValues[filter.key];
        return !value || value === "all" || cellValue(row, filter.key) === value;
      });
      return matchesQuery && matchesFilters;
    });
  }, [rows, deferredQuery, searchKeys, columns, filters, filterValues]);

  const sorted = useMemo(() => {
    if (!sort?.key) return filtered;
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) =>
      cellValue(a, sort.key).localeCompare(cellValue(b, sort.key), undefined, {
        numeric: true,
        sensitivity: "base",
      }) * direction,
    );
  }, [filtered, sort]);

  const activePageSize =
    Number.isFinite(Number(pageSize)) && Number(pageSize) > 0
      ? Math.floor(Number(pageSize))
      : DEFAULT_PAGE_SIZE_OPTIONS[0];
  const totalPages = Math.max(1, Math.ceil(sorted.length / activePageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const pageRows = sorted.slice(
    (safePage - 1) * activePageSize,
    safePage * activePageSize,
  );
  const pageIds = pageRows.map((row) => row[keyField]);
  const allOnPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selected.includes(id));
  const someOnPageSelected = pageIds.some((id) => selected.includes(id));

  const selectedRows = rows.filter((row) => selected.includes(row[keyField]));

  function toggleSort(key) {
    setSort((current) => {
      if (current?.key === key) {
        return {
          key,
          direction: current.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
  }

  function toggleRow(id) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function toggleAll() {
    setSelected((current) =>
      allOnPageSelected
        ? current.filter((id) => !pageIds.includes(id))
        : [...new Set([...current, ...pageIds])],
    );
  }

  function changePageSize(nextSize) {
    const numericSize = Number(nextSize);
    if (!Number.isFinite(numericSize) || numericSize <= 0) return;
    const normalizedSize = Math.floor(numericSize);
    setPageSize(normalizedSize);
    setPage(1);
    if (typeof onPageSizeChange === "function") {
      onPageSizeChange(normalizedSize);
    }
  }

  function exportCsv() {
    const blob = new Blob([toCsv(columns, sorted)], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${exportFileName}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  function printTable() {
    const win = window.open("", "_blank", "width=1000,height=700");
    if (!win) return;
    const styles = `
      body{font-family:Inter,system-ui,sans-serif;padding:28px;color:#101636}
      h2{font-size:18px;margin:0 0 16px}
      table{width:100%;border-collapse:collapse;font-size:12px}
      th,td{text-align:left;padding:9px 10px;border-bottom:1px solid #e9edf5}
      th{background:#f5f7fb;font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:#8791a8}
    `;
    const head = columns.map((column) => `<th>${column.label}</th>`).join("");
    const body = sorted
      .map(
        (row) =>
          `<tr>${columns
            .map(
              (column) =>
                `<td>${cellValue(
                  row,
                  column.key,
                ).replace(/</g, "&lt;")}</td>`,
            )
            .join("")}</tr>`,
      )
      .join("");
    win.document.write(
      `<html><head><title>${exportFileName}</title><style>${styles}</style></head><body><h2>${exportFileName}</h2><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></body></html>`,
    );
    win.document.close();
    win.print();
  }

  const hasActiveFilters =
    deferredQuery.trim().length > 0 ||
    filters.some((filter) => {
      const value = filterValues[filter.key];
      return Boolean(value) && value !== "all";
    });
  const hasRows = rows.length > 0;
  const emptyMessage = hasRows ? emptyText : "No data available.";
  const emptyHint =
    hasRows && hasActiveFilters
      ? "Try adjusting your search or filters."
      : null;

  return (
    <div>
      {(searchable || filters.length > 0 || toolbar || selectable) && (
        <div className="table-toolbar">
          <div className="table-toolbar-group">
            {searchable ? (
              <div className="search-box">
                <Search size={15} />
                <input
                  className="input"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                />
              </div>
            ) : null}
            {filters.map((filter) => (
              <select
                key={filter.key}
                className="select"
                style={{ minHeight: 40, width: "auto" }}
                value={filterValues[filter.key]}
                onChange={(event) =>
                  setFilterValues((current) => ({
                    ...current,
                    [filter.key]: event.target.value,
                  }))
                }
                aria-label={filter.label}
              >
                <option value="all">{filter.label}</option>
                {filter.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ))}
            {toolbar}
          </div>
          <div className="table-toolbar-group">
            {selectable && selected.length > 0 ? (
              <span className="badge badge-primary">
                {selected.length} selected
              </span>
            ) : null}
            {selectable && bulkActions && selected.length > 0
              ? bulkActions(selectedRows, () => setSelected([]))
              : null}
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={exportCsv}
            >
              <Download size={14} /> CSV
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={printTable}
            >
              <Printer size={14} /> Print
            </button>
          </div>
        </div>
      )}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {selectable ? (
                <th style={{ width: 42 }}>
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    ref={(node) => {
                      if (node) {
                        node.indeterminate =
                          someOnPageSelected && !allOnPageSelected;
                      }
                    }}
                    onChange={toggleAll}
                    aria-label="Select all rows on this page"
                    style={{ accentColor: "var(--primary)" }}
                  />
                </th>
              ) : null}
              {columns.map((column) => (
                <th
                  key={column.key}
                  style={{
                    width: column.width,
                    textAlign: column.align || "left",
                  }}
                >
                  {column.sortable === false ? (
                    column.label
                  ) : (
                    <button
                      type="button"
                      className="sort-btn"
                      onClick={() => toggleSort(column.key)}
                    >
                      {column.label}
                      {sort?.key === column.key ? (
                        sort.direction === "asc" ? (
                          <ChevronUp size={12} />
                        ) : (
                          <ChevronDown size={12} />
                        )
                      ) : (
                        <ArrowUpDown size={11} style={{ opacity: 0.45 }} />
                      )}
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td
                  className="table-empty"
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  role="status"
                >
                  <span className="table-empty-title">{emptyMessage}</span>
                  {emptyHint ? (
                    <span className="table-empty-hint muted text-xs">
                      {emptyHint}
                    </span>
                  ) : null}
                </td>
              </tr>
            ) : (
              pageRows.map((row) => {
                const id = row[keyField];
                return (
                  <tr key={id}>
                    {selectable ? (
                      <td>
                        <input
                          type="checkbox"
                          checked={selected.includes(id)}
                          onChange={() => toggleRow(id)}
                          aria-label={`Select row ${id}`}
                          style={{ accentColor: "var(--primary)" }}
                        />
                      </td>
                    ) : null}
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        style={{ textAlign: column.align || "left" }}
                      >
                        {column.render
                          ? column.render(row)
                          : cellValue(row, column.key)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        <Pagination
          page={safePage}
          totalPages={totalPages}
          onChange={setPage}
          pageSize={activePageSize}
          totalRows={sorted.length}
          onPageSizeChange={changePageSize}
          pageSizeOptions={pageSizeOptions}
          showSummary
          showPageSize
          className="table-pagination"
        />
      </div>
    </div>
  );
}

export function SelectableCell({ checked, onChange, label }) {
  return (
    <span
      className={cx("badge", checked ? "badge-primary" : "badge-success")}
      style={{ cursor: "pointer" }}
      onClick={onChange}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onChange();
      }}
      aria-label={label}
    >
      {checked ? <Check size={12} /> : null}
    </span>
  );
}
