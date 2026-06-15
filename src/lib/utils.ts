import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes with conditional logic, de-duplicating conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Compact number formatting for counters, e.g. 4200 -> "4,200". */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}
