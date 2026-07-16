import { toast } from "sonner";
import { trpc } from "@/providers/trpc";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "closed", label: "Closed" },
] as const;

interface EnquiryStatusUpdaterProps {
  id: number;
  currentStatus: string;
  onSuccess?: () => void;
}

export function EnquiryStatusUpdater({
  id,
  currentStatus,
  onSuccess,
}: EnquiryStatusUpdaterProps) {
  const utils = trpc.useUtils();

  const updateStatus = trpc.enquiry.updateStatus.useMutation({
    onSuccess: () => {
      toast.success("Status updated");
      utils.enquiry.list.invalidate();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update status");
    },
  });

  return (
    <Select
      value={currentStatus}
      onValueChange={(status) =>
        updateStatus.mutate({
          id,
          status: status as "new" | "contacted" | "qualified" | "closed",
        })
      }
      disabled={updateStatus.isPending}
    >
      <SelectTrigger className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {STATUS_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
