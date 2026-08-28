import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { JobForm } from "@/components/admin/JobForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Briefcase, Plus, Pencil, Trash2, MapPin } from "lucide-react";
import { toast } from "sonner";
import type { Job } from "@db/schema";

export default function AdminJobs() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Job | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading } = trpc.job.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.job.delete.useMutation({
    onSuccess: () => {
      toast.success("Job position removed");
      utils.job.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete job listing");
    },
  });

  const columns: DataTableColumn<Job>[] = [
    {
      key: "title",
      header: "Position Title",
      className: "font-semibold",
      render: (j) => (
        <div className="space-y-0.5">
          <p className="font-bold text-neutral-900 truncate">{j.title}</p>
          <p className="text-[11px] text-neutral-400 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-gold shrink-0" /> {j.location || "Enugu, Nigeria"}
          </p>
        </div>
      ),
    },
    {
      key: "department",
      header: "Department",
      render: (j) => (
        <span className="badge-blue capitalize">{j.department || "General"}</span>
      ),
    },
    {
      key: "type",
      header: "Employment Type",
      render: (j) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-neutral-100 text-neutral-700 capitalize">
          {j.type.replace("_", " ")}
        </span>
      ),
    },
    {
      key: "salary",
      header: "Compensation",
      render: (j) => (
        <span className="text-xs font-bold text-neutral-800">
          {j.salaryRange || "Competitive"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Hiring Status",
      render: (j) => (
        <span className={j.isActive ? "badge-emerald" : "badge-obsidian opacity-70"}>
          {j.isActive ? "Accepting Applications" : "Closed"}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (j) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(j); setShowForm(true); }}
            title="Edit position"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(j.id)}
            title="Delete position"
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge-gold">Human Resources</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Career Opportunities & Jobs
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Recruit top engineering, real estate, architectural, and operational talent for Mcdavidson.
          </p>
        </div>
        <Button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
        >
          <Plus className="size-4 mr-1.5" />
          Post New Vacancy
        </Button>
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
            <EmptyMedia variant="icon" className="bg-cyan-500/10 text-cyan-600">
              <Briefcase className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No active job listings</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Create a job opening to attract qualified professionals.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data.items}
          columns={columns}
          mobileTitle={(j) => j.title}
          mobileSubtitle={(j) => `${j.department || "General"} · ${j.location || "Enugu"}`}
          keyExtractor={(j) => j.id}
        />
      )}

      {showForm && (
        <JobForm
          data={editingItem ?? undefined}
          onSuccess={() => { setShowForm(false); setEditingItem(null); }}
        />
      )}

      <DeleteConfirm
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        onConfirm={async () => {
          if (deleteId) await deleteMutation.mutateAsync({ id: deleteId });
        }}
        title="Delete Job Listing"
        description="This will remove this job vacancy from the careers portal."
      />
    </div>
  );
}
