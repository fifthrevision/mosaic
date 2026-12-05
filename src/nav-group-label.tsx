import { cn } from "./cn";

type Collapsing =
  | { open?: undefined; onOpenChange?: undefined }
  | { open: boolean; onOpenChange: (open: boolean) => void };

export function NavGroupLabel({
  title,
  action,
  actionVisibility = "always",
  open,
  onOpenChange,
}: {
  title: string;
  action?: React.ReactNode;
  /** hover: the action shows while the label is hovered or holds focus. */
  actionVisibility?: "always" | "hover";
} & Collapsing) {
  return (
    <div className="group/nav-group-label flex h-8 items-center justify-between gap-2">
      {onOpenChange === undefined ? (
        <h3 className="min-w-0 flex-1 truncate-fade type-nav-group-label">
          {title}
        </h3>
      ) : (
        <h3 className="flex min-w-0 flex-1 type-nav-group-label">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => onOpenChange(!open)}
            className="flex min-w-0 items-center gap-1 rounded-xs text-left hover:text-label focus-visible:control-focus-ring"
          >
            <span className="truncate">{title}</span>
            <svg
              viewBox="0 0 8 8"
              aria-hidden="true"
              className={cn(
                "size-2 shrink-0 translate-y-px text-shape-secondary",
                open && "rotate-90",
              )}
            >
              <path
                d="M2.5 1.5 6.5 4 2.5 6.5Z"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </h3>
      )}
      {actionVisibility === "always" ? (
        action
      ) : (
        // Stays visible while a menu it opened is showing, and on touch
        // screens, which have no hover.
        <div className="flex opacity-0 group-hover/nav-group-label:opacity-100 group-focus-within/nav-group-label:opacity-100 has-aria-expanded:opacity-100 [@media(hover:none)]:opacity-100">
          {action}
        </div>
      )}
    </div>
  );
}
