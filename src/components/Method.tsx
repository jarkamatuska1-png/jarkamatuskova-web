import Link from "next/link";

// Čtyři kroky a texty podle Jarčina popisu metody (schválila 29. 11. 2026,
// jih-core/moje-cesta/web-jarkamatuskova-navrh-HLAVNI.md).
const pillars = [
  {
    number: "01",
    title: "Hledám začátek",
    description:
      "Nezačínám uprostřed. Hledám začátek příběhu, protože právě tam to celé vzniklo.",
  },
  {
    number: "02",
    title: "Pojmenuju, co vnímám",
    description:
      "Z tvé energie vnímám, kde začal tvůj problém nebo to, co tě tíží. Začátek může ležet hluboko v minulosti, v tom, co žiješ teď, i v tom, co tě teprve čeká. Jdu tam, kde je.",
  },
  {
    number: "03",
    title: "Čistá energie",
    description:
      "Jakmile pojmenuju, co vnímám, nahradí to čistá energie a vznikne místo pro nové nastavení. Boží silou se uvolní to, co ti bránilo žít v dostatku.",
  },
  {
    number: "04",
    title: "Tvoje JO AHA",
    description:
      "Pracuju já. Ty nemusíš nic znovu prožívat a nebolí to. Jsi u toho kvůli svému JO AHA, té chvíli, kdy pochopíš.",
  },
];

export default function Method() {
  return (
    <section id="metoda-jih" className="py-28 bg-[var(--cream)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.4em] uppercase text-[var(--gold)] mb-5">
            Metoda
          </p>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-[var(--foreground)] mb-8">
            Co je <span className="text-[var(--gold)]">JIH®</span>
          </h2>
          <p className="text-lg text-[var(--muted)] max-w-2xl mx-auto leading-relaxed font-light">
            Metoda JIH® je způsob, jak objevit v&nbsp;sobě hlubokou pravdu
            a&nbsp;přijmout dostatek a&nbsp;prosperitu ve vztazích, v&nbsp;práci,
            v&nbsp;penězích i&nbsp;v&nbsp;péči o&nbsp;své tělo a&nbsp;zdraví.
          </p>
          <p className="text-base text-[var(--muted)] max-w-2xl mx-auto leading-relaxed font-light mt-6">
            JIH znamená <strong className="font-medium text-[var(--foreground)]">Jasné Informace Hned</strong>.
            Jasná informace od Boha pro ženu, která chce poznat sebe sama.
          </p>
          <h3 className="font-heading text-2xl md:text-3xl font-semibold text-[var(--foreground)] mt-16 italic">
            Jak metoda JIH® funguje
          </h3>
        </div>

        <div className="max-w-2xl mx-auto space-y-0 mb-20">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.number}
              className={`group flex gap-8 py-10 ${i < pillars.length - 1 ? "border-b border-[var(--cream-dark)]" : ""}`}
            >
              <p className="font-heading text-4xl font-semibold text-[var(--gold-light)] group-hover:text-[var(--gold)] transition-colors duration-300 leading-none pt-1 shrink-0 w-10 text-right">
                {pillar.number}
              </p>
              <div>
                <h3 className="font-heading text-2xl font-semibold text-[var(--foreground)] mb-3 italic">
                  {pillar.title}
                </h3>
                <p className="text-[var(--muted)] leading-relaxed font-light text-[15px]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/#osobni-vedeni"
            className="inline-block px-10 py-4 border border-[var(--gold)] text-[var(--gold)] text-xs tracking-[0.25em] uppercase font-medium hover:bg-[var(--gold)] hover:text-white transition-all duration-300"
          >
            Poznat osobní vedení
          </Link>
          <p className="text-[var(--muted)] text-sm font-light mt-8">
            Chceš jít cestou JIH® s někým blízko tebe?{" "}
            <a
              href="https://www.metodajih.cz/najit-specialistu"
              className="text-[var(--gold)] underline underline-offset-4 hover:text-[var(--foreground)] transition-colors"
            >
              Najdi si specialistku metody JIH® ve svém okolí
            </a>
          </p>
          <p className="text-[var(--muted)] text-sm font-light mt-4">
            Odkud se metoda vzala a co s ní jde odhalit?{" "}
            <Link
              href="/blog/tema/metoda-jih"
              className="text-[var(--gold)] underline underline-offset-4 hover:text-[var(--foreground)] transition-colors"
            >
              Moje texty o metodě JIH®
            </Link>
          </p>
          <p className="text-[var(--muted)] text-xs font-light max-w-xl mx-auto mt-10 leading-relaxed">
            Metoda JIH® je autorský seberozvojový přístup. Není zdravotní službou
            ani psychoterapií a&nbsp;péči lékaře nebo psychologa nenahrazuje.
            Interní certifikace JIH® není státní odborná kvalifikace.
          </p>
        </div>
      </div>
    </section>
  );
}
