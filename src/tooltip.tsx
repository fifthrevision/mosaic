import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { createContext, useContext, useId, useState } from "react";

type CollisionPadding =
  number | Partial<Record<"top" | "right" | "bottom" | "left", number>>;

const CollisionPaddingContext = createContext<CollisionPadding>(8);

// Null outside Mosaic's TooltipProvider, so it doubles as the presence check.
const AnnounceContext = createContext<((text: string) => void) | null>(null);

export function TooltipProvider({
  children,
  delayDuration = 300,
  collisionPadding = 8,
}: {
  children: React.ReactNode;
  delayDuration?: number;
  collisionPadding?: CollisionPadding;
}) {
  const [announcement, setAnnouncement] = useState("");
  return (
    <BaseTooltip.Provider delay={delayDuration}>
      <CollisionPaddingContext.Provider value={collisionPadding}>
        <AnnounceContext.Provider value={setAnnouncement}>
          {children}
          <span className="sr-only" aria-live="polite">
            {announcement}
          </span>
        </AnnounceContext.Provider>
      </CollisionPaddingContext.Provider>
    </BaseTooltip.Provider>
  );
}

/** Announces to screen readers through the provider's live region; null without a Mosaic TooltipProvider. */
export function useTooltipAnnouncer() {
  return useContext(AnnounceContext);
}

export function Tooltip({
  content,
  side = "top",
  align = "center",
  open,
  children,
}: {
  content: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  /** `true` holds it open, `false` keeps it shut, `undefined` opens on hover. */
  open?: boolean;
  children: React.ReactElement;
}) {
  const collisionPadding = useContext(CollisionPaddingContext);
  const popupId = useId();
  const [isOpenFromInteraction, setIsOpenFromInteraction] = useState(false);
  const isOpen = open ?? isOpenFromInteraction;
  const triggerLabel = (children.props as { "aria-label"?: unknown })[
    "aria-label"
  ];
  // Base UI never links the popup to its trigger for assistive technology.
  const describesTrigger = isOpen && content !== triggerLabel;
  return (
    <BaseTooltip.Root open={open} onOpenChange={setIsOpenFromInteraction}>
      <BaseTooltip.Trigger
        aria-describedby={describesTrigger ? popupId : undefined}
        render={children}
      />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner
          side={side}
          align={align}
          sideOffset={6}
          collisionPadding={collisionPadding}
          className="z-50"
        >
          {/* data-instant is set when the tooltip opens from focus or from
              an adjacent tooltip within the provider's timeout. */}
          <BaseTooltip.Popup
            id={popupId}
            role="tooltip"
            className="max-w-64 rounded-sm border border-separator-primary-translucent glass-surface px-2 py-1 text-body-xs text-label select-none overlay-shadow data-open:not-data-instant:animate-[menu-in_150ms_ease-out] data-closed:animate-[menu-out_100ms_ease-in]"
          >
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
