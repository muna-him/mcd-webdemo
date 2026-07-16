import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { JobForm } from "@/components/admin/JobForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Briefcase, Plus, Pencil, Trash2 } from "lucide-react";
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
      toast.success("Job listing deleted");
      utils.job.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete job listing");
    },
  });

  const columns: DataTableColumn<Job>[] = [
    { key: "title", header: "Title", className: "font-medium", render: (j) => j.title },
    { key: "department", header: "Department", render: (j) => j.department || "-" },
    { key: "type", header: "Type", render: (j) => <Badge variant="outline">{j.type.replace("_", " ")}</Badge> },
    { key: "location", header: "Location", render: (j) => j.location || "-" },
    { key: "salary", header: "Salary", render: (j) => j.salaryRange || "-" },
    { key: "status", header: "Status", render: (j) => <Badge variant={j.isActive ? "default" : "secondary"}>{j.isActive ? "Active" : "Inactive"}</Badge> },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (j) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => { setEditingItem(j); setShowForm(true); }}
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setDeleteId(j.id)}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Jobs</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage job listings and career opportunities.</p>
        </div>
        <Button onClick={() => { setEditingItem(null); setShowForm(true); }}>
          <Plus className="size-4" />
          Add New
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.items?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><Briefcase className="h-6 w-6" /></EmptyMedia><EmptyTitle>No job listings yet</EmptyTitle><EmptyDescription>Post job openings to attract talent.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data.items} columns={columns} mobileTitle={(j) => j.title} mobileSubtitle={(j) => j.department || undefined} keyExtractor={(j) => j.id} />
      )}

      {showForm && (
        <JobForm
          data={editingItem}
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
        description="This will permanently remove this job listing. This action cannot be undone."
      />
    </div>
  );
}
