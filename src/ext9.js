// ===== V10: REGIONALI, PRIMAVERA, PLAYOFF/PLAYOUT, ZONE, PRESTITI, NOMI VERI, CLASSIFICA NELLE OFFERTE =====
// ---------- registrazione nuove leghe (in coda, così i vecchi salvataggi restano validi)
function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
(function registerExtras() {
  EXTRA_GROUPS.forEach(([c, t, s]) => { CLUBS[c].tiers[t].groups.push(s.split('|')); CLUBS[c].extraGroups = (CLUBS[c].extraGroups || 0) + 1; });
  ['Liguria', 'Toscana'].forEach((reg, ri0) => {
    const rr = seeded(1234 + ri0); const towns = REG_TOWNS[reg].slice(); for (let i = towns.length - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); [towns[i], towns[j]] = [towns[j], towns[i]]; }
    const tiers = REG_TIERS.map(([name], k) => ({ name: name + ' ' + reg, groups: [towns.slice(k * 16, k * 16 + 16).map(tw => REG_PREFIX[Math.floor(rr() * REG_PREFIX.length)] + tw + REG_SUFFIX[Math.floor(rr() * REG_SUFFIX.length)])], s: REG_TIERS[k].slice(1) }));
    CLUBS[reg] = { lo: 34, hi: 42, cup: 'Coppa Italia Dilettanti ' + reg, tiers, reg: true, extra: true };
  });
  CLUBS.Primavera = { lo: 38, hi: 50, cup: 'Coppa Italia Primavera', tiers: [{ name: 'Primavera 1', groups: [PRIMAVERA.map(n => n + ' Primavera')], s: [34, 45] }], reg: true, youth: true, extra: true };
})();
function buildWorld() {
  const teams = [], G = {};
  const addGroup = (cn, t, g, names, hi, lo) => { const key = cn + '|' + t + '|' + g; G[key] = []; names.forEach((n, i) => { const s = Math.round(hi - (hi - lo) * (i / Math.max(1, names.length - 1)) + rnd(-2, 2)); teams.push({ id: teams.length, n, c: cn, s }); G[key].push(teams.length - 1); }); };
  for (const cn in CLUBS) { const c = CLUBS[cn]; if (c.extra) continue; const ex = c.extraGroups || 0; c.tiers.forEach((tier, t) => { const ng = tier.groups.length - (t === 3 && cn === 'Italia' ? ex : 0); tier.groups.forEach((names, g) => { if (g >= ng) return; addGroup(cn, t, g, names, c.hi - 12 * t, c.lo - 10 * t); }); }); }
  EXTRA_GROUPS.forEach(([cn, t]) => { const c = CLUBS[cn]; const g = c.tiers[t].groups.length - 1; addGroup(cn, t, g, c.tiers[t].groups[g], c.hi - 12 * t, c.lo - 10 * t); });
  for (const cn in CLUBS) { const c = CLUBS[cn]; if (!c.extra) continue; c.tiers.forEach((tier, t) => tier.groups.forEach((names, g) => addGroup(cn, t, g, names, tier.s[1], tier.s[0]))); }
  return { teams, G };
}
function isReg(c) { return !!(CLUBS[c] && CLUBS[c].reg); }
function contSlots(country) {
  const conf = confOf(country); const comps = CONT[conf] || [];
  if (isReg(country)) return comps.map((n) => ({ n, from: 0, cnt: 0 }));
  const ranked = Object.keys(CLUBS).filter(c => confOf(c) === conf && !isReg(c)).sort((a, b) => CLUBS[b].hi - CLUBS[a].hi);
  const rk = ranked.indexOf(country);
  const base = conf === 'UEFA' ? (rk < 5 ? [4, 2, 1] : rk < 10 ? [2, 1, 1] : [1, 1, 1]) : conf === 'CONMEBOL' ? (rk < 2 ? [5, 4] : [3, 3]) : conf === 'CONCACAF' ? [4] : conf === 'AFC' ? (rk < 4 ? [3, 1] : [1, 1]) : [2, 1];
  return comps.map((n, i) => ({ n, from: base.slice(0, i).reduce((a, b) => a + b, 0), cnt: base[i] || 0 }));
}
function contPool(conf, level) {
  const pool = [];
  Object.keys(CLUBS).filter(c => confOf(c) === conf && !isReg(c)).forEach(c => {
    const key = c + '|0|0'; const order = S.last[key] || S.G[key]; if (!order) return;
    contSlots(c).forEach((sl, i) => { if (i === level) order.slice(sl.from, sl.from + sl.cnt).forEach(id => pool.push(id)); });
  });
  return pool;
}
setupCont = (function (orig) { return function (club) { if (isReg(T(club).c)) return null; return orig(club); }; })(setupCont);
setupCup = (function (orig) {
  return function (club) {
    const c = T(club).c; if (!isReg(c)) return orig(club);
    const ki = leagueOf(club); let parts = S.teams.filter(t => t.c === c && S.tg[t.id] && leagueOf(t.id).t <= Math.max(1, ki.t)).map(t => t.id);
    let size = 2; while (size * 2 <= Math.min(parts.length, 32)) size *= 2;
    parts = shuffle(parts.filter(x => x !== club)).slice(0, size - 1); parts.push(club); shuffle(parts);
    return { name: CLUBS[c].cup, alive: parts, rounds: Math.round(Math.log2(size)), r: 0, out: false, won: false };
  };
})(setupCup);
wageFor = (function (orig) { return function (clubId, o, role) { const w = orig(clubId, o, role); const t = T(clubId); if (t.c === 'Primavera') return Math.round(rnd(2500, 6000) / 500) * 500; if (isReg(t.c)) return Math.max(500, Math.round(w * .35 / 250) * 250); return w; }; })(wageFor);

