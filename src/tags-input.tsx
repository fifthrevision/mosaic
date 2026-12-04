import { useRef, useState } from "react";
import { Chip } from "./chip";
import { cn } from "./cn";

const DEFAULT_SEPARATORS = [","];

function separatorPattern(separators: string[]) {
  const escaped = separators
    .map((separator) => separator.replace(/[\\\]^-]/g, "\\$&"))
    .join("");
  return new RegExp(`[${escaped}\\n\\r\\t]+`);
}

export function TagsInput({
  value,
  onChange,
  validate,
  separators = DEFAULT_SEPARATORS,
  type = "text",
  placeholder = "Add tag…",
  disabled,
  className,
  id,
}: {
  value: string[];
  onChange: (tags: string[]) => void;
  /** Returns why a tag is invalid, or undefined when it's fine. */
  validate?: (tag: string) => string | undefined;
  /** Single characters that commit the draft, on top of Enter and Tab. */
  separators?: string[];
  type?: "text" | "email";
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}) {
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const pattern = separatorPattern(separators);

  const commit = (raw: string) => {
    const tags = raw
      .split(pattern)
      .map((tag) => tag.trim())
      .filter(Boolean);
    if (tags.length === 0) return;
    const next = [...value];
    for (const tag of tags) {
      if (!next.includes(tag)) next.push(tag);
    }
    onChange(next);
    setDraft("");
  };

  const removeAt = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === "Tab" || separators.includes(e.key)) {
      if (draft.trim()) {
        e.preventDefault();
        commit(draft);
      }
    } else if (e.key === "Backspace" && draft === "" && value.length > 0) {
      removeAt(value.length - 1);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-8 w-full flex-wrap items-center gap-1.5 rounded-md border border-separator-secondary bg-surface-input px-2 py-1 input-shadow outline-none",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "hover:border-separator-input-hover focus-within:border-separator-input-focus",
        className,
      )}
    >
      {value.map((tag, i) => {
        const invalidReason = validate?.(tag);
        return (
          <Chip
            key={`${tag}-${i}`}
            tone={invalidReason === undefined ? "neutral" : "destructive"}
            title={invalidReason}
            onRemove={disabled ? undefined : () => removeAt(i)}
            className="max-w-full"
          >
            {tag}
          </Chip>
        );
      })}
      <input
        ref={inputRef}
        id={id}
        type={type}
        multiple={type === "email"}
        disabled={disabled}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => draft.trim() && commit(draft)}
        onPaste={(e) => {
          const text = e.clipboardData.getData("text");
          if (pattern.test(text)) {
            e.preventDefault();
            commit(draft + text);
          }
        }}
        placeholder={value.length === 0 ? placeholder : ""}
        className="h-6 min-w-24 flex-1 bg-transparent text-body font-medium text-label placeholder:text-label-tertiary outline-none disabled:cursor-not-allowed"
      />
    </div>
  );
}
