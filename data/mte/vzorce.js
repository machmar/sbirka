/* Panel „Vzorce a konstanty“: přehled vzorců z původní stránky MTE (HTML, ne TeX). */
window.VZORCE = [{ g: "Vzorce MTE", html: true, f: [
  ["TLV rezistor", "R = R<sub>□</sub>·l/w, &nbsp; A = l/w, &nbsp; S = P/P₀, &nbsp; w = √(S/A), &nbsp; l = A·w<br><small>s trimem navrhnout na 0,8·R; 1 W/in² = 1,55 mW/mm²</small>"],
  ["Vrstvový odpor", "R<sub>□</sub> = ρ/t<br><small>nezávisí na velikosti čtverce</small>"],
  ["TCR", "(R<sub>T</sub> − R₀)/(R₀·ΔT)·10⁶ [ppm/°C]<br><small>HTCR (25→125 °C), CTCR (25→−55 °C)</small>"],
  ["VCR", "(R₂ − R₁)/(R₁·ΔU)·10⁶ [ppm/V]<br><small>vždy záporný, roste s R<sub>□</sub>, klesá s délkou</small>"],
  ["Síto", "n = 25,4/(w+d) [mesh], A₀ = (w/(w+d))²<br><small>t ≈ 2–3 d; b<sub>min</sub> ≈ w + 2d</small>"],
  ["Šablona", "AR<sub>plocha</sub> = L·W / (2(L+W)·t) &gt; 0,66; &nbsp; W/t &gt; 1,5<br><small>kruh: D/(4t)</small>"],
  ["Teplo", "T<sub>j</sub> = T<sub>a</sub> + P·ΣR<sub>θ</sub>; &nbsp; R<sub>θ</sub> = d/(λ·S)<br><small>analogie: T ↔ U, P ↔ I, R<sub>θ</sub> ↔ R</small>"],
  ["Roztažnost", "ΔL = α·L₀·ΔT<br><small>nesoulad Δα·L₀·ΔT → pnutí ve spoji</small>"],
  ["Kvalita", "ppm = vady / (kusy · možné vady) · 10⁶<br><small>±3σ = 99,73 %</small>"],
  ["Indukčnost", "U = L·di/dt<br><small>bond drát ≈ 1 nH/mm</small>"],
  ["ESD", "I<sub>HBM</sub> = U/1500 Ω, &nbsp; E = ½CU²<br><small>HBM 100 pF; MM 200 pF</small>"],
  ["Difuze", "J = −D·dC/dx (1. Fickův), ∂C/∂t = D·∂²C/∂x² (2.)<br><small>D roste exponenciálně s T</small>"],
  ["4-bodová metoda", "R<sub>□</sub> = (π/ln2)·U/I ≈ 4,532·U/I<br><small>tenká vrstva, h ≪ s</small>"]
] }];
