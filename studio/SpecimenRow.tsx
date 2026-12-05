import { useLayoutEffect, useRef, useState } from "react";

const SAMPLE = "The agent reads the repository and produces a docs site";

function useComputedType() {
  const ref = useRef<HTMLSpanElement>(null);
  const [computed, setComputed] = useState("");

  useLayoutEffect(() => {
    if (!ref.current) return;
    const style = getComputedStyle(ref.current);
    setComputed(
      `${style.fontSize} / ${style.lineHeight} · ${style.fontWeight}`,
    );
  }, []);

  return { ref, computed };
}

export function SpecimenRow({
  name,
  usage,
  className,
  sample = SAMPLE,
}: {
  name: string;
  usage?: string;
  className: string;
  sample?: string;
}) {
  const { ref, computed } = useComputedType();
  return (
    <div className="flex items-baseline gap-6 border-b border-separator-secondary py-3 last:border-b-0">
      <div className="flex w-48 shrink-0 flex-col">
        <span className="font-mono text-body-xs text-label">{name}</span>
        <span className="font-mono text-body-xs text-label-tertiary">
          {computed}
        </span>
        {usage ? (
          <span className="text-body-xs text-label-secondary">{usage}</span>
        ) : null}
      </div>
      <span ref={ref} className={`min-w-0 flex-1 truncate ${className}`}>
        {sample}
      </span>
    </div>
  );
}
