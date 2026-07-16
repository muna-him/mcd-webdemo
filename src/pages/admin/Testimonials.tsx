import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { MessageSquareQuote, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Testimonial } from "@db/schema";

export default function AdminTestimonials() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Testimonial | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading } = trpc.testimonial.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.testimonial.delete.useMutation({
    onSuccess: () => {
      toast.success("Testimonial deleted");
      utils.testimonial.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete testimonial");
    },
  });

  const columns: DataTableColumn<Testimonial>[] = [
    { key: "name", header: "Name", className: "font-medium", render: (t) => t.name },
    { key: "company", header: "Company", render: (t) => t.company || "-" },
    { key: "rating", header: "Rating", render: (t) => <span className="text-amber-500">{"★".repeat(t.rating ?? 5)}</span> },
    { key: "content", header: "Content", className: "max-w-[300px] truncate", render: (t) => t.content },
    { key: "date", header: "Date", render: (t) => new Date(t.createdAt).toLocaleDateString() },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (t) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => { setEditingItem(t); setShowForm(true); }}
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setDeleteId(t.id)}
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
          <h1 className="text-2xl font-bold tracking-tight">Testimonials</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage client testimonials and reviews.</p>
        </div>
        <Button onClick={() => { setEditingItem(null); setShowForm(true); }}>
          <Plus className="size-4" />
          Add New
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><MessageSquareQuote className="h-6 w-6" /></EmptyMedia><EmptyTitle>No testimonials yet</EmptyTitle><EmptyDescription>Testimonials from clients will appear here.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data} columns={columns} mobileTitle={(t) => t.name} mobileSubtitle={(t) => t.company || undefined} keyExtractor={(t) => t.id} />
      )}

      {showForm && (
        <TestimonialForm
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
        title="Delete Testimonial"
        description="This will permanently remove this testimonial. This action cannot be undone."
      />
    </div>
  );
}
