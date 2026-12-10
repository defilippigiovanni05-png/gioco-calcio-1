// ===== V16: NAZIONALI — QUALIFICAZIONI, NATIONS LEAGUE, TORNEI COMPLETI, CALENDARIO E ROSA =====
const WIN_N = ['Settembre', 'Ottobre', 'Novembre', 'Febbraio', 'Marzo', 'Giugno'];
const WC_HOSTS = { 2030: ['Spagna', 'Portogallo', 'Marocco', 'Argentina', 'Uruguay', 'Paraguay'], 2034: ['Arabia Saudita'] };
const EU_HOSTS = { 2028: ['Inghilterra', 'Irlanda'], 2032: ['Italia', 'Turchia'] };
const CONF_TOUR_SIZE = { CONMEBOL: 16, CONCACAF: 16, CAF: 24, AFC: 24, OFC: 8 };
const WCQ_SPOTS = { CONMEBOL: 6, CAF: 9, AFC: 8, CONCACAF: 6, OFC: 1 };
function nS(n) { return NATMAP[n] ? NATMAP[n].s : 50; }
function nF(n) { return NATMAP[n] ? NATMAP[n].f : '🏳️'; }
function natList(conf) { return NATIONS.filter(x => x.c === conf && x.n !== 'Russia').map(x => x.n); }
function nRow() { return { p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 }; }
function rrRounds(n, double) {
  const m = n % 2 ? n + 1 : n; let arr = Array.from({ length: m }, (_, i) => i); const R = [];
  for (let r = 0; r < m - 1; r++) { const pr = []; for (let i = 0; i < m / 2; i++) { let a = arr[i], b = arr[m - 1 - i]; if (a >= n || b >= n) continue; pr.push((r + i) % 2 ? [a, b] : [b, a]); } R.push(pr); arr = [arr[0], arr[m - 1]].concat(arr.slice(1, m - 1)); }
  return double ? R.concat(R.map(pr => pr.map(([a, b]) => [b, a]))) : R;
}
function mkGroup(name, teams, mds, double = true, lg) {
  const R = rrRounds(teams.length, double); const fx = {};
  R.forEach((pr, k) => { const md = mds[Math.round(k * (mds.length - 1) / Math.max(1, R.length - 1))]; fx[md] = (fx[md] || []).concat(pr); });
  return { n: name, lg, t: teams, fx, tab: teams.map(nRow), res: [], dn: {} };
}
function gApply(g, md, i, j, x, y) {
  const k = md + ':' + i + ':' + j; if (g.dn[k]) return; g.dn[k] = 1;
  const A = g.tab[i], B = g.tab[j]; A.p++; B.p++; A.gf += x; A.ga += y; B.gf += y; B.ga += x;
  if (x > y) { A.w++; B.l++; A.pts += 3; } else if (x < y) { B.w++; A.l++; B.pts += 3; } else { A.d++; B.d++; A.pts++; B.pts++; }
  g.res.push([md, i, j, x, y]);
}
function gSort(g) { return g.t.map((_, i) => i).sort((a, b) => { const A = g.tab[a], B = g.tab[b]; return B.pts - A.pts || (B.gf - B.ga) - (A.gf - A.ga) || B.gf - A.gf || nS(g.t[b]) - nS(g.t[a]); }); }
function gRank(g) { return gSort(g).map(i => g.t[i]); }
function drawGroups(teams, nG, pre) {
  const s = teams.slice().sort((a, b) => nS(b) - nS(a)); const G = Array.from({ length: nG }, () => []);
  for (let p = 0; p * nG < s.length; p++) { const pot = shuffle(s.slice(p * nG, p * nG + nG)); pot.forEach((t, i) => G[i].push(t)); }
  return G.map((t, i) => ({ t, n: (pre || 'Girone ') + 'ABCDEFGHIJKLMNOP'[i] }));
}
function tieMk(a, b, mds, legs, neutral) { return { a, b, ga: 0, gb: 0, mds, legs, neutral: !!neutral, dn: {} }; }
function tieLegHome(t, md) { if (t.neutral) return null; return t.legs === 2 && md === t.mds[0] ? t.b : t.a; }
function tieApply(t, md, home, x, y) { if (t.dn[md]) return; t.dn[md] = 1; const away = home === t.a ? t.b : t.a; if (home === t.a) { t.ga += x; t.gb += y; } else { t.gb += x; t.ga += y; } if (Object.keys(t.dn).length >= t.legs) t.fin = true; return away; }
function tieWin(t, penWinFor) { if (t.w !== undefined) return t.w; if (t.ga !== t.gb) t.w = t.ga > t.gb ? t.a : t.b; else { t.pens = true; t.w = penWinFor !== undefined ? penWinFor : (R() < clamp(.5 + (nS(t.a) - nS(t.b)) / 100, .2, .8) ? t.a : t.b); } return t.w; }
// ---------- costruzione delle competizioni della stagione
function buildIntl(Y) {
  const E = Y + 1; const comps = [];
  const wc = E % 4 === 2, eu = E % 4 === 0;
  const all = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  if (wc || eu) {
    const T0 = natList('UEFA'); const nG = wc ? 12 : 10;
    comps.push({ id: 'uq', conf: 'UEFA', kind: 'Q', sub: wc ? 'WC' : 'EU', name: (wc ? 'Qualificazioni Mondiali ' : 'Qualificazioni Europei ') + E + ' · UEFA', groups: drawGroups(T0, nG).map(g => mkGroup(g.n, g.t, all)), ko: [], q: [], po: [], end: 9 });
  } else {
    if (!S.nlL) { const s = natList('UEFA').sort((a, b) => nS(b) - nS(a)); S.nlL = {}; s.forEach((n, i) => S.nlL[n] = i < 16 ? 'A' : i < 32 ? 'B' : i < 48 ? 'C' : 'D'); }
    const groups = [];
    ['A', 'B', 'C', 'D'].forEach(L => { const t = natList('UEFA').filter(n => (S.nlL[n] || 'D') === L); const nG = L === 'D' ? Math.max(1, Math.round(t.length / 3)) : Math.max(1, Math.round(t.length / 4)); drawGroups(t, nG, 'Lega ' + L + ' · Girone ').forEach((g, i) => groups.push(mkGroup('Lega ' + L + ' · Gruppo ' + (i + 1), g.t, [0, 1, 2, 3, 4, 5], true, L))); });
    comps.push({ id: 'nl', conf: 'UEFA', kind: 'NL', name: 'UEFA Nations League ' + Y + '/' + String(E).slice(2), groups, ko: [], q: [], po: [], end: 5 });
  }
  if (wc) {
    Object.keys(WCQ_SPOTS).forEach(cf => {
      const hosts = WC_HOSTS[E] || []; const t = natList(cf).filter(n => !hosts.includes(n)); if (!t.length) return;
      let groups;
      if (cf === 'CONMEBOL' || cf === 'OFC') groups = [mkGroup('Girone unico', t, all, false)];
      else { const nG = Math.max(Math.ceil(t.length / 6), Math.min(WCQ_SPOTS[cf], Math.floor(t.length / 3))); groups = drawGroups(t, nG).map(g => mkGroup(g.n, g.t, all)); }
      comps.push({ id: 'q' + cf, conf: cf, kind: 'CQ', name: 'Qualificazioni Mondiali ' + E + ' · ' + cf, groups, ko: [], q: [], po: [], end: 9, spots: WCQ_SPOTS[cf] });
    });
  }
  return { y: Y, E, comps, mdDone: {} };
}
// ---------- simulazione di una giornata e passaggi di fase
function intlSimMd(md) {
  const I = S.intl; if (!I) return;
  I.comps.forEach(c => {
    c.groups.forEach(g => (g.fx[md] || []).forEach(([i, j]) => { if (g.dn[md + ':' + i + ':' + j]) return; const [x, y] = simScore(nS(g.t[i]), nS(g.t[j]), true); gApply(g, md, i, j, x, y); }));
    c.ko.forEach(ph => ph.ties.forEach(t => { if (!t.mds.includes(md) || t.dn[md]) return; const h = tieLegHome(t, md) || t.a; const aw = h === t.a ? t.b : t.a; const [x, y] = simScore(nS(h), nS(aw), !t.neutral); tieApply(t, md, h, x, y); if (t.fin) tieWin(t); }));
  });
}
function intlAfter(md) {
  const I = S.intl; if (!I || I.mdDone[md]) return; I.mdDone[md] = 1;
  I.comps.forEach(c => {
    if (c.kind === 'Q' && md === 9) {
      const ranks = c.groups.map(g => gRank(g)); const win = ranks.map(r => r[0]), sec = ranks.map(r => r[1]);
      const thirdRows = c.groups.map(g => { const o = gSort(g); return { n: g.t[o[2]], r: g.tab[o[2]] }; }).sort((a, b) => b.r.pts - a.r.pts || (b.r.gf - b.r.ga) - (a.r.gf - a.r.ga));
      let po;
      if (c.sub === 'WC') { c.q = win.slice(); po = sec.concat(thirdRows.slice(0, 4).map(x => x.n)); }
      else { c.q = win.concat(sec); const rest = thirdRows.map(x => x.n).concat(c.groups.map(g => gRank(g)[3]).filter(Boolean)); po = rest.slice(0, 16); }
      po = po.filter(n => !c.q.includes(n)).sort((a, b) => nS(b) - nS(a)).slice(0, 16); c.po = po.slice();
      const paths = Math.floor(po.length / 4); const sf = [];
      for (let k = 0; k < paths; k++) { sf.push(tieMk(po[k], po[po.length - 1 - k], [10], 1)); sf.push(tieMk(po[paths + k], po[po.length - 1 - paths - k], [10], 1)); }
      c.ko.push({ n: 'Spareggi · semifinali', ties: sf, path: true });
    }
    if (c.kind === 'Q' && md === 10) { const sf = c.ko[0].ties; const fin = []; for (let k = 0; k < sf.length; k += 2) { const a = tieWin(sf[k]), b = tieWin(sf[k + 1]); fin.push(nS(a) >= nS(b) ? tieMk(a, b, [11], 1) : tieMk(b, a, [11], 1)); } c.ko.push({ n: 'Spareggi · finali', ties: fin }); }
    if (c.kind === 'Q' && md === 11 && c.ko[1]) { c.ko[1].ties.forEach(t => c.q.push(tieWin(t))); if (c.sub === 'EU') { (EU_HOSTS[I.E] || []).forEach(h => { if (!c.q.includes(h)) c.q.push(h); }); while (c.q.length > 24) { const ex = c.q.slice(20).filter(n => !(EU_HOSTS[I.E] || []).includes(n)).sort((a, b) => nS(a) - nS(b))[0]; c.q.splice(c.q.indexOf(ex), 1); } } }
    if (c.kind === 'CQ' && md === 9) {
      if (c.groups.length === 1) { const r = gRank(c.groups[0]); c.q = r.slice(0, c.spots); c.po = r.slice(c.spots, c.spots + 1); }
      else { c.q = c.groups.map(g => gRank(g)[0]); c.po = c.groups.map(g => ({ n: gRank(g)[1], r: g.tab[gSort(g)[1]] })).sort((a, b) => b.r.pts - a.r.pts).slice(0, 1).map(x => x.n); }
    }
    if (c.kind === 'NL' && md === 5) {
      const byL = L => c.groups.filter(g => g.lg === L).map(g => gRank(g));
      const A = byL('A'), B = byL('B'), C = byL('C');
      const qf = []; if (A.length >= 4) { qf.push(tieMk(A[0][0], A[1][1], [6, 7], 2)); qf.push(tieMk(A[1][0], A[0][1], [6, 7], 2)); qf.push(tieMk(A[2][0], A[3][1], [6, 7], 2)); qf.push(tieMk(A[3][0], A[2][1], [6, 7], 2)); }
      c.ko.push({ n: 'Lega A · quarti di finale', ties: qf });
      const ab = A.map((r, i) => B[i] ? tieMk(r[2], B[(i + 1) % B.length][1], [6, 7], 2) : null).filter(Boolean); c.ko.push({ n: 'Spareggi Lega A/B', ties: ab, pr: ['A', 'B'] });
      const bc = B.map((r, i) => C[i] ? tieMk(r[2], C[(i + 1) % C.length][1], [6, 7], 2) : null).filter(Boolean); c.ko.push({ n: 'Spareggi Lega B/C', ties: bc, pr: ['B', 'C'] });
    }
    if (c.kind === 'NL' && md === 7 && c.ko[0] && c.ko[0].ties.length === 4) { const w = c.ko[0].ties.map(t => tieWin(t)); c.ko.push({ n: 'Final Four · semifinali', ties: [tieMk(w[0], w[2], [8], 1, true), tieMk(w[1], w[3], [8], 1, true)], ff: 1 }); }
    if (c.kind === 'NL' && md === 8) { const sf = c.ko.find(p => p.ff === 1); if (sf) { const a = tieWin(sf.ties[0]), b = tieWin(sf.ties[1]); c.ko.push({ n: 'Final Four · finale', ties: [tieMk(a, b, [9], 1, true)], ff: 2 }); } }
    if (c.kind === 'NL' && md === 9) { const f = c.ko.find(p => p.ff === 2); if (f) { c.champ = tieWin(f.ties[0]); news(nF(c.champ) + ' ' + c.champ + ' vince la ' + c.name + '.', '🏆'); } }
  });
}
function intlMyMatch(md) {
  const I = S.intl, me = S.p.nat; if (!I) return null;
  for (const c of I.comps) {
    for (const g of c.groups) { const i = g.t.indexOf(me); if (i < 0) continue; const pr = (g.fx[md] || []).find(([a, b]) => a === i || b === i); if (pr) { const home = pr[0] === i; return { c, g, md, pr, home, opp: g.t[home ? pr[1] : pr[0]], label: c.name + ' · ' + g.n }; } }
    for (const ph of c.ko) for (const t of ph.ties) if ((t.a === me || t.b === me) && t.mds.includes(md)) { const h = tieLegHome(t, md); const opp = t.a === me ? t.b : t.a; const second = t.legs === 2 && md === t.mds[1]; const my = t.a === me ? t.ga : t.gb, th = t.a === me ? t.gb : t.ga; return { c, ph, t, md, home: h === null ? true : h === me, neutral: h === null, opp, ko: t.legs === 1 || second, agg: second ? my - th : 0, label: c.name + ' · ' + ph.n + (t.legs === 2 ? (second ? ' (ritorno, andata ' + my + '-' + th + ')' : ' (andata)') : '') }; }
  }
  return null;
}
function intlCtx(md) {
  const nat = NATMAP[S.p.nat]; const m = intlMyMatch(md);
  if (!m) { const confN = NATIONS.filter(x => x.c === nat.c && x.n !== nat.n && x.n !== 'Russia'); const opp = weightedPick(confN, x => 1 / (1 + Math.abs(x.s - nat.s) / 4)); return { kind: 'N', label: nat.f + ' Amichevole internazionale', us: { n: nat.n, s: nat.s, f: nat.f }, them: { n: opp.n, s: opp.s, f: opp.f }, home: R() < .5, ko: false, play: S.p.called, isNat: true, intl: { md, fr: true } }; }
  const o = NATMAP[m.opp] || { n: m.opp, s: 60, f: '🏳️' };
  return { kind: 'N', label: nat.f + ' ' + m.label, us: { n: nat.n, s: nat.s, f: nat.f }, them: { n: o.n, s: o.s, f: o.f }, home: m.home, neutral: m.neutral, ko: !!m.ko, agg: m.agg || 0, play: S.p.called, isNat: true, intl: { md } };
}
function intlRecord(md, r) {
  const m = intlMyMatch(md); if (!m) return; const me = S.p.nat;
  if (m.g) { const i = m.g.t.indexOf(me); const [a, b] = m.pr; const x = a === i ? r.gu : r.gt, y = a === i ? r.gt : r.gu; gApply(m.g, md, a, b, x, y); }
  else { const t = m.t; const home = m.neutral ? t.a : (m.home ? me : m.opp); const hg = home === me ? r.gu : r.gt, ag = home === me ? r.gt : r.gu; tieApply(t, md, home, hg, ag); if (t.fin) { const my = t.a === me ? t.ga : t.gb, th = t.a === me ? t.gb : t.ga; tieWin(t, my === th ? (r.penWin === undefined ? undefined : r.penWin ? me : m.opp) : undefined); if (t.w === me) news(nF(me) + ' ' + me + ' supera ' + m.opp + ' (' + m.ph.n + ')' + (t.pens ? ' ai rigori' : '') + '!', '✅'); else news(nF(me) + ' ' + me + ' eliminata da ' + m.opp + ' (' + m.ph.n + ').', '❌'); } }
}
function intlLazyFix() { (S.q || []).forEach((x, k) => { if (x.kind === 'N' && x.intl && x.intl.lazy) { const nx = intlCtx(x.intl.md); S.q[k] = nx; } }); }
// ---------- aggancio alla stagione: 6 finestre internazionali
startSeason = (function (orig) {
  return function () {
    orig(); const se = S.se;
    try {
      S.intl = buildIntl(S.year);
      const L = se.slots.filter(s => s.k === 'L').length; const ins = {};
      [.1, .25, .4, .58, .74, .9].forEach((f, i) => { const a = clamp(Math.round(L * f), 0, L - 1); (ins[a] = ins[a] || []).push({ k: 'N', i }); });
      const old = se.slots.filter(s => s.k !== 'N'); const out = []; let lr = null;
      const flush = () => { if (lr !== null && ins[lr]) { ins[lr].forEach(x => out.push(x)); ins[lr] = null; } };
      old.forEach(s => { if (s.k === 'L' || s.k === 'P') flush(); if (s.k === 'L') lr = s.r; out.push(s); }); flush();
      const cur = se.slots[se.si]; se.slots = out; se.si = Math.max(0, out.indexOf(cur));
      const my = S.intl.comps.find(c => c.groups.some(g => g.t.includes(S.p.nat))); if (my) se.nq.label = my.name;
    } catch (e) { console.error(e); }
  };
})(startSeason);
prepareSlot = (function (orig) {
  return function () {
    orig(); const sl = curSlot(); if (!sl || sl.k !== 'N' || !S.intl) return;
    const w = sl.i; const other = (S.q || []).filter(x => x.kind !== 'N');
    const a = intlCtx(2 * w); const b = intlCtx(2 * w + 1); b.intl.lazy = true;
    S.q = [a, b].concat(other);
  };
})(prepareSlot);
applyMatch = (function (orig) {
  return function (ctx, r) {
    orig(ctx, r);
    if (ctx.kind === 'N' && ctx.intl && S.intl) { try { if (!ctx.intl.fr) intlRecord(ctx.intl.md, r); intlSimMd(ctx.intl.md); intlAfter(ctx.intl.md); intlLazyFix(); } catch (e) { console.error(e); } }
  };
})(applyMatch);
finishSlot = (function (orig) {
  return function () {
    const sl = curSlot();
    if (sl && sl.k === 'N' && S.intl) { try { [2 * sl.i, 2 * sl.i + 1].forEach(md => { intlSimMd(md); intlAfter(md); }); } catch (e) { console.error(e); } }
    return orig();
  };
})(finishSlot);
// ---------- fine stagione: promozioni in Nations League e torneo estivo completo
function summerTour() {
  const E = S.year + 1, conf = NATMAP[S.p.nat].c;
  if (E % 4 === 2 && E > 2026) return { name: 'Mondiali ' + E, wc: true, conf: 'FIFA' };
  if (conf === 'UEFA' && E % 4 === 0) return { name: 'Europei ' + E, conf };
  if (conf !== 'UEFA' && contTournYear(conf, E)) return { name: NAT_TOURN[conf] + ' ' + E, conf };
  return null;
}
function tourTeams(tq) {
  const I = S.intl; const E = S.year + 1;
  if (tq.wc) {
    let q = (WC_HOSTS[E] || []).slice(); const extra = [];
    (I ? I.comps : []).forEach(c => { if (c.kind === 'Q' && c.sub === 'WC' || c.kind === 'CQ') { c.q.forEach(n => { if (!q.includes(n)) q.push(n); }); (c.kind === 'CQ' ? c.po : []).forEach(n => extra.push(n)); } });
    if (q.length < 20) q = q.concat(NATIONS.filter(x => x.n !== 'Russia').sort((a, b) => b.s - a.s).map(x => x.n).filter(n => !q.includes(n)).slice(0, 48 - q.length));
    shuffle(extra).sort((a, b) => nS(b) - nS(a) + rnd(-4, 4)).forEach(n => { if (q.length < 48 && !q.includes(n)) q.push(n); });
    if (q.length < 48) NATIONS.filter(x => x.n !== 'Russia' && !q.includes(x.n)).sort((a, b) => b.s - a.s).slice(0, 48 - q.length).forEach(x => q.push(x.n));
    while (q.length > 48) { const ex = q.filter(n => !(WC_HOSTS[E] || []).includes(n)).sort((a, b) => nS(a) - nS(b))[0]; q.splice(q.indexOf(ex), 1); }
    return q;
  }
  if (tq.conf === 'UEFA') { const c = I && I.comps.find(x => x.kind === 'Q' && x.sub === 'EU'); let q = c && c.q.length >= 20 ? c.q.slice() : natList('UEFA').sort((a, b) => nS(b) - nS(a)).slice(0, 24); return q.slice(0, 24); }
  let pool = natList(tq.conf); if (tq.conf === 'CONMEBOL') pool = pool.concat(natList('CONCACAF').sort((a, b) => nS(b) - nS(a)).slice(0, 6));
  const size = CONF_TOUR_SIZE[tq.conf] || 16; return pool.map(n => [n, nS(n) + rnd(-6, 6)]).sort((a, b) => b[1] - a[1]).slice(0, Math.min(size, pool.length - pool.length % 4)).map(x => x[0]);
}
function koName(n) { return { 32: 'Sedicesimi di finale', 16: 'Ottavi di finale', 8: 'Quarti di finale', 4: 'Semifinale', 2: 'Finale' }[n] || 'Turno'; }
function bracketOrder(n) { if (n <= 2) return [0, 1].slice(0, n); return bracketOrder(n / 2).reduce((a, x) => a.concat([x, n - 1 - x]), []); }
function buildTour(tq, teams) {
  const nG = Math.max(1, Math.round(teams.length / 4)); const groups = drawGroups(teams, nG).map(g => mkGroup(g.n, g.t, [0, 1, 2], false));
  const ksz = teams.length >= 48 ? 32 : teams.length >= 24 ? 16 : teams.length >= 16 ? 8 : 4;
  const me = S.p.nat; const nat = NATMAP[me];
  return { full: true, name: tq.name, groups, md: 0, ko: -1, ksz, ties: [], hist: [], out: !teams.includes(me), won: false, done: false, my: me, teams: [{ n: nat.n, s: nat.s, f: nat.f }], called: ovr() >= nat.s - 6 && S.p.inj <= 2, tab: [{ p: 0, pts: 0, gf: 0, ga: 0 }] };
}
function ftGroupsEnd(t) {
  const first = [], second = [], third = [];
  t.groups.forEach(g => { const o = gSort(g); first.push({ n: g.t[o[0]], r: g.tab[o[0]] }); second.push({ n: g.t[o[1]], r: g.tab[o[1]] }); if (o[2] !== undefined) third.push({ n: g.t[o[2]], r: g.tab[o[2]] }); });
  const srt = a => a.sort((x, y) => y.r.pts - x.r.pts || (y.r.gf - y.r.ga) - (x.r.gf - x.r.ga) || y.r.gf - x.r.gf);
  const seeds = srt(first).concat(srt(second), srt(third).slice(0, Math.max(0, t.ksz - 2 * t.groups.length))).map(x => x.n).slice(0, t.ksz);
  t.thirds = seeds.slice(2 * t.groups.length);
  const ord = bracketOrder(t.ksz); t.ties = []; for (let i = 0; i < ord.length; i += 2) t.ties.push(tieMk(seeds[ord[i]], seeds[ord[i + 1]], [0], 1, true));
  t.ko = 0; t.round = koName(t.ksz);
}
function ftSimGroupMd(t, skipMe) { t.groups.forEach(g => (g.fx[t.md] || []).forEach(([i, j]) => { if (skipMe && (g.t[i] === t.my || g.t[j] === t.my)) return; const [x, y] = simScore(nS(g.t[i]), nS(g.t[j]), false); gApply(g, t.md, i, j, x, y); })); }
function ftSimKo(t, skipMe) { t.ties.forEach(x => { if (x.w !== undefined || (skipMe && (x.a === t.my || x.b === t.my))) return; const [p, q] = simScore(nS(x.a), nS(x.b), false); x.ga = p; x.gb = q; tieWin(x); }); }
function ftNext(t) {
  t.hist.push({ n: t.round, ties: t.ties });
  if (t.ties.length === 1) { t.champ = t.ties[0].w; t.done = true; return; }
  const w = t.ties.map(x => x.w); const nt = []; for (let i = 0; i < w.length; i += 2) nt.push(tieMk(w[i], w[i + 1], [0], 1, true));
  t.ties = nt; t.ko++; t.round = koName(nt.length * 2);
}
function ftFinishRest(t) { let g = 0; while (!t.done && g++ < 20) { if (t.ko < 0) { ftSimGroupMd(t, false); t.md++; if (t.md === 3) ftGroupsEnd(t); } else { ftSimKo(t, false); ftNext(t); } } if (t.champ && !t.newsDone) { t.newsDone = true; news(nF(t.champ) + ' ' + t.champ + ' vince ' + t.name + '!', '🏆'); S.tourHist = (S.tourHist || []).concat([{ n: t.name, w: t.champ }]).slice(-20); } }
endSeason = (function (orig) {
  return function () {
    const r = orig();
    try {
      const I = S.intl;
      if (I) { for (let md = 0; md < 12; md++) { intlSimMd(md); intlAfter(md); } }
      const nl = I && I.comps.find(c => c.kind === 'NL');
      if (nl && S.nlL) {
        const Ls = ['A', 'B', 'C', 'D'];
        const nD = nl.groups.filter(g => g.lg === 'D').length; const moves = [];
        Ls.forEach((L, k) => { const gs = nl.groups.filter(g => g.lg === L); gs.forEach(g => { const rk = gRank(g); if (k > 0) moves.push([rk[0], Ls[k - 1]]); }); if (k < 3) { let fourth = gs.filter(g => g.t.length >= 4).map(g => ({ n: gRank(g)[3], r: g.tab[gSort(g)[3]] })); if (L === 'C') fourth = fourth.sort((a, b) => a.r.pts - b.r.pts || (a.r.gf - a.r.ga) - (b.r.gf - b.r.ga)).slice(0, nD); fourth.forEach(x => moves.push([x.n, Ls[k + 1]])); } });
        moves.forEach(([n, L]) => S.nlL[n] = L);
        nl.ko.filter(p => p.pr).forEach(p => p.ties.forEach(t => { const w = tieWin(t), l = w === t.a ? t.b : t.a; S.nlL[w] = p.pr[0]; S.nlL[l] = p.pr[1]; }));
        if (nl.champ === S.p.nat && S.p.called) { S.p.troph.push({ n: 'Nations League', y: S.year + 1 }); }
      }
      const tq = summerTour();
      if (tq) {
        const teams = tourTeams(tq); const ft = buildTour(tq, teams);
        const youthT = S.tour && S.tour.youth;
        if (!ft.out && !(youthT && !ft.called)) { S.tour = ft; S.sum.tour = tq.name; delete S.sum.tourMiss; }
        else {
          if (S.tour && !S.tour.youth) S.tour = null;
          if (!youthT) { S.sum.tourMiss = tq.name; delete S.sum.tour; }
          ftFinishRest(ft); S.tourLast = ft;
        }
      }
    } catch (e) { console.error(e); }
    return r;
  };
})(endSeason);
tourCtx = (function (orig) {
  return function () {
    const t = S.tour; if (!t || !t.full) return orig();
    const nat = t.teams[0]; let opp, label;
    if (t.ko < 0) { const g = t.groups.find(x => x.t.includes(t.my)); const i = g.t.indexOf(t.my); const pr = (g.fx[t.md] || []).find(([a, b]) => a === i || b === i); opp = g.t[pr[0] === i ? pr[1] : pr[0]]; label = t.name + ' · ' + g.n + ', giornata ' + (t.md + 1); }
    else { const x = t.ties.find(z => z.a === t.my || z.b === t.my); opp = x.a === t.my ? x.b : x.a; label = t.name + ' · ' + t.round; }
    const o = NATMAP[opp]; return { kind: 'T', label, us: { n: nat.n, s: nat.s, f: nat.f }, them: { n: o.n, s: o.s, f: o.f }, home: true, neutral: true, ko: t.ko >= 0, play: t.called, isNat: true };
  };
})(tourCtx);
tourApply = (function (orig) {
  return function (r) {
    const t = S.tour; if (!t || !t.full) return orig(r);
    if (t.ko < 0) {
      const g = t.groups.find(x => x.t.includes(t.my)); const i = g.t.indexOf(t.my); const pr = (g.fx[t.md] || []).find(([a, b]) => a === i || b === i);
      gApply(g, t.md, pr[0], pr[1], pr[0] === i ? r.gu : r.gt, pr[0] === i ? r.gt : r.gu);
      ftSimGroupMd(t, true); t.md++;
      if (t.md === 3) { ftGroupsEnd(t); const all = t.ties.some(x => x.a === t.my || x.b === t.my); t.tab[0].pts = g.tab[i].pts; if (all) news(t.my + ' passa il girone di ' + t.name + '!', '✅'); else { t.out = true; news(t.my + ' eliminata ai gironi di ' + t.name + '.', '❌'); ftFinishRest(t); } }
      return;
    }
    const x = t.ties.find(z => z.a === t.my || z.b === t.my); const isA = x.a === t.my;
    x.ga = isA ? r.gu : r.gt; x.gb = isA ? r.gt : r.gu; tieWin(x, r.gu === r.gt ? (r.penWin ? t.my : (isA ? x.b : x.a)) : undefined);
    ftSimKo(t, true); const round = t.round; ftNext(t);
    if (x.w !== t.my) { t.out = true; news(t.my + ' eliminata in ' + round + ' di ' + t.name + '.', '❌'); ftFinishRest(t); }
    else if (t.done) { t.won = true; if (t.called) { S.p.troph.push({ n: t.name.replace(/ \d+$/, ''), y: S.year }); S.p.fame = clamp(S.p.fame + 12, 0, 100); } news(t.my + ' VINCE ' + t.name.toUpperCase() + '!', '🏆'); ftFinishRest(t); }
  };
})(tourApply);
// ---------- interfaccia
function natTableHTML(g, zone, me) {
  const o = gSort(g);
  return `<div style="overflow-x:auto"><table class="tb"><tr><th>#</th><th class="l">Squadra</th><th>G</th><th>V</th><th>N</th><th>P</th><th>GF</th><th>GS</th><th>DR</th><th>Pt</th></tr>${o.map((i, k) => { const r = g.tab[i], n = g.t[i]; return `<tr class="${n === me ? 'me' : ''} ${zone ? zone(k, n) : ''}"><td>${k + 1}</td><td class="l">${nF(n)} ${esc(n)}</td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf}</td><td>${r.ga}</td><td>${r.gf - r.ga > 0 ? '+' : ''}${r.gf - r.ga}</td><td><b>${r.pts}</b></td></tr>`; }).join('')}</table></div>`;
}
function tieHTML(t, me) { const played = Object.keys(t.dn).length || t.w !== undefined; return `<div class="kv"><span>${t.a === me || t.b === me ? '<b>' : ''}${nF(t.a)} ${esc(t.a)}${t.w === t.a ? ' ✅' : ''} - ${nF(t.b)} ${esc(t.b)}${t.w === t.b ? ' ✅' : ''}${t.a === me || t.b === me ? '</b>' : ''}</span><b>${played ? t.ga + '-' + t.gb + (t.pens ? ' (rig.)' : '') : 'da giocare'}</b></div>`; }
function compZone(c, g) {
  if (c.kind === 'NL') return (k) => g.lg !== 'A' && k === 0 ? 'up' : g.lg === 'A' && k < 2 ? 'cl' : k === 2 && g.lg !== 'D' ? 'po' : k === 3 ? 'down' : '';
  if (c.kind === 'Q' || c.kind === 'CQ') return (k, n) => c.q.includes(n) ? 'up' : c.po.includes(n) ? 'po' : (S.intl.mdDone[9] ? '' : (c.sub === 'EU' ? (k < 2 ? 'up' : k === 2 ? 'po' : '') : c.kind === 'Q' ? (k === 0 ? 'up' : k === 1 ? 'po' : '') : (c.groups.length === 1 ? (k < c.spots ? 'up' : k === c.spots ? 'po' : '') : (k === 0 ? 'up' : ''))));
  return () => '';
}
function intlSection() {
  const I = S.intl, me = S.p.nat, p = S.p; let h = '';
  const L = natLevel();
  h += `<div class="card"><div class="lbl">Convocazione</div><p>${p.called ? '✅ Sei nella lista dei convocati della nazionale maggiore.' : L.lvl && L.lvl !== 'A' ? '🧒 Sei convocabile con la nazionale ' + L.name + '.' : '❌ Al momento non sei tra i convocati (serve ' + (NATMAP[me].s - 6) + ' di valutazione).'}</p></div>`;
  if (!I) return h;
  // calendario
  const rows = [];
  for (let md = 0; md < 12; md++) {
    const m = intlMyMatch(md); if (!m) continue;
    let res = '';
    if (m.g) { const i = m.g.t.indexOf(me); const x = m.g.res.find(z => z[0] === md && (z[1] === i || z[2] === i)); if (x) res = x[1] === i ? x[3] + '-' + x[4] : x[4] + '-' + x[3]; }
    else if (m.t.dn[md]) res = '✔︎';
    rows.push(`<div class="kv"><span>${WIN_N[Math.floor(md / 2)]} · ${m.home ? 'vs' : '@'} ${nF(m.opp)} ${esc(m.opp)}<br><span class="mut small">${esc(m.label)}</span></span><b>${res || 'da giocare'}</b></div>`);
  }
  h += `<div class="card"><div class="lbl">Calendario e risultati ${I.y}/${String(I.E).slice(2)}</div>${rows.join('') || '<p class="mut">Nessuna partita ufficiale in programma: solo amichevoli.</p>'}</div>`;
  // competizioni
  const comps = I.comps; UI.nc = UI.nc && comps.find(c => c.id === UI.nc) ? UI.nc : (comps.find(c => c.groups.some(g => g.t.includes(me))) || comps[0] || {}).id;
  const c = comps.find(x => x.id === UI.nc);
  if (c) {
    h += `<div class="seg">${comps.map(x => `<button class="${x.id === c.id ? 'on' : ''}" onclick="UI.nc='${x.id}';UI.ng=null;render()">${esc(x.conf === 'UEFA' ? (x.kind === 'NL' ? 'Nations League' : 'UEFA') : x.conf)}</button>`).join('')}</div>`;
    const myG = c.groups.findIndex(g => g.t.includes(me)); if (UI.ng === null || UI.ng === undefined || !c.groups[UI.ng]) UI.ng = myG >= 0 ? myG : 0;
    const g = c.groups[UI.ng];
    h += `<div class="card"><div class="lbl">${esc(c.name)}</div><div class="chips">${c.groups.map((x, i) => `<span class="chip ${i === UI.ng ? 'on' : ''}" onclick="UI.ng=${i};render()">${esc(x.n.replace('Lega ', '').replace(' · Gruppo ', '').replace('Girone ', '').replace('Girone unico', 'Unico'))}${x.t.includes(me) ? ' ★' : ''}</span>`).join('')}</div><b>${esc(g.n)}</b>${natTableHTML(g, compZone(c, g), me)}
    <div class="mut small" style="margin-top:6px">${c.kind === 'NL' ? (g.lg === 'A' ? '<span style="color:#3d7bff">▌</span> quarti di finale · ' : '<span style="color:var(--acc)">▌</span> promozione · ') + (g.lg !== 'D' ? '<span style="color:var(--gold)">▌</span> spareggio · ' : '') + '<span style="color:var(--red)">▌</span> retrocessione' : '<span style="color:var(--acc)">▌</span> qualificate · <span style="color:var(--gold)">▌</span> spareggi'}</div>
    ${g.res.length ? `<details><summary class="small">Risultati del girone (${g.res.length})</summary>${g.res.map(x => `<div class="kv small"><span>${nF(g.t[x[1]])} ${esc(g.t[x[1]])} - ${esc(g.t[x[2]])} ${nF(g.t[x[2]])}</span><b>${x[3]}-${x[4]}</b></div>`).join('')}</details>` : ''}</div>`;
    if (c.q.length) h += `<div class="card"><div class="lbl">Qualificate (${c.q.length})</div><div class="chips">${c.q.map(n => `<span class="chip ${n === me ? 'on' : ''}">${nF(n)} ${esc(n)}</span>`).join('')}</div>${c.po.length ? `<div class="lbl">Agli spareggi</div><div class="chips">${c.po.map(n => `<span class="chip ${n === me ? 'on' : ''}">${nF(n)} ${esc(n)}</span>`).join('')}</div>` : ''}</div>`;
    c.ko.slice().reverse().forEach(ph => { if (ph.ties.length) h += `<div class="card"><div class="lbl">${esc(ph.n)}</div>${ph.ties.map(t => tieHTML(t, me)).join('')}</div>`; });
    if (c.champ) h += `<div class="card center"><p>🏆 ${nF(c.champ)} ${esc(c.champ)} vince la ${esc(c.name)}</p></div>`;
  }
  const t = S.tour && S.tour.full ? S.tour : S.tourLast;
  if (t) h += `<div class="card"><div class="lbl">${esc(t.name)}${t === S.tour ? ' · in corso' : ''}</div>${t.champ ? `<p>🏆 ${nF(t.champ)} ${esc(t.champ)}</p>` : ''}<button class="btn ghost" onclick="openSheet(()=>ftHTML(${t === S.tour ? 'S.tour' : 'S.tourLast'}))">Gironi e tabellone</button></div>`;
  if (S.tourHist && S.tourHist.length) h += `<div class="card"><div class="lbl">Albo d’oro</div>${S.tourHist.slice().reverse().slice(0, 8).map(x => `<div class="kv"><span>${esc(x.n)}</span><b>${nF(x.w)} ${esc(x.w)}</b></div>`).join('')}</div>`;
  // rosa
  const sq = natSquad();
  h += `<div class="card"><div class="lbl">Rosa della nazionale (${sq.length})</div>${['POR', 'DIF', 'CEN', 'ATT'].map(rr => `<div class="mut small" style="margin-top:6px">${{ POR: 'Portieri', DIF: 'Difensori', CEN: 'Centrocampisti', ATT: 'Attaccanti' }[rr]}</div>${sq.filter(x => x.r === rr).map(x => `<div class="kv"><span>${x.me ? '<b>⭐ ' : ''}${esc(x.n)}${x.me ? '</b>' : ''}</span><span class="mut small">${esc(x.c)}</span></div>`).join('')}`).join('')}</div>`;
  return h;
}
function ftHTML(t) {
  if (!t) return '';
  let h = `<h3>${esc(t.name)}</h3>`;
  if (t.hist.length || t.ties.length) { const rounds = t.hist.concat(t.done ? [] : (t.ko >= 0 ? [{ n: t.round, ties: t.ties }] : [])); rounds.slice().reverse().forEach(r => { h += `<div class="card"><div class="lbl">${esc(r.n)}</div>${r.ties.map(x => tieHTML(x, t.my)).join('')}</div>`; }); }
  t.groups.forEach(g => { h += `<div class="card"><b>${esc(g.n)}</b>${natTableHTML(g, (k, n) => k < 2 ? 'up' : t.thirds && t.thirds.includes(n) ? 'po' : '', t.my)}</div>`; });
  return h + `<button class="btn" onclick="closeSheet()">Chiudi</button>`;
}
function natSquad() {
  const me = S.p.nat; if (S.natSq && S.natSq.y === S.year && S.natSq.nat === me) { const l = S.natSq.l.filter(x => !x.me); if (S.p.called) l.unshift({ n: S.p.nome + ' ' + S.p.cognome, r: S.p.ruolo, c: T(S.ct.club).n, me: true }); return l; }
  const clubs = S.teams.filter(t => t.c === me && S.tg[t.id] && S.tg[t.id].endsWith('|0|0')); const big = S.teams.filter(t => S.tg[t.id] && S.tg[t.id].endsWith('|0|0') && t.s >= 70);
  const l = []; const cnt = { POR: 3, DIF: 8, CEN: 8, ATT: 7 };
  Object.keys(cnt).forEach(r => { for (let i = 0; i < cnt[r]; i++) { const cl = R() < clamp((nS(me) - 60) / 30, .2, .85) && big.length ? weightedPick(big, t => Math.pow(t.s - 60, 2)) : clubs.length ? pick(clubs) : pick(big); l.push({ n: scorerName(me), r, c: cl ? cl.n : '' }); } });
  S.natSq = { y: S.year, nat: me, l }; return natSquad();
}
renderTables = (function (orig) {
  return function () { if (UI.tt !== 'nat') return orig(); let h = orig(); h = h.replace(/<div class="kv"><span>Punti nelle qualificazioni<\/span><b>[^<]*<\/b><\/div>/, ''); try { h += intlSection(); } catch (e) { console.error(e); } return h; };
})(renderTables);
renderTour = (function (orig) {
  return function () {
    const t = S.tour; if (!t || !t.full) return orig();
    const done = tourDone(); const g = t.groups.find(x => x.t.includes(t.my));
    let h = `<div class="scroll"><div class="card center"><div class="lbl">Estate ${S.year + 1}</div><h2>${esc(t.name)}</h2><p class="mut">${nF(t.my)} ${esc(t.my)} · ${t.called ? 'sei tra i convocati' : 'non convocato'}</p></div>`;
    h += `<div class="card"><div class="lbl">${esc(g.n)}</div>${natTableHTML(g, (k, n) => k < 2 ? 'up' : t.thirds && t.thirds.includes(n) ? 'po' : '', t.my)}<p>${t.won ? '🏆 CAMPIONI!' : t.out ? '❌ Eliminati' : t.ko >= 0 ? 'Prossimo turno: ' + t.round : 'Giornata ' + (t.md + 1) + ' di 3'}</p></div>`;
    h += `<button class="btn ghost" onclick="openSheet(()=>ftHTML(S.tour))">Tutti i gironi e il tabellone</button>`;
    h += done ? `<button class="btn" onclick="makeOffers();save();render()">Torna dal club: offerte di Lino</button>` : `<div class="row"><button class="btn" onclick="playTour(false)">Gioca ⚽</button><button class="btn ghost" onclick="playTour(true)">Simula ⏩</button></div>`;
    return h + `</div>`;
  };
})(renderTour);
