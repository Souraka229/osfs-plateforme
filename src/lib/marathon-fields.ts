import type { Field } from "@/components/DemandeForm";
import type { Locale } from "./i18n";

const tailles = ["S", "M", "L", "XL", "XXL"].map((v) => ({ value: v, label: v }));

export function champsInscription(lang: Locale): Field[] {
  const fr = lang === "fr";
  return [
    { name: "nom", label: fr ? "Nom" : "Last name", required: true },
    { name: "prenom", label: fr ? "Prénom" : "First name", required: true },
    { name: "naissance", label: fr ? "Date de naissance" : "Date of birth", type: "date", required: true },
    { name: "email", label: fr ? "E-mail" : "Email", type: "email", required: true },
    { name: "tel", label: fr ? "Téléphone" : "Phone", type: "tel", required: true },
    { name: "pays", label: fr ? "Pays" : "Country", required: true },
    { name: "urgence", label: fr ? "Personne à contacter en cas d'urgence" : "Emergency contact", required: true },
    { name: "distance", label: fr ? "Distance choisie" : "Chosen distance", type: "select", required: true, options: [{ value: "5", label: "5 km Kids" }, { value: "10", label: "10 km Junior" }, { value: "21", label: fr ? "21,1 km Semi-marathon" : "21.1 km Half marathon" }, { value: "42", label: fr ? "42,195 km Grand marathon" : "42.195 km Full marathon" }, { value: "42d", label: fr ? "42,195 km Marathon duo" : "42.195 km Duo marathon" }] },
    { name: "tshirt", label: fr ? "Taille de t-shirt" : "T-shirt size", type: "select", options: tailles },
  ];
}
