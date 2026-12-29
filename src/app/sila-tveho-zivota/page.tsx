import Image from "next/image";
import type { Metadata } from "next";
import { connection } from "next/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Prihlaska from "./Prihlaska";
import { CO_DOSTANES, DNY, KONTAKT, KURZ, OTAZKY, stavPrihlasek, type Stav } from "./kurz";

// Prodejní stránka kurzu Síla tvého života. Vedou na ni e-maily po webináři.
// Přihlášky se otevřou a zavřou samy podle data v kurz.ts.
const TITLE = "Síla tvého života: týden, po kterém stojíš na vlastních nohou | Jarka Matušková";
const DESCRIPTION = `Kurz s Jarkou Matuškovou, ${KURZ.obdobi}. Každé ráno video, pracovní list a jeden malý krok. Dvě živá setkání a skupina žen, které jdou stejnou cestou.`;
const URL_STRANKY = "https://www.jarkamatuskova.cz/sila-tveho-zivota";
const OBRAZEK = "/images/sila-tveho-zivota-og.jpg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL_STRANKY },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL_STRANKY,
    siteName: "Jarka Matušková",
    locale: "cs_CZ",
    type: "website",
    images: [{ url: OBRAZEK, width: 1200, height: 630, alt: "Kurz Síla tvého života s Jarkou Matuškovou" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OBRAZEK] },
};

const VETY = [
  "Nejdřív se najedí ostatní.",
  "Na tohle už jsi stará.",
  "Hlavně neutrácej za sebe.",
  "Já to zvládnu sama.",
];

const OHLASY = [
  {
    text: "Seberozvoji se věnuji už několik let, ale teprve v podání Jarušky se v tom cítím konečně dobře, přirozeně a svobodně.",
    jmeno: "Hanka",
    role: "podnikatelka",
  },
  {
    text: "Jarka mě naučila, jak věřit sama sobě. Díky ní jsem zjistila, že je v pořádku být citlivá a vnímavá k sobě i k druhým.",
    jmeno: "Alena",
    role: "kadeřnice",
  },
];

const STITEK = "text-[10px] tracking-[0.45em] uppercase text-[var(--gold-dark)] text-center mb-12";
const TEXT = "space-y-5 text-[var(--muted)] leading-relaxed font-light text-[16px] md:text-[17px]";
const TLACITKO =
  "inline-block px-10 py-4 bg-[var(--gold)] text-white text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[var(--gold-dark)] transition-colors";

// Mimo ostrý web jde každý stav prohlédnout předem: ?nahled=otevreno (nebo pred, zavreno).
function zjistiStav(nahled: string | string[] | undefined): Stav {
  const zkouska = process.env.VERCEL_ENV !== "production";
  if (zkouska && (nahled === "pred" || nahled === "otevreno" || nahled === "zavreno")) return nahled;
  return stavPrihlasek(new Date());
}