// ---------- regole per girone
function grpKeys(c, t) { return Object.keys(S.G).filter(k => k.startsWith(c + '|' + t + '|')).sort((a, b) => +a.split('|')[2] - +b.split('|')[2]); }
function rulesFor(key) {
  const [c, ts, gs] = key.split('|'); const t = +ts, g = +gs; const n = (S.G[key] || []).length;
  if (c === 'Primavera') return { up: 0, down: 0 };
  if (c === 'Italia') {
    if (t === 0) return { up: 0, down: 3 };
    if (t === 1) return { up: 2, po: [3, 8], poK: 'direct', pout: [16, 17], down: 3 };
    if (t === 2) return { up: 1, po: [2, 5], poK: 'national', pout: [18, 19], down: 1 };
    if (t === 3) return { up: 1, po: [2, 5], poK: 'ripescaggio', down: ((g === 0 && S.G['Liguria|0|0']) || (g === 3 && S.G['Toscana|0|0'])) ? 1 : 0 };
  }
  if (c === 'Liguria' || c === 'Toscana') { const last = t === REG_TIERS.length - 1; return { up: 1, po: t === 0 ? null : [2, 5], poK: t === 0 ? 'none' : 'direct', pout: last ? null : [n - 3, n - 2], down: last ? 0 : 1 }; }
  const tiers = CLUBS[c].tiers; const ug = grpKeys(c, t).length || 1;
  const up = t === 0 ? 0 : (ug > 1 ? 1 : ((S.G[c + '|' + (t - 1) + '|0'] || []).length >= 18 ? 3 : 2));
  let down = 0; if (t < tiers.length - 1) { const lg = grpKeys(c, t + 1).length; const u = lg > 1 ? 1 : (n >= 18 ? 3 : 2); down = Math.round(u * lg / ug); }
  return { up, down };
}
function zoneCls(key, i, n) {
  const r = rulesFor(key); const pos = i + 1; const [c, t] = key.split('|');
  if (+t === 0 && !isReg(c)) { const sl = contSlots(c); for (let k = 0; k < sl.length; k++) if (i >= sl[k].from && i < sl[k].from + sl[k].cnt) return ['cl', 'el', 'co'][k]; }
  if (pos <= r.up) return 'up';
  if (r.po && pos >= r.po[0] && pos <= r.po[1]) return 'po';
  if (r.down && pos > n - r.down) return 'down';
  if (r.pout && pos >= r.pout[0] && pos <= r.pout[1]) return 'pout';
  return '';
}
function zoneLegend(key) {
  const [c, t] = key.split('|'); const r = rulesFor(key); const items = [];
  if (+t === 0 && !isReg(c)) contSlots(c).forEach((s, k) => { if (s.cnt) items.push([['cl', 'el', 'co'][k], s.n]); });
  if (r.up) items.push(['up', +t === 0 ? 'Promozione' : 'Promozione diretta']);
  if (r.po) items.push(['po', r.poK === 'none' ? 'Playoff' : 'Playoff']);
  if (r.pout) items.push(['pout', 'Playout']);
  if (r.down) items.push(['down', 'Retrocessione']);
  return items.length ? `<div class="legend">${items.map(([k, l]) => `<span><i class="z-${k}"></i>${esc(l)}</span>`).join('')}</div>` : '';
}

