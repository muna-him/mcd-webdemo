import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { trpc } from "@/providers/trpc";
import type { Property } from "@db/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { MediaUploader, MediaGalleryUploader } from "./MediaUploader";
import { AdminFormDrawer } from "./AdminFormDrawer";

const PROPERTY_TYPES = [
  { value: "apartment", label: "Apartment" },
  { value: "duplex", label: "Duplex" },
  { value: "villa", label: "Villa" },
  { value: "land", label: "Land" },
  { value: "office_space", label: "Office Space" },
  { value: "warehouse", label: "Warehouse" },
  { value: "commercial_property", label: "Commercial Property" },
] as const;

const LISTING_STATUSES = [
  { value: "for_sale", label: "For Sale" },
  { value: "for_rent", label: "For Rent" },
  { value: "sold", label: "Sold" },
  { value: "rented", label: "Rented" },
  { value: "coming_soon", label: "Coming Soon" },
] as const;

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  propertyType: z.enum([
    "apartment",
    "duplex",
    "villa",
    "land",
    "office_space",
    "warehouse",
    "commercial_property",
  ]),
  listingStatus: z.enum([
    "for_sale",
    "for_rent",
    "sold",
    "rented",
    "coming_soon",
  ]),
  fullAddress: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  price: z.coerce.number().min(0, "Price must be positive"),
  bedrooms: z.coerce.number().optional(),
  bathrooms: z.coerce.number().optional(),
  toilets: z.coerce.number().optional(),
  propertySize: z.coerce.number().optional(),
  landSize: z.coerce.number().optional(),
  videoUrl: z.string().optional(),
  description: z.string().min(1, "Description is required"),
  mainImage: z.string().min(1, "Main image is required"),
  imageGallery: z.array(z.string()).optional(),
  features: z.string().optional(),
  contactPhone: z.string().optional(),
  contactEmail: z.string().optional(),
  filterTags: z.string().optional(),
  featured: z.coerce.number().optional(),
});

type FormInput = z.input<typeof formSchema>;
type FormValues = z.output<typeof formSchema>;

interface PropertyFormProps {
  data?: Property;
  onSuccess?: () => void;
}

