/* Interfața manualului viu. Textul stă în pagină; aici se decide doar ce se vede, când și cum. */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const D = JSON.parse($('#date').textContent), ET = D.etaje, dupaN = Object.fromEntries(ET.map(e => [e.n, e]));
const mem = { ia(k, d) { try { const v = localStorage.getItem('rgc-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, pune(k, v) { try { localStorage.setItem('rgc-' + k, typeof v === 'string' && k === 'tema' ? v : JSON.stringify(v)); } catch (e) { } } };
const el = (t, c, h) => { const x = document.createElement(t); if (c) x.className = c; if (h !== undefined) x.innerHTML = h; return x; };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pliaza = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const redus = matchMedia('(prefers-reduced-motion: reduce)').matches, B = document.body, ingust = () => innerWidth < 900;
let citit = mem.ia('citit', {}), cap = null, scena = null, trei = mem.ia('trei', true);
B.dataset.corp = 'turn';

/* ---------- scena ---------- */
const etich = {}; $$('.eticheta').forEach(a => etich[a.dataset.n] = a);
function asaza(s) {
  if (B.dataset.mod === 'citire') return; if (B.dataset.mod === 'plan') return asazaSemne(s);
  const ing = ingust(), etaj = B.dataset.mod === 'etaj';
  let sus = 1e9, corpul = null; // etichetele se așază de jos în sus, fără să se suprapună
  for (const f of s.lista) {
    if (!f.g.visible) { etich[f.n].classList.remove('gata'); continue; } const a = etich[f.n], st = f.tu || (ing && B.dataset.mod !== 'plan'), [x, y] = s.punct(f, st); 
    if (ing) { const mx = Math.round(x - 16) + 'px'; if (a.style.maxWidth !== mx) { a.style.maxWidth = mx; a._t = ''; } } else { const mx = st ? '' : Math.max(60, Math.min(330, Math.round(innerWidth - x - 26))) + 'px'; if (a.style.maxWidth !== mx) { a.style.maxWidth = mx; a._t = ''; } }
    const w = a._w ||= 0; if (!w || a._t !== a.className) { a._w = a.offsetWidth; a._h = a.offsetHeight; a._t = a.className; }
    if (B.dataset.mod === 'plan') { const m = ing || (f.n !== planLa && f.n !== planDe); if (m !== a.classList.contains('strans')) { a.classList.toggle('strans', m); a._w = a.offsetWidth; a._h = a.offsetHeight; a._t = a.className; } } else if (etaj) { const mic = st && x - 18 - (a._lat ||= a.classList.contains('strans') ? 0 : a._w) < 12; if (mic !== a.classList.contains('strans')) { a.classList.toggle('strans', mic); a._w = a.offsetWidth; a._h = a.offsetHeight; a._t = a.className; } } else if (a.classList.contains('strans')) { a.classList.remove('strans'); a._w = a.offsetWidth; a._h = a.offsetHeight; a._t = a.className; }
    const X = st ? x - a._w - (ing ? 12 : 18) : x + 18, vis = !(etaj && s.activ && s.activ.tu !== f.tu) && !(f.val && performance.now() < f.val) && y > 40 && y < innerHeight - 8;
    if (corpul !== f.tu) { corpul = f.tu; sus = 1e9; } const Y = Math.round(Math.min(y - 10 - a._h / 2, sus - a._h - 3)); sus = Y;
    a.style.transform = `translate(${Math.round(X)}px,${Y}px)`; a.classList.toggle('gata', vis);
    if (f.n === '8' || f.n === 'G') { const h = $(f.n === '8' ? '#et-turn .titlu-corp' : '#et-anexa .titlu-corp'); h.style.transform = `translate(${Math.round(st ? x - (ing ? 12 : 18) - h.offsetWidth : x + 18)}px,${Y - (ing ? 28 : 40)}px)`; h.classList.toggle('gata', vis && !etaj); }
  }
}
function porneste3d() {
  try {
    scena = new Scena($('#scena'), ET, { redus, mic: ingust() || (navigator.hardwareConcurrency || 8) < 4, cursor: true, cadru: asaza,
      peste: n => { for (const k in etich) etich[k].classList.toggle('sub', k === n); }, alege: n => B.dataset.mod === 'plan' ? n && dinCladire(n) : n ? mergi(dupaN[n].id, 'etaj') : (B.dataset.mod === 'etaj' && mergi('')) });
    scena.corp = 'turn'; scena.animat = true; scena.citite(citit); window.__scena = scena;
  } catch (e) { console.warn('Fără WebGL:', e); scena = null; B.classList.add('fara-webgl'); fallback(); }
}
/* fără WebGL: etichetele devin o listă obișnuită */
function fallback() { const s = el('style', '', '.fara-webgl #scena{display:none}.fara-webgl .etichete-et{position:absolute;right:6vw;top:80px;width:min(46vw,460px);max-height:44vh;overflow:auto;pointer-events:auto}.fara-webgl #et-anexa{top:54vh}.fara-webgl .eticheta,.fara-webgl #et-anexa .eticheta{position:relative;opacity:1;margin-bottom:5px;max-width:none}@media(max-width:899px){.fara-webgl .etichete-et,.fara-webgl #et-anexa{left:20px;right:20px;width:auto;top:300px;max-height:calc(100dvh - 380px)}}'); document.head.append(s); }
$$('.eticheta').forEach(a => { const f = v => scena && scena.peste(v ? scena.et[a.dataset.n] : null); a.addEventListener('pointerenter', () => f(1)); a.addEventListener('pointerleave', () => f(0)); a.addEventListener('focus', () => f(1)); a.addEventListener('blur', () => f(0)); a.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); mergi(dupaN[a.dataset.n].id, 'etaj'); }); });

/* ---------- navigare ---------- */
history.scrollRestoration = 'manual';
const gaseste = id => id && (document.getElementById(id) || document.getElementById(decodeURIComponent(id)));
function mergi(id, mod, inloc) { if (!inloc) history.replaceState({ ...history.state, y: scrollY }, ''); history[inloc ? 'replaceState' : 'pushState']({ mod: mod || '', y: null }, '', '#' + id); arata(id, mod); }
function arata(id, mod, y) {
  inchideTot(); if (id === 'plan-evacuare') return arataPlan(); ascundePlan();
  if (mod === 'etaj') { const e = ET.find(x => x.id === id); if (e) return arataEtaj(e); }
  const t = gaseste(id); const c = t && t.closest('.capitol');
  if (!c) return arataAcasa();
  arataCapitol(c, t, y);
}
/* ---------- planul de evacuare: situațiile, trimiterile și regulile vin din Partea 1 ---------- */
let planLa = null, planDe = null, SIT = null;
const EXIT = '<svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><path d="M11 3H4v14h7M8 10h9m-3.4-3.6L17 10l-3.4 3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function situatii() {
  if (SIT) return SIT; const t = $('#f-02-partea-1 .tabel table');
  return SIT = $$('tbody tr', t).map(r => { const c = [...r.children], a = $('a', c[2]), id = a.getAttribute('href').slice(1), k = gaseste(id).closest('.capitol'); return { ce: c[0].textContent.trim(), gasiti: c[1].textContent.trim(), la: a.textContent.replace(/\s*→\s*$/, '').trim(), id, e: ET.find(x => 'f-' + x.f === k.id) }; });
}
function deschidePlan() { const e = cap && ET.find(x => x.f === cap.id.slice(2)); history.replaceState({ ...history.state, y: scrollY }, ''); history.pushState({ mod: 'plan', aici: e ? e.n : null }, '', '#plan-evacuare'); arata('plan-evacuare'); }
function inchidePlan() { if (history.state && history.state.aici) history.back(); else mergi(''); }
function ascundePlan() { B.classList.remove('zbor'); $('#semne').hidden = $('#roata').hidden = true; const p = $('#plan'); if (p.hidden) return; p.hidden = true; planLa = planDe = null; if (scena) { scena.curata(); scena.marcheaza(null); } }
const semne = {};
/* indicatoarele agățate de clădire: numărul fiecărui etaj și situațiile care duc acolo */
function faSemne() {
  const g = $('#semne'); if (g.children.length) return; ET.forEach(e => { const l = situatii().map((x, i) => [x, i]).filter(([x]) => x.e === e), d = el('div', 'semn-et' + (l.length ? ' cu' : ''), `<b>${e.n}</b>`); d.style.setProperty('--c', e.culoare); if (l.length) { const c = el('span', 'cuv'); l.forEach(([x, i]) => { const b = el('button', '', esc(x.ce)); b.type = 'button'; b.dataset.i = i; b.onclick = () => alegeSit(i); c.append(b); }); d.append(c); } semne[e.n] = d; g.append(d); });
}
function asazaSemne(s) {
  if (s.zbor) { $('#semne').classList.remove('gata'); return; } $('#semne').classList.add('gata');
  const lat = innerWidth >= 1200, q = s.mijloc(s.et.P) - s.mijloc(s.et.A); if (asazaSemne.st === undefined || Math.abs(q) > .035) asazaSemne.st = q < 0 ? -1 : 1; const st = asazaSemne.st, panou = lat ? $('#plan').getBoundingClientRect() : null; let sus = 1e9, corpul = null;
  for (const f of s.lista) {
    const d = semne[f.n], sn = f.tu ? st : -st, m = s.margine(f, sn); if (!m) { d.style.visibility = 'hidden'; continue; } if (corpul !== f.tu) { corpul = f.tu; sus = 1e9; }
    const st0 = panou && m[1] < panou.bottom + 30 ? panou.right + 8 : 8, liber = sn < 0 ? m[0] - 26 - st0 : innerWidth - m[0] - 34, mic = !lat || liber < 135; if (d._mic !== mic) { d._mic = mic; d.classList.toggle('mic', mic); } const mw = Math.round(Math.max(40, Math.min(270, liber)) / 10) * 10; if (d._mw !== mw) { d._mw = mw; d.style.maxWidth = mw + 'px'; d._w = 0; } d.classList.toggle('dr', sn > 0); if (!d._w || d._k !== d.className) { d._k = d.className; d._w = d.offsetWidth; d._h = d.offsetHeight; }
    const y = Math.min(m[1] - d._h / 2 - 6, sus - d._h - 3), x = sn < 0 ? m[0] - d._w - 16 : m[0] + 16; sus = y; const ac = panou && x < panou.right + 2 && y < panou.bottom + 2; d.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; d.style.visibility = y < 58 || y > innerHeight - 10 || ac ? 'hidden' : '';
  }
}
function dinCladire(n) { const l = situatii().map((x, i) => [x, i]).filter(([x]) => x.e.n === n); if (!l.length) return; const k = l.findIndex(([, i]) => i === planI); if (l.length === 1 && k === 0) return; alegeSit(l[(k + 1) % l.length][1]); }
let planI = -1;
function arataPlan() {
  B.dataset.mod = 'plan'; $('#panou').hidden = true; $('#cititor').hidden = true; cap = null; activ(null); scrollTo(0, 0); document.title = 'Plan de evacuare · Resurse GenAI în cercetare'; planI = -1;
  planDe = (history.state && history.state.aici) || null; planLa = null; const e = planDe && dupaN[planDe], p = $('#plan'), reg = $('#b_h2_1').closest('.fereastra').nextElementSibling.querySelector('ol').cloneNode(true); faSemne();
  p.innerHTML = `<button type="button" class="inchide" aria-label="Închideți planul">✕</button><h2>Plan de evacuare</h2><p class="aici"><i></i>Vă aflați aici: ${e ? esc(e.nume) + ', ' + esc(e.titlu) : 'la intrare'}</p><div class="file" role="group" aria-label="Ce arată planul"><button type="button" aria-pressed="true" data-fila="trasee">Trasee</button><button type="button" aria-pressed="false" data-fila="urgenta">În caz de urgență</button></div><div class="trasee"><p class="intro">Alegeți situația. Traseul verde vă duce la etajul sau la anexa potrivită.</p><div class="ales" aria-live="polite"></div><button type="button" class="ca-lista" aria-expanded="false">Vedeți situațiile ca listă</button><div class="lista"></div></div><div class="urgenta" hidden></div><a class="afis" href="Plan_de_evacuare_A4.pdf" target="_blank" rel="noopener">Afișul A4, de tipărit (PDF)</a>`;
  situatii().forEach((x, i) => { const d = el('div', 'sit', `<button type="button" aria-expanded="false"><span>${esc(x.ce)}</span><b>${x.e.n}</b></button><div hidden>${detalii(x)}</div>`); d.style.setProperty('--c', x.e.culoare); $('button', d).onclick = () => alegeSit(planI === i ? -1 : i); $('b', d).setAttribute('aria-label', x.e.nume); $('.lista', p).append(d); });
  $$('a', reg).forEach(a => { a.target = '_blank'; }); $$('dfn', reg).forEach(d => d.replaceWith(d.textContent)); $('.urgenta', p).append(reg);
  $('.ca-lista', p).onclick = ev => { const v = p.classList.toggle('cu-lista'); ev.target.setAttribute('aria-expanded', v); ev.target.textContent = v ? 'Ascundeți lista' : 'Vedeți situațiile ca listă'; asazaCurand(); };
  $('.inchide', p).onclick = inchidePlan; $$('[data-fila]', p).forEach(b => b.onclick = () => { $$('[data-fila]', p).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.trasee', p).hidden = b.dataset.fila !== 'trasee'; $('.urgenta', p).hidden = b.dataset.fila !== 'urgenta'; p.scrollTop = 0; asazaCurand(); });
  p.classList.toggle('cu-lista', !scena); p.hidden = false; p.scrollTop = 0; $('#semne').hidden = $('#roata').hidden = !scena; marcSemne(); if (scena) { scena.animat = true; scena.plan(); lumPlan(); }
}
const asazaCurand = () => { if (scena) scena.nev = true; };
const detalii = x => `<p>${esc(x.gasiti)}</p><a class="btn" href="#${x.id}" data-zbor>${EXIT}${esc(x.la)}</a>`;
function marcSemne() { ET.forEach(e => { semne[e.n].classList.toggle('activ', e.n === planLa); semne[e.n].classList.toggle('de', e.n === planDe); }); $$('#semne button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === planI)); }
function alegeSit(i) {
  planI = i; const x = situatii()[i], l = $$('#plan .sit'); l.forEach((d, k) => { $('button', d).setAttribute('aria-expanded', k === i); d.lastElementChild.hidden = k !== i; }); planLa = x ? x.e.n : null;
  if ($('.trasee', $('#plan')).hidden) $('[data-fila=trasee]').click(); const c = $('#plan .ales'); c.innerHTML = x ? `<h3><b>${x.e.n}</b>${esc(x.ce)}</h3>${detalii(x)}` : ''; if (x) c.style.setProperty('--c', x.e.culoare);
  if (x && (ingust() || $('#plan').classList.contains('cu-lista'))) l[i].scrollIntoView({ block: 'nearest' }); marcSemne();
  if (scena) { lumPlan(); if (scena.orb) scena.orb.f = x ? scena.et[planLa] : null; if (x && planLa !== planDe) scena.traseu(planDe, planLa); else scena.curata(); }
}
/* butonul verde: camera parcurge traseul, apoi se deschide secțiunea; al doilea clic sau Escape sare peste zbor */
$('#plan').addEventListener('click', ev => { const a = ev.target.closest('[data-zbor]'); if (!a || !scena || !scena.tras || redus) return; ev.preventDefault(); ev.stopPropagation(); const id = a.getAttribute('href').slice(1); if (scena.zbor) return mergi(id); B.classList.add('zbor'); scena.parcurge(() => { mergi(id); }); });
$('#roata').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b || !scena || !scena.orb) return; const k = b.dataset.r; if (k === 'st') scena.roteste(-.5236, 0); if (k === 'dr') scena.roteste(.5236, 0); if (k === 'ap') scena.apropie(.78); if (k === 'in') scena.apropie(1.28); if (k === 're') scena.vedere(); });
function lumPlan() { const m = {}; if (!planLa) situatii().forEach(x => m[x.e.n] = .28); if (planDe) m[planDe] = .3; if (planLa) m[planLa] = 1; scena.marcheaza(m); scena.nev = true; }

function arataAcasa() { B.dataset.mod = 'acasa'; $('#panou').hidden = true; $('#cititor').hidden = true; cap = null; activ(null); document.title = 'Resurse GenAI în cercetare · manual viu'; if (scena) { scena.corp = B.dataset.corp; scena.animat = true; scena.acasa(); } reia(); scrollTo(0, 0); }
function activ(n) { for (const k in etich) etich[k].classList.toggle('activ', k === n); }
const pagini = e => { const i = ET.indexOf(e), u = ET[i + 1]; return e.pag ? `Paginile ${e.pag}–${(u && u.pag ? u.pag : D.pagini + 1) - 1} din PDF` : ''; };
function arataEtaj(e) {
  B.dataset.mod = 'etaj'; $('#cititor').hidden = true; cap = null; const i = ET.indexOf(e), p = $('#panou'); B.dataset.corp = i < 9 ? 'turn' : 'anexa'; corp();
  p.style.setProperty('--c', e.culoare); const p01 = (citit[e.n] || 0);
  p.innerHTML = `<button type="button" class="inchide" aria-label="Înapoi la toată clădirea">✕</button><p class="nivel">${esc(e.nume)}${e.n === 'P' || e.nume.startsWith('Anexa') ? '' : ', ' + esc(e.kicker)}</p><h2>${esc(e.titlu)}</h2><p class="descriere">${e.descriere.map(esc).join(' ')}</p>` +
    (e.sectiuni.length ? `<ul>${e.sectiuni.map(s => `<li><a href="#${s.id}">${esc(s.titlu)}${s.pag ? `<span>p. ${s.pag}</span>` : ''}</a></li>`).join('')}</ul>` : '') +
    `<div class="actiuni"><a class="btn" href="#${e.id}" data-intra>${p01 > .03 && p01 < .97 ? 'Continuați lectura' : 'Intrați pe etaj'}</a>${ET[i + 1] ? `<button type="button" class="sag" data-et="${i + 1}" aria-label="Etajul următor">↑</button>` : ''}${i ? `<button type="button" class="sag" data-et="${i - 1}" aria-label="Etajul anterior">↓</button>` : ''}</div>`;
  p.hidden = false; p.style.animation = 'none'; p.offsetWidth; p.style.animation = ''; p.scrollTop = 0; activ(e.n); document.title = e.titlu + ' · Resurse GenAI în cercetare';
  if (scena) { scena.corp = B.dataset.corp; scena.animat = true; scena.etaj(e.n); }
}
$('#panou').addEventListener('click', ev => { const s = ev.target.closest('[data-et]'); if (s) return mergi(ET[+s.dataset.et].id, 'etaj'); if (ev.target.closest('.inchide')) return mergi(''); const a = ev.target.closest('[data-intra]'); if (a) { ev.preventDefault(); ev.stopPropagation(); const n = ET.find(e => '#' + e.id === a.getAttribute('href')).n, k = citit['y' + n]; mergi(dupaN[n].id); if (k && citit[n] < .97) setTimeout(() => scrollTo({ top: k * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }), 60); } });

function arataCapitol(c, t, y) {
  const nou = cap !== c, dinCitire = B.dataset.mod === 'citire', e = ET.find(x => x.f === c.id.slice(2));
  const pune = () => {
    B.dataset.mod = 'citire'; $('#panou').hidden = true; $('#cititor').hidden = false; $$('.capitol').forEach(s => s.hidden = s !== c); cap = c; pregateste(c);
    const cul = e ? e.culoare : '#8f7dff'; $('#cititor').style.setProperty('--c', cul); $('#bara').style.setProperty('--c', cul);
    if (nou) { $('#unde').innerHTML = e ? `<b>${esc(e.nume.startsWith('Anexa') ? e.nume : e.kicker)}</b>${esc(e.titlu)}` : 'Cuprins'; document.title = (e ? e.titlu : 'Cuprins') + ' · Resurse GenAI în cercetare'; navigatia(e, c); }
    if (scena) { if (e) { if (trei) scena.citeste(e.n, 0); else scena.citeste(e.n, .5); } else scena.acasa(); scena.animat = trei; }
    pozitioneaza(c, t, y); vazute(); laDerulare();
  };
  if (nou && scena && !redus) { B.classList.add('trece'); if (e) scena.citeste(e.n, 0); setTimeout(() => { pune(); setTimeout(() => B.classList.remove('trece'), dinCitire ? 420 : 300); }, dinCitire ? 330 : 380); } else pune();
}
function pozitioneaza(c, t, y) {
  if (y != null) return scrollTo({ top: y, behavior: 'instant' });
  if (!t || t === c || t.matches('.erou h1')) return scrollTo({ top: 0, behavior: 'instant' });
  const f = t.closest('.fisa'); if (f) { f.scrollIntoView({ block: 'center', behavior: 'instant' }); return deschide(f, t === f || t.parentElement === f ? null : t); }
  const pl = t.closest('.pliant'); if (pl) plia(pl, true);
  const fe = t.closest('.fereastra'); scrollTo({ top: (fe || t).getBoundingClientRect().top + scrollY - (fe ? 60 : 92), behavior: 'instant' });
  if (!fe) { const b = t.matches('a,span') && !t.textContent ? t.parentElement : t; b.classList.remove('tinta'); b.offsetWidth; b.classList.add('tinta'); }
}
document.addEventListener('click', ev => {
  const a = ev.target.closest('a[href^="#"]'); if (!a || ev.defaultPrevented || ev.metaKey || ev.ctrlKey) return;
  ev.preventDefault(); const h = a.getAttribute('href').slice(1);
  if (a.dataset.raspuns) return raspuns(a);
  if (a.classList.contains('footnote-ref')) return nota(a, h);
  if (h === 'continut') { const x = $('.etichete-et a'); return (cap || x).focus(); }
  mergi(h);
});
addEventListener('popstate', ev => { const s = ev.state || {}; arata(location.hash.slice(1), s.mod, s.y); });

addEventListener('hashchange', () => { if (!history.state) arata(location.hash.slice(1)); });

function navigatia(e, c) {
  $('#lift').innerHTML = ''; const gr = [['Etaje', 'etaje'], ['Anexe', 'anexe']].map(([t, k]) => { const g = el('div', 'corp-lift ' + k, `<b id="lift-${k}">${t}</b>`); g.setAttribute('role', 'group'); g.setAttribute('aria-labelledby', 'lift-' + k); $('#lift').append(g); return g; }); gr[e && ET.indexOf(e) > 8 ? 1 : 0].classList.toggle('aici', !!e);
  [...ET.slice(0, 9).reverse(), ...ET.slice(9)].forEach((x, i) => { const a = el('a', '', `${x.n}<span>${esc(x.nume)}: ${esc(x.titlu)}</span>`); a.href = '#' + x.id; a.style.setProperty('--c', x.culoare); if (x.nume.startsWith('Anexa')) a.dataset.tip = 'anexa'; if (x === e) { a.classList.add('activ'); a.setAttribute('aria-current', 'page'); } if (citit[x.n] > .95) a.classList.add('citit'); gr[i < 9 ? 0 : 1].append(a); });
  const s = $('#sumar'); s.innerHTML = ''; sumarT = []; const tt = $$(':is(h2,h3)[id]', c).filter(h => !h.closest('.fisa') || h.matches('h2')), multe = tt.length > 26;
  tt.filter(h => h.matches('h2') || !multe).forEach(h => { const a = el('a', h.matches('h3') ? 'sub' : '', esc(h.textContent.trim())); a.href = '#' + h.id; s.append(a); sumarT.push([h, a]); });
  const v = $('#vecini'), i = ET.indexOf(e); v.innerHTML = ''; if (e) [[ET[i - 1], 'Coborâți'], [ET[i + 1], i >= 8 ? 'Mai departe' : 'Urcați']].forEach(([x, t]) => { if (!x) return; const a = el('a', '', `<small>${t}: ${esc(x.nume)}</small><b>${esc(x.titlu)}</b>`); a.href = '#' + x.id; a.style.setProperty('--c', x.culoare); v.append(a); });
  $('#jos b').textContent = e ? e.n : '≡';
}
let sumarT = [], cer = false;
function laDerulare() {
  cer = false; if (!cap) return; const max = document.documentElement.scrollHeight - innerHeight, t = max > 0 ? Math.min(1, scrollY / max) : 0, e = ET.find(x => x.f === cap.id.slice(2));
  let u = null; for (const [h, a] of sumarT) if (h.getBoundingClientRect().top < innerHeight * .4) u = a; for (const [, a] of sumarT) { const k = a === u; if (k !== a.classList.contains('activ')) { a.classList.toggle('activ', k); if (k) { const s = $('#sumar'); if (s.scrollHeight > s.clientHeight) s.scrollTop = a.offsetTop - s.clientHeight / 2; } } }
  $('#jos span').textContent = u ? u.textContent : e ? e.titlu : 'Cuprins'; $('#jos u').style.transform = `scaleX(${t})`;
  if (e) { citit[e.n] = Math.max(citit[e.n] || 0, t > .985 ? 1 : t); citit['y' + e.n] = t; citit.ultim = e.n; clearTimeout(laDerulare.s); laDerulare.s = setTimeout(() => { mem.pune('citit', citit); scena && scena.citite(citit); }, 600); }
  if (scena && e && trei) { let v = false; for (const f of cap._f || (cap._f = $$('.erou,.fereastra', cap))) { const r = f.getBoundingClientRect(); if (r.bottom > 60 && r.top < innerHeight) { v = true; break; } } scena.animat = v; if (v) scena.citeste(e.n, t); }
}
addEventListener('scroll', () => { if (!cer) { cer = true; requestAnimationFrame(laDerulare); } }, { passive: true });
function reia() { const n = citit.ultim, b = $('#incepe'); if (n && dupaN[n] && citit['y' + n] > .02) { b.textContent = 'Continuați: ' + dupaN[n].nume; b.href = '#' + dupaN[n].id; b.dataset.y = n; } }
$('#incepe').addEventListener('click', ev => { const n = ev.target.dataset.y; if (!n) return; ev.preventDefault(); ev.stopPropagation(); const k = citit['y' + n]; mergi(dupaN[n].id); setTimeout(() => scrollTo({ top: k * (document.documentElement.scrollHeight - innerHeight), behavior: 'instant' }), redus ? 30 : 430); });

/* rotița urcă și coboară cu liftul */
let ultR = 0; addEventListener('wheel', ev => { if (B.dataset.mod === 'citire' || B.dataset.mod === 'plan' || $('dialog[open]') || ev.target.closest('#panou') && $('#panou').scrollHeight > $('#panou').clientHeight + 4 || Math.abs(ev.deltaY) < 12) return; const a = performance.now(); if (a - ultR < 650) return; ultR = a; const i = ET.findIndex(e => scena && scena.activ && e.n === scena.activ.n), j = i < 0 ? (ev.deltaY > 0 ? 0 : -1) : i + (ev.deltaY > 0 ? 1 : -1); if (j < 0) return i === 0 ? mergi('') : 0; if (ET[j]) mergi(ET[j].id, 'etaj', i >= 0); }, { passive: true });
addEventListener('keydown', ev => {
  const s = ev.target.closest('input,select,textarea'); if ((ev.key === 'k' && (ev.metaKey || ev.ctrlKey)) || (ev.key === '/' && !s)) { ev.preventDefault(); return cauta(); } if (s || $('dialog[open]')) return;
  if (ev.key === 'Escape') { if (!$('#nor').hidden || !$('#setari').hidden) return inchideTot(); if (B.dataset.mod === 'plan') { if (scena && scena.zbor) return scena.zbor.cb(); return inchidePlan(); } if (B.dataset.mod === 'etaj') return mergi(''); if (B.dataset.mod === 'citire') { const e = ET.find(x => cap && x.f === cap.id.slice(2)); return e ? mergi(e.id, 'etaj') : mergi(''); } }
  if (B.dataset.mod === 'plan' && scena && scena.orb && !ev.target.closest('#plan')) { const K = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1] }[ev.key]; if (K) { ev.preventDefault(); return scena.roteste(...K); } if (ev.key === '+' || ev.key === '=') return scena.apropie(.85); if (ev.key === '-') return scena.apropie(1.18); }
  if (B.dataset.mod !== 'citire' && B.dataset.mod !== 'plan' && (ev.key === 'ArrowUp' || ev.key === 'ArrowDown')) { ev.preventDefault(); const i = ET.findIndex(e => etich[e.n].classList.contains('activ')), j = i < 0 ? 0 : i + (ev.key === 'ArrowUp' ? 1 : -1); if (ET[j]) mergi(ET[j].id, 'etaj', i >= 0); }
});
function corp() { $$('[data-corp]', $('.comutator')).forEach(b => b.setAttribute('aria-pressed', b.dataset.corp === B.dataset.corp)); }
$('.comutator').addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; B.dataset.corp = b.dataset.corp; corp(); if (scena) { scena.corp = b.dataset.corp; scena.acasa(); } });

