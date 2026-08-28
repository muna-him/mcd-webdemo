import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { Activity, ShieldCheck } from "lucide-react";
import type { ActivityLog } from "@db/schema";

export default function AdminActivityLogs() {
  const { data, isLoading } = trpc.activityLog.list.useQuery({});

  const columns: DataTableColumn<ActivityLog>[] = [
    {
      key: "action",
      header: "Operation Action",
      className: "font-semibold",
      render: (l) => (
        <span className="badge-obsidian font-mono text-xs">{l.action}</span>
      ),
    },
    {
      key: "entity",
      header: "Entity Resource",
      render: (l) => (
        <span className="badge-blue capitalize">{l.entityType}</span>
      ),
    },
    {
      key: "entityId",
      header: "Resource ID",
      render: (l) => (
        <span className="text-xs font-mono font-bold text-neutral-700">
          #{l.entityId ?? "-"}
        </span>
      ),
    },
    {
      key: "details",
      header: "Payload Changes",
      className: "max-w-[280px]",
      render: (l) => (
        <span className="text-[11px] font-mono text-neutral-600 bg-neutral-100 px-2 py-1 rounded-md block truncate">
          {l.details ? JSON.stringify(l.details) : "No payload metadata"}
        </span>
      ),
    },
    {
      key: "date",
      header: "Timestamp",
      render: (l) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(l.createdAt).toLocaleString()}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge-gold">Security & Compliance</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            System Audit & Activity Logs
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Track real-time administrative actions, content publishing events, and system mutations.
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : !data?.items?.length ? (
        <Empty className="cms-card py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-blue-500/10 text-blue-600">
              <Activity className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No activity events logged yet</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Administrative actions such as adding properties or deleting files will record here automatically.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data.items}
          columns={columns}
          mobileTitle={(l) => `${l.action} · ${l.entityType}`}
          mobileSubtitle={(l) => new Date(l.createdAt).toLocaleString()}
          keyExtractor={(l) => l.id}
        />
      )}
    </div>
  );
}
