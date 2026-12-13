/* MTE (MPC-MTE): Moderní technologie elektronických obvodů a systémů, FEKT VUT.
   Kapitoly jako na původní stránce: 1 = deset státnicových témat (1.1–1.10), 2 = další látka ke zkoušce a zápočtu
   (2.1–2.7), 3 = výpočty ze cvičení (3.1–3.10).
   Ke každému tématu: Pochopit (výklad z přednášek a laboratoří, obrázky v textu), Zkouška (kvíz
   zakončený státnicovou otázkou s osnovou); kartičky na stránce Kartičky. Převedeno z původní samostatné stránky MTE. */
window.SUBJECT = {
  title: "MTE · studijní materiál",
  brand: "MTE · sbírka",
  sub: "Moderní technologie el. obvodů a systémů · 17 témat · 139 otázek · 74 kartiček",
  chapters: [
    ["1", "1 · 10 státnicových témat"],
    ["2", "2 · Další látka ke zkoušce"],
    ["3", "3 · Výpočty ze cvičení"]
  ],
  files: ["vysvetleni.js", "temata.js", "vypocty.js", "karticky.js", "vzorce.js", "tahak.js", "kalkulacky.js"]
};
/* Témata MTE jsou jen výběr z možností, Procvičit by byl stejný test po jedné otázce: u nich (mají Pochopit) se skryje,
   pokud zrovna není zapnutý (přechod z Procvičit u výpočtu).
   Výpočty 3.1–3.10 Pochopit nemají, Procvičit jim zůstane. */
document.head.insertAdjacentHTML("beforeend", '<style>.seg:has([data-mode="learn"]) [data-mode="practice"][aria-pressed="false"] { display: none; }</style>');
