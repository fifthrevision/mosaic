import { cn } from "./cn";

const sizeClass = {
  sm: "min-h-6",
  md: "min-h-8",
} as const;

export function NavEmptyState({
  size = "md",
  className,
  children,
}: {
  size?: keyof typeof sizeClass;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <p
      className={cn(
        "flex items-center text-body-sm text-label-tertiary",
        sizeClass[size],
        className,
      )}
    >
      {children}
    </p>
  );
}
