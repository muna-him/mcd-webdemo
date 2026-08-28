import type { ReactNode } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import { Sparkles } from "lucide-react";

interface AdminFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  onSave: () => Promise<void>;
  isSaving?: boolean;
}

export function AdminFormDrawer({
  open,
  onOpenChange,
  title,
  description,
  children,
  onSave,
  isSaving = false,
}: AdminFormDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-[500px] p-0 flex flex-col bg-white border-l border-border shadow-2xl">
        <SheetHeader className="p-5 border-b bg-gradient-to-r from-neutral-50 to-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-gold" />
            </div>
            <div>
              <SheetTitle className="text-lg font-bold text-neutral-900">{title}</SheetTitle>
              {description && <SheetDescription className="text-xs text-neutral-500">{description}</SheetDescription>}
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="flex-1 overflow-y-auto">
          <div className="p-6">{children}</div>
        </ScrollArea>

        <SheetFooter className="p-4 border-t bg-neutral-50/70 flex-row gap-3 justify-end">
          <Button
            variant="outline"
            className="rounded-xl text-xs font-semibold px-4"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            onClick={onSave}
            disabled={isSaving}
            className="rounded-xl text-xs font-bold px-6 shadow-sm"
          >
            {isSaving && <Spinner className="mr-2 size-3.5" />}
            Save Changes
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
