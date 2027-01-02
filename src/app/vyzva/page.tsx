import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VyzvaForm from "./VyzvaForm";
import { VYZVA, DNY } from "./termin";
import { WEBINAR } from "@/app/webinar/termin";

// Lednová výzva zdarma „7 dní z popela“. Šíří se všude od 14. 12. 2026 (jeden odkaz
// pro všechny kanály, plán: jih-core/z-popelky/kampan-leden-2027-HLAVNI.md).
// Webinář 20. 1. je finále výzvy; /webinar zůstává pro ty, kdo přijdou rovnou na něj.
const TITLE = `Výzva zdarma: ${VYZVA.nazev}. ${VYZVA.podtitul} | Jarka Matušková`;
const DESCRIPTION = `Sedm dní zdarma, ${VYZVA.obdobi}. Každý den krátké video, jeden malý úkol a jedna otázka. Finále: živý webinář ${WEBINAR.datum} v ${WEBINAR.cas}.`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.jarkamatuskova.cz/vyzva" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.jarkamatuskova.cz/vyzva",
    siteName: "Jarka Matušková",
    locale: "cs_CZ",
    type: "website",
    images: [{ url: "/images/webinar-og.jpg", width: 1200, height: 630, alt: `${VYZVA.nazev}: ${VYZVA.podtitul}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/webinar-og.jpg"],
  },
};

export default function VyzvaPage() {
  return (
    <>
      <Nav />
      <main className="bg-white">
        <section className="pt-32 md:pt-36 pb-24 bg-[var(--cream)]">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-5 leading-relaxed">
                Výzva zdarma · {VYZVA.obdobi} · e-mailem nebo ve skupině na Facebooku
              </p>
              <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--foreground)] leading-tight mb-8">
                {VYZVA.nazev}.{" "}
                <span className="italic text-[var(--gold)]">{VYZVA.podtitul}</span>.
              </h1>
              <div className="space-y-5 text-[var(--muted)] leading-relaxed font-light text-[16px] max-w-md">
                <p>Říkáš ano, a uvnitř křičíš ne?</p>
                <p>
                  Celý rok jsi skládala život ostatním. Uvařit, vyzvednout,
                  zavolat, usmát se, nic nechtít. A ten tvůj zůstal někde dole,
                  zasunutý pod popelem.
                </p>
                <p>
                  Na začátku nového roku ti nabízím sedm dní jen pro tebe. Každý
                  den krátké video, jeden malý úkol a jedna otázka. Žádné velké
                  předsevzetí, které v únoru vzdáš.
                </p>
                <p>
                  Sedm malých kroků od popela ke královně. Ve skupině žen, které
                  jdou stejnou cestou.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-10">
              <div className="flex flex-col items-center gap-6">
                <Image
                  src="/images/jarka-portret.jpg"
                  alt="Jarka Matušková"
                  width={886}
                  height={886}
                  priority
                  className="w-full max-w-[220px] md:max-w-[280px] h-auto"
                />
                <p className="text-[var(--muted)] leading-relaxed font-light text-[16px] text-center max-w-md">
                  Jsem Jarka Matušková, autorka metody JIH®. Patnáct let provázím
                  ženy, které se samy sobě někde cestou ztratily.
                </p>
              </div>
              <VyzvaForm />
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-6">
            <p className="text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] text-center mb-12">
              Tvých sedm dní
            </p>
            <ol className="space-y-6">
              {DNY.map((d, i) => (
                <li key={d.den} className="flex items-baseline gap-6 border-b border-[var(--cream-dark)] pb-6">
                  <span className="font-heading text-sm text-[var(--gold)] w-8 shrink-0">{i + 1}.</span>
                  <span className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)]">{d.den}</span>
                    <span className="font-heading text-xl text-[var(--foreground)]">{d.nazev}</span>
                    <span className="text-[var(--muted)] font-light leading-relaxed text-[16px]">{d.text}</span>
                  </span>
                </li>
              ))}
              <li className="flex items-baseline gap-6 pb-2">
                <span className="font-heading text-sm text-[var(--gold)] w-8 shrink-0">★</span>
                <span className="flex flex-col gap-1">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)]">
                    {WEBINAR.datum} · {WEBINAR.cas} · živě na Zoomu
                  </span>
                  <span className="font-heading text-xl text-[var(--foreground)]">Finále: živý webinář</span>
                  <span className="text-[var(--muted)] font-light leading-relaxed text-[16px]">
                    Můj příběh bez přikrášlení a proč se ti některé věci dějí, i když
                    na sobě pracuješ. Odkaz ti přijde e-mailem.
                  </span>
                </span>
              </li>
            </ol>
          </div>
        </section>

        <section className="py-24 bg-[var(--cream)]">
          <div className="max-w-2xl mx-auto px-6">
            <p className="text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] text-center mb-10">
              Jak to bude probíhat
            </p>
            <div className="space-y-5 text-[var(--muted)] leading-relaxed font-light text-[16px]">
              <p>
                Po přihlášení ti přijde e-mail s odkazem do uzavřené skupiny na
                Facebooku. Tam se každé ráno objeví video dne. Stejné video ti
                pošlu i e-mailem, kdybys na Facebook nechodila.
              </p>
              <p>
                Na úkol ti stačí deset minut. Do skupiny můžeš napsat, co se
                v tobě pohnulo. Nemusíš ale nic. Stačí, že se díváš.
              </p>
              <p>
                Výzva je zdarma celá. Na webináři ti pak řeknu i o kurzu, který na
                ni navazuje. Jestli půjdeš dál, je na tobě.
              </p>
            </div>
            <p className="font-heading text-2xl md:text-3xl text-[var(--foreground)] text-center leading-snug mt-16">
              Utři si tvář od popela.{" "}
              <span className="italic text-[var(--gold)]">Ten rok je tvůj</span>.
            </p>
            <p className="font-heading italic text-2xl text-[var(--gold)] text-center mt-6">
              Jarka
            </p>
            <div className="text-center mt-12">
              <a
                href="#prihlaska"
                className="inline-block px-10 py-4 bg-[var(--gold)] text-white text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[var(--gold-dark)] transition-colors"
              >
                Jdu do toho
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
