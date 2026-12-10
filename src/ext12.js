// ===== V13: SBLOCCO AUTOMATICO SE IL GIOCO SI PIANTA =====
let LASTERR = '';
function rescue() {
  try { clearInterval(CLK); } catch (e) { } try { cancelAnimationFrame(ANIM); } catch (e) { }
  UI.m = null; UI.sheet = null; UI.iv = null; F = null;
  if (!S) { render(); return; }
  try {
    if (S.p.retired) { }
    else if (S.phase === 'season') { S.q = []; try { finishSlot(); } catch (e) { S.se.si++; if (S.se.si >= S.se.slots.length) { try { endSeason(); } catch (e2) { S.phase = 'offers'; S.offers = []; } } } }
    else if (S.phase === 'summary') { try { afterSummary(); return; } catch (e) { S.tour = null; S.phase = 'offers'; S.offers = []; try { makeOffers(); } catch (e2) { } } }
    else if (S.phase === 'tour') { S.tour = null; try { makeOffers(); } catch (e) { S.phase = 'offers'; S.offers = []; } }
    else if (S.phase === 'offers') { S.offers = (S.offers || []).filter(o => o && T(o.club)); if (!S.offers.length) { try { forceOffer(); } catch (e) { } } }
  } catch (e) { console.error(e); }
  LASTERR = ''; save(); render();
}
function showRescue(msg) {
  LASTERR = String(msg || 'errore').slice(0, 160);
  let d = document.getElementById('rescue');
  if (!d) { d = document.createElement('div'); d.id = 'rescue'; d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:90px;z-index:9999;background:#2a1020;border:1px solid #ff4d6d;border-radius:16px;padding:12px;color:#fff;font-size:14px;box-shadow:0 8px 30px #000a'; document.body.appendChild(d); }
  d.innerHTML = `<b>Il gioco si è inceppato</b><div style="opacity:.7;font-size:12px;margin:4px 0 8px">${esc(LASTERR)}</div><button class="btn" onclick="document.getElementById('rescue').remove();rescue()">Sblocca e continua</button>`;
}
window.addEventListener('error', e => showRescue(e.message));
window.addEventListener('unhandledrejection', e => showRescue(e.reason && e.reason.message));
render = (function (orig) {
  return function () {
    try { orig(); }
    catch (e) { console.error(e); const app = $('#app'); if (app) app.innerHTML = `<div class="scroll"><div class="card center"><h3>Il gioco si è inceppato</h3><p class="mut small">${esc(String(e.message).slice(0, 160))}</p><button class="btn" onclick="rescue()">Sblocca e continua</button></div></div>`; }
  };
})(render);
