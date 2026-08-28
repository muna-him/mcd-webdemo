import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { ReactNode } from "react";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  className?: string;
  mobileLabel?: string;
  render: (item: T) => ReactNode;
  badge?: {
    value: string;
    variant?: "default" | "secondary" | "destructive" | "outline";
  };
}

interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  mobileTitle: (item: T) => string;
  mobileSubtitle?: (item: T) => ReactNode;
  keyExtractor: (item: T) => string | number;
}

export function DataTable<T>({
  data,
  columns,
  mobileTitle,
  mobileSubtitle,
  keyExtractor,
}: DataTableProps<T>) {
  return (
    <>
      {/* Desktop modern luxury table */}
      <div className="hidden md:block rounded-2xl border border-border/80 bg-white overflow-hidden shadow-xs">
        <Table>
          <TableHeader>
            <TableRow className="bg-neutral-50/70 border-b border-border/70 hover:bg-neutral-50/70">
              {columns.map((col) => (
                <TableHead
                  key={col.key}
                  className={`text-[11px] font-bold uppercase tracking-[0.1em] text-neutral-500 py-3.5 ${col.className || ""}`}
                >
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow
                key={keyExtractor(item)}
                className="transition-colors hover:bg-neutral-50/50 border-b border-border/50 group"
              >
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    className={`py-4 text-xs font-medium text-neutral-800 ${col.className || ""}`}
                  >
                    {col.render(item)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile luxury cards */}
      <div className="md:hidden space-y-3.5">
        {data.map((item) => (
          <div
            key={keyExtractor(item)}
            className="rounded-2xl border border-border/80 bg-white p-4 space-y-3.5 transition-all shadow-xs"
          >
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-border/50">
              <div className="min-w-0 flex-1">
                <p className="font-bold text-sm text-neutral-900 truncate">
                  {mobileTitle(item)}
                </p>
                {mobileSubtitle && (
                  <div className="text-xs text-neutral-500 mt-0.5 truncate">
                    {mobileSubtitle(item)}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {columns.map((col) => {
                if (col.key === "actions") return null;
                const value = col.render(item);
                if (!value || value === "-" || value === "null") return null;
                return (
                  <div key={col.key} className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      {col.mobileLabel || col.header}
                    </p>
                    <div className="mt-1">
                      {col.badge ? (
                        <Badge variant={col.badge.variant} className="text-[10px]">
                          {col.badge.value}
                        </Badge>
                      ) : (
                        <div className="text-xs font-medium text-neutral-800 truncate">{value}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action column slot on mobile if present */}
            {columns.find((c) => c.key === "actions") && (
              <div className="pt-2 border-t border-border/50 flex justify-end">
                {columns.find((c) => c.key === "actions")?.render(item)}
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
