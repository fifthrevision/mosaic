import { useRender } from "@base-ui/react/use-render";
import { createContext, useContext, type ReactNode } from "react";
import { cn } from "./cn";

const rowSizeClass = {
  md: "min-h-10",
  lg: "min-h-12",
} as const;

type RowSize = keyof typeof rowSizeClass;

const RowSizeContext = createContext<RowSize>("md");

const ROW_CLASS =
  "col-span-full grid grid-cols-subgrid items-center border-b border-separator-secondary px-4 last:border-b-0";

// columns is a CSS grid-template-columns value ("1fr 9rem auto"). The header
// and every row are subgrids of it, so a column is one width all the way down.
export function Table({
  columns,
  rowSize = "md",
  className,
  children,
}: {
  columns: string;
  rowSize?: RowSize;
  className?: string;
  children: ReactNode;
}) {
  return (
    <RowSizeContext value={rowSize}>
      <div
        className={cn("grid gap-x-6", className)}
        style={{ gridTemplateColumns: columns }}
      >
        {children}
      </div>
    </RowSizeContext>
  );
}

export function TableHeader({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        ROW_CLASS,
        "min-h-9 text-body-sm font-medium text-label-secondary",
      )}
    >
      {children}
    </div>
  );
}

// With render the row is the rendered element (a router link), which receives
// the classes and the cells as children, so it has to spread unknown props and
// forward its ref, and must not have children of its own.
export function TableRow({
  render,
  className,
  children,
}: {
  render?: useRender.RenderProp;
  className?: string;
  children: ReactNode;
}) {
  const rowSize = useContext(RowSizeContext);
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      className: cn(
        ROW_CLASS,
        "text-body-md text-label",
        rowSizeClass[rowSize],
        render !== undefined &&
          // The ring sits inside the row: a card around the table clips
          // anything outside it.
          "no-underline hover:bg-state-hover focus-visible:control-focus-ring focus-visible:-outline-offset-1",
        className,
      ),
      children,
    },
  });
}

export function TableCell({
  align = "start",
  className,
  children,
}: {
  align?: "start" | "end";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("min-w-0", align === "end" && "text-right", className)}>
      {children}
    </div>
  );
}