/* ---------- pregătirea unui capitol, la prima deschidere ---------- */
function pregateste(c) {
  if (c._gata) return; c._gata = true;
  $$('.fisa', c).forEach(f => { const d = [...f.children].find(x => x.matches('p:not(.etichete,.dosar-nr,.spre-raspuns)')); if (d) d.classList.add('desc'); const b = el('button', 'deschide', f.matches('.dosar') ? 'Deschideți dosarul' : 'Deschideți fișa'); b.type = 'button'; b.setAttribute('aria-label', b.textContent + ': ' + $('h2,h3,h4', f).textContent); f.append(b); });
  if (c.id === 'f-10-anexa-a') filtre(c); if (c.id === 'f-05-partea-4') joc(c); if (c.id === 'f-13-anexa-d') pliante(c); if (c.id === 'f-01-inainte-de-a-incepe') plan(c);
  if (c.id === 'f-01-inainte-de-a-incepe' || c.id === 'f-02-partea-1') { const b = el('button', c.id === 'f-02-partea-1' ? 'btn2' : 'btn', c.id === 'f-02-partea-1' ? 'Vedeți traseele pe clădire' : EXIT + 'Plan de evacuare'); b.type = 'button'; b.dataset.act = 'plan'; if (c.id === 'f-02-partea-1') $('.tabel', c).after(b); else $('.erou-in', c).append(b); }
  $$('.bare', c).forEach(b => io.observe(b));
}
const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('vazut'); io.unobserve(x.target); } }), { threshold: .35 });
function vazute() { }
/* înclinarea fișelor după cursor */
if (!redus && matchMedia('(hover:hover)').matches) { let ultim; document.addEventListener('pointermove', ev => { const f = ev.target.closest && ev.target.closest('.fise .fisa'); if (ultim && ultim !== f) { ultim.style.removeProperty('--rx'); ultim.style.removeProperty('--ry'); } ultim = f; if (!f) return; const r = f.getBoundingClientRect(); f.style.setProperty('--ry', ((ev.clientX - r.left) / r.width - .5) * 9 + 'deg'); f.style.setProperty('--rx', (.5 - (ev.clientY - r.top) / r.height) * 7 + 'deg'); }, { passive: true }); }

