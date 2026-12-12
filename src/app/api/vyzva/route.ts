import { NextRequest, NextResponse } from "next/server";
import { guard, isValidEmail, cleanText } from "@/lib/apiGuard";
import { VYZVA } from "@/app/vyzva/termin";
import { WEBINAR } from "@/app/webinar/termin";

// Přihláška na lednovou výzvu „7 dní z popela“ (jarkamatuskova.cz/vyzva).
// Jedna přihláška = výzva i webinář (Jarka 10. 12. 2026):
//  1. seznam výzvy (36) — spustí vítací e-mail s odkazem do FB skupiny,
//  2. seznam webináře (33) — BEZ automatického potvrzení webináře (ať žena nedostane
//     dva e-maily naráz); odkaz do Zoomu jí přijde v připomínkách webináře.
const ECOMAIL_LIST_WEBINAR = 33;

async function prihlasit(
  apiKey: string,
  seznam: number,
  email: string,
  name: string,
  stitek: string,
  autoresponder: boolean,
) {
  return fetch(`https://api2.ecomailapp.cz/lists/${seznam}/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json", key: apiKey },
    body: JSON.stringify({
      subscriber_data: { email, name, tags: [stitek] },
      trigger_autoresponders: autoresponder,
      update_existing: true,
      // Vyplněný formulář = výslovný souhlas, i u dřív odhlášené adresy.
      resubscribe: true,
    }),
  });
}

export async function POST(req: NextRequest) {
  const guarded = await guard(req, "vyzva");
  if (!guarded.ok) return guarded.response;

  const name = cleanText(guarded.body.name, 120);
  const email = cleanText(guarded.body.email, 254);

  if (!name) {
    return NextResponse.json({ error: "Napiš prosím své jméno." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Neplatný e-mail." }, { status: 400 });
  }

  const apiKey = process.env.ECOMAIL_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Chybí konfigurace." }, { status: 500 });
  }

  const vyzva = await prihlasit(apiKey, VYZVA.seznam, email, name, VYZVA.stitek, true);
  if (!vyzva.ok) {
    console.error("Ecomail (výzva) error:", await vyzva.text());
    return NextResponse.json({ error: "Nepodařilo se odeslat." }, { status: 500 });
  }

  // Webinář: když selže, přihláška na výzvu platí dál; jen to zalogujeme.
  const webinar = await prihlasit(apiKey, ECOMAIL_LIST_WEBINAR, email, name, WEBINAR.stitek, false);
  if (!webinar.ok) {
    console.error("Ecomail (výzva → webinář) error:", await webinar.text());
  }

  return NextResponse.json({ ok: true });
}