// ---------- playoff / playout della tua squadra (dopo l'ultima giornata)
startSeason = (function (orig) { return function () { orig(); const se = S.se; for (let i = 0; i < 4; i++) se.slots.push({ k: 'P', i }); se.po = null; skipInvalid(); }; })(startSeason);
function seedOrder(key) { return sortTable(S.se.tab); }
function poInit() {
  const se = S.se; if (se.po) return se.po;
  const r = rulesFor(se.key); const order = sortTable(se.tab); const pos = order.indexOf(se.club) + 1;
  let po = { done: true };
  if (r.po && pos >= r.po[0] && pos <= r.po[1]) { const teams = order.slice(r.po[0] - 1, r.po[1]); po = { type: 'playoff', teams, round: 0, alive: teams.slice(), done: false, k: r.poK }; }
  else if (r.pout && pos >= r.pout[0] && pos <= r.pout[1]) { const teams = order.slice(r.pout[0] - 1, r.pout[1]); po = { type: 'playout', teams, round: 0, alive: teams.slice(), done: false }; }
  se.po = po; return po;
}
function poPairs(po) {
  const a = po.alive; const seed = id => po.teams.indexOf(id);
  if (po.type === 'playout' || po.type === 'final') return [[a[0], a[1]]];
  if (a.length === 6) return [[a[2], a[5]], [a[3], a[4]]]; // le prime due aspettano
  if (a.length === 4 && po.teams.length === 6 && po.round === 1) return [[a[0], a[3]], [a[1], a[2]]];
  if (a.length === 4) return [[a[0], a[3]], [a[1], a[2]]];
  return [[a[0], a[1]]];
}
function poRoundName(po) { if (po.type === 'playout') return 'Playout'; if (po.type === 'final') return 'Finale nazionale playoff'; const a = po.alive.length; return a >= 6 ? 'Playoff · primo turno' : a === 4 ? 'Playoff · semifinale' : 'Playoff · finale'; }
skipInvalid = (function (orig) {
  return function () {
    orig(); const se = S.se;
    while (se.si < se.slots.length && se.slots[se.si].k === 'P') {
      const po = poInit();
      while (!po.done && !poPairs(po).some(p => p.includes(se.club))) { const prs = poPairs(po); poApplyRound(po, prs, prs.map(([a, b]) => { const [x, y] = simScore(T(a).s, T(b).s, true); return poAdvance(po, a, b, x, y); })); }
      if (se.po.done) { se.si++; continue; } break;
    }
    orig();
  };
})(skipInvalid);
slotInfo = (function (orig) {
  return function (sl = curSlot()) {
    if (!sl || sl.k !== 'P') return orig(sl);
    const se = S.se, po = poInit(); const pr = poPairs(po).find(p => p.includes(se.club));
    if (!pr) return { label: poRoundName(po), done: true };
    const opp = pr[0] === se.club ? pr[1] : pr[0];
    const myS = po.teams.indexOf(se.club), oS = po.teams.indexOf(opp);
    return { label: keyInfo(se.key).name + ' · ' + poRoundName(po), opp, home: po.type === 'final' ? true : myS < oS, po: true };
  };
})(slotInfo);
prepareSlot = (function (orig) {
  return function () {
    const sl = curSlot(); if (sl.k !== 'P') return orig();
    const info = slotInfo(sl); const se = S.se; const us = T(se.club), them = T(info.opp);
    S.q = [{ kind: 'P', label: info.label, us: { n: us.n, s: us.s, id: se.club }, them: { n: them.n, s: them.s, id: them.id }, home: info.home, neutral: false, ko: false, play: true }];
  };
})(prepareSlot);
function poAdvance(po, a, b, ga, gb) { const sa = po.teams.indexOf(a), sb = po.teams.indexOf(b); if (ga > gb) return a; if (gb > ga) return b; return sa <= sb ? a : b; }
function poSimToEnd(po) {
  while (!po.done) {
    const prs = poPairs(po); const winners = prs.map(([a, b]) => { const [x, y] = simScore(T(a).s, T(b).s, true); return poAdvance(po, a, b, x, y); });
    poApplyRound(po, prs, winners);
  }
}
function poApplyRound(po, prs, winners) {
  if (po.type === 'playout') { const [a, b] = prs[0]; po.loser = winners[0] === a ? b : a; po.saved = winners[0]; po.done = true; return; }
  if (po.type === 'final') { po.winner = winners[0]; po.done = true; return; }
  const losers = prs.map(([a, b], i) => winners[i] === a ? b : a);
  po.alive = po.alive.filter(x => !losers.includes(x)); po.round++;
  if (po.alive.length === 1) { po.winner = po.alive[0]; po.done = true; }
}
applyMatch = (function (orig) {
  return function (ctx, r) {
    orig(ctx, r);
    if (ctx.kind !== 'P') return;
    const se = S.se, po = se.po; const prs = poPairs(po);
    const winners = prs.map(([a, b]) => {
      if (a === se.club || b === se.club) { const me = se.club; const opp = a === me ? b : a; const gm = r.gu, go = r.gt; const w = poAdvance(po, me, opp, gm, go); if (po.type === 'final') return w; return w; }
      const [x, y] = simScore(T(a).s, T(b).s, true); return poAdvance(po, a, b, x, y);
    });
    poApplyRound(po, prs, winners);
    const lname = keyInfo(se.key).name;
    if (po.type === 'playout') { news(po.loser === se.club ? 'Playout perso: retrocessione.' : 'Playout vinto: salvezza conquistata!', po.loser === se.club ? '💔' : '😮‍💨'); }
    else if (!po.alive.includes(se.club) && po.type !== 'final') { news('Eliminati ai playoff di ' + lname + '.', '❌'); poSimToEnd(po); }
    else if (po.done && po.winner === se.club && po.k === 'national') { news('Playoff del girone vinti! Ora la finale nazionale per salire.', '🔥'); const others = grpKeys('Italia', 2).filter(k => k !== se.key).map(k => poSimGroup(k)).filter(Boolean); const rival = others.sort((x, y) => T(y).s - T(x).s)[0]; se.po = { type: 'final', teams: [se.club, rival], alive: [se.club, rival], done: false, k: 'final' }; }
    else if (po.done && po.winner === se.club) news('PLAYOFF VINTI! ' + (po.k === 'ripescaggio' ? 'Ora speriamo nel ripescaggio.' : 'Promozione!'), '🏆');
    else if (po.type === 'final' && po.done) news(po.winner === se.club ? 'FINALE NAZIONALE VINTA: PROMOZIONE!' : 'Finale nazionale persa. Si resta in Serie C.', po.winner === se.club ? '🏆' : '💔');
  };
})(applyMatch);
function poSimGroup(key) {
  const r = rulesFor(key); if (!r.po) return null;
  const teams = (key === S.se.key ? sortTable(S.se.tab) : S.G[key].slice().sort((a, b) => T(b).s - T(a).s)).slice(r.po[0] - 1, r.po[1]);
  const po = { type: 'playoff', teams, alive: teams.slice(), round: 0, done: false }; poSimToEnd(po); return po.winner;
}

