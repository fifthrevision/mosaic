import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import React from "react";
import { cn } from "./cn";
import { FadingScrollArea } from "./fading-scroll-area";
import { IconButton } from "./icon-button";
import { TextStack } from "./text-stack";

export const DialogClose = BaseDialog.Close;

const sizeClass = {
  small: "w-dialog-small",
  medium: "w-dialog-medium",
  large: "w-dialog-large",
  xlarge: "w-dialog-xlarge max-w-[80vw] max-h-[80vh]",
} as const;

export type DialogSize = keyof typeof sizeClass;

// A dialog that is not dismissible has no close button and ignores Escape and
// clicks outside it, so its own buttons are the only way on.
type DialogDismissal =
  | { dismissible?: true; onOpenChange: (open: boolean) => void }
  | { dismissible: false; onOpenChange?: never };

type DialogProps = DialogDismissal & {
  open: boolean;
  onClosed?: () => void;
  initialFocus?: BaseDialog.Popup.Props["initialFocus"];
  children: React.ReactNode;
  className?: string;
  size?: DialogSize;
};

function DialogHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  // -mt-1 cancels the leading above the title's first line, so its text sits
  // as far from the top edge as it does from the left.
  return <TextStack className={cn("-mt-1 mb-4", className)} {...props} />;
}

function DialogTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <BaseDialog.Title
      className={cn("type-section-heading", className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  visuallyHidden,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement> & { visuallyHidden?: boolean }) {
  return (
    <BaseDialog.Description
      className={cn("type-description", visuallyHidden && "sr-only", className)}
      {...props}
    />
  );
}

function DialogBody({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <FadingScrollArea
      className="-mx-6 -my-1 min-h-0 flex-1"
      fadeClassName="bg-surface-dialog"
    >
      <div className={cn("px-6 py-1", className)}>{children}</div>
    </FadingScrollArea>
  );
}

function DialogActions({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mt-auto flex flex-row-reverse gap-3 pt-10", className)}
      {...props}
    />
  );
}

function DialogSecondaryActions({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex flex-row mr-auto gap-3", className)} {...props} />
  );
}

const DialogImpl = ({
  open,
  onOpenChange,
  onClosed,
  initialFocus,
  children,
  className,
  size = "medium",
  dismissible = true,
}: DialogProps) => {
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
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-surface-scrim backdrop-blur-xs data-open:animate-[dialog-overlay-in_150ms_ease-out] data-closed:animate-[dialog-overlay-out_100ms_ease-in]" />
        <BaseDialog.Popup
          initialFocus={initialFocus}
          className={cn(
            "fixed top-1/2 left-1/2 z-50 flex max-h-[90vh] max-w-[calc(100vw-32px)] -translate-1/2 flex-col overflow-y-auto rounded-xl border border-separator-secondary bg-surface-dialog p-6 dialog-shadow focus:outline-none data-open:animate-[dialog-content-in_150ms_ease-out] data-closed:animate-[dialog-content-out_100ms_ease-in]",
            sizeClass[size],
            className,
          )}
        >
          {dismissible && (
            <BaseDialog.Close
              render={
                <IconButton
                  icon={X}
                  variant="subtle"
                  aria-label="Close"
                  className="absolute top-4 right-4"
                />
              }
            />
          )}
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
};

export const Dialog = Object.assign(DialogImpl, {
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Actions: Object.assign(DialogActions, {
    Secondary: DialogSecondaryActions,
  }),
});
