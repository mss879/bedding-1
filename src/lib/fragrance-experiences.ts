/**
 * The three fragrance services on /fragrance-experiences, keyed by their
 * section ids. Here rather than beside the appointment form so the server-
 * rendered page can read them: a "use client" module hands a server component
 * references, not values.
 */
export const FRAGRANCE_EXPERIENCES = {
  bespoke: "Bespoke Perfume Creation",
  workshops: "Fragrance Discovery Workshops",
  consultations: "Private Scent Consultations",
} as const;

export type FragranceExperience = keyof typeof FRAGRANCE_EXPERIENCES;
