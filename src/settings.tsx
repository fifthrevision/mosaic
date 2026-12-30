import { cloneElement, isValidElement, useId } from "react";
import { Card } from "./card";
import { cn } from "./cn";
import { GroupHeader } from "./group-header";
import { Label } from "./label";

type SettingsGroupHeader =
  | {
      title: string;
      description?: React.ReactNode;
      /** Sits at the right of the header, e.g. a `sm` Button. */
      action?: React.ReactNode;
    }
  | { title?: undefined; description?: undefined; action?: undefined };

export function SettingsGroup({
  title,
  description,
  action,
  footer,
  children,
  className,
}: SettingsGroupHeader & {
  /** A line of text under the card, about the group as a whole. */
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("flex max-w-180 flex-col gap-1", className)}>
      {title !== undefined && (
        <GroupHeader title={title} description={description} action={action} />
      )}
      <Card className="divide-y divide-separator-secondary">{children}</Card>
      {footer !== undefined && (
        <p className="pt-1 type-description">{footer}</p>
      )}
    </section>
  );
}

// Inline rows size their fields so every field in a card shares one left
// edge; these descendant selectors outrank a width className on the field.
const inlineFieldWidths =
  "[&_input:not([type=checkbox],[type=radio],[type=number],[data-number-input]_*)]:w-60 [&_input[type=number]]:w-24 [&_[data-number-input]]:w-24 [&_select]:w-60";

type ControlProps = { id?: string; "aria-describedby"?: string };

export function SettingsRow({
  label,
  description,
  htmlFor,
  layout = "inline",
  children,
}: {
  label: React.ReactNode;
  description?: React.ReactNode;
  /**
   * The control's id. When the child is that control, the row also points its
   * aria-describedby at the description. Leave it out when the control labels
   * itself (aria-label) or the row shows a read-only value.
   */
  htmlFor?: string;
  /** inline: control on the right. stacked: control below at full width (textareas, lists). */
  layout?: "inline" | "stacked";
  children: React.ReactNode;
}) {
  const descriptionId = useId();
  const labelClassName = "type-name";

  const describesControl =
    description !== undefined &&
    htmlFor !== undefined &&
    isValidElement<ControlProps>(children) &&
    children.props.id === htmlFor;
  const control = describesControl
    ? cloneElement(children, {
        "aria-describedby": [children.props["aria-describedby"], descriptionId]
          .filter(Boolean)
          .join(" "),
      })
    : children;

  return (
    <div
      className={cn(
        "flex px-4 py-3",
        layout === "inline"
          ? "min-h-14 items-center justify-between gap-6"
          : "flex-col gap-2",
      )}
    >
      <div className="flex min-w-0 flex-col">
        {htmlFor === undefined ? (
          <span className={labelClassName}>{label}</span>
        ) : (
          <Label variant="inline" htmlFor={htmlFor} className={labelClassName}>
            {label}
          </Label>
        )}
        {description !== undefined && (
          <p id={descriptionId} className="text-body-sm text-label-secondary">
            {description}
          </p>
        )}
      </div>
      <div
        className={cn(
          "text-body-md text-label-secondary",
          layout === "inline" &&
            cn("flex shrink-0 items-center justify-end", inlineFieldWidths),
        )}
      >
        {control}
      </div>
    </div>
  );
}
