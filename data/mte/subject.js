/* MTE (MPC-MTE): Moderní technologie elektronických obvodů a systémů, FEKT VUT.
   Kapitoly 1–10 = témata ke státní závěrečné zkoušce, A–G doplňkové kapitoly ke zkoušce a zápočtu, V = výpočty ze cvičení.
   Ke každému tématu: Pochopit (výklad z přednášek a laboratoří, obrázky v textu), Zkouška (kvíz
   zakončený státnicovou otázkou s osnovou); kartičky na stránce Kartičky. Převedeno z původní samostatné stránky MTE. */
window.SUBJECT = {
  title: "MTE · studijní materiál",
  brand: "MTE · sbírka",
  sub: "Moderní technologie el. obvodů a systémů · 17 témat · 139 otázek · 74 kartiček",
  chapters: [
    ["1", "1 · Pasty pro HIO"],
    ["2", "2 · Sítotisk a výpal"],
    ["3", "3 · Tlustovrstvé rezistory"],
    ["4", "4 · Tape casting, substráty"],
    ["5", "5 · Tenké × tlusté vrstvy"],
    ["6", "6 · Kontaktování čipů"],
    ["7", "7 · Leaching a IMC"],
    ["8", "8 · Pájení přetavením"],
    ["9", "9 · BGA a QFN"],
    ["10", "10 · Tepelný management"],
    ["A", "A · Úvod, substráty, pouzdření"],
    ["B", "B · Výroba čipů a waferů"],
    ["C", "C · LTCC, TPC, DBC"],
    ["D", "D · ESD a MSL"],
    ["E", "E · Jakost"],
    ["F", "F · Legislativa a ekologie"],
    ["G", "G · Návrh HIO a laboratoře"],
    ["V", "V · Výpočty ze cvičení"]
  ],
  files: ["vysvetleni.js", "temata.js", "vypocty.js", "karticky.js", "vzorce.js", "tahak.js"]
};
/* Témata MTE jsou jen výběr z možností, Procvičit by byl stejný test po jedné otázce: u nich (mají Pochopit) se skryje,
   pokud zrovna není zapnutý (přechod z Procvičit u výpočtu).
   Výpočty V1–V10 Pochopit nemají, Procvičit jim zůstane. */
document.head.insertAdjacentHTML("beforeend", '<style>.seg:has([data-mode="learn"]) [data-mode="practice"][aria-pressed="false"] { display: none; }</style>');
