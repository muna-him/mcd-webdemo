import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { Activity } from "lucide-react";
import type { ActivityLog } from "@db/schema";

export default function AdminActivityLogs() {
  const { data, isLoading } = trpc.activityLog.list.useQuery({});

  const columns: DataTableColumn<ActivityLog>[] = [
    { key: "action", header: "Action", className: "font-medium", render: (l) => l.action },
    { key: "entity", header: "Entity", render: (l) => <Badge variant="outline">{l.entityType}</Badge> },
    { key: "entityId", header: "Entity ID", render: (l) => l.entityId ?? "-" },
    { key: "details", header: "Details", className: "max-w-[200px] truncate", render: (l) => l.details ? JSON.stringify(l.details) : "-" },
    { key: "date", header: "Date", render: (l) => new Date(l.createdAt).toLocaleString() },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Activity Logs</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor user actions and system events.</p>
      </div>
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.items?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><Activity className="h-6 w-6" /></EmptyMedia><EmptyTitle>No activity logs</EmptyTitle><EmptyDescription>User actions will be logged here.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data.items} columns={columns} mobileTitle={(l) => l.action} mobileSubtitle={(l) => l.entityType} keyExtractor={(l) => l.id} />
      )}
    </div>
  );
}
