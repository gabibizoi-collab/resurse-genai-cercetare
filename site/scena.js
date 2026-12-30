/* Clădirea-cuprins: turnul (parter + 8 etaje = părțile workbook-ului) și anexa (nivelurile A–G).
   Fiecare etaj are un interior legat de tema capitolului. Totul este construit din geometrie simplă, fără modele externe. */
(function () {
'use strict';
const T = window.THREE;
const V = (x, y, z) => new T.Vector3(x, y, z);
const TURN = { W: 11, D: 6.4, H: 2.9, x: 0, z: 0 }, ANEXA = { W: 7.6, D: 5.4, H: 2.5, x: 14.6, z: -2.2 };
const BAZA = 1.3, PLACA = .24;

function canvas(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }
function sir(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }

let tx;
function texturi() {
  tx = {
    camera: canvas(256, 128, (g, w, h) => { const r = g.createRadialGradient(w / 2, h * .05, 4, w / 2, h * .25, w * .62); r.addColorStop(0, '#fff'); r.addColorStop(.35, '#9a9a9a'); r.addColorStop(1, '#1c1c1c'); g.fillStyle = r; g.fillRect(0, 0, w, h); }),
    ecran: canvas(256, 160, (g, w, h) => { g.fillStyle = '#10142c'; g.fillRect(0, 0, w, h); const r = sir(7); for (let i = 0; i < 9; i++) { g.fillStyle = i % 3 ? 'rgba(255,255,255,.55)' : '#fff'; g.fillRect(16 + (i % 3 ? 14 : 0), 14 + i * 15, 40 + r() * 150, 5); } g.fillStyle = '#fff'; g.fillRect(16, 148, 10, 6); }),
    pagina: canvas(128, 176, (g, w, h) => { g.fillStyle = '#fbf9ff'; g.fillRect(0, 0, w, h); const r = sir(11); g.fillStyle = '#5a2a87'; g.fillRect(14, 14, 70, 9); g.fillStyle = '#a59fb3'; for (let i = 0; i < 15; i++) g.fillRect(14, 34 + i * 9, 70 + r() * 30, 3); }),
    autori: canvas(1024, 256, (g, w, h) => { /* exact 5.154 de puncte: autorii articolului ATLAS–CMS */ g.fillStyle = '#1b1024'; g.fillRect(0, 0, w, h); const r = sir(5), c = 147, p = w / c; for (let i = 0; i < 5154; i++) { g.fillStyle = i === 0 ? '#fff' : `rgba(255,${150 + r() * 80 | 0},${200 + r() * 40 | 0},${.45 + r() * .5})`; g.beginPath(); g.arc((i % c + .5) * p, ((i / c | 0) + .5) * (h / 36), i === 0 ? 3 : 1.9, 0, 7); g.fill(); } }),
    stire: canvas(256, 160, (g, w, h) => { g.fillStyle = '#f6f3ff'; g.fillRect(0, 0, w, h); g.fillStyle = '#5a2a87'; g.fillRect(12, 12, 232, 74); g.fillStyle = '#b195f5'; g.beginPath(); g.moveTo(12, 86); g.lineTo(90, 36); g.lineTo(150, 70); g.lineTo(200, 42); g.lineTo(244, 86); g.fill(); g.fillStyle = '#3b3448'; g.fillRect(12, 98, 190, 11); g.fillStyle = '#a59fb3'; g.fillRect(12, 118, 220, 5); g.fillRect(12, 130, 200, 5); g.fillRect(12, 142, 150, 5); }),
    oras: canvas(64, 128, (g, w, h) => { g.fillStyle = '#07061a'; g.fillRect(0, 0, w, h); const r = sir(3); for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) if (r() > .8) { g.fillStyle = r() > .5 ? '#ffd9a0' : '#8f9dff'; g.globalAlpha = .2 + r() * .6; g.fillRect(x, y, 3, 4); } }),
    plan: canvas(420, 280, (g, w, h) => { g.fillStyle = '#0f7a55'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4fff9'; g.fillRect(12, 12, w - 24, h - 24); g.strokeStyle = '#0f7a55'; g.lineWidth = 5; for (let i = 0; i < 9; i++) g.strokeRect(120, 228 - i * 24, 96, 20); for (let i = 0; i < 7; i++) g.strokeRect(292, 230 - i * 20, 68, 16); g.fillStyle = '#19b57c'; g.fillRect(122, 134, 92, 16); g.lineWidth = 9; g.strokeStyle = '#19b57c'; g.beginPath(); g.moveTo(140, 262); g.lineTo(70, 262); g.lineTo(70, 142); g.lineTo(100, 142); g.stroke(); g.beginPath(); g.moveTo(96, 128); g.lineTo(116, 142); g.lineTo(96, 156); g.fill(); g.fillStyle = '#ff8a3c'; g.beginPath(); g.arc(144, 262, 9, 0, 7); g.fill(); }),
    dungi: (() => { const t = canvas(64, 8, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#5f8f7b'; g.fillRect(40, 0, 24, h); }); t.wrapS = t.wrapT = T.RepeatWrapping; return t; })(),
    halou: canvas(256, 256, (g, w) => { const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.4, 'rgba(255,255,255,.32)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, w, w); }),
  };
}

/* ---------- un etaj ---------- */
class Etaj {
  constructor(e, i, cfg, y0) {
    this.e = e; this.i = i; this.cfg = cfg; this.n = e.n;
    this.g = new T.Group(); this.y0 = y0; this.g.position.set(cfg.x, y0, cfg.z);
    this.c = new T.Color(e.culoare);
    this.nivel = 0; this.tinta = .16; this.dy = 0; this.anim = [];
    const alb = new T.Color('#efeaff');
    const S = (o) => new T.MeshStandardMaterial(o);
    this.m = {
      corp: S({ color: alb.clone().lerp(this.c, .22), roughness: .55, metalness: .05, emissive: this.c, emissiveIntensity: 0 }),
      inchis: S({ color: '#2a2442', roughness: .5, metalness: .35, emissive: this.c, emissiveIntensity: 0 }),
      metal: S({ color: '#b9b4cf', roughness: .28, metalness: .9 }),
      lemn: S({ color: '#8a5f49', roughness: .65, emissive: '#5a3322', emissiveIntensity: 0 }),
      verde: S({ color: '#4f9a6c', roughness: .8, emissive: '#1f6b45', emissiveIntensity: 0 }),
      accent: S({ color: this.c, roughness: .4, emissive: this.c, emissiveIntensity: .3 }),
      ecran: S({ color: '#000', emissive: this.c.clone().lerp(alb, .45), emissiveMap: tx.ecran, emissiveIntensity: .4, roughness: .3 }),
      pagina: S({ color: '#fff', map: tx.pagina, emissive: '#fff', emissiveMap: tx.pagina, emissiveIntensity: .05, roughness: .8, side: T.DoubleSide }),
      stire: S({ color: '#fff', map: tx.stire, emissive: '#fff', emissiveMap: tx.stire, emissiveIntensity: .05, roughness: .6 }),
      planv: S({ color: '#fff', map: tx.plan, emissive: '#fff', emissiveMap: tx.plan, emissiveIntensity: .2, roughness: .6 }),
      autori: S({ color: '#000', emissive: '#fff', emissiveMap: tx.autori, emissiveIntensity: .3, roughness: .5 }),
      camera: S({ color: this.c.clone().lerp(new T.Color('#2c2550'), .55), roughness: .85, emissive: this.c.clone().lerp(new T.Color('#6f5bd6'), .12), emissiveMap: tx.camera, emissiveIntensity: 0, side: T.BackSide }),
      podea: S({ color: '#4a4166', roughness: .32, metalness: .25, emissive: this.c, emissiveIntensity: 0 }),
    };
    this.loturi = {};
    this.construieste(); (INTERIOR[e.n] || (() => {}))(this); this.uneste();
  }
  get w() { return this.cfg.W } get d() { return this.cfg.D } get h() { return this.cfg.H - PLACA }
  /* adaugă o geometrie la lotul materialului (loturile se unesc într-un singur mesh) */
  pune(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const M = new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(1, 1, 1));
    if (this._m) M.premultiply(this._m);
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.applyMatrix4(M);
    (this.loturi[mat] ||= []).push(g);
  }
  in(x, y, z, ry, f, s = 1) { const v = this._m; const M = new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), V(s, s, s)); this._m = v ? v.clone().multiply(M) : M; f(); this._m = v; }
  cutie(m, w, h, d, x, y, z, rx, ry, rz) { this.pune(new T.BoxGeometry(w, h, d), m, x, y + h / 2, z, rx, ry, rz); }
  rot(m, w, h, d, x, y, z, ry = 0, r = .05) { this.pune(new T.RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m, x, y + h / 2, z, 0, ry, 0); }
  cil(m, r1, r2, h, x, y, z, rx, ry, rz, s = 20) { this.pune(new T.CylinderGeometry(r1, r2, h, s), m, x, y + h / 2, z, rx, ry, rz); }
  sfera(m, r, x, y, z) { this.pune(new T.SphereGeometry(r, 20, 14), m, x, y, z); }
  plan(m, w, h, x, y, z, rx, ry, rz) { this.pune(new T.PlaneGeometry(w, h), m, x, y, z, rx, ry, rz); }
  /* piesă mobilă, separată de loturi */
  mobil(geo, mat, x, y, z, f, mats) { const o = new T.Mesh(geo, mats || this.m[mat]); o.position.set(x, y, z); this.g.add(o); if (f) this.anim.push(t => f(o, t)); return o; }
  uneste() {
    for (const [k, l] of Object.entries(this.loturi)) { const o = new T.Mesh(T.mergeGeometries(l), this.m[k]); o.castShadow = o.receiveShadow = true; this.g.add(o); l.forEach(g => g.dispose()); }
    this.loturi = null;
  }
  construieste() {
    const { w, d, h } = this;
    const cam = new T.Mesh(new T.BoxGeometry(w - .1, h - .03, d - .1), [this.m.camera, this.m.camera, this.m.camera, new T.MeshBasicMaterial({ visible: false }), new T.MeshBasicMaterial({ visible: false }), this.m.camera]);
    cam.position.y = h / 2; this.g.add(cam);
    const pod = new T.Mesh(new T.PlaneGeometry(w - .1, d - .1), this.m.podea); pod.rotation.x = -Math.PI / 2; pod.position.y = .004; pod.receiveShadow = true; this.g.add(pod);
    // placa și linia de lumină a etajului
    const placa = new T.Mesh(new T.BoxGeometry(w + .5, PLACA, d + .5), new T.MeshStandardMaterial({ color: '#1d1838', roughness: .4, metalness: .6 }));
    placa.position.y = -PLACA / 2; this.g.add(placa);
    this.linie = new T.MeshBasicMaterial({ color: this.c });
    for (const [a, b, x, z] of [[w + .56, .05, 0, d / 2 + .26], [.05, d + .56, w / 2 + .26, 0], [.05, d + .56, -w / 2 - .26, 0]]) { const o = new T.Mesh(new T.BoxGeometry(a, .055, b), this.linie); o.position.set(x, -PLACA + .06, z); this.g.add(o); }
    const tav = new T.Mesh(new T.BoxGeometry(w + .2, .07, d + .2), placa.material); tav.position.y = h + .035; this.g.add(tav);
    // montanți și sticlă
    const mt = new T.MeshStandardMaterial({ color: '#2b2553', roughness: .3, metalness: .85 }), n = Math.round(w / 1.83), gg = [];
    for (let k = 0; k <= n; k++) { const b = new T.BoxGeometry(.06, h, .06); b.translate(-w / 2 + k * w / n, h / 2, d / 2); gg.push(b); }
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const b = new T.BoxGeometry(.06, h, .06); b.translate(s * w / 2, h / 2, -d / 2 + k * d / 3); gg.push(b); }
    this.montanti = new T.Mesh(T.mergeGeometries(gg), mt); this.g.add(this.montanti);
    this.sticla = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ color: '#8fa0ff', roughness: .06, metalness: .4, transparent: true, opacity: .13, depthWrite: false, envMapIntensity: 1.5 }));
    this.sticla.position.set(0, h / 2, d / 2 + .02); this.sticla.userData.etaj = this; this.g.add(this.sticla);
    // văzut din spate (pe harta 3D), etajul are o fațadă colorată, ca să nu pară stins
    this.spate = new T.MeshBasicMaterial({ color: this.c, transparent: true, opacity: .1, side: T.BackSide, depthWrite: false }); const sp = new T.Mesh(new T.PlaneGeometry(w, h), this.spate); sp.position.set(0, h / 2, d / 2 + .03); this.g.add(sp);
    this.plafon = new T.MeshBasicMaterial({ color: '#fff' });
    for (const x of [-.3, 0, .3]) { const o = new T.Mesh(new T.BoxGeometry(.9, .025, .16), this.plafon); o.position.set(x * w, h - .03, .2); this.g.add(o); }
    // volum invizibil pentru cursor
    const vol = new T.Mesh(new T.BoxGeometry(w + .5, this.cfg.H, d + .5), new T.MeshBasicMaterial({ visible: false })); vol.position.y = this.cfg.H / 2 - PLACA; vol.userData.etaj = this; this.vol = vol; this.g.add(vol);
  }
  lumina(L) {
    const m = this.m, p = L * L;
    m.camera.emissiveIntensity = .03 + p * .62; m.podea.emissiveIntensity = p * .05;
    m.corp.emissiveIntensity = .02 + p * .1; m.inchis.emissiveIntensity = .01 + p * .05; m.lemn.emissiveIntensity = p * .3; m.verde.emissiveIntensity = p * .5;
    m.accent.emissiveIntensity = .18 + L * 1.15; m.ecran.emissiveIntensity = .22 + L * .95;
    m.pagina.emissiveIntensity = .04 + p * .32; m.stire.emissiveIntensity = .05 + p * .5; m.autori.emissiveIntensity = .2 + L * 1.1; m.planv.emissiveIntensity = .3 + p * .5;
    this.linie.color.copy(this.c).multiplyScalar(.5 + L * 1.5);
    this.spate.opacity = .1 + L * .4;
    this.plafon.color.copy(this.c).lerp(ALB, .55).multiplyScalar(.03 + p * 2.3);
  }
}
const ALB = new T.Color('#fff');

/* ---------- interioarele ---------- */
const scaun = (f, x, z, ry) => f.in(x, 0, z, ry, () => { f.rot('corp', .5, .08, .5, 0, .46, 0); f.rot('corp', .5, .55, .07, 0, .56, -.24); f.cil('metal', .03, .03, .46, 0, 0, 0); f.cil('metal', .24, .26, .03, 0, 0, 0); });
const birou = (f, x, z, ry, ecran = true) => f.in(x, 0, z, ry, () => {
  f.rot('lemn', 1.7, .07, .8, 0, .74, 0); for (const a of [-.75, .75]) f.cutie('metal', .05, .74, .6, a, 0, 0);
  if (ecran) { f.cutie('inchis', .98, .62, .05, 0, 1, -.16); f.plan('ecran', .92, .56, 0, 1.31, -.13); f.cutie('metal', .06, .26, .05, 0, .8, -.18); f.rot('inchis', .6, .03, .2, 0, .81, .18); }
});
const carti = (f, x, y, z, lat, r) => { let u = -lat / 2; while (u < lat / 2 - .08) { const g = .05 + r() * .06, h = .3 + r() * .16; f.cutie(['corp', 'accent', 'inchis', 'lemn', 'corp'][r() * 5 | 0], g, h, .24, x + u + g / 2, y, z, 0, 0, r() > .9 ? .16 : 0); u += g + .012; } };
const raft = (f, x, z, lat, n, r, ry = 0) => f.in(x, 0, z, ry, () => { for (const s of [-1, 1]) f.cutie('lemn', .05, n * .52 + .06, .32, s * lat / 2, 0, 0); for (let i = 0; i <= n; i++) f.cutie('lemn', lat, .04, .32, 0, i * .52, 0); for (let i = 0; i < n; i++) carti(f, 0, i * .52 + .04, 0, lat - .1, r); });
const planta = (f, x, z, s = 1) => f.in(x, 0, z, x * 7, () => { f.cil('corp', .2, .15, .36, 0, 0, 0); for (let i = 0; i < 9; i++) { const a = i * 2.4, l = .5 + (i % 3) * .22; f.pune(new T.ConeGeometry(.09, l, 5).scale(1, 1, .3), 'verde', Math.cos(a) * .13, .36 + l / 2, Math.sin(a) * .13, Math.sin(a) * .42, -a, -Math.cos(a) * .42); } }, s);

const INTERIOR = {
  P(f) { // recepția: cartea deschisă și biroul de primire
    f.rot('corp', 3.6, 1.02, .7, 2.6, 0, -.6, 0, .16); f.rot('lemn', 3.8, .07, .9, 2.6, 1.02, -.6); f.cutie('accent', 3.4, .04, .02, 2.6, .16, -.24);
    f.cutie('inchis', .7, .44, .04, 2, 1.12, -.7, 0, -.2); f.plan('ecran', .64, .38, 2, 1.34, -.67, 0, -.2, 0);
    f.cil('metal', .5, .62, .09, -2.2, 0, .3); f.cil('metal', .07, .1, .86, -2.2, .06, .3);
    f.in(-2.2, 1.0, .3, .3, () => { // cartea
      f.rot('accent', 2.06, .05, 1.36, 0, -.06, 0);
      for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const g = new T.PlaneGeometry(.98, 1.28, 12, 1); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + .49) / .98, q = s > 0 ? u : 1 - u; p.setZ(i, Math.sin(q * 2.6) * .13 * (1 - k * .16) + .012 * k); } g.computeVertexNormals(); f.pune(g, 'pagina', s * .5, .01, 0, -Math.PI / 2, 0, 0); }
    });
    f.mobil(new T.PlaneGeometry(.5, .68), 'pagina', -2.2, 1.7, .3, (o, t) => { o.position.y = 1.72 + Math.sin(t * .9) * .08; o.rotation.set(-.25, Math.sin(t * .5) * .7 + .3, .08); });
    planta(f, -4.7, -1.9, 1.5); planta(f, 4.9, -2.1, 1.3); f.rot('inchis', 1.7, .42, .75, -4.2, 0, .9, .5, .12); f.rot('inchis', 1.7, .5, .2, -4.36, .36, .62, .5, .09);
    f.cil('accent', .4, .4, .02, .3, 0, 1.7); f.cutie('inchis', 2.14, 1.44, .06, .1, .86, -3.02); f.plan('planv', 2.04, 1.36, .1, 1.58, -2.97); // planul de evacuare, pe perete
  },
  1(f) { // indicatorul de trasee, termometrul, cele șapte știri
    f.cil('lemn', .06, .07, 2.3, -3.6, 0, .2); [[.35, 2.02, 'accent', 1], [-.5, 1.68, 'corp', -1], [.15, 1.34, 'accent', 1], [-.2, 1.0, 'corp', -1]].forEach(([r, y, m, s]) => f.in(-3.6, y, .2, r, () => { f.cutie(m, 1.15, .24, .05, s * .5, 0, .06); f.pune(new T.CylinderGeometry(.17, .17, .05, 3), m, s * 1.12, .12, .06, Math.PI / 2, s * Math.PI / 2, 0); }));
    f.cutie('corp', .7, 2.1, .1, -.7, .1, -1.7); f.cil('inchis', .1, .1, 1.5, -.7, .46, -1.6); f.sfera('accent', .2, -.7, .42, -1.56);
    for (let i = 0; i < 9; i++) f.cutie('inchis', i % 2 ? .1 : .18, .015, .02, -.43, .72 + i * .14, -1.64);
    f.mobil(new T.CylinderGeometry(.065, .065, 1, 16).translate(0, .5, 0), 'accent', -.7, .46, -1.55, (o, t) => { o.scale.y = .75 + Math.sin(t * .7) * .3; });
    for (let i = 0; i < 7; i++) { const c = i % 4, r = i / 4 | 0; f.in(1.2 + c * 1.22 + r * .6, 1.45 - r * .82, -2.7, 0, () => { f.cutie('inchis', 1.1, .72, .06, 0, -.36, 0); f.plan('stire', 1.02, .64, 0, 0, .04); }); }
    f.rot('inchis', 1.9, .4, .7, 3.4, 0, .1, -.25, .12); f.rot('inchis', 1.9, .42, .18, 3.48, .34, .42, -.25, .09); planta(f, -4.8, -2.2, 1.4);
  },
  2(f) { // semaforul datelor, balanța, raftul cu opt instrumente
    f.cil('metal', .3, .36, .06, -3.5, 0, .2); f.cil('metal', .05, .05, .7, -3.5, 0, .2); f.rot('inchis', .62, 1.62, .42, -3.5, .62, .2, .25, .12);
    const cul = ['#ff4b45', '#ffc23d', '#46e08a']; cul.forEach((c, i) => { const m = new T.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .2, roughness: .3 }); f.mobil(new T.SphereGeometry(.18, 24, 16), null, -3.5 + Math.sin(.25) * .2, 1.95 - i * .5, .2 + Math.cos(.25) * .2, (o, t) => { const on = (t * .45 | 0) % 3 === (2 - i); m.emissiveIntensity += ((on ? 2.4 : .12) * (.3 + f.nivel) - m.emissiveIntensity) * .12; }, m); });
    f.rot('lemn', 1.9, .08, .9, -.6, .74, -.5); for (const x of [-1.4, .2]) f.cutie('metal', .05, .74, .7, x, 0, -.5);
    f.cil('metal', .2, .24, .05, -.6, .82, -.5); f.cil('metal', .025, .03, .95, -.6, .85, -.5);
    const br = f.mobil(new T.BoxGeometry(1.2, .035, .035), 'metal', -.6, 1.76, -.5, (o, t) => { o.rotation.z = Math.sin(t * .8) * .13; });
    for (const s of [-1, 1]) { const tal = new T.Mesh(new T.CylinderGeometry(.23, .13, .07, 24), f.m.accent); tal.position.set(s * .56, -.5, 0); br.add(tal); const fir = new T.Mesh(new T.CylinderGeometry(.008, .008, .5), f.m.metal); fir.position.set(s * .56, -.24, 0); br.add(fir); }
    for (let r = 0; r < 3; r++) f.cutie('lemn', 3.9, .05, .42, 3.1, .55 + r * .72, -2.6); const G = [new T.TorusKnotGeometry(.15, .045, 60, 8), new T.IcosahedronGeometry(.22), new T.TorusGeometry(.17, .055, 12, 30), new T.OctahedronGeometry(.24), new T.CylinderGeometry(.16, .16, .34, 6), new T.SphereGeometry(.2, 20, 14), new T.ConeGeometry(.2, .4, 24), new T.DodecahedronGeometry(.21)];
    G.forEach((g, i) => { const r = i / 4 | 0, c = i % 4; f.mobil(g, i % 3 ? 'corp' : 'accent', 1.7 + c * .93, 1.55 - r * .72 + .28, -2.55, (o, t) => { o.rotation.y = t * .5 + i; }); });
    f.rot('corp', 1.1, .9, .7, 3.4, 0, .1, -.3, .1); planta(f, 4.9, -.4, 1.2);
  },
  3(f) { // atelierul de prompturi: birouri, ecran mare, conversația
    birou(f, -3.4, -.6, .3); scaun(f, -3.2, .3, Math.PI + .3); birou(f, -.6, -1.1, 0); scaun(f, -.6, -.2, Math.PI);
    f.cutie('inchis', 3.7, 1.9, .08, 3, .32, -2.7); f.plan('ecran', 3.55, 1.76, 3, 1.27, -2.65);
    birou(f, 3, -.4, -.12, false); f.in(2.7, .82, -.35, .4, () => { f.rot('inchis', .62, .03, .42, 0, 0, 0); f.in(0, .02, -.2, 0, () => { f.pune(new T.BoxGeometry(.62, .42, .025), 'inchis', 0, .2, -.05, -.25); f.pune(new T.PlaneGeometry(.57, .37), 'ecran', 0, .2, -.034, -.25); }); }); scaun(f, 3.1, .5, Math.PI - .2);
    [[-3.6, 1.95, -1.6, .9], [-2.6, 1.62, -1.9, .66], [-1.2, 2.0, -1.9, .8], [-.1, 1.75, -2.1, .6]].forEach(([x, y, z, w], i) => f.mobil(new T.RoundedBoxGeometry(w, .3, .06, 3, .03), i % 2 ? 'corp' : 'accent', x, y, z, (o, t) => { const k = (t * .35 + i * .7) % 3.4; o.scale.setScalar(Math.min(1, k * 3)); o.position.y = y + Math.sin(t + i) * .03; }));
    planta(f, -4.9, -2.3, 1.3);
  },
  4(f) { // referința-fantomă, lupa, mesele de verificare
    const fan = new T.MeshStandardMaterial({ color: '#fff', emissive: f.c.clone().lerp(ALB, .6), emissiveIntensity: .7, transparent: true, opacity: .6, roughness: .4, side: T.DoubleSide });
    const pr = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; pr.push(new T.Vector2(Math.sin(a) * .5, 1.45 - (1 - Math.cos(a)) * .5)); } pr.push(new T.Vector2(.52, .7), new T.Vector2(.62, .12));
    const gg = new T.LatheGeometry(pr, 40), pp = gg.attributes.position; for (let i = 0; i < pp.count; i++) if (pp.getY(i) < .2) pp.setY(i, .12 + .1 * Math.sin(Math.atan2(pp.getZ(i), pp.getX(i)) * 6)); gg.computeVertexNormals();
    const g = f.mobil(gg, null, -3.1, .3, -.6, (o, t) => { o.position.set(-3.1 + Math.sin(t * .4) * .45, .34 + Math.sin(t * 1.1) * .1, -.6 + Math.cos(t * .4) * .3); o.rotation.y = Math.sin(t * .4) * .4; }, fan);
    for (const s of [-.17, .17]) { const o = new T.Mesh(new T.SphereGeometry(.065, 14, 10).scale(1, 1.4, .6), new T.MeshBasicMaterial({ color: '#2a1018' })); o.position.set(s, 1.05, .47); g.add(o); }
    f.rot('lemn', 3.1, .08, 1.3, .9, .74, -.7); for (const x of [-.45, 2.25]) f.cutie('metal', .06, .74, 1, x, 0, -.7);
    for (let i = 0; i < 6; i++) f.plan('pagina', .42, .58, -.3 + (i % 5) * .56, .835 + i * .002, -.75 + (i % 2) * .32, -Math.PI / 2, 0, (i * 37 % 10 - 5) * .05);
    const lupa = f.mobil(new T.TorusGeometry(.42, .05, 14, 44), 'accent', 1, 1.5, -.35, (o, t) => { o.position.x = .95 + Math.sin(t * .55) * .85; o.rotation.set(-.55, Math.sin(t * .55) * .25, 0); });
    const man = new T.Mesh(new T.CylinderGeometry(.05, .06, .7, 14).translate(0, -.8, 0), f.m.inchis); man.rotation.z = -.7; lupa.add(man); lupa.add(new T.Mesh(new T.CircleGeometry(.4, 36), new T.MeshStandardMaterial({ color: '#cfe0ff', transparent: true, opacity: .2, roughness: .05, metalness: .3 })));
    for (let i = 0; i < 8; i++) { const c = i % 4, r = i / 4 | 0; f.plan('pagina', .5, .7, 3.1 + c * .62, 1.65 - r * .82, -3.05, 0, 0, (i * 13 % 7 - 3) * .02); if (i === 2 || i === 5) f.cutie('accent', .54, .05, .02, 3.1 + c * .62, 1.62 - r * .82, -3.02, 0, 0, .7); }
    scaun(f, .6, .5, Math.PI + .2); planta(f, 4.8, -.6, 1.2);
  },
  5(f) { // zidul celor 5.154 de autori și masa de semnat
    f.cutie('inchis', 7.4, 1.95, .08, -1.4, .2, -3); f.plan('autori', 7.2, 1.8, -1.4, 1.175, -2.94);
    f.rot('lemn', 2.5, .09, 1.05, 3.2, .74, -.6, -.2); f.in(3.2, 0, -.6, -.2, () => { for (const x of [-1.1, 1.1]) f.cutie('metal', .06, .74, .8, x, 0, 0); f.plan('pagina', .75, 1.02, 0, .845, .02, -Math.PI / 2, 0, .06); f.plan('pagina', .75, 1.02, -.75, .84, -.04, -Math.PI / 2, 0, -.1); });
    const pix = f.mobil(new T.CylinderGeometry(.035, .035, .8, 14).translate(0, .52, 0), 'accent', 3.2, .85, -.5, (o, t) => { const k = (t * .5) % 2; o.position.x = 3 + Math.min(k, 1) * .5; o.position.y = .86 + (k > 1 ? Math.sin((k - 1) * Math.PI) * .2 : Math.abs(Math.sin(k * 22)) * .02); o.rotation.set(.25, 0, -.45); });
    const v = new T.Mesh(new T.ConeGeometry(.035, .12, 14), f.m.metal); v.position.y = .06; v.rotation.x = Math.PI; pix.add(v);
    [[-3.9, .3], [-3, .9], [-1.6, .1], [-.5, .8], [.6, .2]].forEach(([x, z], i) => { f.cil(i === 3 ? 'accent' : 'corp', .17, .24, .8, x, 0, z); f.sfera(i === 3 ? 'accent' : 'corp', .17, x, 1.02, z); });
  },
  6(f) { // tramvaiul și macazul
    for (const s of [-.28, .28]) { f.cutie('metal', 11, .05, .05, 0, .02, .5 + s); f.pune(new T.BoxGeometry(6, .05, .05), 'metal', 2.6, .045, -.62 + s, 0, .37, 0); }
    for (let i = 0; i < 22; i++) f.cutie('lemn', .14, .03, .9, -5.2 + i * .5, 0, .5);
    const tr = new T.Group(); f.g.add(tr); const M = (g, m, x, y, z) => { const o = new T.Mesh(g, f.m[m]); o.position.set(x, y, z); o.castShadow = true; tr.add(o); };
    M(new T.RoundedBoxGeometry(2.7, .72, .95, 3, .12), 'accent', 0, .62, 0); M(new T.RoundedBoxGeometry(2.6, .62, .88, 3, .12), 'inchis', 0, 1.2, 0); M(new T.RoundedBoxGeometry(2.5, .12, .8, 3, .05), 'corp', 0, 1.54, 0);
    for (let i = 0; i < 5; i++) M(new T.BoxGeometry(.4, .4, .9), 'corp', -1 + i * .5, 1.18, .01); for (const x of [-.85, .85]) for (const z of [-.28, .28]) { const g = new T.CylinderGeometry(.17, .17, .07, 20); g.rotateX(Math.PI / 2); M(g, 'metal', x, .22, z); } M(new T.SphereGeometry(.08, 12, 10), 'corp', 1.36, .6, 0);
    f.anim.push(t => { const k = (t * .06) % 1, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; tr.position.set(-4 + e * 3.4 * (k < .92 ? 1 : 1), 0, .5); tr.position.x = -3.6 + Math.sin(t * .25) * .7; });
    f.cil('metal', .16, .2, .1, .7, 0, 1.45); f.mobil(new T.CylinderGeometry(.03, .03, .9).translate(0, .45, 0), 'accent', .7, .1, 1.45, (o, t) => { o.rotation.z = Math.sin(t * .5) > 0 ? .5 : -.5; });
    f.in(4.2, 0, .45, 0, () => { for (let i = 0; i < 3; i++) f.cil('corp', .42, .42, .26, 0, .1 + i * .32, 0); }); f.in(4.3, 0, -1.7, 0, () => { f.cil('lemn', .3, .34, .7, 0, 0, 0); f.rot('accent', .62, .12, .84, 0, .72, 0, .3); f.rot('corp', .56, .06, .78, 0, .84, 0, .3); });
    // pipa („Aceasta nu este o cercetare”)
    f.cutie('inchis', 1.9, 1.25, .08, -1.6, .75, -3); f.plan('camera', 1.7, 1.05, -1.6, 1.38, -2.94, 0, Math.PI, 0); f.pune(new T.CylinderGeometry(.17, .13, .42, 20), 'lemn', -2, 1.42, -2.85); f.pune(new T.TubeGeometry(new T.CatmullRomCurve3([V(0, -.15, 0), V(.3, -.14, 0), V(.62, .1, 0), V(.95, .16, 0)]), 20, .045, 8), 'lemn', -1.98, 1.4, -2.85);
  },
  7(f) { // masa rotundă cu șase locuri și șase dosare
    f.cil('lemn', 1.75, 1.7, .09, 0, .74, -.7, 0, 0, 0, 48); f.cil('metal', .16, .5, .74, 0, 0, -.7); f.cil('accent', .42, .42, .02, 0, .83, -.7, 0, 0, 0, 40);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .52; scaun(f, Math.sin(a) * 2.3, -.7 + Math.cos(a) * 1.9, a + Math.PI); f.in(Math.sin(a) * 1.18, .84, -.7 + Math.cos(a) * 1.18, a, () => { f.rot(i % 2 ? 'accent' : 'corp', .46, .035, .62, 0, 0, 0); f.plan('pagina', .4, .56, 0, .042, 0, -Math.PI / 2); }); }
    f.mobil(new T.TorusGeometry(1.1, .035, 10, 60), 'accent', 0, 2.05, -.7, (o, t) => { o.rotation.x = Math.PI / 2 + Math.sin(t * .4) * .05; });
    raft(f, -4.2, -2.8, 2, 4, sir(21)); f.cutie('corp', 2.3, 1.35, .06, 3.9, .65, -3); for (let i = 0; i < 6; i++) f.cutie(i % 2 ? 'accent' : 'lemn', .34, .34, .02, 3.15 + (i % 3) * .72, 1.42 - (i / 3 | 0) * .55, -2.95, 0, 0, (i - 2) * .04); planta(f, 4.9, -.3, 1.3); planta(f, -4.9, -.2, 1.2);
  },
  8(f) { // observatorul: telescop, seră, treptele spre mai departe
    f.in(-2.8, 0, .1, .4, () => { for (let i = 0; i < 3; i++) { const a = i * 2.09; f.pune(new T.CylinderGeometry(.03, .035, 1.35, 10), 'metal', Math.sin(a) * .32, .62, Math.cos(a) * .32, -Math.cos(a) * .5, 0, Math.sin(a) * .5); } });
    const tel = f.mobil(new T.CylinderGeometry(.21, .15, 1.6, 28), 'corp', -2.8, 1.45, .1, (o, t) => { o.rotation.set(0, Math.sin(t * .25) * .5 + .3, -1.05); o.rotation.order = 'YXZ'; }); const inel = new T.Mesh(new T.CylinderGeometry(.24, .24, .16, 28), f.m.accent); inel.position.y = .74; tel.add(inel); const oc = new T.Mesh(new T.CylinderGeometry(.07, .09, .35, 16), f.m.inchis); oc.position.y = -.95; tel.add(oc);
    for (let i = 0; i < 6; i++) { f.cutie('corp', 1.1, .09, .42, 3.9, .28 * i + .2, .9 - i * .42); } f.cutie('metal', .06, 2, .06, 3.3, 0, -1.2);
    [[-4.7, -1.9, 1.9], [-3.8, -2.4, 1.5], [.1, -2.2, 1.9], [1, -2.5, 1.4], [1.8, -1.9, 1.7], [-.8, -2.4, 1.3], [4.9, 1.6, 1.1]].forEach(a => planta(f, ...a)); f.rot('lemn', 3.6, .3, .9, .5, 0, -2.2);
    const orb = new T.Group(); orb.position.set(.6, 1.5, -.6); f.g.add(orb); orb.add(new T.Mesh(new T.IcosahedronGeometry(.26, 2), f.m.accent)); [.55, .78, 1.02].forEach((r, i) => { const o = new T.Mesh(new T.TorusGeometry(r, .009, 6, 70), f.m.metal); o.rotation.x = Math.PI / 2 - .3 + i * .22; orb.add(o); const b = new T.Mesh(new T.SphereGeometry(.055, 12, 10), f.m.corp); o.add(b); f.anim.push(t => { const a = t * (.7 - i * .17) + i; b.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); }); });
  },
  A(f) { // cele 90 de sertare
    f.cutie('lemn', 6.6, 2.05, .5, 0, .05, -2.35); for (let c = 0; c < 15; c++) for (let r = 0; r < 6; r++) { const s = (c * 7 + r * 5) % 11 === 0; f.cutie(s ? 'accent' : 'corp', .39, .29, s ? .3 : .06, -3.05 + c * .436, .12 + r * .33, s ? -1.98 : -2.08); f.cutie('metal', .12, .03, .04, -3.05 + c * .436, .25 + r * .33, s ? -1.82 : -2.03); }
    f.rot('lemn', 2, .08, .8, -.8, .74, .2); for (const x of [-1.7, .1]) f.cutie('metal', .05, .74, .6, x, 0, .2); f.cutie('accent', .36, .26, .4, -1.2, .82, .2); f.plan('pagina', .3, .42, -.3, .83, .25, -Math.PI / 2, 0, .3); planta(f, 3.1, .3, 1.2);
  },
  B(f) { const r = sir(33); raft(f, -2.3, -2.3, 2.1, 4, r); raft(f, 0, -2.3, 2.1, 4, r); raft(f, 2.3, -2.3, 2.1, 4, r); f.rot('accent', .95, .42, .9, .9, 0, .1, -.4, .14); f.rot('accent', .95, .8, .22, 1.06, .2, -.3, -.4, .1); f.cil('metal', .02, .02, 1.6, 2.2, 0, 0); f.cil('corp', .14, .3, .3, 2.2, 1.55, 0); },
  C(f) { const r = sir(71); raft(f, -1.8, -2.3, 3, 4, r); raft(f, 1.8, -2.3, 3, 4, r); for (const s of [-.22, .22]) f.pune(new T.BoxGeometry(.05, 2.3, .06), 'metal', .4 + s, 1.08, -1.75, -.22); for (let i = 0; i < 6; i++) f.cutie('metal', .44, .03, .08, .4, .25 + i * .34, -1.62 - i * .072); for (let i = 0; i < 5; i++) f.rot(['corp', 'accent', 'lemn', 'corp', 'inchis'][i], .6 - i * .04, .11, .44, -2.2, i * .115, .3, i * .2); },
  D(f) { for (let i = 0; i < 6; i++) { const x = -2.6 + (i % 3) * 1.9, y = i > 2 ? 1.15 : .15; f.cutie('inchis', 1.5, .8, .5, x, y, -2.2); f.mobil(new T.BoxGeometry(1.42, .72, .05).translate(.71, 0, 0), i === 4 ? 'accent' : 'corp', x - .71, y + .4, -1.92, (o, t) => { o.rotation.y = i === 4 ? -1.1 - Math.sin(t * .6) * .35 : 0; }); f.sfera('accent', .22, x, y + .36, -2.02); } f.pune(new T.TorusGeometry(.16, .045, 10, 26), 'metal', 2.9, 1.5, 0); f.cutie('metal', .06, .75, .05, 2.9, .62, 0); f.cutie('metal', .2, .06, .05, 3, .72, 0); f.cil('lemn', .25, .3, .55, 2.9, 0, 0); },
  E(f) { for (const s of [-1, 1]) { f.cutie('inchis', 2.3, 1.7, .08, s * 2.1, .35, -2.2, 0, -s * .3); for (let i = 0; i < 6; i++) f.pune(new T.BoxGeometry(.5, .16, .05), i % 2 ? 'corp' : 'accent', s * (1.75 + (i % 2) * .7), .72 + i * .2, -2.05 + (i % 2) * .16, 0, -s * .3); } for (let i = 0; i < 6; i++) { const y = .72 + i * .2; f.pune(new T.TubeGeometry(new T.CatmullRomCurve3([V(-1.5, y, -2), V(-.5, y + .15, -1.3), V(.5, .72 + ((i * 2 + 1) % 6) * .2, -1.3), V(1.5, .72 + ((i * 2 + 1) % 6) * .2, -2)]), 30, .012, 6), 'accent'); } },
  F(f) { const r = sir(9); for (let i = 0; i < 26; i++) { const s = .36 + r() * .18, c = i % 9, k = i / 9 | 0; f.rot(['corp', 'accent', 'inchis', 'corp', 'lemn'][r() * 5 | 0], s, s, s, -3 + c * .74 + k * .2, k * .5, -1.9 + r() * .3, r() * .6, .06); } f.rot('lemn', 1.8, .08, .8, .6, .74, .3); for (const x of [-.2, 1.4]) f.cutie('metal', .05, .74, .6, x, 0, .3); f.rot('accent', .7, .16, .95, .6, .82, .3, .3); },
  G(f) { for (let i = 0; i < 3; i++) { f.cutie('inchis', .8, 2, .8, -2.8 + i * .9, .05, -2); for (let k = 0; k < 9; k++) f.cutie(k % 3 ? 'metal' : 'accent', .62, .05, .02, -2.8 + i * .9, .25 + k * .2, -1.59); } f.rot('lemn', 2, .08, 1, 1.7, .74, -.6); for (const x of [.8, 2.6]) f.cutie('metal', .05, .74, .8, x, 0, -.6); /* macheta clădirii */ for (let i = 0; i < 9; i++) { f.cutie('corp', .5, .015, .34, 1.4, .84 + i * .12, -.6); f.cutie(i === 4 ? 'accent' : 'inchis', .42, .1, .28, 1.4, .855 + i * .12, -.6); } for (let i = 0; i < 7; i++) f.cutie('corp', .32, .07, .26, 2.05, .83 + i * .085, -.65); },
};

