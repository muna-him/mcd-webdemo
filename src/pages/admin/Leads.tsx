import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { EnquiryStatusUpdater } from "@/components/admin/EnquiryStatusUpdater";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Handshake, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Enquiry } from "@db/schema";

export default function AdminLeads() {
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading } = trpc.enquiry.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.enquiry.delete.useMutation({
    onSuccess: () => {
      toast.success("Lead deleted");
      utils.enquiry.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete lead");
    },
  });

  const columns: DataTableColumn<Enquiry>[] = [
    {
      key: "name",
      header: "Name",
      className: "font-medium",
      render: (l) => l.fullName,
    },
    {
      key: "email",
      header: "Email",
      render: (l) => l.email,
    },
    {
      key: "phone",
      header: "Phone",
      render: (l) => l.phone,
    },
    {
      key: "budget",
      header: "Budget",
      render: (l) => l.budgetRange || "-",
    },
    {
      key: "location",
      header: "Location",
      mobileLabel: "Area",
      render: (l) => l.preferredLocation || "-",
    },
    {
      key: "status",
      header: "Status",
      render: (l) => (
        <EnquiryStatusUpdater id={l.id} currentStatus={l.status} />
      ),
    },
    {
      key: "date",
      header: "Date",
      render: (l) => new Date(l.createdAt).toLocaleDateString(),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (l) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setDeleteId(l.id)}
          >
            <Trash2 className="size-4 text-destructive" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Leads</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track and manage customer enquiries.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-md" />
          ))}
        </div>
      ) : !data?.items?.length ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Handshake className="h-6 w-6" />
            </EmptyMedia>
            <EmptyTitle>No leads yet</EmptyTitle>
            <EmptyDescription>
              Customer enquiries will appear here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data.items}
          columns={columns}
          mobileTitle={(l) => l.fullName}
          mobileSubtitle={(l) => l.email}
          keyExtractor={(l) => l.id}
        />
      )}

      <DeleteConfirm
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        onConfirm={async () => {
          if (deleteId) await deleteMutation.mutateAsync({ id: deleteId });
        }}
        title="Delete Lead"
        description="This will permanently remove this enquiry. This action cannot be undone."
      />
    </div>
  );
}
