import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { BookOpen, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { BlogPost } from "@db/schema";

export default function AdminBlog() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<BlogPost | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading } = trpc.blog.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.blog.delete.useMutation({
    onSuccess: () => {
      toast.success("Blog post deleted");
      utils.blog.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete blog post");
    },
  });

  const columns: DataTableColumn<BlogPost>[] = [
    { key: "title", header: "Title", className: "font-medium", render: (p) => p.title },
    { key: "author", header: "Author", render: (p) => p.author || "-" },
    { key: "category", header: "Category", render: (p) => <Badge variant="outline">{p.category || "-"}</Badge> },
    { key: "published", header: "Published", render: (p) => new Date(p.publishedAt).toLocaleDateString() },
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
          <h1 className="text-2xl font-bold tracking-tight">Blog Posts</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your blog articles and publications.</p>
        </div>
        <Button onClick={() => { setEditingItem(null); setShowForm(true); }}>
          <Plus className="size-4" />
          Add New
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.items?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><BookOpen className="h-6 w-6" /></EmptyMedia><EmptyTitle>No blog posts yet</EmptyTitle><EmptyDescription>Create your first blog post to get started.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data.items} columns={columns} mobileTitle={(p) => p.title} mobileSubtitle={(p) => p.author || undefined} keyExtractor={(p) => p.id} />
      )}

      {showForm && (
        <BlogPostForm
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
        title="Delete Blog Post"
        description="This will permanently remove this blog post. This action cannot be undone."
      />
    </div>
  );
}
