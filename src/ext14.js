// ===== V15: VITA DI LUSSO, INVESTIMENTI E PATRIMONIO =====
// k: categoria · p: prezzo · y: rendita annua se affittato (quota del valore) · m: manutenzione annua · t: andamento annuo medio · vol: oscillazione · ch: fascino · h: livello casa se ci vai a vivere
const LXC = [
  ['imm', '🏠 Immobili'], ['yacht', '🛥️ Barche'], ['car', '🏎️ Auto'], ['watch', '⌚ Orologi'], ['jew', '💍 Gioielli'], ['jet', '✈️ Jet'], ['oth', '🖼️ Altro']
];
const LX = [
  // immobili
  { id: 'i1', k: 'imm', n: 'Bilocale in città', c: 'Torino', p: 180000, y: .055, m: .012, t: .02, vol: .05, ch: 0, h: 2 },
  { id: 'i2', k: 'imm', n: 'Appartamento ai Parioli', c: 'Roma', p: 650000, y: .045, m: .012, t: .025, vol: .05, ch: 1, h: 3 },
  { id: 'i3', k: 'imm', n: 'Attico in Brera', c: 'Milano', p: 2800000, y: .04, m: .012, t: .03, vol: .06, ch: 2, h: 4 },
  { id: 'i4', k: 'imm', n: 'Villa a Forte dei Marmi', c: 'Versilia', p: 6500000, y: .04, m: .015, t: .03, vol: .07, ch: 3, h: 5 },
  { id: 'i5', k: 'imm', n: 'Villa a Marbella', c: 'Spagna', p: 9000000, y: .045, m: .015, t: .03, vol: .08, ch: 3, h: 5 },
  { id: 'i6', k: 'imm', n: 'Penthouse a Dubai Marina', c: 'Dubai', p: 14000000, y: .06, m: .012, t: .04, vol: .12, ch: 4, h: 5 },
  { id: 'i7', k: 'imm', n: 'Castello nel Chianti', c: 'Toscana', p: 18000000, y: .035, m: .02, t: .02, vol: .06, ch: 4, h: 5 },
  { id: 'i8', k: 'imm', n: 'Villa a Beverly Hills', c: 'Los Angeles', p: 28000000, y: .035, m: .015, t: .035, vol: .1, ch: 5, h: 5 },
  { id: 'i9', k: 'imm', n: 'Hotel boutique a Capri', c: 'Capri', p: 45000000, y: .075, m: .03, t: .03, vol: .1, ch: 4 },
  { id: 'i10', k: 'imm', n: 'Palazzo storico sul Canal Grande', c: 'Venezia', p: 70000000, y: .04, m: .02, t: .025, vol: .07, ch: 5 },
  { id: 'i11', k: 'imm', n: 'Grattacielo di uffici', c: 'Londra', p: 120000000, y: .055, m: .015, t: .03, vol: .12, ch: 3 },
  // barche
  { id: 'b1', k: 'yacht', n: 'Gommone open 8 metri', p: 45000, y: 0, m: .06, t: -.08, vol: .03, ch: 1 },
  { id: 'b2', k: 'yacht', n: 'Motoscafo in mogano Riva', p: 650000, y: .04, m: .06, t: -.03, vol: .04, ch: 2 },
  { id: 'b3', k: 'yacht', n: 'Yacht 30 metri', p: 6000000, y: .05, m: .1, t: -.06, vol: .04, ch: 4 },
  { id: 'b4', k: 'yacht', n: 'Superyacht 60 metri', p: 45000000, y: .05, m: .1, t: -.05, vol: .05, ch: 6 },
  { id: 'b5', k: 'yacht', n: 'Megayacht 100 metri con elicottero', p: 160000000, y: .045, m: .1, t: -.04, vol: .05, ch: 8 },
  // auto
  { id: 'c1', k: 'car', n: 'Mercedes-AMG G 63', p: 230000, y: 0, m: .03, t: -.1, vol: .03, ch: 2 },
  { id: 'c2', k: 'car', n: 'Porsche 911 GT3 RS', p: 290000, y: 0, m: .03, t: -.02, vol: .05, ch: 3 },
  { id: 'c3', k: 'car', n: 'Rolls-Royce Cullinan', p: 420000, y: 0, m: .03, t: -.08, vol: .03, ch: 3 },
  { id: 'c4', k: 'car', n: 'Ferrari SF90 Stradale', p: 480000, y: 0, m: .03, t: -.04, vol: .05, ch: 4 },
  { id: 'c5', k: 'car', n: 'Lamborghini Revuelto', p: 560000, y: 0, m: .03, t: -.04, vol: .05, ch: 4 },
  { id: 'c6', k: 'car', n: 'Pagani Utopia', p: 3100000, y: 0, m: .02, t: .04, vol: .08, ch: 6 },
  { id: 'c7', k: 'car', n: 'Bugatti Chiron Super Sport', p: 3800000, y: 0, m: .02, t: .03, vol: .08, ch: 6 },
  { id: 'c8', k: 'car', n: 'Ferrari 250 GTO d’epoca', p: 55000000, y: 0, m: .005, t: .06, vol: .1, ch: 7 },
  // orologi
  { id: 'w1', k: 'watch', n: 'Rolex Submariner', p: 12000, y: 0, m: 0, t: .03, vol: .05, ch: 1 },
  { id: 'w2', k: 'watch', n: 'Rolex Daytona in oro', p: 48000, y: 0, m: 0, t: .04, vol: .07, ch: 2 },
  { id: 'w3', k: 'watch', n: 'Audemars Piguet Royal Oak', p: 85000, y: 0, m: 0, t: .04, vol: .08, ch: 2 },
  { id: 'w4', k: 'watch', n: 'Patek Philippe Nautilus', p: 160000, y: 0, m: 0, t: .05, vol: .09, ch: 3 },
  { id: 'w5', k: 'watch', n: 'Richard Mille RM 27', p: 900000, y: 0, m: 0, t: .04, vol: .12, ch: 4 },
  { id: 'w6', k: 'watch', n: 'Patek Philippe Grandmaster Chime', p: 3000000, y: 0, m: 0, t: .05, vol: .1, ch: 5 },
  // gioielli
  { id: 'j1', k: 'jew', n: 'Catena in oro 18 carati', p: 8000, y: 0, m: 0, t: .02, vol: .06, ch: 1 },
  { id: 'j2', k: 'jew', n: 'Orecchini con diamanti', p: 25000, y: 0, m: 0, t: .01, vol: .05, ch: 1 },
  { id: 'j3', k: 'jew', n: 'Anello con diamante da 5 carati', p: 120000, y: 0, m: 0, t: .01, vol: .06, ch: 2 },
  { id: 'j4', k: 'jew', n: 'Collana di diamanti', p: 450000, y: 0, m: 0, t: .02, vol: .07, ch: 3 },
  { id: 'j5', k: 'jew', n: 'Diamante rosa da collezione', p: 6000000, y: 0, m: 0, t: .04, vol: .1, ch: 4 },
  // jet
  { id: 'a1', k: 'jet', n: 'Elicottero privato', p: 3500000, y: .05, m: .09, t: -.05, vol: .04, ch: 3 },
  { id: 'a2', k: 'jet', n: 'Jet leggero Citation', p: 12000000, y: .05, m: .09, t: -.05, vol: .04, ch: 4 },
  { id: 'a3', k: 'jet', n: 'Gulfstream G650', p: 65000000, y: .045, m: .08, t: -.04, vol: .05, ch: 6 },
  { id: 'a4', k: 'jet', n: 'Boeing Business Jet', p: 100000000, y: .04, m: .08, t: -.04, vol: .05, ch: 7 },
  // altro
  { id: 'o1', k: 'oth', n: 'Quadro di artista contemporaneo', p: 250000, y: 0, m: .005, t: .03, vol: .15, ch: 1 },
  { id: 'o2', k: 'oth', n: 'Ristorante in centro', p: 1500000, y: .1, m: .02, t: 0, vol: .15, ch: 1, biz: 1 },
  { id: 'o3', k: 'oth', n: 'Discoteca sulla costa', p: 4000000, y: .12, m: .03, t: 0, vol: .25, ch: 2, biz: 1 },
  { id: 'o4', k: 'oth', n: 'Vigneto in Langa', p: 8000000, y: .05, m: .02, t: .03, vol: .1, ch: 2, biz: 1 },
  { id: 'o5', k: 'oth', n: 'Isola privata ai Caraibi', p: 25000000, y: .03, m: .02, t: .03, vol: .1, ch: 5 },
  { id: 'o6', k: 'oth', n: 'Opera di Basquiat', p: 35000000, y: 0, m: .003, t: .05, vol: .2, ch: 4 },
  { id: 'o7', k: 'oth', n: 'Squadra di calcio di Serie D', p: 2500000, y: .02, m: .05, t: 0, vol: .2, ch: 2, biz: 1 }
];
const LXM = Object.fromEntries(LX.map(x => [x.id, x]));
const FUNDS = [
  { id: 'bond', n: 'Titoli di Stato e obbligazioni', mu: .025, sg: .04 },
  { id: 'etf', n: 'ETF azionario mondiale', mu: .07, sg: .16 },
  { id: 'tech', n: 'Azioni tecnologiche', mu: .1, sg: .3 },
  { id: 'crypto', n: 'Criptovalute', mu: .12, sg: .7 }
];
const RENT_LV = [['Bassa', .8, .97], ['Normale', 1, .9], ['Alta', 1.3, .65]];
function lxInit() { const p = S.p; p.as = p.as || []; p.inv = p.inv || {}; p.invBuy = p.invBuy || {}; return p; }
function lxOf(a) { return LXM[a.id]; }
function lxRentY(a) { const d = lxOf(a); return a.v * d.y * (1 + .1 * (a.reno || 0)) * RENT_LV[a.rl || 1][1]; }
function lxMaintY(a) { const d = lxOf(a); return a.v * d.m * (a.rent && d.k !== 'imm' ? 1.2 : 1); }
function lxSlots() { return S.se && S.se.slots ? S.se.slots.length : 50; }
function lxAssetsVal() { const p = lxInit(); return p.as.reduce((s, a) => s + a.v, 0); }
function lxInvVal() { const p = lxInit(); return Object.values(p.inv).reduce((s, v) => s + v, 0); }
function lxPassiveY() { const p = lxInit(); return p.as.reduce((s, a) => s + (a.rent || lxOf(a).biz ? lxRentY(a) * (lxOf(a).biz ? 1 : RENT_LV[a.rl || 1][2]) : 0), 0) + p.sponsors.reduce((s, x) => s + x.w, 0) * lxSlots(); }
function lxCostY() { const p = lxInit(); return p.as.reduce((s, a) => s + lxMaintY(a), 0) + (p.homeA ? 0 : HOUSES[p.house].w * lxSlots()); }
function lxCh() { const p = lxInit(); const seen = {}; let c = 0; p.as.forEach(a => { const d = lxOf(a); if (!seen[d.id]) { seen[d.id] = 1; c += d.ch; } }); return Math.min(18, c); }
charm = (function (orig) { return function (p = S.p) { let c = orig(p); try { if (p === S.p) c += lxCh(); } catch (e) { } return c; }; })(charm);
// ---------- acquisti, vendite, affitti
function lxBuy(id) {
  const p = lxInit(); const d = LXM[id]; if (!d) return;
  if (p.age < 18 && d.p > 50000) return toast('Per questi acquisti servono 18 anni.');
  if (p.money < d.p) return toast('Non hai abbastanza liquidità: servono ' + money(d.p) + ', hai ' + money(p.money) + '.');
  p.money -= d.p; p.as.push({ uid: Date.now() % 1e9 + '' + ri(10, 99), id, v: d.p, buy: d.p, y: S.year, rent: false, rl: 1, reno: 0 });
  news('Hai comprato: ' + d.n + (d.c ? ' (' + d.c + ')' : '') + ' per ' + money(d.p) + '.', '💎'); ADJ('mo', Math.min(10, 2 + Math.log10(d.p) - 3));
  save(); render(); toast('Comprato: ' + d.n);
}
function lxFind(uid) { return lxInit().as.find(a => a.uid === uid); }
function lxSell(uid) {
  const p = lxInit(); const a = lxFind(uid); if (!a) return; const d = lxOf(a);
  const fee = d.k === 'imm' ? .06 : d.k === 'car' || d.k === 'yacht' || d.k === 'jet' ? .1 : .15; const got = Math.round(a.v * (1 - fee));
  if (p.homeA === uid) { p.homeA = null; p.house = p.houseBak || 0; }
  p.money += got; p.as = p.as.filter(x => x !== a);
  const pl = got - a.buy - (a.renoSpent || 0);
  news('Hai venduto ' + d.n + ' a ' + money(got) + ' (' + (pl >= 0 ? 'guadagno ' : 'perdita ') + money(Math.abs(pl)) + ').', '🤝'); save(); render(); toast('Venduto a ' + money(got));
}
function lxRent(uid, on) { const a = lxFind(uid); if (!a) return; const p = S.p; if (on && p.homeA === uid) return toast('Ci vivi tu: prima trasferisciti.'); a.rent = on; if (on) a.occ = R() < RENT_LV[a.rl || 1][2]; save(); render(); }
function lxRentLv(uid, lv) { const a = lxFind(uid); if (!a) return; a.rl = lv; a.occ = R() < RENT_LV[lv][2]; save(); render(); toast(a.occ ? 'Inquilini trovati al nuovo prezzo.' : 'Al momento nessuno lo affitta a questo prezzo.'); }
function lxReno(uid) {
  const p = S.p; const a = lxFind(uid); if (!a) return; if ((a.reno || 0) >= 2) return toast('Già ristrutturato al massimo.');
  const cost = Math.round(a.v * .1); if (p.money < cost) return toast('Servono ' + money(cost) + ' per la ristrutturazione.');
  p.money -= cost; a.reno = (a.reno || 0) + 1; a.renoSpent = (a.renoSpent || 0) + cost; a.v = Math.round(a.v * 1.16);
  news('Ristrutturazione completata: ' + lxOf(a).n + ' ora vale ' + money(a.v) + '.', '🛠️'); save(); render();
}
function lxLive(uid) {
  const p = S.p; const a = lxFind(uid); if (!a) return; const d = lxOf(a); if (!d.h) return;
  if (p.homeA === uid) { p.homeA = null; p.house = p.houseBak || 0; save(); render(); return toast('Sei tornato nella casa in affitto.'); }
  if (!p.homeA) p.houseBak = p.house; a.rent = false; p.homeA = uid; p.house = d.h;
  news('Ti trasferisci in ' + d.n + '. Niente più affitto da pagare.', '🏡'); save(); render();
}
function lxInvest(id, amt) {
  const p = lxInit(); if (amt > 0) { if (p.money < amt) return toast('Liquidità insufficiente.'); p.money -= amt; p.inv[id] = (p.inv[id] || 0) + amt; p.invBuy[id] = (p.invBuy[id] || 0) + amt; }
  else { const v = p.inv[id] || 0; if (!v) return; const out = Math.round(v * .995); p.money += out; news('Disinvesti ' + FUNDS.find(f => f.id === id).n + ': incassi ' + money(out) + ' (' + (out - (p.invBuy[id] || 0) >= 0 ? '+' : '') + money(out - (p.invBuy[id] || 0)) + ').', '📈'); p.inv[id] = 0; p.invBuy[id] = 0; }
  save(); render();
}
// ---------- ogni settimana: affitti, manutenzioni, mercati
function gauss() { return (R() + R() + R() + R() - 2) * 1.73; }
finishSlot = (function (orig) {
  return function () {
    const p = lxInit(); const n = lxSlots(); const rentBack = p.homeA ? HOUSES[p.house].w : 0;
    const r = orig();
    try {
      let inc = 0, cost = 0;
      p.as.forEach(a => {
        const d = lxOf(a); if (!d) return;
        cost += lxMaintY(a) / n;
        if (d.biz) inc += lxRentY(a) / n * (1 + gauss() * d.vol * 2);
        else if (a.rent) { if (R() < .08) a.occ = R() < RENT_LV[a.rl || 1][2]; if (a.occ) inc += lxRentY(a) / n; }
        a.v = Math.max(Math.round(d.p * .05), Math.round(a.v * (1 + d.t / n + gauss() * d.vol / Math.sqrt(n) * .6)));
      });
      FUNDS.forEach(f => { const v = p.inv[f.id]; if (v) p.inv[f.id] = Math.max(0, Math.round(v * (1 + f.mu / n + gauss() * f.sg / Math.sqrt(n)))); });
      p.money += Math.round(inc - cost + rentBack); p.lxW = { inc: Math.round(inc), cost: Math.round(cost) };
      if (cost > 0 && p.money < -50000 && p.as.length) { const a = p.as.slice().sort((x, y) => x.v - y.v)[0]; news('Sei in rosso: la banca ti obbliga a vendere ' + lxOf(a).n + '.', '🏦'); lxSellQuiet(a); }
    } catch (e) { console.error(e); }
    return r;
  };
})(finishSlot);
function lxSellQuiet(a) { const p = S.p; const got = Math.round(a.v * .8); if (p.homeA === a.uid) { p.homeA = null; p.house = p.houseBak || 0; } p.money += got; p.as = p.as.filter(x => x !== a); }
// ---------- esperienze di lusso e notte
const LXE = [
  { id: 'suite', n: 'Suite in un hotel 5 stelle', p: 2500, d: '-25 stress, +6 morale, +energia', f: p => { STX(-25); ADJ('mo', 6); ADJ('en', 15); } },
  { id: 'pres', n: 'Suite presidenziale per il weekend', p: 18000, d: '-40 stress, +10 morale', f: p => { STX(-40); ADJ('mo', 10); ADJ('en', 20); } },
  { id: 'vipt', n: 'Tavolo VIP in un club esclusivo', p: 12000, d: 'notorietà e incontri, ma fai tardi', age: 18, f: p => { STX(-20); ADJ('mo', 8); ADJ('en', -20); p.fame = clamp(p.fame + .6, 0, 100); } },
  { id: 'monte', n: 'Weekend a Montecarlo con gli amici', p: 80000, d: 'casinò, yacht club e ristoranti stellati', age: 18, f: p => { STX(-35); ADJ('mo', 12); ADJ('en', -10); if (R() < .3) { const w = Math.round(rnd(-60000, 90000) / 1000) * 1000; p.money += w; return w >= 0 ? 'Al casinò vinci ' + money(w) + '!' : 'Al casinò perdi ' + money(-w) + '.'; } } },
  { id: 'party', n: 'Festa privata nella tua villa', p: 150000, d: 'serve una villa di proprietà · +fama, gossip', age: 18, need: 'villa', f: p => { STX(-30); ADJ('mo', 12); ADJ('en', -25); p.fame = clamp(p.fame + 1.5, 0, 100); if (R() < .35) { news('I giornali parlano della tua festa privata fino all’alba.', '📰'); ADJ('fo', -6); } } },
  { id: 'esc', n: 'Accompagnatrice di lusso (adulta e consenziente)', p: 5000, d: '-30 stress, +morale · rischio gossip se sei famoso', age: 18, f: p => { STX(-30); ADJ('mo', 8); ADJ('en', -10); if (p.fame > 35 && R() < .2) { news('Un sito di gossip ti fotografa all’uscita di un hotel con una ragazza misteriosa.', '📸'); ADJ('mo', -10); if (p.partner) { p.partner.rel = clamp((p.partner.rel || 50) - 30, 0, 100); return 'La tua ragazza ha visto le foto. Non l’ha presa bene.'; } } } },
  { id: 'chef', n: 'Cena privata con chef stellato a casa', p: 9000, d: '+morale, ottimo per un appuntamento', f: p => { ADJ('mo', 7); STX(-12); if (p.partner) p.partner.rel = clamp((p.partner.rel || 50) + 8, 0, 100); } },
  { id: 'jetw', n: 'Volo in jet privato per una giornata a Parigi', p: 60000, d: 'shopping e relax, -35 stress', age: 18, f: p => { STX(-35); ADJ('mo', 10); ADJ('en', -8); } }
];
function lxDo(id) {
  const p = lxInit(); const x = LXE.find(e => e.id === id); let e;
  if (x.age && p.age < x.age) return toast('Dai ' + x.age + ' anni.');
  if (x.need === 'villa' && !p.as.some(a => /Villa|Castello|Penthouse|Palazzo|Isola/.test(lxOf(a).n))) return toast('Ti serve una villa di proprietà.');
  if (e = needAct()) return toast(e);
  let cost = x.p; if (id === 'jetw' && p.as.some(a => lxOf(a).k === 'jet')) cost = 8000;
  if (p.money < cost) return toast('Servono ' + money(cost) + '.');
  S.act--; p.money -= cost; const msg = x.f(p);
  save(); render(); toast((x.n + ' · ' + money(cost)) + (msg ? '<br>' + msg : ''));
}
// ---------- schermata
function openLux(tab) { UI.lx = tab || UI.lx || 'pat'; openSheet(renderLux); }
function renderLux() {
  const p = lxInit(); const tab = UI.lx || 'pat';
  const tabs = [['pat', '📊 Patrimonio']].concat(LXC, [['inv', '📈 Investimenti'], ['exp', '🥂 Esperienze']]);
  let h = `<h3>💎 Lusso e patrimonio</h3><div class="chips">${tabs.map(([k, n]) => `<span class="chip ${tab === k ? 'on' : ''}" onclick="UI.lx='${k}';render()">${n}</span>`).join('')}</div>`;
  const ob = (txt, sub, call, dis) => `<button class="opt" ${dis ? 'disabled' : ''} onclick="${call}"><b>${txt}</b><span class="mut small">${sub}</span></button>`;
  if (tab === 'pat') {
    const av = lxAssetsVal(), iv = lxInvVal(), tot = p.money + av + iv, n = lxSlots();
    const incM = lxPassiveY() / 12, wageM = S.ct ? S.ct.wage * n / 12 : 0, costM = lxCostY() / 12;
    h += `<div class="card"><div class="kv"><span>Patrimonio totale</span><b>${money(tot)}</b></div><div class="kv"><span>Liquidità</span><b>${money(p.money)}</b></div><div class="kv"><span>Beni e proprietà</span><b>${money(av)}</b></div><div class="kv"><span>Investimenti finanziari</span><b>${money(iv)}</b></div></div>
    <div class="card"><div class="lbl">Ogni mese (stima)</div><div class="kv"><span>Stipendio</span><b>${money(wageM)}</b></div><div class="kv"><span>Entrate passive (affitti, attività, sponsor)</span><b style="color:var(--acc)">+${money(incM)}</b></div><div class="kv"><span>Spese (manutenzioni${p.homeA ? '' : ', affitto casa'})</span><b style="color:var(--red)">-${money(costM)}</b></div>${p.lxW ? `<p class="mut small">Ultima settimana: +${money(p.lxW.inc)} entrate, -${money(p.lxW.cost)} manutenzioni.</p>` : ''}</div>`;
    if (!p.as.length) h += `<div class="card"><p class="mut">Non possiedi ancora niente. Sfoglia le categorie per comprare case, barche, auto, orologi e altro.</p></div>`;
    else h += `<div class="card"><div class="lbl">Le tue proprietà (${p.as.length})</div>${p.as.map(a => lxRow(a)).join('')}</div>`;
    return h;
  }
  if (tab === 'inv') {
    h += `<p class="mut small">Il valore cambia ogni settimana: più rendimento atteso significa più rischio. Puoi disinvestire quando vuoi.</p>`;
    h += FUNDS.map(f => { const v = p.inv[f.id] || 0, b = p.invBuy[f.id] || 0; return `<div class="card"><b>${f.n}</b><div class="mut small">rendimento medio ${Math.round(f.mu * 100)}% l’anno · rischio ${f.sg < .1 ? 'basso' : f.sg < .2 ? 'medio' : f.sg < .4 ? 'alto' : 'altissimo'}</div>${v ? `<div class="kv"><span>Valore</span><b>${money(v)} <span class="small" style="color:${v >= b ? 'var(--acc)' : 'var(--red)'}">(${v >= b ? '+' : ''}${(b ? (v / b - 1) * 100 : 0).toFixed(1).replace('.', ',')}%)</span></b></div>` : ''}<div class="chips">${[10000, 100000, 1000000, 10000000].map(x => `<span class="chip" onclick="lxInvest('${f.id}',${x})">+${money(x)}</span>`).join('')}${v ? `<span class="chip" onclick="lxInvest('${f.id}',-1)">Vendi tutto</span>` : ''}</div></div>`; }).join('');
    return h;
  }
  if (tab === 'exp') {
    h += `<p class="mut small">Ogni esperienza usa 1 giorno libero. Ne hai ${S.act}.</p><div class="col">${LXE.map(x => ob(x.n + ' · ' + money(x.id === 'jetw' && p.as.some(a => lxOf(a).k === 'jet') ? 8000 : x.p), x.d + (x.age && p.age < x.age ? ' · dai ' + x.age + ' anni' : ''), `lxDo('${x.id}')`, (x.age && p.age < x.age) || S.act <= 0)).join('')}</div>`;
    return h;
  }
  const items = LX.filter(x => x.k === tab);
  const mine = p.as.filter(a => lxOf(a).k === tab);
  if (mine.length) h += `<div class="card"><div class="lbl">Già tuoi</div>${mine.map(a => lxRow(a)).join('')}</div>`;
  h += `<div class="col">${items.map(x => ob(x.n + (x.c ? ' · ' + x.c : '') + ' · ' + money(x.p), lxInfo(x), `lxBuy('${x.id}')`, p.money < x.p)).join('')}</div><p class="mut small">Hai ${money(p.money)} di liquidità.</p>`;
  return h;
}
function lxInfo(x) {
  const bits = [];
  if (x.y && !x.biz) bits.push('affitto ~' + money(x.p * x.y / 12) + '/mese');
  if (x.biz) bits.push('incassi ~' + money(x.p * x.y / 12) + '/mese, variabili');
  if (x.m) bits.push('manutenzione ' + money(x.p * x.m / 12) + '/mese');
  bits.push(x.t > .02 ? 'tende a rivalutarsi' : x.t < -.02 ? 'perde valore col tempo' : 'valore stabile');
  if (x.ch) bits.push('fascino +' + x.ch);
  return bits.join(' · ');
}
function lxRow(a) {
  const d = lxOf(a), p = S.p; const pl = a.v - a.buy - (a.renoSpent || 0);
  const canRent = d.y > 0 && !d.biz;
  return `<div style="border-top:1px solid var(--line);padding:10px 0"><div class="kv"><span><b>${esc(d.n)}</b>${d.c ? ' · ' + esc(d.c) : ''}${p.homeA === a.uid ? ' · 🏡 ci vivi' : ''}</span><b>${money(a.v)}</b></div>
  <div class="mut small">Comprato ${a.y} a ${money(a.buy)} · <span style="color:${pl >= 0 ? 'var(--acc)' : 'var(--red)'}">${pl >= 0 ? '+' : ''}${money(pl)}</span>${a.reno ? ' · ristrutturato ' + a.reno + '/2' : ''}${d.biz ? ' · attività: incassi variabili' : ''}${a.rent ? ' · affittato (' + RENT_LV[a.rl || 1][0].toLowerCase() + ')' + (a.occ ? ' · ' + money(lxRentY(a) / 12) + '/mese' : ' · al momento sfitto') : ''}</div>
  <div class="chips">${canRent ? (a.rent ? RENT_LV.map((r, i) => `<span class="chip ${a.rl === i ? 'on' : ''}" onclick="lxRentLv('${a.uid}',${i})">Prezzo ${r[0].toLowerCase()}</span>`).join('') + `<span class="chip" onclick="lxRent('${a.uid}',false)">Togli dall’affitto</span>` : `<span class="chip" onclick="lxRent('${a.uid}',true)">${d.k === 'imm' ? 'Affitta' : 'Noleggia (charter)'}</span>`) : ''}${d.k === 'imm' ? `<span class="chip" onclick="lxReno('${a.uid}')">Ristruttura · ${money(a.v * .1)}</span>` : ''}${d.h ? `<span class="chip" onclick="lxLive('${a.uid}')">${p.homeA === a.uid ? 'Lascia la casa' : 'Vai a viverci'}</span>` : ''}<span class="chip" onclick="lxSell('${a.uid}')">Vendi · ${money(a.v * (1 - (d.k === 'imm' ? .06 : d.k === 'car' || d.k === 'yacht' || d.k === 'jet' ? .1 : .15)))}</span></div></div>`;
}
// ---------- accesso: nuovo luogo in città e scheda in Carriera
PLACES.push({ id: 'lusso', ic: '💎', n: 'Lusso', x: 305, y: 45 });
openPlace = (function (orig) { return function (id) { if (id === 'lusso') return openLux('pat'); return orig(id); }; })(openPlace);
renderCareer = (function (orig) {
  return function () {
    let h = orig();
    try { const tot = S.p.money + lxAssetsVal() + lxInvVal(); h += `<div class="card"><div class="row"><div class="grow"><div class="lbl">Patrimonio</div><b class="lg">${money(tot)}</b><div class="mut small">${(S.p.as || []).length} proprietà · entrate passive ${money(lxPassiveY() / 12)}/mese</div></div><button class="btn ghost" style="width:auto" onclick="openLux('pat')">Apri 💎</button></div></div>`; } catch (e) { }
    return h;
  };
})(renderCareer);
