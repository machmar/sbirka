/* Test nanečisto: sady A a B (kapitola 9 podkladů „MPC-TPC: vysvětlené přednášky k testu“, 29. 12. 2026).
   Otázky jsou odhad autora podkladů podle zprávy přednášejícího, ne skutečné zadání. Schéma se ukáže až v řešení, aby šlo kreslit zpaměti. */
(function () {
const R = String.raw;
window.MPC = (window.MPC || []).concat([
{
  id: "tpcA-1", num: "A1", kind: "Otázka", page: 96,
  title: "Cesta čipu a dva testy",
  task: "Nakresli cestu čipu od waferu k zákazníkovi, vyznač testy a vysvětli, proč se testuje dvakrát.",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> wafer → test waferu → řezání → pouzdření → závěrečný test → zákazník. Z obou testů vede šipka „vadné“.</p><p><b>Proč dvakrát:</b> první test zabrání tomu, aby se platilo pouzdro na vadný čip. Druhý najde vady, které vznikly pouzdřením, a ověří plnou funkci.</p><p><b>Ekonomika:</b> test waferu se vyplatí, když stojí míň než pouzdra zachráněná před vyhozením. Při velmi vysoké výtěžnosti a levném pouzdru se dá zkrátit nebo vynechat.</p><p><b>Praxe:</b> u vícečipových pouzder je naopak nutný, protože jeden vadný čip znehodnotí celou sestavu.</p><p><img src="../data/tpc/img/cesta-cipu.jpg" alt="Cesta čipu výrobou" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-2", num: "A2", kind: "Výpočet", page: 96,
  title: "Cena dobrého čipu z waferu",
  task: "Wafer za 5 000 USD má 500 čipů, testem jich projde 400. Kolik stojí dobrý čip? Co se změní při výtěžnosti 90 %? Proč cenu nesnížíš vynecháním testu?",
  given: ["C_wafer = 5 000 USD", "500 čipů, projde 400"],
  steps: [
    { q: "Výtěžnost Y", sym: "Y", unit: "%", ans: 80, tolAbs: 0.5, hint: "Prošlé / vyrobené.", tex: R`Y=\frac{400}{500}=80\ \%`, why: "" },
    { q: "Cena dobrého čipu C", sym: "C", unit: "USD", ans: 12.5, hint: "Wafer děleno dobrými čipy.", tex: R`C=\frac{5\,000}{400}=12{,}50\ \mathrm{USD}`, why: "" },
    { q: "Cena C_90 při výtěžnosti 90 %", sym: "C_90|C90", unit: "USD", ans: 11.111, tolAbs: 0.05, hint: "Dobrých je 450.", tex: R`C_{90}=\frac{5\,000}{450}=11{,}11\ \mathrm{USD}`, why: "K ceně křemíku se ještě přičítá test, pouzdro a vývoj." },
    { q: "Proč cenu nesnížíš vynecháním testu?", a: R`<p>Vynechání testu výtěžnost nezvýší, vady v čipech zůstanou. Zákazník dostane 20 % vadných kusů a firma zaplatí reklamace, náhrady a ztrátu důvěry.</p>` }
  ]
},
{
  id: "tpcA-3", num: "A3", kind: "Otázka", page: 96,
  title: "Escape, overkill a guardband",
  task: "Vysvětli escape, overkill a guardband. Co se stane, když testovací mez zpřísníš?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> osa hodnoty, vnější meze specifikace, uvnitř meze testu, mezi nimi guardband. <b>Escape</b> je vadný kus, který prošel. <b>Overkill</b> je dobrý kus, který neprošel. Oba vznikají, protože měření má nejistotu a kusy leží i těsně u meze. Přísnější mez sníží escape a zvýší overkill, takže klesne výtěžnost. Volnější mez udělá opak. Jediná cesta, jak zlepšit obojí, je přesnější měření. Šířka guardbandu se počítá z nejistoty měření a z charakterizace. U aut se volí širší, protože escape je mnohem dražší.</p><p><img src="../data/tpc/img/guardband.jpg" alt="Guardband: meze testu uvnitř mezí datasheetu" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-4", num: "A4", kind: "Otázka", page: 96,
  title: "Scan buňka a scan test",
  task: "Nakresli scan buňku a popiš jeden scan test. Co scan stojí?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> multiplexor před klopným obvodem, vstupy D a SI, řízení SE, výstup Q vede do logiky i na SI další buňky.</p><p><b>Průběh:</b> SE = 1, naposouvá se vzor. SE = 0, jeden takt zachytí odezvu logiky. SE = 1, odezva se vysouvá ven a zároveň jde dovnitř další vzor.</p><p><b>Přínos:</b> vnitřní stavy jdou nastavit i přečíst, takže ATPG řeší jen kombinační logiku.</p><p><b>Cena:</b> plocha multiplexorů, zpoždění v každé cestě, piny, čas posuvu a velká spotřeba při posouvání. Čas se zkracuje rozdělením na víc vyvážených řetězců a kompresí.</p><p><img src="../data/tpc/img/scan-bunka.jpg" alt="Scan buňka" style="max-width:100%;background:#fff"></p><p><img src="../data/tpc/img/scan-casovani.jpg" alt="Časování scan testu" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-5", num: "A5", kind: "Otázka", page: 96,
  title: "Architektura BIST",
  task: "Nakresli základní architekturu BIST. Kdy bys ho zvolil místo externího testeru?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> TPG (LFSR) → CUT → ORA (MISR), pod nimi řadič, z něj výsledek PASS / FAIL.</p><p><b>Princip:</b> generátor vytváří pseudonáhodné vzory, odezvy se zhustí do signatury a ta se porovná s referencí.</p><p><b>Kdy ano:</b> když se má čip testovat i u zákazníka (auto při startu), když je potřeba plná rychlost, když je paměť hluboko v čipu, nebo když je čas na testeru příliš drahý.</p><p><b>Kdy ne:</b> malý objem výroby, malý čip, kde by plocha BIST převážila úsporu, nebo když je potřeba přesně změřit parametr.</p><p><b>Pozor:</b> BIST tester úplně nenahradí. Kontakty, proudy a napěťové úrovně se musí změřit zvenku. A signatura neřekne, kde je porucha.</p><p><img src="../data/tpc/img/bist.jpg" alt="Základní architektura BIST" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-6", num: "A6", kind: "Otázka", page: 96,
  title: "Studený spoj pod BGA",
  task: "Na desce jsou dva čipy v pouzdru BGA a podezření na studený spoj. Jak ho najdeš?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p>K pájeným kuličkám pod pouzdrem se jehlou nedostaneš, proto <b>boundary scan</b>.</p><p><b>Schéma:</b> TDI → čip 1 → čip 2 → TDO, TCK a TMS paralelně. U každého pinu boundary scan buňka.</p><p><b>Postup:</b> SAMPLE/PRELOAD připraví bezpečné hodnoty. EXTEST je pošle z výstupů čipu 1 na desku, vstupy čipu 2 je zachytí a hodnoty se vysunou ven.</p><p><b>Vyhodnocení:</b> když vyslaná a přijatá hodnota nesouhlasí, je chyba ve spoji. Vzory se volí tak, aby každý spoj měl jiný kód, protože jen tak se pozná i zkrat mezi sousedy.</p><p><b>Omezení:</b> oba čipy musí mít boundary scan a musíš mít jejich popis BSDL.</p><p><img src="../data/tpc/img/jtag.jpg" alt="Čipy v JTAG řetězci" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-7", num: "A7", kind: "Otázka", page: 97,
  title: "IDDQ a vada v invertoru",
  task: "Co měří IDDQ? Nakresli vadu v invertoru a vysvětli, proč je metoda u nových technologií slabší.",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> PMOS nahoře, NMOS dole, vada přemosťuje zavřený tranzistor. Proud teče z VDD přes otevřený tranzistor a vadu do země.</p><p><b>Princip:</b> v klidu vede v CMOS hradle jen jedna polovina, takže proud je skoro nulový. Vada ho zvedne, i když výstup má ještě správnou logickou hodnotu.</p><p><b>Postup:</b> nastav vzor, zastav hodiny, počkej na ustálení, změř proud, porovnej s mezí nebo s profilem.</p><p><b>Slabina:</b> malé tranzistory mají velké svody. Proud vady se ztratí v pozadí a jeho rozptylu. Pomáhá měřit po menších blocích a porovnávat rozdíly mezi vzory. Každé měření navíc trvá dlouho.</p><p><img src="../data/tpc/img/iddq-invertor.jpg" alt="IDDQ v invertoru bez defektu a s defektem" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-8", num: "A8", kind: "Cvičení", page: 97,
  title: "Kontinuita padu",
  task: "Popiš test kontinuity padu. Co uvidíš u dobrého, zkratovaného a přerušeného padu?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> pad se dvěma ESD diodami, proudový zdroj −100 µA, voltmetr proti zemi, ostatní piny na 0 V.</p><p><b>Princip:</b> záporný proud otevře diodu mezi zemí a padem.</p><ul><li>Dobrý pad: kolem −0,7 V.</li><li>Zkrat: skoro 0 V.</li><li>Přerušení: napětí na clampu, ve cvičení −2 V.</li></ul><p><b>Praxe:</b> čip bez napájení, vybité kondenzátory, každý pad zvlášť. Relé se spíná i rozpíná bez proudu. Při zkratu se čip nezapíná.</p><p><img src="../data/tpc/img/kontinuita.jpg" alt="Měření kontinuity přes ESD diodu" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-9", num: "A9", kind: "Cvičení", page: 97,
  title: "Dropout LDO",
  task: "Nakresli měření dropoutu LDO a průběh VIN a VOUT. Na čem výsledek závisí?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> zdroj VIN → IN, EN na HIGH, OUT → konstantní zátěž, voltmetry přímo na pinech.</p><p><b>Průběh:</b> VIN klesá po rampě, VOUT drží 1,8 V a od určitého místa klesá s ním. V bodě, kde VOUT kleslo o 3 %, se odečte VIN − VOUT.</p><p><b>Závisí na:</b> zatěžovacím proudu, teplotě a kritériu poklesu. Bez nich se číslo nedá porovnat s datasheetem.</p><p><b>Praxe:</b> Kelvin, konstantní zátěž, průměr z několika vzorků, na konci EN 0 V, zátěž odpojit, VIN 0 V, relé otevřít.</p><p><img src="../data/tpc/img/dropout.jpg" alt="Zapojení pro měření dropoutu" style="max-width:100%;background:#fff"></p><p><img src="../data/tpc/img/dropout-prubeh.jpg" alt="Průběh VIN a VOUT" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcA-10", num: "A10", kind: "Otázka", page: 97,
  title: "Výtěžnost spadla z 92 % na 80 %",
  task: "Výtěžnost přes noc spadla z 92 % na 80 %. Jak postupuješ?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<ol><li><b>Zadržet</b> podezřelé kusy, ať neodejdou ani se nevyhodí.</li><li><b>Ověřit měření:</b> kontakt, socket nebo jehly, kalibrace, verze programu, změřit známý dobrý kus.</li><li><b>Podívat se na data:</b> který bin roste, jen jeden site nebo tester, jen jedna šarže, vzor na mapě waferu.</li><li><b>Rozdělit příčinu:</b> jeden site ukazuje na hardware, okraj waferu na výrobu, všechny testery od nové verze na program.</li><li><b>Opravit a ověřit</b> přeměřením zadržených kusů.</li></ol><p>Nejdřív se kontroluje měření, protože je to nejlevnější a nejčastější příčina náhlého skoku.</p><p>Uvolnit meze, aby výtěžnost vypadala líp, je chyba, protože tím rostou úniky.</p>` }]
},
{
  id: "tpcB-1", num: "B1", kind: "Otázka", page: 98,
  title: "Tok vývoje testu",
  task: "Nakresli tok vývoje testu a vysvětli, kde vzniká konflikt mezi rychlostí a kvalitou.",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p>Plán → specifikace → vzory → program → provedení → analýza dat → hledání příčiny → analýza pokrytí, a zpět k programu. Tlak na rychlé uvedení na trh zkracuje analýzu pokrytí a ověření programu. Výsledkem jsou úniky nebo nízká výtěžnost na začátku. Firma porovnává zisk z náskoku s cenou reklamací. Rozumný kompromis je pustit nejdřív test s širšími rezervami a zkracovat ho podle dat z výroby.</p><p><img src="../data/tpc/img/vyvoj-testu.jpg" alt="Osm kroků vývoje testu se zpětnou vazbou" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcB-2", num: "B2", kind: "Otázka", page: 98,
  title: "Kdy se DFT nevyplatí",
  task: "Co je DFT a kdy se nevyplatí? Nakresli graf nákladů.",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p>DFT přidává do čipu hardware, který zlepší řiditelnost a pozorovatelnost.</p><p><b>Graf:</b> osa x rozsah DFT, osa y náklady. Cena testu klesá, cena plochy a návrhu roste, součet má minimum. Nevyplatí se u malých sérií, kde se fixní náklady nerozpočítají, a u jednoduchých obvodů, které jdou otestovat přes piny. U velkých sérií nebo přísných požadavků na kvalitu se vyplatí skoro vždy.</p><p><img src="../data/tpc/img/optimum-dft.jpg" alt="Náklady podle rozsahu DFT" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcB-3", num: "B3", kind: "Otázka", page: 98,
  title: "Uzel, který nejde řídit ani pozorovat",
  task: "Uzel hluboko v logice skoro nikdy není v jedničce a jeho hodnotu zvenku nevidíš. Co navrhneš?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p>Chybí řiditelnost i pozorovatelnost. Přidám <b>control point</b> (hradlo OR s testovacím vstupem vnutí jedničku) a <b>observation point</b> (odbočka na pin nebo do scan buňky). Cena je plocha, zpoždění hradla v cestě a piny. Piny se šetří multiplexováním nebo napojením do scan řetězce. V normálním režimu musí testovací vstup zůstat neaktivní, u OR tedy v nule.</p><p><img src="../data/tpc/img/cp-op.jpg" alt="Zapojení control a observation pointů" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcB-4", num: "B4", kind: "Otázka", page: 98,
  title: "Centralizovaný a distribuovaný BIST",
  task: "Porovnej centralizovaný a distribuovaný BIST a nakresli je.",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Centralizovaný:</b> jeden LFSR a jeden MISR pro všechny bloky, mezi nimi multiplexor. Malá plocha, bloky se testují postupně, takže test trvá déle.</p><p><b>Distribuovaný:</b> každý blok má vlastní LFSR a MISR. Větší plocha, bloky běží najednou a hned víš, který selhal. Výběr: málo místa a dost času znamená centralizovaný. Krátký start v autě a potřeba diagnostiky znamená distribuovaný. Pozor na spotřebu, když běží všechno najednou.</p><p><img src="../data/tpc/img/bist-centr-distr.jpg" alt="Obě architektury BIST" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcB-5", num: "B5", kind: "Výpočet", page: 98,
  title: "Odpor 0,5 Ω změřený jako 1,3 Ω",
  task: "Měříš odpor 0,5 Ω proudem 100 mA a výsledek je 1,3 Ω. Co je špatně a jak to opravíš?",
  given: ["R = 0,5 Ω", "I = 100 mA", "R_změřený = 1,3 Ω"],
  steps: [
    { q: "Odpor přívodů a kontaktů R_p", sym: "R_p|Rp", unit: "Ω", ans: 0.8, hint: "Dvouvodičové měření sečte součástku i přívody.", tex: R`R_p=1{,}3-0{,}5=0{,}8\ \Omega`, why: "" },
    { q: "Napětí na přívodech V_p", sym: "V_p|Vp", unit: "mV", ans: 80, hint: "I·R_p.", tex: R`V_p=0{,}1\cdot0{,}8=80\ \mathrm{mV}`, why: "" },
    { q: "Napětí na součástce V_R", sym: "V_R|VR", unit: "mV", ans: 50, hint: "I·R.", tex: R`V_R=0{,}1\cdot0{,}5=50\ \mathrm{mV}`, why: "Na přívodech je větší napětí než na měřené součástce." },
    { q: "Jak to opravíš a co oprava nevyřeší?", a: R`<p><b>Kelvinovo zapojení</b>: dva vodiče vedou proud (force), další dva měří napětí přímo na součástce (sense). Vodiči sense neteče skoro žádný proud, takže na nich není úbytek.</p><p>Nezbaví tě odporu za místem, kde se sense připojí. Proto musí být co nejblíž pinu.</p><p><img src="../data/tpc/img/kelvin.jpg" alt="Dvouvodičové a Kelvinovo zapojení" style="max-width:100%;background:#fff"></p>` }
  ]
},
{
  id: "tpcB-6", num: "B6", kind: "Otázka", page: 98,
  title: "100 % pokrytí, a přesto vadný čip",
  task: "Test má 100 % pokrytí stuck-at. Proč může projít vadný čip?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p>Pokrytí se vztahuje k modelu, ne ke skutečným vadám. Stuck-at nevidí pomalé cesty, část můstků, stuck-open, zvýšený odběr ani analogové parametry. Doplní se at-speed scan (zpoždění), IDDQ (můstky a svody), MBIST (paměti) a parametrické testy. Každý další test stojí čas, takže se přidává podle toho, jaké vady se u dané technologie skutečně objevují.</p>` }]
},
{
  id: "tpcB-7", num: "B7", kind: "Cvičení", page: 98,
  title: "Práh vstupu EN",
  task: "Jak změříš práh vstupu EN a proč jsou prahy dva?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma:</b> LDO, zdroj na IN, AWG a voltmetr na EN, voltmetr a malá zátěž na OUT, FB spojené s OUT. Pomalá rampa EN nahoru a dolů, současně se ukládá EN a OUT. Práh je napětí EN v okamžiku, kdy výstup naskočí nebo spadne. Bere se průměr několika vzorků, protože je v signálu šum. Dva prahy znamenají hysterezi, která brání kmitání při šumu. Rychlá rampa by výsledek posunula o zpoždění regulátoru. EN nesmí nikdy plavat.</p><p><img src="../data/tpc/img/prah-en.jpg" alt="Zapojení pro měření prahu EN" style="max-width:100%;background:#fff"></p><p><img src="../data/tpc/img/prah-en-prubeh.jpg" alt="Rampa EN a odezva VOUT" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcB-8", num: "B8", kind: "Otázka", page: 99,
  title: "Testovací sestava ve výrobě",
  task: "Nakresli testovací sestavu ve výrobě. Které části se opotřebují a jak to poznáš?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p>ATE → load board → socket → DUT, handler podává a třídí kusy. U waferu místo toho probe card a prober. Opotřebuje se socket, jehly a relé. Roste přechodový odpor, takže přibývají chyby kontinuity a kusy, které při opakovaném testu projdou. Sleduje se podíl retestů, rozdíly mezi sity a měření známého kusu. Hardware se mění podle počtu kontaktů, ne až po poruše.</p><p><img src="../data/tpc/img/tester.jpg" alt="Tester, load board, socket a handler" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcB-9", num: "B9", kind: "Otázka", page: 99,
  title: "Test paměti v čipu",
  task: "Jak se testuje paměť v čipu a proč nestačí LBIST?",
  steps: [{ q: "Napiš a nakresli odpověď jako u zkoušky", a: R`<p><b>Schéma MBIST:</b> řadič → generátor adres, dat a řízení čtení/zápisu → paměť → komparátor → výsledek a vadná adresa. Používá se March test: průchod adresami oběma směry se čtením a zápisem. Najde zaseknuté buňky, chyby dekodéru i vliv sousedních buněk. Čas roste lineárně s velikostí. LBIST posílá náhodné vzory do logiky a konkrétní buňky systematicky neprojde. Komparátor navíc dá přesnou adresu, takže se vadný řádek dá nahradit záložním. MBIST obsah paměti zničí.</p><p><img src="../data/tpc/img/mbist.jpg" alt="Struktura MBIST" style="max-width:100%;background:#fff"></p>` }]
},
{
  id: "tpcB-10", num: "B10", kind: "Výpočet", page: 99,
  title: "Vyplatí se deska pro čtyři sity?",
  task: "Test trvá 3 s a výměna kusu 1 s. Se čtyřmi sity trvá test 3,9 s. Tester stojí 0,05 USD za sekundu, nová deska 20 000 USD. Vyplatí se?",
  given: ["t_1 = 3 s, výměna 1 s", "t_4 = 3,9 s", "0,05 USD/s", "deska 20 000 USD"],
  steps: [
    { q: "Cena testu jednoho kusu C_1 s jedním sitem", sym: "C_1|C1", unit: "USD", ans: 0.2, hint: "(Test + výměna) krát cena sekundy.", tex: R`C_1=(3+1)\cdot0{,}05=0{,}20\ \mathrm{USD}`, why: "" },
    { q: "Čas na jeden kus T_4 se čtyřmi sity", sym: "T_4|T4", unit: "s", ans: 1.225, hint: "Celý cyklus děleno čtyřmi.", tex: R`T_4=\frac{3{,}9+1}{4}=1{,}225\ \mathrm s`, why: "" },
    { q: "Cena testu jednoho kusu C_4 se čtyřmi sity", sym: "C_4|C4", unit: "USD", ans: 0.06125, hint: "T_4 krát cena sekundy.", tex: R`C_4=1{,}225\cdot0{,}05=0{,}061\ \mathrm{USD}`, why: "" },
    { q: "Počet kusů N, po kterém se deska zaplatí", sym: "N", unit: "", ans: 144144, tolAbs: 1500, hint: "Cena desky děleno úsporou na kus.", tex: R`N=\frac{20\,000}{0{,}20-0{,}06125}=\frac{20\,000}{0{,}139}\approx144\,000`, why: "U milionové série se vyplatí jasně, u desetitisíců kusů ne." },
    { q: "Co musí platit, aby se na výsledky dalo spolehnout?", a: R`<p>Sity musí dávat stejné výsledky a jeden vadný kus nesmí ovlivnit ostatní.</p>` }
  ]
}
].map(function (m) { m.src = "Vysvětlené přednášky"; return m; }));
})();
