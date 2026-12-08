"use client";

import { useState } from "react";

const pole =
  "w-full border-b border-[var(--cream-dark)] bg-transparent py-2 text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:border-[var(--gold)] font-light text-base";
const stitek = "block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mt-5";
const tlacitkoTrida =
  "px-8 py-4 bg-[var(--gold)] text-white text-xs tracking-[0.3em] uppercase font-medium hover:bg-[var(--gold-dark)] transition-colors disabled:opacity-60";

type Stav = "zavreno" | "formular" | "odesilam" | "hotovo" | "chyba";

/** Tlačítko „Odstoupit od smlouvy“ → formulář → „Potvrdit odstoupení od smlouvy“ (§ 1830a OZ). */
export default function OdstoupeniFormular() {
  const [stav, setStav] = useState<Stav>("zavreno");
  const [chyba, setChyba] = useState("");
  const [kdy, setKdy] = useState("");
  const [f, setF] = useState({ jmeno: "", email: "", produkt: "", objednavka: "", ucet: "", poznamka: "", website: "" });
  const zmen = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  async function potvrdit(e: React.FormEvent) {
    e.preventDefault();
    setStav("odesilam");
    setChyba("");
    try {
      const res = await fetch("/api/odstoupeni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data: { ok?: boolean; kdy?: string; error?: string } = await res.json();
      if (!res.ok || !data.ok) {
        setChyba(data.error ?? "Odstoupení se nepodařilo odeslat. Zkuste to prosím znovu.");
        setStav("chyba");
        return;
      }
      setKdy(data.kdy ?? "");
      setStav("hotovo");
    } catch {
      setChyba("Odstoupení se nepodařilo odeslat. Zkuste to prosím znovu, nebo napište na matuskova@freli.cz.");
      setStav("chyba");
    }
  }

  if (stav === "zavreno") {
    return (
      <button type="button" onClick={() => setStav("formular")} className={tlacitkoTrida}>
        Odstoupit od smlouvy
      </button>
    );
  }

  if (stav === "hotovo") {
    return (
      <div className="border border-[var(--gold-light)] bg-[var(--cream)] p-6 md:p-8 text-[var(--foreground)] space-y-3">
        <h2 className="font-heading text-2xl font-semibold">Odstoupení jsme přijali</h2>
        <p className="font-light">
          Přijato {kdy}. Potvrzení s obsahem odstoupení, datem a časem jsme Vám právě poslali na <strong className="font-medium">{f.email}</strong>.
          Když ho do pár minut nenajdete (ani ve spamu), napište prosím na matuskova@freli.cz.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={potvrdit} className="border border-[var(--cream-dark)] p-6 md:p-8 text-[var(--foreground)]">
      <h2 className="font-heading text-2xl font-semibold">Odstoupení od smlouvy</h2>
      <p className="font-light text-[var(--muted)] mt-2">
        Prodávající: freli s.r.o., IČ 03927385, Jimlín 230, 440 01 Jimlín. Pole s hvězdičkou jsou povinná.
      </p>
      <input
        type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
        value={f.website} onChange={zmen("website")}
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
      />
      <label className={stitek} htmlFor="o-jmeno">Jméno a příjmení *</label>
      <input id="o-jmeno" required maxLength={120} autoComplete="name" value={f.jmeno} onChange={zmen("jmeno")} className={pole} />
      <label className={stitek} htmlFor="o-email">E-mail použitý při nákupu * (sem přijde potvrzení)</label>
      <input id="o-email" type="email" required maxLength={254} autoComplete="email" value={f.email} onChange={zmen("email")} className={pole} />
      <label className={stitek} htmlFor="o-produkt">Produkt nebo kurz *</label>
      <input id="o-produkt" required maxLength={200} placeholder="např. Tvoje kancelář s Claudem" value={f.produkt} onChange={zmen("produkt")} className={pole} />
      <label className={stitek} htmlFor="o-objednavka">Číslo objednávky nebo datum nákupu *</label>
      <input id="o-objednavka" required maxLength={120} value={f.objednavka} onChange={zmen("objednavka")} className={pole} />
      <label className={stitek} htmlFor="o-ucet">Číslo účtu pro vrácení peněz (nepovinné)</label>
      <input id="o-ucet" maxLength={60} value={f.ucet} onChange={zmen("ucet")} className={pole} />
      <label className={stitek} htmlFor="o-poznamka">Poznámka (nepovinné)</label>
      <textarea id="o-poznamka" maxLength={2000} rows={3} value={f.poznamka} onChange={zmen("poznamka")} className={pole} />
      {stav === "chyba" && <p className="text-red-600 text-sm font-light mt-5">{chyba}</p>}
      <div className="mt-8">
        <button type="submit" disabled={stav === "odesilam"} className={tlacitkoTrida}>
          {stav === "odesilam" ? "Odesílám…" : "Potvrdit odstoupení od smlouvy"}
        </button>
      </div>
      <p className="text-xs text-[var(--muted)] font-light mt-4 leading-relaxed">
        Údaje použijeme jen k vyřízení odstoupení (viz <a href="/gdpr" className="underline">ochrana osobních údajů</a>).
      </p>
    </form>
  );
}
