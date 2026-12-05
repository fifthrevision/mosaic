import type { ReactNode } from "react";

export function ColumnLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-body-xs text-label-secondary">
      {children}
    </span>
  );
}

export function Example({
  label,
  children,
}: {
  label: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <ColumnLabel>{label}</ColumnLabel>
      {children}
    </div>
  );
}

export function Annotated({
  role,
  children,
}: {
  role: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-6 py-2">
      <div className="min-w-0">{children}</div>
      <ColumnLabel>{role}</ColumnLabel>
    </div>
  );
}

export function Rule({ children }: { children: ReactNode }) {
  return <p className="text-body-md text-label-secondary">{children}</p>;
}
