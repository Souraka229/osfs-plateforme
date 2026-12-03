export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (l: string): l is Locale =>
  (locales as readonly string[]).includes(l);

export type Entity = "congregation" | "ecole" | "cantine" | "marathon";

export const entityColor: Record<Entity, string> = {
  congregation: "#7a1230",
  ecole: "#1f5f8b",
  cantine: "#b7791f",
  marathon: "#2f7d4f",
};

export const routes = [
  "congregation",
  "ecole",
  "cantine",
  "marathon",
  "dons",
  "contact",
] as const;
