import * as React from "react"
import * as SelectPrimitive from "@radix-ui/react-select"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}

function SelectGroup({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("truncate min-w-0 flex-1 text-left block", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  variant = "light",
  error = false,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
  variant?: "light" | "dark"
  error?: boolean
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-variant={variant}
      aria-invalid={error || undefined}
      className={cn(
        "group flex w-full min-w-0 overflow-hidden items-center justify-between gap-2 rounded-[10px] border px-[14px] text-[16px] sm:text-[15px] font-medium whitespace-nowrap transition-colors duration-150 outline-none cursor-pointer",
        "min-h-[48px] sm:min-h-[44px] h-12 sm:h-11",
        "focus-visible:outline-2 focus-visible:outline-[#C5A355] focus-visible:outline-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "*:data-[slot=select-value]:truncate *:data-[slot=select-value]:min-w-0 *:data-[slot=select-value]:flex-1 *:data-[slot=select-value]:text-left",
        variant === "dark"
          ? "border-white/15 bg-[#0F1722] text-white hover:border-white/30 data-[placeholder]:text-white/60"
          : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400 data-[placeholder]:text-neutral-500",
        error && "border-rose-500 focus-visible:outline-rose-500",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon
          className={cn(
            "size-4 shrink-0 transition-transform duration-150 group-data-[state=open]:rotate-180",
            variant === "dark" ? "text-white/70" : "text-neutral-500"
          )}
          aria-hidden="true"
        />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  align = "start",
  variant = "light",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content> & {
  variant?: "light" | "dark"
}) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-variant={variant}
        collisionPadding={8}
        sideOffset={6}
        position={position}
        align={align}
        className={cn(
          "relative z-[80] max-h-[min(320px,60svh)] max-w-[calc(100vw-16px)] min-w-[var(--radix-select-trigger-width)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-xl border p-1.5 shadow-[0_12px_32px_rgb(0_0_0_/_0.25)]",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-1 duration-150 ease-out",
          variant === "dark"
            ? "bg-[#0F1722] text-white border-white/15"
            : "bg-white text-neutral-900 border-neutral-200",
          className
        )}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport className="w-full">
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("text-neutral-500 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em]", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full min-h-[44px] sm:min-h-[40px] cursor-pointer items-center rounded-lg py-2 pr-9 pl-3 text-[14px] sm:text-[15px] outline-hidden select-none transition-colors duration-100",
        "focus:bg-[#C5A355]/12 data-[highlighted]:bg-[#C5A355]/12 data-[state=checked]:font-semibold",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...props}
    >
      <span
        data-slot="select-item-indicator"
        className="absolute right-2.5 flex size-4 items-center justify-center text-[#C5A355]"
      >
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="size-4" strokeWidth={2.5} aria-hidden="true" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("bg-border pointer-events-none -mx-1 my-1 h-px", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronUpIcon className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronDownIcon className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
