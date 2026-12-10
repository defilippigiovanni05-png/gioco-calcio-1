// ===== V14: COPPE UEFA COL FORMATO VERO (36 SQUADRE, FASE CAMPIONATO, SPAREGGI, ANDATA E RITORNO) =====
const UEFA_RANK = ['Inghilterra', 'Italia', 'Spagna', 'Germania', 'Francia', 'Paesi Bassi', 'Portogallo', 'Belgio', 'Turchia', 'Repubblica Ceca', 'Grecia', 'Norvegia', 'Polonia', 'Danimarca', 'Austria', 'Svizzera', 'Scozia', 'Svezia', 'Croazia', 'Serbia', 'Ucraina', 'Romania', 'Bulgaria'];
const EU_NAMES = ['Champions League', 'Europa League', 'Conference League'];
const EU_KO = ['Spareggi', 'Ottavi di finale', 'Quarti di finale', 'Semifinale', 'Finale'];
function euRank(c) { return UEFA_RANK.indexOf(c) + 1; }
function euSpots(c) {
  const r = euRank(c); if (!r) return [];
  const eps = (S.eps || []).includes(c);
  let s;
  if (r <= 4) s = ['CL', 'CL', 'CL', 'CL', 'ELcup', 'EL', 'ECL'];
  else if (r === 5) s = ['CL', 'CL', 'CL', 'CLq', 'ELcup', 'EL', 'ECL'];
  else if (r === 6) s = ['CL', 'CL', 'CLq', 'ELcup', 'EL', 'ECLq'];
  else if (r <= 10) s = ['CL', 'CLq', 'ELcup', 'EL', 'ECLq'];
  else if (r <= 15) s = ['CLq', 'ELqcup', 'ECLq', 'ECLq'];
  else s = ['CLq', 'ECLqcup', 'ECLq', 'ECLq'];
  if (eps) { const i = s.lastIndexOf('CL'); s.splice(i + 1, 0, 'CL'); }
  return s;
}
// zone colorate delle classifiche coerenti con i posti veri
contSlots = (function (orig) {
  return function (country) {
    if (!euRank(country)) return orig(country);
    const s = euSpots(country); const n = k => s.filter(x => x.replace('cup', '').replace('q', '') === k).length;
    const cl = n('CL'), el = n('EL'), ecl = n('ECL');
    return [{ n: 'Champions League', from: 0, cnt: cl }, { n: 'Europa League', from: cl, cnt: el }, { n: 'Conference League', from: cl + el, cnt: ecl }];
  };
})(contSlots);
function euStr(id) { return Math.pow(Math.max(1, T(id).s - 45), 3); }
function euPickN(cands, n) { const pool = cands.slice(), out = []; while (out.length < n && pool.length) { const x = weightedPick(pool, euStr); out.push(x); pool.splice(pool.indexOf(x), 1); } return { won: out, lost: pool }; }
function buildUefa() {
  const used = new Set(); const dir = [[], [], []]; const q = [[], [], []]; const why = {};
  const W = S.uefaW || {};
  UEFA_RANK.forEach(c => {
    const key = c + '|0|0'; if (!S.G[key]) return;
    const ord = (S.last[key] || S.G[key]).filter(id => T(id) && T(id).c === c); const cup = S.cupW && S.cupW[c];
    const next = () => ord.find(id => !used.has(id));
    euSpots(c).forEach(sp => {
      let id = sp.endsWith('cup') && cup !== undefined && cup !== null && !used.has(cup) && ord.includes(cup) ? cup : next(); if (id === undefined) return;
      used.add(id); const lv = sp.startsWith('CL') ? 0 : sp.startsWith('EL') ? 1 : 2; const isQ = sp.includes('q');
      (isQ ? q : dir)[lv].push(id); why[id] = sp.endsWith('cup') && id === cup ? 'coppa nazionale' : isQ ? 'preliminari' : 'campionato';
    });
  });
  const move = (id, lv, txt) => { if (id === undefined || id === null || !T(id) || !euRank(T(id).c)) return; [0, 1, 2].forEach(k => { dir[k] = dir[k].filter(x => x !== id); q[k] = q[k].filter(x => x !== id); }); dir[lv].push(id); used.add(id); why[id] = txt; };
  if (W.cl !== undefined) move(W.cl, 0, 'detentrice della Champions');
  if (W.el !== undefined && !dir[0].includes(W.el)) move(W.el, 0, 'vincitrice dell’Europa League');
  if (W.ecl !== undefined && !dir[0].includes(W.ecl) && !dir[1].includes(W.ecl)) move(W.ecl, 1, 'vincitrice della Conference');
  const extra = () => { const out = []; UEFA_RANK.forEach(c => { (S.G[c + '|0|0'] || []).forEach(id => { if (!used.has(id)) out.push(id); }); }); return out; };
  const fill = (lv, cands) => { const need = Math.max(0, 36 - dir[lv].length); let pool = cands.filter(x => !dir[0].includes(x) && !dir[1].includes(x) && !dir[2].includes(x)); if (pool.length < need) { const ex = extra().filter(x => !pool.includes(x)).sort((a, b) => T(b).s - T(a).s).slice(0, need - pool.length + 6); ex.forEach(x => { used.add(x); why[x] = 'preliminari'; }); pool = pool.concat(ex); } const r = euPickN(pool, need); r.won.forEach(x => { dir[lv].push(x); why[x] = why[x] === 'campionato' ? 'preliminari' : why[x] || 'preliminari'; }); return r.lost; };
  const lost0 = fill(0, q[0]); const lost1 = fill(1, lost0.concat(q[1])); fill(2, lost1.concat(q[2]));
  [0, 1, 2].forEach(k => dir[k] = dir[k].slice(0, 36));
  return { y: S.year, t: dir, why, hold: W.cl };
}
function euMake(teams, lvl, hold) {
  const sorted = teams.slice().sort((a, b) => (b === hold) - (a === hold) || T(b).s - T(a).s); const pot = {}; sorted.forEach((id, i) => pot[id] = Math.floor(i / 9));
  const n = 36; const rounds = []; let arr = sorted.map((_, i) => i);
  for (let r = 0; r < n - 1; r++) { const pr = []; for (let i = 0; i < n / 2; i++) pr.push([arr[i], arr[n - 1 - i]]); rounds.push(pr); arr = [arr[0]].concat([arr[n - 1]], arr.slice(1, n - 1)); }
  let best = null, bc = 1e9;
  for (let t = 0; t < 250; t++) {
    const perm = shuffle(sorted.slice()); const rs = shuffle(rounds.map((_, i) => i)).slice(0, 8);
    let cost = 0; const cnt = {};
    rs.forEach(ri_ => rounds[ri_].forEach(([x, y]) => { const a = perm[x], b = perm[y]; if (T(a).c === T(b).c) cost += 3; (cnt[a] = cnt[a] || [0, 0, 0, 0])[pot[b]]++; (cnt[b] = cnt[b] || [0, 0, 0, 0])[pot[a]]++; }));
    for (const k in cnt) cnt[k].forEach(v => cost += Math.abs(v - 2));
    if (cost < bc) { bc = cost; best = { perm, rs }; }
  }
  const fx = best.rs.map((ri_, j) => rounds[ri_].map(([x, y], i) => (i + j) % 2 ? [best.perm[x], best.perm[y]] : [best.perm[y], best.perm[x]]));
  return { v2: true, name: EU_NAMES[lvl], lvl, teams: sorted, pot, fx, tab: newTable(sorted), md: 0, ko: -1, leg: 1, ties: [], hist: [], res: [], out: false, won: false, done: false };
}
function euSc(c, club, id, g) { if (club != null && g > 0) compAdd('eu', id, g); }
function euSimMd(c, club) {
  c.fx[c.md].forEach(([a, b]) => { if (club != null && (a === club || b === club)) return; const [x, y] = simScore(T(a).s, T(b).s, true); applyRes(c.tab, a, b, x, y); euSc(c, club, a, x); euSc(c, club, b, y); });
  c.md++; if (c.md === 8) euEndLP(c, club);
}
function euEndLP(c, club) {
  const o = sortTable(c.tab); c.lp = o; c.ko = 0; c.leg = 1;
  c.ties = []; for (let k = 0; k < 8; k++) c.ties.push({ a: o[8 + k], b: o[23 - k], ga: 0, gb: 0 });
  if (club != null) {
    const pos = o.indexOf(club);
    if (pos < 8) news('Chiudete la fase campionato di ' + c.name + ' al ' + (pos + 1) + '° posto: dritti agli ottavi!', '✅');
    else if (pos < 24) news((pos + 1) + '° posto nella fase campionato: vi aspettano gli spareggi di ' + c.name + '.', '⚔️');
    else { c.out = true; news('Eliminati nella fase campionato di ' + c.name + ' (' + (pos + 1) + '° posto).', '❌'); }
  }
}
function euShoot(a, b) { return R() < clamp(.5 + (T(a).s - T(b).s) / 100, .2, .8) ? a : b; }
function euSimLeg(c, club) {
  const fin = c.ko === 4;
  c.ties.forEach(t => {
    if (club != null && (t.a === club || t.b === club)) return;
    if (fin) { const [x, y] = simScore(T(t.a).s, T(t.b).s, false); t.ga += x; t.gb += y; euSc(c, club, t.a, x); euSc(c, club, t.b, y); t.w = x > y ? t.a : x < y ? t.b : euShoot(t.a, t.b); t.pens = x === y; return; }
    if (c.leg === 1) { const [x, y] = simScore(T(t.b).s, T(t.a).s, true); t.gb += x; t.ga += y; t.l1 = [t.ga, t.gb]; euSc(c, club, t.b, x); euSc(c, club, t.a, y); }
    else { const [x, y] = simScore(T(t.a).s, T(t.b).s, true); t.ga += x; t.gb += y; euSc(c, club, t.a, x); euSc(c, club, t.b, y); t.w = t.ga > t.gb ? t.a : t.ga < t.gb ? t.b : euShoot(t.a, t.b); t.pens = t.ga === t.gb; }
  });
  if (fin || c.leg === 2) euAdvance(c, club); else c.leg = 2;
}
function euAdvance(c, club) {
  const w = c.ties.map(t => t.w); const lpi = id => c.lp.indexOf(id); const tie = (x, y) => lpi(x) <= lpi(y) ? { a: x, b: y, ga: 0, gb: 0 } : { a: y, b: x, ga: 0, gb: 0 };
  c.hist.push({ r: c.ko, ties: c.ties });
  let nt = [];
  if (c.ko === 0) for (let i = 0; i < 8; i++) nt.push({ a: c.lp[i], b: w[7 - i], ga: 0, gb: 0 });
  else if (c.ko === 1) { const B = [0, 7, 3, 4, 1, 6, 2, 5]; for (let j = 0; j < 4; j++) nt.push(tie(w[B[2 * j]], w[B[2 * j + 1]])); }
  else if (c.ko === 2) for (let j = 0; j < 2; j++) nt.push(tie(w[2 * j], w[2 * j + 1]));
  else if (c.ko === 3) nt.push(tie(w[0], w[1]));
  else { c.done = true; c.champ = w[0]; c.ties = []; c.ko = 5; return; }
  c.ko++; c.leg = 1; c.ties = nt;
}
function euSimAll(c) { let g = 0; while (!c.done && g++ < 60) { if (c.ko < 0) euSimMd(c, null); else euSimLeg(c, null); } return c; }
// ---- setup a inizio stagione
setupCont = (function (orig) {
  return function (club) {
    const cn = T(club).c; if (!euRank(cn)) return orig(club);
    if (!S.uefa || S.uefa.y !== S.year) S.uefa = buildUefa();
    const lv = S.uefa.t.findIndex(l => l.includes(club)); if (lv < 0) return null;
    const c = euMake(S.uefa.t[lv], lv, S.uefa.hold); c.why = S.uefa.why[club] || 'campionato';
    return c;
  };
})(setupCont);
startSeason = (function (orig) {
  return function () {
    try { if (!S.uefa || S.uefa.y !== S.year) S.uefa = buildUefa(); } catch (e) { console.error(e); }
    orig(); const se = S.se; const c = se.cont; if (!c || !c.v2) return;
    const L = se.slots.filter(s => s.k === 'L').length; const ins = {};
    const add = (f, sl) => { const a = clamp(Math.round(L * f), 0, L - 1); (ins[a] = ins[a] || []).push(sl); };
    [.06, .11, .16, .21, .27, .32, .37, .42].forEach((f, i) => add(f, { k: 'E', st: 'lp', md: i }));
    [[.5, 0, 1], [.53, 0, 2], [.6, 1, 1], [.63, 1, 2], [.72, 2, 1], [.75, 2, 2], [.83, 3, 1], [.86, 3, 2], [.96, 4, 1]].forEach(([f, r, l]) => add(f, { k: 'E', st: 'ko', r, leg: l }));
    const old = se.slots.filter(s => s.k !== 'E'); const out = []; let lr = null;
    const flush = () => { if (lr !== null && ins[lr]) { ins[lr].forEach(x => out.push(x)); ins[lr] = null; } };
    old.forEach(s => { if (s.k === 'L' || s.k === 'P') flush(); if (s.k === 'L') lr = s.r; out.push(s); }); flush();
    se.slots = out; se.si = 0; skipInvalid();
    news(T(se.club).n + ' è nella ' + c.name + ' (' + (c.why || 'campionato') + '): fase campionato a 36 squadre, 8 partite.', '⭐');
  };
})(startSeason);
// ---- quale partita tocca al giocatore
function euTieOf(c, club) { return c.ties.find(t => t.a === club || t.b === club); }
function euPlayerIn(sl) { const se = S.se, c = se.cont; if (c.out || c.won || c.done) return false; if (sl.st === 'lp') return c.md === sl.md && c.ko < 0; return c.ko === sl.r && !!euTieOf(c, se.club); }
function euSimSlot(sl) { const se = S.se, c = se.cont; if (c.done) return; if (sl.st === 'lp') { if (c.ko < 0 && c.md === sl.md) euSimMd(c, se.club); } else if (c.ko === sl.r) euSimLeg(c, se.club); }
skipInvalid = (function (orig) {
  return function () {
    let g = 0;
    while (g++ < 100) {
      const se = S.se; const c = se && se.cont; let sv = null;
      if (c && c.v2) { sv = [c.out, c.won]; c.out = false; c.won = false; }
      try { orig(); } finally { if (sv) { c.out = sv[0]; c.won = sv[1]; } }
      const sl = se.slots[se.si]; if (!c || !c.v2 || !sl || sl.k !== 'E') break;
      if (euPlayerIn(sl)) break;
      euSimSlot(sl); se.si++;
    }
  };
})(skipInvalid);
slotInfo = (function (orig) {
  return function (sl = curSlot()) {
    const se = S.se, c = se && se.cont;
    if (!sl || sl.k !== 'E' || !c || !c.v2) return orig(sl);
    const club = se.club;
    if (sl.st === 'lp') { const pr = c.fx[c.md] && c.fx[c.md].find(x => x[0] === club || x[1] === club); if (!pr) return { label: c.name, done: true }; const home = pr[0] === club; return { label: c.name + ' · Fase campionato, giornata ' + (c.md + 1) + ' di 8', opp: home ? pr[1] : pr[0], home }; }
    const t = euTieOf(c, club); if (!t) return { label: c.name, done: true };
    const isA = t.a === club, opp = isA ? t.b : t.a;
    if (c.ko === 4) return { label: c.name + ' · FINALE', opp, home: true, neutral: true, ko: true };
    if (c.leg === 1) return { label: c.name + ' · ' + EU_KO[c.ko] + ' (andata)', opp, home: !isA };
    const my = isA ? t.ga : t.gb, th = isA ? t.gb : t.ga;
    return { label: c.name + ' · ' + EU_KO[c.ko] + ' (ritorno, andata ' + (isA ? th + '-' + my : my + '-' + th).replace(/^(\d+)-(\d+)$/, (m0, x, y) => x + '-' + y) + ')', opp, home: isA, ko: true, agg: my - th };
  };
})(slotInfo);
prepareSlot = (function (orig) {
  return function () { orig(); const se = S.se, c = se.cont, sl = curSlot(); if (!c || !c.v2 || !sl || sl.k !== 'E') return; const info = slotInfo(sl); (S.q || []).forEach(x => { if (x.kind === 'E') { x.agg = info.agg || 0; } }); };
})(prepareSlot);
applyMatch = (function (orig) {
  return function (ctx, r) {
    const se = S.se, c = se && se.cont;
    if (ctx.kind !== 'E' || !c || !c.v2) return orig(ctx, r);
    const club = se.club, sl = curSlot(), p = S.p;
    se.cont = { name: c.name, ko: -1, md: 0, g: [club, club, club, club], tab: {}, out: false, won: false, lvl: c.lvl };
    try { orig(ctx, r); } finally { se.cont = c; }
    const mine = r.played ? r.goals : 0; compAdd('eu', club, Math.max(0, r.gu - mine)); compAdd('eu', ctx.them.id, r.gt);
    c.res.push({ l: (sl.st === 'lp' ? 'G' + (c.md + 1) : EU_KO[c.ko] + (c.ko < 4 ? (c.leg === 1 ? ' and.' : ' rit.') : '')), opp: ctx.them.id, home: ctx.home, gu: r.gu, gt: r.gt, pw: r.penWin });
    if (sl.st === 'lp') {
      const hg = ctx.home ? r.gu : r.gt, ag = ctx.home ? r.gt : r.gu; applyRes(c.tab, ctx.home ? club : ctx.them.id, ctx.home ? ctx.them.id : club, hg, ag);
      euSimMd(c, club); return;
    }
    const t = euTieOf(c, club); if (!t) return; const isA = t.a === club;
    if (isA) { t.ga += r.gu; t.gb += r.gt; } else { t.gb += r.gu; t.ga += r.gt; }
    const fin = c.ko === 4;
    if (fin || c.leg === 2) {
      const my = isA ? t.ga : t.gb, th = isA ? t.gb : t.ga;
      t.w = my > th ? club : my < th ? (isA ? t.b : t.a) : (r.penWin === undefined ? euShoot(club, isA ? t.b : t.a) : r.penWin ? club : (isA ? t.b : t.a)); t.pens = my === th;
      const round = EU_KO[c.ko];
      euSimLeg(c, club);
      if (t.w !== club) { c.out = true; news('Eliminati da ' + T(isA ? t.b : t.a).n + ' in ' + c.name + ' (' + round + (fin ? '' : ', ' + my + '-' + th + ' totale') + ').', '❌'); }
      else if (c.done) { c.won = true; p.troph.push({ n: c.name, y: S.year + 1 }); news('CAMPIONI! Hai vinto la ' + c.name + '!', '🏆'); p.fame = clamp(p.fame + (c.lvl === 0 ? 10 : c.lvl === 1 ? 6 : 4), 0, 100); }
      else news('Passate il turno in ' + c.name + ': ora ' + EU_KO[c.ko] + '!' + (t.pens ? ' (ai rigori)' : ''), '✅');
    } else euSimLeg(c, club);
  };
})(applyMatch);
// ---- fine stagione: vincitrici di tutte le coppe, coppe nazionali, posti extra (EPS)
endSeason = (function (orig) {
  return function () {
    const se = S.se;
    try {
      if (S.uefa && S.uefa.y === S.year) {
        const comps = [0, 1, 2].map(lv => { if (se.cont && se.cont.v2 && se.cont.lvl === lv) { if (!se.cont.done) euSimAll(se.cont); return se.cont; } return euSimAll(euMake(S.uefa.t[lv], lv, S.uefa.hold)); });
        S.uefaW = { cl: comps[0].champ, el: comps[1].champ, ecl: comps[2].champ };
        S.uefaHist = (S.uefaHist || []).concat([{ y: S.year, w: [comps[0].champ, comps[1].champ, comps[2].champ] }]).slice(-25);
        const co = {}, nn = {}; comps.forEach((c, lv) => c.teams.forEach(id => { const k = T(id).c; const tb = c.tab[id]; co[k] = (co[k] || 0) + (tb.w * 2 + tb.d) * (lv === 2 ? .7 : 1); nn[k] = (nn[k] || 0) + 1; }));
        comps.forEach(c => c.hist.forEach(h => h.ties.forEach(t => { if (t.w !== undefined) co[T(t.w).c] = (co[T(t.w).c] || 0) + 1.5; })));
        S.eps = Object.keys(co).sort((a, b) => co[b] / nn[b] - co[a] / nn[a]).slice(0, 2);
        if (se.cont && se.cont.v2) { const ch = comps[se.cont.lvl].champ; if (ch !== se.club) news(T(ch).n + ' vince la ' + se.cont.name + '.', '🏆'); }
      }
      S.cupW = {};
      UEFA_RANK.forEach(c => {
        const key = c + '|0|0'; if (!S.G[key]) return;
        if (T(se.club).c === c && se.cup && se.cup.name === CLUBS[c].cup) { if (se.cup.won) { S.cupW[c] = se.club; return; } let al = se.cup.alive.slice(); if (al.length > 1 && !se.cup.out) al = al.filter(x => x !== se.club); let g = 0; while (al.length > 1 && g++ < 10) { const nx = []; for (let i = 0; i < al.length; i += 2) { const a = al[i], b = al[i + 1]; if (b === undefined) { nx.push(a); continue; } const [x, y] = simScore(T(a).s, T(b).s, true); nx.push(x > y ? a : x < y ? b : euShoot(a, b)); } al = nx; } if (al.length) { S.cupW[c] = al[0]; return; } }
        S.cupW[c] = weightedPick(S.G[key], euStr);
      });
    } catch (e) { console.error(e); }
    return orig();
  };
})(endSeason);
// ---- classifiche coppe europee
renderTables = (function (orig) {
  return function () {
    const se = S.se, c = se && se.cont;
    if (UI.tt !== 'eu' || !c || !c.v2) {
      let h = orig();
      if (UI.tt === 'eu' && !c && S.uefa) h += euOthersCard();
      return h;
    }
    const keep = UI.tt; UI.tt = '_none'; let h = orig(); UI.tt = keep;
    const club = se.club;
    const status = c.won ? '🏆 Campioni!' : c.out ? '❌ Eliminati' : c.ko < 0 ? 'Fase campionato · giornata ' + Math.min(8, c.md + 1) + ' di 8' : '✅ In corsa · ' + EU_KO[Math.min(4, c.ko)];
    h += `<div class="card"><div class="lbl">${esc(c.name)}</div><p>${status}</p><p class="mut small">Qualificati tramite: ${esc(c.why || 'campionato')}</p>${c.res.length ? c.res.map(x => `<div class="kv"><span>${esc(x.l)} · ${x.home ? 'vs' : '@'} ${esc(T(x.opp).n)}</span><b>${x.gu}-${x.gt}${x.pw !== undefined ? (x.pw ? ' (rig. ✅)' : ' (rig. ❌)') : ''}</b></div>`).join('') : ''}</div>`;
    const order = c.lp || sortTable(c.tab);
    h += `<div class="card"><div class="lbl">Fase campionato · classifica unica</div>${tableHTML(order, c.tab, club, i => i < 8 ? 'cl' : i < 24 ? 'po' : 'down')}<div class="mut small" style="margin-top:6px"><span style="color:#3d7bff">▌</span> 1-8 agli ottavi · <span style="color:var(--gold)">▌</span> 9-24 spareggi · <span style="color:var(--red)">▌</span> 25-36 eliminate</div></div>`;
    const tieRow = t => { const wa = t.w === t.a, wb = t.w === t.b; return `<div class="kv"><span>${t.a === club || t.b === club ? '<b>' : ''}${esc(T(t.a).n)}${wa ? ' ✅' : ''} - ${esc(T(t.b).n)}${wb ? ' ✅' : ''}${t.a === club || t.b === club ? '</b>' : ''}</span><b>${t.l1 || t.w !== undefined || t.ga || t.gb ? t.ga + '-' + t.gb + (t.pens ? ' (rig.)' : '') : 'da giocare'}</b></div>`; };
    if (c.ko >= 0 && !c.done) h += `<div class="card"><div class="lbl">${EU_KO[c.ko]}${c.ko < 4 ? ' · andata e ritorno' : ' · gara secca'}</div>${c.ties.map(tieRow).join('')}</div>`;
    c.hist.slice().reverse().forEach(hh => { h += `<div class="card"><div class="lbl">${EU_KO[hh.r]}</div>${hh.ties.map(tieRow).join('')}</div>`; });
    if (c.done) h += `<div class="card center"><p>🏆 ${esc(T(c.champ).n)} vince la ${esc(c.name)}</p></div>`;
    h += euOthersCard();
    return h;
  };
})(renderTables);
function euOthersCard() {
  if (!S.uefa) return '';
  let h = `<div class="card"><div class="lbl">Squadre UEFA ${S.uefa.y}/${String(S.uefa.y + 1).slice(2)}</div>${[0, 1, 2].map(lv => `<details><summary><b>${EU_NAMES[lv]}</b> · ${S.uefa.t[lv].length} squadre</summary><div class="chips">${S.uefa.t[lv].map(id => `<span class="chip ${S.se && id === S.se.club ? 'on' : ''}">${esc(T(id).n)}</span>`).join('')}</div></details>`).join('')}</div>`;
  if (S.uefaHist && S.uefaHist.length) h += `<div class="card"><div class="lbl">Albo d’oro recente</div>${S.uefaHist.slice().reverse().slice(0, 8).map(x => `<div class="kv"><span>${x.y}/${String(x.y + 1).slice(2)}</span><b class="small">${x.w.map(id => id === undefined ? '-' : esc(T(id).n)).join(' · ')}</b></div>`).join('')}<p class="mut small">Champions · Europa League · Conference</p></div>`;
  return h;
}
