import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import { cn } from "./cn";
import type { UIIcon } from "./ui-icon";

export function Menu({
  trigger,
  align = "end",
  disabled = false,
  children,
}: {
  trigger: React.ReactElement;
  align?: "start" | "center" | "end";
  /** Disables the trigger through the menu; pass this rather than only disabling the trigger element. */
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} disabled={disabled} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner align={align} sideOffset={4} className="z-50">
          <BaseMenu.Popup className="min-w-50 rounded-md border border-separator-secondary menu-surface p-1 overlay-shadow outline-none origin-(--transform-origin) data-open:animate-[menu-in_150ms_ease-out] data-closed:animate-[menu-out_100ms_ease-in]">
            {children}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

export function MenuItem({
  icon: Icon,
  children,
  onSelect,
  disabled,
  variant = "default",
}: {
  icon?: UIIcon;
  children: React.ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  variant?: "default" | "destructive";
}) {
  const isDestructive = variant === "destructive";
  return (
    <BaseMenu.Item
      disabled={disabled}
      className={
        isDestructive
          ? "flex h-8 items-center gap-3 rounded-sm px-2 py-2.5 text-body-md text-label-destructive outline-none select-none cursor-default data-highlighted:bg-state-hover data-disabled:opacity-50 data-disabled:pointer-events-none"
          : "flex h-8 items-center gap-3 rounded-sm px-2 py-2.5 text-body-md text-label outline-none select-none cursor-default data-highlighted:bg-state-hover data-disabled:opacity-50 data-disabled:pointer-events-none"
      }
      onClick={onSelect}
    >
      {Icon && (
        <Icon
          size={16}
          className={
            isDestructive ? "text-shape-destructive" : "text-shape-secondary"
          }
        />
      )}
      {children}
    </BaseMenu.Item>
  );
}

export function MenuSeparator() {
  return <BaseMenu.Separator className="my-1 h-px bg-separator-secondary" />;
}

export function MenuLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-2 pt-1.5 pb-1 text-body-xs font-medium text-label-secondary select-none">
      {children}
    </div>
  );
}

export function SubMenu({
  icon: Icon,
  label,
  children,
}: {
  icon?: UIIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <BaseMenu.SubmenuRoot closeParentOnEsc>
      <BaseMenu.SubmenuTrigger className="flex h-8 items-center gap-3 rounded-sm px-2 py-2.5 text-body-md text-label outline-none select-none cursor-default data-highlighted:bg-state-hover data-popup-open:bg-state-hover">
        {Icon && <Icon size={16} className="text-shape-secondary" />}
        <span className="flex-1">{label}</span>
        <ChevronRight size={16} className="text-shape-secondary" />
      </BaseMenu.SubmenuTrigger>
      <BaseMenu.Portal>
        <BaseMenu.Positioner sideOffset={4} alignOffset={-4} className="z-50">
          <BaseMenu.Popup className="min-w-46 max-w-72 rounded-md border border-separator-secondary menu-surface p-1 overlay-shadow outline-none data-open:animate-[menu-in_150ms_ease-out] data-closed:animate-[menu-out_100ms_ease-in]">
            {children}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.SubmenuRoot>
  );
}

export function MenuRadioItem({
  active,
  children,
  onSelect,
}: {
  active: boolean;
  children: React.ReactNode;
  onSelect?: () => void;
}) {
  return (
    <BaseMenu.Item
      className="flex h-8 items-center gap-3 rounded-sm px-2 py-2.5 text-body-md text-label outline-none select-none cursor-default data-highlighted:bg-state-hover"
      onClick={onSelect}
    >
      <Check
        size={16}
        className={cn(
          "shrink-0",
          active ? "text-shape-secondary" : "opacity-0",
        )}
      />
      <span className="min-w-0 truncate">{children}</span>
    </BaseMenu.Item>
  );
}

export function MenuGrid({
  columns,
  children,
}: {
  columns: number;
  children: React.ReactNode;
}) {
  return (
    <BaseMenu.Group
      className="grid gap-0.5 px-1 py-0.5"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(2rem, 1fr))` }}
    >
      {children}
    </BaseMenu.Group>
  );
}

export function MenuGridItem({
  label,
  selected = false,
  children,
  onSelect,
  disabled,
}: {
  label: string;
  selected?: boolean;
  children: React.ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
}) {
  return (
    <BaseMenu.Item
      aria-label={label}
      disabled={disabled}
      className={cn(
        "flex h-8 items-center justify-center rounded-sm text-body-md text-label outline-none select-none cursor-default data-highlighted:bg-state-hover data-disabled:opacity-50 data-disabled:pointer-events-none",
        selected && "ring-1 ring-shape-theme ring-inset",
      )}
      onClick={onSelect}
    >
      {children}
    </BaseMenu.Item>
  );
}
