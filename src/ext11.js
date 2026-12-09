// ===== V12: PALESTRA CON STATISTICHE A CASO, PRIMAVERA 2, CRESCITA DEI GIOVANI, RIGORI, MARCATORI E ASSIST IN COPPA =====
// ---------- palestra: ogni abbonamento allena 4 statistiche diverse, scelte a caso
function gymPool() { return S.p.ruolo === 'POR' ? ['par', 'men', 'frz', 'pas', 'acc', 'res', 'tec', 'vel'] : ['vel', 'acc', 'res', 'frz', 'tec', 'dri', 'pas', 'tir', 'pre', 'men', 'dif']; }
buyGym = (function (orig) { return function (g, k) { const r = orig(g, k); const p = S.p; if (p.gym && p.gym.left === 4 && !p.gym.ks) { p.gym.ks = shuffle(gymPool().slice()).slice(0, 4); return r + ' Questo mese il programma lavora su: ' + p.gym.ks.map(x => SNAME[x]).join(', ') + '.'; } return r; }; })(buyGym);
function goGym(focus) {
  const p = S.p; let e;
  if (!p.gym) return 'Non hai un abbonamento attivo.';
  if (e = needAct()) return e; if (p.inj > 0) return 'Sei infortunato: niente pesi.';
  if (!p.gym.ks) p.gym.ks = ['frz', 'res', 'vel', 'acc'];
  S.act--; const m = GYMS[p.gym.g].m[p.gym.k];
  const main = p.gym.k === 0 || !p.gym.ks.includes(focus) ? pick(p.gym.ks) : focus;
  const u = addXp(main, 4 * m); p.gym.ks.filter(k => k !== main).forEach(k => addXp(k, .8 * m));
  ADJ('en', -12); ADJ('fo', 2 + m * 1.5); STX(2); S.flags.trained = true;
  return 'Allenamento da ' + GYMS[p.gym.g].n + (p.gym.k === 2 ? ' con il personal trainer' : p.gym.k === 1 ? ' con la tua scheda' : '') + ': lavoro su ' + SNAME[main].toLowerCase() + '.' + upTxt(main, u);
}
openPlace = (function (orig) {
  return function (id) {
    if (id !== 'green' && id !== 'tony') return orig(id);
    const p = S.p; const g = id === 'green' ? 0 : 1; const G = GYMS[g]; const act = p.gym && p.gym.g === g; const ks = act ? (p.gym.ks || ['frz', 'res', 'vel', 'acc']) : null;
    const o = (txt, sub, call, dis) => `<button class="opt" ${dis ? 'disabled' : ''} onclick="${call}"><b>${txt}</b><span class="mut small">${sub}</span></button>`;
    openSheet(() => `<h3>${g ? '🏆' : '🌿'} ${G.n}</h3><p class="mut small">${G.d}. Abbonamento mensile (4 settimane): ogni volta che lo rifai il programma cambia e allena 4 statistiche diverse, scelte a caso. Migliori solo nei giorni in cui ci vai.</p>
    ${act ? `<div class="card"><b>Abbonamento attivo: ${PKG[p.gym.k]}</b><div class="mut small">Ancora ${p.gym.left} settimane · programma: ${ks.map(k => SNAME[k]).join(', ')}</div>${p.gym.k === 0 ? `<button class="btn" onclick="uiAct('gymgo')">Allenati (1 giorno, statistica a caso del programma)</button>` : `<div class="col" style="margin-top:8px">${ks.map(k => `<button class="opt" onclick="uiAct('gymgo','${k}')"><b>Lavora su ${SNAME[k]}</b><span class="mut small">${p.st[k]} · ${xpPct(k)}% al prossimo punto</span></button>`).join('')}</div>`}</div>` : ''}
    <div class="col">${PKG.map((n, k) => o(n + ' · ' + money(G.p[k]) + '/mese', PKGD[k] + ' · resa x' + G.m[k], `uiAct('gymbuy',[${g},${k}])`, p.gym && p.gym.left > 0)).join('')}</div>`);
  };
})(openPlace);

