import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { EnquiryStatusUpdater } from "@/components/admin/EnquiryStatusUpdater";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Handshake, Trash2, Search, Phone, Mail, MessageCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import type { Enquiry } from "@db/schema";

export default function AdminLeads() {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data, isLoading } = trpc.enquiry.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.enquiry.delete.useMutation({
    onSuccess: () => {
      toast.success("Lead record removed");
      utils.enquiry.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete lead");
    },
  });

  const allItems = data?.items || [];
  const filteredItems = allItems.filter((l) => {
    const matchesSearch =
      l.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.preferredLocation && l.preferredLocation.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === "all" || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const newCount = allItems.filter((l) => l.status === "new").length;
  const qualifiedCount = allItems.filter((l) => l.status === "qualified").length;
  const contactedCount = allItems.filter((l) => l.status === "contacted").length;

  const columns: DataTableColumn<Enquiry>[] = [
    {
      key: "name",
      header: "Lead Contact",
      className: "font-semibold",
      render: (l) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-neutral-900">{l.fullName}</span>
            {l.status === "new" && (
              <span className="badge-gold text-[10px] px-1.5 py-0">New</span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-neutral-500">
            <a
              href={`mailto:${l.email}`}
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <Mail className="size-3 text-neutral-400" />
              <span>{l.email}</span>
            </a>
            <a
              href={`tel:${l.phone}`}
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <Phone className="size-3 text-neutral-400" />
              <span>{l.phone}</span>
            </a>
          </div>
        </div>
      ),
    },
    {
      key: "budget",
      header: "Budget Range",
      render: (l) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-neutral-100 text-neutral-800">
          {l.budgetRange || "Flexible"}
        </span>
      ),
    },
    {
      key: "location",
      header: "Target Area",
      mobileLabel: "Location",
      render: (l) => (
        <span className="text-xs font-medium text-neutral-600">
          {l.preferredLocation || "Any Location"}
        </span>
      ),
    },
    {
      key: "status",
      header: "Lead Pipeline",
      render: (l) => (
        <EnquiryStatusUpdater id={l.id} currentStatus={l.status} />
      ),
    },
    {
      key: "date",
      header: "Received",
      render: (l) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(l.createdAt).toLocaleDateString()}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      className: "text-right",
      render: (l) => {
        const cleanPhone = l.phone.replace(/[^0-9]/g, "");
        const waUrl = `https://wa.me/${cleanPhone.startsWith("0") ? "234" + cleanPhone.slice(1) : cleanPhone}`;

        return (
          <div className="flex items-center justify-end gap-1.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="size-4" />
            </a>
            <Button
              variant="ghost"
              size="icon-sm"
              className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
              onClick={() => setDeleteId(l.id)}
              title="Delete lead"
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <div className="flex items-center gap-2">
            <span className="badge-gold">CRM & Pipeline</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Customer Inquiries & Leads
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Track inquiries received from website visitors, diaspora investors, and potential clients.
          </p>
        </div>
      </div>

      {/* Leads Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Total Inquiries</p>
          <p className="text-2xl font-extrabold text-neutral-900 mt-0.5">{allItems.length}</p>
        </div>
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">New Leads</p>
          <p className="text-2xl font-extrabold text-gold mt-0.5">{newCount}</p>
        </div>
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Contacted</p>
          <p className="text-2xl font-extrabold text-blue-600 mt-0.5">{contactedCount}</p>
        </div>
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Qualified Buyers</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-0.5">{qualifiedCount}</p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="cms-card p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search leads by name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl text-xs bg-neutral-50/50 border-border/80"
          />
        </div>
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {["all", "new", "contacted", "qualified", "closed"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                statusFilter === st
                  ? "bg-obsidian text-white shadow-xs"
                  : "text-neutral-500 hover:bg-neutral-100"
              }`}
            >
              {st}
            </button>
          ))}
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
            <EmptyMedia variant="icon" className="bg-amber-500/10 text-amber-600">
              <Handshake className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No customer inquiries found</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              {searchQuery ? "Try searching with a different keyword." : "Incoming property inquiries will appear here."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={filteredItems}
          columns={columns}
          mobileTitle={(l) => l.fullName}
          mobileSubtitle={(l) => `${l.email} · ${l.phone}`}
          keyExtractor={(l) => l.id}
        />
      )}

      <DeleteConfirm
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        onConfirm={async () => {
          if (deleteId) await deleteMutation.mutateAsync({ id: deleteId });
        }}
        title="Delete Lead Record"
        description="This will permanently delete this client inquiry from your records."
      />
    </div>
  );
}
