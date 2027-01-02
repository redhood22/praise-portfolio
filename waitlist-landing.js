// Landing on the waitlist (Pluto): drop through snow onto the ice, then read the waitlist page on a phone.
(() => {
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap"><style>
body.wl :is(#panel,#bar,#topContact,#soundBtn){opacity:0!important;pointer-events:none}
#wlSnow{position:fixed;inset:0;z-index:31;pointer-events:none;opacity:0;transition:opacity .55s;background:radial-gradient(ellipse at 28% 35%,#fff,transparent 60%),radial-gradient(ellipse at 75% 68%,#cfc8ee,transparent 55%),#a9a4d0}
#wlSnow.on{opacity:1}
#wl{position:fixed;inset:0;z-index:21;visibility:hidden;background:#14100d;overflow:hidden}
#wl.on{visibility:visible}
#wlWorld{position:absolute;inset:0;width:100%;height:100%;display:block}
#wlStage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));pointer-events:none}
#wlSlot{position:relative;flex:1;min-height:0;width:100%}
#wlPhone{position:absolute;left:50%;top:50%;width:417px;height:876px;margin:-438px 0 0 -209px;padding:12px;border-radius:68px;background:linear-gradient(135deg,#9b978f,#3d3b37 16%,#6a665e 50%,#2f2d2a 84%,#9b978f);box-shadow:inset 0 0 0 1.5px #c6c2b9,0 40px 90px rgba(0,0,0,.7);transform:translateY(130vh) scale(var(--s,1));transition:transform 1s cubic-bezier(.2,.85,.2,1);pointer-events:auto}
#wl.up #wlPhone{transform:scale(var(--s,1))}
#wlPhone>i{position:absolute;background:linear-gradient(#77736b,#45423d);width:4px;border-radius:3px}
#wlGlass{position:relative;width:393px;height:852px;border-radius:56px;overflow:hidden;box-shadow:0 0 0 5px #000;background:#fff;color:#000}
#wlStatus{height:44px;display:flex;justify-content:space-between;align-items:center;padding:4px 32px 0 44px;font:600 16px system-ui,-apple-system,sans-serif}
#wlIsland{position:absolute;left:50%;top:10px;width:120px;height:33px;margin-left:-60px;border-radius:20px;background:#000}
#wlFit{position:absolute;left:0;top:44px;width:393px;height:808px;overflow:hidden}
#wlView{width:440px;height:905px;transform:scale(.89318);transform-origin:0 0}
#wlGlass{transition:background .3s}#wlGlass.dark{background:#0c0b0f;color:#f4f2f7}#wlGlass.dark :is(#wlStatus svg){fill:#f4f2f7}#wlGlass.dark #wlBar{background:#f4f2f7}
#wlBar{position:absolute;bottom:7px;left:50%;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#000;pointer-events:none}
#wlSide{display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:auto}
#wlSide .row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
#wlSide small{color:#e8e4ff;text-shadow:0 1px 8px #000;font-size:12px}
@media(max-width:760px){#wlSide .row{gap:6px}#wlSide .btn{padding:10px 13px;font-size:13px}#wlSide small{font-size:11px}}
@media(min-width:761px){#wlSide{position:absolute;right:28px;bottom:24px;align-items:flex-end}}
@media(prefers-reduced-motion:reduce){#wlPhone{transition:none}}
</style>`);

const box = document.createElement('div'); box.id = 'wl';
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Inside planet Waitlist');
box.innerHTML = `<canvas id="wlWorld"></canvas><div id="wlStage">
 <div id="wlSlot"><div id="wlPhone">
  <i style="left:-4px;top:150px;height:34px"></i><i style="left:-4px;top:215px;height:66px"></i><i style="left:-4px;top:296px;height:66px"></i><i style="right:-4px;top:250px;height:104px"></i>
  <div id="wlGlass">
   <div id="wlStatus"><span>9:41</span><svg width="72" height="14" viewBox="0 0 72 14" fill="#000" aria-hidden="true"><path d="M0 9h3v4H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z"/><path d="M33 3c3 0 6 1 8 3l-2 2c-3-3-9-3-12 0l-2-2c2-2 5-3 8-3zm0 5c1.5 0 3 .6 4 1.6L33 13l-4-3.4c1-1 2.5-1.6 4-1.6z"/><rect x="47" y="1" width="21" height="12" rx="3.5" fill="none" stroke="#000" opacity=".5"/><rect x="49" y="3" width="17" height="8" rx="2"/></svg></div>
   <div id="wlIsland"></div><div id="wlFit"><div id="wlView"></div></div><div id="wlBar"></div>
  </div></div></div>
 <div id="wlSide"><div class="row"><a class="btn main" style="--c:#ead9f5" href="https://ediblee.vercel.app/" target="_blank" rel="noopener">Visit the waitlist</a><button class="btn" id="wlPeek">Look around</button><button class="btn" id="wlOff">Take off</button></div></div>
</div>`;
const dust = document.createElement('div'); dust.id = 'wlSnow';
document.body.append(box, dust);

/* ---------- the phone: the waitlist page ---------- */
const I = {
  spark: 'M11 4l1.7 5.3L18 11l-5.3 1.7L11 18l-1.7-5.3L4 11l5.3-1.7zM19 3v4M17 5h4M5 18v2', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', salad: 'M3 12h18a9 9 0 0 1-18 0zM7 12a4 4 0 0 1 4-6M13 8c1-4 4-5 7-4 0 4-2 6-6 6', zap: 'M13 2L4 14h6l-1 8 9-12h-6z',
  gift: 'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-5 0-6-5-2-4 1 .5 2 4 2 4zm0 0c5 0 6-5 2-4-1 .5-2 4-2 4z', crown: 'M4 18h16M4 15L3 6l5 4 4-6 4 6 5-4-1 9z', scan: 'M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M7 12h10',
  leaf: 'M5 19c0-9 5-14 15-14 0 10-5 15-12 14-2 0-3 0-3 0zM4 21l9-9', wand: 'M4 20L15 9M13 7l4 4M18 3v4M16 5h4M8 3v3M6.5 4.5h3M20 11v3M18.5 12.5h3', moon: 'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z' };
const ic = (n, size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const stepCard = (n, i, h, p) => `<div class="card mid step"><span class="tag">Step ${n}</span><i class="round">${ic(i, 28)}</i><h3>${h}</h3><p>${p}</p></div>`;
const perk = (i, h, p) => `<div class="card perk"><i class="round sm">${ic(i, 20)}</i><h3>${h}</h3><p>${p}</p></div>`;
const diff = (i, h, p) => `<div class="card mid"><i class="round">${ic(i, 26)}</i><h3>${h}</h3><p>${p}</p></div>`;
const face = (bg, skin, hair) => `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="${bg}"/><path d="M6 40c2-10 8-13 14-13s12 3 14 13z" fill="#2c2f3a"/><circle cx="20" cy="17" r="9" fill="${skin}"/><path d="M10 18c0-9 5-12 10-12s10 3 10 12c-3-5-6-7-10-7s-7 2-10 7z" fill="${hair}"/></svg>`;
const PAGE = `<style>
:host{display:block;width:440px;height:905px}*{box-sizing:border-box;margin:0;padding:0}
.pg{width:440px;height:905px;overflow-y:auto;scrollbar-width:none;background:#fff;color:#000;font-family:'Inter Tight',system-ui,sans-serif;--card:#fff;--line:#efeef1;--mut:#666;--soft:#f5f5f5;--lav:#ead9f5;--wash:#f9f7fd;transition:background .3s}
.pg.dark{background:#0c0b0f;color:#f4f2f7;--card:#141219;--line:#26222e;--mut:#a29dab;--soft:#1b1922;--lav:#4a3464;--wash:#121017}
.moon{position:absolute;left:16px;top:8px;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--soft);color:inherit;display:grid;place-items:center;cursor:pointer}
.hero{text-align:center;padding:120px 16px 50px}.badge{display:inline-flex;gap:8px;align-items:center;padding:4px 14px;height:24px;border-radius:20px;background:color-mix(in srgb,var(--lav) 55%,transparent);color:var(--mut);font-size:14px}
h1{font-size:47px;line-height:60px;font-weight:600;letter-spacing:-.02em;margin-top:28px}.lead{color:var(--mut);font-size:17.5px;line-height:24px;margin:34px 12px 0}
form{display:flex;gap:8px;margin-top:64px}input{flex:1;min-width:0;height:48px;border:0;border-radius:10px;background:var(--soft);color:inherit;padding:0 12px;font:15px 'Inter Tight',sans-serif}
.join{height:48px;width:186px;border:0;border-radius:10px;background:var(--lav);color:inherit;font:500 15px 'Inter Tight',sans-serif;display:flex;align-items:center;justify-content:center;gap:12px;cursor:pointer}
.note{height:20px;margin-top:8px;font-size:12.5px;color:#8a55c9}
.faces{display:flex;justify-content:center;margin-top:22px}.faces svg{width:40px;height:40px;border-radius:50%;border:2px solid var(--card);margin-left:-8px;box-shadow:0 4px 10px rgba(0,0,0,.12)}
.count{margin-top:14px;font-size:13.5px;color:var(--mut)}.count b{color:var(--mut);filter:contrast(3);font-weight:600}
section{padding:96px 16px;text-align:center}.wash{background:radial-gradient(ellipse at 50% 20%,color-mix(in srgb,var(--lav) 45%,transparent),transparent 70%),var(--wash)}
h2{font-size:33px;line-height:36px;font-weight:600;letter-spacing:-.015em}.sec{color:var(--mut);font-size:17.5px;line-height:24px;margin:14px 8px 40px}
.card{border:1px solid var(--line);border-radius:18px;background:var(--card);margin-top:20px;padding:32px 24px}.card h3{font-size:17px;font-weight:600;margin-top:24px}.card p{color:var(--mut);font-size:14.5px;line-height:22px;margin-top:12px}
.step{position:relative;padding-top:68px}.tag{position:absolute;left:24px;top:24px;padding:3px 12px;border-radius:14px;background:var(--lav);font-size:13px;font-weight:600}
.round{display:inline-grid;place-items:center;width:56px;height:56px;border-radius:50%;background:var(--lav);font-style:normal}.round.sm{width:40px;height:40px}.perk{text-align:left}
footer{padding:28px 16px 40px;text-align:center;color:var(--mut);font-size:13px;border-top:1px solid var(--line)}
</style><div class="pg">
<button class="moon" aria-label="Toggle dark mode">${ic('moon', 18)}</button>
<div class="hero"><span class="badge">${ic('spark', 13)}EDIBLE.IO</span><h1>Turn grocery<br>receipts to meal<br>plans instantly</h1>
<p class="lead">Stop overthinking your next meal, with Edible, just snap your grocery receipt and instantly get a meal plan built around what's already in your kitchen. Join the waitlist for early access</p>
<form><input type="email" placeholder="Your Email" aria-label="Your Email"><button class="join">${ic('link', 17)}Join the waitlist</button></form><p class="note" aria-live="polite"></p>
<div class="faces">${face('#e59a4f', '#e8b89a', '#5a3320')}${face('#b58a5a', '#d9a882', '#cbb9a6')}${face('#16807f', '#e0b193', '#6b4a32')}${face('#8d8d90', '#d3a488', '#3b2c22')}</div>
<p class="count"><b>100+ smart shoppers</b> are already on the list!</p></div>
<section class="wash"><h2>How Edible Works</h2><p class="sec">From groceries to meals in seconds.</p>
${stepCard(1, 'camera', 'Upload a receipt or grocery list', 'Snap a photo of your grocery receipt or upload a shopping list. Edible instantly reads your ingredients and prepares them for meal planning.')}
${stepCard(2, 'salad', 'Choose your diet', 'Select the way you want to eat. Edible supports 8 diets: Balanced, Keto, Vegan, Low-Carb, Vegetarian, Paleo, High-Protein, and Mediterranean.')}
${stepCard(3, 'zap', 'Get your meal plan instantly', 'In seconds, Edible turns your groceries into a complete meal plan with recipes built around what you already bought.')}</section>
<section class="wash"><h2>What you get when you<br>join today</h2><p class="sec">Join the waitlist and unlock exclusive perks when Edible launches.</p>
${perk('zap', 'Early Access to New Features', 'Be the first to try new Edible features before public release, including smarter meal planning tools and future AI upgrades.')}
${perk('gift', 'Free Keto Cookbook', 'Get over 60 ready-to-use keto recipes that make low-carb eating easy. Free for early members.')}
${perk('crown', 'Founding Member Pro Discount', 'Founding members will receive an exclusive discount on the Pro plan when Edible launches.')}</section>
<section><h2>What makes Edible<br>different</h2><p class="sec">Edible removes the hardest part of eating well, figuring out what to cook. Upload your groceries and get a meal plan built around what you already bought.</p>
${diff('scan', 'AI-Powered Scanning', 'Upload a grocery receipt or shopping list and Edible instantly recognizes your ingredients, preparing them for meal planning.')}
${diff('leaf', 'Waste Less, Save More', 'Edible builds meals around what you already bought, helping you use more of your groceries instead of letting them go to waste.')}
${diff('wand', 'Meal Planning Without the Work', 'Traditional meal planning apps make you pick recipes first. Edible does the opposite: it creates a meal plan from the groceries you already have.')}</section>
<footer>© 2026 EDIBLE.IO. All rights reserved.</footer></div>`;
const root = $('wlView').attachShadow({ mode: 'open' });
let timers = [];
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const stopDemo = () => { timers.forEach(clearTimeout); timers = []; };
const pg = () => root.querySelector('.pg');
function reset() {
  root.innerHTML = PAGE;
  root.querySelector('.moon').onclick = () => { const d = pg().classList.toggle('dark'); $('wlGlass').classList.toggle('dark', d); };
  root.querySelector('form').onsubmit = e => { e.preventDefault(); stopDemo(); root.querySelector('.note').textContent = 'Join the real list at ediblee.vercel.app'; };
  $('wlGlass').classList.remove('dark');
}
function demo() {
  stopDemo(); reset(); if (calm) return;
  const go = y => pg().scrollTo({ top: y, behavior: 'smooth' });
  [[3200, 560], [6000, 1020], [8800, 1620], [11600, 2250], [14800, 0]].forEach(([ms, y]) => later(ms, () => go(y)));
}
$('wlGlass').addEventListener('pointerdown', stopDemo);
$('wlGlass').addEventListener('wheel', stopDemo, { passive: true });

/* ---------- the library ---------- */
let lib = null;
/* Pluto's mountains take the most work, so the world is made in small slices while the rocket is parked */
let making = null;
function makeSome(ms) {
  making = making || makePluto();
  const until = performance.now() + ms; let step;
  do step = making.next(); while (!step.done && performance.now() < until);
  if (step.done) lib = step.value;
  return step.done;
}
function buildPluto() { makeSome(Infinity); return lib; }
function* makePluto() {
  let finish = null;
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), small = innerWidth <= 760;
  let seed = 23; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ren = new T.WebGLRenderer({ canvas: $('wlWorld'), antialias: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.25));
  ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.2;
  const scene = new T.Scene(); scene.fog = new T.FogExp2('#24140c', .011);
  const cam = new T.PerspectiveCamera(46, 1, .5, 600);
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; };
  const std = (color, o) => new T.MeshStandardMaterial(Object.assign({ color, roughness: .7 }, o));
  const add = (p, geo, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); p.add(q); return q; };
  const B = (a, b, c) => new T.BoxGeometry(a, b, c);
  const flat = (w, d, m, x, y, z) => { const q = add(scene, new T.PlaneGeometry(w, d), m, x, y, z); q.rotation.x = -Math.PI / 2; return q; };

  /* black sky, stars and a small far-off sun */
  scene.add(new T.Mesh(new T.SphereGeometry(400, 32, 16), new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p;void main(){vec3 c=mix(vec3(.16,.14,.27),vec3(.008,.01,.03),smoothstep(-.02,.4,p.y));gl_FragColor=vec4(c,1.);}' })));
  const sp = []; for (let i = 0; i < 1600; i++) { const a = rnd() * 6.283, e = .03 + rnd() * 1.5; sp.push(Math.cos(a) * Math.cos(e) * 350, Math.sin(e) * 350, Math.sin(a) * Math.cos(e) * 350); }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
  scene.add(new T.Points(sg, new T.PointsMaterial({ size: 1.5, sizeAttenuation: false, color: '#dbe6ff', fog: false })));
  const dot = tex(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const glow = (parent, color, size, x, y, z, op = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map: dot, color, opacity: op, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); s.scale.set(size, size, 1); s.position.set(x, y, z); parent.add(s); return s; };
  glow(scene, '#fff2d0', 26, 60, 46, -240); glow(scene, '#ffffff', 7, 60, 46, -240);

  scene.add(new T.HemisphereLight(0xc9d4ff, 0x2a2238, .55));
  const sun = new T.DirectionalLight(0xfff0dc, 1.05); sun.position.set(42, 20, 6); scene.add(sun);
  const fill = new T.PointLight(0xd8b8ff, .8, 40, 2); fill.position.set(2, 7, 12); scene.add(fill);

  /* smooth random noise used to shape the land */
  const hash = (x, y, z = 0) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); };
  const fade = v => v * v * (3 - 2 * v), mix = (a, b, v) => a + (b - a) * v, sstep = (a, b, v) => fade(Math.max(0, Math.min(1, (v - a) / (b - a))));
  const noise = (x, y, z = 0) => {
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = fade(x - i), v = fade(y - j), w = fade(z - k);
    const layer = d => mix(mix(hash(i, j, k + d), hash(i + 1, j, k + d), u), mix(hash(i, j + 1, k + d), hash(i + 1, j + 1, k + d), u), v);
    return mix(layer(0), layer(1), w);
  };
  const fbm = (x, y, n = 4) => { let v = 0, a = .5; for (let o = 0; o < n; o++) { v += a * noise(x, y, o * 7); x *= 2.03; y *= 2.03; a *= .5; } return v; };
  const ridged = (x, y) => { let v = 0, a = .55, w = 1; for (let o = 0; o < 5; o++) { let r = 1 - Math.abs(noise(x, y, o * 11) * 2 - 1); r *= r * w; w = Math.min(1, r * 1.8); v += r * a; x *= 2.1; y *= 2.1; a *= .5; } return v; };
  /* flat plain in the middle, one continuous mountain range around it */
  const height = (x, z) => {
    const d = Math.hypot(x * 1.15, z + 6) + (fbm(x * .04, z * .04) - .5) * 26;
    const range = sstep(44, 100, d), foot = sstep(22, 56, d);
    const warp = fbm(x * .03 + 9, z * .03) * 2.2;
    return range * ridged(x * .032 + warp, z * .032 + warp) * 27 + foot * fbm(x * .11, z * .11) * 2.4 + (fbm(x * .35, z * .35, 3) - .5) * .22;
  };

  const step = small ? 1.5 : 1, land_ = new T.PlaneGeometry(420, 280, Math.round(420 / step), Math.round(280 / step));
  land_.rotateX(-Math.PI / 2); land_.translate(0, 0, -100);
  const lp = land_.attributes.position;
  for (let i = 0; i < lp.count; i++) { lp.setY(i, height(lp.getX(i), lp.getZ(i))); if (i % 200 === 199) yield; }
  yield;
  land_.computeVertexNormals();
  const ln = land_.attributes.normal, colors = new Float32Array(lp.count * 3);
  const C = h => new T.Color(h), plain = C('#a89aa2'), tholin = C('#80646a'), glacier = C('#e7e4ef'), rockDark = C('#4d455c'), rockMid = C('#8a819c'), snowC = C('#eef1fb'), c = new T.Color();
  for (let i = 0; i < lp.count; i++) {
    const x = lp.getX(i), y = lp.getY(i), z = lp.getZ(i), flatness = ln.getY(i), n = fbm(x * .09, z * .09);
    c.copy(plain).lerp(tholin, sstep(.42, .68, fbm(x * .05 + 31, z * .05)));
    /* the pale heart shaped glacier, with a ragged shore */
    const hx = x / 17 + (n - .5) * .5, hy = -(z + 4) / 17 + (fbm(x * .13, z * .13 + 5) - .5) * .5;
    const heart = Math.pow(hx * hx + hy * hy - .9, 3) - hx * hx * hy * hy * hy;
    c.lerp(glacier, (1 - sstep(-.12, .1, heart)) * (.78 + n * .3));
    if (y > 1) {
      const rock = rockDark.clone().lerp(rockMid, fbm(x * .4, y * .9));
      c.lerp(rock, sstep(1, 4, y));
      const snow = sstep(.58, .8, flatness + (n - .5) * .5) * sstep(3, 9, y) + sstep(12, 19, y + (n - .5) * 12) * sstep(.35, .7, flatness);
      c.lerp(snowC, Math.min(1, snow));
    }
    c.toArray(colors, i * 3);
    if (i % 200 === 199) yield;
  }
  land_.setAttribute('color', new T.BufferAttribute(colors, 3));
  yield;
  /* fine grain and tiny pits, tiled over the whole land */
  const grain = tex(512, 512, (x, w) => {
    x.fillStyle = '#d6d6d6'; x.fillRect(0, 0, w, w);
    const blot = (px, py, r, col) => { for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) { const g = x.createRadialGradient(px + dx, py + dy, 0, px + dx, py + dy, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(214,214,214,0)'); x.fillStyle = g; x.fillRect(px + dx - r, py + dy - r, r * 2, r * 2); } };
    for (let i = 0; i < 240; i++) blot(rnd() * w, rnd() * w, 10 + rnd() * 40, rnd() < .5 ? 'rgba(150,150,150,.35)' : 'rgba(255,255,255,.45)');
    for (let i = 0; i < 260; i++) { const px = rnd() * w, py = rnd() * w, r = 1.5 + rnd() * rnd() * 9; x.fillStyle = 'rgba(70,70,70,.35)'; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 1.5; x.beginPath(); x.arc(px, py, r, .3, 2.8); x.stroke(); }
    for (let i = 0; i < 14000; i++) { const v = 110 + rnd() * 145 | 0; x.fillStyle = `rgba(${v},${v},${v},.7)`; x.fillRect(rnd() * w, rnd() * w, 1.6, 1.6); }
  });
  grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.repeat.set(34, 23);
  add(scene, land_, new T.MeshStandardMaterial({ vertexColors: true, map: grain, bumpMap: grain, bumpScale: .09, roughness: .92 }));
  scene.fog = new T.FogExp2('#2b2545', .0052);

  yield;
  /* broken stones, frost on their upper faces, settled into the ground */
  const stoneMat = new T.MeshStandardMaterial({ vertexColors: true, map: grain.clone(), roughness: .9, flatShading: true });
  stoneMat.map.repeat.set(2, 2); stoneMat.map.needsUpdate = true;
  const stones = Array.from({ length: 6 }, (_, v) => {
    const g = new T.IcosahedronGeometry(1, 4), q = g.attributes.position, p = V(0, 0, 0);
    for (let i = 0; i < q.count; i++) {
      p.fromBufferAttribute(q, i);
      const k = .62 + noise(p.x * 1.6 + v * 5, p.y * 1.6, p.z * 1.6) * .75 + noise(p.x * 4.2, p.y * 4.2 + v, p.z * 4.2) * .22;
      p.multiplyScalar(k); p.y *= .68; q.setXYZ(i, p.x, p.y, p.z);
    }
    g.computeVertexNormals();
    const gn = g.attributes.normal, col = new Float32Array(q.count * 3), dark = C('#50485c'), light = C('#9b92a8');
    for (let i = 0; i < q.count; i += 3) {
      c.copy(dark).lerp(light, hash(v, i)); if (gn.getY(i) > .55) c.lerp(snowC, sstep(.55, .95, gn.getY(i)));
      for (let j = 0; j < 3; j++) c.toArray(col, (i + j) * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); return g;
  });
  const keepClear = small ? [[-3.6, 6], [1.3, 2]] : [[-5.4, 9], [5.6, 6]];
  const stone = (x, z, size) => {
    if (keepClear.some(([a, b]) => Math.hypot(x - a, z - b) < 2.6 + size)) return;
    const m = add(scene, stones[rnd() * 6 | 0], stoneMat, x, height(x, z) + size * .12, z);
    m.scale.set(size * (.8 + rnd() * .5), size * (.7 + rnd() * .5), size * (.8 + rnd() * .5)); m.rotation.set((rnd() - .5) * .4, rnd() * 6.3, (rnd() - .5) * .4);
  };
  for (let i = 0; i < 46; i++) {   /* clumps: one larger stone with rubble around it */
    const x = (i % 2 ? 1 : -1) * (5 + rnd() * 27), z = 16 - rnd() * 62, big = .25 + rnd() * rnd() * 1.3;
    stone(x, z, big);
    for (let j = 0; j < 4; j++) stone(x + (rnd() - .5) * big * 6, z + (rnd() - .5) * big * 6, big * (.1 + rnd() * .25));
  }
  yield;
  const pebbles = new T.InstancedMesh(stones[0], stoneMat, small ? 350 : 700), o = new T.Object3D();
  for (let i = 0; i < pebbles.count; i++) {
    const x = (rnd() - .5) * 60, z = 20 - rnd() * 55, k = .02 + rnd() * rnd() * .11;
    o.position.set(x, height(x, z), z); o.rotation.set(rnd(), rnd() * 6, rnd()); o.scale.setScalar(k); o.updateMatrix(); pebbles.setMatrixAt(i, o.matrix);
  }
  pebbles.frustumCulled = false; scene.add(pebbles);

  /* Charon, Pluto's big moon */
  const moonTex = tex(512, 256, (x, w, h) => { x.fillStyle = '#9a96a0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(${rnd() < .5 ? '40,36,46' : '230,228,236'},.18)`; x.beginPath(); x.arc(rnd() * w, rnd() * h, 2 + rnd() * rnd() * 30, 0, 7); x.fill(); } x.fillStyle = 'rgba(120,70,60,.45)'; x.fillRect(0, 0, w, 36); });
  add(scene, new T.SphereGeometry(11, 48, 32), new T.MeshStandardMaterial({ map: moonTex, roughness: 1, fog: false }), -46, 34, -150);

  /* landing spot */
  const PAD = small ? V(-3.6, .1, 6) : V(-5.4, .1, 9);
  add(scene, new T.CylinderGeometry(1.7, 1.9, .2, 48), std('#4a4460', { metalness: .4, roughness: .4 }), PAD.x, .1, PAD.z);
  for (let i = 0; i < 12; i++) glow(scene, '#c9a2ff', .6, PAD.x + Math.cos(i * .524) * 1.7, .27, PAD.z + Math.sin(i * .524) * 1.7);

  /* the waitlist flag, planted in the ice */
  const pole = std('#d9dbe6', { metalness: .8, roughness: .3 }), FLAG = small ? V(1.3, 0, 2) : V(5.6, 0, 6);
  add(scene, new T.CylinderGeometry(.07, .07, 6, 10), pole, FLAG.x, 3, FLAG.z); add(scene, new T.SphereGeometry(.16, 12, 10), std('#e8c25a', { metalness: .7 }), FLAG.x, 6.05, FLAG.z);
  const cloth = document.createElement('canvas'); cloth.width = 512; cloth.height = 340; const cx = cloth.getContext('2d');
  cx.fillStyle = '#ead9f5'; cx.fillRect(0, 0, 512, 340); cx.fillStyle = '#000'; cx.textAlign = 'center'; cx.font = '700 64px "Inter Tight",sans-serif'; cx.fillText('EDIBLE.IO', 256, 160); cx.font = '500 36px "Inter Tight",sans-serif'; cx.fillText('Join the waitlist', 256, 225);
  const flagTex = new T.CanvasTexture(cloth);
  const flag = add(scene, new T.PlaneGeometry(3.2, 2.1, 24, 12), new T.MeshStandardMaterial({ map: flagTex, side: T.DoubleSide, roughness: .8, emissive: '#ffffff', emissiveMap: flagTex, emissiveIntensity: .35 }), FLAG.x + 1.62, 4.8, FLAG.z);
  const rest = Float32Array.from(flag.geometry.attributes.position.array);
  const wave = time => { const p = flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = rest[i * 3], y = rest[i * 3 + 1], u = (x + 1.6) / 3.2, w = Math.sin(u * 7 - time * 4 + y); p.setXYZ(i, x, y + w * .09 * u - .12 * u * u, w * .3 * u); } p.needsUpdate = true; flag.geometry.computeVertexNormals(); };

  /* slow snow */
  const flakes = []; for (let i = 0; i < (small ? 500 : 900); i++) flakes.push((rnd() - .5) * 50, rnd() * 24, 22 - rnd() * 55);
  const flakeGeo = new T.BufferGeometry(); flakeGeo.setAttribute('position', new T.Float32BufferAttribute(flakes, 3));
  const snow = new T.Points(flakeGeo, new T.PointsMaterial({ size: .14, map: dot, color: '#ffffff', transparent: true, opacity: .8, depthWrite: false })); snow.frustumCulled = false; scene.add(snow);

  yield;
  /* the rocket */
  const profile = pts => { const s = new T.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => s.lineTo(...p)); return s; };
  const slab = (pts, d) => { const g = new T.ExtrudeGeometry(profile(pts), { depth: d, bevelEnabled: true, bevelSize: .09, bevelThickness: .09, bevelSegments: 3 }); g.translate(0, 0, -d / 2); return g; };
  /* the rocket: metal panels that reflect the city lights */
  const env = window.rocketReflections();
  const panels = tex(1024, 512, (x, w, h) => {
    x.fillStyle = '#e4e7ec'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(60,66,80,${rnd() * .07})`; x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 4 + rnd() * 26); }
    x.strokeStyle = 'rgba(50,55,70,.55)'; x.lineWidth = 2;
    for (let y = 40; y < h; y += 96) { x.strokeRect(-4, y, w + 8, 96); for (let i = 6; i < w; i += 18) { x.fillStyle = 'rgba(50,55,70,.6)'; x.beginPath(); x.arc(i, y + 7, 2, 0, 7); x.fill(); } }
    for (let i = 0; i < w; i += 128) x.strokeRect(i + (i % 256 ? 40 : 0), -4, .5, h + 8);
    x.fillStyle = '#c8321f'; x.fillRect(0, h * .72, w, 26);
  });
  const metal = (color, o) => std(color, Object.assign({ metalness: .85, roughness: .28, envMap: env, envMapIntensity: 1.2 }, o));
  const white = metal('#ffffff', { map: panels, bumpMap: panels, bumpScale: .01, metalness: .6 }), red = metal('#c02c1c', { metalness: .55 }), steel = metal('#8b919d'), dark = metal('#2a2d35', { roughness: .45, side: T.DoubleSide });
  const lathe = (pts, m) => new T.Mesh(new T.LatheGeometry(pts.map(([a, b]) => new T.Vector2(a, b)), 64), m);
  const rocket = new T.Group();
  rocket.add(lathe([[.62, 0], [.8, .5], [.88, 1.4], [.86, 2.2], [.76, 2.9]], white), lathe([[.76, 2.9], [.58, 3.5], [.34, 4], [.1, 4.3], [0, 4.34]], red), lathe([[.64, -.06], [.62, .06]], steel), lathe([[.46, -.45], [.28, -.05], [.3, .05]], dark));
  [[.62, .04], [.765, 2.9], [.86, .95]].forEach(([r, y]) => add(rocket, new T.TorusGeometry(r + .005, .035, 10, 64), steel, 0, y, 0).rotation.x = Math.PI / 2);
  add(rocket, new T.TorusGeometry(.29, .075, 16, 48), steel, 0, 2.15, .85);
  add(rocket, new T.SphereGeometry(.28, 32, 24), metal('#1c6f9e', { roughness: .04, metalness: 1 }), 0, 2.15, .74).scale.z = .6;
  const fin = slab([[0, 1.5], [.75, .55], [.8, -.35], [.5, -.35], [0, .15]], .05);
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 1.047, p = new T.Group(); p.rotation.y = a; const f = add(p, fin, red, .7, 0, 0); f.scale.set(1, 1, 1.4); add(p, new T.CylinderGeometry(.14, .18, .08, 16), steel, 1.38, -.4, 0); rocket.add(p); }
  const fire = new T.Group(); rocket.add(fire);
  [['#ff6a1f', .42, 2.4, .5], ['#ffb547', .3, 1.7, .75], ['#fff3d0', .16, 1, .95]].forEach(([c, r, h, op]) => { const q = add(fire, new T.ConeGeometry(r, h, 24, 1, true), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: op, blending: T.AdditiveBlending, depthWrite: false }), 0, -.4 - h / 2, 0); q.rotation.x = Math.PI; });
  glow(fire, '#ff9a3d', 4, 0, -.9, 0, .8);
  const burn = new T.PointLight(0xff8a3a, 0, 22, 2); burn.position.y = -1; rocket.add(burn);
  rocket.scale.setScalar(.72); scene.add(rocket);



  yield;
  /* red dust on the way down, and a puff at touchdown */
  const puff = (() => {   /* built by hand: drawing faint gradients on a canvas left coloured specks on iPhone */
    const n = 256, alpha = new Float32Array(n * n), data = new Uint8Array(n * n * 4);
    for (let i = 0; i < 70; i++) {
      const a = rnd() * 6.283, d = rnd() * 70, px = 128 + Math.cos(a) * d * 1.3, py = 128 + Math.sin(a) * d * .7, r = 22 + rnd() * 34;
      for (let y = Math.max(0, py - r | 0); y < Math.min(n, py + r); y++) for (let x = Math.max(0, px - r | 0); x < Math.min(n, px + r); x++) {
        const f = 1 - Math.hypot(x - px, y - py) / r; if (f > 0) alpha[y * n + x] += .22 * f * (1 - alpha[y * n + x]);
      }
    }
    for (let i = 0; i < n * n; i++) { data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = 255; data[i * 4 + 3] = Math.round(alpha[i] * 255); }
    const t = new T.DataTexture(data, n, n, T.RGBAFormat); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
  })();
  const sprite = (color, op) => new T.Sprite(new T.SpriteMaterial({ map: puff, color, opacity: op, transparent: true, depthWrite: false, fog: false }));
  const clouds = Array.from({ length: small ? 70 : 115 }, () => {
    const s = sprite(['#ffffff', '#c9c4ee', '#e8e4ff', '#8f89c4'][rnd() * 4 | 0], .75), w = 12 + rnd() * 22;
    s.position.set((rnd() - .5) * 80, 24 + rnd() * 34, -30 + rnd() * 72); s.scale.set(w, w * .7, 1); scene.add(s); return s;
  });
  const smoke = Array.from({ length: 50 }, () => { const s = sprite('#e8e6f8', 0); scene.add(s); return { s, life: 0, v: V(0, 0, 0) }; });
  let si = 0;

  let arrived = null, gone = null, t = 0, leaving = 0, last = 0, raf = 0;
  const ease = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u));
  function size() {
    const W = innerWidth, H = innerHeight; ren.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const s = $('wlSlot'); $('wlPhone').style.setProperty('--s', Math.min(s.clientWidth / 425, s.clientHeight / 882));
  }
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (leaving) leaving += dt; else t += dt;
    const u = ease(clamp(t / 5));
    const end = small ? V(0, 5, 24) : V(0, 4.6, 22);
    const r = 1 - Math.pow(1 - clamp(t / 5.3), 2.4);
    const lift = leaving ? Math.pow(clamp((leaving - .9) / 3.4), 2) : 0, follow = leaving ? ease(clamp((leaving - 1.1) / 3.2)) : 0;
    cam.position.set(0, 62, 34).lerp(end, u).lerp(V(PAD.x + 5, 46, 32), follow);
    rocket.position.set(PAD.x, PAD.y + .42 + (1 - r) * 46 + lift * 70, PAD.z);
    const look = V(0, 4, -12).lerp(V(0, 3.8, -8), u);
    cam.lookAt(leaving ? look.lerp(rocket.position, ease(clamp(leaving / 1.6))) : look);
    clouds.forEach((c, i) => { c.position.x += dt * (i % 2 ? .5 : -.5); c.material.opacity = .7 * clamp((c.position.distanceTo(cam.position) - 4) / 16) * (leaving ? clamp((leaving - 1.6) / 1.6) : clamp(1.25 - t / 4.6)); c.visible = c.material.opacity > .01; });
    const time = now / 1000; wave(time);
    const fp = flakeGeo.attributes.position; for (let i = 0; i < fp.count; i++) { let y = fp.getY(i) - dt * (.5 + (i % 5) * .12); if (y < 0) y += 24; fp.setY(i, y); } fp.needsUpdate = true;
    const thrust = leaving ? clamp(leaving / .8) : clamp((5.5 - t) / 1.2);
    fire.visible = thrust > 0; fire.scale.set(1, thrust * (.9 + Math.random() * .2), 1); burn.intensity = thrust * 3;
    if (leaving ? leaving < 2.4 : t > 3.8 && t < 5.5) { const q = smoke[si++ % 50], a = Math.random() * 6.283; q.life = 1; q.s.position.set(PAD.x, .5, PAD.z); q.v.set(Math.cos(a) * (2 + Math.random() * 2), .3 + Math.random(), Math.sin(a) * (2 + Math.random() * 2)); }
    smoke.forEach(q => { if (q.life <= 0) return; q.life -= dt * .5; q.s.position.addScaledVector(q.v, dt); q.v.multiplyScalar(1 - dt * .9); const k = 1 + (1 - q.life) * 4; q.s.scale.set(k, k * .7, 1); q.s.material.opacity = Math.max(0, q.life) * .45; });
    if (window.solar) solar.thrust = thrust * .8;
    ren.render(scene, cam);
    if (gone && leaving > 4) { const done = gone; gone = null; done(); }
    if (arrived && t > 6.2) { const done = arrived; arrived = null; done(); }
    if (!calm) raf = requestAnimationFrame(frame);
  }
  const run = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame); };
  return {
    /* get the graphics card ready a few pieces per frame, so nothing stalls while the rocket is parked */
    warm() {
      size(); const lit = o => { let has = !!o.isLight; o.traverse(c => { if (c.isLight) has = true; }); return has; },
        parts = scene.children.filter(o => !lit(o) && (o.isMesh || o.isPoints || o.isSprite || o.isGroup)), was = parts.map(o => o.visible);
      let at = 0, id = 0;
      const show = on => parts.forEach((o, i) => { o.visible = on(i) && was[i]; });
      const cull = on => parts.forEach(o => o.traverse(c => { if (on) { if (c.userData.culled) c.frustumCulled = true; } else if (c.frustumCulled) { c.userData.culled = true; c.frustumCulled = false; } }));
      const end = () => { cancelAnimationFrame(id); show(() => true); cull(true); finish = null; };
      const next = () => {
        if (window.solar.landed) return end();
        if (window.solar.moving) { id = requestAnimationFrame(next); return; }
        show(i => i >= at && i < at + 4); cull(false);ren.render(scene, cam); at += 4;
        if (at < parts.length) { id = requestAnimationFrame(next); return; }
        end();  id = requestAnimationFrame(() => { if (!window.solar.landed) ren.render(scene, cam); });
      };
      finish = end; id = requestAnimationFrame(next);
    },
    size,
    start(done) { if (finish) finish(); leaving = 0; gone = null; arrived = done; t = calm ? 8 : 0; smoke.forEach(q => { q.life = 0; q.s.material.opacity = 0; }); size(); run(); },
    depart(done) { arrived = null; t = Math.max(t, 6.5); leaving = .001; gone = done; run(); },
    stop() { arrived = gone = null; cancelAnimationFrame(raf); },
    skip() { arrived = null; },
    redraw() { if (calm) raf = requestAnimationFrame(frame); }
  };
}
addEventListener('resize', () => { if (box.classList.contains('on')) { lib.size(); lib.redraw(); } });

/* ---------- there and back ---------- */
let trip = [], here = false, leaving = false;
const step = (ms, fn) => trip.push(setTimeout(fn, calm ? 0 : ms));
function land() {
  if (solar.landed) return;
  solar.landed = true; here = true; document.body.classList.add('wl');
  step(850, () => dust.classList.add('on'));
  step(1500, () => {
    lib = lib || buildPluto(); box.classList.add('on'); solar.covered = true; reset(); $('wlPeek').textContent = 'Look around';
    lib.start(() => { box.classList.add('up'); demo(); }); step(80, () => dust.classList.remove('on'));
  });
}
function home() {
  dust.classList.add('on');
  step(580, () => { if (lib) lib.stop(); box.classList.remove('on', 'up'); solar.covered = false; solar.landed = false; here = leaving = false; document.body.classList.remove('wl'); dust.classList.remove('on'); });
}
function takeoff() {
  if (!here || leaving) return;
  leaving = true; trip.forEach(clearTimeout); trip = []; stopDemo(); box.classList.remove('up');
  if (calm || !box.classList.contains('on')) home(); else lib.depart(home);
}
$('wlOff').onclick = takeoff;
$('wlPeek').onclick = () => { if (!lib) return; const up = box.classList.toggle('up'); lib.skip(); $('wlPeek').textContent = up ? 'Look around' : 'Open the page'; stopDemo(); };
/* capture phase, so Folio's Escape handler does not act while we are on Mars */
addEventListener('keydown', e => { if (!here) return; e.stopImmediatePropagation(); if (e.key === 'Escape') takeoff(); }, true);

const btn = document.createElement('button');
btn.className = 'btn main'; btn.id = 'wlLand'; btn.textContent = 'Land on the waitlist'; btn.onclick = land;
document.querySelector('#panel .row').prepend(btn);
/* build this world ahead of time, once the rocket has parked here, so landing doesn't freeze */
let soon = 0;
const prepare = () => {
  if (lib || btn.hidden) return;
  if (window.solar.moving || window.solar.landed) { soon = setTimeout(prepare, 250); return; }
  if (!makeSome(7)) { soon = requestAnimationFrame(prepare); return; }
  if (lib.warm) requestAnimationFrame(() => lib.warm());
};
const sync = () => { const has = $('title').textContent === 'The waitlist'; btn.hidden = !has; if (has) $('visit').hidden = true; clearTimeout(soon); cancelAnimationFrame(soon); if (has) soon = setTimeout(prepare, 500); };
new MutationObserver(sync).observe($('title'), { childList: true });
sync();
const other = solar.land;
solar.land = () => { if (!btn.hidden) land(); else if (other) other(); };
})();
