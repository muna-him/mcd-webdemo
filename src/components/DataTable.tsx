import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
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
  mobileSubtitle?: (item: T) => string;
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
      {/* Desktop table */}
      <div className="hidden md:block rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {columns.map((col) => (
                <TableHead key={col.key} className={col.className}>
                  {col.header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow
                key={keyExtractor(item)}
                className="transition-colors hover:bg-muted/50"
              >
                {columns.map((col) => (
                  <TableCell key={col.key} className={col.className}>
                    {col.render(item)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {data.map((item) => (
          <div
            key={keyExtractor(item)}
            className="rounded-xl border bg-card p-4 space-y-3 transition-all hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm truncate">
                  {mobileTitle(item)}
                </p>
                {mobileSubtitle && (
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">
                    {mobileSubtitle(item)}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {columns.map((col) => {
                const value = col.render(item);
                if (!value || value === "-" || value === "null") return null;
                return (
                  <div key={col.key} className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                      {col.mobileLabel || col.header}
                    </p>
                    <div className="mt-0.5">
                      {col.badge ? (
                        <Badge variant={col.badge.variant} className="text-[10px]">
                          {col.badge.value}
                        </Badge>
                      ) : (
                        <p className="text-sm truncate">{value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
