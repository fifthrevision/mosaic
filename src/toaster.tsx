import { CircleAlert, CircleCheck, X } from "lucide-react";
import {
  type ExternalToast,
  Toaster as SonnerToaster,
  toast as sonnerToast,
} from "sonner";
import { cn } from "./cn";
import { IconButton } from "./icon-button";

const VARIANT_ICONS = {
  default: null,
  success: { Icon: CircleCheck, className: "text-shape-theme" },
  error: { Icon: CircleAlert, className: "text-shape-destructive" },
} as const;

type ToastVariant = keyof typeof VARIANT_ICONS;

type ToastOptions = {
  description?: React.ReactNode;
} & Pick<ExternalToast, "duration" | "position">;

export function Toaster() {
  return (
    <SonnerToaster
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "w-fit min-[601px]:max-w-(--width) data-[x-position=center]:inset-x-0 data-[x-position=center]:mx-auto rounded-md border border-separator-primary-translucent glass-surface overlay-shadow p-3 data-[front=false]:data-[expanded=false]:*:opacity-0",
        },
      }}
    />
  );
}

function ToastContent({
  id,
  variant,
  title,
  description,
}: {
  id: string | number;
  variant: ToastVariant;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  const icon = VARIANT_ICONS[variant];
  return (
    <div className="flex items-start gap-2.5">
      {icon && (
        <icon.Icon
          size={16}
          className={cn("mt-0.5 shrink-0", icon.className)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="type-name">{title}</div>
        {description && <div className="type-description">{description}</div>}
      </div>
      <IconButton
        icon={X}
        variant="subtle"
        size="sm"
        bleed="end"
        className="-my-0.5"
        aria-label="Dismiss"
        onClick={() => sonnerToast.dismiss(id)}
      />
    </div>
  );
}

function show(
  variant: ToastVariant,
  title: React.ReactNode,
  { description, ...sonnerOptions }: ToastOptions = {},
) {
  return sonnerToast.custom(
    (id) => (
      <ToastContent
        id={id}
        variant={variant}
        title={title}
        description={description}
      />
    ),
    sonnerOptions,
  );
}

export const toast = Object.assign(
  (title: React.ReactNode, options?: ToastOptions) =>
    show("default", title, options),
  {
    success: (title: React.ReactNode, options?: ToastOptions) =>
      show("success", title, options),
    error: (title: React.ReactNode, options?: ToastOptions) =>
      show("error", title, options),
  },
);
