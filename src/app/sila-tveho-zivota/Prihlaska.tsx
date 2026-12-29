import Link from "next/link";
import CekaciListina from "@/components/CekaciListina";
import { KURZ, KONTAKT, OBJEDNAVKA_URL, type Stav } from "./kurz";

const TEXTY: Record<Stav, { stitek: string; text: string }> = {
  pred: {
    stitek: "Přihlášky od 20. ledna",
    text: "Dveře otevřu ve středu 20. ledna a nechám je otevřené do středy 27. ledna. Nech mi tu e-mail a dám ti vědět jako první.",
  },
  otevreno: {
    stitek: "Přihlášky do středy 27. ledna",
    text: "Dveře jsou otevřené do středy 27. ledna o půlnoci. V pondělí 1. února začínáme.",
  },
  zavreno: {
    stitek: "Tenhle běh už je zavřený",
    text: "Přihlášky na únorový týden už jsem zavřela. Nech mi tu e-mail a napíšu ti, až dveře otevřu znovu.",
  },
};

export default function Prihlaska({ stav }: { stav: Stav }) {
  // Pojistka: kdyby v den otevření chyběl odkaz na SimpleShop, přihláška jde e-mailem.
  const objednavka =
    stav === "otevreno" ? (OBJEDNAVKA_URL ?? `mailto:${KONTAKT}?subject=${encodeURIComponent("Chci do kurzu Síla tvého života")}`) : null;

  return (
    <div id="prihlaska" className="border border-[var(--cream-dark)] bg-white p-8 md:p-10 scroll-mt-28">
      <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--gold-dark)] mb-4">{TEXTY[stav].stitek}</p>
      <p className="font-heading text-4xl text-[var(--foreground)]">{KURZ.cena}</p>
      <p className="text-[var(--muted)] text-sm font-light mt-1 mb-5">včetně DPH, celý týden {KURZ.obdobi}</p>
      <p className="text-[var(--foreground)] font-light leading-relaxed text-[16px]">{TEXTY[stav].text}</p>
      {stav !== "zavreno" && (
        <p className="text-[var(--foreground)] font-light leading-relaxed text-[16px] mt-4 pt-4 border-t border-[var(--cream-dark)]">
          <strong className="font-medium">Prvních osm přihlášených</strong> dostane po kurzu
          15minutový osobní hovor se mnou.
        </p>
      )}
      {objednavka ? (
        <>
          <a
            href={objednavka}
            className="block text-center mt-7 px-10 py-4 bg-[var(--gold)] text-white text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[var(--gold-dark)] transition-colors"
          >
            Chci do kurzu
          </a>
          <p className="text-[var(--muted)] text-xs font-light mt-5 leading-relaxed">
            Prodává freli s.r.o., IČO 03927385. Platí{" "}
            <Link href="/obchodni-podminky" className="underline">obchodní podmínky</Link> včetně práva{" "}
            <Link href="/odstoupeni-od-smlouvy" className="underline">odstoupit od smlouvy</Link>.
          </p>
        </>
      ) : (
        <CekaciListina etapa="narovnani" tlacitko="Chci vědět první" nazev="Síla tvého života" rovnouOtevrena />
      )}
    </div>
  );
}
