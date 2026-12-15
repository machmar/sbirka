/* Teorie: 25 teoretických otázek (NAI_teorie_25_otazek.pdf), text beze změn. Každá otázka: n = název, q = zadání otázky,
   src = odkud ve skriptech, s = oddíly jako kroky Pochopit (t = nadpis, x = HTML/TeX). */
(function () {
const R = String.raw;
window.TEORIE = [

{ n: "Přesnost a preciznost", src: "kap. 3, str. 34–35",
  q: R`Co je přesný návrh? Definujte přesnost (accuracy) a preciznost (precision). Čím se preciznost vyjadřuje a jak se z ní stanoví limity parametru?`,
  s: [
    { t: "Přesný návrh", x: R`<p><b>Přesný návrh</b> = návrh bloku/parametru, jehož přesnost (rozptyl) lze efektivně ovlivnit <i>způsobem návrhu</i>. Absolutní hodnota rezistoru je dána technologickým rozptylem vrstvy (návrhem ji neovlivníme), ale <b>poměr</b> děliče ano: stejné segmenty, raději širší (vliv fotolitografie), i nejmenší rezistor z více segmentů (sérioparalelně), segmenty proložit.</p>` },
    { t: "Definice", x: R`<ul>
      <li><b>Přesnost (accuracy)</b> – těsnost shody mezi <b>střední hodnotou</b> parametru a <b>požadovanou (target)</b> hodnotou.</li>
      <li><b>Preciznost (precision)</b> – <b>rozptyl</b> parametru. Udává se jako nepreciznost pomocí <b>směrodatné odchylky σ</b>; menší preciznost = větší σ (větší rozptyl).</li>
      <li>Obvod může mít dobrou preciznost (úzká Gaussovka), ale špatnou přesnost (střed mimo cíl) – a naopak.</li></ul>` },
    { t: "Normální (Gaussovo) rozdělení", x: R`\[f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}\]
      <p>μ … střední hodnota (určuje přesnost), σ … směrodatná odchylka (určuje preciznost).</p>
      <p><b>Limity parametru</b> (min/max v katalogu) se stanovují zhruba jako <b>±4σ až ±4,5σ</b> od střední hodnoty (u BG reference v příkladu ±5σ → ±0,5 %, v datasheetu s rezervou ±1 %).</p>` }
  ] },

{ n: "Základní metoda chybových výpočtů", src: "kap. 3.1, str. 35–36",
  q: R`Vysvětlete základní „trik“ chybových výpočtů. Napište rozptyl napětí na rezistoru a rozptyl napětí $V_{BE}$, pokud má proud I rozptyl $\sigma_i$.`,
  s: [
    { t: "Princip", x: R`<p>Rozptyl definovaný směrodatnou odchylkou σ si představíme jako <b>malosignálovou „deltu“</b> vyhodnocovaného parametru. Veličinu zvětšíme o σ a sledujeme, o kolik se změní výsledek.</p>` },
    { t: "Proud I s rozptylem σ_i teče přesným rezistorem R", x: R`\[I_R=I+\sigma_i\quad\Rightarrow\quad V_R=(I+\sigma_i)R=I\cdot R+\sigma_i\cdot R\]\[\sigma_{V_R}=\sigma_i\cdot R\]` },
    { t: "Proud I s rozptylem σ_i teče diodově zapojeným tranzistorem", x: R`<p>Otázka: o kolik se změní $V_{BE}$, když proud vzroste z I na $I+\sigma_i$ (samotné $V_{BE}$ bez rozptylu)?</p>
      \[V_{BE}=V_T\ln\frac{I}{I_S},\qquad V'_{BE}=V_T\ln\frac{I+\sigma_i}{I_S}\]
      \[\sigma_{V_{BE}}=V_T\ln\frac{I+\sigma_i}{I_S}-V_T\ln\frac{I}{I_S}=V_T\ln\frac{I+\sigma_i}{I}\approx V_T\frac{\sigma_i}{I}\]
      <p>Jde vlastně o napětí $\Delta V_{BE}$ (princip $V_{PTAT}$).</p>
      <div class="mem"><b>Poznámka:</b> Metoda formálně předpokládá, že σ má polaritu (+), což u rozptylu nemá smysl. Přesto vede ke správným výsledkům a v praxi se používá.</div>` }
  ] },

{ n: "Chyba součtu, rozdílu, součinu a podílu", src: "kap. 3.2.1–3.2.4, str. 37–41",
  q: R`Napište vztahy pro chybu (rozptyl) součtu, rozdílu, součinu a podílu dvou nekorelovaných veličin. Kdy lze dílčí chybu zanedbat?`,
  s: [
    { t: "Metoda superpozice", x: R`<p><b>Metoda superpozice:</b> vliv každé dílčí (nekorelované) chyby se spočítá zvlášť (ostatní chyby = 0) a výsledky se <b>nekorelovaně sečtou</b> – odmocnina ze součtu čtverců.</p>` },
    { t: "Součet a rozdíl (I_0 = I_1 ± I_2)", x: R`\[\sigma_0=\sqrt{\sigma_1^2+\sigma_2^2}\]<p>Rozdíl se počítá stejně jako součet – u rozptylu nemá smysl uvažovat polaritu.</p>` },
    { t: "Součin (V_o = A · V_r)", x: R`\[V_{o1}=V_r(A+\sigma_A)=V_rA+V_r\sigma_A,\qquad V_{o2}=(V_r+\sigma_{V_r})A=V_rA+\sigma_{V_r}A\]
      \[\sigma_{V_o}=\sqrt{(V_r\sigma_A)^2+(A\sigma_{V_r})^2}\quad\Rightarrow\quad\frac{\sigma_{V_o}}{V_o}=\sqrt{\left(\frac{\sigma_{V_r}}{V_r}\right)^2+\left(\frac{\sigma_A}{A}\right)^2}\]` },
    { t: "Podíl (I_O = V_r / R)", x: R`<p>Zlomek se vynásobí $(R-\sigma_R)/(R-\sigma_R)$ a protože $\sigma_R$ je mnohem menší než R, člen $\sigma_R^2$ se zanedbá:</p>
      \[I_{O1}=\frac{V_r}{R+\sigma_R}\cdot\frac{R-\sigma_R}{R-\sigma_R}\approx\frac{V_r}{R}-\frac{V_r}{R}\frac{\sigma_R}{R},\qquad\frac{\sigma_I}{I_O}=\sqrt{\left(\frac{\sigma_R}{R}\right)^2+\left(\frac{\sigma_V}{V_r}\right)^2}\]
      <p>→ <b>Relativní chyba součinu i podílu</b> = nekorelovaný součet relativních chyb jednotlivých složek.</p>` },
    { t: "Pravidlo „poloviny“", x: R`\[x_1=1,\ x_2=0{,}5:\quad x_0=\sqrt{1^2+0{,}5^2}=1{,}12\approx x_1\]
      <p>Je-li dílčí chyba <b>menší než 1/2 největší</b> chyby, zvýší výsledek jen asi o 10 % a lze ji <b>zanedbat</b>.</p>` }
  ] },

{ n: "Malosignálová analýza pomocí parciální derivace", src: "kap. 3.2.5, str. 42–43",
  q: R`Popište výpočet rozptylu pomocí (parciální) derivace. Odvoďte rozptyl proudu I = V/R, mají-li V i R rozptyl.`,
  s: [
    { t: "Derivace jako tečna", x: R`<p>Nelineární funkci linearizujeme v okolí pracovního bodu – derivace = směrnice tečny. Rozptyl parametru p se přes tečnu promítne do rozptylu výstupní veličiny:</p>
      \[\frac{df(p)}{dp}=\frac{\sigma_{V_p}}{\sigma_p}\quad\Rightarrow\quad\sigma_{V_p}=\frac{df(p)}{dp}\,\sigma_p\]
      <p>Pro více proměnných se kombinuje se superpozicí: vliv každé veličiny přes <b>parciální derivaci</b> (ostatní = konstanty, nulový rozptyl), pak nekorelovaný součet.</p>
      \[y=f(a,b,c):\quad\sigma_{ya}=\frac{\partial f}{\partial a}\sigma_a,\quad\sigma_{yb}=\frac{\partial f}{\partial b}\sigma_b,\quad\sigma_{yc}=\frac{\partial f}{\partial c}\sigma_c\]
      \[\sigma_y=\sqrt{\sigma_{ya}^2+\sigma_{yb}^2+\sigma_{yc}^2}\]` },
    { t: "Příklad – Ohmův zákon I = V/R", x: R`\[\frac{\partial I}{\partial V}=\frac{1}{R}\Rightarrow\sigma_{IV}=\frac{\sigma_V}{R},\qquad\frac{\partial I}{\partial R}=-\frac{V}{R^2}\Rightarrow\sigma_{Ir}=\frac{V}{R^2}\sigma_r\]
      \[\sigma_I=\sqrt{\left(\frac{\sigma_V}{R}\right)^2+\left(\frac{V}{R^2}\sigma_r\right)^2}=\frac{V}{R}\sqrt{\left(\frac{\sigma_V}{V}\right)^2+\left(\frac{\sigma_r}{R}\right)^2}\]
      <p>Výsledek je stejný jako pro chybu podílu. Metoda se hodí tam, kde nestačí jednoduché vzorce pro součet/součin/rozdíl/podíl.</p>` }
  ] },

{ n: "Základní koncept přesného návrhu (dvojstupňový OZ)", src: "kap. 3.3 a 3.6.3, str. 43–45, 62–65",
  q: R`Vysvětlete základní koncept přesného návrhu na dvojstupňovém OZ. Jak se offset 2. stupně projeví na vstupu a jaký musí být zisk $A_1$?`,
  s: [
    { t: "Koncept", x: R`<p>Přesnost OZ je dána hlavně rozptylem vstupního offsetu $\sigma_{V_{os}}$. OZ jako sledovač: 1. stupeň zisk $A_1$ (přesný), 2. stupeň „téměř nekonečný“ zisk $A_2$ a offset $\sigma_{V_{os2}}$. Po uzavření ZV se systém ustálí tak, že 1. stupeň generuje na výstupu $-\sigma_{V_{os2}}$ – to je možné jen tehdy, je-li na jeho vstupu napětí:</p>
      \[V_{in1}=\frac{\sigma_{V_{os2}}}{A_1}\]
      <p>→ Stačí navrhnout dostatečně <b>přesný první stupeň</b>; ten chybu dalšího stupně převede na vstup podělenou svým ziskem.</p>
      \[\sigma_{V_{os}}=\sqrt{\sigma_{V_{os1}}^2+\left(\frac{\sigma_{V_{os2}}}{A_1}\right)^2}\]` },
    { t: "Podmínka zanedbání offsetu 2. stupně", x: R`\[\frac{\sigma_{V_{os2}}}{A_1}\le\frac{\sigma_{V_{os1}}}{2}\ \Rightarrow\ A_1\ge2\frac{\sigma_{V_{os2}}}{\sigma_{V_{os1}}},\qquad\sigma_{V_{os}}\approx1{,}12\,\sigma_{V_{os1}}\approx\sigma_{V_{os1}}\]` },
    { t: "Typický 1. stupeň: bipolární diferenciální stupeň s odporovou zátěží", x: R`\[g_{m1}=\frac{I_{SS}}{2V_T},\qquad A_1=g_{m1}R=\frac{I_{SS}R}{2V_T}\ \Rightarrow\ R=\frac{2A_1V_T}{I_{SS}}\]
      <ul><li>Je to nejpřesnější běžný zesilovací blok → určuje architekturu přesných OZ (při MOS konstrukci rozhoduje souběh tranzistorů 1. stupně).</li>
      <li>Zisk $A_1$ volit jen tak velký, jak je nutné – vyšší zisk zhoršuje <b>stabilitu</b>.</li>
      <li>Nevýhoda NPN vstupu: poměrně velký vstupní (bázový) proud.</li></ul>` }
  ] },

{ n: "Offset diferenciálního stupně s aktivní zátěží", src: "kap. 3.3, str. 45–47",
  q: R`Diferenciální stupeň s aktivní zátěží, jediný chybový faktor je chyba $\sigma_I$ proudového zrcadla. Odvoďte jemu odpovídající offset $\sigma_{V_{os}}$.`,
  s: [
    { t: "Odvození", x: R`<p>Předpoklad: NMOS dif. stupeň s PMOS zrcadlem; do vstupu zrcadla teče $I_C$, z výstupu vytéká $I_C+\sigma_I$. Vše ostatní ideální (dokonalý souběh dif. páru, nekonečné výstupní odpory → $r_d=\infty$, zisk $A=g_m\cdot r_d=\infty$).</p>
      <ul><li>Vstupy na stejném potenciálu, výstup nakrátko → z výstupu teče proud $\boldsymbol{\sigma_I}$.</li>
      <li>Výstup naprázdno → $V_o=r_d\cdot\sigma_I\to\infty$ (omezeno napájením).</li>
      <li>Zapojení jako sledovač (s bufferem): ZV se ustálí tak, že výstupní proud je nulový → dif. stupeň musí vygenerovat $\boldsymbol{-\sigma_I}$.</li></ul>
      <p>Pro výstupní proud diferenciálního stupně s aktivní zátěží platí:</p>
      \[\Delta I_O=g_m\cdot\Delta V_i\]
      <p>Napětí mezi vstupy, které vygeneruje proud $-\sigma_I$, je hledaný offset:</p>
      \[\sigma_{V_{os}}=\frac{\sigma_I}{g_m}\]` },
    { t: "Kde se to používá", x: R`<ul><li>návrh přesných dif. stupňů (chyba aktivní zátěže převedená na vstup),</li>
      <li>BG reference Brokaw: $\sigma_{V_{ref}}=\sigma_I/g_m$ ($g_m$ BG buňky je malé → chyba zrcadla dominuje),</li>
      <li>hystereze komparátoru: $V_{ih}=I_D/g_m$.</li></ul>
      <div class="mem">Čím větší $g_m$ dif. stupně, tím lépe „potlačí“ chybu zrcadla aktivní zátěže.</div>` }
  ] },

{ n: "Souběh bipolárních tranzistorů", src: "kap. 3.4, str. 48–51",
  q: R`Jak se z nesouběhu kolektorových proudů určí nesouběh $\sigma_{\Delta V_{be}}$? Jaký je offset bipolárního diferenciálního stupně?`,
  s: [
    { t: "Nesouběh σ_{ΔVBE}", x: R`<p>Ze změřené odchylky $\sigma_I$ rozdílu proudů $I_1$, $I_2$ dvou identických tranzistorů (stejné $V_{BE}$):</p>
      \[I_2=I_1+\sigma_I\ \Rightarrow\ \frac{I_2}{I_1}=1+\frac{\sigma_I}{I_1}=1+\sigma_{I1/I2},\qquad\sigma_{I1/I2}=\frac{\sigma_I}{I_1}\]
      <p>O kolik musíme zvětšit $V_{BE}$ Q1, aby $I_1=I_2$:</p>
      \[\sigma_{\Delta V_{BE}}=V_T\ln\frac{I_2}{I_1}=V_T\ln\left(1+\sigma_{I1/I2}\right)\approx V_T\,\sigma_{I1/I2}\]
      <p>Totéž přes transkonduktanci:</p>
      \[g_m=\frac{I_C}{V_T}=\frac{\sigma_I}{\sigma_{\Delta V_{BE}}}\ \Rightarrow\ \sigma_{\Delta V_{BE}}=\frac{\sigma_I}{g_m}=\frac{\sigma_IV_T}{I_C}=\sigma_{I1/I2}V_T\]` },
    { t: "Offset elementárního (bipolárního) OZ", x: R`\[\sigma_{V_{OS}}=\frac{\sigma_I}{g_m}=\frac{\sigma_{I1/I2}\frac{I_{SS}}{2}}{I_{SS}}\cdot n\cdot2V_T,\qquad\sigma_{V_{OSr}}=nV_T\ln(1+\sigma_r)\]
      \[\sigma_{V_{OS}}^{celk}=\sqrt{\sigma_{V_{OS}}^2+\sigma_{V_{OSr}}^2}\approx\sigma_{V_{OS}}\]
      <ul><li>$\sigma_{\Delta V_{be}}$ téměř <b>nezávisí na kolektorovém proudu</b> (ani při různých proudech tranzistory) – je dané technologií.</li>
      <li>Vliv nesouběhu zatěžovacích rezistorů je zanedbatelný.</li>
      <li>V I3T80 je emisní koeficient n ≈ 1,05 ($I_C=I_S\cdot e^{V_{BE}/(n\cdot V_T)}$) → vypočtené hodnoty násobit n.</li></ul>` }
  ] },

{ n: "Souběh MOS tranzistorů", src: "kap. 3.5, str. 51–53",
  q: R`Jak se určí nesouběh $\sigma_{\Delta V_{gs}}$ dvou MOS tranzistorů a offset elementárního MOS diferenciálního stupně (včetně vlivu rezistorů)?`,
  s: [
    { t: "Nesouběh σ_{ΔVGS}", x: R`<p>Ze změřeného nesouběhu poměru proudů $\sigma_{I1/I2}$ se určí chyba proudu a ta se převede přes $g_m$:</p>
      \[\sigma_I=\sigma_{I1/I2}\cdot I_1,\qquad\sigma_{\Delta V_{GS}}=\frac{\sigma_I}{g_m}\]
      <p>Silná inverze:</p>
      \[g_m=\sqrt{2k_p\frac{W}{L}I_D}\]` },
    { t: "Offset elementárního OZ (MOS dif. stupeň s odporovou zátěží)", x: R`\[\sigma_{V_{OS}}=\frac{\sigma_I}{g_m},\qquad\sigma_{V_{OSr}}=\frac{\sigma_{ri}}{g_m}=\frac{\sigma_r\cdot\frac{I_{SS}}{2}}{g_m}\]
      \[\sigma_{V_{OS}}^{celk}=\sqrt{\sigma_{V_{OS}}^2+\sigma_{V_{OSr}}^2}\]
      <p>Chybu nesouběhu rezistorů $\sigma_r$ (relativní) je nutné vynásobit proudem tekoucím rezistorem ($I_{SS}/2$), aby vznikla chyba proudu $\sigma_{ri}$. Vliv rezistorů je téměř zanedbatelný (v příkladu 0,43 mV vs. 0,14 mV → 0,45 mV).</p>
      <ul><li>Pro PMOS se postupuje stejně.</li>
      <li>Souběh lze přímo měřit zapojením, kde se měří rozdíl $V_{GS}$ při stejných proudech ($\Delta V_{GS}$) – výsledek odpovídá výpočtu.</li>
      <li>$k_p=\mu C_{ox}$ – transkonduktanční parametr (technologie).</li></ul>` }
  ] },

{ n: "Přesnost MOS proudového zrcadla – vliv W a L", src: "kap. 3.5.1, str. 54–57",
  q: R`Jak ovlivňují délka L a šířka W hradla přesnost (souběh) MOS proudového zrcadla? Jaké jsou nevýhody?`,
  s: [
    { t: "Vliv W a L", x: R`<p>Souběh MOS tranzistorů je tím lepší, čím je <b>větší odstup $V_{GS}$ od prahového napětí $V_{TH}$</b> (overdrive).</p>
      <ul><li><b>Délka L</b> – prodloužení L zvětší $V_{GS}-V_{TH}$ pro daný proud → <b>výrazně lepší souběh</b> (NMOS: L = 1 µm → $\sigma_{Io}$ ≈ 176 nA, L = 50 µm → 6 nA).</li>
      <li><b>Šířka W</b> – má na souběh také pozitivní vliv, ale <b>jen velmi malý</b>; hlavně <b>snižuje $V_{GS}$</b> pro daný proud (důležité pro nízkonapěťový design).</li>
      <li><b>W i L současně</b> (stejné W/L, tj. stejné $V_{GS}$) – rozptyl klesá s plochou: σ ~ 1/√(W·L) (c 10× → σ 10× menší).</li></ul>
      \[\sigma_{I_o}\ \propto\ \frac{1}{\sqrt{W\cdot L}}\qquad(\text{při stejném }V_{GS}-V_{TH})\]` },
    { t: "Nevýhody dlouhých kanálů", x: R`<ul><li>vyšší $V_{GS}$ → problém s napěťovým prostorem (headroom),</li>
      <li>větší plocha čipu (a parazitní kapacity),</li>
      <li>u diferenciálního páru: delší kanál → <b>nižší $g_m$</b> (silná inverze) → horší potlačení chyby aktivní zátěže (nutná iterace).</li>
      <li>PMOS mají v příkladech menší $\sigma_{Io}$ než NMOS, ale vyšší $V_{GS}$.</li></ul>
      <div class="mem">Praktické použití: aktivní zátěž se navrhuje tak, aby její chyba byla menší než polovina chyby dif. páru – délka L se odečte z tabulek $\sigma_{Io}(L)$.</div>` }
  ] },

{ n: "Postup návrhu přesného diferenciálního stupně s aktivní zátěží", src: "kap. 3.6.1–3.6.2, str. 58–61",
  q: R`Popište postup návrhu přesného NPN dif. stupně s PMOS aktivní zátěží a PMOS dif. stupně s NMOS aktivní zátěží a výpočet jejich offsetu.`,
  s: [
    { t: "a) NPN diferenciální stupeň + PMOS aktivní zátěž", x: R`<ul><li>Nesouběh $\sigma_{\Delta V_{be}}$ NPN je daný technologií a určuje <b>minimální offset</b>; úkol: všechny ostatní příspěvky zanedbatelné.</li>
      <li>Chyba proudu páru: $\sigma_I=\sigma_{I1/I2}\cdot I_1$.</li>
      <li>Chyba zátěže musí být $\sigma_{Iop}<\sigma_I/2$ → z tabulky $\sigma_{Io}(L)$ zvolit délku kanálu zátěže.</li></ul>
      \[\sigma_{Ic}=\sqrt{\sigma_I^2+\sigma_{Iop}^2},\qquad\sigma_{V_{os}}=\frac{\sigma_{Ic}}{g_m}=\frac{\sigma_{Ic}}{I_{SS}}\cdot2nV_T\]` },
    { t: "b) PMOS diferenciální stupeň + NMOS aktivní zátěž", x: R`<ul><li>Přesnost = souběh vlastního páru + souběh zrcadla zátěže. <b>Konflikt:</b> delší kanál páru zlepší souběh, ale sníží $g_m$ → horší eliminace chyby zátěže → iterace / optimalizátor.</li>
      <li>Postup: zvolit přijatelné $\sigma_{V_{os}}$ páru (s rezervou, např. 1,2 mV pro požadavek 1,5 mV) → z tabulky délka L páru.</li>
      <li>Offset páru převést na chybu proudu, pak zátěž: $\sigma_{Ion}<\sigma_I/2$ → délka L zátěže z tabulky.</li></ul>
      \[g_m=\sqrt{I_{SS}\,k_p\frac{W}{L}},\qquad\sigma_I=g_m\,\sigma_{V_{os}},\qquad\sigma_{Ion}<\frac{\sigma_I}{2}\]
      \[\sigma_{Ic}=\sqrt{\sigma_I^2+\sigma_{Ion}^2},\qquad\sigma_{V_{os}}=\frac{\sigma_{Ic}}{g_m}\]
      <div class="mem">Pozn.: $g_m$ dif. stupně s proudem $I_{SS}$ = $g_m$ jednoho tranzistoru s proudem $I_{SS}/2$: $\sqrt{2\cdot(I_{SS}/2)\cdot k_p\cdot W/L}=\sqrt{I_{SS}\cdot k_p\cdot W/L}$.</div>` }
  ] },

{ n: "BG reference Brokaw – transkonduktance a kmitočtové charakteristiky", src: "kap. 3.7–3.7.1, str. 66–69",
  q: R`Odvoďte transkonduktanci $g_m$ BG buňky typu Brokaw a z ní $A_0$, $f_0$, $f_T$. Proč je $g_m$ dáno rozdílem transkonduktancí?`,
  s: [
    { t: "Transkonduktance BG buňky", x: R`\[I_1=I_2=I_{PTAT}=V_T\frac{\ln N}{R_1},\qquad V_{BG}=V_{BE}+V_{R2}=V_{BE}+2\frac{R_2}{R_1}V_T\ln N\]
      <p>Linearizovaný model: tranzistory Q0, Q1 nahradíme zdrojem napětí + emitorovým odporem (při stejném proudu je $r_e$ stejné i při různé ploše):</p>
      \[r_e=\frac{V_T}{I}=\frac{R_1}{\ln N}\]
      <p>Celková transkonduktance G = převrácená hodnota celkového odporu ($dI_t=G\cdot dV_{in}$):</p>
      \[G=\frac{1}{R_2+\frac{(r_e+R_1)\,r_e}{2r_e+R_1}}=\frac{2r_e+R_1}{R_2R_1+r_e(R_1+2R_2)+r_e^2}\]
      \[g_{m0}=\frac{G\,r_e}{2r_e+R_1},\qquad g_{m1}=\frac{G(r_e+R_1)}{2r_e+R_1},\qquad g_m=g_{m1}-g_{m0}=\frac{1}{R_2+r_e\left(1+\frac{2R_2}{R_1}\right)+\frac{r_e^2}{R_1}}\]
      <p><b>Proč rozdíl:</b> se změnou $V_{in}$ se proudy $I_1$ i $I_2$ mění <b>stejným směrem</b> (oba rostou/klesají) – na rozdíl od dif. stupně, kde jeden roste a druhý klesá (tam se transkonduktance sčítají). Člen $r_e^2/R_1$ lze většinou zanedbat. $g_m$ BG buňky je &gt;20× menší než u dif. stupně se stejným proudem.</p>` },
    { t: "Kmitočtové charakteristiky (rozpojená smyčka V_ref → V_in)", x: R`\[A_0=g_m\,r_d,\qquad f_0=\frac{1}{2\pi r_dC},\qquad f_T=A_0\,f_0=\frac{g_m}{2\pi C}\]
      <p>Chyba přenosu aktivní zátěže → $\sigma_{V_{ref}}=\sigma_I/g_m$ ($\sigma_{I^*}=\sigma_I=g_m\cdot\sigma_{V_{ref}}$).</p>` }
  ] },

{ n: "Přesná BG reference – výpočet rozptylu σV_ref", src: "kap. 3.7.2, str. 70–72",
  q: R`Jaká je „ideální“ přesnost BG reference? Vyjmenujte chybové příspěvky, napište výpočet $\sigma_{V_{ref}}$ a jak ho zlepšit.`,
  s: [
    { t: "Chybová analýza", x: R`<p>Podstata přesného návrhu = chybová analýza: spočítat vliv všech příspěvků a optimalizovat ty, které návrh ovlivní.</p>` },
    { t: "Ideální (teoretická) přesnost – dána procesem, návrhem neovlivnitelná", x: R`\[\sigma_{Ip}=\sigma_{rp},\qquad\sigma_{V_{beR}}=V_T\ln(1+\sigma_{Ip}),\qquad\sigma_{V_{bgi}}=\sqrt{\sigma_{V_{be}}^2+\sigma_{V_{beR}}^2}\]
      <p>$\sigma_{V_{be}}$ – rozptyl vlastního $V_{BE}$ Q1; $\sigma_{rp}$ – relativní rozptyl odporové vrstvy R1 (určuje $I_{PTAT}$). Za rozumnou cenu lze dosáhnout přesnosti o <b>30–50 % horší</b> než ideální.</p>` },
    { t: "Další příspěvky", x: R`\[\sigma_{Iazo}=\frac{\sigma_{Iaz}}{g_m}\qquad(\text{chyba přenosu zrcadla aktivní zátěže})\]
      \[V_{ref}=V_{BE}+2r\,\Delta V_{BE},\quad r=\frac{R_2}{R_1}:\qquad\sigma_{\Delta V_{ber}}=2r\Delta V_{BE}\sqrt{\left(\frac{\sigma_r}{r}\right)^2+\left(\frac{\sigma_{\Delta V_{be}}}{\Delta V_{BE}}\right)^2}\]
      \[\sigma_{V_{ref}}=\sqrt{\sigma_{V_{be}}^2+\sigma_{V_{beR}}^2+\sigma_{Iazo}^2+\sigma_{\Delta V_{ber}}^2}\]` },
    { t: "Optimalizace", x: R`<ul><li>Dominuje $\boldsymbol{\sigma_{Iazo}}$ – kvůli nízké $g_m$ BG buňky (&gt;20× menší než dif. stupeň se stejným $I_{SS}$).</li>
      <li>Řešení: <b>co nejdelší kanály aktivní zátěže</b> (M9, M10; L = 20 µm) → $\sigma_{Iaz}$ 16,9 → 5,15 nA, $\sigma_{V_{ref}}$ 2,33 → 1,29 mV. Nevýhoda: vyšší $V_{GS}$ (napěťový prostor).</li>
      <li>±5$\sigma_{V_{ref}}$ ≈ ±0,5 % → datasheet ±1 % bez trimování. (V I3T80 přesná BG bez trimu nejde – špatný souběh NPN.)</li></ul>` }
  ] },

{ n: "Návrh BG buňky (řídicí blok SMPS)", src: "kap. 2.1.1, str. 13–14",
  q: R`Popište BG buňku a odvoďte $\Delta V_{BE}$, $R_0$ a podmínku nulového teplotního koeficientu (velikost $R_1$).`,
  s: [
    { t: "BG buňka", x: R`<p>Dvojice NPN Q0, Q1 s poměrem emitorových ploch <b>4:1</b>, proudové zrcadlo M0, M1 s poměrem <b>1:2</b> → poměr emitorových proudových hustot <b>N = 8</b>. Poměr zrcadla 1:2 se používá, aby bylo potřeba co nejméně (plošně velkých) bipolárních tranzistorů.</p>
      \[\Delta V_{BE}=V_T\ln N,\qquad R_0=\frac{\Delta V_{BE}}{I_{PTAT}}=\frac{V_T\ln N}{I_{PTAT}}\]
      <p>Teplotní koeficient $\Delta V_{BE}$ (PTAT, kladný):</p>
      \[TC_{\Delta V_{BE}}=\frac{d(V_T\ln N)}{dT}=\frac{d\left(\frac{kT}{q}\ln N\right)}{dT}=\frac{k}{q}\ln N\quad(\approx179\ \mu V/K\ \text{pro}\ N=8)\]
      <p>Rezistorem $R_1$ teče $I_{PTAT}+2I_{PTAT}=3I_{PTAT}$, proto činitel 3. Nulový TC výstupního napětí:</p>
      \[TC_{V_{REF}}=TC_{V_{BE1}}+3\frac{R_1}{R_0}TC_{\Delta V_{BE}}=0\ \Rightarrow\ R_1=-\frac{TC_{V_{BE1}}}{3\,TC_{\Delta V_{BE}}}R_0\]
      <p>($TC_{V_{be}}$ ≈ −2 mV/K.) $V_{REF}$ ≈ 1,25 V (bandgap).</p>` },
    { t: "Funkce zpětné vazby", x: R`<p>Smyčka M2, Q2, Q5, Q3 a dělič R3–R6 drží na bázích Q0, Q1 ≈ 1,25 V; poměr R3–R6 nastavuje ref_1V, ref_2V5 a vnitřní napájení $V_d$. Zvýší-li se napětí na R3 → báze Q0/Q1 výš → $I_C$(Q1) vzroste víc než $I_C$(Q0) (R0 v emitoru Q1) → klesne gate M2 → M2 a Q2 víc vedou → kolektor Q2 klesne → přes Q5, Q3 klesne napětí na R3 → návrat do pracovního bodu. Kompenzace kapacitou C0.</p>` }
  ] },

{ n: "Podpůrné obvody BG reference: zdroj I_i, kompenzace bázových proudů, start", src: "kap. 2.1.1–2.1.2, 2.1.5, str. 15–16, 21",
  q: R`Vysvětlete funkci proudového zdroje $I_i$, kompenzace bázových proudů a startovacího tranzistoru v BG referenci.`,
  s: [
    { t: "Proudový zdroj I_i (Q8, Q9, R7) – potlačení vlivu V_cc", x: R`\[V_{BE}=V_T\ln\frac{I}{I_S},\qquad I_i=\frac{V_{BE8}}{R_7},\qquad R_8=\frac{V_{cc}-2V_{BE}}{I_b}\]
      <p>Změna $V_{cc}$ změní $I_b$, ale $I_i$ se téměř nezmění ($V_{BE}$ závisí na proudu jen logaritmicky). R7 se volí se <b>záporným TC</b> odporu → kompenzuje záporný TC $V_{BE8}$.</p>` },
    { t: "Kompenzace bázových proudů", x: R`<p>Bázové proudy Q0, Q1 tečou přes R3, R4 a ovlivňují ref_2V5 a $V_d$ (hlavně při velkých R a nízké β). Kompenzace:</p>
      <ul><li>M3 kopíruje proud M0 → Q10 (v souběhu s Q0, Q1) má stejný $I_C$ i $I_B$ jako Q0.</li>
      <li>Bázový proud Q10 se zrcadlem M5, M6 <b>násobí 3×</b> (Q0 má 1×, Q1 má 2× proud) a přivádí do bází Q0, Q1.</li>
      <li><b>Nevhodné pro nízké napětí:</b> $V_{CE}$(Q10) = $V_{BE}$(Q10) + $V_{GS}$(M4) ≈ 1,7 V + rezerva pro saturaci M3.</li></ul>
      \[\sum I_B\approx3\,I_{B(Q10)}\]` },
    { t: "Startovací tranzistor Q14", x: R`<p>Bez něj může BG zůstat v nežádoucím stavu s <b>nulovým proudem</b> buňkou. Po zapnutí je na bázi Q14 napětí $2V_{BE}$, na emitoru (= báze Q0, Q1) $V_{BE}$ → reference naběhne do správného stavu.</p>` },
    { t: "Výstup pbias", x: R`<p>Nastaven teplotně nezávislým $I_{REF}$; proud do diody M29 je veden přes zrcadlo M27, M28, aby se omezilo zpětné rušení z oscilátoru.</p>` }
  ] },

{ n: "Teplotně nezávislý proud I_REF", src: "kap. 2.1.3, str. 17–18",
  q: R`Jak se generuje teplotně nezávislý proud $I_{REF}$ pro oscilátor? Odvoďte podmínku nulového TC a velikost $R_9$.`,
  s: [
    { t: "Podmínka nulového TC", x: R`<p>Jednoduchý referenční zdroj proudu: NPN Q12 a rezistor R9 s <b>kladným</b> $TC_R$. Na R9 je napětí $V_R=V_{REF}-V_{BE}$.</p>
      \[I_{REF}=\frac{V_{R0}+TC_{V_R}\Delta T}{R_0(1+TC_R\Delta T)}=\frac{V_{R0}\left(1+\frac{TC_{V_R}}{V_{R0}}\Delta T\right)}{R_0(1+TC_R\Delta T)}\]
      <p>$I_{REF}$ má nulový TC, pokud se relativní TC napětí a odporu rovnají:</p>
      \[TC_R=\frac{TC_{V_R}}{V_{R0}}\quad\Rightarrow\quad V_{R0}=\frac{TC_{V_R}}{TC_R}\]
      <p>$V_{REF}$ má nulový TC, takže TC napětí na rezistoru je TC $V_{BE}$ s opačným znaménkem:</p>
      \[TC_{V_R}=TC_{V_{REF}}-TC_{V_{BE}}=-TC_{V_{BE}}\ \Rightarrow\ V_R=-\frac{TC_{V_{BE}}}{TC_R}\]
      \[V_{REF}=V_R+V_{BE}\qquad(\text{např. }0{,}46+0{,}65=1{,}11\ V)\]
      <p>$V_{REF}$ se nastaví odbočkou R5a/R5b ve zpětnovazebním děliči BG reference.</p>` },
    { t: "Velikost R9", x: R`<p>Q11 a Q12 jsou totožné, v souběhu a teče jimi stejný proud → rezistorem R9 teče <b>2·$I_{REF}$</b>:</p>
      \[R_9=\frac{V_R}{2\,I_{REF}}\]
      <p>Kompenzace bázových proudů (Q11, Q13, M7, M8): kompenzační proud ($I_B$ Q13) se násobí <b>2×</b>, protože se kompenzují báze Q11 i Q12.</p>` }
  ] },

{ n: "Oscilátor, V→I převodník a trimování kmitočtu", src: "kap. 2.1.4, 2.2–2.2.2, str. 18–25",
  q: R`Popište princip oscilátoru se střídou 80 %, řízení kmitočtu napětím FB (V→I převodník, limitace) a trimovací systém.`,
  s: [
    { t: "Perioda", x: R`\[T=\frac{V_r\cdot C}{I_f}\]
      <p>Perioda = nabití kapacity C proudem $I_f$ na napětí $V_r$. Teoreticky lze ladit kterýkoli parametr, v praxi se <b>trimuje proud $I_{OSC}$</b>.</p>` },
    { t: "Princip a střída 80 %", x: R`<p>Komparátory porovnávají napětí na C1 a C2 s ref_2V5 a přepínají RS klopný obvod; ten střídavě zkratuje (vybíjí) jeden kondenzátor (M7/M8), zatímco se druhý nabíjí. C1 = C1a + C1b (2C) se nabíjí proudem $I_{OSC}$, <b>poloviční C2 dvojnásobným proudem</b> 2$I_{OSC}$:</p>
      \[t_{on}=\frac{V_r\,2C}{I},\qquad t_{off}=\frac{V_r\,C}{2I}=\frac{t_{on}}{4}\ \Rightarrow\ DC=\frac{t_{on}}{t_{on}+t_{off}}=\frac{4}{5}=80\,\%\]` },
    { t: "V→I převodník (OTA s aktivní zátěží + zavedený offset)", x: R`\[I_f=\frac{V_{fb}-V_{os}}{R_{set}}\quad(V_{fb}>V_{os}),\qquad V_{os}=R_o\cdot I_{pbias}=1{,}25\ V\]
      <p>$I_f$ se přičítá k $I_{OSC}$, kmitočet je úměrný proudu. Pro $V_{fb}\lt V_{os}$ je M0 zavřený, smyčka rozpojená, $I_f$ = 0. Nad 2,5 V kmitočet neroste – <b>napěťová limitace</b> „elektronickou Zenerovou diodou“ (jednoduchý OZ s M5 a $R_l$, kompenzace C1): $V_{Rl}=V_{FB}-V_{ref\_2V5}$. $R_{fb}$ určuje vstupní impedanci pinu FB.</p>` },
    { t: "Trimování I_OSC", x: R`<ul><li>$I_{REF}$ do zrcadla 30:30 (segmenty); k výstupu lze připnout tranzistory s 1, 2 a 4 segmenty → poměr 30:30 až 37:30 (1,23:1) → kmitočet ±11,5 %.</li>
      <li>Každý segment přepíná diferenciální pár (např. M16/M21) buď do $V_d$, nebo do výstupu I_osc; úroveň přepnutí nastaví MOS diody M11, M12.</li>
      <li>MSB je invertovaný → netrimovaný kus je <b>uprostřed trimovacího rozsahu</b> (symetrický rozsah kolem cíle).</li></ul>` }
  ] },

{ n: "Komparátory – rychlost, hystereze, výstupní invertor", src: "kap. 2.2.3, 2.3.1, 2.3.4, str. 26–28, 31",
  q: R`Jak se nastavuje rychlost komparátoru? Jak je realizována a vypočtena hystereze chybového komparátoru? Proč komparátor UVLO nemá výstupní invertor?`,
  s: [
    { t: "Komparátor pro oscilátor", x: R`<ul><li>Rychlost roste s proudem dif. stupně M0, M1 – přidáním segmentů m tranzistoru M6 (zdroj proudu).</li>
      <li><b>Výstupní invertor</b> (M9, M10) zajistí <b>nízkou výstupní impedanci</b> v úrovni H i L.</li>
      <li>Komparátor je rychlejší, je-li výstupem dif. stupně <b>drain tranzistoru, na jehož gate je sledovaný signál</b> (zde M0).</li></ul>` },
    { t: "Chybový komparátor s hysterezí", x: R`<p>Hystereze zpětnou vazbou: po překlopení se segment M9 spínačem M10 připojí paralelně k M3 aktivní zátěže → změní se poměr zrcadla (4:3) a vznikne offset; napětí musí klesnout pod 1 V − $V_{ih}$, aby výstup překlopil zpět. Velikost hystereze nastaví šířka (počet segmentů) M9.</p>
      \[g_m=\sqrt{I_{SS}\,k_p\frac{W}{L}}\]
      \[I_D=\frac{I_{SS}}{2}\cdot\frac{4}{3}-\frac{I_{SS}}{2}=\frac{I_{SS}}{6},\qquad V_{ih}=\frac{I_D}{g_m}\]
      <p>($I_D$ = proud, který by tekl do výstupu zkratované aktivní zátěže při stejných vstupech – stejný princip jako $\sigma_{V_{os}}=\sigma_I/g_m$.) Pracovní proud (rychlost) se nastaví segmenty M4, M5.</p>` },
    { t: "Komparátor pro UVLO – bez výstupního invertoru", x: R`<p>Výstup cmp_uvloL se při $V_{cc}$ &lt; 8 V stahuje tranzistorem M1 k zemi. S invertorem na výstupu (PMOS sepnutý v úrovni H) by přes PMOS a M1 tekl <b>velký proud</b>. Bez invertoru teče jen malý proud daný zdrojem M6 (2,5 µA).</p>` }
  ] },

{ n: "Generátor signálu nuv a systém UVLO", src: "kap. 2.3.2–2.3.3, str. 28–31",
  q: R`Popište funkci generátoru nuv a systému UVLO. Napište vztahy pro rozhodovací úrovně $V_{ccr}$, $V_{ccH}$, $V_{ccL}$ a návrh děliče.`,
  s: [
    { t: "Generátor nuv", x: R`<p>Nastaví (resetuje) vnitřní logiku při náběhu napájení ($V_{cc}$ – pomalá rampa). Při nízkém $V_{cc}$ je M0 zavřený → drain v H → <b>nuv = L</b> (aktivní, resetuje). Když napětí z děliče dosáhne prahu $V_{gsr}$ ≈ 0,66 V, M0 sepne → nuv = H (neaktivní).</p>
      \[R_0=\frac{V_{gsr}}{I_R},\qquad R=R_0+R_1+R_2+R_3=\frac{V_{ccr}}{I_R},\qquad V_{ccr}=V_{gsr}\frac{R_0+R_1+R_2+R_3}{R_0}\]` },
    { t: "UVLO (UnderVoltage LockOut)", x: R`<p>Obvod se <b>zapne</b>, když $V_{cc}$ dosáhne „zespodu“ $V_{ccH}$, a <b>vypne</b>, když klesne „shora“ pod $V_{ccL}$. Dva komparátory (cmp_uvloL, cmp_uvloH) porovnávají odbočky děliče s ref_2V5 a ovládají RS klopný obvod, který si <b>pamatuje stav</b> → hystereze.</p>
      \[V_{ccH}=V_{ref\_2V5}\frac{R_0+R_1+R_2+R_3}{R_0+R_1},\qquad V_{ccL}=V_{ref\_2V5}\frac{R_0+R_1+R_2+R_3}{R_0+R_1+R_2}\]
      <p>Návrh děliče:</p>
      \[I_H=\frac{V_{ccH}}{R},\ \ R_1=\frac{V_{ref\_2V5}}{I_H}-R_0;\qquad I_L=\frac{V_{ccL}}{R},\ \ R_2=\frac{V_{ref\_2V5}}{I_L}-(R_1+R_0);\qquad R_3=R-R_2-R_1-R_0\]
      <ul><li>Typicky $V_{ccH}$ = 15 V, $V_{ccL}$ = 9 V, $V_{ccr}$ = 8 V ($V_{ccL}-V_{ccr}$ ≥ 1 V).</li>
      <li>RS obvod UVLO je při velmi malém $V_{cc}$ resetován signálem uv (invertované nuv) přes M1; při vyšším $V_{cc}$ &lt; $V_{ccL}$ přímo výstupem cmp_uvloL.</li>
      <li>Generátor nuv má dát úroveň L při co nejnižším $V_{cc}$.</li></ul>` }
  ] },

{ n: "Chyba typu latch s časovačem", src: "kap. 2.3.5, str. 32–33",
  q: R`Popište ochranu typu latch s časovačem. Jak se určí rozhodovací úroveň a doba časovače? Jak se obvod resetuje?`,
  s: [
    { t: "Ochrana s časovačem", x: R`<ul><li>Překročí-li $V_{LATCH\_2V5}$ úroveň ref_2V5, komparátor s hysterezí sepne <b>proudový zdroj 28 µA</b>, který nabíjí externí C_TIMER.</li>
      <li>Napětí na C_TIMER sleduje jednoduchý komparátor z PMOS M2 a aktivní zátěže.</li>
      <li>Dosáhne-li napětí $V_t$, výstup out_latch přejde do L → změní stav RS obvodu → NAND <b>zablokuje signál oscilátoru</b> (DRV).</li>
      <li>Zmizí-li chyba dřív, C_TIMER se vybije tranzistorem M1 → chyba se neprojeví – je <b>„filtrována“ zpožděním</b>.</li></ul>
      \[V_t=V_d-V_{GS(M2)}\approx3{,}5-0{,}65\approx2{,}85\ V\]
      \[T_{timer}=\frac{C_{TIMER}\cdot V_t}{I_{timer}}\qquad(10\ nF,\ 28\ \mu A\ \Rightarrow\ \approx1\ ms)\]` },
    { t: "Latch a reset", x: R`<p>Stav RS klopného obvodu se <b>nezmění, ani když chyba zmizí</b>. Reset jen poklesem napájení $V_{cc}$ pod <b>$V_{ccr}$ = 8 V</b> (signál nuv resetuje RS obvod; obvod se pak synchronně restartuje).</p>` },
    { t: "Proč speciální invertory (M17–M22)", x: R`<p>Na pinu TIMER je <b>pomalá rampa</b>. Běžný CMOS invertor by při pomalé změně vstupu (oba tranzistory částečně otevřené) propouštěl velký příčný proud.</p>
      <div class="mem">Srovnání: vstup ERR_1V (1 V, hystereze 30 mV) blokuje DRV jen po dobu chyby a po jejím zmizení se obvod synchronně restartuje; LATCH_2V5 zůstane zablokovaný až do resetu přes $V_{cc}$.</div>` }
  ] },

{ n: "Šum – definice, spektrální hustota, korelované a nekorelované zdroje", src: "kap. 4.1–4.3, str. 73–75",
  q: R`Definujte šum, integrální hodnotu a spektrální hustotu šumu. Jak se sčítají korelované a nekorelované šumové příspěvky? Jak souvisí $v_n$ a $V_N$?`,
  s: [
    { t: "Definice", x: R`<p><b>Šum</b> = nežádoucí rušivý signál (napětí, proud) s původem v <b>tepelných a kvantových jevech</b>. Je náhodný, ale lze ho matematicky popsat.</p>
      <ul><li><b>Integrální hodnota</b> $V_N$ [V] – v pásmu Δf = $f_2-f_1$; měří se mikrovoltmetrem s pásmovou propustí.</li>
      <li><b>Spektrální hustota</b> $v_n$ [V/√Hz] – spektrální analyzátor = úzká propust Δf „projíždějící“ pásmo.</li></ul>
      \[v_n=\frac{V_N}{\sqrt{\Delta f}},\qquad v_n=\lim_{\Delta f\to0}\frac{V_N}{\sqrt{\Delta f}}\ \left[\frac{V}{\sqrt{Hz}}\right]\]` },
    { t: "Nekorelované a korelované příspěvky", x: R`\[\text{nekorelované:}\ \ i_n=\sqrt{i_{n1}^2+i_{n2}^2},\qquad\text{korelované:}\ \ v_n=v_{n1}+v_{n2}=i_n(R_1+R_2)\]
      <p>Nekorelované = nezávislé náhodné veličiny (dva tranzistory). Korelované = úbytky vyvolané <b>tímtéž</b> šumovým proudem → prostý součet. Pravidlo poloviny platí i zde:</p>
      \[i_n=\sqrt{i_{n1}^2+\left(\frac{i_{n1}}{2}\right)^2}\approx1{,}1\,i_{n1}\approx i_{n1}\]` },
    { t: "Vztah spektrální hustoty a integrální hodnoty", x: R`<p>Pásmo se rozdělí na diferenciály Δf; příspěvky jednotlivých diferenciálů jsou nekorelované ($V_{Ni}=v_{ni}\sqrt{\Delta f}$):</p>
      \[V_{N(f_1-f_2)}=\sqrt{\sum_{i=1}^{n}v_{ni}^2\,\Delta f}\ \ \overset{\Delta f\to0}{\Rightarrow}\ \ V_{N(f_1-f_2)}=\sqrt{\int_{f_1}^{f_2}v_n^2\,df}\]` }
  ] },

{ n: "Bílý šum a 1/f šum", src: "kap. 4.4, str. 76–77",
  q: R`Definujte bílý a 1/f šum a lomový kmitočet $f_K$. Napište integrální hodnotu šumu a podmínku, kdy lze 1/f šum zanedbat.`,
  s: [
    { t: "Definice", x: R`<ul><li><b>Bílý šum</b> – spektrální hustota je konstantní, kmitočtově nezávislá ($v_{n0}$).</li>
      <li><b>1/f šum</b> – spektrální hustota nepřímo úměrná odmocnině kmitočtu: $v_n$ ~ 1/√f.</li>
      <li><b>$f_K$</b> – lomová frekvence 1/f šumu (zlom mezi oblastmi).</li></ul>
      \[v_n\approx\frac{1}{\sqrt f},\qquad v_n=v_{n0}\sqrt{1+\frac{f_K}{f}}\]` },
    { t: "Integrální hodnota v pásmu f_1 – f_2", x: R`\[V_{N(f_1-f_2)}=\sqrt{v_{n0}^2\int_{f_1}^{f_2}\left(1+\frac{f_K}{f}\right)df}=v_{n0}\sqrt{(f_2-f_1)+f_K\ln\frac{f_2}{f_1}}\]
      \[f_2\gg f_1:\qquad V_N=v_{n0}\sqrt{f_2+f_K\ln\frac{f_2}{f_1}}\]` },
    { t: "Podmínka zanedbání 1/f šumu", x: R`<p>Podle pravidla poloviny (pro kvadráty 1/4):</p>
      \[f_K\ln\frac{f_2}{f_1}<0{,}25\,f_2\quad\Rightarrow\quad f_K<\frac{0{,}25\,f_2}{\ln\frac{f_2}{f_1}}\]
      <p>Pásmo 10 Hz – 100 kHz → <b>$f_K$ &lt; 2,7 kHz</b>; 1/f šum pak zvýší výsledek jen asi o 10 % ($v_{n0}$·353 vs. $v_{n0}$·316).</p>` },
    { t: "Typické f_K", x: R`<ul><li>MOS: stovky Hz až jednotky kHz → nevhodné pro nízkošumové aplikace na velmi nízkých kmitočtech; delší kanál $f_K$ snižuje.</li>
      <li>NPN: velmi nízké (jednotky Hz, i pod 1 Hz) → vhodné pro nízké kmitočty. PNP: vyšší stovky Hz.</li></ul>` }
  ] },

{ n: "Šum rezistoru a MOS tranzistoru", src: "kap. 4.5–4.6, str. 77–79",
  q: R`Napište šumové modely rezistoru a MOS tranzistoru. Odvoďte vstupní šumové napětí MOS tranzistoru pro silnou a slabou inverzi.`,
  s: [
    { t: "Rezistor", x: R`\[v_{nR}=\sqrt{4kTR}\ \ (\text{zdroj v sérii}),\qquad i_{nR}=\frac{v_{nR}}{R}=\sqrt{\frac{4kT}{R}}\ \ (\text{zdroj paralelně})\]` },
    { t: "MOS tranzistor – jediný zdroj: šumový proud i_nd paralelně k tranzistoru (drain–source)", x: R`\[i_{nd}=\sqrt{4kTg_{CH}}\approx\sqrt{4kTg_m}\qquad(g_{CH}\approx g_m\ \text{vodivost kanálu})\]
      \[\text{literatura:}\ \ i_{nd}^2=4kT\gamma g_m,\quad\gamma\approx\tfrac{2}{3}\ \text{silná},\quad\gamma\approx\tfrac{1}{2}\ \text{slabá inverze}\quad(\text{skripta}\ \gamma=1)\]
      <p>Přepočet na vstup (gate) – vstupní šumové napětí:</p>
      \[i_{nd}=g_mv_{ni}\ \Rightarrow\ v_{ni}=\frac{i_{nd}}{g_m}=\sqrt{\frac{4kT}{g_m}}=\sqrt{\frac{4V_Tq}{g_m}}\qquad(kT=V_Tq)\]` },
    { t: "Silná inverze", x: R`\[g_m=\sqrt{2I_dk_p\frac{W}{L}}\ \Rightarrow\ v_{ni}=\sqrt{\frac{4V_Tq}{\sqrt{2I_dk_pW/L}}}\]` },
    { t: "Slabá inverze", x: R`\[g_m=\frac{I_d}{nV_T}\ \Rightarrow\ v_{ni}=\sqrt{\frac{4V_T^2\,n\,q}{I_d}}=2V_T\sqrt{\frac{n\,q}{I_d}}\]
      <p>Hranice silné/slabé inverze: <b>$V_{GS\beta}=V_{TH}+n\cdot V_T$</b>, n &gt; 1 (běžně n ≈ 2). Lomový kmitočet 1/f šumu MOS je vysoký (stovky Hz – jednotky kHz), s délkou kanálu klesá.</p>` }
  ] },

{ n: "Šum proudového zrcadla (MOS)", src: "kap. 4.7, str. 80–81",
  q: R`Napište výstupní šumový proud symetrického a násobného (poměr p) MOS proudového zrcadla pro silnou a slabou inverzi. Jak navrhnout nízkošumové zrcadlo?`,
  s: [
    { t: "Symetrické zrcadlo 1:1", x: R`<p>Šumový proud $i_{n1}$ vstupního tranzistoru M1 se přenese (ozrcadlí) do drainu M2 a nekorelovaně se sečte s $i_{n2}$:</p>
      \[i_{no}=\sqrt{i_{n1}^2+i_{n2}^2}=\sqrt{2i_n^2}=i_n\sqrt2\]
      \[\text{silná inverze:}\ \ i_{no}=\sqrt2\sqrt{4V_Tq\,g_m}=\sqrt{8V_Tq\,g_m},\qquad g_m=\sqrt{2I_dk_p\frac{W}{L}}\]
      \[\text{slabá inverze:}\ \ g_m=\frac{I_d}{nV_T}\ \Rightarrow\ i_{no}=\sqrt{8V_Tq\frac{I_d}{nV_T}}=2\sqrt{\frac{2qI_d}{n}}\]
      <ul><li><b>Silná inverze</b> umožňuje nízký šum: tranzistory s <b>malým $g_m$</b> = <b>dlouhé a úzké kanály</b>. Délka L sníží šum <b>nezávisle na proudu $I_d$</b> a zlepší i souběh. Nevýhoda: větší $V_{GS}$ a plocha.</li>
      <li><b>Slabá inverze</b> neumožňuje snížit šumový proud nezávisle na $I_d$ → z hlediska šumu je vhodnější silná inverze.</li></ul>` },
    { t: "Násobné zrcadlo (přenos p, výstup = p paralelních tranzistorů)", x: R`<p>$i_{n1}$ se na výstup přenese vynásobený p; nekorelovaný součet výstupních tranzistorů je √p·$i_n$:</p>
      \[i_{no}=\sqrt{(p\,i_{n1})^2+(\sqrt p\,i_n)^2}=\sqrt{p^2i_n^2+p^2\frac{i_n^2}{p}}=p\,i_n\sqrt{1+\frac1p}\]
      <p>(pro $i_{n1}=i_n$; pro p = 1 dává $i_n\sqrt2$). Šum vstupního tranzistoru dominuje a je násoben p.</p>` }
  ] },

{ n: "Šum diferenciálního stupně (MOS)", src: "kap. 4.8, str. 82–89",
  q: R`Odvoďte vstupní šumové napětí MOS diferenciálního stupně s odporovou zátěží a s aktivní zátěží (symetrický a nesymetrický výstup).`,
  s: [
    { t: "Obecný stupeň", x: R`<p><b>Obecný stupeň:</b> $i_{n1}$ sníží $I_{SS}$ a rozdělí se → $+i_{n1}/2$ v drainu M1 a $-i_{n1}/2$ v drainu M2 (korelované složky). Šum zdroje $I_{SS}$ je souhlasný (common mode) → u symetrického stupně se vyruší.</p>
      \[i_{nA}=i_{nB}=\sqrt{\left(\frac{i_{n1}}{2}\right)^2+\left(\frac{i_{n2}}{2}\right)^2}=\frac{i_n}{\sqrt2}\]` },
    { t: "Odporová zátěž (diferenciální výstup)", x: R`\[v_{n1}=\frac{i_{n1}}{2}R-\left(-\frac{i_{n1}}{2}R\right)=i_{n1}R,\quad v_n=i_nR\sqrt2,\quad v_{ni}=\frac{v_n}{g_mR}=\sqrt2\frac{i_n}{g_m}=\sqrt{\frac{8V_Tq}{g_m}}\]
      \[\text{slabá inverze:}\ v_{ni}=V_T\sqrt{\frac{8nq}{I_d}};\qquad\text{šum }R\text{ zanedbatelný:}\ \sqrt{g_mR}>2\ \ \left(R^2I_dk_p\frac{W}{L}>8\ \Big|\ \frac{I_dR}{nV_T}>4\right)\]
      <p>$g_m$ sym. stupně s proudem 2$I_d$ = $g_m$ tranzistoru s $I_d$. Šum následujícího stupně převedený na vstup musí být &lt; $v_{ni}$/2.</p>` },
    { t: "Aktivní zátěž – symetrický stupeň", x: R`<p>$i_{p1}$ se ozrcadlí, $i_{p2}$ jde přímo; z $i_{n1}$ vznikne $+i_{n1}/2-(-i_{n1}/2)=i_{n1}$ (celý proud na výstupu), stejně $i_{n2}$:</p>
      \[i_{nT}=\sqrt{i_{n1}^2+i_{n2}^2+i_{p1}^2+i_{p2}^2}=\sqrt{2i_n^2+2i_p^2},\qquad v_{ni}=\frac{i_{nT}}{g_{ms}}\ \overset{i_p\ll i_n}{\Rightarrow}\ \sqrt2\frac{i_n}{g_{ms}}\]` },
    { t: "Aktivní zátěž – nesymetrický stupeň", x: R`\[i_{nT}=\sqrt{\left(\frac{i_n}{\sqrt2}\right)^2+\left(\frac{i_{ns}}{2}\right)^2+\left(\sqrt2\,i_p\right)^2}=\sqrt{\frac{i_n^2}{2}+\frac{i_{ns}^2}{4}+2i_p^2},\quad v_{ni}=\frac{i_{nT}}{g_{mn}},\ g_{mn}=\frac{g_{ms}}{2}\]
      <p>Nevýhodné: projeví se šum zdroje $i_{ns}$ a $g_m$ je poloviční. Srovnatelné se symetrickým jen při potlačení $i_{ns}$ a $i_p$ (dlouhé kanály). PMOS zátěž s nízkým $g_m$ → aktivní zátěž šumově srovnatelná s odporovou.</p>` }
  ] },

{ n: "Šum diody, bipolárního tranzistoru a bipolárního OZ", src: "kap. 4.9–4.10, str. 89–95",
  q: R`Napište šumové zdroje diody a bipolárního tranzistoru. Odvoďte vstupní šumové napětí BJT (ekvivalentní šumový odpor) a vstupní šum elementárního bipolárního OZ.`,
  s: [
    { t: "Dioda a bipolární tranzistor", x: R`\[\text{dioda:}\ i_{nD}=\sqrt{2qI};\qquad\text{BJT:}\ v_{nrB}=\sqrt{4kTr_b},\ \ i_{nC}=\sqrt{2qI_C},\ \ i_{nB}=\sqrt{2qI_B}\]
      <p>Kolektorový šum převedeme na vstup přes $g_m=I_C/V_T$ a sloučíme se šumem bázového odporu:</p>
      \[v_{nC}=\frac{i_{nC}}{g_m}=V_T\sqrt{\frac{2q}{I_C}},\qquad v_{ni}=\sqrt{v_{nrB}^2+v_{nC}^2}=\sqrt{4kT\left(r_b+\frac{V_T}{2I_C}\right)}\]
      <p><b>$r_b+V_T/(2I_C)$ = ekvivalentní vstupní šumový odpor</b>. Šum klesá s $I_C$, až ho omezí $r_b$. $i_{nB}$ lze zanedbat, je-li $i_{nB}\cdot R_{si}\lt v_{ni}/2$ (malá impedance zdroje signálu).</p>
      <p>Pro výpočet bloků (zrcadla, dif. stupně) se šum $r_b$ převede na kolektorový proud:</p>
      \[i_{nrb}=v_{nrb}\,g_m=I_C\sqrt{\frac{4qr_b}{V_T}},\qquad i_{ncT}=\sqrt{2qI_C\left(1+\frac{2r_bI_C}{V_T}\right)}\]` },
    { t: "Elementární bipolární OZ (NPN pár + PNP zrcadlo, I_C v každé větvi)", x: R`\[r_b=\frac{v_{ni}^2}{4kT}-\frac{V_T}{2I_C},\qquad v_{ni}=\frac{i_{nT}}{g_m}=2V_T\sqrt{\frac{2q}{I_C}\left(1+\frac{(r_{bp}+r_{bn})I_C}{V_T}\right)}\]
      <ul><li>$f_K$ NPN je velmi nízké (i &lt; 1 Hz) → vhodné pro nízkošumové aplikace na velmi nízkých kmitočtech; PNP mají $f_K$ ve vyšších stovkách Hz → PNP aktivní zátěž zhorší šum na nízkých kmitočtech → použít <b>odporovou zátěž</b>.</li>
      <li>Měření spektrálním analyzátorem: vlastní šum analyzátoru odečíst nekorelovaně, nebo měřený OZ zapojit s velkým ziskem ZV; ZV rezistory malé, aby nepřidaly šum.</li></ul>` }
  ] }
];
})();
