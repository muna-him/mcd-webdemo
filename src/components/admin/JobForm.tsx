import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { trpc } from "@/providers/trpc";
import type { Job } from "@db/schema";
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

const JOB_TYPES = [
  { value: "full_time", label: "Full Time" },
  { value: "part_time", label: "Part Time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
] as const;

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  department: z.string().optional(),
  location: z.string().optional(),
  type: z.enum(["full_time", "part_time", "contract", "internship"]),
  description: z.string().min(1, "Description is required"),
  salaryRange: z.string().optional(),
  requirements: z.string().optional(),
  responsibilities: z.string().optional(),
  isActive: z.coerce.number().optional(),
});

type FormInput = z.input<typeof formSchema>;
type FormValues = z.output<typeof formSchema>;

interface JobFormProps {
  data?: Job;
  onSuccess?: () => void;
}

export function JobForm({ data, onSuccess }: JobFormProps) {
  const utils = trpc.useUtils();

  const form = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      department: "",
      location: "",
      type: "full_time",
      description: "",
      salaryRange: "",
      requirements: "",
      responsibilities: "",
      isActive: 1,
    },
  });

  useEffect(() => {
    if (data) {
      form.reset({
        title: data.title,
        department: data.department ?? "",
        location: data.location ?? "",
        type: data.type,
        description: data.description,
        salaryRange: data.salaryRange ?? "",
        requirements: data.requirements?.join(", ") ?? "",
        responsibilities: data.responsibilities?.join(", ") ?? "",
        isActive: data.isActive ?? 1,
      });
    }
  }, [data, form]);

  const createMutation = trpc.job.create.useMutation({
    onSuccess: () => {
      toast.success("Job listing created successfully");
      utils.job.list.invalidate();
      form.reset();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to create job listing");
    },
  });

  const updateMutation = trpc.job.update.useMutation({
    onSuccess: () => {
      toast.success("Job listing updated successfully");
      utils.job.list.invalidate();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update job listing");
    },
  });

  const isSaving = createMutation.isPending || updateMutation.isPending;

  const handleSubmit = async (values: FormValues) => {
    const payload = {
      title: values.title,
      department: values.department || undefined,
      location: values.location || undefined,
      type: values.type,
      description: values.description,
      salaryRange: values.salaryRange || undefined,
      requirements: values.requirements
        ? values.requirements
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      responsibilities: values.responsibilities
        ? values.responsibilities
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
      isActive: values.isActive,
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
      title={data ? "Edit Job Listing" : "New Job Listing"}
      description={
        data
          ? "Update job listing details"
          : "Add a new job opening"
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
                  <Input placeholder="Job title" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="department"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Department</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Sales" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Lagos, Nigeria" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Employment Type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {JOB_TYPES.map((type) => (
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
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Job description"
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
            name="salaryRange"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Salary Range</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. ₦500,000 - ₦800,000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="requirements"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Requirements</FormLabel>
                <FormControl>
                  <Input
                    placeholder="3+ years experience, BSc degree (comma-separated)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="responsibilities"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Responsibilities</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Manage team, Report to manager (comma-separated)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="isActive"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3">
                <div className="space-y-0.5">
                  <FormLabel>Active</FormLabel>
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