/* ---------- ferestre ---------- */
const dlg = $('#fereastra'); let loc = null;
function deschide(f, t) {
  if (dlg.open) inapoiFisa(); const g = f.parentElement; loc = document.createComment(''); f.before(loc); const corpD = $('.corp', dlg); corpD.innerHTML = ''; corpD.classList.add('txt'); corpD.append(f); f.style.cssText = ''; dlg._g = g; dlg._f = f;
  const l = $$('.fisa', g).filter(x => !x.hidden); $('.loc', dlg).textContent = $('#unde').textContent.replace(/^(Partea \d|Anexa [A-G])/, '$1. '); $('.inapoi', dlg).hidden = $('.inainte', dlg).hidden = !l.length; if (!dlg.open) dlg.showModal(); corpD.scrollTop = 0; corpD.focus({ preventScroll: true }); if (t) { t.scrollIntoView({ block: 'center' }); t.classList.add('tinta'); }
}
function inapoiFisa() { if (loc && dlg._f) { loc.replaceWith(dlg._f); loc = null; dlg._f = null; } }
function vecinF(p) { const f = dlg._f; if (!f) return; const g = dlg._g; inapoiFisa(); const l = $$('.fisa', g).filter(x => !x.hidden), i = l.indexOf(f); deschide(l[(i + p + l.length) % l.length]); }
$('.inapoi', dlg).onclick = () => vecinF(-1); $('.inainte', dlg).onclick = () => vecinF(1); dlg.addEventListener('close', () => { inapoiFisa(); $('.corp', dlg).innerHTML = ''; }); dlg.addEventListener('keydown', ev => { if (ev.target.closest('input')) return; if (ev.key === 'ArrowRight') vecinF(1); if (ev.key === 'ArrowLeft') vecinF(-1); });
$$('dialog .corp').forEach(x => x.tabIndex = -1);
$$('dialog').forEach(d => d.addEventListener('click', ev => { if (ev.target === d || ev.target.closest('.inchide')) d.close(); }));
document.addEventListener('click', ev => { const f = ev.target.closest('.fise .fisa'); if (f && !ev.target.closest('a')) deschide(f); });
function continut(h) { const o = []; let x = h.closest('.pliant') ? h.closest('.pliant').lastElementChild.firstElementChild : h.nextElementSibling; while (x && !/^H[123]$/.test(x.tagName)) { o.push(x.cloneNode(true)); x = x.nextElementSibling; } o.forEach(n => { n.removeAttribute && n.removeAttribute('id'); $$('[id]', n).forEach(y => y.removeAttribute('id')); }); return o; }
/* răspunsurile din Anexa D se deschid lângă întrebare */
function raspuns(a) {
  const h = gaseste(a.dataset.raspuns), p = a.closest('p'); let r = p.nextElementSibling; if (r && r.matches('.rasp-local')) { r.remove(); a.setAttribute('aria-expanded', false); return; }
  r = el('div', 'rasp-local caseta-verde'); r.style.animation = 'cade .5s'; r.append(...continut(h)); p.after(r); a.setAttribute('aria-expanded', true);
}
function inchideTot() { $$('dialog[open]').forEach(d => d.close()); $('#nor').hidden = true; $('#setari').hidden = true; $('[data-act=setari]').setAttribute('aria-expanded', false); }

