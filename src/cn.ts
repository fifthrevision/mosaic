import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Without this, tailwind-merge misfiles custom token names: ramp sizes as
// colors (`text-body-md text-label` → `text-label`) and `font-regular` as a font
// family, so it never resolves against `font-medium`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "heading-lg",
        "heading-md",
        "body-lg",
        "body-md",
        "body-sm",
        "body-xs",
      ],
      "font-weight": ["regular"],
      radius: ["h6"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
