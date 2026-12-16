/* Ústní: otázky, které se opakovaly u ústní zkoušky (12/2026), s odpovědí. Text je stejný jako v nai/ustni/NAI_ustni_otazky.pdf
   (zdroj nai/ustni/index.html, převedeno skriptem). Každá otázka: n = název, q = zadání, src = odkud, s = oddíly jako kroky Pochopit. */
(function () {
const R = String.raw;
window.USTNI = [

{ n: "Proč je zesílení tranzistoru nezávislé na proudu", src: "přednášky; g_m=I_C/V_T a r_e ve skriptech kap. 3.4 a 3.7.1",
  q: R`Proč je proudové zesílení β nezávislé na proudu, který teče kolektorem? (Vysvětlení přes vstupní odpor $r_\pi$, který je β-krát $V_T/I_C$, a emitorový odpor $r_e = V_T/I_E$.)`,
  s: [
    { t: "Co říct jako první", x: R`<p>Kolektorový i bázový proud jsou <b>oba exponenciální funkcí téhož napětí $V_{BE}$</b>. Mají tedy stejnou závislost a jejich podíl β je konstanta daná dotacemi a geometrií, ne proudem. Malosignálově: transkonduktance $g_m$ s proudem roste <b>přesně tolik</b>, kolik vstupní odpor $r_\pi$ klesá, a jejich součin β zůstane.</p>` },
    { t: "Stejnosměrně", x: R`\[I_C = I_S\,e^{V_{BE}/V_T},\qquad I_B = \frac{I_S}{\beta}\,e^{V_{BE}/V_T}\quad\Rightarrow\quad \beta=\frac{I_C}{I_B}=\text{konst.}\]
      <p>Fyzikálně: kolektorový proud tvoří elektrony injektované z emitoru do báze, bázový proud hlavně díry injektované z báze zpět do emitoru (+ rekombinace v bázi). Oba toky rostou s $e^{V_{BE}/V_T}$, jejich poměr je dán poměrem dotací emitoru a báze a šířkou báze – tedy <b>technologií</b>.</p>` },
    { t: "Malosignálově (to chtěl slyšet)", x: R`\[g_m=\frac{\partial I_C}{\partial V_{BE}}=\frac{I_C}{V_T},\qquad r_\pi=\frac{\partial V_{BE}}{\partial I_B}=\frac{V_T}{I_B}=\beta\,\frac{V_T}{I_C},\qquad r_e=\frac{V_T}{I_E},\quad r_\pi=(\beta+1)\,r_e\]
      <p>Malý proud do báze vytvoří na $r_\pi$ napětí a to přes $g_m$ vyvolá proud kolektoru:</p>
      \[i_c=g_m\,v_{be}=g_m\,r_\pi\,i_b=\frac{I_C}{V_T}\cdot\frac{\beta V_T}{I_C}\,i_b=\beta\,i_b\]
      <p><b>$I_C$ se vykrátí</b> – dvojnásobný proud znamená dvojnásobnou $g_m$, ale poloviční $r_\pi$. Z báze „vidíme“ emitorový odpor $r_e$ zvětšený β+1 krát (proud báze je β+1 krát menší než proud emitoru).</p>` },
    { t: "Totéž platí pro napěťové zesílení tranzistoru", x: R`\[A_0=g_m\,r_o=\frac{I_C}{V_T}\cdot\frac{V_A}{I_C}=\frac{V_A}{V_T}\approx\frac{50\ \text{V}}{25{,}85\ \text{mV}}\approx 1900\ (\approx 66\ \text{dB})\]
      <p>Vnitřní (maximální) napěťový zisk bipolárního tranzistoru také nezávisí na proudu: $g_m$ roste s $I_C$, výstupní odpor $r_o=V_A/I_C$ (Earlyho napětí, otázka 2) klesá stejně.</p>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Platí to vždy?</b> Ne, jen ve středním rozsahu proudů. Při malých proudech β klesá (rekombinace v oblasti prostorového náboje BE, bázový proud roste jen s $e^{V_{BE}/2V_T}$), při velkých také klesá (vysoká injekce, Kirkův jev).</li>
      <li><b>Jak je to u MOS?</b> Gate neodebírá proud, β nemá smysl. $g_m=\sqrt{2k_p\frac{W}{L}I_D}=\frac{2I_D}{V_{GS}-V_{TH}}$ závisí na technologii ($k_p=\mu C_{ox}$) i na proudu a vnitřní zisk $g_m r_o=\frac{2V_A}{V_{GS}-V_{TH}}$ na proudu (přes overdrive) závisí.</li>
      <li><b>Co je $r_e$?</b> Odpor „do emitoru“: $r_e=V_T/I_E\approx 1/g_m$, při 1 mA asi 26 Ω. $r_\pi$ při β = 100 a 1 mA je asi 2,6 kΩ.</li>
      </ul>` }
  ] },

{ n: "Earlyho jev a Earlyho napětí", src: "přednášky (ve skriptech není)",
  q: R`Vysvětlete Earlyho jev a Earlyho napětí (přímky ve výstupních charakteristikách). Proč lze Earlyho napětí použít pro výpočet změny proudu se změnou napětí?`,
  s: [
    { t: "Co říct jako první", x: R`<p>S rostoucím $V_{CE}$ se rozšiřuje oblast prostorového náboje přechodu báze–kolektor a „ukusuje“ z neutrální báze. Báze je užší, více elektronů ji projde, a proto $I_C$ mírně roste s $V_{CE}$. Výstupní charakteristiky jsou skloněné přímky, které se po prodloužení doleva <b>protnou všechny v jednom bodě $-V_A$</b>.</p>` },
    { t: "Výstupní charakteristiky", x: R`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:0 1 300px;max-width:100%">
      <svg class="fig" style="max-width:100%;height:auto" viewBox="0 0 340 235" width="100%"><defs>
      <!-- NPN: B at (-22,0), C at (8,-30), E at (8,30) -->
      <symbol id="npn" overflow="visible">
      <g fill="none" stroke="currentColor" stroke-width="1.6">
      <line x1="-22" y1="0" x2="-6" y2="0"/><line x1="-6" y1="-13" x2="-6" y2="13" stroke-width="3"/>
      <polyline points="-6,-6 8,-16 8,-30"/><polyline points="-6,6 8,16 8,30"/>
      </g>
      <polygon points="8,16 0.5,15.5 4.5,9.5" fill="currentColor"/>
      </symbol>
      <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker>
      <marker id="ab" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8a8f96"/></marker>
      </defs>
      <g font-size="12" fill="currentColor">
      <line x1="10" y1="190" x2="330" y2="190" stroke="currentColor" stroke-width="1.2" marker-end="url(#ab)"/>
      <line x1="150" y1="200" x2="150" y2="8" stroke="currentColor" stroke-width="1.2" marker-end="url(#ab)"/>
      <text x="312" y="183">V<tspan font-size="0.72em" dy="0.3em">CE</tspan></text><text x="157" y="18">I<tspan font-size="0.72em" dy="0.3em">C</tspan></text>
      <g stroke="#8a8f96" stroke-dasharray="4 3"><line x1="30" y1="190" x2="165" y2="163.0"/><line x1="30" y1="190" x2="165" y2="142.8"/><line x1="30" y1="190" x2="165" y2="122.5"/></g>
      <g style="stroke:var(--accent)" stroke-width="2.2" fill="none"><polyline points="150,190 156,169.0 165,163.0 320,132.0"/><polyline points="150,190 156,148.8 165,142.8 320,88.5"/><polyline points="150,190 156,128.5 165,122.5 320,45.0"/></g>
      <circle cx="30" cy="190" r="3.6" fill="#c0392b"/>
      <circle cx="250" cy="113.0" r="3.6" fill="#c0392b"/>
      <g stroke="#c0392b" stroke-width="1.5"><line x1="250" y1="113.0" x2="290" y2="113.0"/><line x1="290" y1="113.0" x2="290" y2="99.0"/></g>
      <text x="256" y="128.0" fill="#c0392b">ΔV<tspan font-size="0.72em" dy="0.3em">CE</tspan></text><text x="295" y="111.0" fill="#c0392b">ΔI<tspan font-size="0.72em" dy="0.3em">C</tspan></text>
      <text x="172" y="40" style="fill:var(--muted)">pracovní bod</text><line x1="210" y1="45" x2="247" y2="109.0" stroke="#8a8f96" stroke-width="0.9"/>
      <line x1="250" y1="113.0" x2="250" y2="190" stroke="#c0392b" stroke-dasharray="3 3"/>
      <g stroke="#c0392b" stroke-width="1.1"><line x1="30" y1="214" x2="150" y2="214" marker-start="url(#ar)" marker-end="url(#ar)"/><line x1="150" y1="214" x2="250" y2="214" marker-start="url(#ar)" marker-end="url(#ar)"/></g>
      <text x="82.0" y="230" fill="#c0392b">V<tspan font-size="0.72em" dy="0.3em">A</tspan></text><text x="190.0" y="230" fill="#c0392b">V<tspan font-size="0.72em" dy="0.3em">CE</tspan></text>
      <text x="16" y="180" fill="#c0392b">−V<tspan font-size="0.72em" dy="0.3em">A</tspan></text>
      </g>
      </svg>
      </div><div style="flex:1 1 260px;min-width:0">
      \[I_C=I_S\,e^{V_{BE}/V_T}\left(1+\frac{V_{CE}}{V_A}\right)\]
      <p>Každá charakteristika (pro jiný $I_B$ nebo $V_{BE}$) je přímka, která prochází bodem $(-V_A,\,0)$ a pracovním bodem $(V_{CE},\,I_C)$.</p>
      </div>
      </div>` },
    { t: "Proč z Earlyho napětí plyne výstupní odpor (podobné trojúhelníky)", x: R`<p>Malosignálová změna v pracovním bodě je sklon tečny $\Delta I_C/\Delta V_{CE}$. Charakteristika je ale přímka, takže <b>tečna je ta samá přímka</b>, která prochází bodem $-V_A$. Malý trojúhelník ($\Delta V_{CE}$, $\Delta I_C$) a velký trojúhelník (od $-V_A$ k pracovnímu bodu, výška $I_C$) mají stejný sklon:</p>
      \[\frac{\Delta I_C}{\Delta V_{CE}}=\frac{I_C}{V_A+V_{CE}}\quad\Rightarrow\quad r_o=\frac{\Delta V_{CE}}{\Delta I_C}=\frac{V_A+V_{CE}}{I_C}\approx\frac{V_A}{I_C}\]
      <p>To je to, co chtěl: <b>sklon přímky, na které leží delta, je stejný jako sklon přímky, která protíná osu v $-V_A$</b>, protože je to tatáž přímka. A protože se všechny přímky protínají v jednom bodě, stačí jeden parametr $V_A$ pro celý tranzistor a $r_o$ je nepřímo úměrný proudu.</p>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>K čemu to je:</b> výstupní odpor zdrojů proudu a zrcadel ($r_o=V_A/I$), vnitřní zisk $g_m r_o=V_A/V_T$, chyba zrcadla kvůli různému $V_{CE}$ vstupního a výstupního tranzistoru: $\frac{I_{out}}{I_{in}}=\frac{1+V_{CE2}/V_A}{1+V_{BE}/V_A}$ (při $V_A$ = 50 V a $V_{CE2}$ = 5 V asi 8,6 % chyba).</li>
      <li><b>Jak $V_A$ změřit:</b> změřit $I_C$ při dvou $V_{CE}$ (stejné $V_{BE}$ nebo $I_B$), přímku protáhnout k ose napětí; nebo $V_A\approx I_C\,r_o$.</li>
      <li><b>Na čem $V_A$ závisí:</b> na dotaci a šířce báze (silněji dotovaná/širší báze se méně „vyprázdní“ → větší $V_A$). Typicky desítky voltů.</li>
      <li><b>U MOS:</b> modulace délky kanálu, $\lambda=1/V_A$, $V_A$ roste s délkou kanálu L → dlouhý kanál = větší $r_o$.</li>
      </ul>` }
  ] },

{ n: "Jak změřit odpor báze r_b (pomocí šumu)", src: "skripta, kap. 4.9.2 a 4.10, str. 90–94",
  q: R`Jak by se pomocí měřicího přístroje změřil (rozprostřený) odpor báze $r_b$?`,
  s: [
    { t: "Co říct jako první", x: R`<p>Vstupní šumové napětí BJT má dvě složky: tepelný šum odporu báze $r_b$ a výstřelový šum kolektoru přepočtený na vstup, který se chová jako odpor $V_T/(2I_C)$. Když zvyšujeme $I_C$, druhá složka klesá, až je zanedbatelná. <b>Zbyde jen šum $r_b$</b> a z naměřeného šumu $r_b$ spočítáme.</p>` },
    { t: "Vzorec a průběh šumu", x: R`\[v_{ni}=\sqrt{4kT\left(r_b+\frac{V_T}{2I_C}\right)}\qquad\Rightarrow\qquad r_b=\frac{v_{ni}^2}{4kT}-\frac{V_T}{2I_C}\]
      <p>Výraz $r_b+\frac{V_T}{2I_C}$ je <b>ekvivalentní vstupní šumový odpor</b> (odvození v otázce 4).</p>
      <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:0 1 300px;max-width:100%">
      <svg class="fig" style="max-width:100%;height:auto" viewBox="0 0 300 165" width="100%"><defs>
      <!-- NPN: B at (-22,0), C at (8,-30), E at (8,30) -->
      <symbol id="npn" overflow="visible">
      <g fill="none" stroke="currentColor" stroke-width="1.6">
      <line x1="-22" y1="0" x2="-6" y2="0"/><line x1="-6" y1="-13" x2="-6" y2="13" stroke-width="3"/>
      <polyline points="-6,-6 8,-16 8,-30"/><polyline points="-6,6 8,16 8,30"/>
      </g>
      <polygon points="8,16 0.5,15.5 4.5,9.5" fill="currentColor"/>
      </symbol>
      <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker>
      <marker id="ab" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8a8f96"/></marker>
      </defs>
      <g font-size="12" fill="currentColor">
      <line x1="40" y1="140" x2="290" y2="140" stroke="currentColor" marker-end="url(#ab)"/><line x1="40" y1="150" x2="40" y2="10" stroke="currentColor" marker-end="url(#ab)"/>
      <text x="225" y="158">log I<tspan font-size="0.72em" dy="0.3em">C</tspan></text><text x="46" y="18">v<tspan font-size="0.72em" dy="0.3em">ni</tspan></text>
      <path d="M55,25 C120,70 160,98 200,103 S260,106 285,106" fill="none" style="stroke:var(--accent)" stroke-width="2.4"/>
      <line x1="40" y1="107" x2="290" y2="107" stroke="#c0392b" stroke-dasharray="4 3"/>
      <text x="210" y="124" fill="#c0392b">√(4kT·r<tspan font-size="0.72em" dy="0.3em">b</tspan><tspan dy="-0.3em">)</tspan></text>
      <text x="75" y="60" style="fill:var(--muted)">klesá jako 1/√I<tspan font-size="0.72em" dy="0.3em">C</tspan></text>
      </g>
      </svg>
      </div><div style="flex:1 1 260px;min-width:0">
      <p>Při malém proudu převládá člen $V_T/(2I_C)$ a šum klesá s $1/\sqrt{I_C}$. Při velkém proudu se křivka „položí“ na hodnotu $\sqrt{4kT\,r_b}$ (Obr. 4.19 ve skriptech).</p>
      <p>Příklad: $r_b$ = 304 Ω. Při 11 µA je $V_T/2I_C$ = 1175 Ω (dominuje), $v_{ni}$ = 4,95 nV/√Hz; při 1 mA je to jen 13 Ω a $v_{ni}$ ≈ 2,29 nV/√Hz ≈ čistý šum $r_b$ (2,24 nV/√Hz).</p>
      </div>
      </div>` },
    { t: "Postup měření", x: R`<ul>
      <li>Tranzistor (nebo elementární OZ s ním na vstupu) se zapojí s <b>nízkou impedancí na bázi</b> (zkratovaný vstup, malé $R_{si}$), aby se neuplatnil šum bázového proudu $i_{nB}\cdot R_{si}$ a šum zdroje.</li>
      <li><b>Spektrálním analyzátorem</b> se měří šumová hustota v oblasti <b>bílého šumu</b> (nad $f_K$; u NPN je $f_K$ i pod 1 Hz, takže stačí např. 1 kHz). Výstupní šum se podělí ziskem → $v_{ni}$.</li>
      <li>Zvyšuje se $I_C$, dokud $v_{ni}$ přestane klesat (člen $V_T/2I_C \ll r_b$). Pak $r_b\approx v_{ni}^2/4kT$, nebo přesněji dosazením do vzorce výše.</li>
      <li>Vlastní šum analyzátoru se odečte <b>nekorelovaně</b> ($v=\sqrt{v_m^2-v_a^2}$, kde $v_m$ je změřený šum a $v_a$ šum analyzátoru), nebo se měřený OZ zapojí s velkým ziskem ZV a malými ZV rezistory (Obr. 4.22).</li>
      </ul>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Proč ne ohmmetrem?</b> $r_b$ je odpor uvnitř báze mezi kontaktem a aktivní oblastí, zvenku není dostupný a stejnosměrně se nedá oddělit od přechodu BE.</li>
      <li><b>Proč nezvyšovat proud donekonečna?</b> Při velkém $I_C$ klesá β (roste $i_{nB}$), nastává vysoká injekce a $r_b$ se s proudem mění.</li>
      <li><b>Ve skriptech:</b> $r_b$ se tam získá ze simulace (noise analýza) stejným vzorcem: $r_{bn}$ = 304 Ω, $r_{bp}$ = 170 Ω.</li>
      <li><b>Jak $r_b$ zmenšit:</b> větší tranzistor, více kontaktů báze (paralelně) → nízkošumové vstupy mají velké tranzistory.</li>
      </ul>` }
  ] },

{ n: "Převod šumu mezi kolektorem a bází", src: "skripta, kap. 4.9.2, str. 90–92 (Obr. 4.17, 4.18, 4.20)",
  q: R`Jak se převádí šum z kolektoru na bázi (na vstup)? A naopak: jak se vstupní šumové napětí na bázi převede na šumový proud kolektoru?`,
  s: [
    { t: "Co říct jako první", x: R`<p>Šum je malý signál, takže ho mezi bází a kolektorem převádíme stejně jako signál – <b>přes transkonduktanci $g_m=I_C/V_T$</b>. Proud v kolektoru → napětí na bázi: <b>dělím $g_m$</b> (hledám napětí, které by na bázi tento proud vyvolalo). Napětí na bázi → proud kolektoru: <b>násobím $g_m$</b>.</p>` },
    { t: "Šumové zdroje BJT", x: R`<p>$v_{nrB}$ je tepelný šum odporu báze (zdroj napětí v sérii s bází), $i_{nC}$ a $i_{nB}$ výstřelový šum kolektorového a bázového proudu:</p>
      \[v_{nrB}=\sqrt{4kT\,r_b},\qquad i_{nC}=\sqrt{2qI_C},\qquad i_{nB}=\sqrt{2qI_B}\]` },
    { t: "Kolektor → báze (ekvivalentní vstupní šum)", x: R`<p>Myšlený nešumící tranzistor + zdroj na vstupu, který vyvolá stejný šum na výstupu:</p>
      \[\Delta I_C=g_m\,\Delta V_{BE}\ \Rightarrow\ i_{nC}=g_m\,v_{nC}\ \Rightarrow\ v_{nC}=\frac{i_{nC}}{g_m}=\frac{\sqrt{2qI_C}}{I_C/V_T}=V_T\sqrt{\frac{2q}{I_C}}\]
      <p>Oba vstupní zdroje jsou nezávislé, sečtou se nekorelovaně ($kT=qV_T$):</p>
      \[v_{ni}=\sqrt{v_{nrB}^2+v_{nC}^2}=\sqrt{4kT\,r_b+V_T^2\frac{2q}{I_C}}=\sqrt{4kT\left(r_b+\frac{V_T}{2I_C}\right)}\]
      <p>Šum kolektoru se tedy na vstupu tváří jako tepelný šum odporu $V_T/(2I_C)=\frac{1}{2g_m}$. Protože $i_{nC}\sim\sqrt{I_C}$, ale $g_m\sim I_C$, vstupní šum s proudem <b>klesá</b> jako $1/\sqrt{I_C}$.</p>` },
    { t: "Báze → kolektor (pro výpočet bloků)", x: R`\[i_{nrb}=v_{nrb}\,g_m=\sqrt{4V_Tq\,r_b}\,\frac{I_C}{V_T}=I_C\sqrt{\frac{4q\,r_b}{V_T}},\qquad i_{ncT}=\sqrt{i_{nC}^2+i_{nrb}^2}=\sqrt{2qI_C\left(1+\frac{2r_bI_C}{V_T}\right)}\]
      <p>Kdy co: <b>vstupní napětí</b> – když šum porovnávám se signálem (ekvivalentní vstupní šum). <b>Proud kolektoru</b> – když skládám bloky (zrcadla, dif. stupně), kde se proudy sčítají v uzlu. Např. u OZ se nekorelovaně sečtou kolektorové šumové proudy všech tranzistorů a součet se na vstup převede dělením $g_m$ dif. stupně: $v_{ni}=i_{nT}/g_m$.</p>
      <div class="mem"><b>Šum bázového proudu $i_{nB}$</b> se přes $g_m$ nepřevádí: na vstupní napětí se změní průtokem odporem zdroje, $i_{nB}\cdot R_{si}$. Lze ho zanedbat, je-li $i_{nB}R_{si}$ menší než $v_{ni}/2$ (malá impedance zdroje signálu).</div>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Proč $g_m$ a ne β?</b> Na výstupu je proud, na vstupu hledáme napětí → poměr napětí a proudu je transkonduktance. β by převáděl proud báze na proud kolektoru.</li>
      <li><b>Proč nekorelovaný součet?</b> $r_b$ (tepelný šum) a $i_{nC}$ (výstřelový šum) mají nezávislý fyzikální původ (otázka 8).</li>
      <li><b>Jak se převádí šum u MOS?</b> Stejně: $v_{ni}=i_{nd}/g_m=\sqrt{4kT/g_m}$, jen $g_m$ je jiná.</li>
      </ul>` }
  ] },

{ n: "Vstupní a výstupní impedance jednoduchého zrcadla", src: "přednášky (ve skriptech je zrcadlo jen z hlediska přesnosti a šumu, kap. 3.5.1 a 4.7)",
  q: R`Napište vstupní a výstupní impedanci jednoduchého proudového zrcadla (pomocí $V_T$, Earlyho napětí a vstupního/výstupního proudu).`,
  s: [
    { t: "Co říct jako první", x: R`<p>Vstup zrcadla je <b>diodově zapojený tranzistor</b>: napětí na něm roste s proudem jen logaritmicky, takže vstupní odpor je malý, $1/g_m=V_T/I_{in}$. Výstup je kolektor tranzistoru, jehož $V_{BE}$ drží vstupní strana, takže z výstupu vidíme jen jeho <b>výstupní odpor z Earlyho jevu</b>, $r_o=V_A/I_{out}$.</p>` },
    { t: "Zapojení a vzorce", x: R`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:0 1 300px;max-width:100%">
      <svg class="fig" style="max-width:100%;height:auto" viewBox="0 0 230 210" width="100%"><defs>
      <!-- NPN: B at (-22,0), C at (8,-30), E at (8,30) -->
      <symbol id="npn" overflow="visible">
      <g fill="none" stroke="currentColor" stroke-width="1.6">
      <line x1="-22" y1="0" x2="-6" y2="0"/><line x1="-6" y1="-13" x2="-6" y2="13" stroke-width="3"/>
      <polyline points="-6,-6 8,-16 8,-30"/><polyline points="-6,6 8,16 8,30"/>
      </g>
      <polygon points="8,16 0.5,15.5 4.5,9.5" fill="currentColor"/>
      </symbol>
      <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker>
      <marker id="ab" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8a8f96"/></marker>
      </defs>
      <g font-size="12" fill="currentColor" stroke-linecap="round">
      <use href="#npn" transform="translate(70,120) scale(-1,1)"/>
      <use href="#npn" x="170" y="120"/>
      <g stroke="currentColor" stroke-width="1.6" fill="none">
      <line x1="92" y1="120" x2="148" y2="120"/>
      <line x1="62" y1="90" x2="62" y2="30"/><polyline points="62,72 110,72 110,120"/>
      <line x1="178" y1="90" x2="178" y2="30"/>
      <line x1="62" y1="150" x2="62" y2="175"/><line x1="178" y1="150" x2="178" y2="175"/><line x1="40" y1="175" x2="200" y2="175"/>
      </g>
      <circle cx="62" cy="72" r="2.8"/><circle cx="110" cy="120" r="2.8"/>
      <line x1="62" y1="22" x2="62" y2="60" stroke="#c0392b" stroke-width="1.6" marker-end="url(#ar)"/>
      <line x1="178" y1="22" x2="178" y2="60" stroke="#c0392b" stroke-width="1.6" marker-end="url(#ar)"/>
      <text x="20" y="35" fill="#c0392b">I<tspan font-size="0.72em" dy="0.3em">in</tspan></text><text x="186" y="35" fill="#c0392b">I<tspan font-size="0.72em" dy="0.3em">out</tspan></text>
      <text x="22" y="125">Q1</text><text x="194" y="125">Q2</text>
      <text x="40" y="200" style="fill:var(--accent)">R<tspan font-size="0.72em" dy="0.3em">in</tspan><tspan dy="-0.3em"> ≈ V</tspan><tspan font-size="0.72em" dy="0.3em">T</tspan><tspan dy="-0.3em">/I</tspan><tspan font-size="0.72em" dy="0.3em">in</tspan></text><text x="140" y="200" style="fill:var(--accent)">R<tspan font-size="0.72em" dy="0.3em">out</tspan><tspan dy="-0.3em"> = r</tspan><tspan font-size="0.72em" dy="0.3em">o2</tspan></text>
      </g>
      </svg>
      </div><div style="flex:1 1 260px;min-width:0">
      \[R_{in}\approx\frac{1}{g_{m1}}=\frac{V_T}{I_{in}},\qquad R_{out}=r_{o2}=\frac{V_A+V_{CE2}}{I_{out}}\approx\frac{V_A}{I_{out}}\]
      <p>Příklad: $I$ = 10 µA, $V_A$ = 50 V → $R_{in}$ ≈ 2,6 kΩ, $R_{out}$ ≈ 5 MΩ. Vstup je „tvrdý“ uzel, výstup se blíží ideálnímu zdroji proudu.</p>
      </div>
      </div>` },
    { t: "Vstupní odpor – diodově zapojený tranzistor", x: R`<p>Na vstupní uzel přiložíme malé napětí $v$ a sečteme proudy, které do něj tečou: kolektor Q1 ($g_{m1}v$), obě báze ($v/r_\pi$ každá) a $r_{o1}$:</p>
      \[R_{in}=\frac{1}{g_{m1}+\frac{2}{r_\pi}+\frac{1}{r_{o1}}}\approx\frac{1}{g_{m1}}\cdot\frac{1}{1+2/\beta}\approx\frac{V_T}{I_{in}}\]
      <p>Napětí na vstupu se s proudem mění jen logaritmicky ($V_{BE}=V_T\ln\frac{I}{I_S}$), proto je vstupní odpor malý.</p>` },
    { t: "Výstupní odpor – jen r_o výstupního tranzistoru", x: R`<p>Báze Q2 je připojena na nízkoimpedanční uzel (pro změny na výstupu je to prakticky střídavá zem), takže změna výstupního napětí nezmění $V_{BE2}$. Proud se mění jen Earlyho jevem (otázka 2):</p>
      \[R_{out}=\frac{\Delta V_{CE2}}{\Delta I_{out}}=r_{o2}=\frac{V_A}{I_{out}}\]
      <p><b>MOS zrcadlo:</b> $R_{in}\approx\frac{1}{g_m}=\frac{1}{\sqrt{2k_p\frac{W}{L}I_{in}}}$ (nebo $\frac{V_{GS}-V_{TH}}{2I_{in}}$), $R_{out}=r_o=\frac{V_A}{I_{out}}=\frac{1}{\lambda I_{out}}$.</p>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Přenos proudu:</b> $\frac{I_{out}}{I_{in}}=\frac{1}{1+2/\beta}\cdot\frac{1+V_{CE2}/V_A}{1+V_{BE}/V_A}$ – chyba z bázových proudů a z rozdílu $V_{CE}$.</li>
      <li><b>Jak zvýšit $R_{out}$:</b> emitorová degenerace $R_E$: $R_{out}\approx r_o(1+g_mR_E)$; kaskoda (u MOS $\approx g_m r_o^2$, u BJT až $\approx\beta r_o$); Wilsonovo zrcadlo ($\approx\beta r_o/2$).</li>
      <li><b>Proč je vstup diodový:</b> zpětná vazba z kolektoru na bázi nastaví $V_{BE}$ přesně na hodnotu, při které tranzistor vede vstupní proud.</li>
      </ul>` }
  ] },

{ n: "Proud I_PTAT – jak funguje a jak se počítá", src: "skripta, kap. 2.1.1, str. 13–14 a kap. 3.7.1, str. 67–68",
  q: R`Popište, jak funguje a jak se počítá proud $I_{PTAT}$.`,
  s: [
    { t: "Co říct jako první", x: R`<p>Dva tranzistory, kterým proudové zrcadlo vnutí <b>stejný proud</b>, ale jeden má <b>N× větší plochu</b> (N× menší proudovou hustotu). Větší tranzistor potřebuje menší $V_{BE}$. Rozdíl $\Delta V_{BE}=V_T\ln N$ leží na rezistoru R, takže proud je $V_T\ln N/R$. Protože $V_T=kT/q$, je proud <b>úměrný absolutní teplotě</b> (Proportional To Absolute Temperature).</p>` },
    { t: "Zapojení a odvození", x: R`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:0 1 300px;max-width:100%">
      <svg class="fig" style="max-width:100%;height:auto" viewBox="0 0 240 215" width="100%"><defs>
      <!-- NPN: B at (-22,0), C at (8,-30), E at (8,30) -->
      <symbol id="npn" overflow="visible">
      <g fill="none" stroke="currentColor" stroke-width="1.6">
      <line x1="-22" y1="0" x2="-6" y2="0"/><line x1="-6" y1="-13" x2="-6" y2="13" stroke-width="3"/>
      <polyline points="-6,-6 8,-16 8,-30"/><polyline points="-6,6 8,16 8,30"/>
      </g>
      <polygon points="8,16 0.5,15.5 4.5,9.5" fill="currentColor"/>
      </symbol>
      <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker>
      <marker id="ab" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8a8f96"/></marker>
      </defs>
      <g font-size="12" fill="currentColor">
      <rect x="40" y="10" width="160" height="34" style="fill:var(--paper);stroke:var(--accent)"/>
      <text x="58" y="25">proudové zrcadlo</text><text x="72" y="39">vnutí I<tspan font-size="0.72em" dy="0.3em">1</tspan><tspan dy="-0.3em"> = I</tspan><tspan font-size="0.72em" dy="0.3em">2</tspan></text>
      <use href="#npn" transform="translate(70,110) scale(-1,1)"/>
      <use href="#npn" x="170" y="110"/>
      <g stroke="currentColor" stroke-width="1.6" fill="none">
      <line x1="92" y1="110" x2="148" y2="110"/>
      <line x1="62" y1="80" x2="62" y2="44"/><polyline points="62,62 110,62 110,110"/>
      <line x1="178" y1="80" x2="178" y2="44"/>
      <path d="M62,140 V200 M178,140 V150 M178,186 V200 M40,200 H200"/>
      <rect x="171" y="150" width="14" height="36" style="fill:var(--sheet)"/>
      </g>
      <circle cx="62" cy="62" r="2.8"/><circle cx="110" cy="110" r="2.8"/>
      <text x="14" y="115">1×</text><text x="196" y="115">N×</text>
      <text x="192" y="173">R</text><text x="196" y="190" fill="#c0392b" font-size="11">ΔV<tspan font-size="0.72em" dy="0.3em">BE</tspan></text>
      </g>
      </svg>
      </div><div style="flex:1 1 260px;min-width:0">
      \[V_{BE1}=V_T\ln\frac{I}{I_S},\qquad V_{BE2}=V_T\ln\frac{I}{N\,I_S}\]
      \[V_{BE1}=V_{BE2}+I\,R\ \Rightarrow\ \Delta V_{BE}=V_T\ln N\]
      \[I_{PTAT}=\frac{V_T\ln N}{R}=\frac{kT}{q}\cdot\frac{\ln N}{R}\]
      </div>
      </div>
      <p>Báze jsou spojené, takže $V_{BE}$ menšího tranzistoru = $V_{BE}$ většího + úbytek na R. Logaritmus vznikne proto, že $V_{BE}$ je logaritmem <b>proudové hustoty</b>; $I_S$ (technologie) se v rozdílu vyruší.</p>` },
    { t: "Čísla z kurzu", x: R`<ul>
      <li>BG buňka řídicího obvodu SMPS: Q0 : Q1 = 4 : 1 (plochy), zrcadlo M0 : M1 = 1 : 2 (proudy) → poměr proudových hustot <b>N = 8</b>. Zrcadlo 1:2 šetří plochu velkých bipolárních tranzistorů.</li>
      <li>$\Delta V_{BE}=25{,}85\ \text{mV}\cdot\ln 8=53{,}8$ mV; s $R_1$ = 10,8 kΩ (Brokaw ve skriptech) je $I_{PTAT}$ ≈ 5 µA.</li>
      <li>Teplotní koeficient: $\frac{d\Delta V_{BE}}{dT}=\frac{k}{q}\ln N\approx 179\ \mu\text{V/K}$ pro N = 8 (kladný, PTAT).</li>
      </ul>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>K čemu je:</b> kladný (PTAT) doplněk k zápornému TC $V_{BE}$ v bandgap referenci (otázka 9), teplotní senzor, předpětí s konstantní $g_m$: $g_m=I_{PTAT}/V_T=\ln N/R$ – nezávisí na teplotě (jen přes R).</li>
      <li><b>Start:</b> obvod má dva stabilní stavy – správný a <b>nulový proud</b>. Proto potřebuje startovací obvod (v kurzu tranzistor Q14).</li>
      <li><b>Teplotní závislost R:</b> má-li R vlastní TC, proud není čistě PTAT. To nevadí, pokud se proud dál používá jen na stejném typu rezistoru (napětí $I\cdot R$ je pak čistě PTAT).</li>
      <li><b>Přesnost:</b> ovlivní ji nesouběh $V_{BE}$ obou tranzistorů a chyba zrcadla. Větší N dá větší $\Delta V_{BE}$ (chyby se relativně zmenší), ale stojí plochu.</li>
      </ul>` }
  ] },

{ n: "Proč je transkonduktance nezávislá na výrobních parametrech", src: "přednášky; použití g_m=I_C/V_T ve skriptech kap. 3.3, 3.4 (str. 43–51), MOS kap. 3.5",
  q: R`Vysvětlete a odvoďte, proč je transkonduktance $g_m$ (bipolárního) tranzistoru nezávislá na výrobních parametrech tranzistoru.`,
  s: [
    { t: "Co říct jako první", x: R`<p>Veškerá technologie (plocha emitoru, dotace, šířka báze) je v rovnici $I_C=I_S\,e^{V_{BE}/V_T}$ schovaná v <b>$I_S$, což je jen multiplikativní konstanta</b>. Derivace exponenciály je zase ta exponenciála, takže $g_m=I_C/V_T$ a $I_S$ vypadne. <b>Při daném proudu mají všechny bipolární tranzistory stejnou $g_m$</b> – závisí jen na proudu a teplotě.</p>` },
    { t: "Odvození", x: R`\[g_m=\frac{dI_C}{dV_{BE}}=\frac{d}{dV_{BE}}\left(I_S\,e^{V_{BE}/V_T}\right)=\frac{1}{V_T}\,\underbrace{I_S\,e^{V_{BE}/V_T}}_{I_C}=\frac{I_C}{V_T}=\frac{q\,I_C}{kT}\]
      <p>Jinak řečeno: <b>relativní</b> změna proudu závisí jen na změně napětí, $\frac{dI_C}{I_C}=\frac{dV_{BE}}{V_T}$. 1 mV na bázi změní proud o asi 3,9 %, dvojnásobný proud potřebuje +18 mV, desetinásobný +59,5 mV – u každého bipolárního tranzistoru.</p>
      <p>$g_m$ ≈ 38,7 mS na každý 1 mA kolektorového proudu (při 300 K). Neobjeví se ani β: $g_m$ váže proud kolektoru k napětí $V_{BE}$, bázový proud v tom není.</p>` },
    { t: "Srovnání s MOS (proč je to výhoda bipolárů)", x: R`<p>Silná inverze:</p>\[I_D=\frac{k_p}{2}\frac{W}{L}(V_{GS}-V_{TH})^2\ \Rightarrow\ g_m=\sqrt{2k_p\frac{W}{L}I_D}=\frac{2I_D}{V_{GS}-V_{TH}}\]
      <p>Tady $g_m$ závisí na $k_p=\mu C_{ox}$ (technologie, rozptyl, teplota přes pohyblivost) i na rozměrech W/L. Ve slabé inverzi je $g_m=\frac{I_D}{nV_T}$ – podobně jako u bipolárů, jen se sklonovým koeficientem n.</p>` },
    { t: "Důsledky v návrhu", x: R`<ul>
      <li>Zisk bipolárního dif. stupně $A_1=g_mR=\frac{I_{SS}R}{2V_T}$ je dán proudem a rezistorem, ne technologií → přesně navrhnutelný (skripta kap. 3.3).</li>
      <li>Napájí-li se tranzistor proudem $I_{PTAT}=V_T\ln N/R$, je $g_m=\frac{\ln N}{R}$ – nezávislé na teplotě i na technologii tranzistoru (zůstane jen R).</li>
      <li>Převod šumu a offsetu mezi kolektorem a bází ($\sigma_{V_{os}}=\sigma_I/g_m$, $v_{nC}=i_{nC}/g_m$) proto u bipolárů nepotřebuje znát technologické parametry.</li>
      </ul>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Na čem tedy $g_m$ závisí?</b> Jen na $I_C$ a teplotě (při stálém proudu klesá s 1/T, asi −0,33 %/K kolem 300 K).</li>
      <li><b>Kdy to neplatí?</b> Při vysoké injekci (exponenciála se mění na $e^{V_{BE}/2V_T}$) a když je v emitoru sériový odpor $r_E$: efektivní $g_m=\frac{g_m}{1+g_m r_E}$.</li>
      <li><b>Emisní koeficient:</b> v I3T80 je n ≈ 1,05 ($I_C=I_Se^{V_{BE}/nV_T}$), takže přesně $g_m=I_C/(nV_T)$.</li>
      </ul>` }
  ] },

{ n: "Zákon druhé odmocniny (nekorelovaný součet)", src: "skripta, kap. 3.2–3.2.4, str. 37–41; šum kap. 4.3, str. 74–75",
  q: R`Vysvětlete, co je a jak funguje „zákon druhé odmocniny“ – sčítání druhých mocnin pod odmocninou.`,
  s: [
    { t: "Co říct jako první", x: R`<p>Nezávislé (nekorelované) náhodné příspěvky – rozptyly σ nebo šumy – se <b>nesčítají přímo</b>. Sčítají se jejich <b>druhé mocniny</b> (variance, výkony) a výsledek je odmocnina ze součtu. Důvod: variance součtu nezávislých veličin je součet variancí, protože korelační člen je nulový.</p>` },
    { t: "Vzorec", x: R`\[\sigma_0=\sqrt{\sigma_1^2+\sigma_2^2+\dots},\qquad v_n=\sqrt{v_{n1}^2+v_{n2}^2+\dots}\]` },
    { t: "Proč to tak je", x: R`<p>Pro součet dvou náhodných veličin $x=x_1+x_2$ platí:</p>
      \[\sigma^2=\sigma_1^2+\sigma_2^2+2\rho\,\sigma_1\sigma_2\]
      <ul>
      <li><b>Nekorelované</b> ($\rho=0$): smíšený člen zmizí → $\sigma=\sqrt{\sigma_1^2+\sigma_2^2}$. Jednou se chyby sčítají, jindy odečítají, v průměru se smíšený člen vynuluje.</li>
      <li><b>Korelované</b> ($\rho=1$, tentýž zdroj): $\sigma=\sigma_1+\sigma_2$ – prostý (lineární) součet.</li>
      <li>U šumu stejně: střední hodnota $(v_1+v_2)^2=\overline{v_1^2}+\overline{v_2^2}+2\overline{v_1v_2}$, a pro nezávislé zdroje je $\overline{v_1v_2}=0$ → sčítají se výkony.</li>
      </ul>
      <p>Názorně: jako dva na sebe kolmé vektory (Pythagorova věta). Rozdíl se proto počítá stejně jako součet – u nezávislých chyb nemá znaménko smysl.</p>` },
    { t: "Pravidlo poloviny – co lze zanedbat", x: R`\[x_1=1,\ x_2=0{,}5:\ \ \sqrt{1+0{,}25}=1{,}12;\qquad x_2=\tfrac13:\ 1{,}05;\qquad x_2=0{,}1:\ 1{,}005\]
      <p>Příspěvek menší než <b>polovina největšího</b> zvýší výsledek jen asi o 10 % → zanedbá se. Důsledek pro návrh: <b>optimalizovat má smysl jen dominantní zdroj</b>, zmenšovat malé příspěvky nic nepřinese.</p>` },
    { t: "N stejných nezávislých příspěvků", x: R`\[\sigma_{celk}=\sqrt{N}\,\sigma,\qquad\overline{x}=\frac{1}{N}\sum x_i:\ \ \sigma_{\overline x}=\frac{\sigma}{\sqrt N}\]
      <p>Proto se rezistory skládají ze segmentů a proto rozptyl souběhu klesá s plochou: $\sigma\sim\frac{1}{\sqrt{W\cdot L}}$ (10× větší plocha → σ asi 3,2× menší).</p>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Příklady z kurzu:</b> offset dvoustupňového OZ $\sigma_{V_{os}}=\sqrt{\sigma_{V_{os1}}^2+(\sigma_{V_{os2}}/A_1)^2}$; $\sigma_{V_{ref}}$ BG reference ze čtyř příspěvků; šum $v_{ni}=\sqrt{4kT(r_b+V_T/2I_C)}$; integrální šum $V_N=\sqrt{\int v_n^2\,df}$.</li>
      <li><b>Kdy neplatí:</b> korelované příspěvky – např. šum $i_{n1}$ v dif. stupni se rozdělí na $+i_{n1}/2$ a $-i_{n1}/2$ a na rozdílovém výstupu se tyto dvě části sečtou <b>lineárně</b> na $i_{n1}$. Nejdřív sečíst lineárně uvnitř jednoho zdroje, teprve pak kvadraticky mezi zdroji.</li>
      <li><b>Relativní chyby:</b> u součinu a podílu se stejně kvadraticky sčítají relativní chyby: $\frac{\sigma_y}{y}=\sqrt{(\frac{\sigma_a}{a})^2+(\frac{\sigma_b}{b})^2}$.</li>
      </ul>` }
  ] },

{ n: "Brokawova buňka (BG reference typu Brokaw)", src: "skripta, kap. 3.7–3.7.2, str. 66–72",
  q: R`Vysvětlete Brokawovu buňku: jak funguje, k čemu je, případně odvoďte její výstupní napětí.`,
  s: [
    { t: "Co říct jako první", x: R`<p>Je to <b>napěťová reference nezávislá na teplotě a napájení</b>. Dva tranzistory, 1× a N×, nutí zpětná vazba (aktivní zátěž + zesilovač) ke <b>stejnému proudu</b>. Rozdíl $\Delta V_{BE}=V_T\ln N$ leží na $R_1$ → proud je PTAT. Oba proudy tečou společným $R_2$, takže na něm je PTAT napětí. K němu se přičte $V_{BE}$ se záporným TC; při součtu asi <b>1,25 V</b> se teplotní změny vyruší.</p>` },
    { t: "Zapojení a výstupní napětí", x: R`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="flex:0 1 300px;max-width:100%">
      <svg class="fig" style="max-width:100%;height:auto" viewBox="0 0 250 250" width="100%"><defs>
      <!-- NPN: B at (-22,0), C at (8,-30), E at (8,30) -->
      <symbol id="npn" overflow="visible">
      <g fill="none" stroke="currentColor" stroke-width="1.6">
      <line x1="-22" y1="0" x2="-6" y2="0"/><line x1="-6" y1="-13" x2="-6" y2="13" stroke-width="3"/>
      <polyline points="-6,-6 8,-16 8,-30"/><polyline points="-6,6 8,16 8,30"/>
      </g>
      <polygon points="8,16 0.5,15.5 4.5,9.5" fill="currentColor"/>
      </symbol>
      <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker>
      <marker id="ab" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8a8f96"/></marker>
      </defs>
      <g font-size="12" fill="currentColor">
      <rect x="45" y="8" width="160" height="36" style="fill:var(--paper);stroke:var(--accent)"/>
      <text x="56" y="23">aktivní zátěž M9, M10</text><text x="56" y="38">+ zesilovač → I<tspan font-size="0.72em" dy="0.3em">1</tspan><tspan dy="-0.3em"> = I</tspan><tspan font-size="0.72em" dy="0.3em">2</tspan></text>
      <use href="#npn" x="70" y="105"/>
      <use href="#npn" transform="translate(180,105) scale(-1,1)"/>
      <g stroke="currentColor" stroke-width="1.6" fill="none">
      <line x1="78" y1="75" x2="78" y2="44"/><line x1="172" y1="75" x2="172" y2="44"/>
      <line x1="48" y1="105" x2="202" y2="105"/><line x1="125" y1="105" x2="125" y2="62"/><line x1="205" y1="26" x2="232" y2="26"/><polyline points="232,26 232,62 125,62"/>
      <line x1="78" y1="135" x2="78" y2="185"/>
      <line x1="172" y1="135" x2="172" y2="140"/><rect x="165" y="140" width="14" height="32" style="fill:var(--sheet)"/><line x1="172" y1="172" x2="172" y2="185"/>
      <line x1="78" y1="185" x2="172" y2="185"/><line x1="125" y1="185" x2="125" y2="192"/>
      <rect x="118" y="192" width="14" height="32" style="fill:var(--sheet)"/><line x1="125" y1="224" x2="125" y2="238"/><line x1="100" y1="238" x2="150" y2="238"/>
      </g>
      <circle cx="125" cy="105" r="2.8"/><circle cx="125" cy="62" r="2.8"/><circle cx="125" cy="185" r="2.8"/>
      <text x="96" y="58" fill="#c0392b">V<tspan font-size="0.72em" dy="0.3em">BG</tspan></text>
      <text x="20" y="110">Q1</text><text x="20" y="124" font-size="10">1×</text><text x="210" y="110">Q0</text><text x="210" y="124" font-size="10">N×</text>
      <text x="184" y="161">R<tspan font-size="0.72em" dy="0.3em">1</tspan></text><text x="137" y="212">R<tspan font-size="0.72em" dy="0.3em">2</tspan></text><text x="140" y="228" font-size="10" style="fill:var(--muted)">teče 2I</text>
      </g>
      </svg>
      </div><div style="flex:1 1 260px;min-width:0">
      \[I_1=I_2=I_{PTAT}=V_T\frac{\ln N}{R_1}\]
      \[V_{BG}=V_{BE}+V_{R2}=V_{BE}+2\frac{R_2}{R_1}V_T\ln N\]
      <p>Skripta: N = 8, $R_1$ = 10,8 kΩ, $I_1=I_2$ = 5 µA, $V_{ref}$ = 1,25 V.</p>
      </div>
      </div>` },
    { t: "Podmínka nulového TC", x: R`\[\frac{dV_{BG}}{dT}=\underbrace{\frac{dV_{BE}}{dT}}_{\approx-2\ \text{mV/K}}+2\frac{R_2}{R_1}\underbrace{\frac{k}{q}\ln N}_{179\ \mu\text{V/K}}=0\ \Rightarrow\ \frac{R_2}{R_1}\approx5{,}6\ \Rightarrow\ V_{BG}\approx0{,}65+0{,}60=1{,}25\ \text{V}\]
      <p>1,25 V je blízko šířce zakázaného pásu křemíku (≈ 1,2 V) – odtud „bandgap“.</p>` },
    { t: "Zpětná vazba", x: R`<p>Stoupne-li napětí bází nad rovnovážné, proud malého tranzistoru Q1 (bez odporu v emitoru) roste rychleji než proud Q0 (s $R_1$). Proudy se rozejdou, aktivní zátěž to vyhodnotí a zesilovač napětí bází sníží. Rovnováha je jen v bodě $I_1=I_2$. Výstup lze děličem škálovat: $V_{ref}=V_{BG}(1+R_a/R_b)$.</p>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Transkonduktance:</b> proudy obou větví se se změnou $V_{in}$ mění <b>stejným směrem</b>, takže $g_m=g_{m1}-g_{m0}$ je rozdíl → >20× menší než u dif. stupně se stejným proudem. Kmitočtově: $A_0=g_mr_d$, $f_T=\frac{g_m}{2\pi C}$.</li>
      <li><b>Přesnost:</b> $\sigma_{V_{ref}}=\sqrt{\sigma_{V_{be}}^2+\sigma_{V_{beR}}^2+\sigma_{Iazo}^2+\sigma_{\Delta V_{ber}}^2}$; dominuje chyba aktivní zátěže $\sigma_I/g_m$ (malá $g_m$!) → co nejdelší kanály M9, M10 (2,33 → 1,29 mV).</li>
      <li><b>Start:</b> stav s nulovým proudem je také stabilní → startovací obvod.</li>
      <li><b>Zbytková teplotní závislost:</b> $V_{BE}(T)$ není přesně lineární → mírně parabolická křivka (zakřivení); v bodě nulového TC je citlivost na teplotu až druhého řádu.</li>
      </ul>` }
  ] },

{ n: "Princip superpozice (chyby a šumy)", src: "skripta, kap. 3.1–3.2, str. 35–41",
  q: R`Vysvětlete princip superpozice: několik šumů (chyb) z různých míst se dostane do jednoho bodu a sečte se. Bere se, že šumí jen jedna věc a všechno ostatní je ideální.`,
  s: [
    { t: "Co říct jako první", x: R`<p>Obvod je pro malé změny (šum, rozptyly) <b>lineární</b>, proto můžeme každý zdroj chyby vyšetřit zvlášť. Necháme „šumět“ jen jeden zdroj, ostatní vynulujeme (jejich σ = 0), spočítáme jeho příspěvek na výstupu (nebo vstupu). Nakonec příspěvky sečteme: <b>nekorelované kvadraticky</b> (pod odmocninou), <b>korelované lineárně</b>.</p>` },
    { t: "Postup", x: R`<ol style="margin:1mm 0;padding-left:6mm">
      <li><b>Vypsat zdroje</b> chyb nebo šumu (nesouběh tranzistorů, rezistorů, šum každého tranzistoru a rezistoru).</li>
      <li><b>Jeden zdroj aktivní</b>, ostatní nulové: napěťový šumový zdroj = zkrat, proudový = rozpojení, rozptyl = 0.</li>
      <li><b>Přenést</b> jeho příspěvek do sledovaného bodu (přes zisk, $g_m$, dělič, derivaci – otázka 11).</li>
      <li><b>Sečíst</b>: nezávislé zdroje $\sqrt{x_1^2+x_2^2+\dots}$ (otázka 8). Nakonec <b>převést na vstup</b> dělením ziskem.</li>
      </ol>` },
    { t: "Příklady z kurzu", x: R`<ul>
      <li><b>Dvojstupňový OZ:</b> offset 2. stupně se na vstup přenese podělený ziskem 1. stupně: $\sigma_{V_{os}}=\sqrt{\sigma_{V_{os1}}^2+\left(\frac{\sigma_{V_{os2}}}{A_1}\right)^2}$.</li>
      <li><b>Součin $V_o=A\cdot V_r$:</b> nejdřív chybuje jen A: $V_{o1}=V_r(A+\sigma_A)$ → příspěvek $V_r\sigma_A$; pak jen $V_r$ → příspěvek $A\sigma_{V_r}$; $\sigma_{V_o}=\sqrt{(V_r\sigma_A)^2+(A\sigma_{V_r})^2}$.</li>
      <li><b>Šum dif. stupně s aktivní zátěží:</b> každý ze čtyř tranzistorů zvlášť → na výstupu $i_{n1},i_{n2},i_{p1},i_{p2}$ → $i_{nT}=\sqrt{2i_n^2+2i_p^2}$, $v_{ni}=i_{nT}/g_m$.</li>
      <li><b>BJT:</b> šum $r_b$ a kolektoru zvlášť převedené na vstup, pak $\sqrt{v_{nrB}^2+v_{nC}^2}$.</li>
      </ul>` },
    { t: "Proč to smíme", x: R`<p>Superpozice platí jen pro lineární obvody. Tranzistor lineární není (exponenciála, kvadratická charakteristika), ale rozptyly a šumy jsou <b>malé vůči pracovním hodnotám</b>, takže obvod v okolí pracovního bodu linearizujeme (malosignálový model) a v něm superpozice platí. Proto je rozptyl σ chápán jako <b>malosignálová „delta“</b>.</p>
      <div class="mem">Skripta: metoda formálně předpokládá, že σ má polaritu (+), což u rozptylu nemá smysl. Přesto vede ke správným výsledkům, protože se příspěvky stejně sčítají kvadraticky.</div>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Jak poznám korelované příspěvky?</b> Mají společný původ (tentýž zdroj se do výstupu dostane dvěma cestami). Ty sečtu nejdřív lineárně, např. $+i_{n1}/2-(-i_{n1}/2)=i_{n1}$.</li>
      <li><b>Proč převádět na vstup?</b> Aby šlo šum a offset porovnat se signálem nezávisle na zisku a aby šlo bloky skládat.</li>
      <li><b>Co když chyba není malá?</b> Linearizace přestane platit, výsledek je jen odhad – pak simulace (Monte Carlo).</li>
      </ul>` }
  ] },

{ n: "Derivace při superpozici", src: "skripta, kap. 3.2.5, str. 42–43",
  q: R`Jak se používají derivace při metodě superpozice?`,
  s: [
    { t: "Co říct jako první", x: R`<p>Derivace říká, jak citlivě výstup reaguje na změnu jednoho parametru – je to <b>„přenos“ daného zdroje chyby na výstup</b>. Superpozice říká „beru jeden parametr po druhém, ostatní jsou konstantní“, a to je přesně definice <b>parciální derivace</b>. Pro každý zdroj spočítám $\frac{\partial f}{\partial x_i}\sigma_i$ a příspěvky nekorelovaně sečtu.</p>` },
    { t: "Jedna proměnná – tečna", x: R`<p>Nelineární funkci linearizujeme v pracovním bodě: derivace = směrnice tečny. Rozptyl parametru se přes tečnu promítne do rozptylu výstupu:</p>
      \[\frac{df(p)}{dp}=\frac{\sigma_{V_p}}{\sigma_p}\quad\Rightarrow\quad\sigma_{V_p}=\frac{df(p)}{dp}\,\sigma_p\]` },
    { t: "Více proměnných – parciální derivace + superpozice", x: R`\[y=f(a,b,c):\quad\Delta y\approx\frac{\partial f}{\partial a}\Delta a+\frac{\partial f}{\partial b}\Delta b+\frac{\partial f}{\partial c}\Delta c\quad\Rightarrow\quad\sigma_y=\sqrt{\left(\frac{\partial f}{\partial a}\sigma_a\right)^2+\left(\frac{\partial f}{\partial b}\sigma_b\right)^2+\left(\frac{\partial f}{\partial c}\sigma_c\right)^2}\]
      <p>To je Taylorův rozvoj 1. řádu. Vyšší členy (∼σ²) zanedbáme, protože rozptyly jsou malé.</p>` },
    { t: "Příklady", x: R`<ul>
      <li><b>Ohmův zákon $I=V/R$:</b> $\frac{\partial I}{\partial V}=\frac1R$, $\frac{\partial I}{\partial R}=-\frac{V}{R^2}$ → $\sigma_I=\frac VR\sqrt{\left(\frac{\sigma_V}{V}\right)^2+\left(\frac{\sigma_R}{R}\right)^2}$ – totéž jako pravidlo pro podíl.</li>
      <li><b>Offset ze chyby proudu:</b> $V_{BE}=V_T\ln\frac{I}{I_S}$, $\frac{\partial V_{BE}}{\partial I}=\frac{V_T}{I}=\frac{1}{g_m}$ → $\sigma_{V_{BE}}=\frac{\sigma_I}{g_m}$. Vzorec $\sigma_{V_{os}}=\sigma_I/g_m$ je tedy derivace – <b>$g_m$ sama je derivace</b> $\partial I_C/\partial V_{BE}$.</li>
      <li><b>BG reference:</b> $V_{ref}=V_{BE}+2r\,\Delta V_{BE}$, $r=R_2/R_1$: $\frac{\partial V_{ref}}{\partial r}=2\Delta V_{BE}$, $\frac{\partial V_{ref}}{\partial\Delta V_{BE}}=2r$ → $\sigma_{\Delta V_{ber}}=2r\Delta V_{BE}\sqrt{\left(\frac{\sigma_r}{r}\right)^2+\left(\frac{\sigma_{\Delta V_{be}}}{\Delta V_{BE}}\right)^2}$.</li>
      <li><b>Odmocnina:</b> $g_m=\sqrt{2k_p\frac WL I_D}$ → relativní chyba se <b>půlí</b>: $\frac{\sigma_{g_m}}{g_m}=\frac12\sqrt{\left(\frac{\sigma_{k_p}}{k_p}\right)^2+\left(\frac{\sigma_I}{I}\right)^2}$.</li>
      </ul>` },
    { t: "Kdy derivaci potřebuju", x: R`<p>Pro součet, rozdíl, součin a podíl stačí hotová pravidla (ta z derivace vyjdou taky). Derivace se hodí, když je funkce složitější – logaritmus, exponenciála, odmocnina, zlomek s více proměnnými.</p>` },
    { t: "Na co se může doptat", x: R`<ul>
      <li><b>Proč stačí první derivace?</b> σ je malé, kvadratické členy jsou o řád menší.</li>
      <li><b>Co když je derivace nulová</b> (extrém funkce)? Pak první řád nic nedá a rozhoduje druhá derivace – např. $V_{BG}(T)$ v bodě nulového TC: citlivost na teplotu je jen přes zakřivení.</li>
      <li><b>Proč parciální?</b> Při derivaci podle jedné veličiny jsou ostatní konstanty, tedy mají nulový rozptyl – přesně předpoklad superpozice.</li>
      </ul>` }
  ] }
];
})();