/* norișorul cu acronime și note */
const nor = $('#nor'); let norDe = null;
function arataNor(de, cont) { nor.innerHTML = ''; nor.append(cont); norDe = de; const gz = de.closest('dialog') || B; gz.append(nor); nor.hidden = false; const r = de.getBoundingClientRect(), w = nor.offsetWidth, h = nor.offsetHeight; let x = Math.max(12, Math.min(innerWidth - w - 12, r.left - 14)), y = r.bottom + 9; if (y + h > innerHeight - 60) y = r.top - h - 9; if (gz !== B) { const q = gz.getBoundingClientRect(); if (getComputedStyle(gz).animationName !== 'none' || true) { nor.style.position = 'fixed'; } } nor.style.left = x + 'px'; nor.style.top = y + 'px'; }
function acr(d) { const tr = document.getElementById(d.dataset.acr), td = tr.children, f = el('div'); f.append(el('b', '', esc(td[0].textContent)), el('span', '', esc(td[1].textContent)), ...(td[2] ? [el('small', '', esc(td[2].textContent))] : [])); arataNor(d, f); }
function nota(a, h) { const li = gaseste(h), f = el('div', '', li.innerHTML); $$('.footnote-back', f).forEach(x => x.remove()); arataNor(a, f); }
document.addEventListener('pointerover', ev => { if (ev.pointerType === 'touch') return; const d = ev.target.closest('dfn'); if (d) acr(d); else if (norDe && norDe.matches('dfn') && !ev.target.closest('#nor')) { nor.hidden = true; norDe = null; } });
document.addEventListener('click', ev => { const d = ev.target.closest('dfn'); if (d) return acr(d); if (!ev.target.closest('#nor,.footnote-ref')) nor.hidden = true; if (!ev.target.closest('#setari,[data-act=setari]')) { $('#setari').hidden = true; $('[data-act=setari]').setAttribute('aria-expanded', false); } });
document.addEventListener('keydown', ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('dfn')) { ev.preventDefault(); acr(ev.target); } });
addEventListener('scroll', () => nor.hidden = true, { passive: true });

