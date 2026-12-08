import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Obchodní podmínky | Jarka Matušková",
  description: "Obchodní podmínky pro poskytování digitálního obsahu — online kurzy, webináře, e-booky.",
  robots: { index: false, follow: false },
};

export default function ObchodniPodminkyPage() {
  return (
    <>
      <Nav />
      <main className="pt-32 pb-28 min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            href="/"
            className="inline-block text-xs tracking-[0.2em] uppercase text-[var(--muted)] hover:text-[var(--gold)] transition-colors mb-12"
          >
            ← Zpět na hlavní stránku
          </Link>

          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-5">Právní informace</p>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-[var(--foreground)] leading-tight mb-10">
            Obchodní<br />
            <span className="text-[var(--gold)]">podmínky</span>
          </h1>

          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-[var(--gold-light)]" />
            <div className="w-1.5 h-1.5 rotate-45 bg-[var(--gold)]" />
            <div className="flex-1 h-px bg-[var(--gold-light)]" />
          </div>

          <article className="prose prose-sm max-w-none text-[var(--muted)] leading-relaxed font-light space-y-6 text-[1.05rem]">
            <p>Obchodní podmínky pro poskytování digitálního obsahu — online kurzů, webinářů, e-booků a jiných produktů s digitálním obsahem přes webové rozhraní www.jarkamatuskova.cz.</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">I. Důležité pojmy</h2>
            <ul className="space-y-3 list-none pl-0">
              <li><strong className="text-[var(--foreground)] font-medium">Poskytovatel:</strong> freli s.r.o., IČ: 03927385, DIČ: CZ03927385, zapsaná v obchodním rejstříku vedeném Krajským soudem v Ústí nad Labem, oddíl C, vložka 41888, sídlo: Jimlín 230, 440 01 Jimlín, tel.: +420 774 420 251, e-mail: matuskova@freli.cz</li>
              <li><strong className="text-[var(--foreground)] font-medium">Uživatel:</strong> Ten, kdo uzavře s Poskytovatelem Smlouvu ohledně Produktu. Může být podnikatel nebo Spotřebitel.</li>
              <li><strong className="text-[var(--foreground)] font-medium">Produkt:</strong> Online kurz, webinář, e-book nebo jiný produkt s digitálním obsahem, který je předmětem Smlouvy.</li>
              <li><strong className="text-[var(--foreground)] font-medium">Smlouva:</strong> Smlouva o poskytování digitálního obsahu uzavíraná mezi Poskytovatelem a Uživatelem. Tvoří ji Objednávka, potvrzení Objednávky a tyto OP.</li>
            </ul>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">II. Odpovědnost</h2>
            <p>Jako Uživatel berete na vědomí, že digitální obsah Produktů užíváte na vlastní riziko a že závisí pouze na Vás, jakým způsobem informace využijete a jakých výsledků dosáhnete. Poskytovatel neodpovídá za výsledky Uživatele v souvislosti s užíváním Produktu. Digitální obsah Produktů nenahrazuje zdravotní péči.</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">III. Objednávka a uzavření smlouvy</h2>
            <p>Produkt se objednává přes webové rozhraní odesláním řádně vyplněného elektronického objednávkového formuláře. Před odesláním lze zkontrolovat a změnit vyplněné údaje. Stisknutím tlačítka „Objednávka zavazující k platbě" je objednávka odeslána a smlouva uzavřena. Potvrzení o uzavření smlouvy je zasláno e-mailem.</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">IV. Cena a způsob platby</h2>
            <p>Ceny jsou uvedeny na webu včetně DPH. Cenu lze uhradit:</p>
            <ul className="space-y-1 list-disc pl-5">
              <li>bankovním převodem na účet Poskytovatele</li>
              <li>online platebními kartami (VISA, MasterCard, Maestro)</li>
              <li>rychlým online převodem</li>
            </ul>
            <p>Online platby jsou zpracovávány přes platební bránu <strong className="text-[var(--foreground)] font-medium">Stripe Payments Europe, Limited</strong> (Irsko, č. IE513174). V případě platby na splátky se Uživatel zavazuje zaplatit všechny splátky.</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">V. Zpřístupnění digitálního obsahu</h2>
            <p>Online kurzy objednané od 30. 11. 2026 Poskytovatel zpřístupňuje v online Knihovně na adrese <a href="https://klub.jarkamatuskova.cz" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">klub.jarkamatuskova.cz</a>. E-booky, webináře a další digitální produkty Poskytovatel zpřístupňuje v Knihovně nebo zasláním odkazu či přílohy na e-mail uvedený v Objednávce. Způsob zpřístupnění je uveden v nabídce konkrétního Produktu.</p>
            <p>Do Knihovny se Uživatel přihlašuje jednorázovým kódem nebo odkazem zaslaným na e-mail uvedený v Objednávce. Podrobnosti o přihlášení a používání Knihovny stanoví <a href="https://klub.jarkamatuskova.cz/podminky" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">Podmínky užívání online Knihovny</a>.</p>
            <p>U digitálního obsahu zpřístupňovaného v Knihovně zřizuje Poskytovatel přístup ručně. Přístup zřídí do tří pracovních dnů od potvrzení úplné úhrady při online platbě nebo od připsání celé ceny na účet Poskytovatele při bankovním převodu. Má-li být obsah zpřístupněn Spotřebiteli před uplynutím zákonné lhůty pro odstoupení, vyžádá si Poskytovatel předem jeho výslovný souhlas podle článku VII. Pokud Spotřebitel tento souhlas neudělí, Poskytovatel obsah zpřístupní do tří pracovních dnů ode dne, kdy jsou splněny obě podmínky, tedy úplná úhrada ceny a uplynutí lhůty pro odstoupení od smlouvy.</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">VI. Autorská práva</h2>
            <p>Digitální obsah Produktu je autorským dílem Poskytovatele. Je zpřístupněn Uživateli pro jeho osobní potřebu. Bez předchozího výslovného písemného souhlasu Poskytovatele jej nelze dále šířit ani umožnit jeho užití dalším osobám. Porušení autorských práv je postižitelné dle autorského zákona a trestněprávních předpisů.</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">VII. Odstoupení od smlouvy a vrácení ceny</h2>
            <p>Spotřebitel může od smlouvy uzavřené online odstoupit do 14 dnů od jejího uzavření, pokud zákon nestanoví výjimku. Nejjednodušeji odstoupí online tlačítkem <Link href="/odstoupeni-od-smlouvy" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">Odstoupit od smlouvy</Link> (odkaz je i v patičce každé stránky): vyplní jméno, e-mail, produkt a číslo nebo datum objednávky a potvrdí tlačítkem „Potvrdit odstoupení od smlouvy“. Poskytovatel mu bez zbytečného odkladu e-mailem potvrdí přijetí odstoupení s jeho obsahem, datem a časem. Tlačítko je dostupné po celou dobu lhůty pro odstoupení. Odstoupit může také jakýmkoli jiným jednoznačným prohlášením, například e-mailem na <a href="mailto:matuskova@freli.cz" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">matuskova@freli.cz</a>, případně pomocí <Link href="/odstoupeni-od-smlouvy" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">vzorového formuláře</Link>.</p>
            <p>U digitálního obsahu dodávaného online zaniká právo odstoupit v této lhůtě jeho zpřístupněním, pokud Spotřebitel předem výslovně souhlasil se zpřístupněním před uplynutím lhůty, vzal na vědomí, že zpřístupněním ztrácí právo odstoupit, a Poskytovatel mu poskytl zákonem požadované potvrzení.</p>
            <p>Nárok na vrácení ceny z důvodu změny rozhodnutí nebo nevyužití zakoupeného Produktu nad rámec zákona nevzniká. Pokud Vám Produkt nesedne, napište nám na <a href="mailto:matuskova@freli.cz" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">matuskova@freli.cz</a> a Vaši situaci posoudíme individuálně. Zákonná práva Spotřebitele při vadném plnění tím zůstávají zachována.</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">VIII. Reklamace a mimosoudní řešení sporů</h2>
            <p>Reklamaci lze uplatnit na e-mailu <a href="mailto:matuskova@freli.cz" className="text-[var(--gold)] hover:text-[var(--gold-dark)]">matuskova@freli.cz</a>. Pro rychlejší dohledání objednávky může Uživatel uvést název Produktu, e-mail použitý při nákupu a popis potíží.</p>
            <p>Poskytovatel Spotřebiteli písemně potvrdí přijetí reklamace a následně ho informuje o způsobu jejího vyřízení. Reklamaci digitálního obsahu vyřídí v přiměřené době s ohledem na povahu obsahu a účel, pro který si jej Spotřebitel pořídil.</p>
            <p>Pokud se spotřebitelský spor nepodaří vyřešit přímo s Poskytovatelem, může Spotřebitel podat návrh na mimosoudní řešení sporu u České obchodní inspekce (<a href="https://coi.gov.cz/mimosoudni-reseni-spotrebitelskych-sporu-adr/" className="text-[var(--gold)] hover:text-[var(--gold-dark)]" target="_blank" rel="noopener noreferrer">mimosoudní řešení spotřebitelských sporů u ČOI</a>).</p>

            <h2 className="font-heading text-2xl font-semibold text-[var(--foreground)] pt-6">IX. Závěrečná ustanovení</h2>
            <p>Toto znění obchodních podmínek je účinné od 1. 12. 2026 (předchozí znění platilo od 25. 5. 2018). Poskytovatel si vyhrazuje právo tyto podmínky měnit. Veškeré smluvní vztahy se řídí právním řádem České republiky. Případné spory budou řešeny příslušnými soudy ČR.</p>

            <p className="text-sm text-[var(--muted)]/60 pt-4">freli s.r.o., Jimlín 230, 440 01 Jimlín, IČ: 03927385</p>
          </article>

          <div className="mt-16 pt-10 border-t border-[var(--cream-dark)]">
            <Link
              href="/gdpr"
              className="inline-block text-xs tracking-[0.2em] uppercase text-[var(--gold)] border-b border-[var(--gold)] pb-0.5 hover:text-[var(--gold-dark)] hover:border-[var(--gold-dark)] transition-colors"
            >
              Zásady ochrany osobních údajů →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
