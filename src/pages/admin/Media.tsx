import { useState, useRef } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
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
import { Image, Plus, Pencil, Trash2, UploadIcon } from "lucide-react";
import { toast } from "sonner";
import type { Media } from "@db/schema";

export default function AdminMedia() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [editingItem, setEditingItem] = useState<Media | null>(null);
  const [editAlt, setEditAlt] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading } = trpc.media.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.media.delete.useMutation({
    onSuccess: () => {
      toast.success("Media deleted");
      utils.media.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete media");
    },
  });

  const createMutation = trpc.media.create.useMutation({
    onSuccess: () => {
      toast.success("Media uploaded");
      utils.media.list.invalidate();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to save media");
    },
  });

  const updateAltMutation = trpc.media.updateAlt.useMutation({
    onSuccess: () => {
      toast.success("Alt text updated");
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

      if (!res.ok) throw new Error("Upload failed");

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
    } catch (err) {
      toast.error("Failed to upload file");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSaveAlt = async () => {
    if (!editingItem) return;
    await updateAltMutation.mutateAsync({ id: editingItem.id, alt: editAlt });
  };

  const columns: DataTableColumn<Media>[] = [
    {
      key: "preview",
      header: "Preview",
      render: (f) =>
        f.mimeType.startsWith("image/") ? (
          <img src={f.url} alt={f.alt || ""} loading="lazy" className="h-10 w-10 rounded object-cover" />
        ) : (
          <div className="h-10 w-10 rounded bg-muted flex items-center justify-center text-[10px] font-medium text-muted-foreground">
            {f.mimeType.split("/")[1]?.toUpperCase()}
          </div>
        ),
    },
    { key: "filename", header: "Filename", className: "font-medium", render: (f) => f.originalName },
    { key: "type", header: "Type", render: (f) => <Badge variant="outline">{f.mimeType}</Badge> },
    { key: "size", header: "Size", render: (f) => `${(f.size / 1024).toFixed(1)} KB` },
    { key: "folder", header: "Folder", render: (f) => f.folder || "-" },
    { key: "uploaded", header: "Uploaded", render: (f) => new Date(f.createdAt).toLocaleDateString() },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (f) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => { setEditingItem(f); setEditAlt(f.alt || ""); }}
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
          <h1 className="text-2xl font-bold tracking-tight">Media Library</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage uploaded files and images.</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf,.doc,.docx"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
          >
            {isUploading ? (
              <Spinner className="size-4" />
            ) : (
              <Plus className="size-4" />
            )}
            Upload
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full rounded-md" />)}</div>
      ) : !data?.items?.length ? (
        <Empty><EmptyHeader><EmptyMedia variant="icon"><Image className="h-6 w-6" /></EmptyMedia><EmptyTitle>No media files</EmptyTitle><EmptyDescription>Upload files to see them here.</EmptyDescription></EmptyHeader></Empty>
      ) : (
        <DataTable data={data.items} columns={columns} mobileTitle={(f) => f.originalName} mobileSubtitle={(f) => `${(f.size / 1024).toFixed(1)} KB`} keyExtractor={(f) => f.id} />
      )}

      <Sheet open={editingItem !== null} onOpenChange={(open) => { if (!open) setEditingItem(null); }}>
        <SheetContent className="w-full sm:max-w-[400px] p-0 flex flex-col">
          <SheetHeader className="p-4 border-b">
            <SheetTitle>Edit Alt Text</SheetTitle>
            <SheetDescription>Update the alt text for this media file.</SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1 overflow-y-auto">
            <div className="p-4 space-y-4">
              {editingItem && (
                <div className="space-y-2">
                  {editingItem.mimeType.startsWith("image/") ? (
                    <img src={editingItem.url} alt={editingItem.alt || ""} loading="lazy" className="w-full h-40 object-cover rounded-md" />
                  ) : (
                    <div className="w-full h-40 bg-muted rounded-md flex items-center justify-center">
                      <span className="text-sm text-muted-foreground">{editingItem.originalName}</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="alt-text">Alt Text</Label>
                    <Input
                      id="alt-text"
                      value={editAlt}
                      onChange={(e) => setEditAlt(e.target.value)}
                      placeholder="Describe this image"
                    />
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <SheetFooter className="p-4 border-t flex-row gap-2">
            <Button variant="outline" onClick={() => setEditingItem(null)} disabled={updateAltMutation.isPending}>
              Cancel
            </Button>
            <Button onClick={handleSaveAlt} disabled={updateAltMutation.isPending}>
              {updateAltMutation.isPending && <Spinner className="mr-2" />}
              Save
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
        title="Delete Media"
        description="This will permanently remove this file. This action cannot be undone."
      />
    </div>
  );
}
