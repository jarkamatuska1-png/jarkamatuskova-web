import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import OdstoupeniFormular from "@/components/OdstoupeniFormular";

export const metadata = {
  title: "Odstoupit od smlouvy | Jarka Matušková",
  description: "Odstoupení od smlouvy online — freli s.r.o. Vyplníte, potvrdíte a hned dostanete potvrzení e-mailem.",
};

// Vzor podle přílohy nařízení vlády č. 363/2013 Sb., upravený pro digitální obsah (30. 11. 2026).
export default function OdstoupeniPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-28 min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            href="/obchodni-podminky"
            className="inline-block text-xs tracking-[0.2em] uppercase text-[var(--muted)] hover:text-[var(--gold)] transition-colors mb-12"
          >
            ← Zpět na obchodní podmínky
          </Link>

          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-5">Právní informace</p>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--foreground)] leading-tight mb-10">
            Odstoupení<br />
            <span className="text-[var(--gold)]">od smlouvy</span>
          </h1>

          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-[var(--gold-light)]" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[var(--gold)]" />
            <div className="flex-1 h-px bg-[var(--gold-light)]" />
          </div>

          <article className="prose prose-sm max-w-none text-[var(--muted)] leading-relaxed font-light space-y-6 text-[1.05rem]">
            <p>
              Chcete-li odstoupit od smlouvy uzavřené na tomto webu nebo přes naši objednávku, stačí tlačítko níže.
              Vyplníte pár údajů, odstoupení potvrdíte a hned Vám e-mailem přijde potvrzení s jeho obsahem, datem a časem.
            </p>
            <div className="not-prose py-2">
              <OdstoupeniFormular />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-8">Vzorový formulář (k tisku)</h2>
            <p>
              Tento formulář vyplňte a pošlete jen v případě, že chcete odstoupit od smlouvy jinak než tlačítkem výše. Nemusíte ho použít,
              stačí jakékoli jednoznačné prohlášení zaslané na{" "}
              <a href="mailto:matuskova@freli.cz" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">matuskova@freli.cz</a>.
              Kdy právo odstoupit trvá a kdy zaniká, popisuje článek VII{" "}
              <Link href="/obchodni-podminky" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">obchodních podmínek</Link>.
            </p>

            <div className="border border-[var(--cream-dark)] p-6 md:p-8 space-y-4 text-[var(--foreground)]">
              <h2 className="font-heading text-2xl font-semibold">Oznámení o odstoupení od smlouvy</h2>
              <p>
                <strong className="font-medium">Adresát:</strong> freli s.r.o., IČ: 03927385, Jimlín 230, 440 01 Jimlín,
                e-mail: matuskova@freli.cz
              </p>
              <p>Oznamuji, že tímto odstupuji od smlouvy o dodání tohoto digitálního obsahu:</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Název produktu:</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Datum objednání:</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Číslo objednávky nebo faktury (pokud ho máte):</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Jméno a příjmení:</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">E-mail použitý při nákupu:</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Adresa:</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Číslo účtu pro vrácení peněz (nepovinné):</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Datum:</p>
              <p className="border-b border-dotted border-[var(--muted)] pb-1">Podpis (jen při zaslání v papírové podobě):</p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
