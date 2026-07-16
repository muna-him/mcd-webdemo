import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { Users } from "lucide-react";
import type { User } from "@db/schema";

export default function AdminUsers() {
  const { data, isLoading } = trpc.user.list.useQuery({});

  const columns: DataTableColumn<User>[] = [
    { key: "name", header: "Name", className: "font-medium", render: (u) => u.name || "-" },
    { key: "email", header: "Email", render: (u) => u.email || "-" },
    { key: "role", header: "Role", render: (u) => <Badge variant={u.role === "admin" ? "default" : "secondary"}>{u.role}</Badge> },
    { key: "joined", header: "Joined", render: (u) => new Date(u.createdAt).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Users</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage platform users and their roles.</p>
      </div>
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.items?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><Users className="h-6 w-6" /></EmptyMedia><EmptyTitle>No users yet</EmptyTitle><EmptyDescription>Users will appear here once they sign in.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data.items} columns={columns} mobileTitle={(u) => u.name || "-"} mobileSubtitle={(u) => u.email || undefined} keyExtractor={(u) => u.id} />
      )}
    </div>
  );
}
