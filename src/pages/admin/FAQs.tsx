import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { FAQForm } from "@/components/admin/FAQForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { HelpCircle, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { FAQ } from "@db/schema";

export default function AdminFAQs() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<FAQ | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading } = trpc.faq.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.faq.delete.useMutation({
    onSuccess: () => {
      toast.success("FAQ deleted");
      utils.faq.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete FAQ");
    },
  });

  const columns: DataTableColumn<FAQ>[] = [
    { key: "question", header: "Question", className: "font-medium max-w-[250px] truncate", render: (f) => f.question },
    { key: "answer", header: "Answer", className: "max-w-[300px] truncate", render: (f) => f.answer },
    { key: "category", header: "Category", render: (f) => <Badge variant="outline">{f.category || "-"}</Badge> },
    { key: "order", header: "Order", render: (f) => f.order },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (f) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => { setEditingItem(f); setShowForm(true); }}
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setDeleteId(f.id)}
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
          <h1 className="text-2xl font-bold tracking-tight">FAQs</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage frequently asked questions.</p>
        </div>
        <Button onClick={() => { setEditingItem(null); setShowForm(true); }}>
          <Plus className="size-4" />
          Add New
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><HelpCircle className="h-6 w-6" /></EmptyMedia><EmptyTitle>No FAQs yet</EmptyTitle><EmptyDescription>Add FAQs to help your visitors find answers.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data} columns={columns} mobileTitle={(f) => f.question} keyExtractor={(f) => f.id} />
      )}

      {showForm && (
        <FAQForm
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
        title="Delete FAQ"
        description="This will permanently remove this FAQ entry. This action cannot be undone."
      />
    </div>
  );
}
