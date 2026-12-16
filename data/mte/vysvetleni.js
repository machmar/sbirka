/* Pochopit: výklad každého tématu po oddílech, jak byl na původní stránce MTE (přednášky, laboratoře).
   Obrázky jsou přímo v textu (SVG), proto příklady nemají obrázek nahoře. Spojuje se přes id = num. */
(function () {
const R = String.raw;
window.NAI_EX = [

{
  id: "1.1",
  idea: R`Tlustovrstvá (TLV) struktura vzniká <b>aditivně</b> nanesením pasty (nejčastěji sítotiskem) a výpalem kolem <b>850 °C</b>; pasta je vícesložkový <b>tixotropní</b> systém.`,
  steps: [
    { t: "Co je tlustovrstvá pasta", h: [],
      x: R`<p>Tlustovrstvé struktury jsou vytvářeny <b>nanášením funkčních materiálů ve formě pasty na nosné substráty aditivním způsobem</b>. Charakteristickým znakem je <b>amorfní (heterogenní) struktura</b> vytvořená <b>nevakuovými</b> depozičními metodami (nejčastěji sítotiskem) a následným <b>výpalem kolem 850 °C</b>. Tloušťky vypálených vrstev jsou v řádu desítek µm – asi o dva řády více než u tenkých vrstev.</p>
  <ul>
    <li>Pasty (anglicky <i>inks</i>) se dodávají s definovanou <b>viskozitou</b>.</li>
    <li>Jde o systém <b>více složek</b> s různými chemickými a fyzikálními vlastnostmi.</li>
    <li>Jsou <b>tixotropní</b> – viskozita se mění v závislosti na mechanickém působení (při tisku pod těrkou klesá, po nanesení se opět zvýší → motiv se „nerozteče“).</li>
  </ul>
  <figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 250" role="img" aria-label="Složení TLV pasty">
    <g font-size="14">
      <rect x="30" y="40" width="420" height="56" fill="#2457d6" opacity=".85"/><text x="240" y="74" text-anchor="middle" style="fill:#fff" font-weight="700">FUNKČNÍ složka (kov / oxid / sklo)</text>
      <rect x="450" y="40" width="150" height="56" fill="#0f8f7a" opacity=".85"/><text x="525" y="74" text-anchor="middle" style="fill:#fff" font-weight="700">TAVIVO (frita)</text>
      <rect x="600" y="40" width="270" height="56" fill="#b86e00" opacity=".85"/><text x="735" y="74" text-anchor="middle" style="fill:#fff" font-weight="700">ORGANICKÉ VEHIKULUM</text>
      <text x="240" y="125" text-anchor="middle">určuje funkci vrstvy</text><text x="240" y="145" text-anchor="middle" style="fill:var(--muted)">prášek 1–10 µm (Ø ≈ 5 µm)</text>
      <text x="525" y="125" text-anchor="middle">adheze k substrátu</text><text x="525" y="145" text-anchor="middle" style="fill:var(--muted)">sklo 500–600 °C / oxidy</text>
      <text x="735" y="125" text-anchor="middle">tiskové vlastnosti</text><text x="735" y="145" text-anchor="middle" style="fill:var(--muted)">pojivo + ředidlo + modifikátory</text>
      <text x="450" y="195" text-anchor="middle" style="fill:var(--muted)">Po sušení (~150 °C) zmizí ředidla, při ~350 °C vyhoří pojivo, při ~850 °C se taví sklo a slinuje funkční složka.</text>
      <text x="450" y="222" text-anchor="middle" style="fill:var(--muted)">Poměr složek je ilustrativní – závisí na typu pasty (vodivé pasty mají vysoký podíl kovu).</text>
    </g>
  </svg>
  <figcaption>Tři základní skupiny složek TLV pasty</figcaption>
  </figure>` },
    { t: "Složky pasty podrobně", h: [],
      x: R`<h3>2.1 Funkční složka</h3>
  <table><tr><th>Typ vrstvy</th><th>Funkční složka</th><th>Poznámka</th></tr>
    <tr><td>Vodivé</td><td>kovy: Ag, Au, Pd/Ag, Pt/Ag, Pt/Pd/Ag, Pd/Au, Pt/Au, Cu, Ni, W, Mo</td><td>vodivé cesty, pájecí plošky, kontakty rezistorů, elektrody C</td></tr>
    <tr><td>Odporové</td><td>oxidy kovů: RuO₂, ruteničitany (Bi₂Ru₂O₇, Pb₂Ru₂O₆), IrO₂; dříve Pd/Ag</td><td>víc oxidu → nižší odpor na čtverec</td></tr>
    <tr><td>Dielektrické</td><td>skla, rekrystalizační skla, keramická plniva, BaTiO₃ (kondenzátory)</td><td>izolace křížení, kondenzátory, krycí vrstvy</td></tr>
    <tr><td>Speciální</td><td>termistorové, tenzometrické, vlhkostní, feromagnetické…</td><td>senzory</td></tr>
  </table>
  <ul>
    <li>Prášek o zrnitosti cca <b>1–10 µm</b> (udávaný střední průměr kolem 5 µm).</li>
    <li>Tvar částic (kuličky, vločky, oblé struktury; krystalické i amorfní) závisí na metodě přípravy prášku.</li>
    <li><b>Tvar, velikost a rozložení částic</b> jsou rozhodující pro parametry vypálené vrstvy (hustota slinutí, vodivost, rozlišení tisku).</li>
  </ul>
  <h3>2.2 Tavivová složka (vazba na substrát)</h3>
  <div class="cards">
    <div class="card"><h4>a) Skloviny (frity)</h4>
      <ul><li>nízkotavná skla, tavení cca <b>500–600 °C</b> (např. B₂O₃–SiO₂ + modifikátory PbO, Al₂O₃, Bi₂O₃, ZnO, BaO, CdO)</li>
      <li><b>chemická vazba</b> – sklo reaguje se sklovinou v substrátu; citlivější na mechanický stres</li>
      <li><b>fyzikální vazba</b> – sklo zateče do nerovností a „zakotví“; citlivější na tepelné cyklování</li>
      <li>celková adheze = součet obou</li>
      <li>Bi₂O₃ zlepšuje smáčení; nevýhoda: <b>vytlačování skla na povrch</b> → horší pájitelnost/bondování</li></ul></div>
    <div class="card"><h4>b) Oxidy kovů (bezfritové)</h4>
      <ul><li>CuO, CdO reagují s kyslíkem na povrchu substrátu → <b>oxidová (molekulární, chemická) vazba</b></li>
      <li>lepší adheze než fritové pasty</li>
      <li>výpal <b>950–1000 °C</b> → rychlé opotřebení pece, vyšší náklady</li></ul></div>
    <div class="card"><h4>c) Kombinace („mixed bonded“)</h4>
      <ul><li>ZnO, CaO reagují už při nižších teplotách (vazba slabší než CuO)</li>
      <li>menší množství skla než u fritových past</li>
      <li>výhody obou systémů při nižší teplotě výpalu</li>
      <li>vhodné pro <b>kontaktování mikrodrátkem</b> (čistý povrch bez skla)</li></ul></div>
  </div>
  <p>Pokud sklo není hlavní složkou, tvoří <b>matrici</b>, drží částice funkční složky v kontaktu a umožní jejich <b>sintraci</b> – vzniká množství 3D vodivých cestiček z jednoho konce motivu na druhý.</p>
  <h3>2.3 Pojivová (organická) složka</h3>
  <ul>
    <li>Tixotropní kapaliny se dvěma účely: <b>drží funkční a tavivovou složku v suspenzi</b> do výpalu a <b>propůjčují pastě tiskové vlastnosti</b>.</li>
    <li>Netěkavé organické látky – <b>ethylcelulóza, methylcelulóza</b>, akryláty – vyhoří kolem <b>350 °C</b>.</li>
    <li>Musí vyhořet <b>beze zbytku (uhlíku)</b> – zbytky by kontaminovaly vrstvu, zhoršily izolační odpor mezer apod.</li>
    <li>Pasty pro <b>ochrannou atmosféru (N₂, ppm O₂)</b> – pojivo nemůže vyhořet (chybí kyslík), musí se <b>beze zbytku odpařit/depolymerovat</b> (např. akryláty).</li>
  </ul>
  <h3>2.4 Rozpouštědla, ředidla a modifikátory</h3>
  <ul>
    <li>Organická pojiva jsou samotná příliš hustá → ředidla upravují finální <b>tiskové parametry</b> (viskozitu).</li>
    <li>Těkavá – odpařují se rychle <b>nad ~100 °C</b> (sušení). Typicky <b>terpineol</b>, <b>butylkarbitol</b>, složitější alkoholy.</li>
    <li>Požadován <b>velmi malý odpar při pokojové teplotě</b> – jinak pasta na sítu vysychá a mění viskozitu (doba zpracovatelnosti).</li>
    <li><b>Modifikátory</b>: změkčovadla/plastifikátory, povrchově aktivní látky (smáčedla), činidla upravující tixotropii.</li>
  </ul>` },
    { t: "Rozdělení TLV past", h: [],
      x: R`<div class="tbl"><table>
    <tr><th></th><th>Polymerní (PTF)</th><th>Vysokoteplotní – cermetové</th></tr>
    <tr><td>Zpracování</td><td>vytvrzení cca 120–200 °C, na vzduchu nebo v inertu</td><td>výpal ~850 °C (vzduch), Cu/Ni ~900 °C v N₂, W/Mo až 1600 °C v H₂</td></tr>
    <tr><td>Substráty</td><td>fólie, DPS, textil, plasty (flex. elektronika)</td><td>keramika (Al₂O₃, AlN), LTCC, sklo, kovy s izolací</td></tr>
    <tr><td>Vodiče</td><td>Ag, Au, uhlíkové; Cu, Ni (inert)</td><td>Ag, Au, Pd/Ag, Pt/Ag, Pd/Pt/Ag, Pd/Au; Cu, Ni, Mo (inert); W, Mo (H₂)</td></tr>
    <tr><td>Rezistory</td><td>uhlíkové</td><td>RuO₂, ruteničitany, iridiové, termistorové</td></tr>
    <tr><td>Dielektrika / senzory</td><td>polymerní dielektrika</td><td>skla, krycí glazury, tenzometrické, vlhkostní…</td></tr>
  </table></div>` },
    { t: "Vodivé pasty – materiály (doplněk z přednášky 2)", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Materiál</th><th>Výhody</th><th>Nevýhody / pozor</th></tr>
    <tr><td><b>Au</b></td><td>vysoká spolehlivost (vojenství, medicína), Au wire bonding, eutektické pájení AuSi</td><td>cena; s cínem tvoří křehké IMC, silný <b>leaching</b> (rozpustnost 15 hm.% v Sn při 250 °C); s Al <b>Kirkendallovy dutiny</b> (nad 170 °C)</td></tr>
    <tr><td><b>Ag</b></td><td>levné, velmi dobře vodivé a pájitelné</td><td><b>elektromigrace</b> (napětí + vlhkost), leaching (6 %)</td></tr>
    <tr><td><b>Pd/Ag, Pt/Ag</b></td><td>potlačení leachingu i elektromigrace → nejběžnější komerční pasty (typicky <b>4 díly Ag : 1 díl Pd</b>)</td><td>Pd zvyšuje cenu i odpor</td></tr>
    <tr><td><b>Cu</b></td><td>výborná pájitelnost, odolnost proti leachingu, nízký odpor → velké proudy; CuO vazba – extrémní adheze k Al₂O₃</td><td>výpal v <b>N₂ (&lt; 10 ppm O₂)</b> → hromadná výroba, velká spotřeba N₂; kompatibilní dielektrika/rezistory horší</td></tr>
    <tr><td><b>W, Mo, Ti</b></td><td>žáruvzdorné, výpal až 1600 °C (HTCC)</td><td>nutné pokovení Ni/Au pro montáž</td></tr>
  </table></div>` },
    { t: "Příprava a míchání past", h: [],
      x: R`<ol>
    <li><b>Příprava prášků</b> – materiálové kompozice ve formě práškových frit s co nejdefinovanějším tvarem částic (Ø &lt; 5 µm) → dobré tiskové vlastnosti a homogenita.</li>
    <li><b>Navážení a předmíchání</b> funkční + tavivové složky s organickým vehikulem (pojivo rozpuštěné v ředidle, např. terpineol) – vzniká hrubá suspenze.</li>
    <li><b>Rozpracování na tříválcovém mlýnku (three-roll mill)</b> po dostatečně dlouhou dobu:
      <ul><li><b>velikost mezery</b> mezi válci definuje maximální velikost shluků, které projdou;</li>
      <li>válce se točí <b>rozdílnou rychlostí</b> → <b>střihová síla</b> rozbíjí aglomeráty a rozptyluje částice;</li>
      <li>kvalitu separace a homogenitu určuje nastavení stroje (mezery, otáčky) a <b>počet cyklů</b>.</li></ul></li>
    <li><b>Kontrola</b> – jemnost mletí (grindometr / „fineness of grind“), <b>viskozita</b> (viskozimetr kužel-deska nebo rotační, 25 ± 0,2 °C, při různých otáčkách → křivka tixotropie), obsah sušiny.</li>
    <li><b>Skladování</b> – uzavřené nádoby v chladu (lednice); před tiskem <b>temperovat</b> na pokojovou teplotu a <b>pomalu rozmíchat</b> (v laboratoři špachtlí).</li>
  </ol>
  <figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 760 240" role="img" aria-label="Tříválcový mlýn">
    <g>
      <circle cx="200" cy="120" r="70" fill="#e8eefc" stroke="#2457d6" stroke-width="2"/>
      <circle cx="355" cy="120" r="70" fill="#e8eefc" stroke="#2457d6" stroke-width="2"/>
      <circle cx="510" cy="120" r="70" fill="#e8eefc" stroke="#2457d6" stroke-width="2"/>
      <text x="200" y="125" text-anchor="middle" font-size="14" style="fill:#1d2433">plnicí (pomalý)</text>
      <text x="355" y="125" text-anchor="middle" font-size="14" style="fill:#1d2433">střední</text>
      <text x="510" y="125" text-anchor="middle" font-size="14" style="fill:#1d2433">výstupní (rychlý)</text>
      <path d="M150 60 A70 70 0 0 1 250 60" fill="none" stroke="#2457d6" stroke-width="3" marker-end="url(#ar)"/>
      <path d="M405 180 A70 70 0 0 1 305 180" fill="none" stroke="#2457d6" stroke-width="3" marker-end="url(#ar)"/>
      <path d="M460 60 A70 70 0 0 1 560 60" fill="none" stroke="#2457d6" stroke-width="3" marker-end="url(#ar)"/>
      <ellipse cx="277" cy="52" rx="20" ry="10" fill="#b86e00" opacity=".8"/><text x="277" y="30" text-anchor="middle" font-size="13">pasta</text>
      <line x1="277" y1="70" x2="277" y2="170" stroke="#c23b3b" stroke-dasharray="4 3"/><text x="277" y="200" text-anchor="middle" font-size="12" style="fill:#c23b3b">mezera 1</text>
      <line x1="432" y1="70" x2="432" y2="170" stroke="#c23b3b" stroke-dasharray="4 3"/><text x="432" y="200" text-anchor="middle" font-size="12" style="fill:#c23b3b">mezera 2 (menší)</text>
      <path d="M580 120 L650 120" stroke="#0f8f7a" stroke-width="3" marker-end="url(#ar)"/><text x="700" y="115" text-anchor="middle" font-size="13">stírací</text><text x="700" y="132" text-anchor="middle" font-size="13">nůž → pasta</text>
    </g>
  </svg>
  <figcaption>Tříválec: mezera omezuje velikost aglomerátů, rozdíl obvodových rychlostí vytváří střih, který rozbíjí shluky částic.</figcaption>
  </figure>` },
    { t: "Kontrola parametrů past – viskozita", h: [],
      x: R`<ul>
    <li>Kvůli tixotropii se měří při definované <b>teplotě (25 ± 0,2 °C)</b> a <b>rychlosti otáček</b>; viskozimetr by měl mít temperaci vzorku.</li>
    <li>Pastu před měřením temperovat a promíchat (homogenita).</li>
    <li>Měřením při různých otáčkách vznikne celá křivka (viskozita × smyková rychlost).</li>
    <li>Množství vzorku musí být adekvátní – příliš málo i příliš mnoho zkreslí měření.</li>
  </ul>
  <details class="box"><summary><b>❓ Proč musí být pasta tixotropní a co by se stalo, kdyby nebyla?</b></summary><p>Při tisku těrka pastu namáhá smykem → viskozita klesne a pasta proteče oky síta. Po nanesení (bez smyku) se viskozita vrátí na vysokou hodnotu, takže se motiv nerozteče a zachová rozlišení. Newtonská kapalina by buď neprošla sítem (vysoká viskozita), nebo by se po tisku rozlila (nízká viskozita). Krátké „rozlití“ je ale žádoucí – <b>leveling</b> (5–10 min) vyhladí stopy po vláknech síta.</p></details>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li>Tlustovrstvá (TLV) struktura vzniká <b>aditivně</b> nanesením pasty (nejčastěji sítotiskem) a výpalem kolem <b>850 °C</b>; pasta je vícesložkový <b>tixotropní</b> systém.</li><li><b>Funkční složka</b> – určuje charakter vrstvy: kovy (vodivé), oxidy kovů / ruteničitany (odporové), skla a keramika (dielektrické, krycí); prášek 1–10 µm (střed ≈ 5 µm), tvar, velikost a distribuce zrn ovlivní výsledné vlastnosti.</li><li><b>Tavivová složka</b> – vazba k substrátu a matrice pro funkční složku: skelná frita (nízkotavné sklo 500–600 °C, chemická + fyzikální vazba), oxidová vazba (CuO, CdO; výpal 950–1000 °C), kombinovaná „mixed bonded“ (ZnO, CaO + méně skla).</li><li><b>Pojivová (organická) složka</b> – ethyl-/methylcelulóza, akryláty; drží částice v suspenzi a dává tiskové vlastnosti; vyhoří kolem <b>350 °C</b> beze zbytku.</li><li><b>Rozpouštědla a ředidla</b> – terpineol, butylkarbitol; nastavují viskozitu, odpařují se od ~100 °C (sušení), při pokojové teplotě se nesmí odpařovat (doba zpracovatelnosti). <b>Modifikátory</b> – smáčedla, plastifikátory, povrchově aktivní látky (tixotropie).</li><li>Rozdělení past: <b>cermetové</b> (vysokoteplotní, vzduch/N₂) × <b>polymerní</b> (vytvrzení 120–200 °C); vodivé (Ag, Au, Pd/Ag, Pt/Ag, Cu…), odporové (RuO₂, ruteničitany), dielektrické (izolační, kondenzátorové, krycí).</li><li><b>Příprava</b>: navážení práškových složek → předmíchání s organickým vehikulem → <b>tříválec</b> (mezera = max. velikost aglomerátu, rozdílné rychlosti válců → střihová síla rozbije shluky) → kontrola homogenity (grindometr), viskozity (25 ± 0,2 °C) → skladování v lednici.</li><li><b>Před použitím</b>: temperovat na pokojovou teplotu, pomalu rozmíchat (tixotropie – mícháním klesá viskozita), kontrola viskozity.</li></ol>` }
  ]
},

{
  id: "1.2",
  idea: R`<b>Princip</b>: pasta je těrkou protlačena přes oka síta s motivem (šablonou) na substrát, který je v <b>odtrhu</b> (0,8–1 mm) pod sítem; síto se za těrkou odlepí a pasta zůstane na substrátu (tixotropie).`,
  steps: [
    { t: "Princip sítotisku", h: [],
      x: R`<figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 300" role="img" aria-label="Princip sítotisku">
    <g font-size="13">
      <rect x="60" y="230" width="780" height="34" fill="#cfd6e3" stroke="#5d6779"/><text x="450" y="252" text-anchor="middle" style="fill:#1d2433">vakuový stolek</text>
      <rect x="170" y="206" width="560" height="24" fill="#f4efe6" stroke="#8c7a55"/><text x="450" y="223" text-anchor="middle" style="fill:#1d2433">substrát (Al₂O₃ 96 %, 50,8 × 50,8 × 0,635 mm)</text>
      <rect x="80" y="110" width="26" height="70" fill="#9aa4b8"/><rect x="794" y="110" width="26" height="70" fill="#9aa4b8"/>
      <text x="93" y="100" text-anchor="middle">rám</text><text x="807" y="100" text-anchor="middle">rám</text>
      <path d="M106 140 L380 140 L470 206 L560 150 L794 140" fill="none" stroke="#2457d6" stroke-width="3" stroke-dasharray="6 3"/>
      <text x="230" y="130" style="fill:#2457d6">síťovina + šablona</text>
      <rect x="330" y="206" width="140" height="8" fill="#b86e00"/>
      <rect x="560" y="132" width="100" height="10" fill="#b86e00"/><text x="610" y="124" text-anchor="middle" style="fill:#b86e00">pasta před těrkou</text>
      <path d="M470 60 L500 60 L478 202 L462 202 Z" fill="#0f8f7a" opacity=".85"/>
      <text x="520" y="72" style="fill:#0f8f7a" font-weight="700">těrka (stěrka)</text>
      <path d="M520 95 L600 95" stroke="#0f8f7a" stroke-width="3" marker-end="url(#ar)"/><text x="560" y="88" text-anchor="middle" style="fill:#0f8f7a">v_s</text>
      <path d="M455 70 L455 120" stroke="#c23b3b" stroke-width="3" marker-end="url(#ar)"/><text x="440" y="100" text-anchor="end" style="fill:#c23b3b">F_s</text>
      <line x1="720" y1="140" x2="720" y2="206" stroke="#c23b3b"/><text x="728" y="178" style="fill:#c23b3b">odtrh 0,8–1 mm</text>
      <text x="300" y="285" style="fill:var(--muted)">nanesená vrstva (za těrkou se síto odlepí)</text>
      <path d="M340 275 L370 216" stroke="#7a869c" marker-end="url(#ar)"/>
    </g>
  </svg>
  <figcaption>Odtrhový (off-contact) sítotisk: síto se dotýká substrátu jen v linii pod těrkou.</figcaption>
  </figure>
  <ol>
    <li>Substrát je vakuově uchycen ve stolku a sesazen s motivem (mikrometrické šrouby, soutiskové značky).</li>
    <li>Síto je v <b>odtrhu</b> <i>o</i> ≈ 0,8–1 mm nad substrátem.</li>
    <li>Na síto se nanese pasta před motiv (ve směru tisku); těrka se pohybuje rychlostí <i>v<sub>s</sub></i> s přítlakem <i>F<sub>s</sub></i> → pasta se protlačí oky.</li>
    <li>Díky tixotropii a odtrhu se síto za těrkou <b>odskočí</b> a pasta zůstane na substrátu.</li>
  </ol>` },
    { t: "Síto a jeho parametry", h: [],
      x: R`<ul>
    <li><b>Rámeček</b> (hliník, plast, textgumoid) – drží napnutou síťovinu.</li>
    <li><b>Tkanina</b> (nerez, polyester, polyamid) – nese motiv a <b>určuje množství nanesené pasty</b>. Vazby: plátnová (1:1), keprová (2:1, 2:2), panama. Orientace osnovy ~<b>45°</b> ke směru těrky (ostřejší hrany, rovnoměrné namáhání, životnost).</li>
    <li><b>Ovrstvení (šablona)</b> – vytváří tiskový motiv.</li>
    <li>Nerezová síta: tlusté vrstvy, přesné motivy (~100 µm), delší životnost, 80–400 ok/cm. Polyesterová: levná, pájecí pasty a lepidla (60–80 ok/cm).</li>
    <li>Tisková plocha by neměla přesáhnout <b>2/3 plochy síta</b> (jinak neúměrná přítlačná síla).</li>
  </ul>
  <div class="cards">
    <div class="eq"><div class="row">n = 10 / (w + d) &nbsp;[ok/cm] &nbsp;&nbsp;·&nbsp;&nbsp; n = 25,4 / (w + d) &nbsp;[mesh = ok/palec]<br><small>w – šířka oka [mm], d – průměr vlákna [mm]</small></div></div>
    <div class="eq"><div class="row">A₀ = ( w / (w + d) )² · 100 %<br><small>světlost síta (otevřená plocha)</small></div></div>
    <div class="eq"><div class="row">t<sub>tkaniny</sub> ≈ (2 až 3) · d<br><small>tloušťka síťoviny dle vazby</small></div></div>
    <div class="eq"><div class="row">b<sub>min</sub> ≈ w + 2d<br><small>orientační min. šířka čáry (čára musí pokrýt alespoň jedno celé oko + vlákna)</small></div></div>
  </div>
  <p>Hrubá síta (např. 50 ok/cm = 125 mesh) → tlustší, méně přesné vrstvy. Jemná síta (160 ok/cm ≈ 400 mesh) → rozlišení ≈ 0,1 mm a méně. Tloušťka šablony nesmí být větší než rozlišení (nejmenší rozměr vodič/mezera).</p>
  <details><summary>Tabulka polyesterových sít (z přednášky)</summary><div class="in"><div class="tbl"><table>
    <tr><th>počet ok n [ok/palec / ok/cm]</th><th>ok/cm²</th><th>průměr vlákna d [µm]</th><th>tloušťka t [µm]</th><th>šířka oka w [µm]</th><th>světlost A₀ [%]</th><th>teor. objem [µm³/oko]</th><th>použití</th></tr>
    <tr><td>35/14</td><td>196</td><td>220</td><td>410</td><td>500</td><td>48,2</td><td>197,5</td><td rowspan="3">pájecí pasty</td></tr>
    <tr><td>60/24</td><td>576</td><td>145</td><td>265</td><td>275</td><td>42,8</td><td>113,5</td></tr>
    <tr><td>80/32</td><td>1024</td><td>100</td><td>170</td><td>200</td><td>44,5</td><td>75,5</td></tr>
    <tr><td>100/40</td><td>1600</td><td>80</td><td>130</td><td>167</td><td>45,7</td><td>59,5</td><td rowspan="6">tlusté vrstvy</td></tr>
    <tr><td>130/51</td><td>2600</td><td>70</td><td>116</td><td>120</td><td>38,7</td><td>45,0</td></tr>
    <tr><td>160/62</td><td>3844</td><td>64</td><td>112</td><td>92</td><td>32,2</td><td>38,0</td></tr>
    <tr><td>205/81</td><td>6560</td><td>48</td><td>82</td><td>72</td><td>34,0</td><td>28,0</td></tr>
    <tr><td>240/95</td><td>9025</td><td>48</td><td>67</td><td>50</td><td>22,7</td><td>19,5</td></tr>
    <tr><td>305/120</td><td>14400</td><td>34</td><td>57</td><td>44</td><td>27,9</td><td>16</td></tr>
  </table></div></div></details>` },
    { t: "Šablony", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Přímá sítotisková šablona</h4>
      <p>Světlocitlivá emulze (nebo kapilární film, ~25 µm) se nanese přímo na síťovinu, osvítí UV přes fotomatrici (pozitiv – co je černé, bude se tisknout), osvícená emulze <b>polymerizuje</b>, neosvícená se vymyje vodou → volná oka jen v místech motivu.</p>
      <p><small>Lab 1: odmaštění (benzín), Mesh Prep (smáčivost), kapilární film na mokré síto (žluté světlo), sušení studeným vzduchem ~10 min, sejmutí krycí fólie, osvit 45 s s vakuem, vyvolání ve vodě + ostřik, kontrola pod mikroskopem.</small></p></div>
    <div class="card"><h4>Nepřímá šablona</h4>
      <p>Motiv se vytvoří <b>mimo síto</b> (fotocitlivý film na nosiči nebo kovová fólie – leptaná/laserová) a pak se pevně spojí se sítem. Dražší, ale <b>vyšší rozlišení</b> (až desítky µm) a přesnější tloušťka vrstvy.</p></div>
  </div>
  <h3>Šablonový tisk (kovové šablony)</h3>
  <ul>
    <li>Motiv v pevné planžetě (ocel, bronz CuSn6); <b>kontaktní tisk</b> – šablona dosedá na substrát, odskok až po nanesení celého motivu (odtrh ~10 mm/s).</li>
    <li>Vhodné pro souvislé plochy (plošky, <b>pájecí pasta</b>), ne pro dlouhé tenké čáry (motiv nesmí narušit tuhost šablony).</li>
    <li><b>Chemicky leptané</b> – nejlevnější, šikmé hrany (zatékání pasty u jemných motivů).</li>
    <li><b>Laserem řezané</b> – lichoběžníkové stěny (snadné uvolnění pasty), dražší; elektrolytické leštění stěn; jemné motivy, waferový tisk.</li>
    <li><b>Galvanoplastické (elektroformované, Ni)</b> – nejlepší pro velmi jemné struktury; Ni do 25 µm; 5–10× levnější než laser při stejném počtu otvorů.</li>
    <li>Pravidlo návrhu: nejmenší rozměr otvoru <b>x<sub>min</sub> ≥ 1,5·t</b> (tj. t ≤ 0,66·x<sub>min</sub>); u pájecích past <b>area ratio</b> AR = L·W / [2t(L+W)] ≥ 0,66 (L, W – délka a šířka otvoru, t – tloušťka šablony).</li>
  </ul>` },
    { t: "Parametry procesu", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Vnitřní faktory (nastavitelné při tisku)</h4>
      <ul><li><b>odtrh</b> <i>o</i> = 0,8–1 mm (příliš velký → velké namáhání síta, nepřesnost; malý → síto se neodlepí, rozmazání)</li>
      <li><b>přítlak těrky</b> <i>F<sub>s</sub></i> (malý → nedotisk, zůstává pasta na sítu; velký → poškození síta, tenčí vrstva, rozmáznutí)</li>
      <li><b>rychlost těrky</b> 120–150 mm/s (vyšší → méně času na naplnění ok → tenčí, nedotisknuté)</li>
      <li><b>úhel těrky</b> 35–45° pro přesné motivy (menší úhel → větší tlak do ok → více pasty)</li>
      <li>tvrdost a materiál těrky (polyuretan, ~70–80 Shore A), ostrost hrany</li></ul>
      <p><small>Lab: přítlak se ověřuje fólií vsunutou pod síto – při správném přítlaku jde vytáhnout střední silou.</small></p></div>
    <div class="card"><h4>Vnější faktory (volí se předem)</h4>
      <ul><li><b>substrát</b> – drsnost, rovinnost, rozměrové tolerance, čistota</li>
      <li><b>síto</b> – materiál, počet ok, světlost, napnutí, čistota</li>
      <li><b>šablona</b> – přímá/nepřímá, tloušťka emulze, přesnost</li>
      <li><b>pasta</b> – viskozita, homogenita, reologie, zrnitost, teplota</li>
      <li><b>operátor</b> – znalosti, zkušenosti, motivace; <b>stroj</b> – vystředění, způsob tisku</li></ul></div>
  </div>
  <div class="box"><h3>Typické vady tisku a příčiny</h3>
    <i>nedotisk</i> – malý přítlak, zaschlá pasta v okách, vysoká rychlost; <i>rozmazání / můstky</i> – velký přítlak, malý odtrh, nízká viskozita; <i>nerovnoměrná tloušťka</i> – nerovný substrát, nevhodný úhel těrky; <i>dírky (pinholes)</i> – nečistoty, bubliny, prach; <i>posun motivu</i> – špatný soutisk.</div>` },
    { t: "Alternativní depozice", h: [],
      x: R`<ul>
    <li><b>Dispenzní tisk (direct writing)</b> – plotter s dávkovací jednotkou + manipulátor + řídicí SW; bez šablony, ideální pro prototypy, 3D povrchy; s ultrazvukem čáry ~70 µm.</li>
    <li><b>Aerosolový tisk</b> – atomizovaný inkoust fokusovaný plynem; jemné čáry (~10 µm), nerovné povrchy.</li>
    <li><b>Roll-to-Roll (R2R)</b> – kontinuální tisk na fólii z role na roli (plochý nebo <b>rotační sítotisk</b>), sušení např. <b>NIR</b> (near infrared) – flexibilní elektronika, RFID.</li>
  </ul>` },
    { t: "Tepelné zpracování – sušení a výpal", h: [],
      x: R`<figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 330" role="img" aria-label="Výpalový profil">
    <g font-size="13">
      <line x1="70" y1="280" x2="860" y2="280" style="stroke:var(--ink)" stroke="#5d6779"/><line x1="70" y1="280" x2="70" y2="30" stroke="#5d6779"/>
      <text x="460" y="315" text-anchor="middle" style="fill:var(--muted)">čas [min] (celkem ≈ 50–60 min)</text>
      <text x="25" y="160" transform="rotate(-90 25 160)" text-anchor="middle" style="fill:var(--muted)">T [°C]</text>
      <g style="fill:var(--muted)" font-size="11"><text x="62" y="284" text-anchor="end">25</text><text x="62" y="214" text-anchor="end">350</text><text x="62" y="84" text-anchor="end">850</text></g>
      <line x1="70" y1="210" x2="860" y2="210" stroke="#9aa4b8" stroke-dasharray="3 4"/>
      <line x1="70" y1="80" x2="860" y2="80" stroke="#9aa4b8" stroke-dasharray="3 4"/>
      <path d="M70 278 L170 250 L260 210 L330 200 L450 82 L540 80 L640 150 L760 250 L860 275" fill="none" stroke="#c23b3b" stroke-width="3.5"/>
      <rect x="70" y="35" width="130" height="24" fill="#e8eefc" rx="5"/><text x="135" y="52" text-anchor="middle" style="fill:#1d2433">1 sušení</text>
      <rect x="205" y="35" width="150" height="24" fill="#fff4e0" rx="5"/><text x="280" y="52" text-anchor="middle" style="fill:#1d2433">2 vyhoření organiky</text>
      <rect x="380" y="35" width="210" height="24" fill="#fbeaea" rx="5"/><text x="485" y="52" text-anchor="middle" style="fill:#1d2433">3 výpal (peak 850 °C ~10 min)</text>
      <rect x="610" y="35" width="240" height="24" fill="#e6f5ec" rx="5"/><text x="730" y="52" text-anchor="middle" style="fill:#1d2433">4 řízené chlazení</text>
      <text x="125" y="240" font-size="12">70–150 °C</text><text x="270" y="195" font-size="12">~350 °C</text>
    </g>
  </svg>
  <figcaption>Typický výpalový profil cermetové pasty v průběžné tunelové peci (vzduch)</figcaption>
  </figure>
  <div class="tbl"><table>
    <tr><th>Fáze</th><th>Teplota / čas</th><th>Co se děje</th></tr>
    <tr><td><b>Leveling</b></td><td>pokojová, 5–10 min</td><td>pasta se rozteče a vyhladí otisky vláken síta</td></tr>
    <tr><td><b>Sušení</b></td><td>70–150 °C, 10–30 min</td><td>odpaření těkavých ředidel; vrstva po zasušení ≈ 25 µm, je manipulovatelná</td></tr>
    <tr><td><b>Předehřev / vyhoření</b></td><td>~ 300–400 °C</td><td>vyhoří organické pojivo (celulóza) beze zbytku, potřebný kyslík a odtah</td></tr>
    <tr><td><b>Výpal</b></td><td>peak 850 °C (± 1 °C u rezistorů!), ~10 min; celkově ~60 min</td><td>tavení skla, slinování (sintrace) funkční složky, tvorba slitin, adheze k substrátu, chemické reakce určující vlastnosti</td></tr>
    <tr><td><b>Chlazení</b></td><td>řízeně na okolní teplotu</td><td>tuhnutí skelné fáze; příliš rychlé → pnutí, praskliny</td></tr>
  </table></div>
  <ul>
    <li><b>Průběžná (tunelová) pec</b> s pásovým dopravníkem a několika teplotními zónami, kontrolovaná atmosféra (vzduch; N₂ pro Cu – &lt; 10 ppm O₂).</li>
    <li>Pořadí vrstev: vodiče (nejvyšší teplota) → rezistory → (dielektrika) → krycí glazura (~550 °C, poslední). Každý další výpal ovlivní předchozí vrstvy (posun odporu).</li>
    <li>Vypálená vrstva je tvrdá, odolná mechanicky i chemicky; tloušťka po výpalu ~10–15 µm (vodiče), desítky µm max.</li>
  </ul>
  <h3>Technologický postup TLV struktury</h3>
  <p><span>čištění substrátu</span> → <span>sítotisk</span> → <span>leveling</span> → <span>sušení</span> → <span>výpal</span> → <i>opakovat pro každou vrstvu</i> → <span>trimování rezistorů</span> → <span>dělení substrátu</span> → <span>osazení</span></p>
  <details class="box"><summary><b>❓ Proč se krycí (posklívací) vrstva vypaluje jako poslední a při ~550 °C?</b></summary><p>Je to poslední vrstva zpracovávaná výpalem – její nízká teplota nesmí ovlivnit již vypálené vodiče a rezistory (ty by se při dalším výpalu na 850 °C posunuly v hodnotě). Chrání proti mechanickému/chemickému poškození a vlhkosti (elektromigrace), slouží jako nepájivá maska a stabilizuje rezistory po trimování. Barví se zeleně/hnědě kvůli propustnosti pro YAG laser (modrá nevhodná).</p></details>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li><b>Princip</b>: pasta je těrkou protlačena přes oka síta s motivem (šablonou) na substrát, který je v <b>odtrhu</b> (0,8–1 mm) pod sítem; síto se za těrkou odlepí a pasta zůstane na substrátu (tixotropie).</li><li><b>Síto</b>: rámeček (Al), tkanina (nerez / polyester / polyamid; úhel 45° ke směru tisku), ovrstvení (šablona). Parametry: <b>počet ok n</b>, <b>průměr vlákna d</b>, <b>šířka oka w</b>, <b>světlost A₀</b>, tloušťka tkaniny ≈ 2–3 d.</li><li><b>Šablony</b>: přímá (fotocitlivá emulze / kapilární film → osvit UV přes předlohu → vyvolání vodou), nepřímá (motiv na fólii mimo síto, pak přilepen; kovové fólie). Šablonový tisk – kovová planžeta (leptaná, laserem řezaná, galvanoplastická).</li><li><b>Parametry tisku (vnitřní)</b>: odtrh, přítlak těrky, rychlost těrky (120–150 mm/s), úhel těrky (35–45°), tvrdost/materiál těrky. <b>Vnější faktory</b>: substrát, síto, šablona, pasta (viskozita, zrnitost), operátor, stroj (Išikawa).</li><li>Po tisku: <b>leveling</b> 5–10 min (vyrovnání stop po síťovině) → <b>sušení</b> 70–150 °C, 10–30 min (odpaření ředidel).</li><li><b>Výpal</b> v průběžné tunelové peci – profil 4 fází: sušení → <b>vyhoření organiky (~350 °C)</b> → <b>výpal (peak 850 °C, ~10 min)</b>, sintrace + tavení skla → řízené <b>chlazení</b>; celkem ~50–60 min, atmosféra vzduch (Cu: N₂).</li><li>Sled operací: čištění substrátu → tisk → leveling → sušení → výpal; opakuje se pro každou vrstvu (vodiče → rezistory → krycí sklo); na konci <b>trimování</b> rezistorů (laser/abraziva).</li><li>Alternativy depozice: šablonový tisk, dispenzní tisk (direct writing), aerosolový tisk, R2R.</li></ol>` }
  ]
},

{
  id: "1.3",
  idea: R`<b>Struktura</b>: směs vodivých oxidů (RuO₂, ruteničitany) se skelnou fritou; po výpalu síť 3D vodivých kanálků ve skelné matrici. Víc oxidu → menší vrstvový odpor R<sub>□</sub>. Odpor <b>R = R<sub>□</sub> · l/w</b> (počet čtverců).`,
  steps: [
    { t: "Struktura a výpočet TLV rezistoru", h: [],
      x: R`<p>TLV rezistory jsou tvořeny <b>směsí částic oxidů kovů se skelnou fritou</b>, vypalovanou podle definovaného teplotního profilu. Roztavená frita umožní sintraci částic oxidů – vznikne mnoho prostorových vodivých kanálků vnořených do skelné matrice. <b>Více oxidu = nižší odpor vrstvy</b> a naopak.</p>
  <div class="cards">
    <div class="eq"><div class="row">R = ρ · l / (w · t) = R<sub>□</sub> · l / w = R<sub>□</sub> · A<br><small>R<sub>□</sub> = ρ/t – odpor na čtverec [Ω/□], A = l/w – počet čtverců</small></div></div>
    <div class="eq"><div class="row">S<sub>R</sub> = l · w = P / P₀ &nbsp;⇒&nbsp; w = √( P / (P₀ · A) ), &nbsp; l = A · w<br><small>P – výkon [W], P₀ – měrné výkonové zatížení [W/mm²]</small></div></div>
  </div>
  <figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 760 210" role="img" aria-label="TLV rezistor">
    <g font-size="13">
      <rect x="60" y="130" width="640" height="30" fill="#f4efe6" stroke="#8c7a55"/><text x="380" y="150" text-anchor="middle" style="fill:#1d2433">substrát Al₂O₃</text>
      <rect x="100" y="90" width="120" height="40" fill="#d9b36c" stroke="#8c6a20"/><text x="160" y="115" text-anchor="middle" style="fill:#1d2433">vodič (Pd/Ag)</text>
      <rect x="540" y="90" width="120" height="40" fill="#d9b36c" stroke="#8c6a20"/><text x="600" y="115" text-anchor="middle" style="fill:#1d2433">vodič</text>
      <rect x="190" y="70" width="380" height="60" fill="#2c3e50" opacity=".85" rx="3"/><text x="380" y="105" text-anchor="middle" style="fill:#fff">odporová vrstva (RuO₂ + sklo)</text>
      <line x1="220" y1="50" x2="540" y2="50" stroke="#c23b3b" stroke-width="2" marker-end="url(#ar)"/><line x1="540" y1="50" x2="220" y2="50" stroke="#c23b3b" stroke-width="2" marker-end="url(#ar)"/>
      <text x="380" y="42" text-anchor="middle" style="fill:#c23b3b">l (aktivní délka mezi vodiči)</text>
      <text x="200" y="190" style="fill:var(--muted)">přesah rezistoru přes vodič (≥ 0,25–0,5 mm) zajistí spolehlivý kontakt</text>
    </g>
  </svg>
  <figcaption>Řez TLV rezistorem: vodiče se tisknou a vypalují první, odporová vrstva je překrývá.</figcaption>
  </figure>
  <div class="box"><h3>Řešený příklad (přednáška 3)</h3>
  Navrhněte rezistor R = 2,2 kΩ pastou 1 kΩ/□ pro P = 1 W, P₀ = 200 mW/mm² (substrát 0,635 mm).<br>
  A = 2200/1000 = 2,2 &nbsp;·&nbsp; S = 1/0,2 = 5 mm² &nbsp;·&nbsp; w = √(5/2,2) = <b>1,51 mm</b> &nbsp;·&nbsp; l = 2,2·1,51 = <b>3,32 mm</b>. Kontrola: l·w = 5 mm² ✔, l/w = 2,2 ✔.<br>
  <small>Pokud se rezistor bude trimovat, navrhuje se na nižší hodnotu (cca 0,8 R), protože trimováním lze odpor jen <b>zvyšovat</b>. Viz <a href="#kalk">kalkulačka</a>.</small></div>` },
    { t: "Teplotní koeficient odporu – TCR", h: [],
      x: R`<div class="eq"><div class="row">TCR = (R<sub>T</sub> − R<sub>T₀</sub>) / (R<sub>T₀</sub> · (T − T₀)) · 10⁶ &nbsp;[ppm/°C] &nbsp;&nbsp;&nbsp; R(T) = R₀ · [1 + TCR · (T − T₀)]<br><small>diferenciálně TCR = (1/R)·dR/dT; vztaženo k počáteční (okolní) teplotě 25 °C</small></div></div>
  <ul>
    <li>Všechny reálné materiály mění odpor s teplotou, obvykle <b>nelineárně</b>; TCR je sklon křivky v dané teplotě → <b>linearizuje se pro rozsah</b>.</li>
    <li>Udává se zvlášť <b>HTCR</b> (hot, +25 → +125 °C) a <b>CTCR</b> (cold, +25 → −55 °C), protože se liší. Pod −40 °C TCR u většiny TLV rezistorů rapidně klesá. Jediný absolutně přesný popis = graf R(T).</li>
    <li><b>Kovy: kladný TCR</b> – vyšší teplota → větší kmity mřížky → více srážek elektronů → vyšší R. <b>Polovodiče: záporný TCR</b> – teplota uvolní nosiče → vyšší vodivost. TLV pasta (kovové/oxidové vodivé částice + sklo s tunelováním) se ladí tak, aby TCR ≈ 0 v pracovní oblasti; typ. ±100–150 ppm/°C (vysokoohmové až ±750).</li>
    <li>Typický průběh TCR po dekádách R<sub>□</sub>: nízkoohmové pasty mají spíš kladný, vysokoohmové spíš záporný TCR.</li>
    <li><b>Souběh TCR (tracking)</b> je často důležitější než absolutní hodnota (děliče s OZ). Lepší souběh: stejná pasta a stejný R<sub>□</sub>, stejné/podobné délky, stejné tloušťky vrstev, blízko sebe na substrátu.</li>
  </ul>` },
    { t: "Napěťový koeficient odporu – VCR", h: [],
      x: R`<div class="eq"><div class="row">VCR = (R<sub>2</sub> − R<sub>1</sub>) / (R<sub>1</sub> · (V<sub>2</sub> − V<sub>1</sub>)) · 10⁶ &nbsp;[ppm/V]<br><small>R₁ při nízkém napětí V₁, R₂ při vyšším napětí V₂</small></div></div>
  <ul>
    <li>Rovnice obdobná jako u TCR – změna odporu s velikostí elektrického pole.</li>
    <li>Kvůli polovodivé složce (a tunelování přes skelné mezivrstvy) je VCR u TLV <b>vždy záporný</b> – s rostoucím napětím odpor klesá.</li>
    <li>Efekt se <b>zvětšuje s rostoucím R<sub>□</sub></b> (více skla mezi částicemi).</li>
    <li>Rozhoduje intenzita pole E = U/l ⇒ <b>VCR je nepřímo úměrný délce rezistoru</b> – pro vysoká napětí navrhovat dlouhé rezistory. Typicky ≈ −20 ppm/(V·in) (pro 100 kΩ/□).</li>
  </ul>` },
    { t: "TCR × teplotní stabilita (častá chyták otázka!)", h: [],
      x: R`<div class="tbl"><table>
    <tr><th></th><th>TCR – teplotní koeficient</th><th>Teplotní stabilita (drift)</th></tr>
    <tr><td>Charakter</td><td><b>vratná</b>, okamžitá závislost R na aktuální teplotě</td><td><b>nevratná</b>, trvalá změna hodnoty v čase (stárnutí)</td></tr>
    <tr><td>Kategorie</td><td>základní vlastnost</td><td>časově závislá vlastnost</td></tr>
    <tr><td>Jak se měří</td><td>R při 25 °C a 125 °C (−55 °C), výpočet ppm/°C</td><td>R před a po dlouhodobém zatížení: např. 1000 h na 150 °C bez zátěže → ΔR/R [%]</td></tr>
    <tr><td>Jednotka</td><td>ppm/°C</td><td>% (nebo ppm) po dané době</td></tr>
    <tr><td>Typická hodnota TLV</td><td>±100–150 ppm/°C (1–100 kΩ/□)</td><td>&lt; 0,3 % / 1000 h / 150 °C; 0,25–0,3 % s 25 W/in²</td></tr>
    <tr><td>Příčina</td><td>fyzika vodivosti (kov +, polovodič −)</td><td>strukturní změny – relaxace pnutí ve skle, oxidace/redukce, difuze, změny kontaktů částic</td></tr>
  </table></div>
  <ul>
    <li>Teplotní stabilita se sleduje pro predikci <b>spolehlivosti</b> při dlouhodobé tepelné zátěži.</li>
    <li>Rozdíl je, zda zatěžujeme <b>vnějším teplem</b> (komora – pozvolný, rovnoměrný ohřev celého objemu) nebo <b>vlastním příkonem</b> (mnohem větší lokální ohřev určitých oblastí – hot-spoty).</li>
    <li><b>Nízkoohmové</b> rezistory (více funkční složky, více přímých kontaktů) mění hodnotu méně než vysokoohmové při stejném výkonu.</li>
    <li>Závislost změny odporu na výkonovém zatížení má tvar <b>„vzrůstající exponenciály“</b>.</li>
  </ul>` },
    { t: "Výkonová zatížitelnost", h: [],
      x: R`<ul>
    <li>Udává se jako měrné výkonové zatížení <b>P₀</b> – výkon na jednotku plochy rezistoru (typ. <b>40–50 W/in²</b>; 1 W/in² = 0,00155 W/mm²; v příkladech 60–200 mW/mm²).</li>
    <li>Při rovnoměrném zatížení: P₀/S<sub>j</sub> = P/S<sub>R</sub> ⇒ <b>S<sub>R</sub> = P/P₀</b>. Plocha rezistoru je přímo úměrná výkonu.</li>
    <li>P₀ závisí na <b>substrátu</b> (tepelná vodivost Al₂O₃ vs. AlN, tloušťka), na odvodu tepla (chladič, montáž), krycí vrstvě a dovolené změně odporu.</li>
    <li>Krátkodobé přetížení (2,5 × max V) → změna &lt; 0,5 %; trvalé přetížení → nevratný posun (drift) až destrukce.</li>
    <li>Trimovací řez (L-cut, plunge-cut) <b>zužuje proudovou dráhu</b> → lokální zvýšení proudové hustoty a teploty, šum a nestabilita → navrhovat rezistor s rezervou, trimovat s ohledem na plochu.</li>
    <li>Výkon spočítat z obvodu: P = U²/R nebo I²·R (pozor na maximální napětí – VCR, přeskok).</li>
  </ul>` },
    { t: "Další vlastnosti", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Šum</h4><ul>
      <li><b>tepelný (bílý)</b> – náhodné přechody elektronů, ve všech materiálech;</li>
      <li><b>proudový (růžový, 1/f)</b> – průchod proudu oblastmi s různými energetickými hladinami (tenké vrstvy skla mezi částicemi, rozhraní vodič–rezistor);</li>
      <li>vyšší R → vyšší šum; větší plocha a tlustší vrstva → nižší šum; špatné trimování, nižší teplota výpalu, tenčí vrstva → vyšší šum;</li>
      <li>posun šumu = indikátor změny ve výrobě. Typ. −30 až −20 dB (100 kΩ/□).</li></ul></div>
    <div class="card"><h4>Vlhkostní stabilita a tolerance</h4><ul>
      <li>test <b>85 °C / 85 % RH</b> (zrychlené stárnutí) – násobně více poruch než čistě teplotní testy, dražší, ale velmi dobře predikuje spolehlivost;</li>
      <li>tolerance po výpalu <b>±10–20 %</b> → po laserovém trimování <b>±0,01–1 %</b>;</li>
      <li>trimování: laser (Nd:YAG) nebo abrazivní proud korundu; jen <b>zvyšuje</b> odpor; poté krycí sklo stabilizuje hodnotu.</li></ul></div>
  </div>
  <h3>Typické vlastnosti TLV rezistorů (přednáška 2)</h3>
  <div class="tbl"><table>
    <tr><th>Parametr</th><th>Hodnota</th></tr>
    <tr><td>Tolerance hodnoty po výpalu</td><td>± 10–20 %</td></tr>
    <tr><td>Tolerance po trimování laserem</td><td>± 0,01–1 %</td></tr>
    <tr><td>Teplotní koeficient odporu TCR (−55 až 125 °C), 1–100 kΩ/□</td><td>± 100–150 ppm/°C</td></tr>
    <tr><td>Teplotní koeficient odporu TCR, 100 kΩ/□ – 10 MΩ/□</td><td>± 150–750 ppm/°C</td></tr>
    <tr><td>Stabilita po 1000 h / 150 °C bez zátěže</td><td>± 0,3 %</td></tr>
    <tr><td>Stabilita po 1000 h / 150 °C, 25 W/in²</td><td>± 0,25–0,3 %</td></tr>
    <tr><td>Krátkodobé přetížení (2,5 × max V)</td><td>&lt; 0,5 %</td></tr>
    <tr><td>Napěťový koeficient odporu VCR</td><td>≈ −20 ppm/(V·in)</td></tr>
    <tr><td>Šum (100 kΩ/□)</td><td>−30 až −20 dB</td></tr>
    <tr><td>Výkonová zatížitelnost P₀</td><td>40–50 W/in²</td></tr>
  </table></div>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li><b>Struktura</b>: směs vodivých oxidů (RuO₂, ruteničitany) se skelnou fritou; po výpalu síť 3D vodivých kanálků ve skelné matrici. Víc oxidu → menší vrstvový odpor R<sub>□</sub>. Odpor <b>R = R<sub>□</sub> · l/w</b> (počet čtverců).</li><li>Vlastnosti dělíme na <b>základní</b> (TCR, VCR, šum, odolnost vůči vysokému napětí) a <b>časově závislé</b> (teplotní stabilita/drift, vlhkostní stabilita, výkonová stabilita).</li><li><b>TCR</b> = relativní změna odporu na 1 °C: TCR = (R−R₀)/(R₀(T−T₀))·10⁶ [ppm/°C]; je nelineární → udává se <b>HTCR</b> (25 → 125 °C) a <b>CTCR</b> (25 → −55 °C); typicky ±100–150 ppm/°C. Kovy + (kladný), polovodiče − (záporný); TLV pasty vyvažují obojí k nule. Důležitý <b>souběh TCR</b> (tracking) – stejná pasta, délka, tloušťka.</li><li><b>VCR</b> = změna odporu s napětím (el. polem): VCR = (R₂−R₁)/(R₁(V₂−V₁)) [ppm/V]; u TLV <b>vždy záporný</b> (polovodivá složka, tunelování přes sklo); roste s R<sub>□</sub>, klesá s délkou rezistoru (E = U/l).</li><li><b>TCR × teplotní stabilita</b>: TCR je <b>vratná</b> okamžitá závislost R na teplotě (po návratu na T₀ se R vrátí). Teplotní stabilita je <b>nevratná</b> dlouhodobá změna (drift, stárnutí) po zatížení teplotou – např. ΔR po 1000 h při 150 °C (&lt; 0,3 %).</li><li><b>Výkonová zatížitelnost</b>: max. ztrátový výkon na plochu <b>P₀</b> [W/mm², W/in²] (typ. 40–50 W/in² ≈ 0,06–0,08 W/mm²); plocha <b>S = P/P₀</b>; závisí na substrátu, tloušťce, chlazení. Vlastní příkon → lokální hot-spoty (horší než vnější ohřev); nízkoohmové pasty stabilnější. Trimovací řez zúží dráhu → hot-spot.</li><li>Další: šum (tepelný + proudový, větší u vysokých R<sub>□</sub>, malých a tenkých rezistorů), vlhkostní test 85 °C / 85 % RH, tolerance po výpalu ±10–20 % → laserové trimování až ±0,01–1 %.</li></ol>` }
  ]
},

{
  id: "1.4",
  idea: R`Substrát = nosič vrstev a součástek, propojení, izolace, odvod tepla, mechanická kompaktnost, chemická odolnost. Keramika pro vysokou spolehlivost, teploty, VF, výkon (medicína, letectví, automotive, mikrovlny).`,
  steps: [
    { t: "Funkce substrátu", h: [],
      x: R`<ul>
    <li>nosič pasivních, aktivních a konstrukčních prvků; propojení součástek do systému;</li>
    <li>izolace mezi prvky a cestami; <b>odvod tepla</b>; mechanická kompaktnost;</li>
    <li>plnění elektrických požadavků (stínění, stabilita, permitivita ε<sub>r</sub>, ztrátový činitel tg δ); chemická odolnost; může tvořit i aktivní část obvodu.</li>
  </ul>
  <p>Materiály substrátů: <b>polovodičové</b> (Si, GaAs), <b>organické</b> (epoxidové, fenolické, polyimidové), <b>anorganické</b> (keramika Al₂O₃, AlN, skla). Na tlusté vrstvy lze tisknout i na sklo, kovy (s izolací), fólie, textil.</p>` },
    { t: "Tape casting – proces", h: [],
      x: R`<figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 940 300" role="img" aria-label="Tape casting">
    <g font-size="13">
      <rect x="40" y="200" width="860" height="14" fill="#9aa4b8"/><text x="470" y="234" text-anchor="middle" style="fill:var(--muted)">nosná fólie (PET/Mylar) nebo ocelový pás → pohyb</text>
      <circle cx="40" cy="207" r="22" fill="#cfd6e3" stroke="#5d6779"/><circle cx="900" cy="207" r="22" fill="#cfd6e3" stroke="#5d6779"/>
      <path d="M700 250 L820 250" stroke="#2457d6" stroke-width="3" marker-end="url(#ar)"/><text x="760" y="270" text-anchor="middle" style="fill:#2457d6">v (0,1–1 m/min)</text>
      <path d="M100 90 L230 90 L230 200 L100 200 Z" fill="#e8eefc" stroke="#2457d6"/><path d="M104 130 L226 130 L226 196 L104 196 Z" fill="#b86e00" opacity=".55"/>
      <text x="165" y="80" text-anchor="middle" font-weight="700">rezervoár se suspenzí</text><text x="165" y="165" text-anchor="middle" style="fill:#1d2433">slurry</text>
      <rect x="230" y="70" width="16" height="122" fill="#2c3e50"/><text x="238" y="60" text-anchor="middle" font-weight="700">stěrka (doctor blade)</text>
      <line x1="262" y1="192" x2="262" y2="200" stroke="#c23b3b" stroke-width="2"/><text x="270" y="183" style="fill:#c23b3b">štěrbina h</text>
      <rect x="246" y="192" width="640" height="8" fill="#b86e00" opacity=".75"/>
      <rect x="380" y="110" width="400" height="70" fill="none" stroke="#0f8f7a" stroke-dasharray="6 4"/><text x="580" y="135" text-anchor="middle" style="fill:#0f8f7a" font-weight="700">sušicí tunel</text>
      <path d="M760 160 L420 160" stroke="#0f8f7a" stroke-width="2" marker-end="url(#ar)"/><text x="590" y="152" text-anchor="middle" style="fill:#0f8f7a" font-size="12">protiproud teplého vzduchu (odpar rozpouštědla)</text>
      <text x="840" y="185" text-anchor="middle" font-weight="700">green tape</text>
    </g>
  </svg>
  <figcaption>Lití keramické fólie metodou doctor blade</figcaption>
  </figure>
  <ol>
    <li><b>Složky suspenze</b>:
      <ul><li>keramický prášek (např. Al₂O₃ jemnozrnný, ~1 µm) + slinovací přísady (SiO₂, MgO, CaO, sklo – u LTCC velký podíl skla: např. 40 % Al₂O₃, 45 % SiO₂, 15 % organiky);</li>
      <li>rozpouštědlo (voda nebo organické – etanol, toluen, MEK);</li>
      <li>disperzant (např. rybí olej) – brání shlukování;</li>
      <li>pojivo (<b>PVB – polyvinylbutyral</b>, akryláty) – pevnost green tape;</li>
      <li>plastifikátor (ftaláty, PEG) – ohebnost.</li></ul></li>
    <li><b>Mletí/homogenizace</b> v kulovém mlýnu (dvoustupňově: prášek + disperzant + rozpouštědlo, pak pojivo + plastifikátor) → <b>odvzdušnění</b> ve vakuu (bubliny = póry/díry) → filtrace.</li>
    <li><b>Lití</b> – suspenze vytéká pod stěrkou na nosnou fólii. Tloušťka fólie závisí na <b>výšce štěrbiny</b>, <b>rychlosti pásu</b>, <b>viskozitě</b> a <b>hydrostatickém tlaku</b> (výšce hladiny). Možná dvojitá stěrka pro rovnoměrnost.</li>
    <li><b>Sušení</b> – odpaření rozpouštědla v tunelu (protiproud), vzniká flexibilní <b>„green tape“</b> (zelená, nevypálená páska). Po vysušení se tloušťka zmenší.</li>
    <li><b>Zpracování v syrovém stavu</b> – navíjení, řezání, vysekávání tvarů, děrování/laserové vrtání prokovů, tisk vodivých past, sesazení a <b>laminace</b> (vícevrstvé struktury; tepelná 50–70 °C, za studena; uniaxiální × izostatická).</li>
    <li><b>Vyhoření organiky</b> (~300–600 °C, pomalu, aby nevznikly trhliny/delaminace) a <b>slinování (sintrace)</b> – Al₂O₃ ≈ 1500–1650 °C (HTCC), LTCC ≈ 850–900 °C; lineární <b>smrštění</b> ~12–20 % (u LTCC řízené; HeraLock: zero-shrinkage x,y).</li>
    <li><b>Dokončení</b> – laserové rýhování/dělení, broušení, leštění (99,6 % Al₂O₃ pro tenké vrstvy), kontrola rovinnosti a drsnosti.</li>
  </ol>
  <div class="box"><h3>Výhody tape castingu</h3> velkoplošná kontinuální výroba tenkých, rovných a rozměrově přesných fólií s rovnoměrnou tloušťkou; green tape je opracovatelná (řezání, vrtání, ohýbání) a umožňuje <b>vícevrstvé</b> struktury (LTCC/HTCC, MLCC).<br><b>Nevýhody</b> smrštění při výpalu (nutná kompenzace), organická rozpouštědla (ekologie), citlivost na homogenitu suspenze.</div>
  <p>Další metody tvarování keramiky: <b>lisování</b> (suchý prášek – keramická pouzdra), extruze, vstřikování, lití do forem (slip casting).</p>` },
    { t: "Typy keramických substrátů a parametry", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Parametr</th><th>96 % Al₂O₃</th><th>99,5 % Al₂O₃</th><th>99 % BeO</th><th>AlN</th></tr>
    <tr><td>λ (Tepelná vodivost) [W/(m·K)]</td><td>~24–35</td><td>~37</td><td><b>250</b></td><td><b>170</b></td></tr>
    <tr><td>α (Teplotní roztažnost, CTE) [ppm/K]</td><td>6,4–7</td><td>6,6</td><td>5</td><td><b>4,5</b> (≈ Si 2,6–3)</td></tr>
    <tr><td>E<sub>p</sub> (Elektrická pevnost) [kV/mm]</td><td>8</td><td>9</td><td>14</td><td>12</td></tr>
    <tr><td>ρ (Měrný odpor) [Ω·mm]</td><td>7·10¹³</td><td>7·10¹³</td><td>10¹⁴</td><td>&gt; 10¹³</td></tr>
    <tr><td>tg δ (Ztrátový činitel, 100 MHz) [%]</td><td>0,55</td><td>0,08</td><td>0,04</td><td>(0,4)</td></tr>
    <tr><td>ε<sub>r</sub> (Relativní permitivita)</td><td>9</td><td>10</td><td>6,6</td><td>9–10</td></tr>
    <tr><td>Použití</td><td><b>tlusté vrstvy, HIO</b> (standard 50,8×50,8×0,635 mm)</td><td><b>tenké vrstvy</b> (leštěný, hladký)</td><td>výkon; <b>toxický prach</b> – omezeně</td><td>výkonová elektronika, LED, IGBT</td></tr>
  </table></div>
  <ul>
    <li>Tloušťky 0,25–2,5 mm (typicky 0,38; 0,635; 1,0 mm), standardní velikosti 50,8 × 50,8 mm, 108 × 108 mm (Elceram, CeramTec, Kyocera, CoorsTek…).</li>
    <li>Požadavky: konstantní permitivita ε<sub>r</sub> v kmitočtu i teplotě, nízký ztrátový činitel tg δ, minimální drsnost, rovinnost, tepelná vodivost λ, teplotní roztažnost α (CTE) blízká Si a materiálům vrstev.</li>
    <li>Povrch keramiky je mikroskopicky drsný (zrna po sintraci) → kapilární smáčení, fyzikální vazba skla.</li>
  </ul>
  <h3>Pro srovnání – organické substráty</h3>
  <div class="tbl"><table>
    <tr><th>Parametr</th><th>FR-2</th><th>FR-4</th><th>GI (polyimid)</th><th>GT (PTFE)</th></tr>
    <tr><td>ε<sub>r</sub> (Relativní permitivita, 1 MHz)</td><td>4,5</td><td>4,9</td><td>4,5</td><td>2,1</td></tr>
    <tr><td>λ (Tepelná vodivost) [W/(m·K)]</td><td>0,24</td><td>0,25</td><td>0,35</td><td>0,4</td></tr>
    <tr><td>α (Teplotní roztažnost, CTE) [ppm/K]</td><td>11</td><td>11 (x,y ~16)</td><td>11–14</td><td>13</td></tr>
    <tr><td>T<sub>g</sub> (Teplota skelného přechodu) [°C]</td><td>80</td><td>120–140</td><td>220–300</td><td>–</td></tr>
    <tr><td>Materiál</td><td>papír/fenol</td><td>skelná tkanina/epoxid</td><td>skelná tkanina/polyimid</td><td>skelná tkanina/teflon (VF)</td></tr>
  </table></div>
  <p>Ohebné substráty: <b>polyimid (Kapton)</b> – do 450 °C krátkodobě (trvale ~135 °C), 25–75 µm, dražší; <b>polyester (Mylar)</b> – levný, jen do ~85 °C (nelze pájet přetavením), 75–125 µm.</p>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li>Substrát = nosič vrstev a součástek, propojení, izolace, odvod tepla, mechanická kompaktnost, chemická odolnost. Keramika pro vysokou spolehlivost, teploty, VF, výkon (medicína, letectví, automotive, mikrovlny).</li><li><b>Tape casting</b> (lití fólií, metoda „doctor blade“) – kontinuální výroba tenkých keramických pásek (desítky µm až ~1 mm).</li><li><b>Příprava suspenze (slurry)</b>: keramický prášek (Al₂O₃ + slinovací přísady/sklo) + rozpouštědlo + disperzant + pojivo (PVB) + plastifikátor → mletí v kulovém mlýnu → odvzdušnění (vakuum), filtrace.</li><li><b>Lití</b>: suspenze z rezervoáru teče pod <b>stěrkou (doctor blade)</b> na pohyblivou nosnou fólii (PET/Mylar, ocelový pás); tloušťku určuje výška štěrbiny, rychlost pásu, viskozita, výška hladiny.</li><li><b>Sušení</b> (protiproud vzduchu, odpaření rozpouštědla) → <b>„green tape“</b> – pružná, opracovatelná.</li><li><b>Dále</b>: řezání/vysekávání, (vrtání prokovů, tisk, laminace u vícevrstvých), <b>vyhoření pojiva</b>, <b>slinování</b> (Al₂O₃ ~1500–1600 °C, smrštění ~15–20 %; LTCC ~850 °C), rýhování laserem, broušení/leštění (tenké vrstvy).</li><li><b>Aplikace</b>: substráty pro TLV/TNV a HIO, LTCC/HTCC multilayer, MLCC kondenzátory, piezoelektrika, palivové články (SOFC), senzory, pouzdra.</li><li><b>Typy</b>: 96 % Al₂O₃ (TLV, tepelná vodivost λ ≈ 24–35 W/m·K, roztažnost α (CTE) 6,4–7 ppm/K, permitivita ε<sub>r</sub> 9), 99,5–99,6 % Al₂O₃ (tenké vrstvy, hladké), AlN (λ 170, CTE 4,5 ≈ Si, výkon), BeO (λ 250, toxický), LTCC (sklokeramika, ε<sub>r</sub> 5–8, Ag/Au, VF). Srovnání s organickými (FR-4).</li></ol>` }
  ]
},

{
  id: "1.5",
  idea: R`<b>Princip</b>: TLV = <b>aditivní</b>, nevakuová (sítotisk, sušení, výpal ~850 °C), heterogenní amorfní struktura. TNV = <b>subtraktivní</b>, vakuová depozice (PVD: napařování, naprašování; CVD) celé plochy + <b>fotolitografie a leptání</b>.`,
  steps: [
    { t: "Srovnávací tabulka (přednáška 9)", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Hledisko</th><th>Tenkovrstvá technologie (TNV)</th><th>Tlustovrstvá technologie (TLV)</th></tr>
    <tr><td>Tloušťka</td><td>~5 nm až 2,4 µm</td><td>~2,4 µm až 24 µm</td></tr>
    <tr><td>Proces</td><td><b>nepřímý (subtraktivní)</b> – vakuová depozice celé plochy, fotolitografie, leptání</td><td><b>přímý (aditivní)</b> – sítotisk, sušení, výpal</td></tr>
    <tr><td>Struktura</td><td>homogenní (amorfní, polykrystalická, monokrystalická)</td><td>heterogenní (částice + sklo), amorfní</td></tr>
    <tr><td>Drahé kovy</td><td>problém se zpětným získáváním z leptacích lázní</td><td>snadné znovuzískání (odpad z čištění sít)</td></tr>
    <tr><td>Multilayer</td><td>obtížné – polyimid (MCM-D)</td><td>velmi levné a snadné (dielektrikum, LTCC)</td></tr>
    <tr><td>Odporové materiály</td><td>NiCr, TaN, (Cr–SiO cermet); 100–300 Ω/□</td><td>RuO₂, ruteničitany; 1 Ω/□ až 20 MΩ/□</td></tr>
    <tr><td>Odolnost rezistorů</td><td>citlivé na chemickou korozi (nutná pasivace)</td><td>pro nepříznivé podmínky a vysoké teploty</td></tr>
    <tr><td>Teplotní koeficient odporu TCR</td><td>do ±50 ppm/°C (běžně ±25, přesné ±5)</td><td>±50 až ±300 ppm/°C</td></tr>
    <tr><td>Teplotní stabilita, šum</td><td>vynikající stabilita, nízký šum</td><td>horší (sklo, rozhraní částic)</td></tr>
    <tr><td>Rozlišení čára/mezera</td><td>~25,4 µm (2,54 µm iontové leptání)</td><td>~120–300 µm (běžně), ~50–100 µm jemné</td></tr>
    <tr><td>Pořizovací náklady</td><td>&gt; 2 mil. \$ (vakuová technika, čisté prostory)</td><td>&lt; 0,5 mil. \$</td></tr>
    <tr><td>VF vlastnosti</td><td>lepší rozlišení a hladké vodiče → vhodné pro RF/mikrovlny</td><td>rozlišení a drsnost méně vhodné pro RF</td></tr>
    <tr><td>Kontaktovatelnost</td><td>lepší (čisté Au)</td><td>závislá na nečistotách pasty (sklo)</td></tr>
    <tr><td>Vodiče</td><td>homogenní</td><td>heterogenní</td></tr>
    <tr><td>Substrát</td><td>99,5–99,6 % Al₂O₃ leštěná (drsnost Ra &lt; 0,1 µm), sklo, Si, safír</td><td>96 % Al₂O₃, AlN, LTCC, ocel s izolací</td></tr>
    <tr><td>Dostavování R</td><td>laserem (přesnost až 0,01 %)</td><td>laserem nebo abrazivně (0,1–1 %)</td></tr>
  </table></div>` },
    { t: "Tenkovrstvý obvod – skladba", h: [],
      x: R`<figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 760 220" role="img" aria-label="Vrstvy tenkovrstvého obvodu">
    <g font-size="14">
      <rect x="80" y="160" width="600" height="40" fill="#f4efe6" stroke="#8c7a55"/><text x="380" y="185" text-anchor="middle" style="fill:#1d2433">substrát 99,6 % Al₂O₃ (leštěný)</text>
      <rect x="80" y="135" width="600" height="25" fill="#7f8c8d"/><text x="380" y="153" text-anchor="middle" style="fill:#fff">odporová vrstva NiCr / TaN (také adhezní)</text>
      <rect x="160" y="110" width="440" height="25" fill="#95a5a6"/><text x="380" y="128" text-anchor="middle" style="fill:#1d2433">bariérová vrstva Cr / TiW / Pd / Ni</text>
      <rect x="160" y="70" width="440" height="40" fill="#f1c40f"/><text x="380" y="95" text-anchor="middle" style="fill:#1d2433">vodivá vrstva Au (Cu, Al)</text>
      <text x="700" y="150" style="fill:var(--muted)" font-size="12">tam, kde</text><text x="700" y="166" style="fill:var(--muted)" font-size="12">se Au odleptá,</text><text x="700" y="182" style="fill:var(--muted)" font-size="12">zůstane rezistor</text>
    </g>
  </svg>
  <figcaption>Typická tenkovrstvá sendvičová struktura – rezistory vzniknou selektivním odleptáním vodivé a bariérové vrstvy.</figcaption>
  </figure>
  <ul>
    <li><b>Odporová vrstva</b> – rezistory, zároveň adhezní vrstva k substrátu (snadno oxiduje → oxidová vazba).</li>
    <li><b>Bariérová vrstva</b> – rozhraní mezi vodivou a odporovou vrstvou, adheze, prevence difuze.</li>
    <li><b>Vodivá vrstva</b> – signálové cesty, plošky (Au – bondování).</li>
  </ul>` },
    { t: "Depoziční metody tenkých vrstev", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>PVD – fyzikální</h4>
      <ul><li>materiál vstupuje v pevné fázi, nanášení na atomové úrovni</li>
      <li><b>Vakuové napařování</b>: odporový ohřev lodičky (W, Ta, Mo), <b>elektronovým svazkem</b> (vyšší výkonová hustota, drahé, problém se slitinami), <b>flash evaporation</b> (malé dávky na rozžhavenou lodičku → zachová složení slitiny)</li>
      <li><b>Katodové naprašování</b>: Ar plazma, ionty vyrážejí atomy z targetu (DC; RF pro izolanty); pomalé</li>
      <li><b>Magnetronové</b> – magnety prodlouží dráhu e⁻ → účinnější ionizace, rychlejší; <b>reaktivní</b> (+O₂, N₂ → oxidy, nitridy, např. TaN)</li>
      <li>adheze: oxidová vazba, předčištění Ar bombardováním</li></ul></div>
    <div class="card"><h4>CVD – chemické</h4>
      <ul><li>reaktanty v plynné fázi obsahují nanášené prvky, reakce na povrchu</li>
      <li>oxidace, epitaxe, difuze (polovodičové operace)</li>
      <li>dobré pokrytí schodů (konformní)</li></ul>
      <h4>Růst tenké vrstvy</h4>
      <p>tvorba zárodků → růst ostrůvků → spojování center → vyplňování mezer (není zcela homogenní).</p>
      <h4>Fotolitografie</h4>
      <p>nanesení fotorezistu → expozice přes masku (UV) → vyvolání → leptání nechráněných míst → odstranění rezistu.</p></div>
  </div>
  <details class="box"><summary><b>❓ Kdy bys zvolil(a) tenké a kdy tlusté vrstvy? Uveď dva příklady.</b></summary><p><b>TNV</b>: mikrovlnný filtr / anténní napáječ (přesná geometrie, hladké vodiče, nízké ztráty), přesná rezistorová síť pro A/D převodník (TCR ±5 ppm, souběh, stabilita). <b>TLV</b>: výkonový modul nebo automobilový senzor (vysoké teploty, robustnost, nízká cena, velký rozsah R<sub>□</sub>), topný element, levný multilayer HIO, LTCC pro středně VF aplikace.</p></details>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li><b>Princip</b>: TLV = <b>aditivní</b>, nevakuová (sítotisk, sušení, výpal ~850 °C), heterogenní amorfní struktura. TNV = <b>subtraktivní</b>, vakuová depozice (PVD: napařování, naprašování; CVD) celé plochy + <b>fotolitografie a leptání</b>.</li><li><b>Tloušťka</b>: TNV ~5 nm – 2,4 µm (desetiny až jednotky µm); TLV ~2,4 – 24 µm (desítky µm, o 2 řády víc).</li><li><b>Rozlišení</b>: TNV ~25 µm (až 2,5 µm iontovým leptáním); TLV ~100–300 µm (lepší s fotodefinovatelnými pastami).</li><li><b>Materiály</b>: TNV – odporová NiCr, TaN (Ta₂N), bariéra Cr/TiW/Pd/Ni, vodivá Au, Al, Cu; substrát leštěná 99,6 % Al₂O₃, sklo, Si. TLV – Ag, Pd/Ag, Au, Cu; RuO₂ + sklo; 96 % Al₂O₃.</li><li><b>Rezistory</b>: TNV 100–300 Ω/□, TCR do ±50 ppm/°C (až ±5), stabilní, homogenní, nízký šum, ale citlivé na korozi; TLV 1 Ω/□ – 20 MΩ/□, TCR ±50–300 ppm/°C, odolné do vysokých teplot a nepříznivých podmínek.</li><li><b>Ekonomika</b>: TNV vysoké pořizovací náklady (&gt; 2 mil. \$), problém se zpětným získáním drahých kovů z leptacích lázní; TLV nízké (&lt; 0,5 mil. \$), snadný recyklace past, levné multilayer.</li><li><b>Aplikace</b>: TNV – VF/mikrovlnné obvody, přesné rezistorové sítě, senzory, vysoká hustota; TLV – výkonové a automobilové HIO, senzory, topné elementy, levné multilayer.</li><li>Kontaktovatelnost: TNV lepší (čisté homogenní vodiče); TLV závisí na nečistotách (sklo na povrchu).</li></ol>` }
  ]
},

{
  id: "1.6",
  idea: R`Dva kroky: <b>upevnění čipu (die attach)</b> – eutektické pájení AuSi (363 °C)/AuSn (280 °C), epoxidová lepidla plněná Ag (120–175 °C), Ag-sklo (CERDIP), měkké pájky – a <b>elektrické propojení</b>.`,
  steps: [
    { t: "Montáž (upevnění) čipu – die attach", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Metoda</th><th>Teplota</th><th>Výhody</th><th>Nevýhody</th></tr>
    <tr><td><b>Eutektické pájení AuSi</b> (Au fólie / pokovení, Si zadní strany čipu)</td><td>eutektikum 363 °C, pájení ~400 °C</td><td>čistý proces bez kontaminace, vysoká pevnost ve střihu, vynikající tepelná vodivost, nízká zbytková vlhkost (hermetická pouzdra)</td><td>vysoká teplota → teplotní namáhání (vhodné substráty AlN, SiC s CTE ≈ Si); preformy obtížné pro automaty</td></tr>
    <tr><td><b>AuSn (80/20)</b></td><td>280 °C</td><td>výkonové a optoelektronické čipy, bez tavidla</td><td>cena</td></tr>
    <tr><td><b>Epoxidová lepidla</b> (vodivá – plněná Ag šupinkami; nevodivá)</td><td>vytvrzení 120–175 °C, 30–120 min</td><td>nízká cena, pružnost, snadná automatizace (dispensing, tamponový tisk), nízké tepelné namáhání → preferovaná u plastových i keramických pouzder</td><td>nižší tepelná vodivost, odplyňování, vlhkost, omezená teplotní odolnost</td></tr>
    <tr><td><b>Ag-plněné sklo</b> (anorganické)</td><td>tavení skla (zavíčkování CERDIP/CERQUAD)</td><td>66,6 % Ag + 16,6 % skla + 17 % organiky → po výpalu 80 % Ag / 20 % sklo; teplotní stabilita, bez dutin, levnější než AuSi</td><td>vysoká teplota</td></tr>
    <tr><td><b>Měkké pájky (Sn)</b></td><td>dle pájky</td><td>výkonové tranzistory, dobrá tepelná vodivost; zadní strana čipu pokovena NiCr, NiCrTi, TiNiAg</td><td>únava pájky při cyklování</td></tr>
  </table></div>` },
    { t: "Wire bonding (kontaktování mikrodrátkem)", h: [],
      x: R`<p>Nejrozšířenější metoda (miliardy spojů ročně). Požadavky na sváry: dokonalý vodivý spoj na čip i pouzdro, přesná orientace na čipu, mechanická pevnost, chemická odolnost, nesmí ovlivnit el. parametry ani vnášet pnutí.</p>
  <div class="tbl"><table>
    <tr><th>Princip</th><th>Energie</th><th>Teplota</th><th>Drát</th><th>Typ spoje</th></tr>
    <tr><td><b>Termokompresní (TC)</b></td><td>teplo + tlak (difuze mřížek)</td><td>250–380 °C</td><td>Au 25–125 µm</td><td>ball / wedge</td></tr>
    <tr><td><b>Ultrazvukové (US)</b></td><td>UZ kmity (30–120 kHz, typ. 60 kHz) + tlak – smykové tření rozruší oxidy, prolínání atomů</td><td>pokojová</td><td>Al–1 %Si (Al–Mg), Au</td><td>wedge</td></tr>
    <tr><td><b>Termosonické (TS)</b></td><td>teplo + tlak + UZ</td><td>~100–200 °C (nižší než TC)</td><td>Au, Cu, Ag</td><td>ball (1.) + stitch (2.)</td></tr>
  </table></div>
  <figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 260" role="img" aria-label="Ball a wedge bonding">
    <g font-size="13">
      <text x="220" y="22" text-anchor="middle" font-weight="700">Ball bonding (kuličkové)</text>
      <rect x="40" y="200" width="380" height="30" fill="#f4efe6" stroke="#8c7a55"/><text x="340" y="220" text-anchor="middle" style="fill:#1d2433">substrát / pouzdro</text>
      <rect x="60" y="170" width="120" height="30" fill="#9aa4b8"/><text x="120" y="190" text-anchor="middle" style="fill:#1d2433">čip</text>
      <rect x="90" y="164" width="40" height="6" fill="#bdc3c7"/>
      <ellipse cx="110" cy="158" rx="16" ry="8" fill="#f1c40f" stroke="#b7950b"/>
      <path d="M110 150 C 115 80, 240 60, 330 195" fill="none" stroke="#b7950b" stroke-width="3"/>
      <path d="M318 195 L345 195" stroke="#b7950b" stroke-width="5"/>
      <text x="110" y="120" text-anchor="middle" font-size="12">1. spoj: kulička</text>
      <text x="330" y="165" text-anchor="middle" font-size="12">2. spoj: stitch (klínek)</text>
      <text x="220" y="250" text-anchor="middle" style="fill:var(--muted)" font-size="12">Au/Cu drát, kapilára Al₂O₃/rubín, směr libovolný → rychlé</text>
      <text x="680" y="22" text-anchor="middle" font-weight="700">Wedge bonding (hranové)</text>
      <rect x="490" y="200" width="380" height="30" fill="#f4efe6" stroke="#8c7a55"/>
      <rect x="510" y="170" width="120" height="30" fill="#9aa4b8"/><text x="570" y="190" text-anchor="middle" style="fill:#1d2433">čip</text>
      <path d="M545 168 L585 168" stroke="#7f8c8d" stroke-width="5"/>
      <path d="M580 166 C 600 90, 720 90, 775 196" fill="none" stroke="#7f8c8d" stroke-width="3"/>
      <path d="M770 196 L805 196" stroke="#7f8c8d" stroke-width="5"/>
      <text x="565" y="150" text-anchor="middle" font-size="12">1. wedge</text><text x="790" y="170" text-anchor="middle" font-size="12">2. wedge</text>
      <text x="680" y="250" text-anchor="middle" style="fill:var(--muted)" font-size="12">Al drát, nástroj WC, UZ při pokojové T, nutná orientace v ose drátu</text>
    </g>
  </svg>
  <figcaption>Srovnání ball/stitch a wedge/wedge spojů</figcaption>
  </figure>
  <h3>Postup ball bondingu</h3>
  <ol>
    <li>vytvoření kuličky elektrickým výbojem (EFO) nebo plamínkem (FAB – free air ball);</li>
    <li>umístění kapiláry nad plošku čipu; 1. spoj tlakem, teplem a UZ;</li>
    <li>formování smyčky (přesná sekvence řízených pohybů);</li>
    <li>2. spoj (stitch) na plošku pouzdra/substrátu tlakem, teplem a UZ;</li>
    <li>odtržení drátu a nové FAB → další spoj.</li>
  </ol>
  <ul>
    <li><b>Wedge</b>: postup se 30 let téměř nezměnil; difuze materiálu drátu do plošky UZ kmitáním; nástroj z WC (TiC); drát musí být orientován v ose nástroje → automaty pomalejší (otáčení hlavy).</li>
    <li>UZ rameno: piezokroužky → těleso ramene (zesiluje kmity) → nástroj; ~60 kHz, délka ~12 cm.</li>
    <li>Silnější oxid na plošce → lépe <b>Al drát</b> (vlastní oxid lépe rozruší oxid plošky).</li>
    <li>Stud bumpy – ball bonding bez smyčky slouží k vytvoření Au bumpů pro flip chip.</li>
  </ul>` },
    { t: "Flip Chip", h: [],
      x: R`<ul>
    <li>Přímé elektrické i mechanické spojení; čip <b>aktivní stranou dolů (face down)</b>; vývody i v ploše čipu (area array) → <b>největší hustota</b>, nejkratší spoje, nejmenší parazitní L.</li>
    <li>Bumpy: <b>pájkové</b> (vysoká spolehlivost, vytvářené na čipu; 95Pb5Sn ~308 °C pro keramiku – nenataví se při montáži na DPS; 63Sn37Pb 183 °C; bezolovnaté), <b>Au stud bump</b> (UZ), Cu pilíře, polymerní. Pod bumpem UBM (under bump metallization – Ti/Ni/Au, Cr/Cu).</li>
    <li>Montáž: pájení (pasta, nebo přetavení kuliček s tavidlem – dipping), lepení vodivým lepidlem (ICA – levné, méně spolehlivé; <b>ACA/ACF</b> – anizotropní, slouží zároveň jako underfill), termokomprese.</li>
    <li><b>Underfill</b> – epoxid zatéká kapilárně pod čip, vyrovnává rozdíl CTE (Si 2,6 × FR-4 16 ppm/K), zlepšuje mechanickou a chemickou odolnost; plnivo SiO₂ (~60 % hm.) upraví CTE; <b>no-flow underfill</b> se nanáší před pájením (obsahuje tavidlo).</li>
    <li>Samovystředění při pájení (povrchové napětí); nevýhoda – nelze vizuálně kontrolovat, obtížná oprava, nutná rovinnost.</li>
  </ul>` },
    { t: "TAB a Beam lead", h: [],
      x: R`<ul>
    <li><b>TAB (Tape Automated Bonding)</b>: polyimidová páska s perforací (jako kinofilm), Cu fólie, fotoproces + leptání vývodů (vnitřní rozteč 50–100 µm, vnější 150–500 µm); <b>ILB</b> (inner lead bonding) – všechny vývody na čip naráz (gang bonding), test a burn-in na pásce, <b>OLB</b> na pouzdro/DPS.</li>
    <li>Varianty: <b>bumped chip</b> (Au bumpy na čipu, adhezní a bariérové vrstvy Ti 60 nm / Pd 40 nm / Au 200 nm) a <b>bumped tape</b> (bumpy vyleptané na Cu vývodech).</li>
    <li>Výhody: nízká parazitní indukčnost, přesná geometrie, pevnější spoj, impedanční přizpůsobení, test před montáží. Nevýhody: speciální páska pro každý čip, planarita – ustoupil FC a automatizovanému WB.</li>
    <li><b>Beam lead</b>: kovové nosníkové vývody vytvořené přímo na čipu přesahují přes okraj – montáž termokompresí (mikrovlnné diody).</li>
  </ul>` },
    { t: "Faktory ovlivňující kvalitu spoje", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Materiálové</h4><ul>
      <li>kombinace drát/ploška – <b>monometalické</b> spoje (Au–Au, Al–Al) nejspolehlivější;</li>
      <li><b>Au–Al</b>: difuze Al do Au mnohem rychlejší než naopak → <b>Kirkendallovy dutiny</b>, intermetalika (AuAl₂ – „purple plague“, Au₅Al₂ – „white plague“), růst odporu, křehnutí; výrazné nad <b>170 °C</b>; Au/Al vydrží 500 h při 195 °C vs. monometalický 3000 h; Pd v Au difuzi snižuje;</li>
      <li>tvrdost a tloušťka metalizace (měkká Au ploška), drsnost, sklo na TLV ploškách (mixed bonded pasty lepší);</li>
      <li>kompatibilita TLV past: Au – Au wire; Pd/Au, Pt/Au, Ag, Pd/Ag – Al wire (viz tabulka).</li></ul></div>
    <div class="card"><h4>Procesní a prostředí</h4><ul>
      <li><b>čistota povrchů</b> – organické (rozpouštědla, plazma) a iontové nečistoty (voda) – koroze, povrchový náboj; trend no-clean + čisté prostory (třída ≤ 10 000);</li>
      <li><b>oxidy</b> na ploškách (Al) – skladování čipů v suchých boxech s N₂, ESD-bezpečné;</li>
      <li>parametry: přítlačná síla, UZ výkon, čas, teplota stolku/kapiláry; tvar a výška smyčky (zkrat na hranu čipu, sagging);</li>
      <li>stav a opotřebení nástroje (kapilára, wedge), velikost FAB, vibrace, upnutí substrátu;</li>
      <li>ESD (čipy bez ochrany pouzdra), operátor.</li></ul></div>
  </div>
  <h3>Kompatibilita TLV vodičů s montážními metodami</h3>
  <div class="tbl"><table>
    <tr><th>Materiál</th><th>Au</th><th>Pd/Au</th><th>Pt/Au</th><th>Ag</th><th>Pd/Ag</th><th>Pt/Ag</th><th>Pt/Pd/Ag</th><th>Cu</th></tr>
    <tr><td>Au wire bonding</td><td>✔</td><td>✘</td><td>✘</td><td>✔</td><td>✘</td><td>✘</td><td>✘</td><td>✘</td></tr>
    <tr><td>Al wire bonding</td><td>✘</td><td>✔</td><td>✔</td><td>✘</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td></tr>
    <tr><td>Eutektické AuSi</td><td>✔</td><td>✘</td><td>✘</td><td>✘</td><td>✘</td><td>✘</td><td>✘</td><td>✘</td></tr>
    <tr><td>SnPb pájka</td><td>✘</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td></tr>
    <tr><td>Epoxidové lepení</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✔</td><td>✘</td></tr>
  </table></div>
  <h3>Testování spojů</h3>
  <ul>
    <li><b>Pull test</b> – háček pod smyčkou, měří se síla odtržení a místo porušení (krček nad kuličkou, 1./2. spoj, odtržení plošky).</li>
    <li><b>Shear test (střih)</b> – nůž ustřihne kuličku/čip, měří adhezi spoje a die attach.</li>
    <li>Optická kontrola (tvar kuličky, deformace wedge, poloha), RTG, teplotní cyklování.</li>
  </ul>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li>Dva kroky: <b>upevnění čipu (die attach)</b> – eutektické pájení AuSi (363 °C)/AuSn (280 °C), epoxidová lepidla plněná Ag (120–175 °C), Ag-sklo (CERDIP), měkké pájky – a <b>elektrické propojení</b>.</li><li>Metody propojení: <b>Wire bonding (WB)</b>, <b>Flip Chip (FC)</b>, <b>TAB</b>, <b>Beam Lead</b>. WB = 2 operace (upevnit + propojit), ostatní = mechanické i elektrické spojení najednou.</li><li><b>WB – principy</b>: <b>termokomprese</b> (teplo 250–380 °C + tlak, Au drát), <b>ultrazvuk</b> (UZ 30–120 kHz (60 kHz) + tlak, pokojová teplota, Al/AlSi1 drát), <b>termosonické</b> (teplo ~150 °C + tlak + UZ, Au/Cu drát).</li><li><b>Ball bonding</b> (kulička výbojem EFO, keramická kapilára, Au/Cu, 2. spoj „stitch“, libovolný směr – rychlejší) × <b>wedge bonding</b> (klínový nástroj z WC/TiC, Al drát, oba spoje klínové, nutná orientace drátu, pokojová teplota, jemná rozteč).</li><li><b>Flip chip</b>: čip aktivní stranou dolů na bumpech (pájkové 95Pb5Sn / 63Sn37Pb / SAC, Au stud bumpy, Cu pilíře); nejvyšší hustota vývodů, nejkratší spoje; <b>underfill</b> (epoxid + ~60 % SiO₂, kapilární / no-flow) vyrovná CTE; lepení ACA/ICA.</li><li><b>TAB</b>: polyimidová páska s vyleptanými Cu vývody, ILB na čip, OLB na DPS; bumped chip / bumped tape; možnost testu a burn-in před montáží.</li><li><b>Materiály</b>: drátky Au (25 µm, ball), Al–1 %Si (wedge), Cu (levná, tvrdá, ochranná atmosféra), Ag; plošky Al (čip), Au, Ni/Au, Pd/Ag (TLV); kapiláry Al₂O₃/rubín, wedge nástroje WC.</li><li><b>Faktory kvality</b>: čistota povrchu (organické a iontové nečistoty – plazma), oxidy (Al), tvrdost a tloušťka metalizace, parametry (síla, UZ výkon, čas, teplota), stav nástroje, tvar smyčky, <b>intermetalika Au–Al</b> (purple plague, Kirkendallovy dutiny &gt; 170 °C), skladování (suché N₂ boxy), ESD, vibrace. Kontrola: <b>pull test</b>, <b>shear test</b>, optika.</li></ol>` }
  ]
},

{
  id: "1.7",
  idea: R`<b>Leaching (vyluhování, rozpouštění metalizace)</b> = rozpouštění tenké kovové vrstvy (pájecí plošky, metalizace vývodů) v <b>roztavené pájce</b> s obsahem Sn → ploška se ztenčí až zmizí.`,
  steps: [
    { t: "Co je leaching", h: [],
      x: R`<p>Leaching (česky <i>vyluhování</i>, rozpouštění metalizace) je jev, při kterém se kovová metalizace pájecí plošky nebo vývodu <b>rozpouští v roztavené pájce</b>. Pájky na bázi cínu (SnPb, SAC) mají vysokou schopnost rozpouštět drahé kovy. U tlustých a tenkých vrstev, kde má metalizace jen jednotky až desítky µm, může ploška během pájení <b>úplně zmizet</b> – pájka se pak nemá na čem smáčet (odsmáčení), spoj ztrácí adhezi k substrátu.</p>
  <figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 230" role="img" aria-label="Leaching">
    <g font-size="13">
      <text x="210" y="22" text-anchor="middle" font-weight="700">Před pájením</text>
      <rect x="40" y="160" width="340" height="40" fill="#f4efe6" stroke="#8c7a55"/><text x="210" y="185" text-anchor="middle" style="fill:#1d2433">keramický substrát</text>
      <rect x="90" y="140" width="240" height="20" fill="#d9d9d9" stroke="#7f8c8d"/><text x="210" y="155" text-anchor="middle" font-size="12" style="fill:#1d2433">Ag / Au metalizace (10 µm)</text>
      <path d="M120 140 Q210 60 300 140 Z" fill="#9aa4b8" opacity=".9"/><text x="210" y="118" text-anchor="middle" style="fill:#1d2433">roztavená pájka Sn</text>
      <text x="680" y="22" text-anchor="middle" font-weight="700">Po (dlouhém / opakovaném) pájení</text>
      <rect x="510" y="160" width="340" height="40" fill="#f4efe6" stroke="#8c7a55"/>
      <rect x="560" y="152" width="40" height="8" fill="#d9d9d9" stroke="#7f8c8d"/><rect x="760" y="152" width="40" height="8" fill="#d9d9d9" stroke="#7f8c8d"/>
      <path d="M600 160 Q680 80 760 160 Z" fill="#9aa4b8" opacity=".9"/>
      <g fill="#7f8c8d"><circle cx="650" cy="130" r="3"/><circle cx="690" cy="120" r="3"/><circle cx="720" cy="140" r="3"/><circle cx="670" cy="148" r="3"/></g>
      <text x="680" y="215" text-anchor="middle" style="fill:#c23b3b">metalizace rozpuštěna v pájce → spoj „visí“ na keramice → odsmáčení, ztráta adheze</text>
    </g>
  </svg>
  <figcaption>Leaching: atomy kovu plošky přecházejí do roztavené pájky</figcaption>
  </figure>` },
    { t: "Příčiny", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Rozpustnost kovů v cínu (250 °C)</h4>
      <table><tr><th>Kov</th><th>Rozpustnost [hm. %]</th><th>Rychlost leachingu</th></tr>
      <tr><td>Au</td><td><b>15</b></td><td>velmi vysoká</td></tr>
      <tr><td>Ag</td><td>6</td><td>vysoká</td></tr>
      <tr><td>Pt</td><td>1</td><td>nízká</td></tr>
      <tr><td>Pd</td><td>~0,5</td><td>nízká</td></tr>
      <tr><td>Cu</td><td>(nižší)</td><td>odolná</td></tr>
      <tr><td>Ni</td><td>velmi nízká</td><td>bariéra</td></tr></table></div>
    <div class="card"><h4>Procesní faktory</h4><ul>
      <li>vysoká <b>teplota</b> pájky (rozpustnost i rychlost difuze rostou exponenciálně),</li>
      <li>dlouhá <b>doba v tekutém stavu</b> (TAL, dlouhý kontakt s vlnou),</li>
      <li><b>opakované přetavení</b> (oboustranná montáž, opravy, rework),</li>
      <li>proudění pájky (pájení vlnou, ponor) – stále „čerstvá“ nenasycená pájka,</li>
      <li><b>tenká</b> nebo porézní metalizace (TLV vodiče se sklem),</li>
      <li>pájka bez obsahu daného kovu (nenasycená).</li></ul></div>
  </div>` },
    { t: "Předcházení leachingu", h: [],
      x: R`<ol>
    <li><b>Legování vodivých past</b>: Pd/Ag (typ. 4 : 1), Pt/Ag, Pd/Pt/Ag, Pt/Au, Pd/Au – paládium/platina snižují rozpustnost (a u Ag i elektromigraci). Při pájení SnPb na Au vždy slitina Au s Pt nebo Pd.</li>
    <li><b>Bariérová vrstva niklu</b> na plošce (Ni + tenké Au/Ag pro pájitelnost; ENIG na DPS). Ni se rozpouští velmi pomalu.</li>
    <li><b>Pájky nasycené daným kovem</b> – Sn62Pb36Ag2 (2 % Ag), SAC305 obsahuje Ag (omezuje rozpouštění Ag plošek).</li>
    <li><b>Řízení procesu</b>: co nejnižší teplota a nejkratší doba nad liquidem, minimální počet přetavení a oprav.</li>
    <li><b>Tlustší metalizace</b>, dvojitý tisk plošek, Cu vodiče (velmi odolné vůči leachingu).</li>
    <li>Pro Au metalizace: pájky na bázi <b>In</b> (InPb) – malá rozpustnost Au; nebo eutektické AuSn, lepení.</li>
  </ol>` },
    { t: "Intermetalické sloučeniny (IMC) v pájeném spoji", h: [],
      x: R`<p>Pájení je spojení přídavným kovem, kde ke spoji dochází <b>oboustrannou difuzí</b> atomů pájky a spojovaného kovu při teplotě nižší, než je teplota tavení spojovaných materiálů. Na rozhraní vzniká <b>intermetalická vrstva</b> – sloučenina s definovaným stechiometrickým poměrem a vlastní krystalovou mřížkou (tvrdá, křehká, horší vodivost).</p>
  <figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 250" role="img" aria-label="IMC vrstvy">
    <g font-size="13">
      <rect x="80" y="40" width="740" height="70" fill="#9aa4b8"/><text x="450" y="80" text-anchor="middle" style="fill:#1d2433" font-weight="700">pájka (Sn-Ag-Cu / Sn-Pb)</text>
      <path d="M80 110 L120 95 L160 110 L200 92 L240 110 L280 96 L320 110 L360 90 L400 110 L440 95 L480 110 L520 93 L560 110 L600 96 L640 110 L680 92 L720 110 L760 95 L800 110 L820 104 L820 130 L80 130 Z" fill="#e67e22"/>
      <text x="450" y="124" text-anchor="middle" style="fill:#1d2433" font-weight="700">Cu₆Sn₅ (η) – „scallops“</text>
      <rect x="80" y="130" width="740" height="14" fill="#c0392b"/><text x="840" y="141" font-size="12">Cu₃Sn (ε)</text>
      <rect x="80" y="144" width="740" height="60" fill="#d35400" opacity=".55"/><text x="450" y="180" text-anchor="middle" style="fill:#1d2433" font-weight="700">Cu (ploška)</text>
      <g fill="#fff" stroke="#333"><circle cx="300" cy="137" r="3"/><circle cx="520" cy="138" r="3"/><circle cx="610" cy="137" r="3"/></g>
      <text x="450" y="228" text-anchor="middle" style="fill:var(--muted)">Kirkendallovy dutiny (○) vznikají při stárnutí v Cu₃Sn vlivem nestejných difuzních rychlostí</text>
    </g>
  </svg>
  <figcaption>Pájka na Cu plošce: Cu₆Sn₅ na straně pájky, tenká Cu₃Sn na straně mědi</figcaption>
  </figure>
  <div class="tbl"><table>
    <tr><th>Systém</th><th>IMC</th><th>Poznámka</th></tr>
    <tr><td>Sn–Cu</td><td>Cu₆Sn₅ (η), Cu₃Sn (ε)</td><td>nejčastější (DPS, Cu vodiče); Cu₃Sn roste při stárnutí, Kirkendallovy dutiny</td></tr>
    <tr><td>Sn–Ni</td><td>Ni₃Sn₄</td><td>pomalý růst → Ni jako bariéra (ENIG); „black pad“ při špatném ENIG</td></tr>
    <tr><td>Sn–Au</td><td>AuSn₄ (AuSn₂, AuSn)</td><td><b>zkřehnutí</b> spoje při &gt; ~3 hm. % Au v pájce (tlusté Au na plošce)</td></tr>
    <tr><td>Sn–Ag</td><td>Ag₃Sn</td><td>desky/jehlice v SAC; velké desky snižují pevnost</td></tr>
    <tr><td>Au–Al (bonding)</td><td>AuAl₂, Au₅Al₂, Au₄Al…</td><td>„purple/white plague“, Kirkendallovy dutiny – riziko nad 170 °C</td></tr>
  </table></div>
  <h3>Význam IMC – „dobrý sluha, zlý pán“</h3>
  <div class="cards">
    <div class="box"><h3>Pozitivní</h3> Vznik tenké souvislé IMC vrstvy (řádově 1–4 µm) je <b>podmínkou a důkazem</b> metalurgického spojení – pájka smočila povrch. Bez IMC by šlo jen o „přilepení“ (studený spoj).</div>
    <div class="box"><h3>Negativní</h3> IMC jsou <b>křehké</b>, mají jiný CTE a vyšší odpor. Tlustá vrstva (vysoká teplota, dlouhý TAL, opakované přetavení, provoz za vysoké teploty) → praskání na rozhraní, únava při teplotních cyklech a ohybu, dutiny, snížení spolehlivosti. Tloušťka roste přibližně <b>∝ √t</b> a exponenciálně s teplotou (Arrhenius).</div>
  </div>
  <details class="box"><summary><b>❓ Proč zlatý vodič v TLV obvodu nepájíme SnPb pájkou, ale Pd/Ag ano?</b></summary><p>Au má v Sn rozpustnost ~15 % (při 250 °C) – tenká Au vrstva se rychle rozpustí (leaching) a vzniklé AuSn₄ spoj zkřehčí. Pd/Ag má Pd (rozpustnost ~0,5 %), které rozpouštění brzdí, a Ag navíc snižuje elektromigraci. Proto: Au → wire bonding (Au drát), eutektické AuSi; Pd/Ag, Pt/Ag → pájení.</p></details>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li><b>Leaching (vyluhování, rozpouštění metalizace)</b> = rozpouštění tenké kovové vrstvy (pájecí plošky, metalizace vývodů) v <b>roztavené pájce</b> s obsahem Sn → ploška se ztenčí až zmizí.</li><li><b>Příčiny</b>: vysoká rozpustnost drahých kovů v Sn (při 250 °C: Au ≈ 15 %, Ag ≈ 6 %, Pt ≈ 1 %, Pd ≈ 0,5 % hm.), vysoká teplota, dlouhá doba v tekutém stavu (dwell, vícenásobné přetavení, opravy), tenká metalizace, proudění pájky (vlna), pájka nesaturovaná daným kovem.</li><li><b>Důsledky</b>: nesmáčení/odsmáčení, ztráta adheze plošky, přerušení spoje, zkřehnutí spoje (Au → AuSn₄), snížení spolehlivosti.</li><li><b>Prevence</b>: slitiny Pd/Ag, Pt/Ag, Pt/Au, Pd/Au místo čistého Ag/Au; <b>bariérová vrstva Ni</b> (ENIG – Ni + tenké Au); pájky nasycené Ag (Sn62Pb36Ag2, SAC); nižší teplota a kratší čas, méně přetavení; tlustší metalizace; Cu vodiče (odolné); pro Au pájky na bázi In.</li><li><b>Intermetalické sloučeniny (IMC)</b> vznikají reakcí Sn s kovem plošky: <b>Cu₆Sn₅</b> (η, u pájky, „scallops“), <b>Cu₃Sn</b> (ε, u Cu, roste stárnutím), <b>Ni₃Sn₄</b>, <b>AuSn₄</b>, Ag₃Sn (desky v SAC).</li><li><b>Význam</b>: tenká souvislá IMC vrstva (~1–4 µm) je <b>důkazem metalurgického spoje</b> (smáčení) – bez ní není spoj. Nadměrná vrstva je <b>křehká</b>, roste s časem a teplotou (difuze ~√t), způsobuje praskání, Kirkendallovy dutiny, zvýšení odporu → klesá spolehlivost (únava při teplotních cyklech).</li></ol>` }
  ]
},

{
  id: "1.8",
  idea: R`<b>Přetavení (reflow)</b> = 2 kroky: nanesení pájecí pasty (šablonový tisk, dispenzer) + osazení → ohřev definovaným <b>teplotním profilem</b> (předehřev, aktivace tavidla/soak, přetavení – peak, chlazení). RTS vs. RSS profil.`,
  steps: [
    { t: "Pájení – základy", h: [],
      x: R`<ul>
    <li>Pájení = spojování kovových částí přídavným roztaveným kovem (pájkou); spoj vzniká oboustrannou difuzí při teplotě nižší, než je teplota tavení spojovaných materiálů.</li>
    <li>Ruční (opravy, speciální součástky) × strojní: <b>přetavením</b> (SMT), <b>vlnou</b> (THT, lepené SMD), <b>selektivní</b> (THT na SMD deskách).</li>
    <li>Pájecí pasta = prášek pájky (~88–90 hm. %, kuličky typ 3–5: 25–45 / 15–25 µm) + tavidlo (~10 hm. %, ~50 % objemu). Pájky: <b>SnPb 63/37 (eutektikum 183 °C)</b>, <b>SAC305 (Sn96,5Ag3Cu0,5, 217–220 °C)</b>, SnBi (138 °C, nízkoteplotní).</li>
  </ul>` },
    { t: "Teplotní profil", h: [],
      x: R`<figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 330" role="img" aria-label="Reflow profil">
    <g font-size="13">
      <line x1="70" y1="290" x2="870" y2="290" stroke="#5d6779"/><line x1="70" y1="290" x2="70" y2="30" stroke="#5d6779"/>
      <text x="470" y="322" text-anchor="middle" style="fill:var(--muted)">čas [s] (celkem ~ 4–6 min)</text>
      <text x="22" y="160" transform="rotate(-90 22 160)" text-anchor="middle" style="fill:var(--muted)">T [°C]</text>
      <g style="fill:var(--muted)" font-size="11"><text x="62" y="294" text-anchor="end">25</text><text x="62" y="194" text-anchor="end">150</text><text x="62" y="162" text-anchor="end">200</text><text x="62" y="128" text-anchor="end">217</text><text x="62" y="82" text-anchor="end">245</text></g>
      <line x1="70" y1="125" x2="870" y2="125" stroke="#c23b3b" stroke-dasharray="4 4"/><text x="860" y="118" text-anchor="end" style="fill:#c23b3b" font-size="12">liquidus SAC 217 °C</text>
      <path d="M70 288 L230 192 L420 160 L500 125 L560 80 L620 125 L760 260 L860 285" fill="none" stroke="#2457d6" stroke-width="3.5"/>
      <path d="M70 288 L560 80 L620 125 L760 260 L860 285" fill="none" stroke="#0f8f7a" stroke-width="2.5" stroke-dasharray="7 5"/>
      <text x="300" y="150" style="fill:#2457d6" font-weight="700">RSS (sedlový: ramp–soak–spike)</text>
      <text x="320" y="240" style="fill:#0f8f7a" font-weight="700">RTS (lineární: ramp-to-spike)</text>
      <g font-size="12"><text x="140" y="270">předehřev 1–3 °C/s</text><text x="320" y="185">soak 150–200 °C, 60–120 s</text><text x="560" y="70" text-anchor="middle">peak 235–250 °C</text><text x="560" y="140" text-anchor="middle">TAL 45–90 s</text><text x="700" y="210">chlazení 2–4 °C/s</text></g>
    </g>
  </svg>
  <figcaption>Profil pro bezolovnatou pájku SAC (pro SnPb: liquidus 183 °C, peak ~210–225 °C)</figcaption>
  </figure>
  <div class="tbl"><table>
    <tr><th>Zóna</th><th>Účel</th><th>Chyby při špatném nastavení</th></tr>
    <tr><td>Předehřev (ramp)</td><td>postupný ohřev, odpaření rozpouštědel, minimalizace teplotního šoku</td><td>příliš rychle → rozstřik, kuličky pájky, praskání keramických C, „popcorn“</td></tr>
    <tr><td>Stabilizace (soak)</td><td>vyrovnání ΔT na desce, aktivace tavidla (odstranění oxidů)</td><td>krátký → velké ΔT, tombstoning; dlouhý → vyčerpání tavidla, oxidace, voidy</td></tr>
    <tr><td>Přetavení (spike, TAL)</td><td>roztavení pájky, smáčení, vznik IMC</td><td>nízký peak/krátký TAL → studené spoje, head-in-pillow; vysoký/dlouhý → tlusté IMC, poškození součástek a DPS, leaching</td></tr>
    <tr><td>Chlazení</td><td>ztuhnutí, jemnozrnná struktura</td><td>pomalé → hrubá zrna; příliš rychlé → pnutí, praskliny</td></tr>
  </table></div>
  <p><b>RTS</b> (lineární nárůst) – méně problémů se smáčením, tavidlo vydrží déle, nižší spotřeba energie, jednodušší; <b>RSS</b> (sedlový) – lepší vyrovnání teplot u složitých/hmotných desek. Klasifikační profil pouzder podle <b>J-STD-020</b> (max. teplota těla pouzdra, MSL). Parametry: T<sub>peak</sub>, TAL (time above liquidus), ΔT mezi místy desky; termočlánky i pod BGA a u hmotných součástek.</p>` },
    { t: "Metody přetavení podle přestupu tepla", h: [],
      x: R`<div class="eq"><div class="row">Vedení: Φ = λ·S·ΔT / d &nbsp;&nbsp;|&nbsp;&nbsp; Proudění: Φ = α·S·(T<sub>plyn</sub> − T<sub>povrch</sub>) &nbsp;&nbsp;|&nbsp;&nbsp; Záření: Φ = ε·σ·S·(T₁⁴ − T₂⁴)<br><small>λ – tepelná vodivost, α (h) – součinitel přestupu tepla, ε – emisivita, σ = 5,67·10⁻⁸ W/(m²K⁴)</small></div></div>
  <div class="tbl"><table>
    <tr><th>Metoda</th><th>Přenos tepla</th><th>Výhody</th><th>Nevýhody</th><th>Použití</th></tr>
    <tr><td><b>Infračervené (IR)</b></td><td>záření (krátkovlnné NIR lampy, středovlnné panelové zářiče)</td><td>jednoduché, levné, rychlý ohřev, bezkontaktní, nízká spotřeba</td><td>absorpce závisí na <b>barvě, materiálu a povrchu</b> → nerovnoměrný ohřev, velké ΔT; <b>stínění</b> vysokými součástkami (BGA pod pouzdrem chladnější); přehřátí tmavých plastových pouzder</td><td>jednodušší desky, sušení, kombinace s konvekcí; opravárenské IR stanice</td></tr>
    <tr><td><b>Konvekce</b> (nucené proudění vzduch / N₂)</td><td>proudění – součinitel přestupu tepla α závisí na rychlosti a turbulenci plynu</td><td><b>rovnoměrný ohřev</b> nezávislý na barvě, malé ΔT, dobře řiditelné zóny; N₂ → menší oxidace, lepší smáčení (bezolovnaté); vysoká průchodnost</td><td>vyšší spotřeba energie a N₂, hlučnost; odfouknutí/posun malých součástek (0201); pomalejší ohřev masivních součástek</td><td><b>standard sériové výroby SMT</b></td></tr>
    <tr><td><b>IR + konvekce</b></td><td>kombinace</td><td>rychlost IR + rovnoměrnost konvekce</td><td>složitější pec</td><td>výroba</td></tr>
    <tr><td><b>Kondenzace v parách</b> (vapour phase, Galden PFPE)</td><td>kondenzace páry na chladnějším povrchu – uvolní <b>latentní teplo</b>; velmi vysoký přestup tepla</td><td>max. teplota = <b>bod varu</b> kapaliny (230 °C / 240 °C) → <b>nelze přehřát</b>; velmi rovnoměrné (ΔT ~ 1–2 °C) i u masivních a složitých desek; <b>inertní</b> prostředí bez O₂; nezávislé na barvě a geometrii</td><td>drahá kapalina (ztráty), nižší průchodnost (dávkové), původně příliš rychlý ohřev → tombstoning, voidy (řeší soft VP a vakuum); obtížnější řízení profilu</td><td>náročné desky (vojenství, letectví), velké BGA, prototypy, malé série</td></tr>
    <tr><td><b>Kondukce</b> (vyhřívaná deska / pás)</td><td>vedení ze spodní strany substrátu</td><td>jednoduché, levné, dobře vidět proces, rychlé pro tenké dobře vodivé substráty</td><td>jen <b>jednostranné ploché</b> substráty; DPS (FR-4, tepelná vodivost λ ≈ 0,3 W/(m·K)) vede teplo špatně; nerovnoměrnost při nerovném substrátu</td><td><b>HIO na keramice</b>, laboratoř (hot-plate), reballing</td></tr>
    <tr><td><b>Laser, horký pás (thermode), indukce, horký vzduch</b></td><td>lokální záření / vedení / indukce</td><td>selektivní, malé tepelné zatížení okolí</td><td>sekvenční (pomalé), drahé</td><td>flex, TAB OLB, konektory, opravy</td></tr>
  </table></div>` },
    { t: "Pohled oprav (rework)", h: [],
      x: R`<p>Opravárenská stanice <b>není uzavřený homogenní systém</b> jako pec → nerovnoměrnosti, ovlivnění okolí. Postup: předehřev celé desky zespodu (snížení ΔT a průhybu) + horní ohřev opravované součástky podle profilu → odpájení (vakuová pipeta) → čištění plošek → nanesení pasty/tavidla (mini-šablona) → osazení s optickým sesazením → přetavení → kontrola.</p>
  <div class="cards">
    <div class="card"><h4>Horkovzdušné stanice</h4><ul>
      <li>+ nízká cena, univerzálnost (trysky dle pouzder), kopírují konvekční pec;</li>
      <li>− horký vzduch <b>ofukuje okolní součástky</b> (natavení, odfouknutí) → kaptonová páska / fólie (lepidlo znečišťuje);</li>
      <li>− turbulentní proudění → <b>nerovnoměrný ohřev</b> velkých BGA;</li>
      <li>− tryska dosedající na DPS znemožní sledovat dvojí pokles;</li>
      <li>− mnoho provázaných parametrů (tlak, T, čas, tvar a vzdálenost trysky); nutný <b>stlačený vzduch</b>.</li></ul></div>
    <div class="card"><h4>IR stanice (středovlnné 2–8 µm)</h4><ul>
      <li>+ nejlepší poměr absorpce/reflexe → účinnost téměř <b>nezávislá na barvě a materiálu</b>;</li>
      <li>+ <b>rovnoměrný ohřev</b> plochy, nehrozí přehřátí;</li>
      <li>+ okolí neovlivněno – <b>nastavitelné clony (lamely)</b>;</li>
      <li>+ zářiče daleko → <b>optická kontrola procesu</b> (dvojí pokles);</li>
      <li>+ málo parametrů (teplota, čas), bez rozvodů vzduchu;</li>
      <li>− vyšší pořizovací cena. Hybridní stanice (IR + vzduch, ERSA HR600) kombinují obojí.</li></ul></div>
  </div>
  <div class="box"><h3>Výroba vs. oprava – shrnutí pro státnice</h3>
  Ve <b>výrobě</b> rozhoduje rovnoměrnost, průchodnost a opakovatelnost → konvekce (N₂), u náročných desek parní fáze. V <b>opravách</b> rozhoduje lokálnost ohřevu, neovlivnění okolí a kontrola procesu → IR/hybridní stanice se spodním předehřevem, horkovzdušné jako levná univerzální varianta; páječka jen pro vývodové součástky (u QFN chybné – tlak hrotu na vývod).</div>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li><b>Přetavení (reflow)</b> = 2 kroky: nanesení pájecí pasty (šablonový tisk, dispenzer) + osazení → ohřev definovaným <b>teplotním profilem</b> (předehřev, aktivace tavidla/soak, přetavení – peak, chlazení). RTS vs. RSS profil.</li><li>Teplo se šíří <b>zářením, prouděním, vedením a kondenzací</b> – podle toho dělíme metody.</li><li><b>IR (záření)</b>: zářiče (krátko-/středovlnné); jednoduché, levné, rychlé; ale absorpce závisí na barvě a materiálu → nerovnoměrný ohřev, <b>stínění</b> vysokými součástkami, přehřátí tmavých pouzder, velké ΔT.</li><li><b>Konvekce (nucené proudění horkého vzduchu/N₂)</b>: dnes standard ve výrobě; rovnoměrné, nezávislé na barvě, menší ΔT, N₂ omezí oxidaci; nevýhody – vyšší spotřeba energie a N₂, možnost odfouknutí malých součástek, přestup tepla závisí na rychlosti proudění. Kombinace IR + konvekce.</li><li><b>Kondenzace v parách (vapour phase, Galden)</b>: teplo z latentního tepla kondenzace; <b>max. teplota = bod varu</b> kapaliny (230/240 °C) → nelze přehřát, velmi rovnoměrné i u masivních desek, inertní prostředí bez O₂; nevýhody – cena kapaliny, nižší průchodnost, rychlý ohřev (tombstoning), řízení profilu (soft VP, vakuum).</li><li><b>Kondukce (vedení)</b>: vyhřívaná deska/pás – jednostranné keramické substráty (HIO), jednoduché; nelze pro oboustranné/tlusté DPS.</li><li>Selektivní: laser, horký pás (thermode/hot bar), indukce, horký vzduch – lokální ohřev.</li><li><b>Opravy</b>: horkovzdušné stanice (levné, univerzální; ofukují okolí, turbulence → nerovnoměrný ohřev, nutný stlačený vzduch, kaptonová páska), <b>IR stanice</b> (středovlnné 2–8 µm, rovnoměrný ohřev nezávislý na barvě, clony, vizuální kontrola procesu, málo parametrů; vyšší cena), hybridní (IR + vzduch, ERSA HR600), spodní předehřev, páječka (ne pro BGA/QFN).</li></ol>` }
  ]
},

{
  id: "1.9",
  idea: R`<b>QFN</b> (Quad Flat No-lead; DFN, MLF, SON, LLP…): plochý leadframe pouzdřený výliskem, kontakty na spodní straně po obvodu + <b>centrální (termální) ploška</b>; malé rozměry, nízká výška, <b>nízká indukčnost</b>, výborný odvod tepla, levné. Dělení punched × sawn; vývody typu E, S, <b>WS (wettable flanks)</b> pro AOI.`,
  steps: [
    { t: "Základní pojmy pouzdření", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Co označení popisuje</th><th>Příklady</th></tr>
    <tr><td>provedení vnějších připojení</td><td>QFN, BGA, LGA</td></tr>
    <tr><td>propojení čipu uvnitř sestavy</td><td>wire bonding, flip-chip</td></tr>
    <tr><td>výrobní přístup</td><td>wafer-level packaging (WLP)</td></tr>
    <tr><td>uspořádání více čipů nebo pouzder</td><td>SiP, PoP</td></tr>
  </table></div>
  <p>Jedna součástka může kombinovat více označení (např. flip-chip BGA, flip-chip QFN).</p>` },
    { t: "QFN a ploché bezvývodové pouzdro", h: [],
      x: R`<figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 260" role="img" aria-label="Řez QFN a BGA">
    <g font-size="12">
      <text x="210" y="20" text-anchor="middle" font-weight="700" font-size="14">QFN – řez</text>
      <rect x="40" y="200" width="340" height="26" fill="#2e7d32" opacity=".7"/><text x="210" y="218" text-anchor="middle" style="fill:#fff">DPS</text>
      <rect x="60" y="80" width="300" height="100" fill="#37474f" rx="3"/><text x="210" y="110" text-anchor="middle" style="fill:#fff">epoxidový výlisek</text>
      <rect x="160" y="140" width="100" height="16" fill="#90a4ae"/><text x="210" y="152" text-anchor="middle" style="fill:#1d2433" font-size="11">čip</text>
      <rect x="140" y="156" width="140" height="24" fill="#d4a017"/><text x="210" y="173" text-anchor="middle" style="fill:#1d2433" font-size="11">termální ploška (leadframe)</text>
      <rect x="60" y="164" width="40" height="16" fill="#d4a017"/><rect x="320" y="164" width="40" height="16" fill="#d4a017"/>
      <path d="M180 140 Q120 110 85 164" fill="none" stroke="#f1c40f" stroke-width="2"/><path d="M240 140 Q300 110 335 164" fill="none" stroke="#f1c40f" stroke-width="2"/>
      <rect x="58" y="180" width="46" height="20" fill="#9aa4b8"/><rect x="316" y="180" width="46" height="20" fill="#9aa4b8"/>
      <rect x="150" y="180" width="25" height="20" fill="#9aa4b8"/><rect x="185" y="180" width="25" height="20" fill="#9aa4b8"/><rect x="220" y="180" width="25" height="20" fill="#9aa4b8"/><rect x="255" y="180" width="18" height="20" fill="#9aa4b8"/>
      <rect x="190" y="200" width="8" height="26" fill="#fff" stroke="#999"/><rect x="230" y="200" width="8" height="26" fill="#fff" stroke="#999"/>
      <text x="210" y="248" text-anchor="middle" style="fill:var(--muted)">pájka jen ~50–75 µm (standoff), okénkový tisk na termální plošku, tepelné prokovy</text>
      <text x="680" y="20" text-anchor="middle" font-weight="700" font-size="14">BGA (wire-bonded PBGA) – řez</text>
      <rect x="500" y="200" width="360" height="26" fill="#2e7d32" opacity=".7"/><text x="680" y="218" text-anchor="middle" style="fill:#fff">DPS</text>
      <rect x="520" y="140" width="320" height="16" fill="#8d6e63"/><text x="680" y="152" text-anchor="middle" style="fill:#fff" font-size="11">substrát pouzdra (BT laminát)</text>
      <rect x="560" y="70" width="240" height="70" fill="#37474f" rx="3"/><text x="680" y="95" text-anchor="middle" style="fill:#fff">výlisek</text>
      <rect x="640" y="122" width="80" height="18" fill="#90a4ae"/><text x="680" y="135" text-anchor="middle" style="fill:#1d2433" font-size="11">čip</text>
      <path d="M645 124 Q610 105 590 140" fill="none" stroke="#f1c40f" stroke-width="2"/><path d="M715 124 Q750 105 770 140" fill="none" stroke="#f1c40f" stroke-width="2"/>
      <g fill="#b0bec5" stroke="#78909c"><circle cx="545" cy="178" r="20"/><circle cx="595" cy="178" r="20"/><circle cx="645" cy="178" r="20"/><circle cx="695" cy="178" r="20"/><circle cx="745" cy="178" r="20"/><circle cx="795" cy="178" r="20"/></g>
      <text x="680" y="248" text-anchor="middle" style="fill:var(--muted)">kuličky (Ø 0,3–0,76 mm) se při přetavení zborí – samovystředění, dvojí pokles</text>
    </g>
  </svg>
  <figcaption>QFN vs. BGA: QFN má kontakty a termální plošku zarovnané se spodkem pouzdra, BGA má matici pájkových kuliček.</figcaption>
  </figure>
  <ul>
    <li>Názvy: <b>DFN</b> (Dual Flat No-lead), <b>QFN</b> (Quad Flat No-lead), MLF/MLP (Micro LeadFrame), SON, LLP, LCC (keramický), LPCC.</li>
    <li>Výroba: Cu leadframe → montáž čipu (lepení) → wire bonding (nebo flip-chip QFN – čip přímo na leadframe) → zalisování → pokovení → dělení: <b>„punched“ (moulded)</b> – každé pouzdro lisováno zvlášť, vysekávání; <b>„sawn“</b> – lisuje se celý pás (MAP), dělí se pilou.</li>
    <li>Provedení vývodů: <b>typ E</b> (exposed, zarovnané), <b>typ S</b>, <b>typ WS – wettable flanks</b> (smáčitelný bok kontaktu → viditelný meniskus → <b>AOI</b>; automotive).</li>
    <li>Výhody: malé rozměry a hmotnost, nízký profil, <b>krátké vývody → nízká L a R</b>, centrální ploška → <b>nízký tepelný odpor</b> do DPS, nízká cena.</li>
    <li>Nevýhody: skryté spoje, malý standoff → horší kompenzace CTE (únava), citlivost na objem pasty a rovinnost, voidy pod termální ploškou, obtížná oprava.</li>
  </ul>
  <h3>Návrh DPS a tisk pro QFN</h3>
  <ul>
    <li>Výchozí podklad = výkres konkrétního pouzdra; samostatně se navrhuje <b>měď, maska a tisk pasty</b>; šířka a délka plošek (přesah mimo pouzdro) ovlivní tvar a kontrolovatelnost spoje.</li>
    <li><b>Centrální ploška</b> vede teplo do DPS – tepelné prokovy; <b>otevřený prokov odsaje pájku</b> ze spoje → prokovy zakrýt (tenting), vyplnit (plugging) nebo umístit mimo okénka tisku.</li>
    <li><b>Šablona pro centrální plošku</b>: otvor rozdělený na okénka (windowpane, pokrytí ~50–80 %) – řídí objem pasty; tisk 1:1 → nadbytek pájky <b>nadzvedne pouzdro</b> (obvodové spoje nedosednou), voidy, kuličky, můstky.</li>
    <li><b>Area ratio</b> AR = L·W / [2·t·(L+W)] ≥ 0,66 – např. otvor 0,25 × 0,50 mm: t = 0,10 mm → AR 0,83 ✔; t = 0,15 mm → AR 0,56 ✘ (pasta zůstává v otvoru). Ověření tisku <b>SPI</b> (plocha, výška, objem).</li>
  </ul>
  <div class="box"><h3>Chybné postupy při pájení QFN</h3> tlak hrotu páječky na vývod (QFN nelze spolehlivě pájet páječkou), plné pokrytí termální plošky pastou (nadzvednutí, zkraty, voidy), otevřené prokovy v ploše tisku.</div>` },
    { t: "BGA a pouzdra s kulovými vývody", h: [],
      x: R`<ul>
    <li>Historie: flip-chip IBM C4 1964–65, BGA 1990–93 (Motorola/Citizen).</li>
    <li>Pájkové kuličky v matici na spodní straně → při stejné ploše <b>víc vývodů</b>, nebo při stejném počtu <b>větší rozteč</b>; krátké spoje, dobrá el. i tepelná cesta; schopnost <b>samovystředění</b>.</li>
    <li>Typy: <b>PBGA</b> (plastové, BT substrát, eutektické/SAC kuličky – zborí se), <b>CBGA</b> (keramické, kuličky z vysokotavné slitiny 90Pb10Sn, jen do pasty, zóna stavení, menší pokles), <b>CCGA</b> (sloupky – velká keramická pouzdra, kompenzace CTE), <b>FBGA</b> (fine pitch), <b>µBGA</b>, <b>CSP</b> (pouzdro max. 1,2× čip), <b>WLP</b> (na úrovni waferu, fan-in / fan-out s RDL), <b>PoP</b> (paměť nad procesorem), <b>SiP</b> (systém v pouzdře).</li>
    <li>Vnitřně: <b>wire-bonded BGA</b> × <b>flip-chip BGA</b> (s underfillem mezi čipem a substrátem).</li>
    <li>Výroba kuliček: nesmáčivá šablona (preformy se přetaví v kuličky) nebo kapky roztavené pájky tuhnoucí v kapalině. Osazení kuliček na pouzdro: přes šablonu (ohřívanou/neohřívanou) + přetavení, dipping do tavidla, preformy, přímé vytvoření (tisk, napaření, elektrodepozice). U flip-chipu: UZ Au bumpy, osazení do lepidla.</li>
  </ul>
  <h3>Návrh DPS pro BGA</h3>
  <ul>
    <li><b>NSMD</b> (non-solder-mask-defined) – otvor masky větší než Cu ploška; pájka obteče boky plošky → lepší adheze, přesnější rozměr; <b>SMD</b> (solder-mask-defined) – maska překrývá okraj plošky → lepší odolnost proti odtržení plošky, ale koncentrace napětí na hraně masky.</li>
    <li>Vyvedení signálů: <b>dog-bone</b> (ploška – krátký vodič – prokov), <b>via-in-pad</b> (prokov v plošce – musí být vyplněný a překovený), slepé mikroprokovy (HDI). Vnitřní řady určují počet vrstev DPS.</li>
  </ul>` },
    { t: "Pájení BGA – průvodní jevy", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Dvojí pokles</h4><p>1. pokles při přetavení pasty / natavení kuliček (SnPb 183 °C) – o 10–20 % výšky; 2. pokles při úplném roztavení kuliček u vrcholu profilu (~220 °C) – o dalších 20–30 %; dokonalé smočení, IMC, vyhlazení povrchu, meniskus tavidla.</p></div>
    <div class="card"><h4>Samovystředění</h4><p>Povrchové napětí roztavené pájky při 2. poklesu stáhne pouzdro nad plošky – funguje i při <b>50 % přesahu</b> kuličky mimo plošku; při větší odchylce hrozí „přeskočení“ na vedlejší plošky.</p></div>
    <div class="card"><h4>Hystereze</h4><p><b>Teplotní</b> – nejsou-li kuličky a pasta stejná eutektika, tuhnou při nižší teplotě (taje 190 °C, tuhne ~160 °C) → nehýbat při chlazení (opravy). <b>Mechanická</b> – při tuhnutí se pouzdro mírně zvedne.</p></div>
  </div>
  <ul>
    <li><b>Zkraty/můstky</b> vznikají: špatně natištěná pasta, nepřesné osazení, těžké pouzdro, nadměrný tlak horkého vzduchu, vysoká teplota, nadbytek/nevhodné tavidlo, prohnutí pouzdra nebo DPS. U BGA nejdou jednoduše opravit → celé pouzdro dolů.</li>
    <li><b>Warpage</b> – tvar pouzdra se mění s teplotou; deformace oddálí kuličku od pasty → <b>head-in-pillow</b>; rovinnost při pokojové teplotě nepopíše celý proces.</li>
    <li><b>Bezolovnaté BGA</b>: předehřev/vyrovnání do ~180 °C (déle), peak 230–240 °C, rychlý nárůst na vrchol (oxidace); kombinace Pb/bez-Pb mění peak; jiný vzhled spoje (matný, méně hladký).</li>
    <li><b>MSL</b> – citlivost na vlhkost: sledovat floor life mimo sáček; vlhkost při ohřevu → delaminace, „popcorn“ → vysoušení dle dokumentace (např. 125 °C / 24 h).</li>
  </ul>` },
    { t: "Opravy – postup a odlišnosti", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Krok</th><th>BGA</th><th>QFN</th></tr>
    <tr><td>1. Předehřev</td><td colspan="2">spodní předehřev celé DPS (IR/hot-plate) – sníží ΔT, průhyb a teplotní šok; termočlánek u pouzdra</td></tr>
    <tr><td>2. Odpájení</td><td>horní IR/horký vzduch podle profilu, sejmutí vakuovou pipetou po roztavení všech kuliček (nesmí se trhat → pad cratering)</td><td>totéž; menší hmota, ale termální ploška = velký objem pájky → nutný dostatečný ohřev, hrozí odfouknutí okolních pasivů</td></tr>
    <tr><td>3. Čištění plošek DPS</td><td colspan="2">odsávací knot + páječka nebo bezkontaktní odsávání, čistá rovná ploška; nepoškodit masku a plošky</td></tr>
    <tr><td>4. Příprava součástky</td><td><b>reballing</b>: vyčistit plošky pouzdra, tavidlo, šablona/přípravek, nasypat kuličky (přebytek odsypat), přetavení (pec/hot-plate) nebo pasta + kuličky; nová BGA mají kuličky z výroby</td><td>nanesení pasty <b>na pouzdro</b> mini-šablonou (pájkové „bumpy“ horkým nástrojem / přes šablonu), nebo mini-šablona na DPS; termální ploška s okénky</td></tr>
    <tr><td>5. Tavidlo / pasta na DPS</td><td>tavidlo (gel) nebo pasta mini-šablonou; dipping kuliček v tavidle</td><td>pasta nutná (spoj tvoří jen pasta) – přesný objem</td></tr>
    <tr><td>6. Osazení</td><td colspan="2"><b>optické sesazení</b> (dělený obraz / kamera vývodů a plošek, ERSA HR600: Record → detekce vývodů → automatické osazení) nebo na obrys (u BGA díky samovystředění přípustné)</td></tr>
    <tr><td>7. Přetavení</td><td>profil s pozorováním <b>dvojího poklesu</b>; nehýbat při chladnutí (hystereze)</td><td>slabší samovystředění, riziko naklonění a nadzvednutí</td></tr>
    <tr><td>8. Kontrola</td><td>RTG (zkraty, voidy, posun), <b>ERSASCOPE</b> (boční optika – vnější řady, meniskus, trhliny), elektrický test (<b>daisy chain</b>)</td><td>AOI bočního menisku (wettable flanks), RTG voidů pod termální ploškou, elektrický test</td></tr>
  </table></div>
  <p>Oprava BGA = součástka je dobrá, jen špatně zapájená nebo stárnutím přerušené spoje; v praxi se často rovnou vyměňuje, oprava (reballing) když je BGA drahé/nedostupné.</p>` },
    { t: "Kontrola kvality a defekty", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Metoda</th><th>Co poskytne</th><th>Omezení</th></tr>
    <tr><td><b>AOI</b> (optická)</td><td>viditelný meniskus, poloha, polarita</td><td>spoj pod pouzdrem skrytý (u QFN jen wettable flanks)</td></tr>
    <tr><td><b>RTG 2D / šikmý / CT</b></td><td>geometrie, zkraty, dutiny (voidy), posun, chybějící kulička; CT prostorové řezy</td><td>drahé; citlivost na rozměr a orientaci vady; špatně odhalí začínající trhliny, head-in-pillow v kolmém pohledu</td></tr>
    <tr><td><b>Boční optika (ERSASCOPE)</b></td><td>vnější řady kuliček, meniskus, tavidlo, trhliny, smáčení (až 350×)</td><td>nevidí vnitřní řady a skryté vady uvnitř spoje</td></tr>
    <tr><td><b>SAM / SAT</b> (akustická mikroskopie)</td><td>delaminace, vnitřní rozhraní, voidy v underfillu</td><td>interpretace odezvy, nutné vazební médium (voda)</td></tr>
    <tr><td><b>Elektrický test</b> (daisy chain, funkční)</td><td>vodivost řetězce, funkce</td><td>málo informace o místě a příčině</td></tr>
    <tr><td><b>Dye-and-pry / dye-and-pull</b></td><td>barvivo pronikne do trhlin, po odtržení se hodnotí každý vývod (lom v pájce, v IMC, odtržení plošky/pad cratering)</td><td><b>destruktivní</b>; jen přístupné trhliny</td></tr>
    <tr><td><b>Mikrovýbrus</b></td><td>lokální struktura spoje, IMC, trhliny</td><td>destruktivní, jen vybraná oblast</td></tr>
    <tr><td><b>IR termografie</b> (pasivní/aktivní), SAW</td><td>teplotní anomálie, inspekce flip-chip</td><td>nepřímá metoda</td></tr>
  </table></div>
  <p><b>IPC-A-610</b>: třída 1 (spotřební), 2 (průmyslová, dedikované služby), 3 (vysoce spolehlivá – letectví, medicína). Optická kontrola BGA hodnotí: roztavení kuliček (dvojí pokles), smáčecí úhel a meniskus, vzhled povrchu (textura, lesk), povrchové anomálie (tavidlo, oxidy, kuličky pájky).</p>
  <details class="box"><summary><b>❓ Modelová úloha: BGA po zapnutí funguje, při mírném ohybu DPS se objeví přerušovaný kontakt, 2D RTG neukazuje zkrat. Jak postupovat?</b></summary><p>1) Zdokumentovat výchozí stav (foto, el. měření). 2) Nedestruktivně: elektrické měření při řízeném ohybu (lokalizace řetězce), boční optika (ERSASCOPE) vnějších řad, šikmé RTG / CT (head-in-pillow, trhliny), SAM (delaminace, pad cratering). 3) Destruktivně: dye-and-pry (kde je trhlina – v pájce, v IMC, pod ploškou v laminátu), mikrovýbrus vybraných spojů. Podezření: head-in-pillow (warpage), trhlina na rozhraní IMC, pad cratering (praskání laminátu pod ploškou) – projeví se jen při mechanickém zatížení.</p></details>` },
    { t: "Srovnání BGA × QFN (shrnutí)", h: [],
      x: R`<div class="tbl"><table>
    <tr><th></th><th>QFN</th><th>BGA</th></tr>
    <tr><td>Vývody</td><td>plošky na obvodu spodní strany + termální ploška</td><td>matice pájkových kuliček (area array)</td></tr>
    <tr><td>Počet vývodů</td><td>malý–střední (do ~100)</td><td>vysoký (stovky – tisíce)</td></tr>
    <tr><td>Pájka ve spoji</td><td>jen z pasty → kritický objem, malý standoff</td><td>z kuličky (+ pasta/tavidlo) → větší výška spoje, kompenzace CTE</td></tr>
    <tr><td>Samovystředění</td><td>omezené</td><td>výrazné (až 50 %)</td></tr>
    <tr><td>Tepelný odvod</td><td>vynikající (termální ploška + prokovy)</td><td>přes kuličky/termální kuličky, heat-spreader</td></tr>
    <tr><td>Indukčnost</td><td>velmi nízká</td><td>nízká (krátké kuličky), závisí na substrátu</td></tr>
    <tr><td>Kontrola</td><td>AOI (wettable flanks) + RTG voidů</td><td>RTG, boční optika, daisy chain</td></tr>
    <tr><td>Oprava</td><td>pasta na pouzdro/DPS, riziko nadzvednutí</td><td>reballing, náročnější, ale samovystředění pomáhá</td></tr>
    <tr><td>DPS</td><td>jednoduchá (obvodové plošky)</td><td>dog-bone, via-in-pad, HDI – více vrstev</td></tr>
  </table></div>
  <div class="eq"><div class="row">U = L · di/dt &nbsp;→&nbsp; L = 1 nH, di/dt = 0,5 A/ns ⇒ U = 0,5 V; &nbsp;L = 5 nH ⇒ 2,5 V<br><small>rozhoduje celá proudová smyčka – pouzdro, plošky, prokovy i návratová cesta</small></div></div>
  <p><b>Současné trendy</b>: flip-chip QFN (bez drátků), fan-out a RDL (přerozdělovací vrstvy), 2.5D integrace s interposerem (logika + HBM), 3D skládání čipletů (TSMC SoIC, Intel Foveros), hybridní bondování Cu–Cu + dielektrikum (rozteč až 400 nm).</p>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li><b>QFN</b> (Quad Flat No-lead; DFN, MLF, SON, LLP…): plochý leadframe pouzdřený výliskem, kontakty na spodní straně po obvodu + <b>centrální (termální) ploška</b>; malé rozměry, nízká výška, <b>nízká indukčnost</b>, výborný odvod tepla, levné. Dělení punched × sawn; vývody typu E, S, <b>WS (wettable flanks)</b> pro AOI.</li><li><b>BGA</b> (Ball Grid Array): pájkové kuličky v matici na spodní straně (rozteč 1,27 / 1,0 / 0,8 / 0,5 mm) → více vývodů na ploše, větší rozteč; PBGA, CBGA, CCGA, FBGA, µBGA, CSP, WLP, flip-chip BGA, PoP, SiP.</li><li><b>Montáž – společné</b>: tisk pasty (šablona, area ratio), osazení, přetavení podle profilu (J-STD-020, MSL – vysušení), kontrola. Spoje jsou <b>pod pouzdrem skryté</b> → RTG.</li><li><b>BGA specifika</b>: pasta nebo jen tavidlo (kuličky dodají pájku), <b>samovystředění</b> (až 50 % přesah), <b>dvojí pokles</b> (183/220 °C u SnPb), teplotní a mechanická hystereze, warpage (head-in-pillow); CBGA má vysokotavné kuličky (90Pb10Sn) – jen do pasty; návrh DPS: NSMD/SMD plošky, dog-bone, via-in-pad.</li><li><b>QFN specifika</b>: <b>malý standoff</b> (spoj tvořen jen pastou) → kritický objem pasty; centrální ploška – šablona dělená na okénka (50–80 % pokrytí), jinak <b>nadzvednutí</b> pouzdra, voidy, zkraty; tepelné prokovy (zakryté/vyplněné, jinak odsají pájku); slabší samovystředění; kontrola AOI jen u wettable flanks + RTG (voidy pod ploškou).</li><li><b>Opravy (rework)</b>: předehřev DPS zespodu + horní ohřev (IR/horký vzduch) podle profilu → sejmutí → <b>čištění plošek</b> (knot, odsávání) → u BGA <b>reballing</b> (tavidlo, šablona, kuličky, přetavení) / u QFN nanesení pasty mini-šablonou na pouzdro („bumping“) → nanesení tavidla/pasty na DPS → <b>optické sesazení</b> (dělený obraz) → přetavení → kontrola (RTG, ERSASCOPE, elektrický test daisy chain).</li><li><b>Kontrola a defekty</b>: AOI, RTG 2D/CT, SAM, dye-and-pry (destruktivní), mikrovýbrus, IR termografie; zkraty/můstky, voidy, head-in-pillow, nesmáčení, pad cratering, posun, chybějící kulička.</li></ol>` }
  ]
},

{
  id: "1.10",
  idea: R`<b>Význam</b>: odvod tepla je jeden z cílů pouzdření; teplota čipu (T<sub>j</sub>) určuje funkci, parametry a <b>životnost</b> (rychlost degradace roste exponenciálně – Arrhenius, „+10 °C ≈ poloviční životnost“); rostoucí hustota výkonu (3D, chiplety); rozdílná <b>CTE</b> materiálů → mechanické namáhání, únava pájek, delaminace, warpage.`,
  steps: [
    { t: "Význam tepelného managementu", h: [],
      x: R`<ul>
    <li>Cíle pouzdření: elektrické připojení, <b>zajištění odvodu tepla</b>, ochrana mechanická a chemicko-klimatická, manipulace, spolehlivost a cena.</li>
    <li>Pracovní teploty dnes ~45–55 °C (okolí), předpovědi až ~200 °C (výkonová, automotive, SiC/GaN).</li>
    <li>Vysoká teplota → posun parametrů (prahová napětí, svodové proudy, TCR), <b>zrychlené stárnutí</b> (difuze, elektromigrace, růst IMC, degradace polymerů), tepelný průraz.</li>
    <li>Teplotní cyklování + rozdílné CTE → mechanické pnutí: únava pájených spojů, praskání, delaminace, warpage BGA, pad cratering.</li>
    <li>Výzkum: kondenzační chlazení, heat-pipes, teplotní bloky, pyroelektrické materiály, organické polymery, grafit, diamant.</li>
  </ul>` },
    { t: "Způsoby šíření tepla", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>🔥 Vedení (kondukce)</h4><p>přenos kmitů mřížky a volných elektronů v pevných látkách bez přenosu hmoty.</p><div class="eq"><div class="row">Φ = λ · S · ΔT / d</div></div><p><small>čip → pájka/lepidlo → leadframe/substrát → DPS → chladič</small></p></div>
    <div class="card"><h4>🌬 Proudění (konvekce)</h4><p>přenos tekutinou (plyn, kapalina) – přirozená (vztlak) nebo nucená (ventilátor, čerpadlo).</p><div class="eq"><div class="row">Φ = α · S · (T<sub>s</sub> − T<sub>∞</sub>)</div></div><p><small>součinitel přestupu tepla α ≈ 5–25 W/m²K (přirozená, vzduch), 25–250 (nucená), 10²–10⁴ (kapaliny)</small></p></div>
    <div class="card"><h4>☀ Záření (radiace)</h4><p>elektromagnetické (IR) záření, nepotřebuje médium; význam roste s T⁴ a emisivitou (černěné chladiče).</p><div class="eq"><div class="row">Φ = ε · σ · S · (T₁⁴ − T₂⁴)</div></div><p><small>ε – emisivita, σ – Stefanova-Boltzmannova konstanta = 5,67·10⁻⁸ W/(m²·K⁴)</small></p></div>
  </div>` },
    { t: "Analogie elektrický × tepelný obvod", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Elektrická veličina</th><th>Jednotka</th><th>Tepelná veličina</th><th>Jednotka</th></tr>
    <tr><td>napětí U (rozdíl potenciálů)</td><td>V</td><td>rozdíl teplot ΔT</td><td>K (°C)</td></tr>
    <tr><td>proud I</td><td>A</td><td>tepelný tok Φ (ztrátový výkon P)</td><td>W</td></tr>
    <tr><td>odpor R = U/I = ρ·l/S</td><td>Ω</td><td>tepelný odpor R<sub>θ</sub> = ΔT/Φ = d/(λ·S)</td><td>K/W</td></tr>
    <tr><td>vodivost G, měrná vodivost σ</td><td>S, S/m</td><td>tepelná vodivost G<sub>θ</sub>, měrná tepelná vodivost λ</td><td>W/K, W/(m·K)</td></tr>
    <tr><td>kapacita C</td><td>F</td><td>tepelná kapacita C<sub>θ</sub> = m·c</td><td>J/K</td></tr>
    <tr><td>náboj Q</td><td>C</td><td>teplo Q</td><td>J</td></tr>
    <tr><td>potenciál uzlu</td><td>V</td><td>teplota uzlu (T<sub>j</sub>, T<sub>c</sub>, T<sub>a</sub>)</td><td>°C</td></tr>
    <tr><td>Ohmův zákon U = R·I</td><td></td><td>ΔT = R<sub>θ</sub>·Φ</td><td></td></tr>
    <tr><td>časová konstanta τ = RC</td><td>s</td><td>τ<sub>θ</sub> = R<sub>θ</sub>·C<sub>θ</sub></td><td>s</td></tr>
  </table></div>
  <p>Kirchhoffovy zákony platí obdobně: součet tepelných toků do uzlu = 0, sériové R<sub>θ</sub> se sčítají, paralelní jako u rezistorů (např. několik tepelných prokovů paralelně).</p>` },
    { t: "Náhradní tepelný obvod pouzdra s tranzistorem", h: [],
      x: R`<figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 940 300" role="img" aria-label="Náhradní tepelný obvod">
    <g font-size="14">
      <circle cx="80" cy="150" r="30" fill="none" stroke="#c23b3b" stroke-width="2.5"/><path d="M80 170 L80 130" stroke="#c23b3b" stroke-width="2.5" marker-end="url(#ar)"/><text x="80" y="210" text-anchor="middle" style="fill:#c23b3b" font-weight="700">P [W]</text>
      <line x1="80" y1="120" x2="80" y2="70" stroke="#5d6779" stroke-width="2"/><line x1="80" y1="70" x2="170" y2="70" stroke="#5d6779" stroke-width="2"/>
      <circle cx="170" cy="70" r="5" fill="#2457d6"/><text x="170" y="52" text-anchor="middle" font-weight="700" style="fill:#2457d6">T_j</text>
      <rect x="190" y="58" width="110" height="24" fill="none" stroke="#2457d6" stroke-width="2"/><text x="245" y="105" text-anchor="middle">R_θJC</text>
      <line x1="170" y1="70" x2="190" y2="70" stroke="#5d6779" stroke-width="2"/><line x1="300" y1="70" x2="350" y2="70" stroke="#5d6779" stroke-width="2"/>
      <circle cx="350" cy="70" r="5" fill="#2457d6"/><text x="350" y="52" text-anchor="middle" font-weight="700" style="fill:#2457d6">T_c</text>
      <rect x="370" y="58" width="110" height="24" fill="none" stroke="#2457d6" stroke-width="2"/><text x="425" y="105" text-anchor="middle">R_θCS</text>
      <line x1="350" y1="70" x2="370" y2="70" stroke="#5d6779" stroke-width="2"/><line x1="480" y1="70" x2="530" y2="70" stroke="#5d6779" stroke-width="2"/>
      <circle cx="530" cy="70" r="5" fill="#2457d6"/><text x="530" y="52" text-anchor="middle" font-weight="700" style="fill:#2457d6">T_s</text>
      <rect x="550" y="58" width="110" height="24" fill="none" stroke="#2457d6" stroke-width="2"/><text x="605" y="105" text-anchor="middle">R_θSA</text>
      <line x1="530" y1="70" x2="550" y2="70" stroke="#5d6779" stroke-width="2"/><line x1="660" y1="70" x2="740" y2="70" stroke="#5d6779" stroke-width="2"/>
      <circle cx="740" cy="70" r="5" fill="#2457d6"/><text x="740" y="52" text-anchor="middle" font-weight="700" style="fill:#2457d6">T_a</text>
      <line x1="740" y1="70" x2="740" y2="130" stroke="#5d6779" stroke-width="2"/>
      <rect x="722" y="130" width="36" height="40" fill="none" stroke="#0f8f7a" stroke-width="2"/><text x="740" y="155" text-anchor="middle" style="fill:#0f8f7a" font-size="12">T_a</text>
      <text x="800" y="150" style="fill:#0f8f7a" font-size="12">zdroj „napětí“</text><text x="800" y="166" style="fill:#0f8f7a" font-size="12">= teplota okolí</text>
      <line x1="740" y1="170" x2="740" y2="240" stroke="#5d6779" stroke-width="2"/><line x1="80" y1="240" x2="740" y2="240" stroke="#5d6779" stroke-width="2"/><line x1="80" y1="180" x2="80" y2="240" stroke="#5d6779" stroke-width="2"/>
      <text x="410" y="262" text-anchor="middle" style="fill:var(--muted)">referenční uzel (0 K) – analogie „země“</text>
      <g stroke="#9aa4b8" stroke-dasharray="4 3"><line x1="170" y1="75" x2="170" y2="135"/><line x1="350" y1="75" x2="350" y2="135"/><line x1="530" y1="75" x2="530" y2="135"/></g>
      <g font-size="12" style="fill:var(--muted)"><text x="170" y="150" text-anchor="middle">C_θ čipu</text><text x="350" y="150" text-anchor="middle">C_θ pouzdra</text><text x="530" y="150" text-anchor="middle">C_θ chladiče</text></g>
    </g>
  </svg>
  <figcaption>Statický náhradní obvod: zdroj tepelného toku P (proud) prochází sériovými tepelnými odpory; pro dynamiku se k uzlům připojí tepelné kapacity (čárkovaně).</figcaption>
  </figure>
  <div class="eq"><div class="row">T<sub>j</sub> = T<sub>a</sub> + P · (R<sub>θJC</sub> + R<sub>θCS</sub> + R<sub>θSA</sub>) = T<sub>a</sub> + P · R<sub>θJA</sub><br><small>J – junction (přechod), C – case (pouzdro), S – sink (chladič), A – ambient (okolí)</small></div></div>
  <ul>
    <li><b>R<sub>θJC</sub></b> (tepelný odpor přechod–pouzdro) – vnitřní, dán konstrukcí pouzdra (čip, die attach, leadframe/substrát) – katalog.</li>
    <li><b>R<sub>θCS</sub></b> (tepelný odpor pouzdro–chladič) – kontaktní odpor rozhraní pouzdro–chladič; snižuje se <b>teplovodivou pastou / podložkou (TIM)</b>, izolační podložky (slída, Al₂O₃, silikon) ho zvyšují.</li>
    <li><b>R<sub>θSA</sub></b> (tepelný odpor chladič–okolí) – chladič: plocha, žebrování, černění (záření), proudění vzduchu.</li>
    <li>Bez chladiče: T<sub>j</sub> = T<sub>a</sub> + P·R<sub>θJA</sub> (R<sub>θJA</sub> zahrnuje i DPS – měď, prokovy, vrstvy, proudění; JEDEC desky 1s vs. 2s2p dávají různé hodnoty).</li>
    <li>Návrhová otázka: jaký <b>maximální R<sub>θSA</sub></b> potřebuji? R<sub>θSA</sub> ≤ (T<sub>j,max</sub> − T<sub>a</sub>)/P − R<sub>θJC</sub> − R<sub>θCS</sub>.</li>
  </ul>` },
    { t: "Teplotní roztažnost (CTE / TKE)", h: [],
      x: R`<div class="eq"><div class="row">ΔL = α · L₀ · ΔT &nbsp;&nbsp;·&nbsp;&nbsp; ΔV ≈ 3α · V₀ · ΔT<br><small>α – lineární součinitel [ppm/K = 10⁻⁶/K]; objemový ≈ 3× lineární</small></div></div>
  <p>Se zvýšením vnitřní energie roste amplituda kmitů částic a jejich střední vzdálenost → těleso expanduje. Kompatibilita CTE spojovaných materiálů je pro pouzdření zásadní.</p>
  <div class="tbl"><table>
    <tr><th>Materiál</th><th>α (CTE) [ppm/K]</th><th>λ (Tepelná vodivost) [W/(m·K)]</th><th>Role</th></tr>
    <tr><td>Křemík (Si)</td><td>2,5–3</td><td>149</td><td>čip</td></tr>
    <tr><td>GaAs</td><td>5,8</td><td>~50</td><td>čip</td></tr>
    <tr><td>Al₂O₃ (96 %)</td><td>6,4–6,9</td><td>18–35</td><td>keramický substrát</td></tr>
    <tr><td>AlN</td><td>4,5</td><td>170–180</td><td>keramický substrát</td></tr>
    <tr><td>FR-4</td><td>16 (x,y)</td><td>0,3 (0,8)</td><td>organický substrát</td></tr>
    <tr><td>Cu</td><td>16,7–17</td><td>401</td><td>vodiče, leadframe</td></tr>
    <tr><td>Pájka (SnPb/SAC)</td><td>18–22</td><td>~50–60</td><td>propojení</td></tr>
    <tr><td>AuSn</td><td>16</td><td>57</td><td>eutektická pájka</td></tr>
    <tr><td>Epoxid</td><td>55–75 (plněný SiO₂ 20–45)</td><td>0,35 (Ag plněný ~2)</td><td>underfill, glob-top, lepidla</td></tr>
    <tr><td>Polyimid</td><td>45</td><td>0,12</td><td>flex substrát</td></tr>
    <tr><td>SiO₂ (křemen)</td><td>0,5</td><td>1,5</td><td>plnivo underfillu</td></tr>
    <tr><td>Diamant</td><td>1</td><td>~2000</td><td>heat-spreader</td></tr>
    <tr><td>Al</td><td>23</td><td>237</td><td>chladiče</td></tr>
  </table></div>` },
    { t: "Prostředky odvodu tepla", h: [],
      x: R`<ul>
    <li><b>Na úrovni pouzdra</b>: die attach s vysokou tepelnou vodivostí λ (AuSn, Ag-sintr), Cu leadframe, termální ploška (QFN), heat-spreader, termální kuličky BGA, flip-chip s chladičem na zadní straně čipu.</li>
    <li><b>Na úrovni substrátu</b>: AlN, BeO, DBC (Direct Bonded Copper), TPC (tlustá tištěná Cu), IMS (kovové jádro), tepelné prokovy, měděné plochy, LTCC s tepelnými prokovy.</li>
    <li><b>Na úrovni systému</b>: chladiče (Al, Cu), ventilátory, kapalinové chlazení, <b>heat-pipe</b> (výparník: kapalina → pára, transport k chladiči; kondenzátor: pára → kapalina, návrat kapilárním knotem), vapor chamber, Peltierovy články, TIM (pasty, podložky, fázové změny).</li>
  </ul>` },
    { t: "Osnova odpovědi u státnic", h: [],
      x: R`<ol><li><b>Význam</b>: odvod tepla je jeden z cílů pouzdření; teplota čipu (T<sub>j</sub>) určuje funkci, parametry a <b>životnost</b> (rychlost degradace roste exponenciálně – Arrhenius, „+10 °C ≈ poloviční životnost“); rostoucí hustota výkonu (3D, chiplety); rozdílná <b>CTE</b> materiálů → mechanické namáhání, únava pájek, delaminace, warpage.</li><li><b>Šíření tepla</b>: <b>vedením</b> (kondukce, Fourier: Φ = λSΔT/d – v pevných látkách, čip → pouzdro → DPS), <b>prouděním</b> (konvekce, Newton: Φ = αSΔT – přirozená/nucená, vzduch/kapalina), <b>zářením</b> (radiace, Stefan-Boltzmann: Φ = εσS(T₁⁴−T₂⁴)). Příčinou je pohyb částic – předávání kinetické energie, dokud se teploty nevyrovnají.</li><li><b>Analogie</b>: ΔT ↔ U, Φ (P) ↔ I, R<sub>θ</sub> [K/W] ↔ R [Ω], tepelná kapacita C<sub>θ</sub> [J/K] ↔ C [F], λ ↔ σ (vodivost); „tepelný Ohmův zákon“ ΔT = R<sub>θ</sub>·Φ; sériové a paralelní řazení stejně jako u rezistorů; R<sub>θ</sub> = d/(λ·S).</li><li><b>Náhradní obvod tranzistoru s chladičem</b>: zdroj tepla P (proudový zdroj) v přechodu → R<sub>θJC</sub> (přechod–pouzdro) → R<sub>θCS</sub> (pouzdro–chladič, teplovodivá pasta/podložka) → R<sub>θSA</sub> (chladič–okolí) → T<sub>a</sub>; <b>T<sub>j</sub> = T<sub>a</sub> + P·(R<sub>θJC</sub>+R<sub>θCS</sub>+R<sub>θSA</sub>)</b>. Dynamicky přidat C<sub>θ</sub> (Cauerův/Fosterův RC článek) → přechodová tepelná impedance Z<sub>θ</sub>(t).</li><li><b>Prostředky</b>: materiály s vysokou tepelnou vodivostí λ (Cu, AlN, BeO, diamant, grafit), termální plošky a prokovy (QFN), DBC/TPC, chladiče, ventilátory, kapalinové chlazení, <b>heat-pipes a vapor chambers</b> (výparník–kondenzátor), TIM materiály, termoelektrické články; přizpůsobení CTE (underfill, AlN pro Si).</li><li><b>R<sub>θJA</sub></b> pouzdra závisí na DPS (1s vs. 2s2p testovací deska, měď, prokovy, proudění) → porovnávat jen za stejných podmínek.</li></ol>` }
  ]
},

{
  id: "2.1",
  idea: R`Moderní trendy, rozlišení, substráty, úrovně pouzdření, hermetické a nehermetické pouzdření.`,
  steps: [
    { t: "Moderní elektronika – trendy", h: [],
      x: R`<ul>
    <li>Požadavky: sofistikovanější a dokonalejší, <b>neustálé zmenšování</b>, investice do designu, tlak na cenu.</li>
    <li>Nárůst pouzder <b>WLP</b> (mobilní zařízení – tenčí), 3D skládání (Intel <b>Foveros</b>, chiplety), zvyšování hustoty vertikálního propojení → výkon a spotřeba.</li>
    <li>Materiály: Cu, Ag, W, Au (propojení), Ta (kondenzátory), Si (procesory), ITO (průhledné vodivé oxidy), aluminosilikátová skla + vzácné prvky (displeje), Li-ion (grafit + LiCoO₂, Sony 1990; náhrada Co → Ni, Mn).</li>
    <li><b>Mooreův zákon</b> – počet tranzistorů se zdvojnásobí každých ~18 (24) měsíců.</li>
    <li><b>Rozlišení</b> = nejmenší realizovatelný rozměr čára–mezera (vodič–mezera) dané technologie: čip (EUV 7 nm…), substrát (sítotisk, šablonový tisk, writing ~50–100 µm; DPS &lt; 30 µm).</li>
    <li>Flexibilní elektronika (Kapton, Mylar), 3D tisk elektroniky (antény na krytech, senzory), <b>3D-MID</b> (Mechatronic Integrated Devices).</li>
  </ul>` },
    { t: "Členění mikroelektronických technologií", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Součástky</h4><p>polovodičové čipy, pasivní součástky, pouzdra a konstrukční prvky</p></div>
    <div class="card"><h4>Technologie</h4><p>materiály (substráty, pájky, lepidla), procesy (montáž, pouzdření a propojování)</p></div>
    <div class="card"><h4>Legislativa</h4><p>jakost a spolehlivost (QM), životní prostředí (EMS)</p></div>
  </div>` },
    { t: "Úrovně pouzdření (propojení)", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Úroveň</th><th>Definice</th></tr>
    <tr><td>0</td><td>propojení uvnitř čipu (metalizace)</td></tr>
    <tr><td><b>1</b></td><td>spojení čipu se substrátem pouzdra nebo jeho leadframe (WB, FC, TAB)</td></tr>
    <tr><td><b>1,5</b></td><td>přímé spojení čipu se základní deskou (COB, DCA) nebo s HIO jako nadřazeným modulem</td></tr>
    <tr><td><b>2</b></td><td>spojení pouzdra nebo modulu se základní deskou (kartou) – SMT, THT</td></tr>
    <tr><td>3</td><td>spojení karet s hlavní systémovou deskou (konektory)</td></tr>
    <tr><td>4</td><td>spojení systémových desek v systémové skříni</td></tr>
    <tr><td>5</td><td>spojení různých skříní kabeláží</td></tr>
  </table></div>
  <p>Mikroelektronická pouzdra a moduly spadají do <b>1. a 2. úrovně</b>. Požadavky na pouzdření: velikost, provedení, spolehlivost, cena. SoC (vše na jednom čipu) × SiP (systém v pouzdře).</p>` },
    { t: "Účel pouzdření", h: [],
      x: R`<ul><li>elektrické připojení čipů (napájení, signály)</li><li>odvod tepla</li><li>ochrana proti mechanickým vlivům</li><li>ochrana proti chemickým a klimatickým vlivům (vlhkost, záření)</li><li>jednoduchá manipulace při montáži</li><li>splnění požadavků na spolehlivost a cenu</li></ul>` },
    { t: "Hermetické × nehermetické pouzdření", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Hermetické (kov, keramika, sklo)</h4><ul>
      <li>uzavření kovovými víčky (<b>svařování laserem</b>, elektrodové/švové svařování), pájení (AuSn), skelné pájky (CERDIP), skleněné průchodky;</li>
      <li>hermetičnost = nejen projít testem těsnosti, ale vyloučit znečištění po stanovenou dobu;</li>
      <li>největší problém: <b>zbytková vlhkost</b> – limit 6000 ppm H₂O (rosný bod 0 °C), MIL 5000 ppm; vakuové vysoušení 150 °C 8–24 h, pak suchý N₂;</li>
      <li>vysoká spolehlivost (vojenství, kosmos, medicína), drahé.</li></ul></div>
    <div class="card"><h4>Nehermetické (polymery)</h4><ul>
      <li>zalisování (transfer molding epoxidem), zalévání, máčení, <b>glob-top</b>, <b>dam & fill</b>, underfill, fluidizace (prášek na předehřátý povrch);</li>
      <li>organické materiály mají horší vlhkostní vlastnosti (difuze vody);</li>
      <li>požadavky: kompatibilita s čipem/drátky, adheze, tepelná odolnost, CTE blízké Si, vhodná viskozita (neohnout drátky);</li>
      <li>levné, hromadné – většina spotřební elektroniky.</li></ul></div>
  </div>
  <p><b>Čip vs. pouzdro</b>: holé čipy – COB (chip on board), flip chip; pouzdřené – SMD, THT. <b>WLP</b>: pouzdro velikosti čipu (CSP), testování a propojení na úrovni waferu → nižší náklady, méně vad, vyšší rychlost.</p>` },
    { t: "Čištění v pouzdření", h: [],
      x: R`<ul><li>před WB, underfillem, zaléváním, pájením víčka;</li><li>odstranění <b>organických</b> nečistot (rozpouštědla) a <b>iontových</b> (voda) – koroze, povrchový náboj; Al chráněn oxidem jen v úzkém pH;</li><li>omezení CFC, trichlorethylenu → vodní báze, trend <b>no-clean</b> (podmínka: certifikované čisté materiály + čisté prostory třídy ≤ 10 000).</li></ul>` }
  ]
},

{
  id: "2.2",
  idea: R`Od písku k čipu: čištění Si, Czochralski, wafery, epitaxe, oxidace, litografie, difuze, implantace, metalizace, měření.`,
  steps: [
    { t: "Polovodiče", h: [],
      x: R`<ul><li>rezistivita 10⁻⁶ – 10⁸ Ω·m, extrémně citlivá na čistotu (příměsi mění o řády);</li>
  <li><b>záporný TKR</b> (s teplotou roste vodivost), u 0 K izolant;</li>
  <li>vlastní (intrinzický): stejný počet e⁻ a děr; <b>typ N</b> – donor (5mocný P, Sb, As), majoritní elektrony; <b>typ P</b> – akceptor (3mocný B, In, Al, Ga), majoritní díry.</li></ul>` },
    { t: "Od písku k waferu", h: [],
      x: R`<ol>
    <li>křemičitý písek SiO₂ → redukce uhlíkem → <b>metalurgický Si (~98 %)</b>;</li>
    <li>Si + 3HCl → <b>HSiCl₃</b> (trichlorsilan, 300 °C; var 32 °C, toxický, samovznětlivý) → vícenásobná <b>destilace</b>;</li>
    <li>Siemensův proces: HSiCl₃ + H₂ → Si + 3HCl na vyhřáté Si tyči (1100 °C) → <b>polykrystalický Si 9N</b> (99,9999999 %);</li>
    <li><b>Czochralského metoda</b> (J. Czochralski): tavenina v křemenném kelímku (grafitový kelímek, uhlíkové topení), zárodek se otáčí a pomalu vytahuje → monokrystalický ingot (300 mm, ~100 kg); dotace přímo v tavenině;</li>
    <li>řezání ingotu na wafery (~1 mm) → <b>lapování</b> (odstranění trhlin, tloušťka) → <b>leptání</b> (KOH, HNO₃/HF – porušená vrstva) → <b>leštění</b> (10–100 nm Al₂O₃, SiO₂, CeO₂; CMP) → čištění ultračistými chemikáliemi.</li>
  </ol>
  <p>Cena: písek ~35 \$/t → wafer 300 mm ~200 \$ → CPU ~300 \$.</p>` },
    { t: "Výroba čipu", h: [],
      x: R`<p><b>1. Návrh čipu</b> → <b>2. Hromadné operace</b> (na waferu – tisíce až miliony čipů současně) → <b>3. Individuální operace</b> (dělení, kontaktování, pouzdření). Materiály: funkční (polovodiče), přídavné (dopanty), konstrukční (pouzdra, vývody), pomocné (chemikálie, plyny).</p>
  <div class="tbl"><table>
    <tr><th>Operace</th><th>Účel</th><th>Klíčové údaje</th></tr>
    <tr><td><b>Epitaxe</b></td><td>monokrystalická vrstva kopírující orientaci podložky, řízený typ a koncentrace příměsí</td><td>z plynné fáze (SiHCl₃ + H₂ &gt; 1100 °C, silan SiH₄; &gt; 2 µm/min → polykrystal; přebytek HCl → leptání), z kapalné fáze (1–500 µm, rovinnost, ne pod 1 µm), MBE (atomární vrstvy, extrémně pomalé, drahé)</td></tr>
    <tr><td><b>Oxidace</b></td><td>SiO₂ – izolační, maskovací, pasivační, dielektrické vrstvy</td><td>termická 900–1200 °C v O₂ (suchá) nebo H₂O (mokrá); vysokotlaká (až 2500 kPa, −30 °C na každých 100 kPa)</td></tr>
    <tr><td><b>Litografie</b></td><td>přenos motivu masky do fotorezistu → selektivní leptání</td><td>UV 248 nm, 193 nm (immerzní), 157 nm (CaF₂ optika), <b>EUV 13,5 nm</b></td></tr>
    <tr><td><b>Difuze</b></td><td>dotace, PN přechody (mnoho najednou)</td><td>Fickovy zákony (J = −D·dC/dx); křemenná trubice, ~1200 °C (Si taje 1415 °C), ± 0,5 K; 1 µm/h; hloubky 1–15 µm; max. koncentrace na povrchu</td></tr>
    <tr><td><b>Iontová implantace</b></td><td>přesná dotace urychlenými ionty</td><td>10 µA–100 mA, 10³–10⁶ V; maximum koncentrace <b>pod povrchem</b> (řízené energií); vysoká přesnost a opakovatelnost; nutné žíhání</td></tr>
    <tr><td><b>Metalizace</b></td><td>vodivá síť a kontakty (Al, Cu)</td><td>napařování (vakuum), naprašování (magnetron); elektrolytické zesílení; CMP planarizace</td></tr>
  </table></div>` },
    { t: "Měření na waferu", h: [],
      x: R`<ul>
    <li>mezioperační (statické parametry), na testovacích strukturách (vrstvový odpor R<sub>v</sub> difuzí, měrný odpor ρ epitaxe), na hotových čipech (testery).</li>
    <li><b>Přímá metoda (2W)</b> – nejjednodušší, ale zahrnuje odpor sond, kontaktů a hrotový odpor.</li>
    <li><b>Čtyřbodová (4W)</b> – krajní hroty proudové, vnitřní napěťové, rozteč s ≈ 1 mm; podmínky h/s &gt; 5, vzdálenost od okraje &gt; 4s, ohmické kontakty; pro tenké vzorky korekční faktor. Pro tenkou vrstvu vrstvový odpor R<sub>□</sub> = (π/ln2)·U/I ≈ 4,532·U/I.</li>
    <li><b>Van der Pauw</b> – plochý vzorek libovolného tvaru, 4 kontakty na obvodu: R₁ = U<sub>cd</sub>/I<sub>ab</sub>, R₂ = U<sub>da</sub>/I<sub>bc</sub>; exp(−πR₁t/ρ) + exp(−πR₂t/ρ) = 1 (měrný odpor ρ, tloušťka vrstvy t; pro R₁ ≈ R₂: ρ = πt/ln2 · (R₁+R₂)/2).</li>
    <li>Vrstvové odpory: B (P typ) 100–200 Ω/□, P (N typ) 2,5–10 Ω/□.</li>
  </ul>` }
  ]
},

{
  id: "2.3",
  idea: R`Vícevrstvá nízkoteplotní keramika a substráty pro výkonovou elektroniku.`,
  steps: [
    { t: "LTCC – Low Temperature Co-fired Ceramics", h: [],
      x: R`<ul>
    <li>Nízkoteplotně <b>souběžně</b> vypalovaná keramika: vrstvy keramické pásky (green tape) s natištěnými motivy a prokovy se laminují a <b>vypálí najednou</b> při ~<b>850 °C</b> (do 1000 °C) → lze použít Ag, Au, Pd/Ag vodiče.</li>
    <li>Složení: Al₂O₃ + SiO₂ (sklo) + organika, např. 40 % / 45 % / 15 % obj.; „keramika na bázi skla“; více skla → nižší kmitočty.</li>
    <li>Vlastnosti: nízké dielektrické ztráty, přesně definovaná a s kmitočtem neměnná permitivita ε<sub>r</sub>, přesné stabilní rozměry, dobrý rozvod tepla, integrace pasivních prvků (R, L, C) uvnitř, dutiny a kanálky (mikrofluidika, senzory), nízká cena → <b>mikrovlnné aplikace</b>, MCM, automotive.</li>
    <li>Nevýhoda: <b>smrštění</b> při výpalu (až desítky % v x, y, z) – kompenzace, zero-shrinkage pásky (HeraLock HL2000: 0,16–0,24 % v x,y).</li>
    <li>Historie: AEROVOX (50. léta, kondenzátory), RCA (60. léta, vícevrstvé), komerčně 80. léta.</li>
  </ul>
  <h3>Výrobní postup (Lab 6)</h3>
<p>  <span>řezání tvarů a otvorů (laser AUREL ALS300)</span> → <span>plnění prokovů pastou (šablona)</span> → <span>sítotisk vodičů</span> → <span>sušení</span> → <span>sesazení vrstev (kolíky)</span> → <span>laminace</span> → <span>výpal ~850 °C (hodiny)</span> → <span>post-fire (tisk, pájení)</span></p>
  <ul>
    <li>Parametry laseru: počet opakování, proud 15–19 A, frekvence 0,5–1,5 kHz, rychlost 0,5–20 mm/s; prokovy 150–300 µm – hodnotí se kruhovitost a tepelné ovlivnění okolí.</li>
    <li>Mnoho otvorů → slabší přidržení vakuem → páska se lepí na síto (někdy prohodit pořadí řezání/tisku).</li>
  </ul>
  <h3>Laminace</h3>
  <div class="tbl"><table>
    <tr><th>Hledisko</th><th>Typy</th></tr>
    <tr><td>Teplota</td><td><b>teplotní</b> (50–70 °C, změknutí pojiv – nejčastější), <b>za studena</b> (25 °C, rozpouštědlo naleptá povrch)</td></tr>
    <tr><td>Tlak</td><td><b>uniaxiální</b> (anaxiální – jeden směr; jednoduchá, pro málo vrstev, deformace hran), <b>izostatická</b> (v kapalině všesměrově; &gt; 20 vrstev, ostré hrany, ale deformace dutin)</td></tr>
    <tr><td>Počet cyklů</td><td><b>jednorázová</b> (rychlá, ne pro dutiny/mnoho vrstev), <b>postupná</b> (dílčí laminace – kanálky, dutiny)</td></tr>
  </table></div>
  <p>Po laminaci spojení není pevné – pevné spojení vznikne až výpalem (organika se odpaří, sklo se nataví a vyplní prostor mezi Al₂O₃). Pasty musí mít stejný vypalovací profil jako páska. <b>HTCC</b> – vysokoteplotní (~1600 °C, Al₂O₃, W/Mo vodiče).</p>` },
    { t: "TPC – Thick Printed Copper", h: [],
      x: R`<ul>
    <li>Sítotisk tlusté vrstvy <b>Cu</b> (20–300 µm, i různé tloušťky v motivu) na 96 % Al₂O₃, výpal v N₂.</li>
    <li>Výkonové aplikace – odvod tepla, spolehlivost, izolace; montáž výkonových čipů (LED, IGBT, MOSFET) přímo na substrát.</li>
    <li>Výhody: rozlišení až 100 µm, aditivní (bez leptání), výborná tepelná vodivost a proudová zatížitelnost, ENIG povrch, prokovy, <b>vyšší odolnost proti teplotnímu cyklování než DBC</b>, vícevrstvé s dielektrikem.</li>
    <li>Aplikace: usměrňovače, solární moduly, LED, měniče, nabíječky, automotive, aerospace, lasery.</li>
  </ul>` },
    { t: "DBC – Direct Bonded Copper", h: [],
      x: R`<ul>
    <li>Cu fólie (0,127–0,6 mm) přímo spojená s keramikou (Al₂O₃, AlN) eutektikem Cu–O při ~1065–1083 °C (těsně pod tavením Cu); motiv se <b>leptá</b> (subtraktivní).</li>
    <li>Velmi vysoká proudová zatížitelnost a tepelná vodivost – IGBT moduly; nevýhoda: pnutí Cu/keramika při cyklování (praskání), hrubé rozlišení. Varianta AMB (active metal brazing) se Si₃N₄.</li>
  </ul>` }
  ]
},

{
  id: "2.4",
  idea: R`Vznik náboje, modely HBM/MM/CDM, poškození IO, EPA, uzemnění, obaly, MSL třídy.`,
  steps: [
    { t: "Vznik a přenos náboje", h: [],
      x: R`<ul>
    <li>Náboj = nerovnováha elektronů na povrchu; výboj vznikne, překročí-li napětí mezi předmětem a okolím dielektrickou pevnost vzduchu – trvá <b>nanosekundy</b>, vysoké lokální teploty, okem často neviditelný, může zničit IO nebo zapálit hořlavé plyny.</li>
    <li>Mechanismy: <b>triboelektrický jev</b> (dotyk a oddělení / tření – velikost a polarita dle materiálů, tlaku, rychlosti), <b>elektrostatická indukce</b> (nabitý předmět v blízkosti izolovaného vodiče), <b>ionizace</b> (záření uvolní e⁻), <b>kontakt</b> (přenos mezi vodiči).</li>
    <li>Poškození IO: dotkneme se pinů nabití; nabitý obvod se dotkne uzemněné plochy; nabité nářadí; obvod v elektrostatickém poli.</li>
    <li>Materiály dle povrchové rezistivity: <b>vodivé</b> (&lt; 10⁵ Ω), <b>disipativní</b> (10⁵–10¹¹ Ω), <b>izolační</b> (≥ 10¹¹ Ω).</li>
  </ul>` },
    { t: "Modely citlivosti", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Model</th><th>Co simuluje</th><th>Obvod</th><th>Průběh</th><th>Třídy (ESD STM5.1)</th></tr>
    <tr><td><b>HBM</b> – Human Body Model</td><td>stojící člověk, výboj přes prst</td><td>C = 100 pF, R = 1500 Ω, L ≈ 7,5 µH</td><td>náběh &lt; 10 ns, délka 150 ± 20 ns; 2 kV → 1,33 A (zdroj proudu, I = U/1500)</td><td>0 (&lt; 250 V), 1A (250–500), 1B (500–1000), 1C (1–2 kV), 2 (2–4 kV), 3A (4–8 kV), 3B (≥ 8 kV)</td></tr>
    <tr><td><b>MM</b> – Machine Model</td><td>sedící člověk přes kovový nástroj / stroj (Japonsko, 90. léta, nejhorší HBM)</td><td>C = 200 pF, R ≈ 0 Ω, L ≈ 0,75 µH</td><td>oscilující, velký proud; 200 V → 3,5 A; poruchy podobné HBM, ale při mnohem nižším napětí</td><td>M0 (&lt; 25 V) … M5 (≥ 800 V)</td></tr>
    <tr><td><b>CDM</b> – Charged Device Model</td><td>nabitá součástka se vybije jedním pinem do země (automatická manipulace, osazování)</td><td>R ≈ 1 Ω, malá C pouzdra</td><td>nejrychlejší: náběh ~400 ps, trvání ~2 ns, vysoký proud</td><td>C0 (&lt; 125 V) … C5 (≥ 2000 V)</td></tr>
  </table></div>
  <p>HBM a MM mají podobnou náběžnou hranu (~10 ns) a dobu trvání → podobný destrukční účinek, MM je ~10× „silnější“ na volt; HBM test proto zajistí i odolnost vůči MM. Testy: každý I/O pin vůči každému napájecímu pinu, napájecí vůči napájecím, každý I/O vůči ostatním I/O zkratovaným (u 500 pinů by všechny kombinace = 249 500 testů).</p>` },
    { t: "Poškození integrovaných obvodů", h: [],
      x: R`<ul>
    <li><b>Velký proud</b>: roztavení vodivých spojů nebo rezistorů (Jouleovo teplo – méně časté při správném návrhu), roztavení přechodů (lavinový → <b>druhý průraz</b> – tepelná generace nosičů, kladná zpětná vazba, tavení Si při 1415 °C), poškození kontaktů (roztavený kov pronikne do přechodu → odporový zkrat).</li>
    <li><b>Velké napětí</b>: <b>průraz dielektrika</b> (SiO₂, Si₃N₄ – hradlové oxidy MOS), typicky u <b>CDM</b> (rychlá hrana, vysoké napětí uvnitř IO); vznik přetaveného Si → zkrat, okamžitá ztráta funkce.</li>
    <li>Latentní vady – součástka funguje, ale degradovaná → selhání v záruce (až desítky % poruch v záruce připisováno ESD).</li>
  </ul>` },
    { t: "Ochrana – EPA (ESD Protected Area)", h: [],
      x: R`<ol>
    <li>Navrhovat odolná zařízení (ochranné struktury), definovat citlivost součástek (normy počítají s nejnižší odolností <b>100 V HBM</b>).</li>
    <li>Vymezit a <b>označit EPA</b> – příjem, sklad, montáž, test, opravy, balení, laboratoře.</li>
    <li><b>Vyloučit vznik</b> náboje – odstranit izolanty (plastové krabice, lahve, kelímky), vše na stejném potenciálu.</li>
    <li><b>Svést / neutralizovat</b>: uzemnění (EBP – společný zemnící bod EPA → ochranný vodič), <b>ionizátory</b> pro izolanty.</li>
    <li><b>Chránit součástky</b> – stínicí obaly, zkratování vývodů.</li>
  </ol>
  <div class="cards">
    <div class="card"><h4>Uzemnění osob a vybavení</h4><ul>
      <li><b>náramek</b> – primární ochrana sedících; kablík s rezistorem <b>1 MΩ</b> (bezpečnost); R k zemi 7,5·10⁵ ≤ R<sub>g</sub> ≤ 3,5·10⁷ Ω; denní test / monitor;</li>
      <li><b>obuv + ESD podlaha</b> (stojící) – obuv 1–10 MΩ, celkem osoba 750 kΩ–35 MΩ; obě nohy, pata i špička;</li>
      <li>podlahy (IEC 61340-4-1): vodivé R ≤ 10⁶ Ω, disipativní 10⁶–10⁹ Ω, nízkonabíjecí (&lt; 2 kV pochozí test);</li>
      <li>židle (sekundární), vozíky (vodivé řetězy/kola), pracovní povrchy (disipativní PVC, PE, lamináty), oděvy, nářadí (vybití přes &lt; 10¹² Ω, ne izolovaná držadla), uzemněné páječky.</li></ul></div>
    <div class="card"><h4>Ionizátory</h4><ul>
      <li>neutralizace náboje na <b>izolantech</b> a tam, kde nelze uzemnit; stejné množství + a − iontů;</li>
      <li>nejsou primární ochranou pro vodiče a lidi; neutralizace trvá až <b>20 s</b>; neudržovaný ionizátor může nabít předměty na stovky V;</li>
      <li>jaderné (Po-210), AC/DC vysokonapěťové; místnost, stolní (laminární tok), bodové.</li></ul></div>
  </div>
  <h3>Obaly a značení</h3>
  <div class="tbl"><table>
    <tr><th>Označení</th><th>Typ</th><th>Povrchová rezistivita</th><th>Poznámka</th></tr>
    <tr><td><b>S</b></td><td>stínicí (shielding)</td><td>(povrch 10¹⁰–10¹¹ Ω)</td><td>stříbrné průhledné sáčky – disipativní fólie + napařený Al; použitelné <b>i mimo EPA</b>; s vlhkostní bariérou (MBB) nejlepší</td></tr>
    <tr><td><b>C</b></td><td>elektrostaticky vodivý</td><td>10² – &lt; 10⁵ Ω</td><td>černé PE sáčky/pěny – jen uvnitř EPA</td></tr>
    <tr><td><b>D</b></td><td>disipativní</td><td>10⁵ – &lt; 10¹¹ Ω</td><td>růžové/zelené – málo nabíjecí; pro necitlivé součástky v EPA</td></tr>
    <tr><td><b>L</b></td><td>málo se nabíjející (dříve „antistatický“)</td><td>–</td><td>minimalizuje triboelektrický náboj</td></tr>
    <tr><td>–</td><td>izolační</td><td>≥ 10¹¹ Ω</td><td>do EPA nepatří (sekundární obaly)</td></tr>
  </table></div>
  <p>Vnitřní obal (přímý kontakt – málo nabíjející), blízký obal (může být vodivý – stínění), sekundární (daleko od ESDS, ne v EPA). Pěny: disipativní růžové 10¹⁰–10¹¹ Ω, vodivé černé 10⁵–10⁶ Ω. Značky: ESDS (ruka přeškrtnutá v trojúhelníku), ochranné prostředky (ruka s obloukem).</p>` },
    { t: "MSL – Moisture Sensitivity Level (J-STD-020/033)", h: [],
      x: R`<ul>
    <li>MSD – součástky citlivé na vlhkost (BGA, QFP, plastová pouzdra): absorbovaná vlhkost se při přetavení prudce odpaří → <b>„popcorn“</b>, mikrotrhliny, delaminace.</li>
    <li><b>Shelf life</b> – min. skladovatelnost v zatavených MBB sáčcích; <b>floor life</b> – povolená doba po vyjmutí ze sáčku (nebo suchého skladu) do přetavení; <b>HIC</b> – indikátor vlhkosti v sáčku; vysoušedlo.</li>
  </ul>
  <div class="tbl"><table>
    <tr><th>MSL</th><th>1</th><th>2</th><th>2a</th><th>3</th><th>4</th><th>5</th><th>5a</th><th>6</th></tr>
    <tr><td>Floor life</td><td>neomezená (≤ 30 °C/85 % RH)</td><td>1 rok</td><td>4 týdny</td><td>168 h</td><td>72 h</td><td>48 h</td><td>24 h</td><td>dle štítku (vysušit před použitím)</td></tr>
  </table></div>
  <p><small>Podmínky pro 2–6: ≤ 30 °C / 60 % RH. Po překročení floor life → vysoušení (bake) dle dokumentace.</small></p>` },
    { t: "Zavádění ESD a omyly", h: [],
      x: R`<ul>
    <li>Největší problém: nízká všeobecná znalost; bez <b>školení</b> jsou pomůcky bezcenné.</li>
    <li>Omyl 1: „ESD je malý problém“ – až desítky % poruch v záruce. Omyl 2: „čím víc pomůcek, tím líp“ – výskyt vad klesá exponenciálně, hledá se ekvilibrium. Omyl 3: „Faradayova klec kolem pracovníka“ – cílem je minimalizace náboje na bezpečnou úroveň.</li>
    <li>Příklad: pracoviště 100 osob / 500 m² ≈ 830 000 Kč; návratnost ~50 % p.a. (až 70 % z úspor režie – servis).</li>
    <li>Opravy mimo EPA: servisní stanoviště (náramek, uzemněná podložka), vyrovnání potenciálu, vadnou DPS do stínicího obalu.</li>
  </ul>` }
  ]
},

{
  id: "2.5",
  idea: R`Definice kvality, normy ISO, poruchy, vanová křivka, Gauss, 7 nástrojů, Kaizen, MUDA, 5S, DOE, ppm.`,
  steps: [
    { t: "Definice kvality", h: [],
      x: R`<ul>
    <li><b>Juran</b>: „způsobilost k užití“; <b>Crosby</b>: „soulad s požadavky“; <b>Feigenbaum</b>: souhrn konstrukčních a výrobně technických charakteristik, které určují úroveň naplnění očekávání zákazníka; <b>ISO 9001</b>: „stupeň splnění požadavků souborem inherentních znaků“.</li>
    <li>Prakticky: míra splnění požadavků zákazníka; „vrací se zákazník, ne zboží“; <b>kvalita je nepřímo úměrná variabilitě</b>.</li>
    <li>Systém jakosti = dokumentovaný způsob fungování firmy; auditor ověřuje, že je dokumentováno, co normy žádají, a že se to dělá. <b>4 věty</b>: Řekni, co děláš! Napiš, co říkáš! Dělej, co máš napsáno! Zlepšuj to!</li>
    <li>Normy: <b>ISO 9000</b> (základy, pojmy), <b>9001</b> (požadavky na QMS), <b>9004</b> (efektivnost, zlepšování), <b>IATF/ISO TS 16949</b> (automotive), <b>ISO 13485</b> (zdravotnické prostředky), <b>ISO 19011</b> (audity), ISO 14001 (EMS).</li>
  </ul>` },
    { t: "Řízení kvality v SMT – 8 kroků", h: [],
      x: R`<ol><li>stanovení cíle</li><li>definování parametrů</li><li>identifikace operace</li><li>měření procesu</li><li>výběr nástroje (SPC)</li><li>sběr dat</li><li>změny ve výrobním procesu</li><li>vyhodnocení změn (zpětná vazba)</li></ol>` },
    { t: "Poruchy", h: [],
      x: R`<ul>
    <li>Z vnitřních příčin (konstrukční, materiálové, výrobní) × vnějších (přetížení, provozní, opravárenské).</li>
    <li>Dělení podle: vztahu (nezávislá/závislá), původu (konstrukční, systematická, výrobní, provozní, dožitím, opravárenská), rozsahu (úplná, částečná, havarijní, degradační), průběhu (náhlá, postupná, občasná), výskytu v čase (časná, náhodná, dožitím), důsledků (závada, lehká, těžká; nezávažná–kritická).</li>
  </ul>
  <figure style="margin:10px 0;text-align:center">
  <svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 760 260" role="img" aria-label="Vanová křivka">
    <g font-size="13">
      <line x1="60" y1="220" x2="730" y2="220" stroke="#5d6779"/><line x1="60" y1="220" x2="60" y2="20" stroke="#5d6779"/>
      <text x="400" y="250" text-anchor="middle" style="fill:var(--muted)">čas</text><text x="25" y="120" transform="rotate(-90 25 120)" text-anchor="middle" style="fill:var(--muted)">intenzita poruch λ(t)</text>
      <path d="M70 40 C 120 150, 170 175, 240 180 L 520 180 C 600 178, 660 140, 715 40" fill="none" stroke="#c23b3b" stroke-width="3.5"/>
      <line x1="240" y1="30" x2="240" y2="220" stroke="#9aa4b8" stroke-dasharray="4 4"/><line x1="520" y1="30" x2="520" y2="220" stroke="#9aa4b8" stroke-dasharray="4 4"/>
      <text x="150" y="35" text-anchor="middle" font-weight="700">časné poruchy</text><text x="150" y="52" text-anchor="middle" style="fill:var(--muted)" font-size="12">λ klesá (výrobní vady)</text>
      <text x="380" y="160" text-anchor="middle" font-weight="700">období normálního provozu</text><text x="380" y="200" text-anchor="middle" style="fill:var(--muted)" font-size="12">λ ≈ konst. (náhodné poruchy)</text>
      <text x="620" y="35" text-anchor="middle" font-weight="700">poruchy dožitím</text><text x="620" y="52" text-anchor="middle" style="fill:var(--muted)" font-size="12">λ roste (opotřebení)</text>
    </g>
  </svg>
  <figcaption>Vanová křivka – časné poruchy se odstraňují zahořením (burn-in) a screeningem</figcaption>
  </figure>` },
    { t: "Normální (Gaussovo) rozdělení", h: [],
      x: R`<div class="eq"><div class="row">f(x) = 1/(σ√(2π)) · e<sup>−(x−µ)²/(2σ²)</sup> &nbsp;&nbsp; E(X) = µ, D(X) = σ²</div></div>
  <p>±1σ = 68,27 %, ±2σ = 95,45 %, ±3σ = <b>99,73 %</b> hodnot. Stabilní proces = střed i rozptyl stálé v čase. (Six Sigma: ±6σ → 3,4 ppm vad s posunem 1,5σ.)</p>
  <div class="eq"><div class="row">ppm = (počet skutečných poruch / celkový počet možných poruch) · 10⁶<br><small>př.: 200 DPS × 272 spojů, 136 vad → 136/(200·272)·10⁶ = 2500 ppm</small></div></div>` },
    { t: "Nástroje kvality", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>7 základních</h4><ol><li><b>Išikawův diagram</b> (příčin a následků, „rybí kost“ – 5M: člověk, stroj, metoda, materiál, měření/prostředí)</li><li>kontrolní tabulka (záznam četností)</li><li>histogram</li><li><b>Paretův diagram</b> (80/20 – 80 % následků z 20 % příčin)</li><li>korelační (bodový) diagram</li><li>vývojový diagram</li><li><b>regulační diagram</b> (SPC – UCL/LCL, ±3σ)</li></ol></div>
    <div class="card"><h4>7 nových</h4><ol><li>afinitní diagram</li><li>diagram vzájemných vztahů</li><li>maticový diagram</li><li>maticová tabulka (analýza dat)</li><li>stromový diagram</li><li>síťový graf</li><li>rozhodovací diagram (PDPC)</li></ol></div>
  </div>` },
    { t: "Kaizen, MUDA, 5S, DOE", h: [],
      x: R`<ul>
    <li><b>Kaizen</b> – neustálé zlepšování, cílem je kvalita (zisk přijde); reakce Japonska po 2. sv. válce (Deming); pilíře: týmová práce (<b>PDCA</b> – Plan-Do-Check-Act), osobní disciplína, vysoká morálka, kroužky kvality, zlepšovací návrhy.</li>
    <li><b>MUDA (plýtvání)</b> 7+1: čekání, zásoby, transport, vady/zmetky, nadvýroba, nadbytečné zpracování, zbytečné pohyby + nevyužitý potenciál lidí. „Moderní“: lidský potenciál, IS, nejasná strategie, tržní příležitosti, administrativa, čas zákazníka.</li>
    <li><b>5S</b>: <b>Seiri</b> (vytřídit), <b>Seiton</b> (uspořádat), <b>Seiso</b> (uklízet/čistit), <b>Seiketsu</b> (standardizovat), <b>Shitsuke</b> (disciplína, audity); <b>6S</b> + Safety (bezpečnost).</li>
    <li><b>Deming – 7 smrtelných nemocí</b>: nedostatek vytrvalosti, krátkodobé zisky, hodnocení výkonu, vrtkavost managementu, řízení jen podle viditelných čísel, náklady na zdravotní péči, náklady na záruční opravy.</li>
    <li><b>DOE</b> (plánování experimentu) – místo „pokusu a omylu“ systematicky měnit faktory, týmově, předvídat a ověřovat výsledky, hledat optimum (faktorové plány).</li>
    <li>Příklad: RICOH – precizní CAD, méně materiálu, SPC → poruchovost <b>0,1 ppm</b>.</li>
  </ul>` }
  ]
},

{
  id: "2.6",
  idea: R`RoHS, WEEE, EuP/ErP, CE, ekodesign, LCA, MET matice, EMAS/ISO 14001, IRZ.`,
  steps: [
    { t: "Směrnice EU", h: [],
      x: R`<div class="tbl"><table>
    <tr><th>Směrnice</th><th>Verze</th><th>Obsah</th></tr>
    <tr><td><b>RoHS</b> – Restriction of Hazardous Substances</td><td>2002/95/EC → <b>2011/65/EU</b></td><td>omezení nebezpečných látek v EEZ (platí i pro dovozce); odpovídá výrobce konečného EEZ</td></tr>
    <tr><td><b>WEEE</b> – Waste Electrical and Electronic Equipment</td><td>2002/96/EC → <b>2012/19/EU</b></td><td>oddělený sběr a recyklace elektroodpadu; od 2019 cíl 65 % hmotnosti uvedené na trh (průměr 3 let) nebo 85 % vyprodukovaného odpadu (dříve 4 kg/obyvatele)</td></tr>
    <tr><td><b>EuP → ErP</b> (Energy-using → Energy-related Products)</td><td>2005/32/EC → <b>2009/125/EC</b></td><td>ekodesign: energetická účinnost a dopad na ŽP celého životního cyklu (těžba–likvidace), výrobky &gt; 200 000 ks/rok v EU; úspora 341 TWh (12 %)</td></tr>
  </table></div>
  <h3>RoHS – limity (hmotnostně v homogenním materiálu)</h3>
  <div class="cards">
    <div class="box"><h3>0,01 %</h3> kadmium (Cd)</div>
    <div class="box"><h3>0,1 %</h3> olovo (Pb), rtuť (Hg), šestimocný chrom (Cr⁶⁺ – karcinogen), PBB (polybromované bifenyly), PBDE (polybromované difenylethery – zpomalovače hoření, bioakumulace) <small>(RoHS 3 přidala 4 ftaláty DEHP, BBP, DBP, DIBP)</small></div>
  </div>
  <p>Výjimky: Pb ve skle, oceli, slitinách Cu a Al, v některých pájkách (vysokoteplotní), akumulátorech. RoHS se nevztahuje: armáda, vesmír, velké stacionární průmyslové nástroje a instalace, dopravní prostředky, aktivní implantáty, FV panely, výzkum a vývoj B2B, náhradní díly pro starší EEZ. Vztahuje se na: spotřebiče, IT, spotřební elektroniku, osvětlení, nástroje, hračky, zdravotnické prostředky, monitorovací přístroje, automaty.</p>
  <p>WEEE výjimky: zařízení &gt; 1000 V AC / 1500 V DC, součástky (nefunkční samostatně), vláknové žárovky, elektromobily, pevné instalace, průmyslové linky a velké stroje. <b>CE</b> – výrobce si shodu deklaruje <b>sám</b> (prohlášení o shodě).</p>` },
    { t: "Nástroje ekologického návrhu", h: [],
      x: R`<ul>
    <li><b>Ekodesign</b> (TPI – Toxic Potential Indicator) – <b>~80 % dopadů</b> na ŽP je předurčeno už ve fázi návrhu.</li>
    <li><b>LCA</b> (Life Cycle Assessment) – posouzení životního cyklu: 1 těžba surovin → 2 výroba DPS (leptání, čištění, freony) → 3 montáž (pájky, tavidla, N₂, energie) → 4 používání (energie, CO₂) → 5 používání (EMC) → 6 likvidace (únik Pb, laminátů do půdy a vod).</li>
    <li><b>Eco label</b>, <b>EMAS</b> (Eco-Management and Audit Scheme – dobrovolný nástroj environmentálního řízení), <b>ISO 14001</b> (EMS).</li>
    <li><b>MET matice</b> – Material (spotřeba materiálu), Energy (spotřeba energie), Toxicity (toxické emise) × fáze: výroba a dodávka materiálů a součástí, kompletní montáž, distribuce, používání, konec života.</li>
    <li>Materiálová deklarace: Au 157 000 MJ/kg (0,05 %), Si 8 990, Ag 3 600, epoxid 196, Sn 240, Ni 300, Pb 74, Cu 49 MJ/kg – i malé množství Au dominuje energii.</li>
    <li>Toxicita: MAK (max. koncentrace na pracovišti), WGK (třídy ohrožení vod 1–3), R/S věty → H/P věty (CLP), EUH.</li>
    <li><b>IRZ</b> – Integrovaný registr znečišťování (MŽP, 93 látek; ovzduší 62, voda 71, půda 61; nebezpečný odpad &gt; 2 t/rok).</li>
  </ul>` },
    { t: "Aktuality", h: [],
      x: R`<ul>
    <li>Elektroodpad ~50 mil. t/rok (5000× Eiffelova věž).</li>
    <li>USB-C jako jednotná nabíječka v EU od podzimu 2024 (notebooky o 2 roky později).</li>
    <li>Od 20. 6. 2025 energetický štítek pro telefony a tablety: odolnost (pády, IP), baterie ≥ 800 cyklů s ≥ 80 % kapacity, skóre opravitelnosti, náhradní díly 7 let po ukončení prodeje (dodání do 5–10 dnů).</li>
    <li>Philips EcoDesign: LCA → cíle → Green Focal Areas → validace → Green Operations → monitoring (BlueSeal MRI −99 % helia, LED −75–80 % energie).</li>
  </ul>` }
  ]
},

{
  id: "2.7",
  idea: R`Co musíš umět k zápočtu: postup návrhu HIO, návrhová pravidla, výpočty, kontrolní otázky z laboratoří.`,
  steps: [
    { t: "HIO – hybridní integrovaný obvod", h: [],
      x: R`<p>Elektrický obvod realizovaný zpravidla na <b>keramickém substrátu</b>, kombinující více jinak samostatných technologií: tlustovrstvé a tenkovrstvé prvky, SMD součástky, holé čipy.</p>
  <h3>Postup návrhu</h3>
  <ol>
    <li>překreslení schématu do plošné podoby s <b>minimalizací křížení</b> vodičů;</li>
    <li>výběr vsazovaných součástek a rozhodnutí o vrstvových součástkách;</li>
    <li>výpočet a volba TLV pasivních prvků (R<sub>□</sub>, rozměry, výkon);</li>
    <li>volba rozměru substrátu a rozložení vývodů (dělenec 50 × 50 mm);</li>
    <li>návrh topologie – přenesení plošného schématu na substrát;</li>
    <li>rozkreslení šablon pro jednotlivé vrstvy (vodivá, odporové – každá pasta zvlášť, součástky, <b>soutisková značka</b>);</li>
    <li>multimotiv (zaplnění standardního substrátu 108 × 108 mm apod.), návrh pouzdření.</li>
  </ol>
  <div class="eq"><div class="row">Plocha substrátu = (plocha součástek + plocha vývodů) · K<sub>P</sub>, &nbsp; K<sub>P</sub> = 2,5–4<br><small>koeficient plnění je výsledkem výpočtu, ne počáteční volbou; plocha TLV cest se nezapočítává</small></div></div>
  <h3>Návrhová pravidla (min / doporučeno / max) [mm]</h3>
  <div class="tbl"><table>
    <tr><th>Parametr</th><th>Hodnota</th></tr>
    <tr><td>šířka vodivé cesty</td><td>0,25 / <b>0,50</b> / 2,00</td></tr>
    <tr><td>vzdálenost cesty od okraje desky</td><td>0,50 / <b>0,80</b></td></tr>
    <tr><td>mezera mezi cestami</td><td>0,25 / <b>0,50</b></td></tr>
    <tr><td>šířka / délka odporové cesty</td><td>min 1,00 / max 5,00 (dle výpočtu)</td></tr>
    <tr><td>přesah TLV rezistoru (podélný / boční)</td><td>0,25 / <b>0,30</b></td></tr>
    <tr><td>vodivá ploška za přesahem</td><td>0,50</td></tr>
    <tr><td>vzdálenost vsazovaných součástek mezi sebou / od okraje</td><td>0,50 / <b>0,80</b></td></tr>
    <tr><td>vývodová ploška / rozteč vývodů</td><td>2,00 / 2,50</td></tr>
    <tr><td>mezera mezi vývody, cesta od vývodu</td><td>0,5</td></tr>
  </table></div>
  <div class="box"><h3>Pozor u protokolu</h3> volit doporučené hodnoty; min/max zdůvodnit (proudové zatížení, úspora). Rezistor = 1 čtverec se trimuje. Kritická chyba v návrhu = 0 bodů. Čip LM124 (lepení, kontaktování), ≥ 12 součástek, prezentace a obhajoba.</div>
  <h3>Příklady z cvičení</h3>
  <ol>
    <li>R = 8 kΩ, pasta 10 kΩ/□ (ESL3614), P = 0,1 W, měrné zatížení P₀ = 60 mW/mm², <b>bez trimování</b>: A = 0,8, S = 1,667 mm² → w = 1,44 mm, l = 1,15 mm.</li>
    <li>R = 1 kΩ, U = 12 V, pasta 1 kΩ/□, P₀ = 40 W/in² = 0,062 W/mm²: P = 144 mW, S = 2,32 mm², A = 1 → l = w = 1,52 mm (1 čtverec → trimovat).</li>
    <li>R = 30 kΩ, pasta 10 kΩ/□, U<sub>max</sub> = 48 V, P₀ = 60 mW/mm², <b>s trimováním</b> (návrh na 0,8 R = 24 kΩ): A = 2,4, P = 48²/24 000 = 96 mW, S = 1,6 mm² → w = 0,8165 mm, l = 1,9596 mm.</li>
  </ol>` },
    { t: "Laboratorní úlohy – co si pamatovat", h: [],
      x: R`<div class="cards">
    <div class="card"><h4>Lab 1 – sítotisková šablona</h4><ul><li>parametry síťoviny: počet ok n, šířka oka w, průměr vlákna d, světlost A₀, tloušťka t;</li><li>přímá × nepřímá šablona; nepřímá – přesnější tloušťka a rozlišení, tloušťka vrstvy dána fólií;</li><li>postup: odmaštění → Mesh Prep → kapilární film (žluté světlo) → sušení → osvit 45 s s vakuem → vyvolání vodou → kontrola.</li></ul></div>
    <div class="card"><h4>Lab 2 – sítotisk HIO (AUREL C880)</h4><ul><li>temperovat a rozmíchat pastu; substrát 50,8 × 50,8 × 0,635 mm na 3 zarážky;</li><li>nastavit odtrh (~1 mm) a přítlak (zkouška fólií); soutisk mikrometry;</li><li>leveling 10 min, měření mokré vrstvy mikroskopem (rozdíl zaostření), sušení, výpal 850 °C; čištění síta xylenem;</li><li>pořadí: vodivá → odporová vrstva.</li></ul></div>
    <div class="card"><h4>Lab 3 – pouzdření a propojování</h4><ul><li>dělení substrátu (diamantový hrot, laser – rýha 25–30 % tloušťky);</li><li>lepení čipu (Ag epoxid), kontaktování (ball/wedge), pull test, zakápnutí (glob-top);</li><li>pájení SMD, test: V-A dioda, OZ zesílení 100×, generátor.</li></ul></div>
    <div class="card"><h4>Lab 5 – BGA (ERSA HR600, ERSASCOPE)</h4><ul><li>ball-attach / reballing (tavidlo + kuličky přes šablonu, přetavení);</li><li>sesazení kamerou (Record), přetavení s termočlánkem u pouzdra, laser na střed;</li><li>daisy-chain test, optická kontrola; demontáž, čištění knotem;</li><li>IR vs. horký vzduch, samovystředění, dvojí pokles.</li></ul></div>
    <div class="card"><h4>Lab 6 – LTCC</h4><ul><li>laser ALS300 (proud, frekvence, rychlost, opakování), prokovy 150–300 µm;</li><li>plnění prokovů šablonou (TC0308), sítotisk vodičů;</li><li>sesazení kolíky, laminace (teplota, tlak, cykly), výpal ~850 °C;</li><li>srovnání LTCC × Al₂O₃.</li></ul></div>
    <div class="card"><h4>Technická zpráva</h4><ul><li>zadání, použité pomůcky/materiály/zařízení s parametry (aby šlo úlohu zopakovat), postup, výsledky, diskuse, závěr, citace (citace.lib.vutbr.cz);</li><li>katalogové listy použitých past (R<sub>□</sub>, teplota sušení/výpalu).</li></ul></div>
  </div>` }
  ]
}

];
})();
