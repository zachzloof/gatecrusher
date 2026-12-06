import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's own scales. The project's sizes from
 * `app/globals.css` are named here, or `text-label` would be read as a text colour and
 * dropped as soon as a real colour such as `text-text` followed it.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "label", "13"],
      radius: ["control", "panel"],
      tracking: ["label"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
