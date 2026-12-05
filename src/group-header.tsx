import { cn } from "./cn";

type Collapsing =
  | { open?: undefined; onOpenChange?: undefined }
  | { open: boolean; onOpenChange: (open: boolean) => void };

export function GroupHeader({
  title,
  description,
  action,
  open,
  onOpenChange,
}: {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
} & Collapsing) {
  return (
    <div
      className={cn(
        "flex min-h-8 justify-between gap-4",
        // The padding keeps a described header's title where a bare one's
        // sits, and puts its description 12px above content that follows the
        // header at the usual 4px.
        description === undefined
          ? "items-center"
          : "items-baseline-last pt-1.5 pb-2",
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {onOpenChange === undefined ? (
          <h3 className="truncate-fade type-group-header">{title}</h3>
        ) : (
          <h3 className="flex type-group-header">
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
        {description !== undefined && (
          <p className="text-body-sm text-label-secondary">{description}</p>
        )}
      </div>
      {action !== undefined && (
        // A control is taller than the line of text it shares a baseline
        // with; the negative margin stops it making the header taller.
        <div className="-my-2 flex shrink-0">{action}</div>
      )}
    </div>
  );
}