/* copiere și figuri */
let tA; function anunt(t) { const a = $('#anunt'); ($('dialog[open]') || B).append(a); a.textContent = t; a.classList.add('da'); clearTimeout(tA); tA = setTimeout(() => a.classList.remove('da'), 1900); }
async function copiaza(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const x = el('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; ($('dialog[open]') || B).append(x); x.select(); let k = false; try { k = document.execCommand('copy'); } catch (_) { } x.remove(); return k; } }
document.addEventListener('click', async ev => {
  const b = ev.target.closest('.copiaza'); if (b) { const t = $$('.prompt p', b.parentElement).map(p => p.innerText.trim()).join('\n'); const k = await copiaza(t); b.textContent = k ? 'Copiat' : 'Selectați textul'; b.classList.toggle('da', k); setTimeout(() => { b.textContent = 'Copiază'; b.classList.remove('da'); }, 1700); }
  const m = ev.target.closest('.mareste'); if (m) { const i = $('img', m), d = $('#figura'); $('img', d).src = i.src; $('img', d).alt = i.alt; d.showModal(); }
});

/* ---------- filtrele pe instrumente ---------- */
function filtre(c) {
  const tb = document.getElementById('b_annexA_table'), tab = tb.nextElementSibling; tab.classList.add('or-tabel'); const rn = $$('tbody tr', tab), T = r => [...r.children].map(x => x.textContent.trim()), date = rn.map(T); const cheie = s => pliaza(s).replace(/[^a-z0-9]/g, '');
  const fise = {}; $$('.instrument', c).forEach(f => fise[cheie($('h3', f).textContent)] = f); const caut = n => { const k = cheie(n); return fise[k] || fise[Object.keys(fise).find(x => x.startsWith(k) || k.startsWith(x)) || '']; };
  rn.forEach((r, i) => { r._f = caut(date[i][0]); if (!r._f) console.warn('fără fișă:', date[i][0]); else { r._f._d = r; r.tabIndex = 0; r.setAttribute('role', 'button'); r.setAttribute('aria-label', 'Deschideți fișa: ' + date[i][0]); const o = () => deschide(r._f); r.onclick = o; r.onkeydown = ev => { if (ev.key === 'Enter') o(); }; } });
  const act = [...new Set(date.map(d => d[1]))], F = el('div', 'filtre', `<input type="search" placeholder="Instrument" aria-label="Filtrați după nume"><select aria-label="Activitate"><option value="">Toate activitățile</option>${act.map(a => `<option>${esc(a)}</option>`).join('')}</select><select aria-label="GenAI"><option value="">Cu și fără GenAI</option><option>GenAI</option><option>Fără GenAI</option></select><select aria-label="Acces"><option value="">Orice acces</option><option value="gratuit">Gratuit</option><option value="freemium">Freemium</option><option value="licent">Licență sau abonament</option></select><label><input type="checkbox"> Fără avertisment „date sensibile”</label><output></output><button type="button" hidden>Ștergeți filtrele</button>`);
  tab.before(F); const [q, sa, sg, sc, cb] = $$('input,select', F), out = $('output', F), st = $('button', F);
  const apl = () => { const t = pliaza(q.value.trim()); let n = 0; rn.forEach((r, i) => { const d = date[i], ac = pliaza(d[3]); const k = (!t || pliaza(d.join(' ')).includes(t)) && (!sa.value || d[1] === sa.value) && (!sg.value || d[2] === sg.value) && (!sc.value || (sc.value === 'licent' ? /licent|abonament/.test(ac) : ac.includes(sc.value))) && (!cb.checked || d[4] !== 'da'); r.hidden = !k; if (r._f) r._f.hidden = !k; n += k; }); out.textContent = n === rn.length ? `${n} de instrumente` : n ? `${n} din ${rn.length}` : 'Niciun instrument. Renunțați la un filtru.'; st.hidden = n === rn.length; $$('.fise-instrument', c).forEach(g => g.hidden = !$$('.fisa', g).some(f => !f.hidden)); };
  F.addEventListener('input', apl); st.onclick = () => { q.value = sa.value = sg.value = sc.value = ''; cb.checked = false; apl(); }; apl();
}

/* ---------- jocul Ig Nobel ---------- */
function joc(c) {
  const rd = $$('.caseta-alba', c).filter(x => /^Runda \d/.test(x.textContent.trim())); if (rd.length !== 6) return; const J = el('div', 'joc'), st = el('div', 'stare'), fin = el('div'); rd[0].before(J); J.append(st, ...rd, fin); let i = 0, sc = [];
  const rasp = $$('#f-13-anexa-d h3').filter(h => /^Runda \d/.test(h.textContent.trim()));
  rd.forEach((r, k) => { const bq = $('blockquote', r), p = $$('p', bq); [0, 2].forEach(a => { const o = el('div', 'optiune'); o.tabIndex = 0; o.setAttribute('role', 'button'); o.dataset.l = a ? 'B' : 'A'; p[a].before(o); o.append(p[a], p[a + 1]); const f = () => alege(k, o); o.onclick = f; o.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(); } }; }); const al = $$('p', r).at(-1); al.className = 'alegere'; al.innerHTML = al.textContent.replace(/ A B$/, ' <b>A</b> <b>B</b>'); });
  function alege(k, o) { if (sc[k] !== undefined) return; const x = continut(rasp[k]), real = x[0].textContent.match(/este ([AB])/)[1], ok = o.dataset.l === real; sc[k] = ok; $$('.optiune', rd[k]).forEach(y => { y.classList.add(y.dataset.l === real ? 'real' : y === o ? 'gresit' : 'alt'); y.setAttribute('aria-disabled', true); }); $$('.alegere b', rd[k]).forEach(b => b.classList.toggle('ales', b.textContent === o.dataset.l)); const d = el('div', 'raspuns'); d.append(...x); const b = el('button', 'btn2', k < 5 ? 'Runda următoare' : 'Vedeți scorul'); b.type = 'button'; b.onclick = () => { i = k + 1; des(); J.scrollIntoView({ block: 'start', behavior: redus ? 'auto' : 'smooth' }); }; d.append(b); rd[k].append(d); des(); }
  function des() { rd.forEach((r, k) => r.hidden = k !== i); st.innerHTML = rd.map((_, k) => `<i class="${sc[k] === undefined ? (k === i ? 'acum' : '') : sc[k] ? 'da' : 'nu'}"></i>`).join('') + `<span>${sc.filter(Boolean).length} din ${sc.length}</span>`; fin.innerHTML = ''; if (i > 5) { const n = sc.filter(Boolean).length, h = $$('#f-13-anexa-d h3').find(h => h.textContent.trim() === 'Cum citiți scorul'), d = el('div', 'caseta-verde raspuns', `<p><strong>${n} din 6</strong></p>`); d.append(...continut(h)); const l = $$('li', d)[n > 4 ? 0 : n > 2 ? 1 : 2]; l && l.classList.add('scor'); const b = el('button', 'btn2', 'Jucați din nou'); b.type = 'button'; b.onclick = () => { i = 0; sc = []; rd.forEach(r => { $$('.raspuns', r).forEach(x => x.remove()); $$('.optiune', r).forEach(o => { o.className = 'optiune'; o.removeAttribute('aria-disabled'); }); $$('.ales', r).forEach(x => x.classList.remove('ales')); }); des(); }; d.append(b); fin.append(d); } }
  J.style.scrollMarginTop = '80px'; des();
}

