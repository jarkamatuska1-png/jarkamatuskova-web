// Kurz Síla tvého života (2. krok cesty „Z popelky na královnu“).
// U dalšího běhu stačí přepsat tenhle soubor. Fakta: jih-core/z-popelky-na-kralovnu.md.
export const KURZ = {
  obdobi: "1.–7. února 2027",
  cena: "2 900 Kč",
  // Přihlášky se otevírají s webinářem a zavírají o půlnoci z 27. na 28. ledna (český čas).
  otevreniOd: "2027-01-20T19:00:00+01:00",
  otevreniDo: "2027-01-28T00:00:00+01:00",
} as const;

export const KONTAKT = "matuskova@freli.cz";

// Objednávkový formulář SimpleShopu (freli s.r.o.). Doplnit před otevřením přihlášek.
// Dokud je null, tlačítko v době přihlášek otevře e-mail Jarce.
export const OBJEDNAVKA_URL: string | null = null;

export type Stav = "pred" | "otevreno" | "zavreno";

export function stavPrihlasek(ted: Date): Stav {
  if (ted < new Date(KURZ.otevreniOd)) return "pred";
  if (ted < new Date(KURZ.otevreniDo)) return "otevreno";
  return "zavreno";
}

export const DNY = [
  { den: "pondělí 1. 2.", nazev: "Mapa tvých vět", text: "Projdeme tvůj dům pokoj po pokoji. Uvidíš, kde všude v něm mluví cizí věta." },
  { den: "úterý 2. 2.", nazev: "Kořeny", text: "Zjistíš, odkud ta tvoje věta přišla a před čím tě kdysi chránila." },
  { den: "středa 3. 2.", nazev: "Dopad", text: "Podíváš se, co tě stála. Bez výčitek, jako na účtenku z obchodu." },
  { den: "čtvrtek 4. 2.", nazev: "Vrátit, co nepatří", text: "Napíšeš dopis, který nikdy neodešleš, a svlékneš kabát, který byl šitý na někoho jiného." },
  { den: "pátek 5. 2.", nazev: "Tvoje vlastní věta", text: "Nedám ti ji já. Najdeš ji ve svém životě, protože už tam je." },
  { den: "sobota 6. 2.", nazev: "Tělo", text: "Poznáš, kdy tě stará věta zase ohýbá. A jak se v klidu narovnat." },
  { den: "neděle 7. 2.", nazev: "Na vlastních nohou", text: "Napíšeš si svoje tři pravidla. Podle nich se bude ve tvém domě žít." },
] as const;

export const CO_DOSTANES = [
  { nazev: "Sedm rán se mnou", text: "Každý den v 7:00 ti přijde e-mailem video na 15 až 20 minut, pracovní list a jeden malý krok. Pustíš si ho, kdy se ti to hodí." },
  { nazev: "Dvě živá setkání na Zoomu", text: "V pondělí 1. února v 19:00 začneme (60 minut) a v neděli 7. února v 19:00 to spolu uzavřeme (90 minut). Obě nahrávám a záznam ti pošlu." },
  { nazev: "Uzavřenou skupinu žen", text: "Je na Facebooku a jen pro tenhle kurz. Každý den ti v ní odpovídám. Psát můžeš, nemusíš." },
  { nazev: "Certifikát „Stojím na vlastních nohou“", text: "Dostaneš ho v neděli na závěr. Na památku toho, co jsi za ten týden udělala." },
] as const;

export const OTAZKY = [
  { otazka: "Co když na to nebudu mít čas?", odpoved: "Na každý den ti stačí půl hodiny, klidně až večer. A když jeden den vynecháš, nic se neděje. Vrátíš se tam, kde jsi skončila." },
  { otazka: "Už jsem toho zkoušela tolik. Proč by tohle mělo být jiné?", odpoved: "Protože tě tu nikdo nebude opravovat. Nejsi rozbitá. Podíváš se, odkud tvoje věty pocházejí a čí hlas v tobě mluví. A když to jednou uvidíš, už to nejde neuvidět." },
  { otazka: "Je to pro mě, i když jsem nebyla ve výzvě ani na webináři?", odpoved: "Ano. Kurz je samostatný a začneš ho tam, kde právě stojíš." },
  { otazka: "Co když nemůžu na živé setkání?", odpoved: "Nevadí. Záznam ti přijde e-mailem ještě ten večer. Otázku mi můžeš napsat předem do skupiny a já na ni odpovím." },
  { otazka: "Jak dlouho budu mít kurz k dispozici?", odpoved: "Dva měsíce od konce kurzu, tedy do 7. dubna 2027. Můžeš se k videím, pracovním listům i záznamům z živých setkání v klidu vracet." },
  { otazka: "Co když nemám Facebook?", odpoved: "Videa, pracovní listy i odkazy na živá setkání chodí e-mailem, takže projdeš celý kurz i bez něj. Jen budeš bez povídání ve skupině." },
  { otazka: "Jak se platí?", odpoved: "Převodem nebo přes QR kód. Všechny údaje dostaneš hned po přihlášení. Cena 2 900 Kč je konečná, včetně DPH." },
  { otazka: "Nahrazuje kurz péči lékaře nebo psychologa?", odpoved: "Nenahrazuje. Jestli teď procházíš něčím hodně těžkým, buď prosím nejdřív ve spojení s odborníkem. Kurz ti neuteče." },
] as const;
