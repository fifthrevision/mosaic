import { useRender } from "@base-ui/react/use-render";
import {
  type AnchorHTMLAttributes,
  type ComponentType,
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
      href: string;
      render?: undefined;
    } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | { render: useRender.RenderProp; href?: undefined };

// With render the row is the rendered element (a router link, a button), which
// receives the classes, aria-current and the icon and label as children, so it
// has to spread unknown props and forward its ref, and must not have children
// of its own, or the row silently loses its look or its content.
export function NavItem({
  active = false,
  variant = "default",
  size = "md",
  icon: Icon,
  render,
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
  const { row, iconPx, gapPx } = sizeConfig[size];
  return useRender({
    defaultTagName: "a",
    render,
    props: {
      "aria-current": active ? "page" : undefined,
      ...props,
      className: cn(
        "group/scrolling-text mosaic-nav-item",
        row,
        active && activeClass[variant],
        className,
      ),
      children: (
        <>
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
          {typeof children === "string" ? (
            <ScrollingText
              leadingGapPx={Icon ? gapPx : PADDING_PX}
              trailingGapPx={PADDING_PX}
            >
              {children}
            </ScrollingText>
          ) : (
            children
          )}
        </>
      ),
    },
  });
}
