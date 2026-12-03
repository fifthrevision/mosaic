import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "./cn";

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;

export function PopoverContent({
  side,
  align,
  sideOffset = 4,
  alignOffset,
  collisionPadding = 8,
  className,
  ...props
}: Pick<
  BasePopover.Positioner.Props,
  "side" | "align" | "sideOffset" | "alignOffset" | "collisionPadding"
> &
  Omit<BasePopover.Popup.Props, "className"> & { className?: string }) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        // Base UI's default moves a popover that fits neither above nor below
        // to the left or right; this keeps it on the axis and lets it scroll.
        collisionAvoidance={{ fallbackAxisSide: "none" }}
        className="z-50"
      >
        <BasePopover.Popup
          {...props}
          className={cn(
            "max-h-(--available-height) overflow-y-auto rounded-xl border border-separator-secondary bg-surface-dialog dialog-shadow focus:outline-none",
            className,
          )}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}
