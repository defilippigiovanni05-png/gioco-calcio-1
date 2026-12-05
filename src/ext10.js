// ===== V11: TORNEI ESTIVI DELLE NAZIONALI GIOVANILI =====
endSeason = (function (orig) {
  return function () {
    orig();
    if (S.tour && (S.tour.called || S.tour.club)) return;
    const p = S.p, nat = NATMAP[p.nat], E = S.year + 1; const L = natLevel(); if (!L.lvl || L.lvl === 'A') return;
    if (S.tour) { simTourRest(); S.tour = null; }
    const uefa = nat.c === 'UEFA'; let name = null;
    if (L.lvl === 'U21' && E % 2 === 1) name = uefa ? 'Europeo Under 21 ' + E : 'Mondiale Under 20 ' + E;
    if (L.lvl === 'U19') name = uefa ? 'Europeo Under 19 ' + E : 'Campionato continentale Under 19 ' + E;
    if (!name) return;
    const d = L.lvl === 'U21' ? 14 : 20; const suf = ' ' + L.name;
    const confN = NATIONS.filter(x => x.c === nat.c).sort((a, b) => b.s - a.s); const rk = confN.indexOf(nat);
    const qual = R() < clamp(.95 - rk / confN.length, .25, .92);
    if (!qual) { S.sum.tourMiss = name + ' (' + L.name + ')'; return; }
    const wc = name.startsWith('Mondiale'); const pool = (wc ? NATIONS : confN).filter(x => x.n !== nat.n);
    const opp = []; while (opp.length < 3) { const x = weightedPick(pool.filter(z => !opp.includes(z)), z => Math.pow(Math.max(1, z.s - 35), 1.5)); opp.push(x); }
    const teams = [nat].concat(opp).map(x => ({ n: x.n + suf, s: x.s - d, f: x.f }));
    S.tour = { youth: L.lvl, name, teams, tab: [0, 1, 2, 3].map(() => ({ p: 0, pts: 0, gf: 0, ga: 0 })), md: 0, ko: -1, out: false, won: false, pool: pool.map(x => ({ n: x.n + suf, s: x.s - d, f: x.f })), used: opp.map(x => x.n + suf), called: p.inj <= 2 };
    S.sum.tour = name;
  };
})(endSeason);
applyMatch = (function (orig) {
  return function (ctx, r) {
    orig(ctx, r);
    if (ctx.kind === 'T' && S.tour && S.tour.youth && r.played) { const p = S.p; p.caps = Math.max(0, p.caps - 1); p.natGoals = Math.max(0, p.natGoals - r.goals); p.capsY = (p.capsY || 0) + 1; p.goalsY = (p.goalsY || 0) + r.goals; }
  };
})(applyMatch);
