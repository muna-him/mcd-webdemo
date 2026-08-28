import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { FAQForm } from "@/components/admin/FAQForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { HelpCircle, Plus, Pencil, Trash2, HelpCircle as QuestionIcon } from "lucide-react";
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
      toast.success("FAQ item deleted");
      utils.faq.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete FAQ");
    },
  });

  const columns: DataTableColumn<FAQ>[] = [
    {
      key: "question",
      header: "Question & Topic",
      className: "font-semibold max-w-[280px]",
      render: (f) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <QuestionIcon className="w-4 h-4" />
          </div>
          <span className="font-bold text-neutral-900 truncate">{f.question}</span>
        </div>
      ),
    },
    {
      key: "answer",
      header: "Detailed Answer",
      className: "max-w-[320px] truncate text-neutral-500 text-xs",
      render: (f) => f.answer,
    },
    {
      key: "category",
      header: "Category",
      render: (f) => (
        <span className="badge-blue capitalize">{f.category || "General"}</span>
      ),
    },
    {
      key: "order",
      header: "Display Order",
      render: (f) => (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100 text-xs font-bold text-neutral-700">
          {f.order}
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
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(f); setShowForm(true); }}
            title="Edit FAQ"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(f.id)}
            title="Delete FAQ"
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
            <span className="badge-gold">Support & FAQs</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Answer common buyer questions on land titles, C of O verification, payment plans, and construction.
          </p>
        </div>
        <Button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
        >
          <Plus className="size-4 mr-1.5" />
          Add New Question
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
            <EmptyMedia variant="icon" className="bg-rose-500/10 text-rose-600">
              <HelpCircle className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No FAQs created yet</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              Add clear FAQs to assist clients and streamline enquiries.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data}
          columns={columns}
          mobileTitle={(f) => f.question}
          mobileSubtitle={(f) => f.category || "General"}
          keyExtractor={(f) => f.id}
        />
      )}

      {showForm && (
        <FAQForm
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
        title="Delete FAQ"
        description="This will permanently delete this question and answer from the FAQ page."
      />
    </div>
  );
}
