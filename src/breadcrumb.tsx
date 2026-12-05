import { useRender } from "@base-ui/react/use-render";
import { ChevronRight } from "lucide-react";
import { type AnchorHTMLAttributes, type ReactNode } from "react";
import { cn } from "./cn";

export function Breadcrumb({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("min-w-0", className)}>
      <ol className="flex min-w-0 items-center gap-1 overflow-hidden text-body-sm text-label-secondary">
        {children}
      </ol>
    </nav>
  );
}

type Element =
  | ({
      href: string;
      render?: undefined;
    } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | { render: useRender.RenderProp; href?: undefined };

// With render the link is the rendered element (a router link), which receives
// the classes and the label as children, so it has to spread unknown props and
// forward its ref, and must not have children of its own.
export function BreadcrumbItem({
  render,
  children,
  ...props
}: Element & { children: ReactNode }) {
  const link = useRender({
    defaultTagName: "a",
    render,
    props: {
      ...props,
      className:
        "min-w-0 truncate rounded-sm no-underline hover:text-label-link focus-visible:control-focus-ring",
      children,
    },
  });
  return (
    <li className="flex max-w-48 min-w-0 shrink-0 items-center gap-1 last:max-w-none last:shrink">
      {link}
      <ChevronRight
        aria-hidden
        className="size-3.5 shrink-0 text-shape-tertiary"
      />
    </li>
  );
}
