"use client";

import { Direction } from "radix-ui";

/** קומפוננטות Radix צריכות לדעת את הכיוון לניווט מקלדת. */
export function DirectionProvider({ children }: { children: React.ReactNode }) {
  return <Direction.Provider dir="rtl">{children}</Direction.Provider>;
}
