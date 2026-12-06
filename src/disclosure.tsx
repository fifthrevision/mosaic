import { Collapsible } from "@base-ui/react/collapsible";
import { ChevronRight } from "lucide-react";
import { type ReactNode } from "react";
import { cn } from "./cn";

export function Disclosure({
  open,
  defaultOpen,
  onOpenChange,
  className,
  children,
}: {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Collapsible.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      className={cn(
        "border-b border-separator-secondary last:border-b-0",
        className,
      )}
    >
      {children}
    </Collapsible.Root>
  );
}

export function DisclosureTrigger({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <Collapsible.Trigger
      className={cn(
        // The ring sits inside the row: a card around the disclosure clips
        // anything outside it.
        "group/disclosure flex min-h-10 w-full items-center gap-2 pr-4 pl-3 text-left text-body-md text-label hover:bg-state-hover focus-visible:control-focus-ring focus-visible:-outline-offset-1",
        className,
      )}
    >
      <ChevronRight
        aria-hidden
        className="size-3.5 shrink-0 text-shape-secondary transition-transform group-data-panel-open/disclosure:rotate-90"
      />
      <span className="flex min-w-0 flex-1 items-center gap-4">{children}</span>
    </Collapsible.Trigger>
  );
}

// The left padding lines the panel up with the trigger's content, past the
// chevron: 12px row padding, 14px chevron, 8px gap.
export function DisclosurePanel({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    // The padding is on the inner element: on the panel itself it would stop
    // the height reaching zero, and the panel would jump at each end.
    <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-150 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
      <div className={cn("pt-2 pr-4 pb-3 pl-8.5", className)}>{children}</div>
    </Collapsible.Panel>
  );
}
