import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { X, type LucideIcon } from "lucide-react";
import { cn } from "./cn";
import { IconButton } from "./icon-button";
import { ScrollingText } from "./scrolling-text";

export const Tabs = BaseTabs.Root;

export function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof BaseTabs.List> & { className?: string }) {
  return (
    <BaseTabs.List
      activateOnFocus
      {...props}
      // The padding/negative margin pair keeps overflow-x from clipping
      // control-shadow and focus rings on the triggers.
      className={cn(
        "-m-1 flex items-center gap-2 overflow-x-auto p-1 [scrollbar-width:none] *:shrink-0",
        className,
      )}
    />
  );
}

const tabShapeClassName =
  "group group/scrolling-text inline-flex h-8 w-fit max-w-60 items-center gap-1.75 rounded-md px-3 text-body-md font-medium select-none focus-visible:control-focus-ring";

export function tabClassName(active: boolean): string {
  return cn(
    tabShapeClassName,
    active
      ? "bg-state-destination text-label control-shadow"
      : "text-label-secondary hover:bg-state-hover",
  );
}

export function tabIconClassName(active: boolean): string {
  return cn("shrink-0", active ? "text-shape-theme" : "text-shape-secondary");
}

// leadingGapPx is the gap-1.75 after the icon; trailingGapPx defaults to the
// md trigger's right padding (px-3).
export function TabLabel({
  children,
  trailingGapPx = 12,
}: {
  children: React.ReactNode;
  trailingGapPx?: number;
}) {
  return (
    <ScrollingText leadingGapPx={7} trailingGapPx={trailingGapPx}>
      {children}
    </ScrollingText>
  );
}

const sizeConfig = {
  sm: {
    trigger: "h-7 px-2.5",
    closableTrigger: "pr-7",
    labelTrailingPx: 10,
    closableLabelTrailingPx: 2,
    closeButton: "top-0.5 right-0.5",
  },
  md: {
    trigger: "h-8 px-3",
    closableTrigger: "pr-8",
    labelTrailingPx: 12,
    closableLabelTrailingPx: 4,
    closeButton: "top-1 right-1",
  },
} as const;

export function TabsTrigger({
  icon: Icon,
  size = "md",
  children,
  className,
  onClose,
  ...props
}: {
  icon?: LucideIcon;
  children: React.ReactNode;
  size?: keyof typeof sizeConfig;
  onClose?: () => void;
} & Omit<
  React.ComponentProps<typeof BaseTabs.Tab>,
  "className" | "children"
> & {
    className?: string;
  }) {
  const {
    trigger: triggerSize,
    closableTrigger,
    closeButton,
    labelTrailingPx,
    closableLabelTrailingPx,
  } = sizeConfig[size];

  const trigger = (
    <BaseTabs.Tab
      {...props}
      className={cn(
        tabShapeClassName,
        triggerSize,
        "text-label-secondary hover:not-data-active:bg-state-hover",
        "data-active:bg-state-destination data-active:text-label data-active:control-shadow",
        onClose &&
          cn(
            closableTrigger,
            "group-hover/closable:not-data-active:bg-state-hover",
          ),
        className,
      )}
    >
      {Icon && (
        <Icon
          size={16}
          className="shrink-0 text-shape-secondary group-data-active:text-shape-theme"
        />
      )}
      <TabLabel
        trailingGapPx={onClose ? closableLabelTrailingPx : labelTrailingPx}
      >
        {children}
      </TabLabel>
    </BaseTabs.Tab>
  );

  if (!onClose) {
    return trigger;
  }

  // A button cannot nest inside the trigger's <button>, so the close button
  // is a sibling laid over the trigger's right padding.
  return (
    <div className="group/closable relative inline-flex">
      {trigger}
      <IconButton
        icon={X}
        size="sm"
        variant="subtle"
        aria-label={
          typeof children === "string" ? `Close ${children}` : "Close tab"
        }
        onClick={onClose}
        className={cn("absolute", closeButton)}
      />
    </div>
  );
}

export const TabsPanel = BaseTabs.Panel;
