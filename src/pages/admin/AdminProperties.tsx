import { useState } from "react";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia } from "@/components/ui/empty";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable, type DataTableColumn } from "@/components/DataTable";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { DeleteConfirm } from "@/components/admin/DeleteConfirm";
import { Building2, Plus, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { Property } from "@db/schema";

export default function AdminProperties() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Property | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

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

  const columns: DataTableColumn<Property>[] = [
    {
      key: "title",
      header: "Title",
      className: "font-medium",
      render: (p) => p.title,
    },
    {
      key: "type",
      header: "Type",
      render: (p) => <Badge variant="outline">{p.propertyType.replace("_", " ")}</Badge>,
    },
    {
      key: "status",
      header: "Status",
      render: (p) => (
        <Badge
          variant={
            p.listingStatus === "for_sale"
              ? "default"
              : p.listingStatus === "sold"
              ? "destructive"
              : "secondary"
          }
        >
          {p.listingStatus.replace("_", " ")}
        </Badge>
      ),
    },
    {
      key: "price",
      header: "Price",
      render: (p) => `₦${Number(p.price).toLocaleString()}`,
    },
    {
      key: "location",
      header: "Location",
      mobileLabel: "Area",
      render: (p) => `${p.city}, ${p.state}`,
    },
    {
      key: "listed",
      header: "Listed",
      render: (p) => new Date(p.dateListed).toLocaleDateString(),
    },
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
          <h1 className="text-2xl font-bold tracking-tight">Properties</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your property listings.
          </p>
        </div>
        <Button onClick={() => { setEditingItem(null); setShowForm(true); }}>
          <Plus className="size-4" />
          Add New
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-full rounded-md" />
          ))}
        </div>
      ) : !data?.items?.length ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Building2 className="h-6 w-6" />
            </EmptyMedia>
            <EmptyTitle>No properties yet</EmptyTitle>
            <EmptyDescription>
              Properties will appear here once you add listings.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <DataTable
          data={data.items}
          columns={columns}
          mobileTitle={(p) => p.title}
          mobileSubtitle={(p) => `${p.city}, ${p.state}`}
          keyExtractor={(p) => p.id}
        />
      )}

      {showForm && (
        <PropertyForm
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
        title="Delete Property"
        description="This will permanently remove this property listing. This action cannot be undone."
      />
    </div>
  );
}