// ---------- Primavera 1 e Primavera 2
(function () { const P2 = ['Spezia', 'Cremonese', 'Parma', 'Como', 'Pisa', 'Palermo', 'Venezia', 'Bari', 'Cesena', 'Modena', 'Pescara', 'Reggiana', 'Cittadella', 'Perugia', 'Salernitana', 'Ternana', 'Ascoli', 'Catanzaro']; CLUBS.Primavera.tiers.push({ name: 'Primavera 2', groups: [P2.map(n => n + ' Primavera')], s: [28, 39] }); })();
rulesFor = (function (orig) { return function (key) { const [c, t] = key.split('|'); if (c === 'Primavera') return +t === 0 ? { up: 0, down: S.G['Primavera|1|0'] ? 2 : 0 } : { up: 2, down: 0 }; return orig(key); }; })(rulesFor);
promotions = (function (orig) {
  return function () {
    const out = orig(); const se = S.se;
    if (S.G['Primavera|1|0']) {
      const o1 = S.last['Primavera|0|0'] || S.G['Primavera|0|0'], o2 = S.last['Primavera|1|0'] || S.G['Primavera|1|0'];
      const down = o1.slice(-2).filter(id => S.G['Primavera|0|0'].includes(id)), up = o2.slice(0, 2).filter(id => S.G['Primavera|1|0'].includes(id));
      S.G['Primavera|0|0'] = S.G['Primavera|0|0'].filter(x => !down.includes(x)).concat(up); S.G['Primavera|1|0'] = S.G['Primavera|1|0'].filter(x => !up.includes(x)).concat(down);
      up.forEach(id => T(id).s += 2); down.forEach(id => T(id).s -= 2); rebuildTG();
      if (up.includes(se.club)) out.up = 'Primavera 1'; if (down.includes(se.club)) out.down = 'Primavera 2';
    }
    return out;
  };
})(promotions);
unpackSave = (function (orig) { return function (txt) { orig(txt); if (!S.G['Primavera|1|0']) { const ids = S.teams.filter(t => t.c === 'Primavera' && S.tg[t.id] === undefined).map(t => t.id); if (ids.length) { S.G['Primavera|1|0'] = ids; rebuildTG(); } } }; })(unpackSave);

// ---------- crescita: più sei giovane, più margine hai
function addXp(k, v) {
  const p = S.p; if (p.st[k] === undefined) return 0;
  const a = p.age; const af = a < 18 ? 1.35 : a < 20 ? 1.3 : a < 22 ? 1.2 : a < 25 ? 1.05 : a < 28 ? .9 : a < 31 ? .75 : a < 34 ? .5 : .2;
  let gain = v * af * (p.stx > 70 ? .6 : 1);
  if (p.st[k] >= p.pot + 2) gain *= .05; else if (p.st[k] >= p.pot - 3) gain *= .35;
  p.xp[k] = (p.xp[k] || 0) + gain;
  const need = x => 14 + Math.max(0, x - 30) * .5;
  let up = 0; while (p.xp[k] >= need(p.st[k]) && p.st[k] < 100) { p.xp[k] -= need(p.st[k]); p.st[k]++; up++; }
  return up;
}

// ---------- rigori: scegli tu dove calciare, il portiere sceglie dove tuffarsi
resolveChance = (function (orig) {
  return function (ok, q) {
    const m = UI.m; if (m.opt[3] !== 'pen') return orig(ok, q);
    const st = m.st; st.used.push(m.opt[1]); const dir = m.opt[4]; const kd = pick(['L', 'C', 'R', 'L', 'R']);
    const names = { L: 'a sinistra', C: 'centrale', R: 'a destra' }; const mm = m.curMin + "' ";
    let txt, rk;
    const inZ = q >= .7; const onTarget = inZ ? R() < .95 : R() < .55;
    if (!onTarget) { st.fails++; txt = pick(['❌ Rigore sbagliato: palla fuori!', '❌ Palo esterno, che peccato!', '❌ Alto sopra la traversa!']); rk = 'ko'; m.feed.unshift(mm + 'Rigore sbagliato da ' + esc(S.p.cognome) + '.'); }
    else if (kd === dir && R() < (dir === 'C' ? .85 : .7)) { st.fails++; txt = '🧤 Il portiere si tuffa ' + names[kd] + ' e para!'; rk = 'ko'; m.feed.unshift(mm + 'Rigore parato a ' + esc(S.p.cognome) + '.'); }
    else { m.gu++; st.goals++; txt = '⚽ GOOOL! Tiri ' + names[dir] + ', il portiere va ' + names[kd] + '.'; rk = 'ok'; m.feed.unshift(mm + '⚽ GOL DI ' + esc(S.p.cognome.toUpperCase()) + ' su rigore!'); }
    m.rtxt = (inZ ? 'Dentro la zona verde.' : 'Fuori dalla zona verde.') + '<br>' + txt; m.rk = rk; m.state = m.headless ? 'run' : 'result'; renderMatch();
  };
})(resolveChance);

