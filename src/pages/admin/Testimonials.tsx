import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { MessageSquareQuote, Plus, Pencil, Trash2, Star } from "lucide-react";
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
      toast.success("Client testimonial deleted");
      utils.testimonial.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete testimonial");
    },
  });

  const columns: DataTableColumn<Testimonial>[] = [
    {
      key: "name",
      header: "Client & Company",
      className: "font-semibold",
      render: (t) => (
        <div className="space-y-0.5">
          <p className="font-bold text-neutral-900 truncate">{t.name}</p>
          <p className="text-[11px] text-neutral-400 truncate">{t.company || "Home Buyer / Client"}</p>
        </div>
      ),
    },
    {
      key: "rating",
      header: "Review Score",
      render: (t) => (
        <div className="flex items-center gap-1 text-amber-500">
          {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          ))}
        </div>
      ),
    },
    {
      key: "content",
      header: "Feedback Quote",
      className: "max-w-[340px] truncate text-neutral-600 italic",
      render: (t) => `"${t.content}"`,
    },
    {
      key: "date",
      header: "Date Received",
      render: (t) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(t.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (t) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(t); setShowForm(true); }}
            title="Edit review"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(t.id)}
            title="Delete review"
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
            <span className="badge-gold">Reputation & Proof</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Client Testimonials
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Showcase verified client reviews, diaspora customer experiences, and project endorsements.
          </p>
        </div>
        <Button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
        >
          <Plus className="size-4 mr-1.5" />
          Add Testimonial
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      ) : !data?.length ? (
        <Empty className="cms-card py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="bg-purple-500/10 text-purple-600">
              <MessageSquareQuote className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No testimonials published yet</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Add client feedback to highlight your track record across Nigeria and abroad.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data}
          columns={columns}
          mobileTitle={(t) => t.name}
          mobileSubtitle={(t) => t.company || undefined}
          keyExtractor={(t) => t.id}
        />
      )}

      {showForm && (
        <TestimonialForm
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
        title="Delete Testimonial"
        description="This will permanently delete this client review from the website."
      />
    </div>
  );
}
