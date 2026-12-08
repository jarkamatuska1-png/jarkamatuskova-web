import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--cream)] border-t border-[var(--gold-light)] py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="font-heading text-base font-semibold tracking-[0.15em] uppercase text-[var(--gold)]">
            Jarka Matušková
          </p>
          {/* Na mobilu se čtyři odkazy vedle sebe nevešly a celý web se dal
              posunout do strany o 13 px. Proto se teď zalamují a mezera je menší. */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs tracking-[0.2em] uppercase">
            {[
              { label: "Facebook", href: "https://www.facebook.com/jarka.matuskova" },
              { label: "Instagram", href: "https://www.instagram.com/j_matuskova/" },
              { label: "YouTube", href: "https://www.youtube.com/channel/UCMi-vMNkT_TkU1LBcmLRqzw?view_as=subscriber" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/jarka-matuskova/" },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[var(--gold-light)] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <p>© {new Date().getFullYear()} Jarka Matušková. Všechna práva vyhrazena.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a href="mailto:matuskova@freli.cz" className="hover:text-[var(--gold)] transition-colors">
              matuskova@freli.cz
            </a>
            <span className="text-[var(--gold-light)]">·</span>
            <a href="tel:+420774420251" className="hover:text-[var(--gold)] transition-colors">
              +420 774 420 251
            </a>
            <span className="text-[var(--gold-light)]">·</span>
            <Link href="/gdpr" className="hover:text-[var(--gold)] transition-colors">
              GDPR
            </Link>
            <span className="text-[var(--gold-light)]">·</span>
            <Link href="/obchodni-podminky" className="hover:text-[var(--gold)] transition-colors">
              Obchodní podmínky
            </Link>
            <span className="text-[var(--gold-light)]">·</span>
            <Link href="/odstoupeni-od-smlouvy" className="hover:text-[var(--gold)] transition-colors">
              Odstoupit od smlouvy
            </Link>
            <span className="text-[var(--gold-light)]">·</span>
            <Link href="/podcasty" className="hover:text-[var(--gold)] transition-colors">
              Podcasty
            </Link>
            <span className="text-[var(--gold-light)]">·</span>
            <a href="https://www.metodajih.cz/najit-specialistu" className="hover:text-[var(--gold)] transition-colors">
              Specialistky metody JIH®
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
