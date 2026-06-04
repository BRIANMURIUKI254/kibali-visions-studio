/** Canonical project categories — used in admin dropdown and portfolio filters. */
export const PROJECT_CATEGORIES = [
  "Wedding",
  "Traditional Wedding",
  "Corporate",
  "Commercial",
  "Drone",
  "Portrait",
  "Event",
  "Fashion",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
