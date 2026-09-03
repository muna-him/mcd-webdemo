import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Building2, Plus, Pencil, Trash2, Search, MapPin, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import type { Property } from "@db/schema";

export default function AdminProperties() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Property | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data, isLoading } = trpc.property.list.useQuery({});
  const utils = trpc.useUtils();

  const deleteMutation = trpc.property.delete.useMutation({
    onSuccess: () => {
      toast.success("Property deleted");
      utils.property.list.invalidate();
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error(err.message || "Failed to delete property");
    },
  });

  const allItems = data?.items || [];
  const filteredItems = allItems.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.state.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || p.listingStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalValue = allItems.reduce((acc, curr) => acc + Number(curr.price || 0), 0);
  const forSaleCount = allItems.filter((p) => p.listingStatus === "for_sale").length;
  const soldCount = allItems.filter((p) => p.listingStatus === "sold").length;

  const columns: DataTableColumn<Property>[] = [
    {
      key: "title",
      header: "Property Details",
      className: "font-semibold",
      render: (p) => (
        <div className="flex items-center gap-3">
          {p.mainImage ? (
            <img
              src={p.mainImage}
              alt={p.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = "/images/hero-bg.jpg";
              }}
              className="w-12 h-12 rounded-xl object-cover object-center border border-border shrink-0 shadow-xs"
            />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-400 shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-neutral-900 truncate">{p.title}</span>
              {Boolean(p.featured) && (
                <span className="badge-gold text-[10px] px-1.5 py-0">Featured</span>
              )}
            </div>
            <p className="text-[11px] text-neutral-400 flex items-center gap-1 mt-0.5 truncate">
              <MapPin className="w-3 h-3 text-gold shrink-0" /> {p.city}, {p.state}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "type",
      header: "Category",
      render: (p) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-neutral-100 text-neutral-700 capitalize">
          {p.propertyType.replace("_", " ")}
        </span>
      ),
    },
    {
      key: "status",
      header: "Listing Status",
      render: (p) => {
        if (p.listingStatus === "for_sale" || p.listingStatus === "for_rent") {
          return <span className="badge-emerald capitalize">{p.listingStatus.replace("_", " ")}</span>;
        }
        if (p.listingStatus === "sold") {
          return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 border border-rose-200 text-rose-700 capitalize">Sold Out</span>;
        }
        return <span className="badge-blue capitalize">{p.listingStatus.replace("_", " ")}</span>;
      },
    },
    {
      key: "price",
      header: "Price",
      className: "font-bold text-neutral-900",
      render: (p) => `₦${Number(p.price).toLocaleString()}`,
    },
    {
      key: "listed",
      header: "Date Added",
      render: (p) => (
        <span className="text-xs text-neutral-500 font-medium">
          {new Date(p.dateListed).toLocaleDateString()}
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
            href={`/projects/${p.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Preview property"
            className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
          >
            <ExternalLink className="size-4" />
          </a>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-gold/10 hover:text-gold"
            onClick={() => { setEditingItem(p); setShowForm(true); }}
            title="Edit property"
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-lg hover:bg-rose-50 hover:text-rose-600"
            onClick={() => setDeleteId(p.id)}
            title="Delete property"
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
            <span className="badge-gold">Portfolio Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 mt-1">
            Properties & Real Estate
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Manage your developments, residential villas, commercial plots, and available estates.
          </p>
        </div>
        <Button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="rounded-xl font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm"
        >
          <Plus className="size-4 mr-1.5" />
          Add New Property
        </Button>
      </div>

      {/* Metrics Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Total Listings</p>
          <p className="text-2xl font-extrabold text-neutral-900 mt-0.5">{allItems.length}</p>
        </div>
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Available For Sale</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-0.5">{forSaleCount}</p>
        </div>
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Successfully Sold</p>
          <p className="text-2xl font-extrabold text-rose-600 mt-0.5">{soldCount}</p>
        </div>
        <div className="cms-card p-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">Portfolio Value</p>
          <p className="text-2xl font-extrabold text-neutral-900 mt-0.5">₦{(totalValue / 1_000_000).toFixed(1)}M</p>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="cms-card p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input
            placeholder="Search by title, city, or state..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-xl text-xs bg-neutral-50/50 border-border/80"
          />
        </div>
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {["all", "for_sale", "sold", "coming_soon"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                statusFilter === st
                  ? "bg-obsidian text-white shadow-xs"
                  : "text-neutral-500 hover:bg-neutral-100"
              }`}
            >
              {st.replace("_", " ")}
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
            <EmptyMedia variant="icon" className="bg-gold/10 text-gold">
              <Building2 className="h-8 w-8" />
            </EmptyMedia>
            <EmptyTitle className="text-lg font-bold text-neutral-900 mt-2">No properties matched</EmptyTitle>
            <EmptyDescription className="text-xs text-neutral-500">
              {searchQuery ? "Try refining your search filter." : "Get started by adding your first luxury property listing."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={filteredItems}
          columns={columns}
          mobileTitle={(p) => p.title}
          mobileSubtitle={(p) => `₦${Number(p.price).toLocaleString()} · ${p.city}, ${p.state}`}
          keyExtractor={(p) => p.id}
        />
      )}

      {showForm && (
        <PropertyForm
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
        title="Delete Property"
        description="This will permanently remove this property listing from the public website and CMS database."
      />
    </div>
  );
}
