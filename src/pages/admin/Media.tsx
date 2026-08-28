import { useState, useRef } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import { Image, Pencil, Trash2, Copy, Check, UploadCloud, Search } from "lucide-react";
import { toast } from "sonner";
import type { Media } from "@db/schema";

export default function AdminMedia() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [editingItem, setEditingItem] = useState<Media | null>(null);
  const [editAlt, setEditAlt] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading } = trpc.media.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.media.delete.useMutation({
    onSuccess: () => {
      toast.success("Media asset deleted");
      utils.media.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete media");
    },
  });

  const createMutation = trpc.media.create.useMutation({
    onSuccess: () => {
      toast.success("Media uploaded successfully");
      utils.media.list.invalidate();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to save media");
    },
  });

  const updateAltMutation = trpc.media.updateAlt.useMutation({
    onSuccess: () => {
      toast.success("Alt description updated");
      utils.media.list.invalidate();
      setEditingItem(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update alt text");
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const error = await res.json().catch(() => null);
        throw new Error(error?.error || `Upload failed (${res.status})`);
      }

      const uploaded = await res.json();

      await createMutation.mutateAsync({
        filename: uploaded.filename || uploaded.url.split("/").pop() || file.name,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        url: uploaded.url,
        alt: "",
        folder: "uploads",
      });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to upload file");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleCopyUrl = (url: string, id: number) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("CDN link copied to clipboard");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveAlt = async () => {
    if (!editingItem) return;
    await updateAltMutation.mutateAsync({ id: editingItem.id, alt: editAlt });
  };

  const allItems = data?.items || [];
  const filteredItems = allItems.filter(
    (f) =>
      f.originalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (f.alt && f.alt.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const columns: DataTableColumn<Media>[] = [
    {
      key: "preview",
      header: "Asset Preview",
      render: (f) =>
        f.mimeType.startsWith("image/") ? (
          <img
            src={f.url}
            alt={f.alt || ""}
            loading="lazy"
            className="h-12 w-12 rounded-xl object-cover border border-border shadow-2xs"
          />
        ) : (
          <div className="h-12 w-12 rounded-xl bg-neutral-100 flex items-center justify-center text-[10px] font-bold text-neutral-500 border border-border">
            {f.mimeType.split("/")[1]?.toUpperCase() || "FILE"}
          </div>
        ),
    },
    {
      key: "filename",
      header: "File Details",
      className: "font-semibold",
      render: (f) => (
        <div className="space-y-0.5">
          <p className="font-bold text-neutral-900 truncate max-w-xs">{f.originalName}</p>
          <p className="text-[11px] text-neutral-400">{(f.size / 1024).toFixed(1)} KB · {f.mimeType}</p>
        </div>
      ),
    },
    {
      key: "alt",
      header: "SEO Alt Text",
      render: (f) => (
        <span className="text-xs text-neutral-600 truncate max-w-xs block">
          {f.alt || <span className="text-neutral-400 italic">No alt text</span>}
        </span>
      ),
    },
    {
      key: "uploaded",
      header: "Date Added",
      render: (f) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(f.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (f) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-neutral-100"
            onClick={() => handleCopyUrl(f.url, f.id)}
            title="Copy URL"
          >
            {copiedId === f.id ? (
              <Check className="size-4 text-emerald-600" />
            ) : (
              <Copy className="size-4 text-neutral-500" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(f); setEditAlt(f.alt || ""); }}
            title="Edit alt text"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(f.id)}
            title="Delete file"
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
            <span className="badge-gold">Asset Storage</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Media Library
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Manage high-resolution images, architectural renders, blueprints, and branding assets.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf,.mp4"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
          >
            {isUploading ? (
              <Spinner className="size-4 mr-2" />
            ) : (
              <UploadCloud className="size-4 mr-2" />
            )}
            Upload File
          </Button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="cms-card p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search files by name or alt text..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl text-xs bg-neutral-50/50 border-border/80"
          />
        </div>
        <div className="text-xs text-neutral-500 font-semibold">
          {filteredItems.length} media file{filteredItems.length === 1 ? "" : "s"} indexed
        </div>
      </div>

      {/* Media Data Table */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : !filteredItems.length ? (
        <Empty className="cms-card py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-purple-500/10 text-purple-600">
              <Image className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No media assets found</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Upload photos or files to store them in your CDN media library.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={filteredItems}
          columns={columns}
          mobileTitle={(f) => f.originalName}
          mobileSubtitle={(f) => `${(f.size / 1024).toFixed(1)} KB · ${f.mimeType}`}
          keyExtractor={(f) => f.id}
        />
      )}

      {/* Edit Alt Text Sheet */}
      <Sheet open={editingItem !== null} onOpenChange={(open) => { if (!open) setEditingItem(null); }}>
        <SheetContent className="w-full sm:max-w-[450px] p-0 flex flex-col bg-white">
          <SheetHeader className="p-5 border-b">
            <SheetTitle className="text-lg font-bold text-neutral-900">Edit Asset Metadata</SheetTitle>
            <SheetDescription className="text-xs text-neutral-500">
              Provide descriptive alt text for accessibility and search engine optimization.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1 overflow-y-auto">
            <div className="p-5 space-y-4">
              {editingItem && (
                <div className="space-y-3">
                  {editingItem.mimeType.startsWith("image/") ? (
                    <img
                      src={editingItem.url}
                      alt={editingItem.alt || ""}
                      loading="lazy"
                      className="w-full h-48 object-cover rounded-2xl border border-border shadow-xs"
                    />
                  ) : (
                    <div className="w-full h-40 bg-neutral-100 rounded-2xl flex items-center justify-center border border-border">
                      <span className="text-sm font-semibold text-neutral-600">{editingItem.originalName}</span>
                    </div>
                  )}
                  <div className="space-y-1.5 pt-2">
                    <Label htmlFor="alt-text" className="text-xs font-bold text-neutral-700">
                      Alternative Text (Alt Description)
                    </Label>
                    <Input
                      id="alt-text"
                      value={editAlt}
                      onChange={(e) => setEditAlt(e.target.value)}
                      placeholder="e.g., Modern 4-bedroom duplex exterior view in GRA"
                      className="rounded-xl text-xs"
                    />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <SheetFooter className="p-4 border-t bg-neutral-50/70 flex-row gap-3 justify-end">
            <Button
              variant="outline"
              className="rounded-xl text-xs font-semibold"
              onClick={() => setEditingItem(null)}
              disabled={updateAltMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveAlt}
              disabled={updateAltMutation.isPending}
              className="rounded-xl text-xs font-bold px-5"
            >
              {updateAltMutation.isPending && <Spinner className="mr-2 size-3.5" />}
              Save Metadata
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <DeleteConfirm
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        onConfirm={async () => {
          if (deleteId) await deleteMutation.mutateAsync({ id: deleteId });
        }}
        title="Delete Media File"
        description="This will permanently delete this asset from storage. Any pages embedding this link may break."
      />
    </div>
  );
}
