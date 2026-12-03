// Calendrier scolaire : à renseigner par le responsable de la cantine.
// Les dates ci-dessous sont des EXEMPLES de démonstration, à remplacer.
export const anneeScolaire = {
  rentree: "2026-09-14",
  fin: "2027-06-30",
  vacances: [
    { debut: "2026-12-19", fin: "2027-01-03" },
    { debut: "2027-04-03", fin: "2027-04-18" },
  ],
  feries: ["2026-12-25", "2027-01-01", "2027-05-01", "2027-08-01"],
};

// Dates déjà réservées (viendront de la base de données).
export const datesReservees: string[] = ["2026-12-05", "2026-12-12"];

const inRange = (d: string, a: string, b: string) => d >= a && d <= b;

export type Statut = "cours" | "reserve" | "libre";

export function statutDuJour(iso: string, dow: number): Statut {
  if (datesReservees.includes(iso)) return "reserve";
  const { rentree, fin, vacances, feries } = anneeScolaire;
  const enAnnee = inRange(iso, rentree, fin);
  if (!enAnnee) return "libre";
  const ferie = feries.includes(iso);
  const vac = vacances.some((v) => inRange(iso, v.debut, v.fin));
  const weekend = dow === 0 || dow === 6;
  return weekend || ferie || vac ? "libre" : "cours";
}
