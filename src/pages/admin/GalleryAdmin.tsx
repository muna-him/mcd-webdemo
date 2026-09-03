import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { GalleryForm } from "@/components/admin/GalleryForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Images, Plus, Pencil, Trash2, ExternalLink } from "lucide-react";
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
      toast.success("Gallery album removed");
      utils.gallery.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete gallery album");
    },
  });

  const columns: DataTableColumn<GalleryAlbum>[] = [
    {
      key: "title",
      header: "Album Title",
      className: "font-semibold",
      render: (p) => (
        <div className="flex items-center gap-3">
          {p.coverImage ? (
            <img
              src={p.coverImage}
              alt={p.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = "/images/hero-bg.jpg";
              }}
              className="w-12 h-12 rounded-xl object-cover object-center border border-border shrink-0 shadow-2xs"
            />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Images className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <p className="font-bold text-neutral-900 truncate">{p.title}</p>
            <span className="text-[11px] text-neutral-400 font-mono">/{p.slug}</span>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      render: (p) => (
        <span className="badge-blue capitalize">{p.category || "General Portfolio"}</span>
      ),
    },
    {
      key: "images",
      header: "Photo Count",
      render: (p) => {
        const count = ((p.images as string[]) ?? []).length;
        return (
          <span className="badge-gold">
            {count} photo{count === 1 ? "" : "s"}
          </span>
        );
      },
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
      header: "Date Created",
      render: (p) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(p.createdAt).toLocaleDateString()}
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
            href="/gallery"
            target="_blank"
            rel="noopener noreferrer"
            title="View public gallery"
            className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
          >
            <ExternalLink className="size-4" />
          </a>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(p); setShowForm(true); }}
            title="Edit album"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(p.id)}
            title="Delete album"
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
            <span className="badge-gold">Visual Showcase</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Photo Albums & Gallery
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Curate architectural photography, construction milestones, and completed estate albums.
          </p>
        </div>
        <Button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
        >
          <Plus className="size-4 mr-1.5" />
          Create Album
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
            <EmptyMedia variant="icon" className="bg-purple-500/10 text-purple-600">
              <Images className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No photo albums created yet</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Create an album to showcase construction progress and completed architectural masterworks.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data.items}
          columns={columns}
          mobileTitle={(p) => p.title}
          mobileSubtitle={(p) => `${p.category || "General"} · ${((p.images as string[]) ?? []).length} photos`}
          keyExtractor={(p) => p.id}
        />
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
        description="This will permanently delete this album and its associated photo gallery."
      />
    </div>
  );
}
