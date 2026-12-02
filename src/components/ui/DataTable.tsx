"use client";

import { useMemo, useState } from "react";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatMXN } from "@/lib/format";

export type CellFormat = "text" | "number" | "currency-mxn-compact" | "percent1" | "minutes";

// Columns describe *how* to render a field, not JSX render functions — Server
// Components can't pass closures to a "use client" component (functions aren't
// serializable across that boundary), so cell rendering is data-driven instead.
export interface DataTableColumn {
  key: string;
  label: string;
  align?: "left" | "right";
  sortable?: boolean;
  format?: CellFormat;
  /** name of a sibling field on the row holding a Badge-style tone ("positive" | "negative" | "warning" | undefined) */
  toneKey?: string;
  widthClassName?: string;
}

export interface DataTableFilter {
  key: string; // field on the row to filter by (exact match)
  allLabel: string;
  options: { value: string; label: string }[];
}

type Row = Record<string, string | number | undefined>;

const TONE_CLASS: Record<string, string> = {
  positive: "text-positive",
  negative: "text-negative",
  warning: "text-warning",
};

function formatCell(value: string | number | undefined, format?: CellFormat): string {
  if (value === undefined) return "—";
  switch (format) {
    case "currency-mxn-compact":
      return formatMXN(Number(value), { compact: true });
    case "percent1":
      return `${Number(value).toFixed(1)}%`;
    case "minutes":
      return `${value}m`;
    case "number":
      return Number(value).toLocaleString();
    default:
      return String(value);
  }
}

export function DataTable({
  columns,
  rows,
  rowKey,
  filters = [],
  defaultSortKey,
  defaultSortDir = "asc",
  emptyLabel = "No results",
  resultCountTemplate,
}: {
  columns: DataTableColumn[];
  rows: Row[];
  rowKey: string;
  filters?: DataTableFilter[];
  defaultSortKey?: string;
  defaultSortDir?: "asc" | "desc";
  emptyLabel?: string;
  /** Template string with {shown} and {total} placeholders, e.g. "Showing {shown} of {total}" */
  resultCountTemplate?: string;
}) {
  const [sortKey, setSortKey] = useState<string | undefined>(defaultSortKey);
  const [sortDir, setSortDir] = useState<"asc" | "desc">(defaultSortDir);
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

  function toggleSort(col: DataTableColumn) {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(col.key);
      setSortDir(col.format === "text" ? "asc" : "desc");
    }
  }

  const filtered = useMemo(() => {
    let out = rows;
    for (const f of filters) {
      const active = activeFilters[f.key];
      if (active && active !== "__all__") {
        out = out.filter((r) => String(r[f.key]) === active);
      }
    }
    return out;
  }, [rows, filters, activeFilters]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp = typeof av === "number" && typeof bv === "number" ? av - bv : String(av ?? "").localeCompare(String(bv ?? ""));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortKey, sortDir]);

  const isFiltered = Object.values(activeFilters).some((v) => v && v !== "__all__");

  return (
    <div>
      {filters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {filters.map((f) => (
            <select
              key={f.key}
              value={activeFilters[f.key] ?? "__all__"}
              onChange={(e) => setActiveFilters((prev) => ({ ...prev, [f.key]: e.target.value }))}
              className="text-xs rounded-lg border border-panel-border bg-bg-elevated px-2.5 py-1.5 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent"
            >
              <option value="__all__">{f.allLabel}</option>
              {f.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          ))}
          {isFiltered && resultCountTemplate && (
            <span className="text-[11px] text-text-tertiary">
              {resultCountTemplate.replace("{shown}", String(sorted.length)).replace("{total}", String(rows.length))}
            </span>
          )}
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-xs table-fixed">
          <colgroup>
            {columns.map((col) => (
              <col key={col.key} className={col.widthClassName} />
            ))}
          </colgroup>
          <thead>
            <tr className="text-text-tertiary text-left">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "font-normal pb-2 select-none",
                    col.align === "right" && "text-right pr-4",
                    col.sortable && "cursor-pointer hover:text-text-secondary"
                  )}
                  onClick={() => toggleSort(col)}
                >
                  <span className={cn("inline-flex items-center gap-1", col.align === "right" && "flex-row-reverse")}>
                    {col.label}
                    {col.sortable &&
                      (sortKey === col.key ? (
                        sortDir === "asc" ? (
                          <ArrowUp size={11} />
                        ) : (
                          <ArrowDown size={11} />
                        )
                      ) : (
                        <ArrowUpDown size={11} className="opacity-30" />
                      ))}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={String(row[rowKey])} className="border-t border-panel-border">
                {columns.map((col) => {
                  const tone = col.toneKey ? TONE_CLASS[String(row[col.toneKey] ?? "")] : undefined;
                  return (
                    <td
                      key={col.key}
                      className={cn(
                        "py-1.5 align-top",
                        col.align === "right" && "text-right pr-4 font-numeric",
                        tone ?? "text-text-secondary"
                      )}
                    >
                      {formatCell(row[col.key], col.format)}
                    </td>
                  );
                })}
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="py-4 text-center text-text-tertiary">
                  {emptyLabel}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
