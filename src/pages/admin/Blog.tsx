import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { BookOpen, Plus, Pencil, Trash2, Search, ExternalLink, Sparkles } from "lucide-react";
import { toast } from "sonner";
import type { BlogPost } from "@db/schema";

export default function AdminBlog() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<BlogPost | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading } = trpc.blog.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.blog.delete.useMutation({
    onSuccess: () => {
      toast.success("Blog article deleted");
      utils.blog.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete blog post");
    },
  });

  const allItems = data?.items || [];
  const filteredItems = allItems.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.author && p.author.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const columns: DataTableColumn<BlogPost>[] = [
    {
      key: "title",
      header: "Article Details",
      className: "font-semibold",
      render: (p) => (
        <div className="flex items-center gap-3">
          {p.coverImage ? (
            <img
              src={p.coverImage}
              alt={p.title}
              loading="lazy"
              className="w-12 h-12 rounded-xl object-cover border border-border shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <p className="font-bold text-neutral-900 truncate">{p.title}</p>
            <p className="text-[11px] text-neutral-400 mt-0.5">By {p.author || "Editorial Staff"}</p>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Topic Category",
      render: (p) => (
        <span className="badge-emerald capitalize">{p.category || "General"}</span>
      ),
    },
    {
      key: "published",
      header: "Publish Date",
      render: (p) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(p.publishedAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (p) => (
        <div className="flex items-center justify-end gap-1.5">
          <a
            href={`/blog/${p.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Read article on website"
            className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
          >
            <ExternalLink className="size-4" />
          </a>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(p); setShowForm(true); }}
            title="Edit article"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(p.id)}
            title="Delete article"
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
            <span className="badge-gold">Publications</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Blog & Insights
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Publish market trends, property guides, and company news to educate your audience.
          </p>
        </div>
        <Button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
        >
          <Plus className="size-4 mr-1.5" />
          Create New Article
        </Button>
      </div>

      {/* Filter Toolbar */}
      <div className="cms-card p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search articles by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl text-xs bg-neutral-50/50 border-border/80"
          />
        </div>
        <div className="text-xs text-neutral-500 font-semibold">
          Showing {filteredItems.length} article{filteredItems.length === 1 ? "" : "s"}
        </div>
      </div>

      {/* Data Table */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : !filteredItems.length ? (
        <Empty className="cms-card py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-emerald-500/10 text-emerald-600">
              <BookOpen className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No articles found</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              {searchQuery ? "Try refining your search keyword." : "Publish your first blog article to share insights with visitors."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={filteredItems}
          columns={columns}
          mobileTitle={(p) => p.title}
          mobileSubtitle={(p) => `By ${p.author || "Editorial"} · ${p.category || "General"}`}
          keyExtractor={(p) => p.id}
        />
      )}

      {showForm && (
        <BlogPostForm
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
        title="Delete Blog Post"
        description="This will permanently remove this article from the blog. This action cannot be undone."
      />
    </div>
  );
}