/* ---------- scena ---------- */
class Scena {
  constructor(cv, etaje, o) {
    this.cv = cv; this.o = o; this.redus = o.redus; this.mic = o.mic;
    texturi();
    const r = this.r = new T.WebGLRenderer({ canvas: cv, antialias: this.mic, powerPreference: 'high-performance' });
    r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12; r.shadowMap.enabled = !this.mic; r.shadowMap.type = T.PCFSoftShadowMap;
    this.pr = Math.min(devicePixelRatio || 1, this.mic ? 1.6 : 1.75);
    const s = this.s = new T.Scene(); s.background = new T.Color('#080620'); s.fog = new T.Fog('#0b0828', 62, 190);
    const pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; s.environmentIntensity = .09;
    this.cam = new T.PerspectiveCamera(28, 1, .1, 400);
    this.et = {}; this.lista = [];
    etaje.forEach((e, i) => { const tu = i < 9, k = tu ? i : i - 9, c = tu ? TURN : ANEXA; const f = new Etaj(e, k, c, BAZA + k * c.H + PLACA); f.tu = tu; this.et[e.n] = f; this.lista.push(f); s.add(f.g); });
    this.imprejurimi();
    this.lp = [0, 1].map(() => { const l = new T.PointLight('#fff', 0, 14, 1.6); s.add(l); return l; });
    this.sp = new T.SpotLight('#fff', 0, 16, 1.05, .8, 1.3); this.sp.castShadow = !this.mic; this.sp.shadow.mapSize.set(1024, 1024); this.sp.shadow.bias = -.0015; this.sp.shadow.normalBias = .04; this.sp.shadow.radius = 5; s.add(this.sp, this.sp.target);
    this.poz = V(0, 14, 70); this.tin = V(0, 12, 0); this.fov = 28; this.gPoz = this.poz.clone(); this.gTin = this.tin.clone(); this.gFov = 28;
    this.px = this.py = 0; this.sx = this.sy = 0; this.mod = 'acasa'; this.activ = null; this.t0 = performance.now(); this.nev = true; this.viu = true;
    if (!this.mic) {
      const rt = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 });
      this.comp = new T.EffectComposer(r, rt); this.comp.addPass(new T.RenderPass(s, this.cam)); this.bloom = new T.UnrealBloomPass(new T.Vector2(4, 4), .34, .55, .82); this.comp.addPass(this.bloom); this.comp.addPass(new T.OutputPass());
    }
    this.marime(); addEventListener('resize', () => this.marime());
    if (o.cursor) {
      const rc = new T.Raycaster(), p = new T.Vector2(); this.vol = this.lista.map(f => f.vol);
      const cauta = ev => { p.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2); rc.setFromCamera(p, this.cam); const h = rc.intersectObjects(this.vol.filter(v => innerWidth >= 900 || !this.corp || (v.userData.etaj.tu === (this.corp === 'turn'))))[0]; return h ? h.object.userData.etaj : null; };
      addEventListener('pointermove', ev => { this.px = ev.clientX / innerWidth - .5; this.py = ev.clientY / innerHeight - .5; if (this.mod === 'citire' || ev.pointerType === 'touch' || this.trag) return; if (ev.target !== cv) { this.peste(null); return; } this.peste(cauta(ev)); }, { passive: true });
      let j = null, deg = new Map(), dist = 0; const orb = () => this.mod === 'plan' && !this.zbor && this.orb;
      cv.addEventListener('pointerdown', ev => { j = [ev.clientX, ev.clientY]; if (!orb()) return; deg.set(ev.pointerId, [ev.clientX, ev.clientY]); cv.setPointerCapture(ev.pointerId); dist = 0; });
      cv.addEventListener('pointermove', ev => { const o = orb(), v = deg.get(ev.pointerId); if (!o || !v) return; const dx = ev.clientX - v[0], dy = ev.clientY - v[1]; deg.set(ev.pointerId, [ev.clientX, ev.clientY]);
        if (deg.size === 2) { const [a, b] = [...deg.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (dist) this.apropie(dist / q); dist = q; j = null; return; }
        if (j && Math.hypot(ev.clientX - j[0], ev.clientY - j[1]) > 6) { if (!this.trag) { this.trag = true; this.peste(null); cv.style.cursor = 'grabbing'; } } if (this.trag) this.roteste(-dx * .0062, dy * .0045); });
      const gata = ev => { deg.delete(ev.pointerId); dist = 0; if (this.trag) { cv.style.cursor = ''; setTimeout(() => this.trag = false, 0); } };
      cv.addEventListener('pointerup', ev => { gata(ev); if (!j || Math.hypot(ev.clientX - j[0], ev.clientY - j[1]) > 8) return; const f = cauta(ev); if (this.mod !== 'citire') this.o.alege(f ? f.n : null); }); cv.addEventListener('pointercancel', gata);
      cv.addEventListener('wheel', ev => { if (!orb()) return; ev.preventDefault(); if (ev.ctrlKey || Math.abs(ev.deltaY) >= Math.abs(ev.deltaX)) this.apropie(Math.exp(Math.max(-60, Math.min(60, ev.deltaY)) * (ev.ctrlKey ? .012 : .0028))); else this.roteste(ev.deltaX * .003, 0); }, { passive: false });
      cv.addEventListener('dblclick', () => orb() && this.vedere());
    }
    this.lumini(); this.acasa(true);
    if (!this.redus) this.intrare();
    const bucla = () => { requestAnimationFrame(bucla); this.pas(); }; requestAnimationFrame(bucla);
  }
  imprejurimi() {
    const s = this.s, r = sir(17), hT = BAZA + 9 * TURN.H, hA = BAZA + 7 * ANEXA.H;
    this.emis = new T.HemisphereLight('#8a83f0', '#2a2258', .28); s.add(this.emis); const luna = new T.DirectionalLight('#8f8cff', .3); luna.position.set(-30, 40, 35); s.add(luna);
    const mb = new T.MeshStandardMaterial({ color: '#231c46', roughness: .5, metalness: .5 }), mv = new T.MeshBasicMaterial({ color: '#7d6bff' });
    const cut = (m, w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y + h / 2, z); s.add(o); (this.ext ||= []).push([o, x < 7.5]); return o; };
    for (const [c, h] of [[TURN, hT], [ANEXA, hA]]) { cut(mb, c.W + 1.4, BAZA - .1, c.D + 1.4, c.x, 0, c.z); for (let i = 0; i < 4; i++) cut(mb, 4 + i * .3, (4 - i) * .3, .5, c.x, 0, c.z + c.D / 2 + .9 + i * .5); cut(mb, c.W + .7, .3, c.D + .7, c.x, h, c.z); cut(mv, c.W + .74, .05, .05, c.x, h + .27, c.z + c.D / 2 + .36); cut(mv, .05, .05, c.D + .7, c.x - c.W / 2 - .36, h + .27, c.z); }
    // acoperișuri: antenă, seră de lumină
    cut(mb, 3.4, 1, 2.6, -2.4, hT + .3, -.6); const an = new T.Mesh(new T.CylinderGeometry(.04, .09, 5, 8), mb); an.position.set(2.8, hT + 2.8, -.8); s.add(an); this.far = new T.Mesh(new T.SphereGeometry(.13, 14, 10), new T.MeshBasicMaterial({ color: '#ff6a5c' })); this.far.position.set(2.8, hT + 5.4, -.8); s.add(this.far);
    // podul de sticlă dintre turn și anexă
    const yp = BAZA + 4 * TURN.H + PLACA, x0 = TURN.W / 2 + .2, x1 = ANEXA.x - ANEXA.W / 2 - .2, lp = x1 - x0; cut(mb, lp, .16, 1.7, (x0 + x1) / 2, yp - .16, -1.8); cut(mb, lp, .1, 1.7, (x0 + x1) / 2, yp + 2, -1.8); cut(mv, lp, .04, .04, (x0 + x1) / 2, yp, -.94);
    const st = cut(new T.MeshStandardMaterial({ color: '#8fa0ff', transparent: true, opacity: .14, roughness: .1, metalness: .4, depthWrite: false }), lp, 2, 1.6, (x0 + x1) / 2, yp, -1.8); st.renderOrder = 2;
    // solul: oglindă estompată pe desktop, suprafață simplă pe telefon
    const sol = new T.Mesh(new T.CircleGeometry(210, 64), new T.MeshStandardMaterial({ color: '#0f0b30', roughness: .55, metalness: .4 })); sol.rotation.x = -Math.PI / 2; sol.position.y = -.02; s.add(sol);
    if (!this.mic) {
      const o = new T.Reflector(new T.PlaneGeometry(120, 90), { textureWidth: 768, textureHeight: 768, clipBias: .002, multisample: 0, shader: { name: 'Sol', uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } }, vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vP; void main(){ vUv = textureMatrix * vec4(position,1.); vP = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D tDiffuse; varying vec4 vUv; varying vec3 vP; void main(){ vec2 u = vUv.xy/vUv.w; vec3 c = vec3(0.); float k = .0022 + .0045*smoothstep(0.,26.,vP.z); for(int i=-3;i<=3;i++) for(int j=-1;j<=1;j++) c += texture2D(tDiffuse, u + vec2(float(j)*k, float(i)*k*1.5)).rgb; c /= 21.; float f = smoothstep(44.,6.,length(vP.xz*vec2(.8,1.)-vec2(5.,2.))); gl_FragColor = vec4(c*1.0, f*.42); }' } });
      o.material.transparent = true; o.material.depthWrite = false; o.rotation.x = -Math.PI / 2; o.position.set(5, 0, 6); s.add(o); this.refl = o;
    }
    this.pata = new T.Mesh(new T.PlaneGeometry(46, 34), new T.MeshBasicMaterial({ map: tx.halou, color: '#4338b8', transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending })); this.pata.rotation.x = -Math.PI / 2; this.pata.position.set(4, .03, 7); s.add(this.pata);
    const cer = new T.Mesh(new T.SphereGeometry(195, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 p; void main(){ float h = clamp(p.y*1.7+.06,0.,1.); vec3 c = mix(vec3(.052,.036,.17), vec3(.006,.005,.026), pow(h,.55)); gl_FragColor = vec4(c,1.); }' })); s.add(cer);
    const n = this.mic ? 70 : 150, og = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), new T.MeshStandardMaterial({ color: '#141033', roughness: .9, emissive: '#fff', emissiveMap: tx.oras, emissiveIntensity: .5 }), n), M = new T.Matrix4(), q = new T.Quaternion();
    for (let i = 0; i < n; i++) { const a = -Math.PI * (.04 + r() * .92), d = 62 + r() * 80; M.compose(V(Math.cos(a) * d * 1.3, 0, Math.sin(a) * d - 5), q, V(5 + r() * 8, 4 + r() * r() * 34, 5 + r() * 7)); og.setMatrixAt(i, M); } s.add(og); this.oras = og;
    // doar pentru harta 3D: oraș de jur împrejur, mai departe, și o platformă rotundă cu gradații
    const hs = this.harta = new T.Group(), n2 = this.mic ? 90 : 170, o2 = new T.InstancedMesh(og.geometry, og.material, n2); for (let i = 0; i < n2; i++) { const a = r() * 6.283, d = 112 + r() * 52; M.compose(V(6 + Math.cos(a) * d, 0, Math.sin(a) * d), q, V(6 + r() * 9, 5 + r() * r() * 36, 6 + r() * 8)); o2.setMatrixAt(i, M); } hs.add(o2);
    const vm = new T.MeshBasicMaterial({ color: '#25c984', fog: false }), vs = new T.MeshBasicMaterial({ color: '#0f6b4b', fog: false }); for (const [R, g, m] of [[20.5, .07, vm], [19.4, .03, vs], [13, .025, vs], [6.5, .025, vs]]) { const o = new T.Mesh(new T.TorusGeometry(R, g, 6, 120), m); o.rotation.x = Math.PI / 2; o.position.set(6.2, .06, 0); hs.add(o); }
    const gr = []; for (let i = 0; i < 72; i++) { const l = i % 6 ? .5 : 1.2, g = new T.BoxGeometry(l, .04, .06); g.translate(20.3 - l / 2, 0, 0); g.rotateY(i / 72 * Math.PI * 2); gr.push(g); } const ti = new T.Mesh(T.mergeGeometries(gr), vm); ti.position.set(6.2, .06, 0); hs.add(ti); hs.visible = false; s.add(hs);
    const np = this.mic ? 140 : 420, pa = new Float32Array(np * 3); for (let i = 0; i < np; i++) { pa[i * 3] = (r() - .4) * 60; pa[i * 3 + 1] = r() * 34; pa[i * 3 + 2] = -14 + r() * 44; } const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pa, 3)); this.praf = new T.Points(pg, new T.PointsMaterial({ size: .11, map: tx.halou, color: '#c9bfff', transparent: true, opacity: .5, depthWrite: false, blending: T.AdditiveBlending })); s.add(this.praf);
    const ns = 700, sa = new Float32Array(ns * 3); for (let i = 0; i < ns; i++) { const a = r() * 6.28, h = .08 + r() * .9; sa.set([Math.cos(a) * 185 * Math.sqrt(1 - h * h), h * 185, Math.sin(a) * 185 * Math.sqrt(1 - h * h)], i * 3); } const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(sa, 3)); s.add(new T.Points(sg, new T.PointsMaterial({ size: 1.1, sizeAttenuation: false, color: '#b9b4ff', transparent: true, opacity: .5, fog: false })));
  }
  marime() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); if (this.comp) { this.comp.setPixelRatio(this.pr); this.comp.setSize(w, h); } this.cam.aspect = w / h; this.reaseaza && this.reaseaza(true); this.nev = true; }
  /* unghiul din care se vede toată clădirea; pe ecrane înguste, câte un corp pe rând */
  iesePlan() { this.oras.visible = true; this.harta.visible = false; this.gox = this.goy = 0; this.zbor = null; this.orb = null; }
  acasa(brusc) {
    this.iesePlan();
    this.mod = 'acasa'; this.activ = null; this.reaseaza = this.acasa; this.arataCorp(innerWidth < 900 && this.corp ? this.corp === 'turn' : null);
    const a = innerWidth / innerHeight, ing = innerWidth < 900, lat = innerWidth;
    if (ing) {
      const tu = this.corp !== 'anexa', c = tu ? TURN : ANEXA, H = (tu ? 9 * TURN.H : 7 * ANEXA.H) + BAZA; const sus = .36, nev = Math.max(H / (1 - sus - .11), (c.W * 2.08) / a), d = nev / 2 / Math.tan(14 * Math.PI / 180);
      const jos = nev * .1; this.gTin.set(c.x - c.W * .47 * Math.min(1, a / .5), nev / 2 - jos, c.z); this.gPoz.set(this.gTin.x - d * .12, this.gTin.y + d * .05, c.z + d + 2);
    } else {
      const nev = Math.max(31.5, 58 / a), d = nev / 2 / Math.tan(14 * Math.PI / 180), dep = lat > 1500 ? 7.4 : lat > 1380 ? 8.6 : lat > 1239 ? 8.4 : 9;
      this.gTin.set(8 - dep * Math.min(1.25, a / 1.6), nev * .455, 0); this.gPoz.set(this.gTin.x - d * .2, this.gTin.y + d * .045, d);
    }
    this.gFov = 28; this.pornire(brusc);
  }
  /* planul de evacuare: aceeași clădire, cu loc pentru lista de situații; pe telefon clădirea urcă în jumătatea de sus */
  plan(brusc) {
    const alta = this.mod !== 'plan'; this.mod = 'plan'; this.activ = null; this.zbor = null; this.reaseaza = this.plan; this.arataCorp(null); this.oras.visible = false; this.harta.visible = true;
    const a = innerWidth / innerHeight, ing = innerWidth < 900, k = Math.tan((ing ? 22 : 14) * Math.PI / 180); this.gFov = ing ? 44 : 28; this.d0 = (ing ? Math.max(76, 32 / a) : Math.max(35, 60 / a)) / 2 / k;
    this.gox = ing ? 0 : Math.min(190, innerWidth * .125); this.goy = ing ? -innerHeight * .245 : 0;
    if (alta || !this.orb) { this.orb = { th: -1.15, ph: .32, z: 1.12, gth: -.24, gph: .13, gz: 1, f: null }; if (brusc || this.redus) Object.assign(this.orb, { th: -.24, ph: .13, z: 1 }); }
    this.orbita(); this.pornire(brusc);
  }
  roteste(a, b) { const o = this.orb; if (!o) return; o.gth += a; o.gph = Math.max(.03, Math.min(1.15, o.gph + b)); this.nev = true; }
  apropie(k) { const o = this.orb; if (!o) return; o.gz = Math.max(.3, Math.min(1.3, o.gz * k)); this.nev = true; }
  vedere() { const o = this.orb; o.gth = Math.round((o.gth + .24) / 6.2832) * 6.2832 - .24; o.gph = .13; o.gz = 1; this.nev = true; }
  orbita() { const o = this.orb, c = this._c ||= V(), q = Math.max(0, Math.min(1, (1 - o.z) / .5)); c.set(6.2, 13.4, -.8); if (o.f) { const f = o.f; (this._d ||= V()).set(f.cfg.x, f.y0 + 1.2, f.cfg.z); c.lerp(this._d, q); } const D = this.d0 * o.z; this.gTin.copy(c); this.gPoz.set(c.x + Math.sin(o.th) * Math.cos(o.ph) * D, Math.max(.8, c.y + Math.sin(o.ph) * D), c.z + Math.cos(o.th) * Math.cos(o.ph) * D); }
  /* „Parcurgeți traseul”: camera zboară de-a lungul liniei verzi și intră pe etaj */
  parcurge(cb) { if (!this.tras || this.redus) return cb(); const u = this.tras.u; u.t = 1; this.zbor = { t: 0, d: Math.min(4.2, 1.6 + u.c.getLength() * .07), c: u.c, A: this.poz.clone(), B: this.tin.clone(), cb }; this.gox = this.goy = 0; this.tr = null; }
  /* traseul verde: de la intrare (sau de la etajul curent) până la etajul potrivit situației */
  traseu(de, la) {
    this.curata(); const B = this.et[la], A = de && this.et[de]; if (!B) return;
    const lat = f => f.tu ? TURN.W / 2 + .95 : ANEXA.x - ANEXA.W / 2 - .95, fata = f => f.cfg.z + f.cfg.D / 2 + .75, yb = B.y0 + 1.1, P = [];
    if (A) { P.push(V(A.cfg.x, A.y0 + 1.1, fata(A)), V(lat(A), A.y0 + 1.1, fata(A))); } else P.push(V(0, .45, 6.2), V(lat(B), .45, B.tu ? 6.2 : fata(B)));
    if (A && A.tu !== B.tu) { const yp = BAZA + 4 * TURN.H + PLACA + .9; P.push(V(lat(A), yp, fata(A)), V(lat(B), yp, fata(B))); }
    P.push(V(lat(B), yb, fata(B))); const cap = V(B.cfg.x + (B.tu ? 1.4 : -1.2), yb, fata(B)); P.push(cap);
    const Q = P.filter((p, i) => !i || p.distanceTo(P[i - 1]) > .05), c = new T.CurvePath(); let u = Q[0];
    for (let i = 1; i < Q.length; i++) { if (i === Q.length - 1) { c.add(new T.LineCurve3(u, Q[i])); break; } const R = Math.min(.8, u.distanceTo(Q[i]) / 2, Q[i].distanceTo(Q[i + 1]) / 2), a = Q[i].clone().add(u.clone().sub(Q[i]).setLength(R)), b = Q[i].clone().add(Q[i + 1].clone().sub(Q[i]).setLength(R)); c.add(new T.LineCurve3(u, a)); c.add(new T.QuadraticBezierCurve3(a, Q[i], b)); u = b; }
    const L = c.getLength(), n = Math.ceil(L * 5), g = new T.TubeGeometry(c, n, .17, 8, false), tx2 = tx.dungi.clone(); tx2.needsUpdate = true; tx2.repeat.set(L / 1.5, 1);
    const m = new T.MeshBasicMaterial({ color: new T.Color('#2ce08f').multiplyScalar(1.25), map: tx2, fog: false }), G = this.tras = new T.Group(); G.add(new T.Mesh(g, m)); const xr = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#2ce08f', transparent: true, opacity: .22, depthTest: false, depthWrite: false, fog: false })); xr.renderOrder = 5; G.add(xr);
    const vf = new T.Mesh(new T.ConeGeometry(.52, 1.1, 20), new T.MeshBasicMaterial({ color: new T.Color('#2ce08f').multiplyScalar(1.25) })); vf.position.copy(cap); vf.rotation.z = B.tu ? Math.PI / 2 : -Math.PI / 2; G.add(vf);
    const aici = new T.Mesh(new T.SphereGeometry(.42, 20, 14), new T.MeshBasicMaterial({ color: new T.Color('#ff8a3c').multiplyScalar(1.3) })); aici.position.copy(Q[0]); G.add(aici);
    G.u = { c, g, tx2, vf, tot: g.index.count, t: this.redus ? 1 : 0, d: Math.min(2.2, .7 + L * .035) }; this.s.add(G); this.nev = true;
  }
  curata() { if (!this.tras) return; this.s.remove(this.tras); this.tras.traverse(o => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); this.tras.u.tx2.dispose(); this.tras = null; this.nev = true; }
  arataCorp(tu) { for (const f of this.lista) f.g.visible = tu === null || f.tu === tu; for (const [o, t] of this.ext) o.visible = tu === null || t === tu; }
  etaj(n, brusc) {
    const f = this.et[n]; if (!f) return; this.iesePlan(); this.arataCorp(innerWidth < 900 ? f.tu : null); const schimb = this.mod === 'citire'; this.mod = 'etaj'; this.activ = f; this.reaseaza = b => this.etaj(n, b);
    const c = f.cfg, y = f.y0 + f.h / 2, a = innerWidth / innerHeight, ing = innerWidth < 900;
    if (ing) { const w = c.W * 1.12, d = w / a / 2 / Math.tan(14 * Math.PI / 180); const vh = 2 * d * Math.tan(14 * Math.PI / 180); this.gTin.set(c.x, y - vh * .22, c.z); this.gPoz.set(c.x - d * .1, y + d * .06 - vh * .1, c.z + d); }
    else { const d = Math.max(30, 52 / a); this.gTin.set(c.x + (f.tu ? 4.6 : 5.2) * Math.min(1.1, a / 1.7), y - .1, c.z); this.gPoz.set(this.gTin.x - 7.5, y + 2.6, c.z + d); }
    this.gFov = 28; this.pornire(brusc, schimb);
  }
  /* camera din interiorul etajului: t (0–1) urmează lectura, de la stânga la dreapta */
  citeste(n, t, brusc) {
    if (this.mod !== 'citire') this.iesePlan();
    const f = this.et[n]; if (!f) return; const alt = this.activ !== f || this.mod !== 'citire'; this.mod = 'citire'; this.activ = f; this.reaseaza = b => this.citeste(n, this.tc, b); this.tc = t;
    this.arataCorp(innerWidth < 900 ? f.tu : null); const c = f.cfg, a = innerWidth / innerHeight, u = t * 2 - 1, am = c.W * (a < 1 ? .33 : .2);
    this.gPoz.set(c.x + u * am * 1.1 - Math.sin(u * 1.5) * .8, f.y0 + 1.42 - Math.abs(u) * .1, c.z + c.D / 2 + (a < 1 ? 1.5 : 1.55) - Math.cos(u * 3) * .4); this.gTin.set(c.x + u * am * 1.35 , f.y0 + (a < 1 ? .95 : 1.0), c.z - c.D * .3); this.gFov = a < 1 ? 56 : 48;
    if (alt || brusc) this.pornire(brusc, alt); else this.nev = true;
  }
  /* trecere cinematică: între etaje, camera iese, urcă pe fațadă și intră din nou */
  pornire(brusc, arc) {
    this.nev = true; if (brusc || this.redus) { this.poz.copy(this.gPoz); this.tin.copy(this.gTin); this.fov = this.gFov; this.tr = null; return; }
    const d = this.poz.distanceTo(this.gPoz), A = this.poz.clone(), dv = Math.abs(A.y - this.gPoz.y);
    if (arc !== undefined && this.mod === 'citire' && d > 1) { const iese = Math.max(A.z, this.gPoz.z) + Math.min(9, 2 + dv * .4); this.tr = { t: 0, d: Math.min(1.9, 1 + dv * .06), c: dv > 2 && A.z < 12 ? new T.CatmullRomCurve3([A, V(A.x, A.y + (this.gPoz.y - A.y) * .12, iese), V(this.gPoz.x, this.gPoz.y - (this.gPoz.y - A.y) * .12, iese), this.gPoz.clone()]) : null, A, B: this.tin.clone(), f: this.fov }; }
    else this.tr = { t: 0, d: this.primul ? 3.4 : 1.35, A, B: this.tin.clone(), f: this.fov };
  }
  intrare() { this.primul = true; this.poz.set(-34, 5, 74); this.tin.set(2, 15, 0); this.lista.forEach(f => { f.nivel = 0; f.val = performance.now() + 500 + (f.tu ? f.i * 170 : 900 + f.i * 130); }); this.pornire(false); this.primul = false; }
  peste(f) { if (this.sub === f) return; this.sub = f; this.cv.style.cursor = f ? 'pointer' : ''; this.o.peste && this.o.peste(f ? f.n : null); this.lumini(); }
  marcheaza(m) { this.semn = m; this.lumini(); }
  citite(c) { this.cit = c; this.lumini(); }
  lumini() { for (const f of this.lista) { let L = .2 + ((this.cit && this.cit[f.n]) || 0) * .3; if (this.semn) L = this.semn[f.n] ? .35 + .65 * this.semn[f.n] : this.mod === 'plan' ? .2 : .05; if (f === this.sub) L = Math.max(L, .78); if (this.activ) L = f === this.activ ? 1 : Math.min(L, .1); f.tinta = L; } this.nev = true; }
  pas() {
    const acum = performance.now(); if (this.ult && acum - this.ult < (this.lent ? 48 : 14)) return; const real = Math.min(.3, (acum - (this.ult || acum)) / 1000), dt = Math.min(.05, real); this.ult = acum;
    if (!this.viu || document.hidden) return; let misc = this.nev;
    if (this.activ !== this._ua) { this._ua = this.activ; this.lumini(); }
    const O = this.mod === 'plan' && this.orb;
    if (O && !this.zbor) { const k = 1 - Math.exp(-dt * 7), e = Math.abs(O.gth - O.th) + Math.abs(O.gph - O.ph) + Math.abs(O.gz - O.z); if (e > .0004) { const kk = this.redus ? 1 : k; O.th += (O.gth - O.th) * kk; O.ph += (O.gph - O.ph) * kk; O.z += (O.gz - O.z) * kk; misc = true; } this.orbita(); }
    for (const [v, g] of [['ox', 'gox'], ['oy', 'goy']]) { const q = (this[g] || 0) - (this[v] || 0); if (Math.abs(q) > .4) { this[v] = (this[v] || 0) + q * (this.redus ? 1 : 1 - Math.exp(-real * 5)); this._of = true; misc = true; } }
    if (this.zbor) { const z = this.zbor; z.t = Math.min(1, z.t + real / z.d); const e = z.t < .5 ? 2 * z.t * z.t : 1 - Math.pow(-2 * z.t + 2, 2) / 2, P = z.c.getPointAt(e), L = z.c.getPointAt(Math.min(1, e + .05)), a = Math.min(1, z.t * 3.2), m = a * a * (3 - 2 * a), dep = 13 - 9.5 * e; P.x -= 1.2; P.y += 1.7; P.z += dep; this.poz.lerpVectors(z.A, P, m); this.tin.lerpVectors(z.B, L, m); misc = true; if (z.t >= 1) { this.zbor = null; z.cb(); } }
    else if (this.tr) { const q = this.tr; q.t += real / q.d; const k = Math.min(1, q.t), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; if (q.c) { q.c.points[3].copy(this.gPoz); q.c.getPoint(e, this.poz); } else this.poz.lerpVectors(q.A, this.gPoz, e); this.tin.lerpVectors(q.B, this.gTin, e); this.fov = q.f + (this.gFov - q.f) * e; if (k >= 1) this.tr = null; misc = true; }
    else if (O) { this.poz.copy(this.gPoz); this.tin.copy(this.gTin); }
    else { const k = 1 - Math.exp(-dt * 5); const d = this.poz.distanceTo(this.gPoz) + this.tin.distanceTo(this.gTin); if (d > .002) { this.poz.lerp(this.gPoz, k); this.tin.lerp(this.gTin, k); misc = true; } }
    if (!this.redus) { this.sx += (this.px - this.sx) * .05; this.sy += (this.py - this.sy) * .05; }
    for (const f of this.lista) {
      const ascuns = f.val && acum < f.val, L = ascuns ? 0 : f.tinta; if (!ascuns && f.val) { f.nivel = .95; f.val = 0; }
      if (Math.abs(L - f.nivel) > .003) { f.nivel += (L - f.nivel) * (1 - Math.exp(-dt * (L > f.nivel ? 6 : 2.6))); misc = true; } if (f._L !== f.nivel) { f.lumina(f.nivel); f._L = f.nivel; }
      // clădirea se deschide în dreptul etajului ales
      let dy = 0; if (this.mod === 'etaj' && this.activ && f.tu === this.activ.tu) dy = f.i > this.activ.i ? .75 : 0; if (Math.abs(dy - f.dy) > .002) { f.dy += (dy - f.dy) * (1 - Math.exp(-dt * 5)); misc = true; } f.g.position.y = f.y0 + f.dy;
      const st = f === this.activ && this.mod === 'citire' ? 0 : .13; f.sticla.material.opacity += (st - f.sticla.material.opacity) * .12; f.sticla.visible = f.sticla.material.opacity > .01; f.montanti.visible = !(f === this.activ && this.mod === 'citire');
    }
    const a = this.activ; if (a) { const L = a.nivel, p = a.g.position, w = a.w; this.lp[0].position.set(p.x - w * .27, p.y + a.h - .4, p.z + 1.2); this.lp[1].position.set(p.x + w * .3, p.y + a.h - .4, p.z + .6); this.lp.forEach(l => { l.color.copy(a.c).lerp(ALB, .5); l.intensity = 9 * L * L; }); this.sp.position.set(p.x + 1, p.y + a.h - .12, p.z + 2.6); this.sp.target.position.set(p.x - .4, p.y, p.z - 1.2); this.sp.color.copy(a.c).lerp(ALB, .75); this.sp.intensity = 26 * L * L; this.pata.material.color.copy(a.c).lerp(new T.Color('#4338b8'), .6); } else { this.lp.forEach(l => l.intensity *= .9); this.sp.intensity *= .9; }
    const t = (acum - this.t0) / 1000;
    if (this.animat && !this.redus) { misc = true; for (const f of this.lista) if (!a || f === a || this.mod === 'acasa' || this.mod === 'plan') for (const g of f.anim) g(t); this.praf.position.y = Math.sin(t * .1) * .8; this.praf.rotation.y = t * .004; this.far.material.color.setScalar(.25).offsetHSL(0, 0, 0); this.far.material.color.setRGB(1.6 * (.4 + .6 * Math.max(0, Math.sin(t * 1.6))), .35, .3); }
    else if (!this._una) { this._una = true; for (const f of this.lista) for (const g of f.anim) g(1.2); misc = true; }
    if (this.tras) { const q = this.tras.u; if (q.t < 1) { q.t = Math.min(1, q.t + real / q.d); misc = true; } const e = 1 - Math.pow(1 - q.t, 2); q.g.setDrawRange(0, Math.floor(q.tot * e / 48) * 48); q.vf.visible = q.t > .97; if (!this.redus) q.tx2.offset.x = -(t * .9) % 1; }
    if (!misc) return; this.nev = false;
    { const sp = O ? Math.max(0, .25 - Math.cos(O.th)) : 0; this.emis.intensity = .26 + sp * .62; this.s.environmentIntensity = .09 + sp * .07; } // privită din spate, clădirea primește lumină în plus
    const par = this.mod === 'plan' ? 0 : this.mod === 'citire' ? .5 : this.mod === 'etaj' ? 1.6 : 4.5; this.cam.position.set(this.poz.x + this.sx * par, this.poz.y - this.sy * par * .45, this.poz.z); this.cam.lookAt(this.tin); if (Math.abs(this.cam.fov - this.fov) > .01 || this._a !== this.cam.aspect) { this.cam.fov = this.fov; this._a = this.cam.aspect; this.cam.updateProjectionMatrix(); this._of = true; } if (this._of) { this._of = false; if (Math.abs(this.ox || 0) + Math.abs(this.oy || 0) > .5) this.cam.setViewOffset(innerWidth, innerHeight, -(this.ox || 0), -(this.oy || 0), innerWidth, innerHeight); else this.cam.clearViewOffset(); } this.cam.updateMatrixWorld();
    this.s.fog.near = this.mod === 'plan' ? this.d0 + 18 : Math.max(62, this.poz.z + 4); this.s.fog.far = this.s.fog.near + (this.mod === 'plan' ? 210 : 128);
    if (this.refl) this.refl.visible = this.mod !== 'citire' || !!this.tr;
    this.comp ? this.comp.render() : this.r.render(this.s, this.cam); this.cadru = (this.cadru || 0) + 1;
    // pe un calculator lent, coboară rezoluția și renunță la strălucire
    if (this.animat && acum - this.t0 > 2500 && !this.tr) { this.md = (this.md || dt) * .95 + dt * .05; if (this.md > .03 && !this.lent2) { this.md = .02; if (this.pr > 1) { this.pr = 1; this.marime(); } else { this.lent2 = true; this.comp = null; if (this.refl) { this.s.remove(this.refl); this.refl = null; } } } }
    this.o.cadru && this.o.cadru(this);
  }
  /* unde cade pe ecran marginea unui etaj (pentru etichete) */
  /* marginea din stânga (-1) sau din dreapta (1) a etajului, așa cum se vede din unghiul curent */
  margine(f, sn) { const v = this._v ||= V(), c = f.cfg; let b = null; for (const sx of [-1, 1]) for (const sz of [-1, 1]) { v.set(c.x + sx * (c.W / 2 + .3), f.g.position.y + .5, c.z + sz * (c.D / 2 + .3)).project(this.cam); if (v.z > 1) continue; const x = (v.x + 1) / 2 * innerWidth; if (!b || x * sn > b[0] * sn) b = [x, (1 - v.y) / 2 * innerHeight]; } return b; }
  mijloc(f) { const v = this._v ||= V(); v.set(f.cfg.x, 10, f.cfg.z).project(this.cam); return v.x; }
  punct(f, st) { const v = this._v ||= V(), c = f.cfg; v.set(c.x + (st ? -1 : 1) * (c.W / 2 + .3), f.g.position.y + .02, c.z + c.D / 2 + .28).project(this.cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }
}
window.Scena = Scena;
})();
