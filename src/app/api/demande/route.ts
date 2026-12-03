import { NextResponse } from "next/server";

// Réception provisoire : valide la demande mais ne la stocke pas encore.
// À relier à la base de données, au prestataire de paiement et à l'envoi d'e-mails
// une fois les modalités validées par l'institution.
const types = new Set(["cantine", "marathon", "don", "contact"]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!types.has(String(body.type)) || body.consent !== true) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }
  return NextResponse.json({ ok: true });
}