/* ---------- Anexa D: răspunsuri pliabile ---------- */
function plia(p, v) { const b = p.firstElementChild; b.setAttribute('aria-expanded', v); p.lastElementChild.hidden = !v; }
function pliante(c) { $$('h3', c).forEach(h => { const p = el('div', 'pliant'), b = el('button'), d = el('div'); b.type = 'button'; h.before(p); let x = h.nextElementSibling; while (x && !/^H[23]$/.test(x.tagName)) { const u = x.nextElementSibling; d.append(x); x = u; } b.append(h); p.append(b, d); plia(p, false); b.onclick = () => plia(p, b.getAttribute('aria-expanded') !== 'true'); }); }

/* ---------- planul sesiunii ---------- */
function plan(c) {
  const t = $('.tabel', c), r = $$('tbody tr', t), v = mem.ia('plan', {}); r.forEach((x, i) => [3, 4].forEach(k => { const td = x.children[k], n = el('input'); n.type = k === 3 ? 'number' : 'text'; if (k === 3) { n.min = 0; n.step = 5; n.inputMode = 'numeric'; } n.setAttribute('aria-label', (k === 3 ? 'Durata în minute: ' : 'Note: ') + x.children[1].textContent); n.value = v[i + '-' + k] || ''; n.oninput = () => { if (n.value) v[i + '-' + k] = n.value; else delete v[i + '-' + k]; mem.pune('plan', v); tot(); }; td.classList.remove('gol'); td.append(n); }));
  const s = el('div', 'sub-tabel', '<strong></strong><button type="button" class="btn2">Copiați planul</button><button type="button" class="goleste">Goliți planul</button>'); t.after(s); const tot = () => { let m = 0, n = 0; r.forEach((_, i) => { const q = +v[i + '-3']; if (q) { m += q; n++; } }); $('strong', s).textContent = n ? `${n} ${n === 1 ? 'temă' : 'teme'}, ${m} de minute` : 'Completați durata temelor alese'; }; tot();
  $('.btn2', s).onclick = async () => { const l = r.map((x, i) => v[i + '-3'] || v[i + '-4'] ? `${x.children[1].textContent.trim()}\t${v[i + '-3'] || ''} min\t${v[i + '-4'] || ''}` : '').filter(Boolean); if (!l.length) return anunt('Completați întâi o temă'); anunt(await copiaza(l.join('\n')) ? 'Plan copiat' : 'Copierea nu a reușit'); };
  $('.goleste', s).onclick = () => { for (const k in v) delete v[k]; mem.pune('plan', v); $$('input', t).forEach(n => n.value = ''); tot(); };
}

