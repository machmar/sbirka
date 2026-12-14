/* I. část – obecná biochemie: enzymy (otázky 46–52). */
(function () {
const R = String.raw;
/* grafy pro 51 a 52: hyperbola Michaelise a Mentenové a přímky Lineweavera a Burka */
const AX = R`<line x1="60" y1="250" x2="390" y2="250" stroke="currentColor" stroke-width="1.5" marker-end="url(#kr-ah)"/><line x1="60" y1="250" x2="60" y2="30" stroke="currentColor" stroke-width="1.5" marker-end="url(#kr-ah)"/>`;
function mm(curves) {
  /* curves: [[Vmax, Km, barva, popisek]]; osa x [S] 0–10, osa y v 0–1 */
  var b = AX + '<text x="380" y="272" font-size="14">[S]</text><text x="30" y="40" font-size="14">v</text>';
  curves.forEach(function (c) {
    var d = "";
    for (var s = 0; s <= 10.01; s += .25) { var v = c[0] * s / (c[1] + s); d += (s ? "L" : "M") + (60 + s * 32).toFixed(1) + "," + (250 - v * 200).toFixed(1); }
    b += '<path d="' + d + '" fill="none" stroke="' + c[2] + '" stroke-width="2.5"/>' + (c[3] ? '<text x="' + (60 + 10 * 32 - 4) + '" y="' + (250 - c[0] * 10 / (c[1] + 10) * 200 - 8) + '" text-anchor="end" font-size="13" style="fill:' + c[2] + '">' + c[3] + "</text>" : "");
  });
  var c0 = curves[0], ykm = 250 - c0[0] / 2 * 200, xkm = 60 + c0[1] * 32;
  b += '<line x1="60" y1="' + (250 - c0[0] * 200) + '" x2="380" y2="' + (250 - c0[0] * 200) + '" stroke="currentColor" stroke-dasharray="4 4"/><text x="56" y="' + (254 - c0[0] * 200) + '" text-anchor="end" font-size="13">Vmax</text>' +
    '<line x1="60" y1="' + ykm + '" x2="' + xkm + '" y2="' + ykm + '" stroke="currentColor" stroke-dasharray="4 4"/><line x1="' + xkm + '" y1="' + ykm + '" x2="' + xkm + '" y2="250" stroke="currentColor" stroke-dasharray="4 4"/>' +
    '<text x="56" y="' + (ykm + 4) + '" text-anchor="end" font-size="13">Vmax/2</text><text x="' + xkm + '" y="268" text-anchor="middle" font-size="13">Km</text>';
  return b;
}
function lb(lines) {
  /* lines: [[1/Vmax, Km/Vmax (sklon), barva, popisek]]; osa x 1/[S] od −1 do 3 */
  var ox = 160, b = '<line x1="40" y1="250" x2="410" y2="250" stroke="currentColor" stroke-width="1.5" marker-end="url(#kr-ah)"/><line x1="' + ox + '" y1="250" x2="' + ox + '" y2="30" stroke="currentColor" stroke-width="1.5" marker-end="url(#kr-ah)"/><text x="400" y="272" font-size="14">1/[S]</text><text x="' + (ox - 30) + '" y="40" font-size="14">1/v</text>';
  lines.forEach(function (l) {
    var x0 = -l[0] / l[1], x1 = 2.2;
    b += '<line x1="' + (ox + x0 * 80) + '" y1="250" x2="' + (ox + x1 * 80) + '" y2="' + (250 - (l[0] + l[1] * x1) * 28) + '" stroke="' + l[2] + '" stroke-width="2.5"/>' + (l[3] ? '<text x="' + (ox + x1 * 80 + 4) + '" y="' + (254 - (l[0] + l[1] * x1) * 28) + '" font-size="13" style="fill:' + l[2] + '">' + l[3] + "</text>" : "");
  });
  return b;
}
function fig2(left, right, cap) {
  return '<figure style="margin:12px 0;text-align:center"><svg fill="currentColor" style="max-width:100%;height:auto;border:1px solid var(--rule);background:var(--sheet)" viewBox="0 0 900 290" role="img" aria-label="' + cap + '"><defs><marker id="kr-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs><g>' + left + '</g><g transform="translate(460,0)">' + right + "</g></svg><figcaption>" + cap + "</figcaption></figure>";
}
const B = "#2457d6", O = "#b86e00", G = "#0f8f7a", P = "#a23b72";

BQ(1, {
  n: 46, kind: "Enzymy", t: "Enzymy: vlastnosti, specifita, typy",
  task: "Enzymy (vlastnosti, specifita, typy enzymů – jednoduché, složené, alosterické, multienzymové komplexy, izoenzymy, pseudoizoenzymy, makroenzymy).",
  idea: R`Enzym je <b>dohazovač</b>: sníží aktivační energii („kopec“ reakce), urychlí ji, ale nezmění rovnováhu a sám odejde nezměněný. Je <b>specifický</b> (substrátově i reakčně) a <b>regulovatelný</b>. Typy: jednoduché, složené, alosterické, multienzymové komplexy, izoenzymy, pseudoizoenzymy, makroenzymy.`,
  learn: [
    ["Vlastnosti a specifita", R`<p><b>Vlastnosti:</b> většinou globulární bílkoviny; biokatalyzátory – <b>snižují aktivační energii</b>, urychlí reakci, <b>nemění rovnováhu</b>, nespotřebují se; jsou <b>specifické</b>, <b>regulovatelné</b>, závislé na pH a teplotě, termolabilní.</p>
<p><b>Specifita</b> – každý enzym je specialista:</p>
<ul><li><b>substrátová:</b> absolutní (ureáza – jen močovina), skupinová (hexokináza – různé hexózy), stereospecifita (jen L-aminokyseliny)</li>
<li><b>účinku (reakční):</b> ze substrátu udělá jen jednu z možných reakcí (aminokyselinu buď dekarboxyluje, nebo transaminuje)</li></ul>`],
    ["Typy enzymů", R`<table><tr><th>Typ</th><th>Co to je</th><th>Příklad</th></tr>
<tr><td><b>jednoduché</b></td><td>jen bílkovina</td><td>pepsin, trypsin, ribonukleáza</td></tr>
<tr><td><b>složené (holoenzym)</b></td><td>apoenzym + kofaktor</td><td>kataláza (hem), dehydrogenázy (NAD⁺)</td></tr>
<tr><td><b>alosterické</b></td><td>regulační místo pro efektory; sigmoidální kinetika</td><td>PFK-1, acetyl-CoA-karboxyláza</td></tr>
<tr><td><b>multienzymové komplexy</b></td><td>enzymy spojené do linky</td><td>PDH, syntáza mastných kyselin</td></tr>
<tr><td><b>izoenzymy</b></td><td>různé geny a primární struktura, stejná reakce, jiné vlastnosti a tkáň</td><td>hexokináza × glukokináza; LDH 1–5; CK-MM (sval), CK-MB (srdce), CK-BB (mozek)</td></tr>
<tr><td><b>pseudoizoenzymy</b></td><td>stejný gen, odlišná posttranslační úprava</td><td>jaterní × kostní ALP (glykosylace)</td></tr>
<tr><td><b>makroenzymy</b></td><td>enzym navázaný na Ig nebo polymer; pomalu se odstraňuje → falešně vysoká aktivita v séru</td><td>makroamyláza, makro-CK</td></tr></table>
<p>Izoenzymy mají <b>diagnostický význam</b> – podle izoenzymu se pozná, z jakého orgánu enzym unikl.</p>`]
  ],
  quiz: [
    ["Co enzym NEmění?", ["rovnovážnou konstantu reakce", "aktivační energii", "rychlost reakce", "dobu dosažení rovnováhy"], "Urychlí obě směry stejně."],
    ["Izoenzymy jsou:", ["různé bílkoviny (geny) katalyzující stejnou reakci", "stejná bílkovina s jinou glykosylací", "enzym navázaný na imunoglobulin", "enzymy v jednom komplexu"], "Druhá možnost jsou pseudoizoenzymy."],
    ["Makroenzym v séru způsobí:", ["falešně vysokou aktivitu", "falešně nízkou aktivitu", "hemolýzu", "denaturaci enzymu"], "Komplex s Ig se pomalu odstraňuje."],
    ["Ureáza štěpí jen močovinu – to je specifita:", ["absolutní substrátová", "skupinová", "reakční", "stereospecifita"], "Hexokináza má skupinovou."],
    ["Alosterické enzymy mají kinetiku:", ["sigmoidální", "hyperbolickou", "lineární", "exponenciální"], "Kooperativita podjednotek."]
  ],
  exam: R`<ol><li><b>Vlastnosti:</b> bílkoviny, snižují aktivační energii, nemění rovnováhu, nespotřebují se, specifické, regulovatelné, pH a teplotní optimum, termolabilní.</li>
<li><b>Specifita:</b> substrátová (absolutní – ureáza, skupinová – hexokináza, stereo-), reakční.</li>
<li><b>Typy:</b> jednoduché; složené (apoenzym + kofaktor); alosterické (PFK-1); multienzymové komplexy (PDH); izoenzymy (LDH, CK, hexo/glukokináza); pseudoizoenzymy (ALP); makroenzymy.</li></ol>`,
  cards: [
    ["Izoenzym × pseudoizoenzym × makroenzym", R`Izo: jiné geny, stejná reakce (CK-MM/MB/BB). Pseudo: stejný gen, jiná úprava (ALP). Makro: enzym + Ig, falešně ↑.`, 1],
    ["Specifita enzymů", R`Substrátová (absolutní, skupinová, stereo) a reakční (účinku).`, 0]
  ]
});

BQ(1, {
  n: 47, kind: "Enzymy", t: "Struktura enzymů a enzymové reakce",
  task: "Struktura enzymů (apoenzym, kofaktor, aktivní místo, alosterické místo). Interakce enzym–substrát. Typy enzymových reakcí.",
  idea: R`<b>Holoenzym = apoenzym + kofaktor</b>. Substrát si sedne do <b>aktivního místa</b> (zámek a klíč, lépe indukované přizpůsobení), vznikne <b>ES komplex</b> a z něj produkt. Reakce bývají jednosubstrátové, dvousubstrátové sekvenční (uspořádané, náhodné) nebo <b>ping-pong</b>.`,
  learn: [
    ["Stavba enzymu", R`<ul><li><b>Apoenzym</b> – bílkovina, termolabilní, určuje specifitu.</li>
<li><b>Kofaktor</b> – koenzym (slabě vázaný, NAD⁺), prostetická skupina (pevně, hem), ionty kovů.</li>
<li><b>Aktivní místo</b> – malá 3D kapsa z několika AK, které v řetězci leží daleko od sebe: <b>vazebné</b> skupiny drží substrát, <b>katalytické</b> provádějí reakci (Asp, Glu, His, Ser –OH, Cys –SH).</li>
<li><b>Alosterické místo</b> – regulační, mimo aktivní místo; efektor změní tvar enzymu.</li></ul>
<p><b>E + S ⇄ ES → E + P.</b> Model <b>zámku a klíče</b> (Fischer: kapsa je pevná) a <b>indukovaného přizpůsobení</b> (Koshland: kapsa se kolem substrátu sevře jako rukavice kolem ruky). Substrát drží slabé vazby (H-můstky, iontové, hydrofobní).</p>`],
    ["Typy reakcí a co ovlivňuje rychlost", R`<ul><li><b>jednosubstrátové:</b> izomerázy, některé lyázy (fumaráza, aldoláza); u hydroláz je druhým substrátem voda (ve velkém nadbytku)</li>
<li><b>dvousubstrátové sekvenční:</b> oba substráty se navážou dřív, než odejde první produkt – <b>uspořádaný</b> typ (pevné pořadí; dehydrogenázy – nejdřív NAD⁺) nebo <b>náhodný</b> (kreatinkináza)</li>
<li><b>ping-pong:</b> první substrát předá skupinu enzymu a odejde jako produkt, teprve pak přijde druhý (<b>aminotransferázy</b> s PLP)</li></ul>
<p><b>Rychlost ovlivňuje:</b> koncentrace substrátu a enzymu, <b>pH optimum</b> (pepsin 1–2, trypsin 8), <b>teplota</b> (optimum ~37 °C, nad ~60 °C denaturace), inhibitory a aktivátory.</p>`]
  ],
  quiz: [
    ["Holoenzym je:", ["apoenzym + kofaktor", "apoenzym bez kofaktoru", "proenzym", "multienzymový komplex"], "Samotný apoenzym je neaktivní."],
    ["Model indukovaného přizpůsobení říká, že:", ["aktivní místo změní tvar při vazbě substrátu", "aktivní místo je pevné jako zámek", "substrát se váže na alosterické místo", "enzym se při reakci spotřebuje"], "Koshland."],
    ["Mechanismus ping-pong mají:", ["aminotransferázy", "dehydrogenázy s NAD⁺", "izomerázy", "kreatinkináza"], "PLP převezme NH₂ a pak ho předá."],
    ["pH optimum pepsinu je:", ["1–2", "7,4", "8", "10"], "Trypsin ~8."]
  ],
  exam: R`<ol><li><b>Struktura:</b> apoenzym (bílkovina, specifita) + kofaktor (koenzym, prostetická skupina, kov) = holoenzym; aktivní místo (vazebné + katalytické skupiny), alosterické místo.</li>
<li><b>Interakce:</b> E + S ⇄ ES → E + P; zámek a klíč (Fischer), indukované přizpůsobení (Koshland); slabé vazby.</li>
<li><b>Typy reakcí:</b> jednosubstrátové; dvousubstrátové sekvenční (uspořádané – dehydrogenázy, náhodné – CK); ping-pong (aminotransferázy).</li>
<li><b>Faktory:</b> [S], [E], pH, teplota, inhibitory, aktivátory.</li></ol>`,
  cards: [
    ["Typy dvousubstrátových reakcí", R`Sekvenční uspořádaný (dehydrogenázy), sekvenční náhodný (CK), ping-pong (aminotransferázy).`, 1],
    ["Aktivní vs. alosterické místo", R`Aktivní: váže substrát a katalyzuje. Alosterické: váže efektor, mění tvar a aktivitu.`, 0]
  ]
});

BQ(1, {
  n: 48, kind: "Enzymy", t: "Kofaktory enzymů, metaloenzymy",
  task: "Kofaktory enzymů (typy, funkce, metaloenzymy, příklady).",
  idea: R`<b>Kofaktor</b> je nebílkovinný pomocník: <b>koenzym</b> (slabě vázaný, „přenosná taška“ – NAD⁺, CoA), <b>prostetická skupina</b> (pevně – hem, FAD, biotin) nebo <b>kov</b>. Většina koenzymů je z <b>vitamínů B</b>. V <b>metaloenzymech</b> se kov přímo účastní katalýzy (Fe, Cu, Zn, Mn, Se, Mo).`,
  learn: [
    ["Koenzymy a vitamíny", R`<table><tr><th>Kofaktor</th><th>Vitamín</th><th>Přenáší</th><th>Enzym</th></tr>
<tr><td>NAD⁺, NADP⁺</td><td>B3 (niacin)</td><td>2 H (hydrid)</td><td>dehydrogenázy</td></tr>
<tr><td>FAD, FMN</td><td>B2 (riboflavin)</td><td>2 H</td><td>sukcinát-DH, acyl-CoA-DH</td></tr>
<tr><td>thiamindifosfát</td><td>B1</td><td>aldehydy, dekarboxylace</td><td>PDH, transketoláza</td></tr>
<tr><td>koenzym A</td><td>B5 (pantothenát)</td><td>acyly</td><td>acetyl-CoA</td></tr>
<tr><td>pyridoxalfosfát</td><td>B6</td><td>aminoskupiny</td><td>aminotransferázy, dekarboxylázy, fosforyláza</td></tr>
<tr><td>biotin</td><td>B7</td><td>CO₂</td><td>pyruvátkarboxyláza, ACC</td></tr>
<tr><td>tetrahydrofolát</td><td>B9</td><td>C1 zbytky</td><td>thymidylátsyntáza</td></tr>
<tr><td>kobalamin</td><td>B12</td><td>methyl, přesmyky</td><td>methylmalonyl-CoA-mutáza, methioninsyntáza</td></tr>
<tr><td>ATP, SAM, PAPS</td><td>–</td><td>fosfát, methyl, sulfát</td><td>kinázy, methyl-, sulfotransferázy</td></tr></table>
<p>Proto se nedostatek vitamínů B projeví jako porucha metabolismu – enzym bez pomocníka nepracuje.</p>`],
    ["Metaloenzymy", R`<p><b>Metaloenzym</b> = kov pevně vázaný a přímo se účastní katalýzy. U enzymů <b>aktivovaných kovem</b> je kov vázaný volně (Mg²⁺ u kináz v komplexu Mg-ATP).</p>
<ul><li><b>Fe:</b> kataláza, peroxidázy, cytochromy, Fe-S proteiny</li>
<li><b>Cu:</b> cytochrom-c-oxidáza, Cu/Zn-SOD, tyrosináza, lysyloxidáza, ceruloplasmin</li>
<li><b>Zn:</b> karboanhydráza, alkoholdehydrogenáza, ALP, karboxypeptidáza</li>
<li><b>Mn:</b> argináza, pyruvátkarboxyláza, Mn-SOD</li>
<li><b>Se:</b> glutathionperoxidáza, dejodázy hormonů štítné žlázy</li>
<li><b>Mo:</b> xantinoxidáza, sulfitoxidáza</li><li><b>Co:</b> ve vitamínu B12</li></ul>`]
  ],
  quiz: [
    ["Koenzym A obsahuje vitamín:", ["B5 (pantothenát)", "B2", "B6", "B12"], "Přenáší acylové skupiny."],
    ["Který kofaktor přenáší CO₂?", ["biotin", "PLP", "THF", "TDP"], "Karboxylázy."],
    ["Zinek je kofaktorem:", ["karboanhydrázy a ALP", "glutathionperoxidázy", "xantinoxidázy", "cytochrom-c-oxidázy"], "Se – GPx, Mo – XO, Cu – COX."],
    ["Prostetická skupina je:", ["pevně (často kovalentně) vázaný kofaktor", "volně vázaný koenzym", "substrát", "inhibitor"], "Hem, FAD v SDH, biotin."],
    ["Molybden je v:", ["xantinoxidáze", "kataláze", "arginase", "SOD"], "Tvorba kyseliny močové."]
  ],
  exam: R`<ol><li><b>Kofaktor:</b> nebílkovinná část holoenzymu – koenzym (NAD⁺, CoA), prostetická skupina (hem, FAD, biotin, PLP), kovy.</li>
<li><b>Koenzymy z vitamínů:</b> NAD(P) B3, FAD/FMN B2, TDP B1, CoA B5, PLP B6, biotin, THF B9, kobalamin B12; + ATP, SAM, PAPS.</li>
<li><b>Metaloenzymy:</b> Fe (kataláza, cytochromy), Cu (COX, SOD, tyrosináza, lysyloxidáza), Zn (karboanhydráza, ALP, ADH), Mn (argináza, pyruvátkarboxyláza, Mn-SOD), Se (GPx, dejodázy), Mo (xantinoxidáza).</li>
<li>Enzymy aktivované kovy (Mg²⁺ – kinázy).</li></ol>`,
  cards: [
    ["Vitamíny B jako koenzymy", R`B1 TDP, B2 FAD/FMN, B3 NAD(P), B5 CoA, B6 PLP, B7 biotin, B9 THF, B12 kobalamin.`, 0],
    ["Metaloenzymy – příklady", R`Fe kataláza; Cu COX, SOD; Zn karboanhydráza, ALP; Mn argináza; Se GPx; Mo xantinoxidáza.`, 1]
  ]
});

BQ(1, {
  n: 49, kind: "Enzymy", t: "Názvosloví enzymů, EC klasifikace",
  task: "Názvosloví enzymů (EC klasifikace, hlavní třídy enzymů a jejich charakteristika, příklady).",
  idea: R`Enzymy mají přezdívky (pepsin), běžná jména (laktátdehydrogenáza) a „rodné číslo“ <b>EC a.b.c.d</b> (třída.podtřída.podpodtřída.pořadí). Sedm tříd: <b>oxidoreduktázy, transferázy, hydrolázy, lyázy, izomerázy, ligázy, translokázy</b> – „Ochotní Tygři Hladí Lvy, Ize Ligy Trénuje“.`,
  learn: [
    ["Názvy a EC číslo", R`<ul><li><b>Triviální:</b> starý, často -in (pepsin, trypsin, ptyalin).</li>
<li><b>Doporučený:</b> substrát + typ reakce + -áza (laktátdehydrogenáza).</li>
<li><b>Systematický:</b> substráty : typ reakce (L-alanin:2-oxoglutarát-aminotransferáza).</li>
<li><b>EC číslo</b> (Enzyme Commission): <b>třída . podtřída . podpodtřída . pořadové číslo</b>.</li></ul>
<p>Příklad: <b>ALT = EC 2.6.1.2</b> → 2 transferáza, 6 přenáší dusíkaté skupiny, 1 aminotransferáza, 2 konkrétní enzym.</p>`],
    ["Sedm tříd", R`<table><tr><th>EC</th><th>Třída</th><th>Co dělá</th><th>Příklad</th></tr>
<tr><td>1</td><td><b>oxidoreduktázy</b></td><td>oxidace a redukce (H, e⁻, O)</td><td>LDH, kataláza, cytochromoxidáza</td></tr>
<tr><td>2</td><td><b>transferázy</b></td><td>přenos skupin mezi molekulami</td><td>ALT, AST, hexokináza, GGT</td></tr>
<tr><td>3</td><td><b>hydrolázy</b></td><td>štěpí vazby vodou</td><td>amyláza, lipáza, pepsin, ALP</td></tr>
<tr><td>4</td><td><b>lyázy</b></td><td>štěpí C–C, C–O, C–N bez vody / adice na dvojnou vazbu</td><td>aldoláza, dekarboxylázy, fumaráza</td></tr>
<tr><td>5</td><td><b>izomerázy</b></td><td>přestavby uvnitř molekuly</td><td>triózafosfátizomeráza, epimerázy, mutázy</td></tr>
<tr><td>6</td><td><b>ligázy</b> (syntetázy)</td><td>spojují dvě molekuly za spotřeby ATP</td><td>pyruvátkarboxyláza, glutaminsyntetáza</td></tr>
<tr><td>7</td><td><b>translokázy</b> (od 2018)</td><td>přesun přes membránu</td><td>Na⁺/K⁺-ATPáza</td></tr></table>`]
  ],
  quiz: [
    ["Do které třídy patří ALT?", ["transferázy (2)", "oxidoreduktázy (1)", "hydrolázy (3)", "lyázy (4)"], "EC 2.6.1.2."],
    ["Ligázy spojují molekuly:", ["za spotřeby ATP", "za účasti vody", "bez energie", "přenosem elektronů"], "Pyruvátkarboxyláza, glutaminsyntetáza."],
    ["Aldoláza je:", ["lyáza", "hydroláza", "izomeráza", "transferáza"], "Štěpí C–C vazbu bez vody."],
    ["Která třída přibyla v roce 2018?", ["translokázy", "ligázy", "izomerázy", "lyázy"], "EC 7."],
    ["Laktátdehydrogenáza patří mezi:", ["oxidoreduktázy", "transferázy", "lyázy", "ligázy"], "Přenáší vodík (NAD⁺)."]
  ],
  exam: R`<ol><li><b>Názvy:</b> triviální (pepsin), doporučený (substrát + reakce + -áza), systematický.</li>
<li><b>EC číslo:</b> třída.podtřída.podpodtřída.pořadí; ALT = EC 2.6.1.2.</li>
<li><b>Třídy:</b> 1 oxidoreduktázy (LDH), 2 transferázy (ALT, hexokináza), 3 hydrolázy (lipáza, ALP), 4 lyázy (aldoláza), 5 izomerázy (TPI), 6 ligázy (pyruvátkarboxyláza), 7 translokázy (Na⁺/K⁺-ATPáza).</li></ol>`,
  cards: [
    ["7 tříd enzymů", R`1 oxidoreduktázy, 2 transferázy, 3 hydrolázy, 4 lyázy, 5 izomerázy, 6 ligázy, 7 translokázy.`, 1],
    ["EC 2.6.1.2", R`ALT: transferáza (2), přenos N-skupin (6), aminotransferáza (1), konkrétní enzym (2).`, 0]
  ]
});

BQ(1, {
  n: 50, kind: "Enzymy", t: "Množství enzymu v biologickém materiálu, enzymy ve veterinární medicíně",
  task: "Vyjádření množství enzymu v biologickém materiálu a využití enzymů ve veterinární medicíně.",
  idea: R`Enzym se většinou nepočítá v gramech, ale měří se, kolik práce stihne: <b>katalytická koncentrace</b> (µkat/l, dříve U/l). Když se buňka poškodí, enzymy „vytečou“ do krve a podle toho, které to jsou, poznáme orgán: <b>ALT, AST, ALP, GGT, CK, LDH, lipáza, GLDH</b>.`,
  learn: [
    ["Jak se enzym měří", R`<ul><li><b>Katalytická koncentrace</b> (běžně): měří se <b>aktivita</b>. Jednotka <b>katal</b> = množství enzymu, které přemění 1 mol substrátu za 1 s; v praxi <b>µkat/l</b>. Starší <b>U (IU)</b> = 1 µmol/min (1 U = 16,67 nkat). Měří se za standardních podmínek (teplota, pH, nadbytek substrátu), často spektrofotometricky přes NADH (340 nm).</li>
<li><b>Hmotnostní koncentrace:</b> skutečné množství bílkoviny (µg/l), imunochemicky (ELISA) – např. <b>pankreatická lipáza psa a kočky (cPLI, fPLI)</b>.</li>
<li>Vzorek sérum/plazma; <b>hemolýza zkresluje</b> (AST, LDH, CK jsou i v erytrocytech).</li></ul>`],
    ["Enzymy v diagnostice", R`<table><tr><th>Enzym</th><th>Kde je</th><th>Zvýšení znamená</th></tr>
<tr><td><b>ALT</b></td><td>cytosol hepatocytů</td><td>poškození hepatocytů u <b>psa a kočky</b></td></tr>
<tr><td><b>AST</b></td><td>cytosol + mitochondrie; játra, svaly</td><td>játra nebo svaly (koně, přežvýkavci); sval vyloučíš pomocí CK</td></tr>
<tr><td><b>ALP</b></td><td>membrány; játra, kost, střevo</td><td>cholestáza, kost, růst mláďat; u psa indukce kortikoidy</td></tr>
<tr><td><b>GGT</b></td><td>membrány; žlučovody, ledviny</td><td>cholestáza (přežvýkavci, koně); vysoká v kolostru → ukazatel napití telete</td></tr>
<tr><td><b>CK</b></td><td>sval, srdce, mozek</td><td>poškození svalu (myopatie, rabdomyolýza koní, injekce)</td></tr>
<tr><td><b>LDH</b></td><td>všechny buňky</td><td>nespecifické poškození, hemolýza</td></tr>
<tr><td><b>lipáza (PLI), amyláza</b></td><td>pankreas</td><td>pankreatitida</td></tr>
<tr><td><b>GLDH</b></td><td>mitochondrie hepatocytů</td><td>těžší poškození jater (přežvýkavci, koně)</td></tr></table>
<p><b>Další využití:</b> reagencie v laboratoři (glukózaoxidáza, enzymové stanovení cholesterolu a močoviny), <b>léčiva</b> (pankreatin při exokrinní insuficienci pankreatu psa, hyaluronidáza), ELISA.</p>`]
  ],
  quiz: [
    ["Jednotka katal znamená:", ["přeměnu 1 mol substrátu za 1 s", "1 µmol substrátu za 1 min", "1 g enzymu na litr", "1 mol enzymu"], "V praxi µkat/l."],
    ["Který enzym je hlavním markerem poškození hepatocytů u psa?", ["ALT", "GGT", "CK", "amyláza"], "U koně a přežvýkavců se ALT nepoužívá."],
    ["Vysoká GGT u telete svědčí o:", ["napití kolostra", "poškození svalu", "pankreatitidě", "hemolýze"], "Kolostrum je na GGT bohaté."],
    ["Proč hemolýza zkresluje AST a LDH?", ["jsou i v erytrocytech", "inhibuje je hemoglobin", "aktivují se železem", "rozkládají se v séru"], "Únik z erytrocytů."],
    ["Pankreatická lipáza psa se měří:", ["imunochemicky (cPLI)", "jen aktivitou", "biuretovou reakcí", "elektroforézou"], "Hmotnostní koncentrace."]
  ],
  exam: R`<ol><li><b>Katalytická koncentrace:</b> aktivita; katal (mol/s), µkat/l; U = µmol/min; standardní podmínky.</li>
<li><b>Hmotnostní koncentrace:</b> imunochemicky (cPLI, fPLI).</li>
<li><b>Diagnostika:</b> ALT (játra pes, kočka), AST (játra, sval), ALP (cholestáza, kost, kortikoidy), GGT (cholestáza, kolostrum), CK (sval), LDH (nespecifický), lipáza/amyláza (pankreas), GLDH (játra přežvýkavců).</li>
<li>Hemolýza ruší; enzymy jako reagencie a léky (pankreatin).</li></ol>`,
  cards: [
    ["ALT vs. AST", R`ALT – cytosol hepatocytů (pes, kočka). AST – játra i sval (kůň, přežvýkavci; doplň CK).`, 1],
    ["ALP a GGT", R`Cholestáza; ALP i kost, růst, kortikoidy (pes); GGT kolostrum u telat.`, 1]
  ]
});

BQ(1, {
  n: 51, kind: "Enzymy", t: "Michaelisova konstanta",
  task: "Michaelisova konstanta (definice, význam, grafické znázornění, faktory ovlivňující Km).",
  idea: R`<b>Km</b> je koncentrace substrátu, při které enzym jede <b>polovinou maximální rychlosti</b>. <b>Nízké Km = vysoká afinita</b>. Na grafu Michaelise–Mentenové (hyperbola) leží pod Vmax/2, na Lineweaver–Burkově (přímka) protíná osu x v −1/Km.`,
  learn: [
    ["Příběh: pokladny v obchodě", R`<p>Pokladny jsou enzymy, zákazníci substrát. Při pár zákaznících roste rychlost odbavení s každým dalším. Když jsou obsazené všechny pokladny, rychlost už neroste – to je <b>Vmax</b>. <b>Km</b> je počet zákazníků, při kterém jede obchod <b>na půl plynu</b>. Obchod s nízkým Km je „nadšený“ – rozjede se naplno už při málo zákaznících (vysoká afinita).</p>
<p class="mono">v = Vmax · [S] / (Km + [S])</p>
<p>Jednotka Km: mol/l. Je to konstanta pro daný enzym a substrát, <b>nezávisí na množství enzymu</b>.</p>
${fig2(mm([[.9, 2, B]]), lb([[1.1, 2.2, B]]) + '<text x="160" y="' + (250 - 1.1 * 28 - 6) + '" text-anchor="end" font-size="13">1/Vmax</text><text x="' + (160 - 1.1 / 2.2 * 80) + '" y="270" text-anchor="middle" font-size="13">−1/Km</text>', "Vlevo Michaelis–Mentenová (hyperbola), vpravo Lineweaver–Burk (přímka)")}`],
    ["Význam a co Km ovlivňuje", R`<ul><li><b>Hexokináza</b> má <b>nízké Km</b> pro glukózu → pracuje naplno i při nízké glykémii (sval a mozek si vždy vezmou).</li>
<li><b>Glukokináza</b> v játrech má <b>vysoké Km</b> → rozjede se až po jídle, kdy je glukózy hodně (játra berou jen přebytky).</li>
<li>Podobně se liší izoenzymy LDH.</li></ul>
<p><b>Km ovlivňuje:</b> pH, teplota, iontová síla, druh substrátu, izoenzym, <b>kompetitivní inhibitor</b> (zdánlivě zvyšuje Km), alosterické efektory.</p>
<p><b>Využití:</b> charakteristika enzymů, srovnání afinity k substrátům, návrh léků (inhibitory), stanovení podmínek měření v laboratoři (nadbytek substrátu ≫ Km).</p>`]
  ],
  quiz: [
    ["Km je koncentrace substrátu, při které:", ["v = Vmax/2", "v = Vmax", "v = 0", "enzym je denaturovaný"], "Polovina aktivních míst obsazena."],
    ["Nízké Km znamená:", ["vysokou afinitu enzymu k substrátu", "nízkou afinitu", "vysokou Vmax", "nízkou Vmax"], "Stačí málo substrátu."],
    ["Kde protíná přímka Lineweaver–Burkova osu x?", ["v −1/Km", "v 1/Vmax", "v Km", "v −Vmax"], "Osa y v 1/Vmax."],
    ["Proč má glukokináza vysoké Km?", ["aby játra brala glukózu až při jejím nadbytku", "aby sval měl vždy glukózu", "aby se glukóza nedostala do jater", "kvůli inhibici glukóza-6-P"], "Hexokináza naopak nízké Km."],
    ["Co zdánlivě zvýší Km?", ["kompetitivní inhibitor", "nekompetitivní inhibitor", "víc enzymu", "víc substrátu"], "Vmax zůstává."]
  ],
  exam: R`<ol><li><b>Definice:</b> Km = [S], při které v = Vmax/2; mol/l; v = Vmax[S]/(Km + [S]).</li>
<li><b>Význam:</b> míra afinity (nízké Km = vysoká afinita); nezávisí na [E]; hexokináza (nízké) × glukokináza (vysoké).</li>
<li><b>Grafy:</b> Michaelis–Menten – hyperbola, Vmax, Vmax/2 → Km; Lineweaver–Burk – přímka, y = 1/Vmax, x = −1/Km. (Nakreslit!)</li>
<li><b>Faktory:</b> pH, teplota, iontová síla, substrát, izoenzym, kompetitivní inhibitor, efektory.</li></ol>`,
  cards: [
    ["Michaelisova konstanta", R`[S] při v = Vmax/2; nízké Km = vysoká afinita; LB graf: průsečík s osou x = −1/Km.`, 0],
    ["Hexokináza vs. glukokináza (Km)", R`Hexokináza nízké Km (vždy pracuje), glukokináza vysoké Km (jen po jídle, játra).`, 1]
  ]
});

BQ(1, {
  n: 52, kind: "Enzymy", t: "Regulace enzymové aktivity, inhibice enzymů",
  task: "Regulace enzymové aktivity. Inhibice enzymů (typy, grafické znázornění, příklady).",
  idea: R`Buňka mění buď <b>počet</b> enzymů (indukce, represe, degradace – hodiny), nebo jejich <b>aktivitu</b> (alosterie, fosforylace, proteolýza – sekundy). Inhibice: <b>kompetitivní</b> (Km ↑, Vmax stejná), <b>nekompetitivní</b> (Vmax ↓, Km stejné), <b>akompetitivní</b> (oba ↓), <b>ireverzibilní</b> (enzym zničen).`,
  learn: [
    ["Regulace", R`<p><b>Množství enzymu (pomalu):</b> indukce a represe syntézy (inzulin indukuje glukokinázu, kortizol enzymy glukoneogeneze), řízená degradace (ubikvitin–proteazom).</p>
<p><b>Aktivita (rychle):</b></p>
<ul><li><b>alosterická regulace:</b> efektor na regulačním místě, často <b>zpětná vazba</b> (ATP a citrát brzdí PFK-1, cholesterol HMG-CoA-reduktázu)</li>
<li><b>kovalentní modifikace:</b> fosforylace (kinázy) / defosforylace (fosfatázy) – glukagon a adrenalin přes cAMP a PKA vypínají glykogensyntázu a zapínají fosforylázu</li>
<li><b>limitovaná proteolýza:</b> nevratná aktivace proenzymu (pepsinogen → pepsin, trypsinogen → trypsin, srážecí faktory)</li>
<li>kompartmentace, dostupnost substrátu a kofaktoru</li></ul>`],
    ["Inhibice a grafy", R`<table><tr><th>Typ</th><th>Kam se váže</th><th>Km</th><th>Vmax</th><th>Příklad</th></tr>
<tr><td><b>kompetitivní</b></td><td>aktivní místo (podobný substrátu)</td><td>↑</td><td>=</td><td>malonát × sukcinát (SDH); statiny; ethanol při otravě ethylenglykolem</td></tr>
<tr><td><b>nekompetitivní</b></td><td>jinde, na E i ES</td><td>=</td><td>↓</td><td>těžké kovy (částečně)</td></tr>
<tr><td><b>akompetitivní</b></td><td>jen na ES</td><td>↓</td><td>↓</td><td>lithium (inositolmonofosfatáza)</td></tr>
<tr><td><b>ireverzibilní</b></td><td>kovalentně, enzym zničen</td><td colspan="2">–</td><td><b>organofosfáty</b> (AChE), aspirin (COX), kyanid (COX), těžké kovy (–SH), penicilin</td></tr></table>
${fig2(mm([[.9, 2, B, "bez inhibitoru"], [.9, 5, O, "kompetitivní"], [.5, 2, G, "nekompetitivní"]]), lb([[1.1, 1.1, B, "bez"], [1.1, 2.6, O, "komp."], [2, 2, G, "nekomp."], [2, 1.1, P, "akomp."]]), "Inhibice: kompetitivní se protíná s neinhibovanou na ose y, nekompetitivní na ose x, akompetitivní je rovnoběžná")}
<p>Kompetitivní inhibici <b>překoná nadbytek substrátu</b> (křivka se dotáhne na stejnou Vmax); nekompetitivní ne.</p>`]
  ],
  quiz: [
    ["Kompetitivní inhibitor:", ["zvyšuje Km, Vmax nemění", "snižuje Vmax, Km nemění", "snižuje Km i Vmax", "ničí enzym"], "Soupeří se substrátem o aktivní místo."],
    ["V Lineweaver–Burkově grafu se při nekompetitivní inhibici přímky protínají:", ["na ose x", "na ose y", "nikde (rovnoběžné)", "v počátku"], "Stejné −1/Km."],
    ["Organofosfáty inhibují acetylcholinesterázu:", ["ireverzibilně (kovalentně)", "kompetitivně", "akompetitivně", "alostericky"], "Fosforylují serin aktivního místa."],
    ["Pepsinogen → pepsin je příklad:", ["limitované proteolýzy", "alosterické regulace", "fosforylace", "indukce"], "Nevratná aktivace proenzymu."],
    ["Proč se při otravě ethylenglykolem podává ethanol?", ["kompetitivně obsadí alkoholdehydrogenázu", "ireverzibilně ji zničí", "zvýší vylučování", "aktivuje detoxikaci"], "Ethylenglykol se nemění na toxický oxalát."]
  ],
  exam: R`<ol><li><b>Množství:</b> indukce/represe, degradace (ubikvitin).</li>
<li><b>Aktivita:</b> alosterie (zpětná vazba), fosforylace/defosforylace (cAMP, PKA), limitovaná proteolýza, kompartmentace.</li>
<li><b>Reverzibilní inhibice:</b> kompetitivní (Km ↑, Vmax =; malonát, statiny, ethanol); nekompetitivní (Vmax ↓, Km =); akompetitivní (oba ↓).</li>
<li><b>Ireverzibilní:</b> organofosfáty, aspirin, kyanid, těžké kovy.</li>
<li><b>Grafy:</b> MM – kompetitivní dosáhne Vmax později, nekompetitivní níž; LB – komp. průsečík na y, nekomp. na x, akomp. rovnoběžné. (Nakreslit!)</li></ol>`,
  cards: [
    ["Typy inhibice – Km a Vmax", R`Kompetitivní: Km ↑, Vmax =. Nekompetitivní: Km =, Vmax ↓. Akompetitivní: obě ↓.`, 1],
    ["Lineweaver–Burk a inhibice", R`Kompetitivní – průsečík na ose y; nekompetitivní – na ose x; akompetitivní – rovnoběžky.`, 1],
    ["Ireverzibilní inhibitory", R`Organofosfáty (AChE), aspirin (COX), kyanid (cyt-c-oxidáza), těžké kovy (–SH).`, 1]
  ]
});

})();
