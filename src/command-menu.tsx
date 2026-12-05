import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { createContext, useContext, useRef } from "react";
import { cn } from "./cn";
import { FadingScrollArea } from "./fading-scroll-area";
import { IconButton } from "./icon-button";
import { Shortcut } from "./shortcut";
import type { UIIcon } from "./ui-icon";

const CloseCommandMenuContext = createContext<() => void>(() => {});

export function CommandMenu({
  open,
  onOpenChange,
  label,
  placeholder = "Search…",
  search,
  onSearchChange,
  values,
  onHighlightChange,
  onClosed,
  className,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  label: string;
  placeholder?: string;
  search: string;
  onSearchChange: (search: string) => void;
  /** Every row's value, in the order the rows render. A row missing from it,
   * or out of order, is highlighted wrongly without an error. */
  values: readonly string[];
  onHighlightChange?: (value: string) => void;
  onClosed?: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <BaseDialog.Root
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={(isOpen) => {
        // Runs before Base UI returns focus, which it does in a microtask
        // after this; the timeout lets onClosed take focus and keep it.
        if (!isOpen && onClosed !== undefined) setTimeout(onClosed, 0);
      }}
    >
      <BaseDialog.Portal>
        <BaseDialog.Popup
          // Places the caret after an initial search such as a ">" prefix,
          // so the first keystroke does not replace it.
          initialFocus={() => {
            const input = inputRef.current;
            if (input === null) return true;
            input.setSelectionRange(input.value.length, input.value.length);
            return input;
          }}
          className={cn(
            "fixed top-20 left-1/2 z-50 w-dialog-medium max-w-[calc(100vw-32px)] -translate-x-1/2 overflow-hidden rounded-xl border border-separator-primary-translucent glass-surface command-shadow origin-top focus:outline-none data-open:animate-[menu-in_150ms_ease-out] data-closed:animate-[menu-out_100ms_ease-in]",
            className,
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-[radial-gradient(ellipse_50%_100%_at_50%_0,white,transparent)] dark:opacity-60"
          />
          <BaseDialog.Title className="sr-only">{label}</BaseDialog.Title>
          <CloseCommandMenuContext.Provider value={() => onOpenChange(false)}>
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
              <div className="flex items-center pr-4">
                <Autocomplete.Input
                  ref={inputRef}
                  aria-label={label}
                  placeholder={placeholder}
                  className="h-13 min-w-0 flex-1 bg-transparent px-4 text-body-lg text-label placeholder:text-label-tertiary outline-none"
                />
                {search !== "" && (
                  <IconButton
                    icon={X}
                    variant="subtle"
                    bleed="end"
                    aria-label="Clear search"
                    onClick={() => {
                      onSearchChange("");
                      inputRef.current?.focus();
                    }}
                  />
                )}
              </div>
              <FadingScrollArea className="max-h-96" fade="mask">
                <Autocomplete.List className="px-2 pb-2 empty:hidden">
                  {children}
                </Autocomplete.List>
              </FadingScrollArea>
            </Autocomplete.Root>
          </CloseCommandMenuContext.Provider>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export function CommandMenuItem({
  value,
  onSelect,
  disabled,
  icon: Icon,
  title,
  subtitle,
  detail,
  shortcut,
}: {
  value: string;
  onSelect: () => void;
  disabled?: boolean;
  icon?: UIIcon;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  detail?: React.ReactNode;
  shortcut?: readonly string[];
}) {
  const close = useContext(CloseCommandMenuContext);
  return (
    <Autocomplete.Item
      value={value}
      disabled={disabled}
      onClick={() => {
        onSelect();
        close();
      }}
      className="flex min-h-9 items-center gap-3 rounded-md px-2 py-1.5 outline-none select-none cursor-default data-highlighted:bg-state-hover data-disabled:opacity-50 data-disabled:pointer-events-none"
    >
      {Icon && <Icon size={16} className="shrink-0 text-shape-secondary" />}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-body-md text-label">{title}</span>
        {subtitle !== undefined && (
          <span className="truncate type-detail">{subtitle}</span>
        )}
      </span>
      {detail !== undefined && (
        <span className="min-w-0 max-w-1/2 shrink truncate type-detail">
          {detail}
        </span>
      )}
      {shortcut !== undefined && <Shortcut keys={shortcut} />}
    </Autocomplete.Item>
  );
}

export function CommandMenuMessage({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="py-4 text-center text-body-md text-label-secondary">
      {children}
    </div>
  );
}
