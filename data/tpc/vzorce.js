/* Panel „Vzorce a konstanty“: tahák z podkladů (str. 99–102). */
(function () {
const R = String.raw;
window.VZORCE = [
  { g: "Výtěžnost, cena, kvalita", f: [
    ["výtěžnost (vždy ke konkrétní fázi)", R`Y=\frac{N_{vyhovující}}{N_{vyrobené}}`],
    ["cena dobrého kusu", R`C=\frac{\text{celkové náklady}}{\text{expedované dobré}}`],
    ["Poissonův model výtěžnosti (navíc)", R`Y=e^{-A D_0}`],
    ["podíl vadných, Williams–Brown (navíc)", R`DL=1-Y^{\,1-FC}`],
    ["podíl vadných mezi dodanými (a: zamítnutí dobrého, b: únik vadného)", R`\frac{(1-Y)\,b}{Y(1-a)+(1-Y)\,b}`],
    ["celkové náklady varianty, porovnávej při stejném N", R`C=C_{implementace}+C_{vývoj}+N\,C_{kus}`],
    ["efektivita multisite", R`MSE=1-\frac{t_N-t_1}{(N-1)\,t_1}`]
  ]},
  { g: "Poruchy a scan", f: [
    ["celkové pokrytí poruch", R`FC=\frac{N_d}{N_d+N_u+N_t}`],
    ["pokrytí testovatelných poruch", R`FC_t=\frac{N_d}{N_d+N_u}`],
    ["porucha zpoždění cesty", R`t_1+t_2+\dots>T_{CLOCK}`],
    ["čas posuvu scanu na vzor", R`T\approx\frac{L_{max}}{F_{shift}}`],
    ["IDDQ: rozhoduje rozptyl pozadí", R`I_{total}=I_{background}+I_{defect}`]
  ]},
  { g: "BIST", f: [
    ["perioda LFSR (primitivní polynom, nenulový seed)", R`T_{max}=2^n-1`],
    ["únik po N vzorech", R`P_{miss}=(1-P_d)^N`],
    ["počet vzorů (zaokrouhlit nahoru)", R`N\ge\frac{\ln(1-C)}{\ln(1-P_d)}`],
    ["aliasing m-bitového MISR", R`P\approx2^{-m}`],
    ["nový stav MISR (závisí na konvenci zapojení)", R`S'=(x\,S+Y)\bmod P(x)`]
  ]},
  { g: "Analogová měření", f: [
    ["dvouvodičové měření", R`V_{meas}=V_{DUT}+I\,R_{leads}`],
    ["zisk", R`G=\frac{\Delta y}{\Delta x}`],
    ["offset na výstupu", R`V_{off}=y_1-G\,x_1`],
    ["dolní propust 1. řádu", R`|A|=\frac{1}{\sqrt{1+(f/f_c)^2}}`],
    ["PSRR (napětí, proto 20)", R`PSRR=20\log\frac{V_{in}}{V_{out}}`],
    ["hystereze vstupu EN", R`V_{HYS}=V_{EN(RISE)}-V_{EN(FALL)}`],
    ["dropout při poklesu V_OUT o 3 %", R`V_{DO}=V_{IN}-V_{OUT}`]
  ]},
  { g: "Převodníky a FFT", f: [
    ["SNR (výkony, proto 10)", R`SNR=10\log\frac{P_s}{P_n}`],
    ["THD", R`THD=10\log\frac{P_h}{P_s}`],
    ["SNDR: sečti lineární výkony, ne dB", R`SNDR=10\log\frac{P_s}{P_n+P_h}`],
    ["SFDR", R`SFDR=10\log\frac{P_s}{P_{max,spur}}`],
    ["efektivní počet bitů", R`ENOB=\frac{SNDR-1{,}76}{6{,}02}`],
    ["koherence, k a N nesoudělná", R`\frac{f_{IN}}{f_s}=\frac{k}{N}`],
    ["rozlišení FFT", R`\Delta f=\frac{f_s}{N}`],
    ["LSB n-bitového převodníku", R`LSB=\frac{\text{rozsah}}{2^n}`],
    ["oversampling, jen ve zmenšeném pásmu", R`\Delta SNR=10\log(OSR)`]
  ]},
  { g: "Která metoda na co", html: true, f: [
    ["trvale zaseknutý uzel", "stuck-at vektory, scan, ATPG"],
    ["pomalá logika", "at-speed scan, transition nebo path delay"],
    ["můstek, který nemění logiku", "IDDQ"],
    ["přerušený tranzistor", "dvouvektorový test stuck-open"],
    ["studený spoj na desce", "boundary scan, EXTEST"],
    ["vadná logika za provozu v autě", "LBIST"],
    ["vadná paměť", "MBIST"],
    ["nízký zisk zesilovače", "specifikační měření na ATE"],
    ["zkreslení převodníku", "sinusový FFT test"],
    ["špatný kontakt pinu", "kontinuita přes ESD diodu"],
    ["vstup poškozený od ESD", "svod vstupu (IIL, IIH)"],
    ["zkrat napájení", "gross IDD hned po zapnutí"],
    ["rozdíl mezi sity nebo testery", "prohození kusů, známý dobrý kus"]
  ]},
  { g: "Injekce hodnoty control pointem", html: true, f: [
    ["AND", "CP = 0 vnutí <b>0</b>, normálně CP = 1"],
    ["NOR", "CP = 1 vnutí <b>0</b>, normálně CP = 0"],
    ["OR", "CP = 1 vnutí <b>1</b>, normálně CP = 0"],
    ["NAND", "CP = 0 vnutí <b>1</b>, normálně CP = 1"]
  ]},
  { g: "Krokový vizualizér", html: true, f: [
    ["Test_Conti na ETS-300 (NCV8177): kontinuita a práh EN", '<a href="test-conti/">otevřít</a>']
  ]}
];
})();
