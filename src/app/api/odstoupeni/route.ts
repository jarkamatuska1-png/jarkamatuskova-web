import { NextRequest, NextResponse } from "next/server";
import { guard, isValidEmail, cleanText } from "@/lib/apiGuard";

/**
 * Odstoupení od smlouvy online (§ 1830a OZ, povinné od 1. 1. 2027).
 * Spotřebitelka vyplní formulář a potvrdí ho tlačítkem „Potvrdit odstoupení od smlouvy“.
 * Hned dostane e-mailem potvrzení s obsahem odstoupení, datem a časem. Kopie jde Jarce.
 */

const OD = "Jarka Matušková <knihovna@jarkamatuskova.cz>";
const JARKA = "matuskova@freli.cz";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function poslat(klic: string, zprava: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${klic}`, "Content-Type": "application/json" },
      body: JSON.stringify(zprava),
    });
    if (!res.ok) console.error("[odstoupeni] Resend odmítl:", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[odstoupeni] chyba při odesílání:", e);
    return false;
  }
}

export async function POST(req: NextRequest) {
  const guarded = await guard(req, "odstoupeni");
  if (!guarded.ok) return guarded.response;
  const b = guarded.body;

  const jmeno = cleanText(b.jmeno, 120);
  const email = cleanText(b.email, 254);
  const produkt = cleanText(b.produkt, 200);
  const objednavka = cleanText(b.objednavka, 120);
  const ucet = cleanText(b.ucet, 60);
  const poznamka = cleanText(b.poznamka, 2000);

  if (!jmeno || !produkt || !objednavka) {
    return NextResponse.json({ error: "Vyplňte prosím jméno, produkt a číslo nebo datum objednávky." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Zkontrolujte prosím e-mail." }, { status: 400 });
  }

  const klic = process.env.RESEND_API_KEY;
  if (!klic) {
    console.error("[odstoupeni] chybí RESEND_API_KEY");
    return NextResponse.json({ error: "Odstoupení se nepodařilo odeslat. Napište prosím na matuskova@freli.cz." }, { status: 500 });
  }

  const kdy = new Date();
  const kdyText = kdy.toLocaleString("cs-CZ", { timeZone: "Europe/Prague", dateStyle: "long", timeStyle: "medium" });

  const radky: [string, string][] = [
    ["Jméno a příjmení", jmeno],
    ["E-mail", email],
    ["Produkt", produkt],
    ["Číslo nebo datum objednávky", objednavka],
    ...(ucet ? [["Číslo účtu pro vrácení peněz", ucet] as [string, string]] : []),
    ...(poznamka ? [["Poznámka", poznamka] as [string, string]] : []),
    ["Odstoupení přijato", kdyText],
  ];
  const tabulka = radky
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6B6B6B;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#2b2b2b">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const textRadky = radky.map(([k, v]) => `${k}: ${v}`).join("\n");

  const obal = (obsah: string) => `<!doctype html><html lang="cs"><body style="margin:0;background:#FAF7F2;font-family:Georgia,serif">
<div style="max-width:560px;margin:0 auto;padding:32px 24px;border-top:2px solid #C9A96E">
${obsah}
<p style="font-size:12px;color:#6B6B6B;margin-top:36px;border-top:1px solid #EDE8E0;padding-top:16px">freli s.r.o. · Jimlín 230, 440 01 Jimlín · IČ 03927385 · matuskova@freli.cz</p>
</div></body></html>`;

  const proZakaznici = obal(`<h1 style="font-weight:normal;color:#1f2a4a;font-size:24px">Potvrzení přijetí odstoupení od smlouvy</h1>
<p style="color:#2b2b2b;line-height:1.6">Dobrý den, potvrzujeme, že jsme přijali Vaše odstoupení od smlouvy s tímto obsahem:</p>
<table style="font-size:14px;border-collapse:collapse;margin:16px 0">${tabulka}</table>
<p style="color:#2b2b2b;line-height:1.6">Jestli Vám vzniká nárok na vrácení ceny, vrátíme ji do 14 dnů od přijetí odstoupení, stejným způsobem, jakým proběhla platba, nebo na uvedený účet. Kdy právo odstoupit trvá, popisuje článek VII <a href="https://www.jarkamatuskova.cz/obchodni-podminky" style="color:#A07840">obchodních podmínek</a>. Ozveme se Vám.</p>
<p style="color:#2b2b2b">Jarka Matušková</p>`);

  const ok = await poslat(klic, {
    from: OD,
    to: [email],
    reply_to: JARKA,
    subject: "Potvrzení přijetí odstoupení od smlouvy",
    html: proZakaznici,
    text: `Potvrzení přijetí odstoupení od smlouvy\n\nPotvrzujeme, že jsme přijali Vaše odstoupení od smlouvy s tímto obsahem:\n\n${textRadky}\n\nfreli s.r.o., Jimlín 230, 440 01 Jimlín, IČ 03927385, matuskova@freli.cz`,
  });
  if (!ok) {
    return NextResponse.json({ error: "Odstoupení se nepodařilo odeslat. Zkuste to prosím znovu, nebo napište na matuskova@freli.cz." }, { status: 502 });
  }

  // Kopie Jarce. Když neodejde, zákaznice potvrzení už má, takže jen zapíšeme do logu.
  const kopie = await poslat(klic, {
    from: OD,
    to: [JARKA],
    reply_to: email,
    subject: `Odstoupení od smlouvy: ${jmeno} (${produkt})`,
    html: obal(`<h1 style="font-weight:normal;color:#1f2a4a;font-size:22px">Přišlo odstoupení od smlouvy</h1><table style="font-size:14px;border-collapse:collapse;margin:16px 0">${tabulka}</table><p style="color:#2b2b2b">Zákaznici odešlo potvrzení. Vrácení ceny do 14 dnů, pokud nárok trvá (čl. VII obchodních podmínek).</p>`),
    text: `Přišlo odstoupení od smlouvy\n\n${textRadky}`,
  });
  if (!kopie) console.error("[odstoupeni] kopie Jarce neodešla:", textRadky);

  return NextResponse.json({ ok: true, kdy: kdyText });
}