/* ---------- căutarea ---------- */
const dc = $('#cautare'), qi = $('input', dc), rz = $('.rezultate', dc); let idx;
function indexeaza() {
  idx = []; for (const e of ET) { const c = document.getElementById('f-' + e.f); let tit = e.titlu; for (const x of $$('h1,h2,h3,h4,p,li,tr', c)) { if (x.matches('li,tr') && $('p', x) || x.closest('[data-ui],.filtre,.raspuns,.rasp-local') || x.matches('p') && x.closest('tr')) { if (!x.matches('tr')) continue; } const h = /^H/.test(x.tagName); const t = (x.matches('tr') ? [...x.children].map(y => y.textContent.trim()).filter(Boolean).join(' · ') : x.textContent).replace(/\s+/g, ' ').trim(); if (!t || x.closest('thead')) continue; if (h) tit = t; idx.push({ e, x, t, p: pliaza(t), h, tit }); } }
}
function cauta() { inchideTot(); if (!idx) indexeaza(); dc.showModal(); qi.select(); gasit(); }
function gasit() {
  const q = pliaza(qi.value.trim()); rz.innerHTML = ''; rz.scrollTop = 0;
  if (q.length < 2) { const h = $('#b_concordanta'); rz.append(el('p', '', 'Secțiunile site-ului')); const g = el('div', 'rez-grila'); $$('tbody tr', h.nextElementSibling).forEach(r => { const a = el('a', '', esc(r.children[0].textContent.replace(/\s*\(doar în workbook\)/, ''))); a.href = r.querySelector('a').getAttribute('href'); g.append(a); }); rz.append(g); return lum(null); }
  const cv = q.split(/\s+/), nr = {}, gr = new Map(); let n = 0;
  for (const r of idx) { let s = 0; if (r.p.includes(q)) s = 3; else if (cv.every(w => r.p.includes(w))) s = 1; if (!s) continue; if (r.h) s += 4; else if (new RegExp('(^|[^a-z0-9])' + q.replace(/[^\w ]/g, '\\$&')).test(r.p)) s += 1; n++; nr[r.e.n] = (nr[r.e.n] || 0) + 1; (gr.get(r.e) || gr.set(r.e, []).get(r.e)).push([s, r]); }
  if (!n) { rz.append(el('p', '', `Nu am găsit „${esc(qi.value)}”. Încercați un cuvânt mai scurt sau fără terminație.`)); return lum({}); }
  rz.append(el('p', '', `${n} ${n === 1 ? 'rezultat' : 'rezultate'} în ${gr.size} ${gr.size === 1 ? 'capitol' : 'capitole'}`));
  [...gr].map(([e, l]) => [e, l.sort((a, b) => b[0] - a[0])]).sort((a, b) => b[1][0][0] - a[1][0][0]).forEach(([e, l]) => { const h = el('h3', '', `<i>${e.n}</i>${esc(e.nume)}: ${esc(e.titlu)} (${l.length})`); h.style.setProperty('--c', e.culoare); rz.append(h); const pune = (de, la) => l.slice(de, la).map(([, r]) => { const a = el('a', '', (r.h ? '' : `<b>${esc(r.tit)}</b>`) + frag(r, cv, q)); a.href = '#'; a.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); laRezultat(r); }); return a; }); rz.append(...pune(0, 4)); if (l.length > 4) { const m = el('a', '', `<b>Încă ${l.length - 4}</b>`); m.href = '#'; m.onclick = ev => { ev.preventDefault(); ev.stopPropagation(); m.replaceWith(...pune(4, 60)); }; rz.append(m); } });
  lum(nr);
}
function frag(r, cv, q) { let i = r.p.indexOf(q), k = q; if (i < 0) { k = cv[0]; i = r.p.indexOf(k); } if (r.p.length !== r.t.length) return esc(r.t.slice(0, 170)); const a = Math.max(0, i - 60), b = Math.min(r.t.length, i + k.length + 100); return (a ? '…' : '') + esc(r.t.slice(a, i)) + '<mark>' + esc(r.t.slice(i, i + k.length)) + '</mark>' + esc(r.t.slice(i + k.length, b)) + (b < r.t.length ? '…' : ''); }
function lum(nr) { if (!scena) return; if (!nr && B.dataset.mod === 'plan') return lumPlan(); const mx = nr && Math.max(1, ...Object.values(nr)); scena.marcheaza(nr && Object.fromEntries(Object.entries(nr).map(([k, v]) => [k, Math.max(.2, v / mx)]))); }
function laRezultat(r) { dc.close(); const h = r.x.closest('[id]') && r.x.closest('[id]').closest('.capitol') === r.x.closest('.capitol') ? r.x : r.x; if (!h.id) h.id = 'loc-' + idx.indexOf(r); mergi(h.id); }
let tq; qi.addEventListener('input', () => { clearTimeout(tq); tq = setTimeout(gasit, 110); }); dc.addEventListener('close', () => lum(null));
dc.addEventListener('keydown', ev => { const l = $$('.rezultate a', dc); if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(ev.key) || !l.length) return; let i = l.findIndex(a => a.classList.contains('sel')); if (ev.key === 'Enter') { if (ev.target === qi) { ev.preventDefault(); (l[i] || l[0]).click(); } return; } ev.preventDefault(); if (i >= 0) l[i].classList.remove('sel'); i = Math.max(0, Math.min(l.length - 1, i + (ev.key === 'ArrowDown' ? 1 : -1))); l[i].classList.add('sel'); l[i].scrollIntoView({ block: 'nearest' }); });

