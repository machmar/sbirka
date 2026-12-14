/* I. část – obecná biochemie: stopové prvky, vitamíny, minerály, nukleotidy, radikály (otázky 53–66). */
(function () {
const R = String.raw;
const SUPL = R`<p>U každého prvku a vitamínu měj připravené čtyři šuplíky: <b>odkud a jak</b> (metabolismus), <b>co dělá</b> (enzymy, funkce), <b>co když chybí</b> a <b>co když je ho moc</b>.</p>`;

BQ(1, {
  n: 53, kind: "Stopové prvky", t: "Funkce selenu",
  task: "Funkce selenu v organismu (metabolismus, enzymy, deficit, nadbytek).",
  idea: R`Selen je <b>bodyguard membrán</b>: jako <b>selenocystein</b> sedí v <b>glutathionperoxidáze</b>, která likviduje peroxidy, a v dejodázách (T4 → T3). Spolupracuje s vitamínem E. Nedostatek: <b>nutriční svalová dystrofie</b> (bílá svalová nemoc).`,
  learn: [
    ["Příběh a metabolismus", R`${SUPL}
<p>Selen pracuje v týmu s <b>vitamínem E</b>: E chytá radikály přímo v membráně, selen (přes glutathionperoxidázu) uklidí peroxidy dřív, než membrány rozbijí. Když chybí oba, membrány svalových buněk se rozpadají.</p>
<ul><li><b>Forma v těle:</b> <b>selenocystein</b> („21. aminokyselina“) v selenoproteinech. Z potravy selenomethionin (rostliny; ukládá se místo methioninu) nebo selenan a seleničitan (minerální doplňky).</li>
<li><b>Vstřebání</b> v tenkém střevě (monogastři 60–90 %, přežvýkavci méně – bachor ho redukuje na nevstřebatelnou formu); krví na bílkovinách (<b>selenoprotein P</b>); zásoby v játrech, ledvinách, svalech; přechází placentou a do mleziva; vylučuje se močí a dechem.</li></ul>`],
    ["Enzymy, deficit, nadbytek", R`<ul><li><b>glutathionperoxidáza:</b> 2 GSH + H₂O₂ → GSSG + 2 H₂O (i lipoperoxidy); aktivita v erytrocytech = test zásobení selenem</li>
<li><b>jodthyronin-dejodázy:</b> T4 → aktivní T3</li>
<li><b>thioredoxinreduktáza:</b> redoxní rovnováha, syntéza deoxyribonukleotidů</li>
<li>selenoprotein P (transport, antioxidant), selenoprotein W (sval)</li>
<li>další: imunita, spermiogeneze, reprodukce</li></ul>
<p><b>Deficit</b> (české půdy jsou na selen chudé): <b>nutriční svalová dystrofie</b> (bílá svalová nemoc; telata, jehňata, hříbata; kosterní svaly i myokard), <b>hepatosis dietetica</b> a „<b>morušové srdce</b>“ u prasat, exsudativní diatéza drůbeže, zadržení lůžka, mastitidy, slabá mláďata.</p>
<p><b>Nadbytek:</b> akutní otrava (dušnost, česnekový zápach dechu); chronická (vypadávání žíní a srsti, deformace kopyt a paznehtů); rostliny hromadící selen (kozinec).</p>`]
  ],
  quiz: [
    ["V jaké formě je selen v enzymech?", ["selenocystein", "selenomethionin", "seleničitan", "volný Se²⁻"], "21. aminokyselina, kódovaná UGA."],
    ["Který enzym obsahuje selen?", ["glutathionperoxidáza", "kataláza", "superoxiddismutáza", "xantinoxidáza"], "Kataláza má hem, SOD Cu/Zn nebo Mn, XO molybden."],
    ["Typické onemocnění z nedostatku selenu u telat:", ["nutriční svalová dystrofie", "rachitida", "parakeratóza", "polioencefalomalacie"], "Bílá svalová nemoc, s deficitem vitamínu E."],
    ["S kterým vitamínem selen spolupracuje?", ["E", "A", "D", "K"], "Antioxidační ochrana membrán."],
    ["Česnekový zápach dechu je příznak:", ["otravy selenem", "nedostatku selenu", "ketózy", "otravy mědí"], "Dimethylselenid se vydechuje."]
  ],
  exam: R`<ol><li><b>Forma a metabolismus:</b> selenocystein v selenoproteinech; selenomethionin/seleničitan z potravy; vstřebání ve střevě (přežvýkavci méně), selenoprotein P, zásoba játra, ledviny, sval; moč, dech.</li>
<li><b>Enzymy:</b> glutathionperoxidáza (H₂O₂, lipoperoxidy), dejodázy (T4 → T3), thioredoxinreduktáza.</li>
<li><b>Funkce:</b> antioxidant (s vit. E), štítná žláza, imunita, reprodukce.</li>
<li><b>Deficit:</b> nutriční svalová dystrofie, hepatosis dietetica, morušové srdce, exsudativní diatéza, zadržení lůžka.</li>
<li><b>Nadbytek:</b> akutně dušnost, česnekový dech; chronicky ztráta srsti, deformace kopyt.</li></ol>`,
  cards: [
    ["Selenoenzymy", R`Glutathionperoxidáza, jodthyronin-dejodázy, thioredoxinreduktáza; selenoprotein P a W.`, 1],
    ["Deficit selenu", R`Nutriční svalová dystrofie, hepatosis dietetica, morušové srdce (prasata), exsudativní diatéza (drůbež).`, 1]
  ]
});

BQ(1, {
  n: 54, kind: "Stopové prvky", t: "Funkce železa",
  task: "Funkce železa v organismu (metabolismus – absorpce, transport, uložení; funkce; deficit, nadbytek).",
  idea: R`Železo je cenný, ale nebezpečný kov (volné Fe²⁺ dělá Fentonovou reakcí •OH). Proto nikdy nechodí samo: ve střevě ho hlídá <b>hepcidin</b>, v krvi veze <b>transferin</b>, ve skladu zamyká <b>feritin</b>. Tělo ho neumí aktivně vyloučit, reguluje ho jen na <b>vstupu</b>.`,
  learn: [
    ["Funkce a absorpce", R`<p><b>Funkce:</b> hemoglobin (přenos O₂), myoglobin (zásoba O₂ ve svalu), cytochromy a Fe-S proteiny (dýchací řetězec), cytochrom P450, kataláza, peroxidázy, myeloperoxidáza (zabíjení bakterií), ribonukleotidreduktáza (DNA).</p>
${KR.chain([["Fe³⁺ v potravě", "duodenální cytochrom b (+ vitamín C) → Fe²⁺"], ["Fe²⁺", "přenašeč DMT1 do enterocytu", 0], ["enterocyt", "feritin (odejde s olupujícím se epitelem) / feroportin ven"], ["feroportin → hefestin (Cu) oxiduje na Fe³⁺", "HEPCIDIN feroportin zavře", 3], ["Fe³⁺-TRANSFERIN v krvi", "→ kostní dřeň, játra, sval", 1]], "Vstřebání železa v duodenu")}
<ul><li><b>Hemové železo</b> (živočišná potrava) vstoupí jako hem, v enterocytu ho uvolní hemoxygenáza; využije se lépe.</li>
<li><b>Hepcidin</b> (z jater) je vrátný: při dostatku Fe nebo při zánětu zavře feroportin → železo zůstane v enterocytu a odejde s ním (anémie chronického zánětu).</li></ul>`],
    ["Transport, uložení, poruchy", R`<ul><li><b>Transport:</b> <b>transferin</b> (2 × Fe³⁺) → buňky přes <b>transferinový receptor</b> (endocytóza).</li>
<li><b>Uložení:</b> <b>feritin</b> (rozpustný „trezor“; sérový feritin = míra zásob) a <b>hemosiderin</b> (nerozpustný, v makrofázích) – játra, slezina, kostní dřeň.</li>
<li><b>Recyklace:</b> makrofágy rozloží staré erytrocyty a železo vrátí do oběhu – to je většina denní potřeby.</li>
<li><b>Vylučování:</b> aktivně neumíme – jen ztráty olupujícím se epitelem, krví, mlékem.</li></ul>
<p><b>Deficit:</b> <b>mikrocytární hypochromní anémie</b>. <b>Selata</b> – rychlý růst, mléko chudé na Fe, bez kontaktu s půdou → injekce Fe v prvních dnech. Chronická ztráta krve (parazité, vředy).</p>
<p><b>Nadbytek:</b> hemochromatóza, toxicita (selata – injekce Fe při nedostatku vitamínu E, otázka 122); volné Fe → Fentonova reakce, oxidační stres.</p>`]
  ],
  quiz: [
    ["Který přenašeč vnáší Fe²⁺ do enterocytu?", ["DMT1", "feroportin", "transferin", "GLUT2"], "Feroportin ho z enterocytu vypouští."],
    ["Co dělá hepcidin?", ["zavře feroportin a sníží vstřebávání železa", "veze železo krví", "ukládá železo do feritinu", "redukuje Fe³⁺ na Fe²⁺"], "Při zánětu ↑ → anémie chronického zánětu."],
    ["Transportní bílkovina železa v krvi je:", ["transferin", "feritin", "ceruloplasmin", "haptoglobin"], "Feritin je zásobní."],
    ["Proč dostávají selata injekce železa?", ["mléko je chudé na Fe a rychle rostou", "nemají transferin", "nevstřebávají Fe ve střevě", "mají nadbytek hepcidinu"], "Prevence anémie."],
    ["Jak tělo reguluje množství železa?", ["jen na úrovni vstřebávání", "vylučováním ledvinami", "vylučováním žlučí", "dýcháním"], "Aktivní vylučování neexistuje."]
  ],
  exam: R`<ol><li><b>Funkce:</b> Hb, Mb, cytochromy, Fe-S, P450, kataláza, peroxidázy, MPO, ribonukleotidreduktáza.</li>
<li><b>Absorpce (duodenum):</b> hemové (hemoxygenáza) a nehemové Fe³⁺ → Fe²⁺ (duodenální cytochrom b, vit. C) → DMT1 → feritin nebo feroportin + hefestin (Cu) → Fe³⁺; hepcidin zavírá feroportin.</li>
<li><b>Transport:</b> transferin → transferinový receptor.</li>
<li><b>Uložení:</b> feritin, hemosiderin (játra, slezina, dřeň); recyklace z erytrocytů.</li>
<li><b>Deficit:</b> mikrocytární hypochromní anémie (selata, krvácení). <b>Nadbytek:</b> hemochromatóza, Fentonova reakce.</li></ol>`,
  cards: [
    ["Transferin × feritin × hepcidin", R`Transferin – transport v krvi; feritin – zásoba; hepcidin – zavírá feroportin (méně vstřebání).`, 1],
    ["Anémie selat", R`Mléko chudé na Fe, rychlý růst, bez půdy → mikrocytární anémie → injekce Fe.`, 1]
  ]
});

BQ(1, {
  n: 55, kind: "Stopové prvky", t: "Funkce Cu, Zn a Mn",
  task: "Funkce Cu, Zn a Mn v organismu (metabolismus, enzymy, deficit, nadbytek).",
  idea: R`Tři kovoví pomocníci antioxidačního týmu: <b>Cu a Zn</b> v cytosolové SOD, <b>Mn</b> v mitochondriální. <b>Měď</b> pomáhá železu (ceruloplasmin) a barví srst, <b>zinek</b> pečuje o kůži a dělení buněk (parakeratóza), <b>mangan</b> staví chrupavku (perosis).`,
  learn: [
    ["Měď (Cu)", R`${SUPL}
<ul><li><b>Enzymy:</b> cytochrom-c-oxidáza, <b>Cu/Zn-SOD</b>, <b>ceruloplasmin</b> (oxiduje Fe²⁺ → Fe³⁺ pro transferin), hefestin, <b>lysyloxidáza</b> (příčné vazby kolagenu a elastinu), <b>tyrosináza</b> (melanin), dopamin-β-hydroxyláza.</li>
<li><b>Metabolismus:</b> vstřebání v tenkém střevě; brzdí ho <b>molybden se sírou</b> (v bachoru vznikají thiomolybdáty), zinek a železo; v krvi ceruloplasmin; zásoba v játrech (metalothionein); vylučování žlučí.</li>
<li><b>Deficit:</b> anémie, <b>depigmentace srsti</b> („brýle“ kolem očí u skotu), špatná vlna, zlomeniny, ruptury aorty, <b>enzootická ataxie jehňat</b> (demyelinizace), průjmy, neplodnost.</li>
<li><b>Nadbytek:</b> <b>ovce jsou velmi citlivé</b> – měď se hromadí v játrech a pak se uvolní v <b>hemolytické krizi</b> (hemolýza, žloutenka, hemoglobinurie). Bedlington teriéři – dědičné ukládání mědi v játrech.</li></ul>`],
    ["Zinek (Zn) a mangan (Mn)", R`<div class="cards">
<div class="card"><h4>Zinek</h4><ul><li><b>Enzymy (stovky):</b> karboanhydráza, ALP, alkoholdehydrogenáza, karboxypeptidázy, Cu/Zn-SOD, DNA a RNA polymerázy; zinkové prsty; uložení inzulinu.</li>
<li><b>Funkce:</b> syntéza bílkovin a NK, dělení buněk, imunita, hojení, <b>keratinizace</b>, spermatogeneze, vitamín A.</li>
<li><b>Metabolismus:</b> vstřebání řídí metalothionein; brzdí ho <b>fytáty a nadbytek Ca</b>; vylučování pankreatickou šťávou.</li>
<li><b>Deficit:</b> <b>parakeratóza prasat</b>, vypadávání srsti, špatné hojení, poruchy růstu a plodnosti; zinek-responzivní dermatóza psů (husky, malamut).</li>
<li><b>Nadbytek:</b> málo toxický, ale vyvolá nedostatek Cu; spolknuté zinkové předměty → hemolýza u psů.</li></ul></div>
<div class="card"><h4>Mangan</h4><ul><li><b>Enzymy:</b> <b>Mn-SOD</b> (mitochondrie), <b>argináza</b>, <b>pyruvátkarboxyláza</b>, <b>glykosyltransferázy</b> (chondroitinsulfát chrupavky).</li>
<li><b>Metabolismus:</b> vstřebává se málo, soupeří se Fe; krví na transferinu; vylučování žlučí.</li>
<li><b>Deficit:</b> poruchy chrupavky a kostí – <b>perosis drůbeže</b> (sklouznutí Achillovy šlachy), zkřivené končetiny, ataxie novorozenců, neplodnost, špatná skořápka.</li></ul></div></div>`]
  ],
  quiz: [
    ["Která zvířata jsou nejcitlivější na otravu mědí?", ["ovce", "prasata", "koně", "psi obecně"], "Hemolytická krize po uvolnění Cu z jater."],
    ["Co brzdí vstřebávání mědi u přežvýkavců?", ["molybden se sírou (thiomolybdáty)", "vitamín C", "vápník", "selen"], "Sekundární deficit Cu."],
    ["Parakeratóza prasat je z nedostatku:", ["zinku", "mědi", "manganu", "selenu"], "Zhoršuje ji krmivo s fytáty a nadbytkem Ca."],
    ["Perosis drůbeže je z nedostatku:", ["manganu", "zinku", "selenu", "železa"], "Chybí glykosyltransferázy pro chrupavku."],
    ["Který Cu-enzym tvoří příčné vazby kolagenu a elastinu?", ["lysyloxidáza", "tyrosináza", "ceruloplasmin", "SOD"], "Deficit Cu → ruptury aorty, slabé kosti."]
  ],
  exam: R`<ol><li><b>Cu:</b> COX, Cu/Zn-SOD, ceruloplasmin, lysyloxidáza, tyrosináza; Mo + S brzdí; játra, žluč; deficit anémie, depigmentace, enzootická ataxie; nadbytek – ovce hemolytická krize, bedlington teriéři.</li>
<li><b>Zn:</b> karboanhydráza, ALP, SOD, polymerázy, zinkové prsty; fytáty, Ca brzdí; deficit parakeratóza prasat, dermatóza husky; nadbytek → deficit Cu, hemolýza.</li>
<li><b>Mn:</b> Mn-SOD, argináza, pyruvátkarboxyláza, glykosyltransferázy; deficit perosis, kostní vady, ataxie.</li></ol>`,
  cards: [
    ["Měď – deficit a nadbytek", R`Deficit: anémie, depigmentace, enzootická ataxie jehňat. Nadbytek: ovce – hemolytická krize.`, 0],
    ["Zn a Mn – deficit", R`Zn: parakeratóza prasat, dermatóza husky. Mn: perosis drůbeže, vady chrupavky.`, 1]
  ]
});

BQ(1, {
  n: 56, kind: "Vitamíny", t: "Vitamín C",
  task: "Význam vitamínu C v metabolismu (syntéza, funkce, deficit).",
  idea: R`Vitamín C je obětavý <b>dárce elektronů</b>: udržuje Fe²⁺ v hydroxylázách (kolagen), obnovuje vitamín E, pomáhá vstřebávat železo. Většina zvířat si ho vyrobí z glukózy (uronová dráha); <b>primáti a morčata</b> ne (chybí gulonolaktonoxidáza) → kurděje.`,
  learn: [
    ["Syntéza", R`${KR.chain([["glukóza → UDP-glukuronát", "uronová dráha"], ["glukuronát → L-gulonát", ""], ["L-gulonolakton", "L-gulonolaktonoxidáza (chybí primátům, morčeti)", 3], ["kyselina askorbová", "⇄ dehydroaskorbát", 1]], "Syntéza vitamínu C (savci v játrech, ptáci a plazi v ledvinách)")}`],
    ["Funkce, deficit, nadbytek", R`<ul><li><b>hydroxylace prolinu a lysinu v kolagenu</b> (prolyl- a lysylhydroxyláza; udržuje Fe²⁺) → pevný kolagen</li>
<li><b>antioxidant</b> ve vodném prostředí, <b>regeneruje vitamín E</b></li>
<li><b>vstřebávání železa</b> (Fe³⁺ → Fe²⁺)</li><li>syntéza <b>noradrenalinu</b> (dopamin-β-hydroxyláza)</li>
<li>syntéza <b>karnitinu</b></li><li>hydroxylace steroidů v nadledvinách, žlučových kyselin (7α-hydroxyláza), imunita</li></ul>
<p><b>Deficit = kurděje (skorbut):</b> krvácení z dásní a do kůže, viklavé zuby, špatné hojení ran, bolestivé klouby, anémie. Ve veterině hlavně <b>morčata</b> (kulhání, krvácení do kloubů, nechutenství).</p>
<p><b>Nadbytek:</b> vylučuje se močí; ve velkých dávkách riziko oxalátových kamenů.</p>`]
  ],
  quiz: [
    ["Které zvíře si neumí vyrobit vitamín C?", ["morče", "pes", "kočka", "skot"], "Chybí L-gulonolaktonoxidáza."],
    ["Proč deficit vitamínu C vede ke krvácení?", ["chybí hydroxylace prolinu a lysinu v kolagenu", "chybí srážecí faktory", "chybí trombocyty", "nevstřebává se vitamín K"], "Slabé cévy."],
    ["Vitamín C regeneruje:", ["vitamín E", "vitamín A", "vitamín D", "vitamín K"], "Spolupráce antioxidantů."],
    ["Který enzym syntézy katecholaminů potřebuje vitamín C?", ["dopamin-β-hydroxyláza", "tyrosinhydroxyláza", "DOPA-dekarboxyláza", "PNMT"], "Dopamin → noradrenalin."]
  ],
  exam: R`<ol><li><b>Syntéza:</b> glukóza → UDP-glukuronát → glukuronát → L-gulonát → L-gulonolakton → (L-gulonolaktonoxidáza) askorbát; savci játra, ptáci ledviny; ne primáti, morče.</li>
<li><b>Funkce:</b> hydroxylace Pro/Lys v kolagenu; antioxidant, regenerace vit. E; vstřebání Fe; noradrenalin; karnitin; steroidy, žlučové kys.; imunita.</li>
<li><b>Deficit:</b> kurděje (krvácení, dásně, hojení); morčata.</li>
<li><b>Nadbytek:</b> oxalátové kameny.</li></ol>`,
  cards: [
    ["Funkce vitamínu C", R`Kolagen (hydroxylace Pro, Lys), antioxidant (regenerace E), vstřebání Fe, noradrenalin, karnitin.`, 1]
  ]
});

BQ(1, {
  n: 57, kind: "Vitamíny", t: "Vitamín D",
  task: "Význam vitamínu D v metabolismu (syntéza, funkce, deficit, nadbytek).",
  idea: R`Vitamín D je vlastně <b>hormon</b> ze tří továren: <b>kůže</b> (UV-B: 7-dehydrocholesterol → cholekalciferol), <b>játra</b> (25-OH, kalcidiol – zásoba, měří se) a <b>ledviny</b> (1α-hydroxyláza → <b>kalcitriol</b>, aktivní). Zvyšuje Ca a P v krvi. Psi a kočky si v kůži D skoro nevyrobí.`,
  learn: [
    ["Syntéza a aktivace", R`${KR.chain([["7-dehydrocholesterol (kůže)", "UV-B světlo"], ["cholekalciferol (D₃)", "krev (vazebný protein) → játra"], ["25-OH-cholekalciferol (kalcidiol)", "ledviny: 1α-hydroxyláza (PTH ↑, nízký P a Ca)", 0], ["1,25-(OH)₂-cholekalciferol = KALCITRIOL", "", 1]], "Aktivace vitamínu D")}
<p>Formy: <b>D₃ cholekalciferol</b> (živočišný, kůže), <b>D₂ ergokalciferol</b> (rostliny, houby).</p>
<p>1α-hydroxylázu <b>zvyšuje PTH</b>, nízký fosfát a nízký Ca; tlumí ji vysoký Ca, FGF23 a kalcitriol sám (24-hydroxylace → neaktivní forma).</p>`],
    ["Funkce, deficit, nadbytek", R`<p>Kalcitriol působí přes <b>jaderný receptor</b> (jako steroid):</p>
<ul><li><b>střevo:</b> ↑ vstřebávání <b>Ca²⁺</b> (kalbindin) a <b>fosfátu</b></li><li><b>ledviny:</b> ↑ zpětná resorpce Ca a P</li>
<li><b>kost:</b> s PTH uvolňuje Ca (osteoklasty), zároveň je potřeba pro mineralizaci</li>
<li><b>příštítná tělíska:</b> tlumí PTH</li><li>imunita, diferenciace buněk, sekrece inzulinu</li></ul>
<p>Výsledek: <b>↑ Ca a P v krvi</b> pro mineralizaci kostí.</p>
<p><b>Deficit:</b> <b>rachitida</b> u mláďat, <b>osteomalacie</b> u dospělých, hypokalcémie, sekundární hyperparatyreóza; plazi bez UV-B → metabolické onemocnění kostí (otázka 127).</p>
<p><b>Nadbytek:</b> hyperkalcémie a hyperfosfatémie → <b>kalcifikace měkkých tkání</b> (cévy, ledviny, srdce) → selhání ledvin. Příčiny: předávkování, rodenticidy s cholekalciferolem (psi), kalcinogenní rostliny u přežvýkavců; papoušci (ara) citliví.</p>
<p><b>Pozor:</b> <b>psi a kočky si v kůži vitamín D skoro nevyrobí</b> → musí ho mít v krmivu.</p>`]
  ],
  quiz: [
    ["Aktivní forma vitamínu D je:", ["1,25-dihydroxycholekalciferol (kalcitriol)", "25-hydroxycholekalciferol", "cholekalciferol", "7-dehydrocholesterol"], "Vzniká v ledvinách."],
    ["Kde probíhá 1α-hydroxylace?", ["v ledvinách", "v játrech", "v kůži", "ve střevě"], "Proximální tubulus."],
    ["Co zvyšuje aktivitu 1α-hydroxylázy?", ["PTH a nízký fosfát", "vysoký Ca", "FGF23", "kalcitonin"], "Hypokalcémie → PTH → kalcitriol."],
    ["Které zvíře si vitamín D v kůži prakticky nevyrobí?", ["pes a kočka", "kůň", "skot", "člověk"], "Nutno v krmivu."],
    ["Nadbytek vitamínu D způsobí:", ["kalcifikaci měkkých tkání", "rachitidu", "osteomalacii", "hypokalcémii"], "Rodenticidy s cholekalciferolem."]
  ],
  exam: R`<ol><li><b>Formy:</b> D₃ (kůže, živočišný), D₂ (rostliny).</li>
<li><b>Syntéza:</b> kůže 7-dehydrocholesterol + UV-B → D₃ → játra 25-hydroxyláza → kalcidiol → ledviny 1α-hydroxyláza → kalcitriol (PTH +, nízký P/Ca +; Ca, FGF23 −).</li>
<li><b>Funkce:</b> střevo ↑ Ca, P; ledviny ↑ resorpce; kost mobilizace i mineralizace; tlumí PTH; jaderný receptor.</li>
<li><b>Deficit:</b> rachitida, osteomalacie, sekundární hyperparatyreóza, MBD plazů.</li>
<li><b>Nadbytek:</b> hyperkalcémie, kalcifikace (rodenticidy). Psi a kočky – D v krmivu.</li></ol>`,
  cards: [
    ["Aktivace vitamínu D", R`Kůže (UV) → D₃ → játra (25-OH) → ledviny (1α-OH, PTH) → kalcitriol.`, 0],
    ["Účinky kalcitriolu", R`↑ vstřebání Ca a P (střevo), ↑ resorpce (ledviny), mobilizace z kosti, tlumí PTH.`, 1]
  ]
});

BQ(1, {
  n: 58, kind: "Vitamíny", t: "Vitamíny A, E, K",
  task: "Význam vitamínu A, E, K v metabolismu (syntéza, funkce, deficit, nadbytek).",
  idea: R`Tři vitamíny rozpustné v tucích (vstřebávají se s tukem a žlučí, ukládají se). <b>A</b> je fotograf (rodopsin) a strážce epitelů, <b>E</b> bodyguard membrán (zastaví lipoperoxidaci), <b>K</b> mechanik srážecích faktorů (γ-karboxylace faktorů II, VII, IX, X).`,
  learn: [
    ["Vitamín A", R`<ul><li><b>Zdroj:</b> <b>retinol</b> (živočišný: játra, mléko, vejce) a provitamín <b>β-karoten</b> (rostliny; v enterocytu se štěpí na 2 retinaly). <b>Kočka β-karoten štěpit neumí</b>.</li>
<li><b>Metabolismus:</b> v chylomikronech jako retinylester → zásoba v játrech (hvězdicové buňky) → do tkání na <b>RBP</b>.</li>
<li><b>Funkce:</b> <b>retinal</b> = vidění (11-cis-retinal + opsin = <b>rodopsin</b>; světlo ho přetočí na all-trans → signál); <b>kyselina retinová</b> = genová exprese (diferenciace <b>epitelů</b>, růst kostí, reprodukce, imunita).</li>
<li><b>Deficit:</b> <b>šeroslepost</b>, vysychání rohovky, rohovění sliznic (infekce), neplodnost, vrozené vady; želvy – otoky víček.</li>
<li><b>Nadbytek</b> (toxický, ukládá se): kočky krmené játry → kostní výrůstky na krční páteři; teratogenní.</li></ul>`],
    ["Vitamín E a K", R`<div class="cards">
<div class="card"><h4>Vitamín E (tokoferoly)</h4><ul><li>Rostlinné oleje, klíčky, zelená píce (v uskladněném senu ubývá).</li>
<li>Chylomikrony → játra → VLDL, LDL → membrány.</li>
<li><b>Hlavní antioxidant membrán a lipoproteinů:</b> dá vodík lipoperoxylovému radikálu a zastaví řetězovou lipoperoxidaci; obnovuje ho <b>vitamín C</b>; spolupráce se <b>selenem</b>.</li>
<li><b>Deficit:</b> <b>nutriční svalová dystrofie</b> (se Se), <b>steatitida koček</b> (ryby bohaté na PUFA), encefalomalacie a exsudativní diatéza kuřat, hemolýza, neurologické poruchy koní.</li></ul></div>
<div class="card"><h4>Vitamín K</h4><ul><li><b>K₁</b> fylochinon (rostliny), <b>K₂</b> menachinony (bakterie střeva, bachoru), K₃ menadion (synteticky).</li>
<li>Kofaktor <b>γ-glutamylkarboxylázy</b>: Glu → γ-karboxyglutamát (váže Ca²⁺) → aktivace <b>faktorů II, VII, IX, X</b>, proteinů C, S a <b>osteokalcinu</b>. Vitamín se pak obnoví <b>epoxidreduktázou (VKOR)</b>.</li>
<li><b>Deficit a antagonisté → krvácivost</b> (prodloužený PT): <b>antikoagulační rodenticidy</b> (warfarin, brodifakum blokují VKOR) u psů a koček, <b>dikumarol</b> z plesnivé komonice u skotu, malabsorpce tuků.</li>
<li><b>Léčba otravy:</b> vitamín K₁.</li></ul></div></div>`]
  ],
  quiz: [
    ["Proč potřebuje kočka hotový retinol?", ["neumí štěpit β-karoten", "nemá RBP", "nevstřebává tuky", "nemá rodopsin"], "Chybí aktivita karoten-dioxygenázy."],
    ["Šeroslepost je z nedostatku:", ["vitamínu A", "vitamínu E", "vitamínu K", "vitamínu D"], "Rodopsin."],
    ["Které srážecí faktory závisí na vitamínu K?", ["II, VII, IX, X", "I, V, VIII, XIII", "XI, XII", "jen fibrinogen"], "γ-karboxylace."],
    ["Jak působí warfarin a brodifakum?", ["blokují VKOR (obnovu vitamínu K)", "ničí trombocyty", "aktivují plazmin", "váží vápník"], "Léčba vitamínem K₁."],
    ["Steatitida koček je z nedostatku:", ["vitamínu E", "vitamínu A", "vitamínu K", "vitamínu B1"], "Ryby bohaté na nenasycené tuky."]
  ],
  exam: R`<ol><li><b>A:</b> retinol / β-karoten (ne kočka); chylomikrony, játra, RBP; vidění (rodopsin), epitely, růst, reprodukce; deficit šeroslepost, keratinizace; nadbytek – kostní výrůstky koček.</li>
<li><b>E:</b> tokoferoly; antioxidant membrán, ukončuje lipoperoxidaci, regeneruje ho vit. C, spolupráce se Se; deficit NSD, steatitida koček, encefalomalacie kuřat.</li>
<li><b>K:</b> K₁, K₂ (bakterie); γ-karboxylace faktorů II, VII, IX, X, osteokalcinu; VKOR; deficit krvácení – rodenticidy, dikumarol; léčba K₁.</li></ol>`,
  cards: [
    ["Vitamín A – funkce", R`Retinal: vidění (rodopsin). Kys. retinová: epitely, růst, reprodukce. Kočka neštěpí β-karoten.`, 0],
    ["Vitamín K a krvácení", R`γ-karboxylace faktorů II, VII, IX, X; rodenticidy (warfarin) blokují VKOR; dikumarol z komonice.`, 1]
  ]
});

BQ(1, {
  n: 59, kind: "Vitamíny", t: "Vitamíny skupiny B",
  task: "Význam vitamínů skupiny B v metabolismu (funkce, deficit).",
  idea: R`Béčka jsou rodina, ze které buňka vyrábí <b>koenzymy</b> – přenosné tašky metabolismu. Jsou rozpustná ve vodě, skoro se neukládají (kromě B12). Přežvýkavcům je vyrábí <b>bachor</b>, koním a králíkům tlusté střevo; šelmy je potřebují v krmivu.`,
  learn: [
    ["Tabulka B-vitamínů", R`<table><tr><th>Vitamín</th><th>Koenzym</th><th>Funkce</th><th>Deficit (příklady)</th></tr>
<tr><td><b>B1 thiamin</b></td><td>TDP</td><td>PDH, 2-OG-DH, transketoláza</td><td>polioencefalomalacie přežvýkavců; kočky na syrových rybách, koně po kapradině (thiamináza)</td></tr>
<tr><td><b>B2 riboflavin</b></td><td>FAD, FMN</td><td>dehydrogenázy, dýchací řetězec, β-oxidace</td><td>dermatitida; kuřata se stočenými prsty</td></tr>
<tr><td><b>B3 niacin</b></td><td>NAD⁺, NADP⁺</td><td>dehydrogenázy, syntézy</td><td>pelagra, „černý jazyk“ psů; kočka neumí z Trp</td></tr>
<tr><td><b>B5 pantothenová</b></td><td>CoA, ACP</td><td>acyly</td><td>prasata „husí krok“, dermatitida kuřat</td></tr>
<tr><td><b>B6 pyridoxin</b></td><td>PLP</td><td>transaminace, dekarboxylace, fosforyláza, hem</td><td>křeče, anémie, dermatitida</td></tr>
<tr><td><b>B7 biotin</b></td><td>karboxybiotin</td><td>karboxylace (pyruvát, acetyl-CoA, propionyl-CoA)</td><td>dermatitida, praskliny paznehtů prasat, špatná kopytní rohovina koní</td></tr>
<tr><td><b>B9 listová</b></td><td>THF</td><td>C1 zbytky, puriny, thymin</td><td>megaloblastická anémie, vady neurální trubice</td></tr>
<tr><td><b>B12 kobalamin</b> (Co)</td><td>methyl-, adenosylkobalamin</td><td>methioninsyntáza, methylmalonyl-CoA-mutáza</td><td>megaloblastická anémie; přežvýkavci bez Co chřadnou</td></tr></table>`],
    ["Praxe", R`<ul><li><b>B12</b> se vstřebává v <b>ileu</b> navázaný na <b>vnitřní faktor</b>. U psa a kočky ho tvoří hlavně <b>pankreas</b> → při exokrinní insuficienci pankreatu mají nedostatek B12.</li>
<li><b>Thiamináza</b> v syrových rybách a kapradí ničí B1.</li>
<li>Přežvýkavci si B-vitamíny vyrobí v bachoru, pokud mají dost <b>kobaltu</b> (pro B12).</li>
<li>Koenzymové role viz také otázka 48.</li></ul>`]
  ],
  quiz: [
    ["Koenzym z niacinu je:", ["NAD⁺", "FAD", "TDP", "PLP"], "B3."],
    ["Polioencefalomalacie přežvýkavců souvisí s nedostatkem:", ["thiaminu (B1)", "riboflavinu", "biotinu", "kobalaminu"], "Thiamináza, sirné krmivo."],
    ["Proč mají psi s exokrinní insuficiencí pankreatu nedostatek B12?", ["pankreas tvoří vnitřní faktor", "pankreas ukládá B12", "chybí jim kobalt", "B12 se vstřebává v pankreatu"], "Vstřebání v ileu závisí na vnitřním faktoru."],
    ["Biotin je kofaktor:", ["karboxyláz", "dehydrogenáz", "aminotransferáz", "dekarboxyláz"], "Přenos CO₂."],
    ["Který B-vitamín obsahuje kobalt?", ["B12", "B6", "B9", "B7"], "Kobalamin."]
  ],
  exam: R`<ol><li>Rozpustné ve vodě, neukládají se (kromě B12), prekurzory koenzymů; bachor/tlusté střevo je syntetizuje.</li>
<li>B1 TDP (PDH, transketoláza; polioencefalomalacie, thiamináza); B2 FAD/FMN; B3 NAD(P) (pelagra; kočka); B5 CoA; B6 PLP (transaminace, dekarboxylace); B7 biotin (karboxylace); B9 THF (megaloblastická anémie); B12 (mutáza, methioninsyntáza; Co; vnitřní faktor, EPI).</li></ol>`,
  cards: [
    ["B-vitamíny → koenzymy", R`B1 TDP · B2 FAD/FMN · B3 NAD(P) · B5 CoA · B6 PLP · B7 biotin · B9 THF · B12 kobalamin.`, 0],
    ["Vitamín B12 – vstřebání", R`Ileum + vnitřní faktor (pes, kočka: hlavně z pankreatu) → deficit při EPI.`, 1]
  ]
});

BQ(1, {
  n: 60, kind: "Minerály", t: "Sodík, draslík, chloridy, Na⁺/K⁺-ATPáza",
  task: "Metabolismus sodíku, draslíku, chloridů (funkce a regulace). Na⁺/K⁺-ATPáza.",
  idea: R`<b>Na⁺</b> je šéf venku (extracelulárně), <b>K⁺</b> uvnitř buněk, <b>Cl⁻</b> doprovází sodík. Rozdíl drží <b>Na⁺/K⁺-ATPáza</b>: <b>3 Na⁺ ven, 2 K⁺ dovnitř, 1 ATP</b>. Regulace: <b>RAAS a aldosteron</b> (Na⁺ zpět, K⁺ ven), ADH (voda), natriuretické peptidy.`,
  learn: [
    ["Funkce", R`<table><tr><th>Iont</th><th>Kde</th><th>Funkce</th></tr>
<tr><td><b>Na⁺</b></td><td>extracelulárně (~140–150 mmol/l)</td><td><b>osmolalita a objem</b> ECT, akční potenciál (depolarizace), sekundárně aktivní transport (SGLT1, AK)</td></tr>
<tr><td><b>K⁺</b></td><td>intracelulárně (~150; plazma 4–5)</td><td><b>klidový membránový potenciál</b> (nervy, svaly, <b>srdce</b>), objem buněk, enzymy, ABR (výměna s H⁺)</td></tr>
<tr><td><b>Cl⁻</b></td><td>extracelulárně</td><td>osmolalita s Na⁺, HCl v žaludku, chloridový posun v erytrocytech, ABR</td></tr></table>`],
    ["Regulace", R`${KR.chain([["↓ objem / tlak, ↓ Na⁺", "ledviny (juxtaglomerulární aparát)"], ["RENIN", "angiotenzinogen → angiotenzin I"], ["ACE (plíce)", "→ ANGIOTENZIN II (vazokonstrikce)", 0], ["ALDOSTERON (kůra nadledvin)", "distální tubulus, sběrný kanálek", 0], ["↑ resorpce Na⁺ a vody, ↑ vylučování K⁺ a H⁺", "", 1]], "RAAS")}
<ul><li><b>ADH (vazopresin):</b> při vysoké osmolalitě ↑ resorpce vody (akvaporiny) → řídí koncentraci Na⁺ přes vodu.</li>
<li><b>Natriuretické peptidy</b> (ANP, BNP): při roztažení síní ↑ vylučování Na⁺ a vody.</li>
<li>K⁺ do buněk přesouvají <b>inzulin</b> a <b>adrenalin</b>; vylučování řídí aldosteron. Acidóza vytlačí K⁺ z buněk (hyperkalémie).</li></ul>`],
    ["Na⁺/K⁺-ATPáza a praxe", R`<ul><li>Integrální protein (α, β), <b>3 Na⁺ ven, 2 K⁺ dovnitř, 1 ATP</b>; <b>elektrogenní</b>. Spotřebuje velkou část energie buňky (v mozku až polovinu).</li>
<li><b>Význam:</b> gradient pro membránový a akční potenciál, pohání <b>sekundárně aktivní transporty</b> (glukóza, AK ve střevě a ledvinách), udržuje objem buňky, tvorba tepla.</li>
<li><b>Inhibice:</b> <b>srdeční glykosidy</b> (digoxin, ouabain; otravy náprstníkem, konvalinkou, oleandrem).</li></ul>
<p><b>Praxe:</b> <b>hyperkalémie</b> ohrožuje srdce – Addisonova choroba psů, ucpaná močová trubice kocourů. Zvracení nebo dislokace slezu u skotu → <b>hypochloremická alkalóza</b>. Prasata bez vody → otrava solí.</p>`]
  ],
  quiz: [
    ["Kolik iontů přenese Na⁺/K⁺-ATPáza za 1 ATP?", ["3 Na⁺ ven, 2 K⁺ dovnitř", "2 Na⁺ ven, 3 K⁺ dovnitř", "1 Na⁺ ven, 1 K⁺ dovnitř", "3 Na⁺ dovnitř, 2 K⁺ ven"], "Elektrogenní pumpa."],
    ["Co způsobí aldosteron v ledvinách?", ["resorpci Na⁺ a vylučování K⁺", "vylučování Na⁺", "resorpci K⁺", "vylučování vody"], "Distální tubulus, sběrný kanálek."],
    ["Co blokuje Na⁺/K⁺-ATPázu?", ["srdeční glykosidy (digoxin)", "inzulin", "aldosteron", "furosemid"], "Náprstník, konvalinka."],
    ["Hyperkalémie u psa je typická pro:", ["Addisonovu chorobu", "Cushingův syndrom", "diabetes", "hypotyreózu"], "Chybí aldosteron."],
    ["Co přesune K⁺ do buněk?", ["inzulin a adrenalin", "aldosteron a ADH", "glukagon", "acidóza"], "Využití při léčbě hyperkalémie."]
  ],
  exam: R`<ol><li><b>Na⁺:</b> extracelulární, osmolalita, objem, AP, sekundární transport. <b>K⁺:</b> intracelulární, klidový potenciál, srdce, ABR. <b>Cl⁻:</b> extracelulární, HCl, chloridový posun.</li>
<li><b>Regulace:</b> RAAS (renin → AT II → aldosteron: ↑ Na⁺, ↓ K⁺), ADH (voda), ANP/BNP (natriuréza); K⁺ inzulin, adrenalin.</li>
<li><b>Na⁺/K⁺-ATPáza:</b> 3 Na⁺ ven/2 K⁺ dovnitř/1 ATP, elektrogenní; potenciál, sekundární transporty, objem buňky; digoxin.</li>
<li><b>Praxe:</b> Addison, obstrukce uretry (hyperkalémie), hypochloremická alkalóza skotu.</li></ol>`,
  cards: [
    ["Na⁺/K⁺-ATPáza", R`3 Na⁺ ven, 2 K⁺ dovnitř, 1 ATP; elektrogenní; inhibice digoxin, ouabain.`, 2],
    ["RAAS", R`↓ tlak → renin → angiotenzin I → (ACE) angiotenzin II → aldosteron → ↑ Na⁺ a voda, ↓ K⁺.`, 1]
  ]
});

BQ(1, {
  n: 61, kind: "Minerály", t: "Vápník a fosfor",
  task: "Metabolismus vápníku a fosforu (funkce, regulace).",
  idea: R`Vápník a fosfát jsou stavební dvojka kosti (hydroxyapatit) i signální a energetická dvojka buňky. Hlídají je tři šéfové: <b>PTH</b> (↑ Ca, ↓ P), <b>kalcitriol</b> (↑ Ca, ↑ P) a <b>kalcitonin</b> (↓ Ca); fosfát ještě <b>FGF23</b>.`,
  learn: [
    ["Funkce", R`<div class="cards">
<div class="card"><h4>Vápník</h4><p>99 % v kostech a zubech. V plazmě (~2,2–2,8 mmol/l) asi polovina <b>ionizovaná (aktivní)</b>, ~40 % na albuminu (při hypoalbuminémii je celkový Ca zdánlivě nízký). Acidóza ionizovaný Ca zvyšuje, alkalóza snižuje.</p>
<p><b>Funkce:</b> kosti, <b>svalový stah</b> (troponin C), <b>srážení krve</b> (faktor IV), uvolňování neurotransmiterů a hormonů, nervosvalová dráždivost (málo Ca → <b>tetanie</b>), druhý posel (kalmodulin), skořápka vajec.</p></div>
<div class="card"><h4>Fosfor</h4><p>~85 % v kostech, zbytek hlavně v buňkách.</p>
<p><b>Funkce:</b> kost, <b>ATP</b>, nukleové kyseliny, fosfolipidy, fosforylace bílkovin, 2,3-BPG, fosfátový pufr v moči.</p></div></div>`],
    ["Regulace", R`<table><tr><th>Hormon</th><th>Kdy</th><th>Kost</th><th>Ledviny</th><th>Střevo</th><th>Ca / P</th></tr>
<tr><td><b>PTH</b> (příštítná tělíska)</td><td>nízký Ca²⁺</td><td>osteoklasty uvolní Ca, P</td><td>↑ resorpce Ca, <b>↓ resorpce P</b>, zapne 1α-hydroxylázu</td><td>nepřímo přes kalcitriol</td><td><b>↑ Ca, ↓ P</b></td></tr>
<tr><td><b>kalcitriol</b></td><td>PTH, nízký P</td><td>mobilizace, mineralizace</td><td>↑ resorpce Ca, P</td><td>↑ vstřebání Ca, P</td><td><b>↑ Ca, ↑ P</b></td></tr>
<tr><td><b>kalcitonin</b> (C-buňky štítné žlázy)</td><td>vysoký Ca</td><td>tlumí osteoklasty</td><td>↑ vylučování Ca</td><td>–</td><td><b>↓ Ca</b></td></tr>
<tr><td><b>FGF23</b> (kost)</td><td>vysoký P</td><td>–</td><td>P do moči, tlumí kalcitriol</td><td>–</td><td><b>↓ P</b></td></tr></table>
<p>Dále estrogeny, glukokortikoidy (↓ vstřebání Ca), <b>hořčík</b> (bez něj se PTH neuvolní). Vstřebávání brzdí fytáty, oxaláty, nadbytek P a tuku; poměr Ca : P v krmivu ~1–2 : 1.</p>`],
    ["Poruchy v praxi", R`<ul><li><b>Hypokalcémie:</b> <b>poporodní paréza dojnic</b> (náhlý odběr Ca do mleziva), <b>eklampsie</b> fen a koček v laktaci, selhání ledvin, zdánlivá při nízkém albuminu.</li>
<li><b>Hyperkalcémie:</b> nádory (lymfom, adenokarcinom análních žláz psů – PTHrP), primární hyperparatyreóza, nadbytek vitamínu D, Addisonova choroba.</li>
<li><b>Nutriční sekundární hyperparatyreóza:</b> krmivo s nadbytkem P a málo Ca (šelmy jen na mase, koně na otrubách – „big head“, plazi) → řídnutí kostí.</li>
<li><b>Hyperfosfatémie:</b> selhání ledvin; u mláďat fyziologicky vyšší (růst).</li></ul>`]
  ],
  quiz: [
    ["Jak PTH ovlivní fosfát v krvi?", ["sníží ho (vylučování ledvinami)", "zvýší ho", "nemění", "zvýší jeho vstřebávání přímo"], "Fosfaturický účinek."],
    ["Který hormon snižuje Ca v krvi?", ["kalcitonin", "PTH", "kalcitriol", "PTHrP"], "C-buňky štítné žlázy."],
    ["Poporodní paréza dojnic je:", ["hypokalcémie", "hyperkalcémie", "hypomagnesémie", "hypoglykémie"], "Náhlý odběr Ca do mleziva."],
    ["Bez kterého prvku se PTH neuvolní?", ["hořčíku", "zinku", "sodíku", "železa"], "Hypomagnesémie → hypokalcémie."],
    ["Nutriční sekundární hyperparatyreóza vzniká při krmivu:", ["s nadbytkem P a nedostatkem Ca", "s nadbytkem Ca", "s nadbytkem vitamínu D", "bez bílkovin"], "Maso, otruby."]
  ],
  exam: R`<ol><li><b>Ca:</b> 99 % kost; plazma ionizovaný (~50 %), vázaný na albumin; svaly, srážení, nervy, druhý posel. <b>P:</b> kost, ATP, NK, fosfolipidy, fosforylace, pufr.</li>
<li><b>Regulace:</b> PTH (↑ Ca, ↓ P; kost, ledviny, kalcitriol); kalcitriol (↑ Ca, ↑ P; střevo); kalcitonin (↓ Ca); FGF23 (↓ P); Mg pro PTH.</li>
<li><b>Vstřebávání:</b> kalbindin; fytáty, oxaláty brzdí; Ca : P 1–2 : 1.</li>
<li><b>Poruchy:</b> poporodní paréza, eklampsie, hyperkalcémie z nádorů, nutriční sekundární hyperparatyreóza, hyperfosfatémie při CKD.</li></ol>`,
  cards: [
    ["PTH × kalcitriol × kalcitonin", R`PTH ↑ Ca ↓ P; kalcitriol ↑ Ca ↑ P; kalcitonin ↓ Ca.`, 1],
    ["Hypokalcémie v praxi", R`Poporodní paréza dojnic, eklampsie fen a koček, CKD, nízký albumin.`, 2]
  ]
});

BQ(1, {
  n: 62, kind: "Minerály", t: "Metabolismus hořčíku",
  task: "Metabolismus hořčíku (funkce, regulace, hlavní příčiny hypo- a hypermagnesémie).",
  idea: R`Hořčík je tichý společník ATP (kinázy berou <b>Mg-ATP</b>) a brzda nervů a svalů (protivník Ca²⁺). Nemá vlastní hormon – rozhoduje <b>příjem</b> (u přežvýkavců vstřebání z <b>bachoru</b>) a <b>ledviny</b>. Typicky: <b>pastevní tetanie</b> skotu na jarní trávě.`,
  learn: [
    ["Funkce a regulace", R`<p>~60–70 % v kostech, zbytek hlavně uvnitř buněk (druhý nejhojnější kation v buňce); v plazmě jen ~1 % (~0,8–1,2 mmol/l).</p>
<ul><li>kofaktor stovek enzymů, hlavně <b>Mg-ATP pro kinázy</b></li><li>syntéza bílkovin a NK (ribozomy, polymerázy), stabilita membrán</li>
<li><b>nervosvalová dráždivost:</b> tlumí uvolňování acetylcholinu, soupeří s Ca²⁺</li><li>potřebný pro <b>sekreci a účinek PTH</b></li></ul>
<p><b>Regulace:</b> žádný specifický hormon. Rozhoduje <b>příjem a vstřebání</b> (přežvýkavci hlavně <b>z bachoru</b>; brzdí ho hodně K⁺ a amoniaku) a <b>ledviny</b> (resorpce hlavně v Henleově kličce). Zásoby z kosti se rychle neuvolní → přežvýkavec potřebuje Mg <b>každý den</b>.</p>`],
    ["Hypo- a hypermagnesémie", R`<p><b>Hypomagnesémie:</b></p>
<ul><li><b>pastevní tetanie</b> skotu a ovcí: mladá jarní tráva – málo Mg, hodně K⁺ a N → horší vstřebání z bachoru; chlad, hladovění, transport</li>
<li><b>tetanie telat</b> na dlouhodobé mléčné výživě (mléko chudé na Mg)</li>
<li>průjmy, malabsorpce, ztráty močí (diuretika), laktace</li>
<li>nízký Mg → i <b>hypokalcémie</b> (méně PTH)</li>
<li>projevy: zvýšená dráždivost, křeče, tetanie, arytmie</li></ul>
<p><b>Hypermagnesémie:</b> selhání ledvin, předávkování (infuze, projímadla s Mg), dehydratace; projevy útlum, svalová slabost, bradykardie.</p>`]
  ],
  quiz: [
    ["Pastevní tetanie je:", ["hypomagnesémie", "hypokalcémie", "hypoglykémie", "hyperkalémie"], "Jarní tráva: málo Mg, hodně K."],
    ["Co brzdí vstřebávání Mg z bachoru?", ["vysoký K⁺ a amoniak", "vysoký Ca", "vitamín D", "glukóza"], "Hnojené mladé pastviny."],
    ["Proč hypomagnesémie způsobí i hypokalcémii?", ["Mg je potřebný pro sekreci a účinek PTH", "Mg váže Ca v krvi", "Mg zvyšuje kalcitonin", "Mg brzdí vitamín D v kůži"], "Funkční hypoparatyreóza."],
    ["Mg je potřebný pro kinázy jako:", ["komplex Mg-ATP", "volný Mg²⁺ v aktivním místě vždy", "součást hemu", "kofaktor FAD"], "Stabilizuje fosfáty ATP."]
  ],
  exam: R`<ol><li><b>Rozložení:</b> kost 60–70 %, intracelulárně, plazma ~1 %.</li>
<li><b>Funkce:</b> Mg-ATP (kinázy), syntéza bílkovin a NK, membrány, tlumí nervosvalovou dráždivost (antagonista Ca), PTH.</li>
<li><b>Regulace:</b> bez hormonu; příjem a vstřebání (bachor; K⁺, NH₃ brzdí), ledviny (Henleova klička).</li>
<li><b>Hypo-:</b> pastevní tetanie, tetanie telat na mléce, průjmy, laktace, diuretika → tetanie, arytmie, hypokalcémie.</li>
<li><b>Hyper-:</b> selhání ledvin, předávkování → útlum, bradykardie.</li></ol>`,
  cards: [
    ["Pastevní tetanie", R`Hypomagnesémie skotu a ovcí na jarní trávě (málo Mg, hodně K⁺ a N), chlad, hladovění.`, 1],
    ["Funkce hořčíku", R`Mg-ATP pro kinázy, syntéza bílkovin, tlumí nervosvalovou dráždivost, potřebný pro PTH.`, 0]
  ]
});

BQ(1, {
  n: 63, kind: "Nukleotidy", t: "Puriny",
  task: "Puriny (zástupci, význam, syntéza de novo a záchranná dráha, degradace, poruchy).",
  idea: R`Purin je dvojitý kruh a staví se <b>přímo na ribóze</b> (PRPP) z <b>glycinu, aspartátu, glutaminu, CO₂ a formyl-THF</b>; první hotový je <b>IMP</b>. Levnější je <b>záchranná dráha</b>. Rozklad končí <b>kyselinou močovou</b> (xantinoxidáza), většina savců ji urikázou mění na alantoin.`,
  learn: [
    ["Zástupci a syntéza", R`<p><b>Zástupci:</b> <b>adenin, guanin</b> (DNA, RNA); hypoxantin, xantin; <b>kyselina močová</b>; methylxantiny kofein, theofylin, <b>theobromin</b> (čokoláda – psi ho odbourávají pomalu → toxický).</p>
<p><b>Význam:</b> DNA, RNA; energie (ATP, GTP); druzí poslové (cAMP, cGMP); koenzymy (NAD, FAD, CoA, SAM); adenosin.</p>
${KR.chain([["ribóza-5-P", "PRPP-syntetáza, ATP"], ["PRPP", "+ glutamin: amidofosforibosyltransferáza (regulační)", 0], ["5-fosforibosylamin", "+ Gly, formyl-THF, Gln, CO₂, Asp"], ["IMP (inosinmonofosfát)", "→ AMP (Asp, GTP) / GMP (Gln, ATP)", 1]], "Syntéza purinů de novo (cytosol, hlavně játra)")}
<p>Regulační krok brzdí AMP, GMP, IMP (zpětná vazba).</p>
<p><b>Záchranná (šetřící) dráha:</b> volná báze + PRPP → nukleotid (<b>HGPRT</b>, APRT); mnohem levnější.</p>`],
    ["Degradace a poruchy", R`${KR.chain([["AMP → IMP / adenosin → inozin", "nukleosidfosforyláza"], ["HYPOXANTIN", "xantinoxidáza (Mo) + H₂O₂", 0], ["XANTIN", "xantinoxidáza", 0], ["KYSELINA MOČOVÁ", "urikáza (většina savců)", 1], ["alantoin", "", 2]], "Rozklad purinů; guanin → xantin guanázou")}
<ul><li><b>Primáti</b> končí kyselinou močovou; <b>ostatní savci</b> urikázou → dobře rozpustný <b>alantoin</b>; <b>ptáci a plazi</b> vylučují kyselinou močovou veškerý dusík; ryby ji rozkládají dál.</li>
<li><b>Dna</b> (hyperurikémie): ptáci a plazi při dehydrataci a selhání ledvin, kloubní i viscerální.</li>
<li><b>Urátové kameny:</b> dalmatini (porucha přenosu urátu do jater), psi s portosystémovým zkratem.</li>
<li><b>Alopurinol</b> blokuje xantinoxidázu (při nadbytku → xantinové kameny).</li></ul>`]
  ],
  quiz: [
    ["Na čem se staví purinový kruh?", ["přímo na PRPP (ribóze)", "zvlášť a pak se připojí k ribóze", "na glykogenu", "na koenzymu A"], "U pyrimidinů je to naopak."],
    ["První hotový purinový nukleotid je:", ["IMP", "AMP", "GMP", "UMP"], "Z IMP vznikne AMP a GMP."],
    ["Enzym tvořící kyselinu močovou je:", ["xantinoxidáza", "urikáza", "AMP-deamináza", "HGPRT"], "Molybden, vzniká H₂O₂."],
    ["Co vzniká urikázou?", ["alantoin", "xantin", "močovina", "hypoxantin"], "Většina savců kromě primátů."],
    ["Proč je čokoláda toxická pro psy?", ["pomalu odbourávají theobromin", "obsahuje kyselinu močovou", "inhibuje urikázu", "obsahuje puriny"], "Methylxantin."]
  ],
  exam: R`<ol><li><b>Zástupci:</b> adenin, guanin, hypoxantin, xantin, kyselina močová, methylxantiny.</li>
<li><b>Význam:</b> NK, ATP/GTP, cAMP/cGMP, koenzymy.</li>
<li><b>De novo:</b> ribóza-5-P → PRPP → + Gln → fosforibosylamin (regulační, AMP/GMP −) → Gly, formyl-THF, Gln, CO₂, Asp → IMP → AMP, GMP.</li>
<li><b>Záchranná:</b> báze + PRPP (HGPRT, APRT).</li>
<li><b>Degradace:</b> → hypoxantin → xantin → kyselina močová (xantinoxidáza, Mo) → alantoin (urikáza).</li>
<li><b>Poruchy:</b> dna ptáků, plazů; urátové kameny dalmatinů, PSS; alopurinol.</li></ol>`,
  cards: [
    ["Stavební materiál purinů", R`Glycin, aspartát, glutamin, CO₂, formyl-THF na PRPP → IMP.`, 0],
    ["Rozklad purinů", R`→ hypoxantin → xantin → kyselina močová (xantinoxidáza) → alantoin (urikáza; ne primáti, ptáci, plazi).`, 1]
  ]
});

BQ(1, {
  n: 64, kind: "Nukleotidy", t: "Pyrimidiny",
  task: "Pyrimidiny (zástupci, význam, syntéza, degradace).",
  idea: R`Pyrimidin je jednoduchý kruh a staví se <b>obráceně než purin</b>: nejdřív celý kruh z <b>karbamoylfosfátu</b> (CPS II, cytosol) a <b>aspartátu</b>, pak se připojí na <b>PRPP</b> → UMP → CTP, dTMP. Rozklad je snadný: β-alanin a β-aminoisobutyrát.`,
  learn: [
    ["Zástupci a syntéza", R`<p><b>Zástupci:</b> <b>cytosin</b> (DNA i RNA), <b>thymin</b> (jen DNA), <b>uracil</b> (jen RNA).</p>
<p><b>Význam:</b> DNA, RNA; <b>UTP</b> aktivuje cukry (UDP-glukóza…); <b>CTP</b> pro fosfolipidy (CDP-cholin, CDP-DAG) a sialovou kyselinu; dTMP pro DNA.</p>
${KR.chain([["glutamin + CO₂ + 2 ATP", "karbamoylfosfátsyntetáza II (cytosol, regulační; brzdí UTP)", 0], ["karbamoylfosfát", "+ aspartát: aspartáttranskarbamoyláza"], ["karbamoylaspartát → dihydroorotát", "dihydroorotátdehydrogenáza (mitochondrie)"], ["orotát", "+ PRPP"], ["OMP → UMP", "→ UDP → UTP → CTP (Gln)", 1], ["dUMP → dTMP", "thymidylátsyntáza + methylen-THF", 0]], "Syntéza pyrimidinů")}
<p>Deoxyribonukleotidy obecně dělá <b>ribonukleotidreduktáza</b> (NDP → dNDP). Thymidylátsyntáza je cíl cytostatik (5-fluorouracil, methotrexát přes THF).</p>`],
    ["Degradace a pozor na CPS", R`<ul><li>Cytosin, uracil → <b>β-alanin</b> + NH₃ + CO₂ (β-alanin je v CoA a karnosinu).</li>
<li>Thymin → <b>β-aminoisobutyrát</b> → methylmalonyl-CoA → sukcinyl-CoA → Krebsův cyklus.</li>
<li>Produkty jsou dobře rozpustné → žádné kameny ani dna.</li></ul>
<table><tr><th></th><th>CPS I</th><th>CPS II</th></tr><tr><td>kde</td><td>mitochondrie jater</td><td>cytosol všech buněk</td></tr>
<tr><td>dusík z</td><td>NH₃</td><td>glutaminu</td></tr><tr><td>dráha</td><td>močovinový cyklus</td><td>pyrimidiny</td></tr><tr><td>aktivátor</td><td>N-acetylglutamát</td><td>(brzdí UTP)</td></tr></table>
<p>Když močovinový cyklus nestíhá (kočka bez argininu, defekt OTC), karbamoylfosfát přeteče do pyrimidinové dráhy → v moči <b>kyselina orotová</b>.</p>`]
  ],
  quiz: [
    ["Který enzym je regulační v syntéze pyrimidinů?", ["karbamoylfosfátsyntetáza II", "karbamoylfosfátsyntetáza I", "thymidylátsyntáza", "ribonukleotidreduktáza"], "Cytosol, glutamin; brzdí UTP."],
    ["Thymin je jen v:", ["DNA", "RNA", "obou", "ATP"], "Uracil jen v RNA."],
    ["Čím se liší stavba pyrimidinů od purinů?", ["kruh se staví zvlášť a pak se připojí na PRPP", "kruh se staví na PRPP", "nepotřebují PRPP", "staví se v mitochondrii celý"], "Orotát + PRPP → OMP."],
    ["Kyselina orotová v moči svědčí o:", ["přetížení/poruše močovinového cyklu", "dně", "deficitu B12", "porfyrii"], "Karbamoylfosfát přeteče do pyrimidinů."],
    ["dUMP → dTMP katalyzuje:", ["thymidylátsyntáza s methylen-THF", "ribonukleotidreduktáza", "CPS II", "dihydrofolátreduktáza"], "Cíl 5-FU."]
  ],
  exam: R`<ol><li><b>Zástupci:</b> cytosin, thymin (DNA), uracil (RNA). <b>Význam:</b> NK, UTP (UDP-cukry), CTP (fosfolipidy), dTMP.</li>
<li><b>Syntéza:</b> Gln + CO₂ + 2 ATP → karbamoylfosfát (CPS II, cytosol, UTP −) → + Asp → karbamoylaspartát → dihydroorotát → orotát (mitochondrie) → + PRPP → OMP → UMP → UTP → CTP; dUMP → dTMP (thymidylátsyntáza, methylen-THF).</li>
<li><b>Degradace:</b> C, U → β-alanin; T → β-aminoisobutyrát → sukcinyl-CoA; rozpustné.</li>
<li>CPS I × CPS II; orotacidurie.</li></ol>`,
  cards: [
    ["CPS I × CPS II", R`I: mitochondrie, NH₃, močovina, N-acetylglutamát. II: cytosol, glutamin, pyrimidiny, brzdí UTP.`, 1],
    ["Syntéza pyrimidinů – materiál", R`Karbamoylfosfát (Gln, CO₂) + aspartát → orotát → + PRPP → UMP.`, 0]
  ]
});

BQ(1, {
  n: 65, kind: "Radikály", t: "Endogenní zdroje kyslíkových radikálů, eliminace, lipoperoxidace (MDA)",
  task: "Endogenní příčiny vzniku volných kyslíkových radikálů a způsoby eliminace. Lipoperoxidace, malondialdehyd.",
  idea: R`Volný radikál má <b>nepárový elektron</b> – je zoufalý a ukradne elektron komukoli. Vzniká hlavně v <b>mitochondriích</b>, ve <b>fagocytech</b> (NADPH-oxidáza), xantinoxidázou a <b>Fentonovou reakcí</b>. Na membránách spustí řetězovou <b>lipoperoxidaci</b>, jejímž produktem je <b>malondialdehyd (MDA)</b> – ukazatel oxidačního stresu.`,
  learn: [
    ["Odkud se radikály berou", R`<p><b>ROS:</b> superoxid O₂•⁻, <b>hydroxylový radikál •OH</b> (nejreaktivnější), H₂O₂ (není radikál, ale zásobárna), HOCl, peroxylové ROO•; dusíkaté NO•, peroxynitrit.</p>
<ul><li><b>mitochondrie:</b> únik e⁻ z dýchacího řetězce (komplex I, III) → superoxid (hlavní zdroj)</li>
<li><b>fagocyty:</b> <b>NADPH-oxidáza</b> (respirační vzplanutí) a <b>myeloperoxidáza</b> (H₂O₂ + Cl⁻ → HOCl)</li>
<li><b>xantinoxidáza</b> (rozklad purinů; reperfuze po ischemii)</li>
<li><b>cytochrom P450</b>, oxidázy v peroxizomech (H₂O₂)</li>
<li><b>Fentonova reakce:</b> Fe²⁺ (Cu⁺) + H₂O₂ → Fe³⁺ + •OH + OH⁻</li>
<li>autooxidace (Hb → methemoglobin, katecholaminy), eikosanoidy, NO-syntáza</li></ul>
<p><b>Eliminace:</b> enzymy (SOD → H₂O₂ → kataláza/glutathionperoxidáza → voda), lapače (vitamín E, C, glutathion, karotenoidy, kyselina močová), vazba kovů (transferin, feritin, ceruloplasmin) – podrobně otázka 66.</p>`],
    ["Lipoperoxidace a MDA", R`${KR.cycle([["LH (PUFA v membráně)", "•OH ukradne H"], ["L• (lipidový radikál)", "+ O₂"], ["LOO• (lipoperoxyl)", "ukradne H sousedovi"], ["LOOH + nový L•", "řetěz pokračuje"]], "propagace", "Řetězová lipoperoxidace; zastaví ji vitamín E")}
<ol><li><b>Iniciace:</b> •OH odebere H z mastné kyseliny mezi dvěma dvojnými vazbami → L•.</li>
<li><b>Propagace:</b> L• + O₂ → LOO• → ukradne H sousední MK → <b>LOOH</b> + nový L•.</li>
<li><b>Terminace:</b> spojení dvou radikálů nebo zachycení <b>vitamínem E</b>.</li></ol>
<p>Hydroperoxidy se rozpadají na aldehydy – <b>malondialdehyd (MDA)</b>, 4-hydroxynonenal – a alkany (ethan, pentan v dechu).</p>
<p><b>MDA</b> tvoří příčné vazby s bílkovinami a DNA; měří se jako <b>TBARS</b> (s kyselinou thiobarbiturovou růžový komplex) = ukazatel oxidačního stresu; v potravinách ukazatel žluknutí.</p>
<p><b>Důsledky:</b> poškození membrán, hemolýza, ateroskleróza, zánět, stárnutí; <b>nutriční svalová dystrofie</b> (deficit E a Se).</p>`]
  ],
  quiz: [
    ["Nejreaktivnější kyslíkový radikál je:", ["hydroxylový radikál •OH", "superoxid", "H₂O₂", "singletový kyslík"], "Vzniká Fentonovou reakcí."],
    ["Fentonova reakce:", ["Fe²⁺ + H₂O₂ → Fe³⁺ + •OH + OH⁻", "2 O₂•⁻ + 2 H⁺ → H₂O₂ + O₂", "2 H₂O₂ → 2 H₂O + O₂", "H₂O₂ + Cl⁻ → HOCl"], "Proto se Fe drží v bílkovinách."],
    ["Malondialdehyd je:", ["produkt lipoperoxidace a marker oxidačního stresu", "antioxidant", "enzym", "prekurzor cholesterolu"], "TBARS."],
    ["Co ukončuje řetězovou lipoperoxidaci v membráně?", ["vitamín E", "vitamín C", "kataláza", "SOD"], "Lipofilní lapač."],
    ["Hlavní endogenní zdroj superoxidu je:", ["dýchací řetězec v mitochondriích", "kataláza", "glykolýza", "pentózový cyklus"], "Únik elektronů z komplexu I a III."]
  ],
  exam: R`<ol><li><b>ROS:</b> O₂•⁻, •OH, H₂O₂, HOCl, ROO•; RNS.</li>
<li><b>Zdroje:</b> mitochondrie (komplex I, III), NADPH-oxidáza a MPO fagocytů, xantinoxidáza, P450, peroxizomy, Fentonova reakce, autooxidace.</li>
<li><b>Eliminace:</b> SOD, kataláza, GPx; vit. E, C, GSH, karotenoidy, urát; vazba kovů.</li>
<li><b>Lipoperoxidace:</b> iniciace (L•) → propagace (LOO•, LOOH) → terminace (vit. E); produkty MDA, 4-HNE, pentan.</li>
<li><b>MDA:</b> TBARS, marker oxidačního stresu; důsledky – membrány, hemolýza, ateroskleróza, NSD.</li></ol>`,
  cards: [
    ["Endogenní zdroje ROS", R`Mitochondrie, NADPH-oxidáza a MPO fagocytů, xantinoxidáza, P450, peroxizomy, Fentonova reakce.`, 0],
    ["Lipoperoxidace – fáze", R`Iniciace (L•) → propagace (LOO•, LOOH, řetěz) → terminace (vitamín E). Produkt MDA (TBARS).`, 1]
  ]
});

BQ(1, {
  n: 66, kind: "Radikály", t: "Antioxidanty",
  task: "Antioxidanty (enzymové, neenzymové, reakce a význam v metabolismu).",
  idea: R`Antioxidační obrana je hrad se třemi liniemi: <b>prevence</b> (zamknout Fe a Cu), <b>hasiči</b> (SOD, kataláza, glutathionperoxidáza; vitamíny E a C, glutathion) a <b>opraváři</b>. Tým spolupracuje: vitamín E ← vitamín C ← glutathion ← NADPH z pentózového cyklu.`,
  learn: [
    ["Enzymové antioxidanty", R`<table><tr><th>Enzym</th><th>Reakce</th><th>Kofaktor, kde</th></tr>
<tr><td><b>superoxiddismutáza</b></td><td>2 O₂•⁻ + 2 H⁺ → H₂O₂ + O₂</td><td>Cu/Zn (cytosol), Mn (mitochondrie)</td></tr>
<tr><td><b>kataláza</b></td><td>2 H₂O₂ → 2 H₂O + O₂</td><td>hem (Fe); peroxizomy, erytrocyty</td></tr>
<tr><td><b>glutathionperoxidáza</b></td><td>2 GSH + H₂O₂ → GSSG + 2 H₂O (i lipoperoxidy)</td><td>Se</td></tr>
<tr><td><b>glutathionreduktáza</b></td><td>GSSG + NADPH + H⁺ → 2 GSH</td><td>FAD; NADPH z pentózového cyklu</td></tr></table>
<p>Další: thioredoxinreduktáza (Se), peroxiredoxiny, hemoxygenáza (vzniká bilirubin).</p>
${KR.chain([["O₂•⁻ (superoxid)", "SOD", 0], ["H₂O₂", "kataláza / glutathionperoxidáza", 0], ["H₂O", "", 1]], "Enzymová obrana")}`],
    ["Neenzymové a spolupráce", R`<ul><li><b>glutathion</b> (γ-Glu-Cys-Gly): hlavní antioxidant uvnitř buněk (–SH), substrát GPx</li>
<li><b>vitamín E:</b> lipofilní, membrány a LDL, zastaví lipoperoxidaci</li>
<li><b>vitamín C:</b> hydrofilní lapač, <b>obnovuje vitamín E</b></li>
<li><b>karotenoidy:</b> zhášejí singletový kyslík</li>
<li><b>kyselina močová</b> (plazma; důležitá u ptáků), <b>bilirubin</b>, <b>albumin</b>, koenzym Q, kyselina lipoová, melatonin, polyfenoly</li>
<li><b>bílkoviny vážící kovy:</b> transferin, feritin, laktoferin, <b>ceruloplasmin</b> (oxiduje Fe²⁺, brání Fentonově reakci), metalothionein</li></ul>
${KR.chain([["vitamín E (membrána)", "obnoví ho"], ["vitamín C", "obnoví ho"], ["glutathion", "obnoví ho glutathionreduktáza"], ["NADPH (pentózový cyklus)", "", 1]], "Antioxidační štafeta")}
<p><b>Význam:</b> ochrana membrán, bílkovin a DNA; prevence nutriční svalové dystrofie (Se + E), hemolýzy (Heinzova tělíska), aterosklerózy, chronického zánětu. Minerály <b>Se, Cu, Zn, Mn, Fe</b> jsou součástí antioxidačních enzymů.</p>`]
  ],
  quiz: [
    ["Co katalyzuje SOD?", ["2 O₂•⁻ + 2 H⁺ → H₂O₂ + O₂", "2 H₂O₂ → 2 H₂O + O₂", "GSSG → 2 GSH", "Fe²⁺ → Fe³⁺"], "Superoxid → peroxid vodíku."],
    ["Který antioxidační enzym obsahuje selen?", ["glutathionperoxidáza", "kataláza", "Cu/Zn-SOD", "glutathionreduktáza"], "Selenocystein."],
    ["Co obnovuje redukovaný glutathion?", ["glutathionreduktáza s NADPH", "kataláza", "vitamín E", "SOD"], "NADPH z pentózového cyklu."],
    ["Ceruloplasmin působí antioxidačně tím, že:", ["oxiduje Fe²⁺ a brání Fentonově reakci", "rozkládá H₂O₂", "regeneruje vitamín E", "váže superoxid"], "Ferroxidáza."],
    ["Který antioxidant je lipofilní a chrání membrány?", ["vitamín E", "vitamín C", "glutathion", "kyselina močová"], "Tokoferol."]
  ],
  exam: R`<ol><li><b>Dělení:</b> enzymové × neenzymové; lipofilní × hydrofilní; preventivní, lapače, opravné.</li>
<li><b>Enzymové:</b> SOD (Cu/Zn, Mn; O₂•⁻ → H₂O₂), kataláza (Fe; H₂O₂ → H₂O + O₂), GPx (Se; GSH), glutathionreduktáza (NADPH).</li>
<li><b>Neenzymové:</b> glutathion, vit. E, vit. C, karotenoidy, urát, bilirubin, albumin, CoQ; vazba kovů (transferin, feritin, ceruloplasmin).</li>
<li><b>Spolupráce:</b> E ← C ← GSH ← NADPH.</li>
<li><b>Význam:</b> membrány, DNA, NSD, hemolýza, ateroskleróza.</li></ol>`,
  cards: [
    ["Antioxidační enzymy", R`SOD (Cu/Zn, Mn), kataláza (Fe), glutathionperoxidáza (Se), glutathionreduktáza (FAD, NADPH).`, 0],
    ["Antioxidační štafeta", R`Vitamín E ← vitamín C ← glutathion ← NADPH (pentózový cyklus).`, 1]
  ]
});

})();
