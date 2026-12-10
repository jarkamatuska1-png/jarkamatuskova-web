// Lednová výzva „7 dní z popela“ (Jarka schválila 10. 12. 2026).
// Jedna přihláška = výzva i webinář: kontakt jde do seznamu výzvy (36, vítací e-mail
// s odkazem do FB skupiny) a zároveň do seznamu webináře (33, bez potvrzení webináře,
// připomínky webináře chodí přihlášeným na seznam 33).
// Texty stránky jsou přímo tady a v page.tsx (návrh 10. 12. 2026, Jarka je schvaluje v náhledu).
export const VYZVA = {
  nazev: "7 dní z popela",
  podtitul: "Začni rok 2027 jako královna",
  od: "úterý 12. ledna",
  do: "pondělí 18. ledna",
  obdobi: "12.–18. ledna 2027",
  stitek: "vyzva-2027-01",
  seznam: 36,
} as const;

export const DNY = [
  { den: "úterý 12. 1.", nazev: "Utři si tvář", text: "Kde dnes doopravdy stojíš. Bez přikrášlení, bez výčitek." },
  { den: "středa 13. 1.", nazev: "Čí hlas slyšíš", text: "Věty, které tě řídí, i když už dávno nejsou tvoje." },
  { den: "čtvrtek 14. 1.", nazev: "Co neseš za jiné", text: "Co ti nepatří a smíš to položit." },
  { den: "pátek 15. 1.", nazev: "Kde se ztrácíš", text: "Místa, kde říkáš ano, a uvnitř křičíš ne." },
  { den: "sobota 16. 1.", nazev: "Tvoje ne", text: "Hranice, za které se nemusíš omlouvat." },
  { den: "neděle 17. 1.", nazev: "Co chceš ty", text: "Přání, které jsi odkládala pro ostatní." },
  { den: "pondělí 18. 1.", nazev: "Narovnej se", text: "První krok královny do nového roku." },
] as const;
