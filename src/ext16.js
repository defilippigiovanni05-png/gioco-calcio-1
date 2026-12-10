// ===== V17: DILETTANTI REALI 2026/27 — TOSCANA (gironi di Massa-Carrara) E LIGURIA (gironi della Spezia) =====
// Fonti: C.R. Toscana C.U. n. 7 del 13/08/2026 (gironi regionali), D.P. Massa Carrara calendario Terza Categoria 2026/27,
// C.R. Liguria C.U. n. 5 del 31/07/2026 (organici Eccellenza, Promozione, Prima), D.P. La Spezia C.U. n. 10 2026/27 (Seconda girone F).
const DIL_RAW = {
  Toscana: [
    ['Eccellenza Toscana · Girone A', 'Coppa Italia Eccellenza Toscana', ['ART. IND. LARCIANESE', 'BELVEDERE CALCIO', 'CAMAIORE CALCIO SSD ARL', 'CASTELNUOVO GARFAGNANA US', 'FRATRES PERIGNANO 2019', 'FUCECCHIO A.S.D.', 'LAMPO MERIDIEN 1919 ASD', 'MOBILIERI PONSACCO', 'PIETRASANTA', 'REAL CERRETESE A.S.D.', 'REAL FORTE QUERCETA SRL', 'SAN GIULIANO F.C.', 'SPORTING CECINA 1929', 'TUTTOCUOIO 1957 S.M. SRL', 'VIAREGGIO CALCIO M.P.S.C.', 'ZENITH PRATO']],
    ['Promozione Toscana · Girone A', 'Coppa Italia Promozione Toscana', ['A.C. SETTIMELLO', 'AC MONTIGNOSO', 'AM AGLIANESE S.S.D. AR.L.', 'ATLETICO LUCCA S.C.', 'CALENZANO CALCIO SSDARL', 'CARRARESE GIOVANI', 'FORTE DEI MARMI 2015', 'FORTIS JUVENTUS 1909', 'INTERCOMUNALE MONSUMMANO', 'JOLO CALCIO', 'LANCIOTTO CAMPI V.S.D.', 'LUCO A.S.D.', 'MASSESE 1919 SSDRL', 'MONTELUPO A.S.D.', 'PONTEBUGGIANESE SRL', 'SAN MARCO AVENZA 1926']],
    ['Prima Categoria Toscana · Girone A', 'Coppa Toscana Prima Categoria', ['ACADEMY PORCARI', 'CALCI 2016', 'CGC CAPEZZANO PIANORE 1959', 'CHIESINA UZZANESE', "CITTA' DI CAPANNORI", 'CORSAGNA', 'CORSANICO', 'FIVIZZANESE', 'G.URBINO TACCOLA', 'MARGINONE 2000', 'MONTECARLO', 'MULAZZO', 'NEW TEAM S.G.', 'PIAZZA 55', 'ROMAGNANO CALCIO', 'TORRELAGHESE 2015']],
    ['Seconda Categoria Toscana · Girone A', 'Coppa Toscana Seconda Categoria', ['GRAGNOLESE', 'MASSAROSA 1925', 'MIGLIARINO VECCHIANO', 'MONTI UNIONE SPORTIVA', 'MONZONE 1926', 'PAPPIANA A.P.D.', 'PONTASSERCHIO', 'PONTREMOLI F.C. 1919', 'RICORTOLA 1972', 'SALAVETITIA SERAVEZZA FC', 'SAN MACARIO OLTRESERCHIO', 'SAN VITALE CANDIA A.S.D.', 'SERRICCIOLO', 'VALFREDDANA', 'VALLIZERI', 'VILLAFRANCHESE']],
    ['Terza Categoria Massa Carrara · Girone A', 'Coppa Provinciale Terza Categoria · Memorial M. Orlandi', ['ATLETICO CARRARA DEIMARMI', 'ATLETICO RONCHI', 'ATTUONI AVENZA', 'CINQUALE CALCIO', 'DON BOSCO FOSSONE', 'FILATTIERA CALCIO', 'ICF FOSDINOVO', 'MARMESE', 'PALLERONESE', 'PARTACCIA GS', 'PODENZANA 1969', 'POLISPORTIVA CARRARESE', 'ROYAL DALLAS', 'SPARTAK APUANE', 'SPORTING MARINA', 'TERRINCA CALCIO ASD']]
  ],
  Liguria: [
    ['Eccellenza Liguria · Girone unico', 'Coppa Italia Eccellenza Liguria', ['ALBISSOLE 1909', 'ARENZANO FOOTBALL CLUB', 'ATHLETIC CLUB ALBARO', 'BUSALLA CALCIO', 'CAIRESE', 'CAMPOMORONE SANT OLCESE', 'CARCARESE', 'FOOTBALL GENOVA CALCIO', 'GOLFOPARADISO PRO RECCO', 'LAVAGNESE 1919 A.S.D.', 'MOLASSANA BOERO A.S.D.', 'PIETRA LIGURE 1956', 'RIVASAMBA H.C.A.', 'SAMMARGHERITESE 1903', 'SAVONA F.B.C. 1907', 'VALLESCRIVIA 2018']],
    ['Promozione Liguria · Girone B', 'Coppa Italia Promozione Liguria', ['A.N.P.I. SPORT E. CASASSA', 'ANGELO BAIARDO', 'ATLETICO QUARTO', 'CA DE RISSI SG', 'CALVARESE 1923', 'CANALETTO SEPOR', 'CASARZA LIGURE', 'DON BOSCO SPEZIA CALCIO', 'FOLLO FOOTBALL CLUB', 'FOOTBALL CLUB BOGLIASCO', 'INTERCOMUNALE BEVERINO', 'LERICI F.C.', 'LEVANTO CALCIO', 'LITTLE CLUB JAMES', 'MAGRA AZZURRI', 'SAN DESIDERIO']],
    ['Prima Categoria Liguria · Girone D', 'Coppa Liguria Prima Categoria', ['ARCOLA GARIBALDINA', 'BRU.BORG.LUX', 'CADIMARE CALCIO', 'CALCIO POPOLARE SPEZIA', 'CEPARANA CALCIO', 'COLLI 2024', 'IRON FOX AMEGLIA', 'MAROLACQUASANTA', 'RICCO LE RONDINI', 'RIOMAIOR 1965', 'SAN LAZZARO LUNENSE', 'SANTERENZINA', 'SEGESTA SESTRI LEVANTE', 'SPORTING CLUB AURORA 1975', 'TARROS SARZANESE S.R.L.']],
    ['Seconda Categoria Liguria · Girone F', 'Coppa Liguria Seconda Categoria', ['ALBIANESE', 'BOLANESE', 'CASTELNOVESE', 'CEULA 2025', 'FORZA E CORAGGIO', 'MADONNETTA', 'MAMAS MIGLIARINESE', 'OLIMPIA PIANA BATTOLLA', 'POLISPORTIVA MONTEROSSO', 'REBOCCO 2024', 'ROMITO MAGRA 1922', 'SAN LAZZARO LUNENSE SQ.B', 'VEZZANO 2005']]
  ]
};
const DIL_KEEP = new Set(['AC', 'FC', 'US', 'GS', 'CGC', 'ICF', 'SG', 'HCA', 'APD', 'VSD', 'AM', 'ANPI', 'FBC', 'PSM', 'SC', 'MPSC']);
function dilName(raw) {
  let s = raw.replace(/\s+(A\.?S\.?D\.?|S\.?S\.?D\.?\s*A?\.?\s*R\.?\s*L\.?|SSD\.AR\.L\.|SSDARL|SSDRL|S\.R\.L\.|SRL|ASD|S\.S\.D\. AR\.L\.)\s*$/i, '').replace(/\s+(A\.?S\.?D\.?|SRL)\s*$/i, '').trim();
  return s.split(' ').map(w => { const bare = w.replace(/\./g, ''); if (DIL_KEEP.has(bare.toUpperCase()) || /^\d/.test(w) || /^[A-Z]\.[A-Z]/.test(w) && w.length <= 6) return w.toUpperCase(); return w.split(/([.'-])/).map(p => p.length ? p[0] + p.slice(1).toLowerCase() : p).join(''); }).join(' ').replace(/ Sq\.b$/i, ' sq. B').replace("Citta' ", 'Città ').replace(/ (Dei|Di|De|E|Le|Della|Del) /g, (m, w) => ' ' + w.toLowerCase() + ' ');
}
const DIL_S = [[34, 42], [29, 37], [25, 33], [21, 29], [17, 25]];
const LEGACY_REG = { Liguria: CLUBS.Liguria, Toscana: CLUBS.Toscana };
const REAL_REG = {};
['Liguria', 'Toscana'].forEach((reg, ri0) => {
  const rr = seeded(2627 + ri0);
  const tiers = DIL_RAW[reg].map(([name, cup, list], k) => { const names = list.map(dilName); for (let i = names.length - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); [names[i], names[j]] = [names[j], names[i]]; } return { name, cup, groups: [names], s: DIL_S[k] }; });
  REAL_REG[reg] = { lo: 34, hi: 42, cup: tiers[0].cup, tiers, reg: true, extra: true, real: true };
});
function useRegional(real) { ['Liguria', 'Toscana'].forEach(r => { CLUBS[r] = real ? REAL_REG[r] : LEGACY_REG[r]; }); }
useRegional(true);
unpackSave = (function (orig) { return function (txt) { let o = null; try { o = JSON.parse(txt); } catch (e) { } useRegional(!!(o && o.wv === 2)); orig(txt); S.wv = o && o.wv === 2 ? 2 : 1; }; })(unpackSave);
newCareer = (function (orig) { return function (cr) { useRegional(true); const r = orig(cr); S.wv = 2; return r; }; })(newCareer);
beginCreate = (function (orig) { return function () { useRegional(true); return orig(); }; })(beginCreate);
// ---------- regole: ultima serie senza retrocessioni (in Liguria la Terza non c'è), playoff e playout
rulesFor = (function (orig) {
  return function (key) {
    const [c, ts] = key.split('|'); const t = +ts; if (c !== 'Liguria' && c !== 'Toscana') return orig(key);
    const n = (S.G[key] || []).length; const last = t === CLUBS[c].tiers.length - 1;
    return { up: 1, po: [2, 5], poK: t === 0 ? 'none' : 'direct', pout: last ? null : [n - 3, n - 2], down: last ? 0 : 1 };
  };
})(rulesFor);
// ---------- coppe dei dilettanti: ogni categoria ha la sua
setupCup = (function (orig) {
  return function (club) {
    const tm = T(club); const C = CLUBS[tm.c]; if (!C || !C.real) return orig(club);
    const t = leagueOf(club).t; const tier = C.tiers[t];
    let parts = S.teams.filter(x => x.c === tm.c && S.tg[x.id] && leagueOf(x.id).t === t).map(x => x.id);
    let size = 2; while (size * 2 <= Math.min(parts.length, 32)) size *= 2;
    parts = shuffle(parts.filter(x => x !== club)).slice(0, size - 1); parts.push(club); shuffle(parts);
    return { name: tier.cup || C.cup, alive: parts, rounds: Math.round(Math.log2(size)), r: 0, out: false, won: false };
  };
})(setupCup);
// ---------- creazione: in Liguria non esiste la Terza Categoria
crStep4 = (function (orig) { return function () { const c = UI.cr; if (c && c.path === 'R' && CLUBS[c.reg || 'Liguria']) { const n = CLUBS[c.reg || 'Liguria'].tiers.length; if (c.rt === undefined || c.rt > n - 1) c.rt = n - 1; } return orig(); }; })(crStep4);