// ---------- promozioni e retrocessioni (con playoff, playout, ripescaggi e regionali)
function promotions() {
  const se = S.se; const out = { up: null, down: null };
  S.finalPos = {}; for (const k in S.G) { const o = S.last[k] || S.G[k]; o.forEach((id, i) => S.finalPos[id] = { key: k, pos: i + 1, n: o.length }); }
  const mv = []; // [id, fromKey, toTier(country|tier) or fixed key, dir]
  const order = k => S.last[k] || S.G[k];
  const poWin = k => { if (k === se.key && se.po && se.po.type !== 'playout') { if (se.po.type === 'final') return null; if (se.po.done) return se.po.winner; } const r = rulesFor(k); if (!r.po) return null; const teams = order(k).slice(r.po[0] - 1, r.po[1]); const po = { type: 'playoff', teams, alive: teams.slice(), round: 0, done: false }; poSimToEnd(po); return po.winner; };
  const poutLoser = k => { if (k === se.key && se.po && se.po.type === 'playout' && se.po.done) return se.po.loser; const r = rulesFor(k); if (!r.pout) return null; const teams = order(k).slice(r.pout[0] - 1, r.pout[1]); const po = { type: 'playout', teams, alive: teams.slice(), round: 0, done: false }; poSimToEnd(po); return po.loser; };
  for (const cn in CLUBS) {
    if (cn === 'Primavera') continue;
    const tiersN = CLUBS[cn].tiers.length;
    for (let t = 0; t < tiersN; t++) {
      grpKeys(cn, t).forEach(k => {
        const r = rulesFor(k); const o = order(k); const n = o.length;
        if (t > 0 && r.up) { o.slice(0, r.up).forEach(id => mv.push([id, k, cn + '|' + (t - 1), 1])); }
        if (t > 0 && r.po && r.poK === 'direct') { const w = poWin(k); if (w) mv.push([w, k, cn + '|' + (t - 1), 1]); }
        if (r.down) { o.slice(n - r.down).forEach(id => mv.push([id, k, cn + '|' + (t + 1), -1])); }
        if (r.pout) { const l = poutLoser(k); if (l) mv.push([l, k, cn + '|' + (t + 1), -1]); }
      });
    }
  }
  // Serie C: finale nazionale playoff (1 promossa in più)
  if (S.G['Italia|2|0']) {
    let w; if (se.po && se.po.type === 'final' && se.po.done) w = se.po.winner;
    else { const ws = grpKeys('Italia', 2).map(k => poWin(k)).filter(Boolean); w = ws.length ? weightedPick(ws, id => Math.pow(T(id).s - 30, 2)) : null; }
    if (w) mv.push([w, S.tg[w], 'Italia|1', 1]);
    // Serie D: ripescaggi per pareggiare le retrocesse dalla C
    const cDown = mv.filter(m => m[1].startsWith('Italia|2|') && m[3] < 0).length; const dKeys = grpKeys('Italia', 3); const need = cDown - dKeys.length;
    if (need > 0) { const ws = dKeys.map(k => poWin(k)).filter(Boolean).sort((a, b) => T(b).s - T(a).s); ws.slice(0, need).forEach(id => mv.push([id, S.tg[id], 'Italia|2', 1])); }
  }
  // Serie D <-> Eccellenza regionali
  const dLink = { Liguria: 'Italia|3|0', Toscana: 'Italia|3|3' };
  for (const reg in dLink) if (S.G[reg + '|0|0'] && S.G[dLink[reg]]) {
    order(reg + '|0|0').slice(0, 1).forEach(id => mv.push([id, reg + '|0|0', dLink[reg], 1]));
    mv.forEach(m => { if (m[1] === dLink[reg] && m[3] < 0) m[2] = reg + '|0|0'; });
  }
  // applica: prima togli, poi metti nel girone più corto (o in quello fisso)
  const seen = new Set(); const moves = mv.filter(m => { if (seen.has(m[0])) return false; seen.add(m[0]); return true; });
  moves.forEach(([id, from]) => { S.G[from] = S.G[from].filter(x => x !== id); });
  moves.forEach(([id, from, to, dir]) => {
    let key = to; if (to.split('|').length === 2) { const [c, t] = to.split('|'); const ks = grpKeys(c, +t); key = ks.sort((a, b) => S.G[a].length - S.G[b].length)[0]; }
    if (!S.G[key]) { S.G[from].push(id); return; }
    S.G[key].push(id); T(id).s += dir * 2;
    if (id === se.club) out[dir > 0 ? 'up' : 'down'] = keyInfo(key).tierName;
  });
  rebuildTG();
  S.teams.forEach(t => { t.s = Math.round(clamp(t.s + rnd(-1.5, 1.5), 12, 92)); });
  return out;
}

