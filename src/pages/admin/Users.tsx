import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { Users, Shield, Mail } from "lucide-react";
import type { User } from "@db/schema";

export default function AdminUsers() {
  const { data, isLoading } = trpc.user.list.useQuery({});

  const columns: DataTableColumn<User>[] = [
    {
      key: "name",
      header: "Team Member",
      className: "font-semibold",
      render: (u) => {
        const initial = (u.name || u.email || "U").charAt(0).toUpperCase();
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9 ring-2 ring-border shrink-0">
              <AvatarFallback className="text-xs font-bold text-obsidian" style={{ background: "linear-gradient(135deg, #C5A355, #F0D080)" }}>
                {initial}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="font-bold text-neutral-900 truncate">{u.name || "Authorized User"}</p>
              <p className="text-[11px] text-neutral-400 truncate flex items-center gap-1">
                <Mail className="w-3 h-3" /> {u.email || "-"}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      key: "role",
      header: "Access Role",
      render: (u) => (
        <span
          className={
            u.role === "admin"
              ? "badge-gold capitalize"
              : "badge-blue capitalize"
          }
        >
          {u.role || "Member"}
        </span>
      ),
    },
    {
      key: "joined",
      header: "Registered Date",
      render: (u) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(u.createdAt).toLocaleDateString()}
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
            <span className="badge-gold">Access & Security</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            User Management & Roles
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Manage authenticated administrators, editors, and platform access permissions.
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
            <EmptyMedia variant="icon" className="bg-indigo-500/10 text-indigo-600">
              <Users className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No team members listed</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Team members will appear here once authenticated.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data.items}
          columns={columns}
          mobileTitle={(u) => u.name || "Authorized User"}
          mobileSubtitle={(u) => `${u.email} · ${u.role}`}
          keyExtractor={(u) => u.id}
        />
      )}
    </div>
  );
}