export function PropertyForm({ data, onSuccess }: PropertyFormProps) {
  const utils = trpc.useUtils();

  const form = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      propertyType: "apartment",
      listingStatus: "for_sale",
      fullAddress: "",
      city: "",
      state: "",
      price: 0,
      bedrooms: undefined,
      bathrooms: undefined,
      toilets: undefined,
      propertySize: undefined,
      landSize: undefined,
      videoUrl: "",
      description: "",
      mainImage: "",
      imageGallery: [],
      features: "",
      contactPhone: "",
      contactEmail: "",
      filterTags: "",
      featured: 0,
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({
        title: data.title,
        propertyType: data.propertyType,
        listingStatus: data.listingStatus,
        fullAddress: data.fullAddress,
        city: data.city,
        state: data.state,
        price: Number(data.price),
        bedrooms: data.bedrooms ?? undefined,
        bathrooms: data.bathrooms ?? undefined,
        toilets: data.toilets ?? undefined,
        propertySize: data.propertySize ?? undefined,
        landSize: data.landSize ?? undefined,
        videoUrl: data.videoUrl ?? "",
        description: data.description,
        mainImage: data.mainImage,
        imageGallery: data.imageGallery ?? [],
        features: data.features?.join(", ") ?? "",
        contactPhone: data.contactPhone ?? "",
        contactEmail: data.contactEmail ?? "",
        filterTags: data.filterTags?.join(", ") ?? "",
        featured: data.featured ?? 0,
      });
    }
  }, [data, form]);

  const createMutation = trpc.property.create.useMutation({
    onSuccess: () => {
      toast.success("Property created successfully");
      utils.property.invalidate();
      form.reset();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to create property");
    },
  });

  const updateMutation = trpc.property.update.useMutation({
    onSuccess: () => {
      toast.success("Property updated successfully");
      utils.property.invalidate();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update property");
    },
  });

  const isSaving = createMutation.isPending || updateMutation.isPending;

  const handleSubmit = async (values: FormValues) => {
    const payload = {
      title: values.title,
      propertyType: values.propertyType,
      listingStatus: values.listingStatus,
      fullAddress: values.fullAddress,
      city: values.city,
      state: values.state,
      price: values.price,
      bedrooms: values.bedrooms,
      bathrooms: values.bathrooms,
      toilets: values.toilets,
      propertySize: values.propertySize,
      landSize: values.landSize,
      videoUrl: values.videoUrl || undefined,
      description: values.description,
      mainImage: values.mainImage,
      imageGallery: values.imageGallery,
      features: values.features
        ? values.features
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      contactPhone: values.contactPhone || undefined,
      contactEmail: values.contactEmail || undefined,
      filterTags: values.filterTags
        ? values.filterTags
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      featured: values.featured,
    };

    if (data?.id) {
      await updateMutation.mutateAsync({ id: data.id, ...payload });
    } else {
      await createMutation.mutateAsync(payload);
    }
  };

  return (
    <AdminFormDrawer
      open={true}
      onOpenChange={(open) => {
        if (!open) {
          onSuccess?.();
        }
      }}
      title={data ? "Edit Property" : "New Property"}
      description={
        data ? "Update property details" : "Add a new property listing"
      }
      onSave={form.handleSubmit(handleSubmit)}
      isSaving={isSaving}
    >
      <Form {...form}>
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input placeholder="Property title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="propertyType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Property Type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {PROPERTY_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="listingStatus"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Listing Status</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {LISTING_STATUSES.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="fullAddress"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Address</FormLabel>
                <FormControl>
                  <Textarea placeholder="Full property address" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input placeholder="City" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State</FormLabel>
                  <FormControl>
                    <Input placeholder="State" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="0" {...field} value={Number(field.value ?? 0)} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-3 gap-4">
            <FormField
              control={form.control}
              name="bedrooms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bedrooms</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="0"
                      {...field}
                      value={String(field.value ?? "")}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bathrooms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bathrooms</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="0"
                      {...field}
                      value={String(field.value ?? "")}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="toilets"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Toilets</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="0"
                      {...field}
                      value={String(field.value ?? "")}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="propertySize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Property Size (sqm)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="e.g. 320"
                      {...field}
                      value={String(field.value ?? "")}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="landSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Land Size (sqm)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="e.g. 500"
                      {...field}
                      value={String(field.value ?? "")}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="videoUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Video Tour URL (Optional)</FormLabel>
                <FormControl>
                  <Input
                    type="url"
                    placeholder="https://youtube.com/watch?v=... or Vimeo link"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Property description"
                    className="min-h-[120px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="mainImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Main Image</FormLabel>
                <FormControl>
                  <MediaUploader
                    value={field.value}
                    onChange={field.onChange}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="imageGallery"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Property Photo Gallery (Current State &amp; Interior Views)</FormLabel>
                <FormControl>
                  <MediaGalleryUploader
                    value={field.value ?? []}
                    onChange={field.onChange}
                  />
                </FormControl>
                <p className="text-xs text-muted-foreground">
                  Upload multiple photos (up to 4.5MB each). All photos display in the listing&apos;s gallery strip and fullscreen viewer.
                </p>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="features"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Features</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Swimming Pool, Gym, Security (comma-separated)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="filterTags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Filter Tags</FormLabel>
                <FormControl>
                  <Input
                    placeholder="luxury, waterfront (comma-separated)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="contactPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contact Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="+234..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="contactEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contact Email</FormLabel>
                  <FormControl>
                    <Input placeholder="email@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="featured"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                <div className="space-y-0.5">
                  <FormLabel>Featured</FormLabel>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value === 1}
                    onCheckedChange={(checked) =>
                      field.onChange(checked ? 1 : 0)
                    }
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
      </Form>
    </AdminFormDrawer>
  );
}