// ---------- classifica nelle offerte
function standingOf(id) {
  let key = S.tg[id]; if (!key) return null; const se = S.se;
  if (S.phase !== 'season' && S.finalPos && S.finalPos[id]) { const f = S.finalPos[id]; const z = zoneCls(f.key, f.pos - 1, f.n); const sl = contSlots(f.key.split('|')[0]); const zt = z === 'cl' ? 'giocherà la ' + sl[0].n : z === 'el' ? 'giocherà la ' + sl[1].n : z === 'co' ? 'giocherà la ' + sl[2].n : z === 'up' ? 'promossa' : z === 'down' ? 'retrocessa' : z === 'po' ? 'ai playoff' : z === 'pout' ? 'ai playout' : ''; return { pos: f.pos, n: f.n, live: false, name: keyInfo(f.key).name, z, ztxt: (zt ? zt + ' · ' : '') + keyInfo(f.key).name }; }
  let order, live = false;
  if (S.phase === 'season' && se && key === se.key) { order = sortTable(se.tab); live = true; }
  else if (S.phase === 'season' && S.janTabs && S.janTabs[key]) { order = S.janTabs[key]; live = true; }
  else order = S.last[key] || S.G[key];
  const pos = order.indexOf(id) + 1; const n = order.length; const z = zoneCls(key, pos - 1, n);
  const zl = { cl: contSlots(key.split('|')[0])[0], el: contSlots(key.split('|')[0])[1], co: contSlots(key.split('|')[0])[2] };
  const ztxt = z === 'cl' || z === 'el' || z === 'co' ? (live ? 'zona ' : 'giocherà la ') + zl[z].n : z === 'up' ? (live ? 'zona promozione' : 'promossa') : z === 'po' ? 'zona playoff' : z === 'pout' ? 'zona playout' : z === 'down' ? (live ? 'zona retrocessione' : 'retrocessa') : '';
  return { pos, n, live, name: keyInfo(key).name, z, ztxt };
}
offerCard = (function (orig) {
  return function (o, btns, t, li) {
    let h = orig(o, btns, t, li);
    const st = standingOf(o.club);
    let extra = '';
    if (st && st.pos > 0) extra += `<div class="kv"><span>${st.live ? 'Classifica adesso' : 'Stagione scorsa'}</span><b>${st.pos}ª su ${st.n}${st.ztxt ? ' · ' + st.ztxt : ''}</b></div>`;
    if (o.kind === 'loan') extra = `<div class="tag" style="display:inline-block;margin:8px 0 2px;background:var(--gold)">Prestito di 1 anno · cartellino del ${esc(T(o.owner).n)}</div>` + extra;
    if (o.kind === 'recall') extra = `<div class="tag" style="display:inline-block;margin:8px 0 2px">Rientro dal prestito</div>` + extra;
    if (o.kind === 'pro') extra = `<div class="tag" style="display:inline-block;margin:8px 0 2px">Contratto da professionista in prima squadra</div>` + extra;
    return h.replace('<div class="kv"><span>Stipendio</span>', extra + '<div class="kv"><span>Stipendio</span>');
  };
})(offerCard);
// classifiche "live" per gennaio
finishSlot = (function (orig) {
  return function () {
    orig();
    if (S.jan && !S.janTabs) {
      const se = S.se; S.janTabs = {}; const done = se.slots.slice(0, se.si).filter(s => s.k === 'L').length / se.fx.length;
      S.jan.offers.forEach(o => { const k = S.tg[o.club]; if (!k || k === se.key || S.janTabs[k]) return; const ids = S.G[k]; const tab = newTable(ids); const games = Math.round((ids.length - 1) * 2 * done); for (let r = 0; r < games; r++) { const sh = shuffle(ids.slice()); for (let i = 0; i + 1 < sh.length; i += 2) { const [x, y] = simScore(T(sh[i]).s, T(sh[i + 1]).s, true); applyRes(tab, sh[i], sh[i + 1], x, y); } } S.janTabs[k] = sortTable(tab); });
    }
    if (!S.jan) S.janTabs = null;
  };
})(finishSlot);

