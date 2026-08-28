import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { trpc } from "@/providers/trpc";
import type { Testimonial } from "@db/schema";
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
import { AdminFormDrawer } from "./AdminFormDrawer";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  role: z.string().optional(),
  company: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  rating: z.coerce.number().min(1).max(5),
  featured: z.coerce.number().optional(),
});

type FormInput = z.input<typeof formSchema>;
type FormValues = z.output<typeof formSchema>;

interface TestimonialFormProps {
  data?: Testimonial;
  onSuccess?: () => void;
}

export function TestimonialForm({ data, onSuccess }: TestimonialFormProps) {
  const utils = trpc.useUtils();

  const form = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      role: "",
      company: "",
      content: "",
      rating: 5,
      featured: 0,
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({
        name: data.name,
        role: data.role ?? "",
        company: data.company ?? "",
        content: data.content,
        rating: data.rating ?? 5,
        featured: data.featured ?? 0,
      });
    }
  }, [data, form]);

  const createMutation = trpc.testimonial.create.useMutation({
    onSuccess: () => {
      toast.success("Testimonial created successfully");
      utils.testimonial.list.invalidate();
      form.reset();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to create testimonial");
    },
  });

  const updateMutation = trpc.testimonial.update.useMutation({
    onSuccess: () => {
      toast.success("Testimonial updated successfully");
      utils.testimonial.list.invalidate();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update testimonial");
    },
  });

  const isSaving = createMutation.isPending || updateMutation.isPending;

  const handleSubmit = async (values: FormValues) => {
    const payload = {
      name: values.name,
      role: values.role || undefined,
      company: values.company || undefined,
      content: values.content,
      rating: values.rating,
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
        if (!open) onSuccess?.();
      }}
      title={data ? "Edit Testimonial" : "New Testimonial"}
      description={
        data ? "Update testimonial details" : "Add a new client testimonial"
      }
      onSave={form.handleSubmit(handleSubmit)}
      isSaving={isSaving}
    >
      <Form {...form}>
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="Client name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. CEO" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company</FormLabel>
                  <FormControl>
                    <Input placeholder="Company name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="What did the client say?"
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
            name="rating"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rating</FormLabel>
                <Select
                  onValueChange={(val) => field.onChange(Number(val))}
                  value={String(field.value)}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select rating" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {[5, 4, 3, 2, 1].map((r) => (
                      <SelectItem key={r} value={String(r)}>
                        {"★".repeat(r)}
                        {"☆".repeat(5 - r)}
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