/* ---------- butoanele din bară ---------- */
const zoom = z => { z = Math.max(.85, Math.min(1.6, z)); document.documentElement.style.setProperty('--zoom', z); mem.pune('zoom', z); return z; }; let Z = zoom(mem.ia('zoom', 1));
function comut() { $('[data-act=tema]').setAttribute('aria-checked', document.documentElement.dataset.tema === 'intunecat'); $('[data-act=trei]').setAttribute('aria-checked', trei); B.classList.toggle('fara3d', !trei); }
$$('#setari [role=switch]').forEach(b => b.setAttribute('aria-label', b.previousElementSibling.textContent)); comut();
document.addEventListener('click', ev => { const b = ev.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'plan') deschidePlan(); if (a === 'cauta') cauta(); if (a === 'setari') { const s = $('#setari'); s.hidden = !s.hidden; b.setAttribute('aria-expanded', !s.hidden); }
  if (a === 'tema') { const t = document.documentElement.dataset.tema === 'intunecat' ? 'luminos' : 'intunecat'; document.documentElement.dataset.tema = t; mem.pune('tema', t); comut(); }
  if (a === 'trei') { trei = !trei; mem.pune('trei', trei); comut(); if (scena && cap) { scena.animat = trei; laDerulare(); } }
  if (a === 'mic') Z = zoom(Z - .08); if (a === 'mare') Z = zoom(Z + .08); if (a === 'despre') { inchideTot(); $('#despre .corp').classList.add('txt'); $('#despre').showModal(); }
  if (a === 'harta') { const d = $('#harta'), c = $('.corp', d); c.innerHTML = ''; const e = ET.find(x => cap && x.f === cap.id.slice(2)); ET.forEach((x, i) => { if (i === 0 || i === 9) c.append(el('h3', '', i ? 'Anexe' : 'Etaje')); const l = el('a', x === e ? 'activ' : '', `<i>${x.n}</i>${esc(x.titlu)}`); l.href = '#' + x.id; l.style.setProperty('--c', x.culoare); c.append(l); if (x === e) sumarT.filter(([h]) => h.matches('h2')).forEach(([h]) => { const s = el('a', 'sub', esc(h.textContent.trim())); s.href = '#' + h.id; c.append(s); }); }); d.showModal(); const v = $('.activ', d); v && v.scrollIntoView({ block: 'start' }); }
});
$('#mai-mult').onclick = () => { const d = $('#fereastra'), c = $('.corp', d); c.innerHTML = ''; c.classList.add('txt'); $$('#coperta>p').forEach(p => { const k = p.cloneNode(true); k.style.margin = p.matches('.titlu-carte') ? '0' : '14px 0 0'; if (p.matches('.titlu-carte')) k.style.fontSize = '34px'; c.append(k); }); $('.loc', d).textContent = ''; $('.inapoi', d).hidden = $('.inainte', d).hidden = true; d.showModal(); };

/* ---------- pornire ---------- */
porneste3d(); reia();
if (location.hash.length > 1) { const s = history.state || {}; if (scena) { scena.tr = null; scena.lista.forEach(f => f.val = 0); } arata(location.hash.slice(1), s.mod, s.y); }
})();