// ---------- prestiti e Primavera nelle offerte
signContract = (function (orig) { return function (of) { orig(of); S.ct.owner = of.owner || null; S.ct.kind = of.kind || 'transfer'; }; })(signContract);
function parentOf(primId) { const n = T(primId).n.replace(' Primavera', ''); const t = S.teams.find(x => x.n === n && x.c === 'Italia'); return t ? t.id : null; }
function loanOffer(ownerId) {
  const o = ovr(); const ow = T(ownerId);
  let cand = S.teams.filter(t => S.tg[t.id] && t.id !== ownerId && t.id !== S.ct.club && !isReg(t.c) && t.s <= o + 2 && t.s >= o - 7);
  const same = cand.filter(t => t.c === ow.c); if (same.length >= 3) cand = same;
  if (!cand.length) return null;
  const lc = weightedPick(cand, t => Math.pow(Math.max(1, t.s - (o - 8)), 1.5));
  const of = makeOffer(lc.id); of.kind = 'loan'; of.owner = ownerId; of.years = 1;
  of.wage = Math.max(of.wage, Math.round(wageFor(ownerId, o, 'Riserva') * .5 / 500) * 500); return of;
}
offersByMerit = (function (orig) {
  return function (maxN, mid) {
    const r = orig(maxN, mid);
    r.offers = r.offers.filter(of => T(of.club).c !== 'Primavera');
    if (!mid && r.perf > 0 && R() < .45) { const o = ovr(); const big = S.teams.filter(t => S.tg[t.id] && !isReg(t.c) && t.s >= o + 4 && t.s <= o + 14 + S.p.fame / 10); if (big.length) { const ow = weightedPick(big, t => (['Italia', 'Inghilterra', 'Spagna', 'Germania', 'Francia'].includes(t.c) ? 2 : 1) * (t.c === T(S.ct.club).c ? 2 : 1)); const lo = loanOffer(ow.id); if (lo) r.offers.push(lo); } }
    return r;
  };
})(offersByMerit);
makeOffers = (function (orig) {
  return function () {
    orig();
    const p = S.p, o = ovr(), ct = S.ct, se = S.se;
    const perf = perfScore(se.st, sortTable(se.tab).indexOf(se.club), Object.keys(se.tab).length);
    if (ct.kind === 'loan' && ct.owner) {
      const ow = T(ct.owner); S.offers = S.offers.filter(x => x.kind !== 'renew');
      if (o >= ow.s - 4 && perf > 1) { const of = makeOffer(ct.owner); of.kind = 'recall'; of.years = 3; S.offers.unshift(of); S.linoMsg = 'Guagliò, ’o ' + ow.n + ' te vo’ arreto: hanno visto comme he jucato in prestito.'; }
      else { const lo = loanOffer(ct.owner); if (lo) S.offers.unshift(lo); S.linoMsg = 'Pe’ mo’ ’o ' + ow.n + ' nun te riporta a casa: n’ato prestito, o scigli n’ata squadra.'; }
      if (perf > 0 && R() < .5) { const buy = makeOffer(ct.club); buy.kind = 'transfer'; S.offers.push(buy); }
    }
    if (T(ct.club).c === 'Primavera') {
      S.offers = S.offers.filter(x => x.kind !== 'renew'); const par = parentOf(ct.club);
      if (par !== null && o >= T(par).s - 16 && perf > -2) { const of = makeOffer(par); of.kind = 'pro'; of.role = roleFor(par, o); of.years = 3; S.offers.unshift(of); S.linoMsg = 'Uè! ’A prima squadra d’’o ' + T(par).n + ' te vo’ cu ’o contratto ’e professionista!'; }
      else if (par !== null) { const lo = loanOffer(par); if (lo) S.offers.unshift(lo); }
      if (p.age < 19) { const st = makeOffer(ct.club, 'renew'); st.wage = Math.max(st.wage, 3000); S.offers.push(st); }
      if (!S.linoMsg) S.linoMsg = 'D’’a Primavera se passa ’o calcio overo, guagliò. Ecco chi te vo’.';
    }
    if (!S.offers.length && S.ct.years <= 0) { const lo = S.teams.filter(t => S.tg[t.id] && !isReg(t.c) && t.c !== 'Primavera' && t.s <= o && t.s >= o - 12); if (lo.length) S.offers.push(makeOffer(pick(lo).id)); }
  };
})(makeOffers);
// convocazioni in prima squadra dalla Primavera
finishSlot = (function (orig) {
  return function () {
    const p = S.p;
    if (S.ct && T(S.ct.club).c === 'Primavera' && p.inj <= 0) {
      const par = parentOf(S.ct.club);
      if (par !== null && ovr() >= T(par).s - 24 && R() < .18) {
        p.tot.prima = (p.tot.prima || 0) + 1; let g = 0; if (R() < .45) { g = R() < clamp((ovr() - T(par).s + 30) / 60, .05, .4) ? 1 : 0; p.tot.apps++; p.tot.goals += g; p.fame = clamp(p.fame + 1 + g * 2, 0, 100); news('Convocato in prima squadra con il ' + T(par).n + ': entri nel finale' + (g ? ' e SEGNI!' : '.'), g ? '⚽' : '🔝'); }
        else news('Convocato in prima squadra con il ' + T(par).n + ', ma resti in panchina. Che emozione lo stesso.', '🔝');
      }
    }
    orig();
  };
})(finishSlot);

