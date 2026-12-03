import { Slot, Slottable } from "@radix-ui/react-slot";
import {
  cloneElement,
  isValidElement,
  type AnchorHTMLAttributes,
  type ComponentType,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "./cn";
import { ScrollingText } from "./scrolling-text";

// The pixel values repeat what mosaic-nav-item and its size classes set;
// ScrollingText needs them as numbers.
const PADDING_PX = 8;

const sizeConfig = {
  sm: { row: "mosaic-nav-item-sm", iconPx: 14, gapPx: 8 },
  md: { row: "mosaic-nav-item-md", iconPx: 16, gapPx: 12 },
} as const;

const activeClass = {
  default: "mosaic-nav-item-active",
  selection: "mosaic-nav-item-active-selection",
} as const;

type Element =
  | ({
      asChild?: false;
      href: string;
    } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | { asChild: true; href?: undefined };

// With asChild the row is the child element (a router link, a button), which
// receives the classes and aria-current, so it has to spread unknown props and
// forward its ref, or the row silently loses its look.
export function NavItem({
  active = false,
  variant = "default",
  size = "md",
  icon: Icon,
  asChild = false,
  className,
  children,
  ...props
}: Element & {
  active?: boolean;
  variant?: keyof typeof activeClass;
  size?: keyof typeof sizeConfig;
  icon?: ComponentType<{ width?: number; height?: number; className?: string }>;
  className?: string;
  children: ReactNode;
}) {
  const Row = asChild ? Slot : "a";
  const { row, iconPx, gapPx } = sizeConfig[size];
  // With asChild the label lives inside the child element, so that is where
  // the text is read from and put back.
  const child =
    asChild && isValidElement<{ children?: ReactNode }>(children)
      ? children
      : null;
  const content = child ? child.props.children : children;
  const label =
    typeof content === "string" ? (
      <ScrollingText
        leadingGapPx={Icon ? gapPx : PADDING_PX}
        trailingGapPx={PADDING_PX}
      >
        {content}
      </ScrollingText>
    ) : (
      content
    );
  const body: ReactNode = child
    ? cloneElement(child as ReactElement, undefined, label)
    : label;
  return (
    <Row
      aria-current={active ? "page" : undefined}
      className={cn(
        "group/scrolling-text mosaic-nav-item",
        row,
        active && activeClass[variant],
        className,
      )}
      {...props}
    >
      {Icon && (
        <Icon
          width={iconPx}
          height={iconPx}
          className={cn(
            "shrink-0",
            active ? "text-theme-primary" : "text-shape-secondary",
          )}
        />
      )}
      <Slottable>{body}</Slottable>
    </Row>
  );
}