export default async function SilaTvehoZivotaPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await connection();
  const stav = zjistiStav((await searchParams).nahled);
  const vyzva = stav === "otevreno" ? "Chci do kurzu" : "Chci vědět první";

  return (
    <>
      <Nav />
      <main className="bg-white">
        <section className="pt-32 md:pt-36 pb-24 bg-[var(--cream)]">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold-dark)] mb-5 leading-relaxed">
                Kurz na jeden týden · {KURZ.obdobi} · online
              </p>
              <h1 className="font-heading text-5xl md:text-6xl font-semibold text-[var(--foreground)] leading-tight mb-8">
                Síla tvého <span className="italic text-[var(--gold)]">života</span>
              </h1>
              <p className="font-heading text-2xl md:text-3xl text-[var(--navy)] leading-snug mb-8 max-w-md">
                Přestaneš se hledat v minulosti a postavíš se na vlastní nohy.
              </p>
              <div className={`${TEXT} max-w-md`}>
                <p>„Hele, ty jsi pro mě moc hodná.“</p>
                <p>
                  Řekl mi to kluk, do kterého jsem byla zamilovaná. Odnesla jsem si
                  z toho, že být hodná nestačí. Tak jsem byla ještě hodnější.
                </p>
                <p>
                  Trvalo mi roky, než mi došlo, že nešlo o něj. Vzala jsem jeho větu
                  a udělala z ní sebe.
                </p>
              </div>
              <a href="#prihlaska" className={`${TLACITKO} mt-10 md:hidden`}>{vyzva}</a>
            </div>
            <div className="flex flex-col">
              <Image
                src="/images/jarka-zahrada.jpg"
                alt="Jarka Matušková sedí u stolu na zahradě"
                width={1122}
                height={1402}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="w-full h-auto aspect-[5/4] object-cover object-[50%_25%]"
              />
              <Prihlaska stav={stav} />
            </div>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[var(--navy)] text-center leading-tight mb-12">
              Čí věty slyšíš u sebe doma?
            </h2>
            <ul className="space-y-4 mb-12 text-center">
              {VETY.map((v) => (
                <li key={v} className="font-heading italic text-xl md:text-2xl text-[var(--gold-dark)]">„{v}“</li>
              ))}
            </ul>
            <div className={TEXT}>
              <p>
                Představ si svůj život jako dům. V každé místnosti visí nějaká věta.
                Nikdo ji tam nepověsil schválně. Jen ji tam pořád slyšíš.
              </p>
              <p>
                Chodíš kolem ní tak dlouho, že sis zvykla. Myslíš si, že je to ticho.
                Jenomže není.
              </p>
              <p>
                Některé z těch vět tě kdysi chránily. Dnes už podle nich žít nemusíš.
                Za jeden týden si svůj dům projdeš, cizí větu vrátíš a najdeš svoji.
              </p>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[var(--cream)]">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className={STITEK}>Tvých sedm dní</h2>
            <ol className="space-y-6">
              {DNY.map((d, i) => (
                <li key={d.den} className="flex items-baseline gap-6 border-b border-[var(--cream-dark)] pb-6">
                  <span className="font-heading text-sm text-[var(--gold-dark)] w-8 shrink-0">{i + 1}.</span>
                  <span className="flex flex-col gap-1">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)]">{d.den}</span>
                    <span className="font-heading text-xl text-[var(--foreground)]">{d.nazev}</span>
                    <span className="text-[var(--muted)] font-light leading-relaxed text-[16px]">{d.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className={STITEK}>Co všechno dostaneš</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {CO_DOSTANES.map((c) => (
                <div key={c.nazev} className="border border-[var(--cream-dark)] p-8">
                  <h3 className="font-heading text-xl font-semibold text-[var(--navy)] mb-3">{c.nazev}</h3>
                  <p className="text-[var(--muted)] font-light leading-relaxed text-[16px]">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-14">
              <a href="#prihlaska" className={TLACITKO}>{vyzva}</a>
            </div>
          </div>
        </section>

        <section className="py-24 bg-[var(--cream)]">
          <div className="max-w-2xl mx-auto px-6">
            <h2 className={STITEK}>Proč zrovna se mnou</h2>
            <div className={TEXT}>
              <p>
                Dlouhé roky jsem dělala všechno, co se mělo. Četla jsem knížky,
                odpouštěla, měnila myšlení. A stejné situace se mi vracely pořád dokola.
              </p>
              <p>
                Neznala jsem důvod, ale žila jsem dopad. Změnilo se to, až když jsem
                uviděla, podle čích vět vlastně žiju.
              </p>
              <p>
                Tu cestu jsem prošla celou a vznikla z ní Terapeutická metoda JIH®.
                Nebudu ti říkat, jak máš žít. Půjdu vedle tebe, a co v tvém domě platí,
                si napíšeš sama.
              </p>
            </div>
            <p className="font-heading italic text-2xl text-[var(--gold)] text-center mt-10">Jarka</p>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className={STITEK}>Co říkají ženy o práci se mnou</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {OHLASY.map((o) => (
                <figure key={o.jmeno} className="border border-[var(--cream-dark)] p-8">
                  <blockquote className="text-[var(--muted)] font-light leading-relaxed text-[16px]">„{o.text}“</blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-[var(--cream-dark)] font-heading font-semibold text-sm text-[var(--foreground)]">
                    {o.jmeno}, <span className="font-normal text-[var(--gold-dark)]">{o.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-[var(--cream)]">
          <div className="max-w-3xl mx-auto px-6">
            <h2 className={STITEK}>Na co se mě ptáte</h2>
            <div>
              {OTAZKY.map((o) => (
                <details key={o.otazka} className="group border-b border-[var(--cream-dark)]">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-baseline justify-between gap-6 py-6 font-heading text-lg md:text-xl text-[var(--foreground)]">
                    {o.otazka}
                    <span aria-hidden="true" className="text-[var(--gold-dark)] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="pb-6 text-[var(--muted)] font-light leading-relaxed text-[16px]">{o.odpoved}</p>
                </details>
              ))}
            </div>
            <p className="text-[var(--muted)] font-light leading-relaxed text-center mt-10">
              Máš jinou otázku? Napiš mi na{" "}
              <a href={`mailto:${KONTAKT}`} className="underline text-[var(--gold-dark)]">{KONTAKT}</a>.
            </p>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <p className="font-heading text-2xl md:text-3xl text-[var(--foreground)] leading-snug">
              Ne proto, abys byla vidět.{" "}
              <span className="block italic text-[var(--gold)]">Ale proto, abys viděla ty.</span>
            </p>
            <p className="text-[var(--muted)] font-light leading-relaxed mt-6">
              A jestli to teď není tvůj čas, je to v pořádku. Víš, kde mě najdeš.
            </p>
            <a href="#prihlaska" className={`${TLACITKO} mt-10`}>{vyzva}</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
