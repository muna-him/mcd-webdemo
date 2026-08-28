import { toast } from "sonner";
import { trpc } from "@/providers/trpc";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  string,
  { label: string; bg: string; dot: string }
> = {
  new: { label: "New Lead", bg: "badge-gold", dot: "bg-gold" },
  contacted: { label: "Contacted", bg: "badge-blue", dot: "bg-blue-500" },
  qualified: { label: "Qualified", bg: "badge-emerald", dot: "bg-emerald-500" },
  closed: {
    label: "Closed",
    bg: "bg-neutral-100 text-neutral-600 border border-neutral-200",
    dot: "bg-neutral-400",
  },
};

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
      toast.success("Lead status updated");
      utils.enquiry.list.invalidate();
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update status");
    },
  });

  const config = STATUS_CONFIG[currentStatus] || STATUS_CONFIG.new;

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
      <SelectTrigger className="h-8 w-36 text-xs font-semibold rounded-xl border-border/80 bg-white shadow-2xs">
        <div className="flex items-center gap-1.5 truncate">
          <span className={cn("w-2 h-2 rounded-full shrink-0", config.dot)} />
          <span className="truncate">{config.label}</span>
        </div>
      </SelectTrigger>
      <SelectContent className="rounded-xl border-border/80">
        {Object.entries(STATUS_CONFIG).map(([key, opt]) => (
          <SelectItem key={key} value={key} className="text-xs font-medium cursor-pointer">
            <div className="flex items-center gap-2">
              <span className={cn("w-2 h-2 rounded-full", opt.dot)} />
              <span>{opt.label}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