// ---------- marcatori e assist in campionato, coppa nazionale e coppe europee
function rosterOf(id) {
  S.rost = S.rost || {}; if (S.rost[id] && S.rost[id].y === (S.year >= 2034 ? 1 : 0)) return S.rost[id].n;
  const real = S.year < 2034 ? REAL_PLAYERS[T(id).n] : null; const c = isReg(T(id).c) || T(id).c === 'Primavera' ? 'Italia' : T(id).c;
  const n = [0, 1, 2].map(i => real && real[i] ? real[i] : scorerName(c));
  S.rost[id] = { n, y: S.year >= 2034 ? 1 : 0 }; return n;
}
function compInit(se, comp) { if (!se.cs && se.sc) { se.cs = { lg: {} }; for (const k in se.sc) se.cs.lg[k] = { n: se.sc[k].n, t: se.sc[k].t, g: se.sc[k].g, a: 0 }; } se.cs = se.cs || {}; se.cs[comp] = se.cs[comp] || {}; se.me = se.me || {}; se.me[comp] = se.me[comp] || { g: 0, a: 0 }; }
function compAdd(comp, teamId, goals) {
  const se = S.se; compInit(se, comp); const tb = se.cs[comp]; const names = rosterOf(teamId); const w = [.36, .2, .12];
  for (let i = 0; i < goals; i++) {
    let r = R(), sc = -1; for (let k = 0; k < 3; k++) { r -= w[k]; if (r <= 0) { sc = k; break; } }
    if (sc >= 0) { const key = teamId + ':' + sc; (tb[key] = tb[key] || { n: names[sc], t: teamId, g: 0, a: 0 }).g++; }
    if (R() < .7) { const opts = [0, 1, 2].filter(k => k !== sc); const as = pick(opts); if (R() < .6) { const key = teamId + ':' + as; (tb[key] = tb[key] || { n: names[as], t: teamId, g: 0, a: 0 }).a++; } }
  }
}
function scInit(se) { se.sc = {}; se.lg = 0; compInit(se, 'lg'); se.cs.lg = {}; se.me.lg = { g: 0, a: 0 }; S.G[se.key].forEach(id => rosterOf(id)); }
function scAdd(teamId, goals) { compAdd('lg', teamId, goals); }
applyMatch = (function (orig) {
  return function (ctx, r) {
    const se = S.se; const k = ctx.kind;
    const cupBefore = k === 'C' && se ? se.cup.alive.slice() : null;
    const euBefore = k === 'E' && se && se.cont ? Object.fromEntries(Object.entries(se.cont.tab).map(([i, v]) => [i, v.gf])) : null; const euKo = k === 'E' && se && se.cont ? se.cont.ko >= 0 : false;
    orig(ctx, r);
    if (!se) return;
    const mine = r.played ? { g: r.goals, a: r.assists } : { g: 0, a: 0 };
    const comp = k === 'L' ? 'lg' : k === 'C' ? 'cup' : k === 'E' ? 'eu' : null; if (!comp) return;
    compInit(se, comp); se.me[comp].g += mine.g; se.me[comp].a += mine.a;
    if (k === 'L') { if (mine.g) { /* i gol dei compagni sono già stati aggiunti dal conteggio di campionato */ } return; }
    if (k === 'C') {
      for (let i = 0; i + 1 < cupBefore.length; i += 2) {
        const a = cupBefore[i], b = cupBefore[i + 1];
        if (a === se.club || b === se.club) { const opp = a === se.club ? b : a; compAdd('cup', se.club, Math.max(0, r.gu - mine.g)); compAdd('cup', opp, r.gt); continue; }
        const win = se.cup.alive.includes(a) || se.cup.won && a === se.club ? a : b; const wg = ri(1, 3), lg = ri(0, wg - 1); compAdd('cup', win, wg); compAdd('cup', win === a ? b : a, lg);
      }
    }
    if (k === 'E') {
      if (!euKo) { for (const id in se.cont.tab) { const d = se.cont.tab[id].gf - euBefore[id]; if (!d) continue; if (+id === se.club) compAdd('eu', +id, Math.max(0, d - mine.g)); else compAdd('eu', +id, d); } }
      else { compAdd('eu', se.club, Math.max(0, r.gu - mine.g)); compAdd('eu', ctx.them.id, r.gt); }
    }
  };
})(applyMatch);
// le reti di campionato degli altri restano contate dal sistema già esistente (scAdd)
function compList(comp, by, n = 20) {
  const se = S.se; compInit(se, comp);
  const arr = Object.values(se.cs[comp]).map(x => ({ n: x.n, t: x.t, g: x.g, a: x.a, me: false }));
  const me = comp === 'lg' ? { g: se.lg || 0, a: se.me.lg.a } : se.me[comp];
  arr.push({ n: S.p.nome + ' ' + S.p.cognome, t: se.club, g: me.g, a: me.a, me: true });
  return arr.filter(x => x[by] > 0 || x.me).sort((a, b) => b[by] - a[by] || (b.me ? 1 : 0) - (a.me ? 1 : 0)).slice(0, n);
}
function scList(n = 20) { return compList('lg', 'g', n); }
renderTables = (function (orig) {
  return function () {
    if (UI.tt !== 'sc') return orig();
    let h = orig(); const i = h.indexOf('<div class="card"><div class="lbl">Classifica marcatori'); if (i >= 0) h = h.slice(0, i);
    const se = S.se; UI.scComp = UI.scComp || 'lg'; UI.scBy = UI.scBy || 'g';
    const comps = [['lg', 'Campionato'], ['cup', se.cup.name]]; if (se.cont) comps.push(['eu', se.cont.name]);
    if (!comps.some(c => c[0] === UI.scComp)) UI.scComp = 'lg';
    const L = compList(UI.scComp, UI.scBy);
    h += `<div class="seg">${comps.map(([k, n]) => `<button class="${UI.scComp === k ? 'on' : ''}" onclick="UI.scComp='${k}';render()">${esc(n)}</button>`).join('')}</div>
    <div class="seg"><button class="${UI.scBy === 'g' ? 'on' : ''}" onclick="UI.scBy='g';render()">⚽ Gol</button><button class="${UI.scBy === 'a' ? 'on' : ''}" onclick="UI.scBy='a';render()">🎯 Assist</button></div>
    <div class="card"><div class="lbl">${UI.scBy === 'g' ? 'Marcatori' : 'Assist'} · ${esc((comps.find(c => c[0] === UI.scComp) || comps[0])[1])}</div><table class="tb"><tr><th>#</th><th class="l">Giocatore</th><th>${UI.scBy === 'g' ? 'Gol' : 'Assist'}</th></tr>${L.map((x, i) => `<tr class="${x.me ? 'me' : ''}"><td>${i + 1}</td><td class="l">${badge(T(x.t).n, 20)} ${esc(x.n)}<br><span class="mut small">${esc(T(x.t).n)}</span></td><td><b>${x[UI.scBy]}</b></td></tr>`).join('')}</table><p class="mut small">${UI.scComp === 'lg' ? 'Solo gol in campionato.' : 'Solo partite di questa competizione.'}</p></div>`;
    return h;
  };
})(renderTables);
