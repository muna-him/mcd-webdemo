import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { PageForm } from "@/components/admin/PageForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { FileText, Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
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
      toast.success("Static page deleted");
      utils.page.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete page");
    },
  });

  const columns: DataTableColumn<Page>[] = [
    {
      key: "title",
      header: "Page Title",
      className: "font-semibold",
      render: (p) => (
        <div className="space-y-0.5">
          <p className="font-bold text-neutral-900 truncate">{p.title}</p>
          <span className="text-[11px] text-neutral-400 font-mono">/{p.slug}</span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (p) => (
        <span
          className={
            p.status === "published"
              ? "badge-emerald"
              : p.status === "draft"
              ? "badge-gold"
              : "badge-obsidian opacity-60"
          }
        >
          {p.status}
        </span>
      ),
    },
    {
      key: "created",
      header: "Created",
      render: (p) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(p.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "updated",
      header: "Last Modified",
      render: (p) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(p.updatedAt).toLocaleDateString()}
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
            href={`/${p.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            title="View page on website"
            className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
          >
            <ExternalLink className="size-4" />
          </a>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(p); setShowForm(true); }}
            title="Edit page"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(p.id)}
            title="Delete page"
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
            <span className="badge-gold">Site Architecture</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Website Pages & CMS
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Edit content blocks, landing pages, policies, and terms for the public website.
          </p>
        </div>
        <Button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
        >
          <Plus className="size-4 mr-1.5" />
          Create New Page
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
            <EmptyMedia variant="icon" className="bg-blue-500/10 text-blue-600">
              <FileText className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No custom pages yet</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Create static pages to manage your website sections.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data.items}
          columns={columns}
          mobileTitle={(p) => p.title}
          mobileSubtitle={(p) => `/${p.slug}`}
          keyExtractor={(p) => p.id}
        />
      )}

      {showForm && (
        <PageForm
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
        title="Delete Page"
        description="This will permanently delete this page from your website. This action cannot be undone."
      />
    </div>
  );
}
