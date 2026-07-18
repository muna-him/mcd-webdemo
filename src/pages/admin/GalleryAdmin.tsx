import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { GalleryForm } from "@/components/admin/GalleryForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Images, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { GalleryAlbum } from "@db/schema";

export default function AdminGallery() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryAlbum | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading } = trpc.gallery.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.gallery.delete.useMutation({
    onSuccess: () => {
      toast.success("Gallery album deleted");
      utils.gallery.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete gallery album");
    },
  });

  const columns: DataTableColumn<GalleryAlbum>[] = [
    { key: "title", header: "Title", className: "font-medium", render: (p) => p.title },
    { key: "slug", header: "Slug", render: (p) => <span className="text-muted-foreground">/{p.slug}</span> },
    { key: "category", header: "Category", render: (p) => p.category ? <Badge variant="outline">{p.category}</Badge> : <span className="text-muted-foreground">-</span> },
    { key: "images", header: "Images", render: (p) => <span className="text-muted-foreground">{((p.images as string[]) ?? []).length}</span> },
    { key: "status", header: "Status", render: (p) => <Badge variant={p.status === "published" ? "default" : p.status === "draft" ? "secondary" : "outline"}>{p.status}</Badge> },
    { key: "created", header: "Created", render: (p) => new Date(p.createdAt).toLocaleDateString() },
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
          <h1 className="text-2xl font-bold tracking-tight">Gallery</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage photo albums and gallery content.</p>
        </div>
        <Button onClick={() => { setEditingItem(null); setShowForm(true); }}>
          <Plus className="size-4" />
          Add Album
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.items?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><Images className="h-6 w-6" /></EmptyMedia><EmptyTitle>No gallery albums yet</EmptyTitle><EmptyDescription>Create your first gallery album to showcase photos.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data.items} columns={columns} mobileTitle={(p) => p.title} mobileSubtitle={(p) => `/${p.slug}`} keyExtractor={(p) => p.id} />
      )}

      {showForm && (
        <GalleryForm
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
        title="Delete Gallery Album"
        description="This will permanently remove this album and all its images. This action cannot be undone."
      />
    </div>
  );
}
