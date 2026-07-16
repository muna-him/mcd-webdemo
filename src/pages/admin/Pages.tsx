import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { PageForm } from "@/components/admin/PageForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { FileText, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Page } from "@db/schema";

export default function AdminPages() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Page | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading } = trpc.page.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.page.delete.useMutation({
    onSuccess: () => {
      toast.success("Page deleted");
      utils.page.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete page");
    },
  });

  const columns: DataTableColumn<Page>[] = [
    { key: "title", header: "Title", className: "font-medium", render: (p) => p.title },
    { key: "slug", header: "Slug", render: (p) => <span className="text-muted-foreground">/{p.slug}</span> },
    { key: "status", header: "Status", render: (p) => <Badge variant={p.status === "published" ? "default" : p.status === "draft" ? "secondary" : "outline"}>{p.status}</Badge> },
    { key: "created", header: "Created", render: (p) => new Date(p.createdAt).toLocaleDateString() },
    { key: "updated", header: "Updated", render: (p) => new Date(p.updatedAt).toLocaleDateString() },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (p) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => { setEditingItem(p); setShowForm(true); }}
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setDeleteId(p.id)}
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
          <h1 className="text-2xl font-bold tracking-tight">Pages</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage static pages and content.</p>
        </div>
        <Button onClick={() => { setEditingItem(null); setShowForm(true); }}>
          <Plus className="size-4" />
          Add New
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.items?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><FileText className="h-6 w-6" /></EmptyMedia><EmptyTitle>No pages yet</EmptyTitle><EmptyDescription>Create pages to manage your site content.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data.items} columns={columns} mobileTitle={(p) => p.title} mobileSubtitle={(p) => `/${p.slug}`} keyExtractor={(p) => p.id} />
      )}

      {showForm && (
        <PageForm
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
        title="Delete Page"
        description="This will permanently remove this page. This action cannot be undone."
      />
    </div>
  );
}
