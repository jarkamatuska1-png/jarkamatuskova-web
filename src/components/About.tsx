import Image from "next/image";

export default function About() {
  return (
    <section id="o-mne" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Horní část — text vlevo, malá fotka vpravo */}
        <div className="grid md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_380px] gap-16 items-start mb-20">

          {/* Text */}
          <div>
            <p className="text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] mb-6">
              O mně
            </p>
            <h2 className="font-heading text-5xl md:text-6xl font-semibold text-[var(--foreground)] leading-tight mb-10">
              Jsem Jarka<br />
              <span className="italic text-[var(--gold)]">Matušková</span>
            </h2>
            <div className="space-y-5 text-[var(--muted)] leading-relaxed font-light text-[15px] max-w-xl">
              <p>
                Jsem autorka metody JIH®. Patnáct let ji žiju a&nbsp;předávám dál.
                Víc než 150 lidí se s&nbsp;ní naučilo pracovat a&nbsp;60 z&nbsp;nich dnes
                provází další jako specialisté metody JIH®.
              </p>
              <p>
                Metodu jsem nevymyslela u&nbsp;stolu. Vznikla z&nbsp;toho, co jsem
                potřebovala sama. Zažila jsem, jak snadné je ztratit se a&nbsp;uvěřit
                verzi, kterou o&nbsp;tobě má někdo jiný. Proto vím, jak vypadá cesta
                zpátky.
              </p>
              <p>
                Nejdu před tebou. Jdu vedle tebe. Věřím v&nbsp;jednoduchost
                a&nbsp;v&nbsp;malé vědomé kroky, den za dnem.
              </p>
            </div>
          </div>

          {/* Malá elegantní fotka — diskrétní accent */}
          <div className="relative mt-8 md:mt-16">
            <div className="relative overflow-hidden aspect-[3/4]">
              <Image
                src="/images/jarka-jezero.jpg"
                alt="Jarka Matušková"
                fill
                className="object-cover object-top"
              />
            </div>
            {/* Zlatý dekorativní čtverec */}
            <div className="absolute -bottom-3 -left-3 w-16 h-16 border border-[var(--gold)] opacity-40 pointer-events-none" />
          </div>
        </div>

        {/* Spodní část — stats + zlatá linka */}
        <div className="border-t border-[var(--cream-dark)] pt-12 grid grid-cols-3 gap-6 text-center max-w-lg">
          <div>
            <p className="font-heading text-3xl font-semibold text-[var(--gold)]">15+</p>
            <p className="text-[10px] tracking-widest uppercase text-[var(--muted)] mt-2">let s metodou JIH®</p>
          </div>
          <div>
            <p className="font-heading text-3xl font-semibold text-[var(--gold)]">150+</p>
            <p className="text-[10px] tracking-widest uppercase text-[var(--muted)] mt-2">vyškolených</p>
          </div>
          <div>
            <p className="font-heading text-3xl font-semibold text-[var(--gold)]">60</p>
            <p className="text-[10px] tracking-widest uppercase text-[var(--muted)] mt-2">specialistů</p>
          </div>
        </div>

      </div>
    </section>
  );
}
