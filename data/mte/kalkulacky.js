/* Kalkulačky z původní samostatné stránky MTE (sekce „Vzorce a kalkulačky“ a dvě kalkulačky z výkladu témat 3 a 10).
   Každá: id, name, note (do seznamu vlevo), html (políčka s id), volitelně ex (předvyplněná zadání) a out(v),
   která z hodnot políček (v(id): číslo, text výběru, nebo true/false u zaškrtávátka) vrátí HTML výsledku. */
(function () {
var f = function (v, d) { return isFinite(v) ? (+v.toPrecision(d || 3)).toLocaleString("cs-CZ", { maximumFractionDigits: 6 }) : "–"; };
var fx = function (v, d) { d = d == null ? 2 : d; return isFinite(v) ? v.toLocaleString("cs-CZ", { minimumFractionDigits: d, maximumFractionDigits: d }) : "–"; };
var bad = function (s) { return '<span class="bad">' + s + "</span>"; }, ok = function (s) { return '<span class="ok">' + s + "</span>"; };
var inp = function (id, label, val, extra) { return "<label><span>" + label + "</span>" + '<input type="number" id="' + id + '" value="' + val + '" step="any"' + (extra || "") + "></label>"; };

window.KALK = [
{
  id: "rez", name: "Návrh TLV rezistoru (HIO)", note: "R, pasta, U nebo P → w × l",
  html: '<div class="krow">' + inp("r_R", "Požadovaný odpor R [Ω]", 30000) + inp("r_Rs", "Vrstvový odpor pasty R<sub>□</sub> [Ω/□]", 10000) +
    '<label><span>Zadáno</span><select id="r_mode"><option value="U">napětí U max [V]</option><option value="P">výkon P [W]</option></select></label>' +
    inp("r_v", "Hodnota (U [V] / P [W])", 48) + inp("r_p0", "Měrné zatížení P₀", 60) +
    '<label><span>Jednotka P₀</span><select id="r_p0u"><option value="mw">mW/mm²</option><option value="win">W/in²</option></select></label></div>' +
    '<label class="kchk"><input type="checkbox" id="r_trim" checked> trimovat (navrhnout na 0,8·R – trimováním se odpor jen zvyšuje)</label>',
  ex: [
    ["8 kΩ, 10 kΩ/□, 0,1 W, 60 mW/mm², bez trimu", { r_R: 8000, r_Rs: 10000, r_mode: "P", r_v: 0.1, r_p0: 60, r_p0u: "mw", r_trim: false }],
    ["1 kΩ, 1 kΩ/□, 12 V, 40 W/in²", { r_R: 1000, r_Rs: 1000, r_mode: "U", r_v: 12, r_p0: 40, r_p0u: "win", r_trim: false }],
    ["30 kΩ, 10 kΩ/□, 48 V, 60 mW/mm², trim", { r_R: 30000, r_Rs: 10000, r_mode: "U", r_v: 48, r_p0: 60, r_p0u: "mw", r_trim: true }]
  ],
  out: function (v) {
    var R = v("r_R"), Rs = v("r_Rs"), mode = v("r_mode"), x = v("r_v"), trim = v("r_trim");
    var P0 = v("r_p0u") === "mw" ? v("r_p0") / 1000 : v("r_p0") / 645.16; /* W/mm² */
    var Rd = trim ? 0.8 * R : R, A = Rd / Rs, P = mode === "U" ? x * x / Rd : x, S = P / P0, w = Math.sqrt(S / A), l = A * w;
    var h = "Návrhová hodnota R<sub>d</sub> = " + (trim ? "0,8 · R = " : "") + "<b>" + f(Rd, 5) + " Ω</b> · počet čtverců A = R<sub>d</sub>/R<sub>□</sub> = <b>" + f(A, 4) + "</b><br>" +
      "P " + (mode === "U" ? "= U²/R<sub>d</sub> " : "") + "= <b>" + f(P * 1000, 4) + " mW</b> · P₀ = " + f(P0 * 1000, 4) + " mW/mm² · plocha S = P/P₀ = <b>" + f(S, 4) + " mm²</b><br>" +
      "➜ šířka <b>w = √(S/A) = " + fx(w, 4) + " mm</b>, délka <b>l = A · w = " + fx(l, 4) + " mm</b>";
    var n = [];
    if (Math.min(w, l) < 1) { var k = 1 / Math.min(w, l); n.push("⚠ Rozměr pod 1 mm (min. dle pravidel HIO). Zachovej A a zvětši: w = " + fx(w * k) + " mm, l = " + fx(l * k) + " mm (plocha jen roste → výkonově OK)."); }
    if (Math.max(w, l) > 5) n.push("⚠ Rozměr nad 5 mm – zvol pastu s jiným R<sub>□</sub> (aby A bylo blíž 1–3) nebo meandr.");
    if (A < 0.3 || A > 10) n.push("⚠ Počet čtverců " + f(A) + " je nevhodný – vyber jinou pastu.");
    if (Math.abs(A - 1) < 0.05 && trim) n.push("ℹ Rezistor ≈ 1 čtverec – podle zadání HIO se trimuje.");
    n.push("Celková délka tisku včetně přesahů vodiče 2 × 0,3 mm: " + fx(l + 0.6) + " mm.");
    return h + "<br><small>" + n.join("<br>") + "</small>";
  }
},
{
  id: "sito", name: "Parametry síta", note: "oko a vlákno → mesh, světlost",
  html: '<div class="krow">' + inp("m_w", "Šířka oka w [µm]", 45) + inp("m_d", "Průměr vlákna d [µm]", 18) + "</div>",
  out: function (v) {
    var w = v("m_w"), d = v("m_d"), p = w + d;
    return "Počet ok: <b>" + fx(10000 / p, 1) + " ok/cm</b> = <b>" + fx(25400 / p, 0) + " mesh</b> (ok/palec) · světlost A₀ = <b>" + fx(Math.pow(w / p, 2) * 100, 1) + " %</b><br>" +
      "tloušťka tkaniny ≈ " + fx(2 * d, 0) + "–" + fx(3 * d, 0) + " µm · orientační min. šířka čáry b<sub>min</sub> ≈ w + 2d = <b>" + fx(w + 2 * d, 0) + " µm</b>";
  }
},
{
  id: "sablona", name: "Šablona pro pájecí pastu – area ratio / aspect ratio", note: "otvor a tloušťka → uvolní se pasta?",
  html: '<div class="krow"><label><span>Tvar otvoru</span><select id="a_sh"><option value="r">obdélník L × W</option><option value="c">kruh (průměr D = W)</option></select></label>' +
    inp("a_l", "Délka otvoru L [mm]", 0.8) + inp("a_w", "Šířka otvoru W (nebo průměr D) [mm]", 0.3) + inp("a_t", "Tloušťka šablony t [mm]", 0.12) + "</div>",
  out: function (v) {
    var c = v("a_sh") === "c", L = v("a_l"), W = v("a_w"), t = v("a_t");
    var AR = c ? W / (4 * t) : (L * W) / (2 * (L + W) * t), AS = W / t;
    return "Area ratio = " + (c ? "D/(4t)" : "L·W / (2(L+W)·t)") + " = <b>" + fx(AR, 3) + "</b> " + (AR >= 0.66 ? ok("✓ (≥ 0,66 – pasta se dobře uvolní)") : bad("✗ (&lt; 0,66 – pasta zůstane v otvoru; tenčí šablona nebo větší otvor)")) +
      "<br>Aspect ratio W/t = <b>" + fx(AS) + "</b> " + (AS >= 1.5 ? ok("✓ (≥ 1,5)") : bad("✗ (&lt; 1,5)"));
  }
},
{
  id: "tcr", name: "TCR a VCR z naměřených hodnot", note: "dva odpory → ppm/°C nebo ppm/V",
  html: '<div class="krow">' + inp("t_r1", "Odpor R₁ [Ω]", 1000) + inp("t_r2", "Odpor R₂ [Ω]", 1015) + inp("t_x1", "Teplota T₁ (nebo napětí U₁)", 25) + inp("t_x2", "Teplota T₂ (nebo napětí U₂)", 125) + "</div>",
  out: function (v) {
    var r1 = v("t_r1"), r2 = v("t_r2"), k = (r2 - r1) / (r1 * (v("t_x2") - v("t_x1"))) * 1e6;
    return "Koeficient = (R₂ − R₁)/(R₁ · (x₂ − x₁)) · 10⁶ = <b>" + fx(k, 1) + "</b> ppm/°C (je-li x teplota) nebo ppm/V (je-li x napětí) · relativní změna " + fx((r2 - r1) / r1 * 100, 3) + " %";
  }
},
{
  id: "tcrdemo", name: "Změna odporu s teplotou", note: "R₀, TCR a posuvník T → R",
  html: '<div class="krow">' + inp("td_r", "Odpor R₀ [Ω] při T₀", 1000) + inp("td_t0", "Výchozí teplota T₀ [°C]", 25) + inp("td_tcr", "Teplotní koeficient TCR [ppm/°C]", 150) +
    '<label><span>Teplota T [°C] – posuvník</span><input type="range" id="td_t" min="-55" max="155" value="125"></label></div>' +
    "<small>Příklad z cvičení HIO: R = 1 kΩ, −40 → 80 °C: 50 ppm → 1006 Ω, 250 ppm → 1030 Ω, 1500 ppm → 1180 Ω, 6000 ppm → 1720 Ω.</small>",
  out: function (v) {
    var R0 = v("td_r"), T = v("td_t"), R = R0 * (1 + v("td_tcr") * 1e-6 * (T - v("td_t0")));
    return "T = <b>" + T + " °C</b> → R = <b>" + fx(R) + " Ω</b> (změna " + (R - R0 >= 0 ? "+" : "") + fx(R - R0) + " Ω = " + fx((R - R0) / R0 * 100, 3) + " %)";
  }
},
{
  id: "chladic", name: "Potřebný chladič", note: "P, teploty → max. R<sub>θSA</sub>",
  html: '<div class="krow">' + inp("h_p", "Ztrátový výkon P [W]", 20) + inp("h_ta", "Teplota okolí T<sub>a</sub> [°C]", 40) + inp("h_tj", "Max. teplota přechodu T<sub>j,max</sub> [°C]", 150) + inp("h_m", "Bezpečnostní rezerva [°C]", 25) +
    inp("h_jc", "Tepelný odpor přechod–pouzdro R<sub>θJC</sub> [K/W]", 1) + inp("h_cs", "Tepelný odpor pouzdro–chladič R<sub>θCS</sub> [K/W]", 0.3) + "</div>" +
    "<small>Pro výpočet T<sub>j</sub> při zadaném chladiči je níž tepelný obvod.</small>",
  out: function (v) {
    var tot = (v("h_tj") - v("h_m") - v("h_ta")) / v("h_p"), sa = tot - v("h_jc") - v("h_cs");
    return "Povolený celkový tepelný odpor R<sub>θJA</sub> = (T<sub>j,max</sub> − rezerva − T<sub>a</sub>)/P = <b>" + fx(tot) + " K/W</b><br>" +
      (sa > 0 ? "➜ chladič musí mít tepelný odpor <b>R<sub>θSA</sub> ≤ " + fx(sa) + " K/W</b>" : bad("✗ Nelze – už R<sub>θJC</sub> + R<sub>θCS</sub> je moc velké. Sniž výkon, T<sub>a</sub> nebo použij lepší pouzdro/TIM."));
  }
},
{
  id: "tepobv", name: "Tepelný obvod", note: "P a chladič → T<sub>j</sub>, T<sub>c</sub>, P<sub>max</sub>",
  html: '<div class="krow">' + inp("th_p", "Ztrátový výkon P [W]", 10) + inp("th_ta", "Teplota okolí T<sub>a</sub> [°C]", 40) + inp("th_jc", "Tepelný odpor přechod–pouzdro R<sub>θJC</sub> [K/W]", 1.5) +
    inp("th_cs", "Tepelný odpor pouzdro–chladič R<sub>θCS</sub> [K/W]", 0.5) + inp("th_sa", "Tepelný odpor chladič–okolí R<sub>θSA</sub> [K/W]", 4) + inp("th_tjmax", "Max. teplota přechodu T<sub>j,max</sub> [°C]", 150) + "</div>",
  out: function (v) {
    var P = v("th_p"), Ta = v("th_ta"), jc = v("th_jc"), cs = v("th_cs"), tm = v("th_tjmax");
    var R = jc + cs + v("th_sa"), Tj = Ta + P * R, Tc = Tj - P * jc, Ts = Tc - P * cs;
    return "R<sub>θJA</sub> = " + fx(R) + " K/W · T<sub>j</sub> = <b>" + fx(Tj, 1) + " °C</b> · T<sub>c</sub> = " + fx(Tc, 1) + " °C · T<sub>s</sub> = " + fx(Ts, 1) + " °C<br>" +
      (Tj > tm ? bad("✗ Překročeno T<sub>j,max</sub> o " + fx(Tj - tm, 1) + " °C – potřebuješ lepší chladič.") : ok("✓ Rezerva " + fx(tm - Tj, 1) + " °C.")) +
      " Max. výkon pro tento chladič: <b>" + fx((tm - Ta) / R) + " W</b>.";
  }
},
{
  id: "ppm", name: "ppm (vadovost)", note: "vady, kusy, spoje → ppm",
  html: '<div class="krow">' + inp("p_v", "Počet vad", 136) + inp("p_n", "Počet kusů (DPS)", 200) + inp("p_k", "Možných vad na kus (spojů)", 272) + "</div>",
  out: function (v) {
    var n = v("p_v"), N = v("p_n"), k = v("p_k"), ppm = n / (N * k) * 1e6;
    return "ppm = " + n + " / (" + N + " · " + k + ") · 10⁶ = <b>" + fx(ppm, 1) + " ppm</b> = " + fx(ppm / 1e4, 4) + " % · v průměru " + fx(n / N) + " vad na kus";
  }
},
{
  id: "ldidt", name: "Indukované napětí U = L·di/dt", note: "L, ΔI, Δt → U",
  html: '<div class="krow">' + inp("l_l", "Indukčnost L [nH]", 5) + inp("l_i", "Změna proudu ΔI [A]", 0.5) + inp("l_t", "Doba změny Δt [ns]", 1) + "</div>",
  out: function (v) {
    var L = v("l_l"), I = v("l_i"), t = v("l_t");
    return "U = L · ΔI/Δt = " + L + " nH · " + I + " A / " + t + " ns = <b>" + fx(L * I / t, 3) + " V</b> <small>(bond drát ≈ 1 nH/mm → 3 mm drát ≈ 3 nH)</small>";
  }
},
{
  id: "esd", name: "ESD výboj – HBM a MM", note: "napětí → špičkový proud, energie, třída",
  html: '<div class="krow">' + inp("e_u", "Napětí U [V]", 2000) +
    '<label><span>Model</span><select id="e_m"><option value="hbm">HBM (100 pF, 1500 Ω)</option><option value="mm">MM (200 pF, ≈ 0 Ω)</option></select></label></div>',
  out: function (v) {
    var U = v("e_u"), C, h;
    if (v("e_m") === "hbm") {
      C = 100e-12;
      h = "I<sub>peak</sub> ≈ U/R = <b>" + fx(U / 1500) + " A</b> · τ = RC = 150 ns · energie E = ½CU² = <b>" + fx(0.5 * C * U * U * 1e6, 1) + " µJ</b>";
      var cls = U < 250 ? "0" : U < 500 ? "1A" : U < 1000 ? "1B" : U < 2000 ? "1C" : U < 4000 ? "2" : U < 8000 ? "3A" : "3B";
      return h + "<br>Součástka odolná právě do tohoto napětí by měla třídu HBM <b>" + cls + "</b>.";
    }
    C = 200e-12; var Z = Math.sqrt(0.75e-6 / C);
    return "Oscilující výboj, I<sub>peak</sub> ≈ U/√(L/C) = U/" + fx(Z, 0) + " Ω = <b>" + fx(U / Z) + " A</b> (L ≈ 0,75 µH) · E = ½CU² = <b>" + fx(0.5 * C * U * U * 1e6, 1) + " µJ</b>";
  }
},
{
  id: "roztaz", name: "Tepelná roztažnost a pnutí", note: "α₁, α₂, ΔT → nesoulad v µm",
  html: '<div class="krow">' + inp("x_l", "Délka L₀ [mm]", 20) + inp("x_a1", "Roztažnost materiálu 1 α₁ [ppm/K]", 2.6) + inp("x_a2", "Roztažnost materiálu 2 α₂ [ppm/K]", 16) + inp("x_dt", "Změna teploty ΔT [K]", 100) + "</div>" +
    "<small>Roztažnost α (CTE): Si 2,6 · Al₂O₃ 6–7 · AlN 4,5 · Cu 17 · FR-4 14–17 ppm/K</small>",
  out: function (v) {
    var k = v("x_l") * v("x_dt") * 1e-3, d1 = v("x_a1") * k, d2 = v("x_a2") * k; /* ppm/K · mm · K → µm */
    return "ΔL₁ = <b>" + fx(d1) + " µm</b>, ΔL₂ = <b>" + fx(d2) + " µm</b> · rozdíl (nesoulad) = <b>" + fx(Math.abs(d2 - d1)) + " µm</b> – tuto deformaci musí přenést spoj (pájka, underfill, lepidlo).";
  }
}
];
})();
