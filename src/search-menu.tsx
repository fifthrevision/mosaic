import { Autocomplete } from "@base-ui/react/autocomplete";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { createContext, useContext } from "react";
import { cn } from "./cn";
import { commandScore } from "./command-score";

const CloseSearchMenuContext = createContext<() => void>(() => {});

export function SearchMenu({
  trigger,
  open,
  onOpenChange,
  placeholder = "Search…",
  search,
  onSearchChange,
  values,
  onHighlightChange,
  align = "start",
  className,
  children,
}: {
  trigger: React.ReactElement;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  placeholder?: string;
  search: string;
  onSearchChange: (search: string) => void;
  /** Every row's value, in the order the rows render. A row missing from it,
   * or out of order, is highlighted wrongly without an error. */
  values: readonly string[];
  onHighlightChange?: (value: string) => void;
  align?: "start" | "center" | "end";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <BasePopover.Root open={open} onOpenChange={onOpenChange}>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner
          align={align}
          sideOffset={4}
          collisionPadding={8}
          // Base UI's default moves a popup that fits neither above nor below
          // to the left or right; this keeps it on the axis.
          collisionAvoidance={{ fallbackAxisSide: "none" }}
          className="z-50"
        >
          <BasePopover.Popup
            className={cn(
              "min-w-50 rounded-md border border-separator-secondary menu-surface p-1 overlay-shadow origin-(--transform-origin) outline-none data-open:animate-[menu-in_150ms_ease-out] data-closed:animate-[menu-out_100ms_ease-in]",
              className,
            )}
          >
            <CloseSearchMenuContext.Provider value={() => onOpenChange(false)}>
              <Autocomplete.Root
                inline
                open
                mode="none"
                autoHighlight="always"
                keepHighlight
                loopFocus={false}
                filteredItems={values}
                value={search}
                onValueChange={onSearchChange}
                onItemHighlighted={(value: string | undefined) =>
                  onHighlightChange?.(value ?? "")
                }
              >
                <div className="flex flex-col gap-1">
                  <Autocomplete.Input
                    aria-label={placeholder}
                    placeholder={placeholder}
                    className="h-8 w-full rounded-sm border border-separator-secondary bg-surface-input px-2 text-body font-medium text-label placeholder:text-label-tertiary placeholder:font-regular outline-none focus:border-separator-input-focus"
                  />
                  <Autocomplete.List className="max-h-80 overflow-y-auto">
                    {children}
                  </Autocomplete.List>
                </div>
              </Autocomplete.Root>
            </CloseSearchMenuContext.Provider>
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

export function SearchMenuItem({
  value,
  onSelect,
  disabled,
  children,
}: {
  value: string;
  onSelect: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  const close = useContext(CloseSearchMenuContext);
  return (
    <Autocomplete.Item
      value={value}
      disabled={disabled}
      onClick={() => {
        onSelect();
        close();
      }}
      className="flex h-8 items-center gap-2 rounded-sm px-2 text-body text-label outline-none select-none cursor-default data-highlighted:bg-state-hover data-disabled:opacity-50 data-disabled:pointer-events-none"
    >
      {children}
    </Autocomplete.Item>
  );
}

export function SearchMenuMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="py-3 text-center text-body text-label-secondary">
      {children}
    </div>
  );
}

export function rankBySearch<T>(
  items: readonly T[],
  search: string,
  text: (item: T) => string,
): T[] {
  const needle = search.trim();
  if (needle === "") return [...items];
  return items
    .map((item) => ({ item, score: commandScore(text(item), needle) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