// ---------- nomi veri nei marcatori
function scInit(se) {
  se.sc = {}; se.lg = 0; const used = new Set([S.p.nome + ' ' + S.p.cognome]);
  const uniq = c => { let n, t = 0; do { n = scorerName(isReg(c) ? 'Italia' : c); t++; } while (used.has(n) && t < 30); used.add(n); return n; };
  S.G[se.key].forEach(id => {
    const real = S.year < 2034 ? REAL_PLAYERS[T(id).n] : null;
    [.36, .2, .12].forEach((w, i) => { const nm = real && real[i] && !used.has(real[i]) ? (used.add(real[i]), real[i]) : uniq(T(id).c); se.sc[id + ':' + i] = { n: nm, t: id, g: 0, w: w * (i === 0 ? rnd(.85, 1.25) : 1) }; });
  });
}
const _igCastV10 = igCast;
igCast = function () { const c = _igCastV10(); if (!c.realDone && S.year < 2034) { c.realDone = true; const pool = S.G[S.tg[S.ct.club]].filter(id => id !== S.ct.club && REAL_PLAYERS[T(id).n]); if (pool.length) { const t = T(pick(pool)); const nm = REAL_PLAYERS[t.n][0]; c.rival = { n: nm, h: '@' + slug(nm.split(' ')[0]) + (nm.split(' ')[1] ? '.' + slug(nm.split(' ').slice(1).join('')) : '') + '_' + ri(7, 99), club: t.n }; } } return c; };

