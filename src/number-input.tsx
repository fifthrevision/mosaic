import { NumberField } from "@base-ui/react/number-field";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "./cn";

const stepperClassName =
  "flex w-6 flex-1 items-center justify-center text-shape-secondary outline-none hover:not-data-disabled:bg-state-hover hover:not-data-disabled:text-shape-primary data-disabled:opacity-50";

function isWithin(value: number, min: number, max: number) {
  return value >= min && value <= max;
}

export function NumberInput({
  value,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  placeholder,
  disabled,
  className,
  ...inputProps
}: {
  value: number | null;
  /**
   * Called with each number in range as it is typed or stepped to. Leaving
   * the field reports the nearest limit for a number out of range, and null
   * for an empty field.
   */
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}) {
  // What is typed, until the field is left: it can be out of range, and a
  // value saved asynchronously comes back while more is typed.
  const [draft, setDraft] = useState<number | null | undefined>(undefined);

  const settle = () => {
    if (draft === undefined) return;
    const settled = draft === null ? null : Math.min(Math.max(draft, min), max);
    if (settled !== value) onChange(settled);
    setDraft(undefined);
  };

  return (
    <NumberField.Root
      id={inputProps.id}
      value={draft === undefined ? value : draft}
      onValueChange={(next) => {
        setDraft(next);
        if (next !== null && next !== value && isWithin(next, min, max))
          onChange(next);
      }}
      // Clamping while typing would report the minimum for the 1 of 18.
      allowOutOfRange
      min={min}
      max={max}
      step={step}
      smallStep={step}
      largeStep={step * 10}
      disabled={disabled}
      data-number-input=""
      className={cn(
        "flex h-8 w-full overflow-hidden rounded-md border border-separator-secondary bg-surface-input input-shadow",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "hover:border-separator-input-hover focus-within:border-separator-input-focus",
        className,
      )}
    >
      <NumberField.Input
        {...inputProps}
        placeholder={placeholder}
        onBlur={settle}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
        }}
        className="min-w-0 flex-1 bg-transparent pl-3 type-name placeholder:text-label-tertiary outline-none disabled:cursor-not-allowed"
      />
      <div className="flex shrink-0 flex-col">
        <NumberField.Increment className={stepperClassName}>
          <ChevronUp size={12} />
        </NumberField.Increment>
        <NumberField.Decrement className={stepperClassName}>
          <ChevronDown size={12} />
        </NumberField.Decrement>
      </div>
    </NumberField.Root>
  );
}