// ---------- creazione: Serie D, Primavera o regionali
function crStep4() {
  const c = UI.cr; c.path = c.path || 'D'; c.reg = c.reg || 'Liguria'; c.rt = c.rt === undefined ? 4 : c.rt;
  if (!c.S) { newCareer({ nome: c.nome || 'Marco', cognome: c.cognome || 'Rossi', nat: c.nat, ruolo: c.ruolo, stile: c.stile, num: c.num, look: c.look, st: crStats() }); c.S = S; }
  S = c.S;
  const key = c.path + c.reg + c.rt;
  if (c.offKey !== key) {
    let ids;
    if (c.path === 'D') ids = S.teams.filter(t => t.c === 'Italia' && S.tg[t.id] && S.tg[t.id].startsWith('Italia|3')).map(t => t.id).sort((a, b) => T(a).s - T(b).s).slice(0, 16);
    else if (c.path === 'P') ids = S.teams.filter(t => t.c === 'Primavera').map(t => t.id);
    else ids = (S.G[c.reg + '|' + c.rt + '|0'] || []).slice();
    c.dIds = ids; c.offers = shuffle(ids.slice()).slice(0, 3).map(id => firstOffer(id)); c.offKey = key;
  }
  const keep = S;
  const tabs = [['D', 'Serie D'], ['P', 'Primavera'], ['R', 'Regionali']];
  const lino = { D: 'Aggio parlato cu tre società ’e Serie D ca te vonno.', P: 'Tre Primavere ’e Serie A te vonno: si faje bbuono, ’a prima squadra te chiamma.', R: 'Vuò partì d’’o basso? Accussì te faje ’e ossa, ma ce vo’ tiempo pe’ saglì.' }[c.path];
  let h = `<div class="card lino"><div class="linoav">🧔🏻</div><div><b>Lino</b> · il tuo procuratore<p>"Uè ${esc(c.nome || 'campió')}! Je so’ Lino, ’o procuratore tuojo. ${lino} Scigli tu."</p></div></div>
  <div class="seg">${tabs.map(([k, n]) => `<button class="${c.path === k ? 'on' : ''}" onclick="UI.cr.path='${k}';render()">${n}</button>`).join('')}</div>`;
  if (c.path === 'R') h += `<div class="seg">${['Liguria', 'Toscana'].map(r => `<button class="${c.reg === r ? 'on' : ''}" onclick="UI.cr.reg='${r}';render()">${r}</button>`).join('')}</div><div class="seg">${REG_TIERS.map(([n], k) => `<button class="${c.rt === k ? 'on' : ''}" onclick="UI.cr.rt=${k};render()">${n}</button>`).join('')}</div>`;
  h += c.offers.map((o, i) => { S = keep; const x = offerCard(o, `<button class="btn" onclick="crSign(${i})">Firma</button>`, T(o.club), leagueOf(o.club)); return x; }).join('');
  h += `<button class="btn ghost" onclick="crPickOther()">Scegli un’altra squadra</button>`;
  S = null; return h;
}
function crPickOther() { const c = UI.cr; S = c.S; const list = c.dIds.slice().sort((a, b) => T(a).n.localeCompare(T(b).n)); UI.sheet = () => { S = c.S; const h = `<h3>Scegli la squadra</h3><div class="col">${list.map(id => `<button class="opt" onclick="crSignId(${id})">${badge(T(id).n, 28)} <b>${esc(T(id).n)}</b><span class="mut small">${esc(leagueOf(id).name)} · forza ${T(id).s}</span></button>`).join('')}</div>`; S = null; return h; }; S = null; render(); }
firstOffer = (function (orig) { return function (id) { const o = orig(id); if (T(id).c === 'Primavera') { o.kind = 'prim'; o.owner = parentOf(id); o.role = 'Titolare'; o.obj = objectiveFor('Titolare'); } return o; }; })(firstOffer);

janAccept = (function (orig) { return function (i) { orig(i); const se = S.se; for (let k = 0; k < 4; k++) se.slots.push({ k: 'P', i: k }); se.po = null; save(); }; })(janAccept);
crStep = (function (orig) { return function (d) { if (d < 0 && UI.cr && UI.cr.step === 4) { UI.cr.S = null; UI.cr.offKey = null; } return orig(d); }; })(crStep);
