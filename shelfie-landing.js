// Landing on Shelfie (Mars): drop through red dust into a library, then use Shelfie on a phone.
(() => {
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hepta+Slab:wght@500;600;700&display=swap"><style>
body.shf :is(#panel,#bar,#topContact,#soundBtn){opacity:0!important;pointer-events:none}
#shfDust{position:fixed;inset:0;z-index:31;pointer-events:none;opacity:0;transition:opacity .55s;background:radial-gradient(ellipse at 28% 35%,#d98a5b,transparent 60%),radial-gradient(ellipse at 75% 68%,#b5532f,transparent 55%),#7a2f1b}
#shfDust.on{opacity:1}
#shf{position:fixed;inset:0;z-index:21;visibility:hidden;background:#14100d;overflow:hidden}
#shf.on{visibility:visible}
#shfWorld{position:absolute;inset:0;width:100%;height:100%;display:block}
#shfStage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));pointer-events:none}
#shfSlot{position:relative;flex:1;min-height:0;width:100%}
#shfPhone{position:absolute;left:50%;top:50%;width:417px;height:876px;margin:-438px 0 0 -209px;padding:12px;border-radius:68px;background:linear-gradient(135deg,#9b978f,#3d3b37 16%,#6a665e 50%,#2f2d2a 84%,#9b978f);box-shadow:inset 0 0 0 1.5px #c6c2b9,0 40px 90px rgba(0,0,0,.7);transform:translateY(130vh) scale(var(--s,1));transition:transform 1s cubic-bezier(.2,.85,.2,1);pointer-events:auto}
#shf.up #shfPhone{transform:scale(var(--s,1))}
#shfPhone>i{position:absolute;background:linear-gradient(#77736b,#45423d);width:4px;border-radius:3px}
#shfGlass{position:relative;width:393px;height:852px;border-radius:56px;overflow:hidden;box-shadow:0 0 0 5px #000;background:#fafaf7;color:#20211f}
#shfStatus{height:44px;display:flex;justify-content:space-between;align-items:center;padding:4px 32px 0 44px;font:600 16px system-ui,-apple-system,sans-serif}
#shfIsland{position:absolute;left:50%;top:10px;width:120px;height:33px;margin-left:-60px;border-radius:20px;background:#000}
#shfFit{position:absolute;left:0;top:44px;width:393px;height:808px;overflow:hidden}
#shfView{width:1186px;height:2443px;transform:scale(.33137);transform-origin:0 0}
#shfBar{position:absolute;bottom:7px;left:50%;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#20211f;pointer-events:none}
#shfSide{display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:auto}
#shfSide .row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
#shfSide small{color:#f0e6d2;text-shadow:0 1px 8px #000;font-size:12px}
@media(max-width:760px){#shfSide .row{gap:6px}#shfSide .btn{padding:10px 13px;font-size:13px}#shfSide small{font-size:11px}}
@media(min-width:761px){#shfSide{position:absolute;right:28px;bottom:24px;align-items:flex-end}}
@media(prefers-reduced-motion:reduce){#shfPhone{transition:none}}
</style>`);

const box = document.createElement('div'); box.id = 'shf';
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Inside planet Shelfie');
box.innerHTML = `<canvas id="shfWorld"></canvas><div id="shfStage">
 <div id="shfSlot"><div id="shfPhone">
  <i style="left:-4px;top:150px;height:34px"></i><i style="left:-4px;top:215px;height:66px"></i><i style="left:-4px;top:296px;height:66px"></i><i style="right:-4px;top:250px;height:104px"></i>
  <div id="shfGlass">
   <div id="shfStatus"><span>9:41</span><svg width="72" height="14" viewBox="0 0 72 14" fill="#20211f" aria-hidden="true"><path d="M0 9h3v4H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z"/><path d="M33 3c3 0 6 1 8 3l-2 2c-3-3-9-3-12 0l-2-2c2-2 5-3 8-3zm0 5c1.5 0 3 .6 4 1.6L33 13l-4-3.4c1-1 2.5-1.6 4-1.6z"/><rect x="47" y="1" width="21" height="12" rx="3.5" fill="none" stroke="#20211f" opacity=".5"/><rect x="49" y="3" width="17" height="8" rx="2"/></svg></div>
   <div id="shfIsland"></div><div id="shfFit"><div id="shfView"></div></div><div id="shfBar"></div>
  </div></div></div>
 <div id="shfSide"><div class="row"><a class="btn main" style="--c:#f0e6d2" href="https://useshelfie.cc/" target="_blank" rel="noopener">Visit Shelfie</a><button class="btn" id="shfPeek">See the library</button><button class="btn" id="shfOff">Take off</button></div></div>
</div>`;
const dust = document.createElement('div'); dust.id = 'shfDust';
document.body.append(box, dust);

/* ---------- the phone ---------- */
const phone = SHELFIE.mount($('shfView'));
phone.onshow = bg => $('shfGlass').style.background = bg;
let timers = [];
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const stopDemo = () => { timers.forEach(clearTimeout); timers = []; };
const scrollTo = y => phone.scroller().scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' });
function demo() {
  stopDemo(); phone.show('shelf'); if (calm) return;
  later(2200, () => scrollTo(628));
  later(5200, () => phone.show('book', 'Dracula'));
  later(7600, () => scrollTo(700));
  later(10600, () => phone.show('home'));
  later(12200, () => scrollTo(617));
  later(15600, () => phone.show('shelf'));
}
$('shfGlass').addEventListener('pointerdown', stopDemo);
$('shfGlass').addEventListener('wheel', stopDemo, { passive: true });

/* ---------- the library ---------- */
let lib = null;
function buildLibrary() {
  let finish = null;
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), small = innerWidth <= 760;
  let seed = 23; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ren = new T.WebGLRenderer({ canvas: $('shfWorld'), antialias: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.25));
  ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.2;
  const scene = new T.Scene(); scene.fog = new T.FogExp2('#24140c', .011);
  const cam = new T.PerspectiveCamera(46, 1, .5, 600);
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; };
  const std = (color, o) => new T.MeshStandardMaterial(Object.assign({ color, roughness: .7 }, o));
  const add = (p, geo, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); p.add(q); return q; };
  const B = (a, b, c) => new T.BoxGeometry(a, b, c);
  const flat = (w, d, m, x, y, z) => { const q = add(scene, new T.PlaneGeometry(w, d), m, x, y, z); q.rotation.x = -Math.PI / 2; return q; };

  /* Mars sky above the open-topped library */
  scene.add(new T.Mesh(new T.SphereGeometry(400, 32, 16), new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p;void main(){vec3 c=mix(vec3(.36,.13,.06),vec3(.03,.015,.03),smoothstep(0.,.5,p.y));gl_FragColor=vec4(c,1.);}' })));
  const sp = []; for (let i = 0; i < 700; i++) { const a = rnd() * 6.283, e = .25 + rnd() * 1.25; sp.push(Math.cos(a) * Math.cos(e) * 350, Math.sin(e) * 350, Math.sin(a) * Math.cos(e) * 350); }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
  scene.add(new T.Points(sg, new T.PointsMaterial({ size: 1.4, sizeAttenuation: false, color: '#ffe9d0', fog: false })));

  scene.add(new T.HemisphereLight(0xffd9ae, 0x1a0f0a, .6));
  const sun = new T.DirectionalLight(0xffc89a, .55); sun.position.set(8, 30, 25); scene.add(sun);
  [[0, 9, 4, 1.1], [-3, 7, -14, 1], [3, 7, -32, .9], [-7, 4, 12, .8]].forEach(([x, y, z, i]) => { const l = new T.PointLight(0xffb566, i, 30, 2); l.position.set(x, y, z); scene.add(l); });

  const dot = tex(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const glow = (parent, color, size, x, y, z, op = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map: dot, color, opacity: op, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.scale.set(size, size, 1); s.position.set(x, y, z); parent.add(s); return s; };

  /* wood floor and red runner */
  const planks = tex(512, 512, x => { for (let i = 0; i < 8; i++) { x.fillStyle = ['#5a361d', '#633c20', '#4f2f19', '#6b4224'][rnd() * 4 | 0]; x.fillRect(i * 64, 0, 64, 512); x.fillStyle = 'rgba(0,0,0,.45)'; x.fillRect(i * 64, 0, 2, 512); x.fillRect(i * 64, rnd() * 512, 64, 2);
    for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(${rnd() < .5 ? '20,8,0' : '180,120,70'},.14)`; x.fillRect(i * 64 + rnd() * 62, rnd() * 512, 1.5, 30 + rnd() * 120); } } });
  planks.wrapS = planks.wrapT = T.RepeatWrapping; planks.repeat.set(8, 24);
  flat(60, 180, std('#ffffff', { map: planks, roughness: .55 }), 0, 0, -50);
  const rug = tex(256, 1024, (x, w, h) => { x.fillStyle = '#6e1c22'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c59a4d'; x.lineWidth = 6; x.strokeRect(16, 8, w - 32, h - 16); x.lineWidth = 2; x.strokeRect(30, 22, w - 60, h - 44);
    for (let y = 80; y < h; y += 110) { x.beginPath(); x.moveTo(128, y - 34); x.lineTo(166, y); x.lineTo(128, y + 34); x.lineTo(90, y); x.closePath(); x.stroke(); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(0,0,0,${rnd() * .18})`; x.fillRect(rnd() * w, rnd() * h, 2, 2); } });
  flat(5, 62, std('#ffffff', { map: rug, roughness: 1 }), 0, .03, -20);

  /* bookcases: each is a case, shelf boards and hundreds of instanced books */
  const COL = ['#7a3b3b', '#2f4a6b', '#d4a94a', '#4e6b45', '#8b5a2b', '#5c3a6b', '#d8cdb4', '#32312f', '#a04040', '#1f4033'];
  const parts = { wood: [], back: [], book: [] };
  const o = new T.Object3D();
  function bookcase(x, z, ry, width, height, depth = 1.2) {
    const c = Math.cos(ry), s = Math.sin(ry);
    const put = (list, lx, ly, lz, sx, sy, sz, color, tilt = 0) => list.push({ x: x + lx * c + lz * s, y: ly, z: z - lx * s + lz * c, sx, sy, sz, ry, tilt, color });
    put(parts.back, 0, height / 2, -depth / 2 + .06, width, height, .12);
    for (const e of [-1, 1]) put(parts.wood, e * (width / 2 + .1), height / 2, 0, .2, height + .3, depth);
    put(parts.wood, 0, height + .2, .05, width + .5, .34, depth + .2);
    for (let y = .12; y < height - .5; y += 1.5) {
      put(parts.wood, 0, y, 0, width, .14, depth);
      let bx = -width / 2 + .06;
      while (bx < width / 2 - .2) {
        if (rnd() < .035) { bx += .3 + rnd() * .4; continue; }
        const w = .13 + rnd() * .17, h = .82 + rnd() * .42, lean = rnd() < .03 ? .2 : 0;
        put(parts.book, bx + w / 2 + lean * .4, y + .07 + h / 2, .12 + rnd() * .08, w - .02, h, .8, COL[rnd() * COL.length | 0], lean);
        bx += w + (lean ? .25 : 0);
      }
    }
  }
  for (let i = 0; i < 11; i++) for (const s of [-1, 1]) {
    const z = 10 - i * 7.4;
    bookcase(s * 9.2, z, -s * Math.PI / 2, 6.6, i % 3 === 1 ? 10.6 : 9.1);
    if (i % 3 === 2) bookcase(s * 7.6, z - 3.7, 0, 3, 6.2);     /* end stacks jutting into the aisle */
    if (i < 7) bookcase(s * 14.5, z - 3, -s * Math.PI / 2, 6.6, 12);
  }
  for (const x of [-7.2, 7.2]) bookcase(x, -74, 0, 6.4, 12);
  const unit = B(1, 1, 1);
  const inst = (list, mat, colored) => {
    const m = new T.InstancedMesh(unit, mat, list.length), col = new T.Color();
    list.forEach((b, i) => { o.position.set(b.x, b.y, b.z); o.rotation.set(0, 0, 0); o.rotateY(b.ry); o.rotateZ(b.tilt); o.scale.set(b.sx, b.sy, b.sz); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (colored) m.setColorAt(i, col.set(b.color)); });
    m.frustumCulled = false; scene.add(m);
  };
  const spineTex = tex(64, 256, x => { const g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, '#777'); g.addColorStop(.3, '#fff'); g.addColorStop(.7, '#ddd'); g.addColorStop(1, '#666'); x.fillStyle = g; x.fillRect(0, 0, 64, 256); x.fillStyle = 'rgba(255,215,130,.9)'; for (const y of [26, 38, 214]) x.fillRect(6, y, 52, 4); x.fillStyle = 'rgba(255,240,210,.55)'; x.fillRect(22, 80, 20, 96); });
  inst(parts.wood, std('#5b3519', { roughness: .5 }));
  inst(parts.back, std('#23140a', { roughness: .9 }));
  inst(parts.book, std('#ffffff', { map: spineTex, roughness: .6 }), true);

  /* arched window at the end, looking out at Mars */
  const view = tex(512, 768, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a0f1c'); g.addColorStop(.65, '#c4602f'); g.addColorStop(1, '#ffb070');
    x.beginPath(); x.moveTo(20, h); x.lineTo(20, 256); x.arc(256, 256, 236, Math.PI, 0); x.lineTo(w - 20, h); x.closePath(); x.save(); x.clip(); x.fillStyle = g; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { x.fillStyle = '#ffe'; x.fillRect(rnd() * w, rnd() * h * .45, 2, 2); }
    x.fillStyle = '#ffe2bd'; x.beginPath(); x.arc(350, 300, 40, 0, 7); x.fill();
    [['#8c3a22', 600], ['#6b2a18', 660], ['#3e170e', 720]].forEach(([c, base]) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let px = 0; px <= w; px += 40) x.lineTo(px, base - rnd() * 70); x.lineTo(w, h); x.fill(); });
    x.restore(); x.strokeStyle = '#3a2010'; x.lineWidth = 16; x.stroke();
    x.lineWidth = 8; x.beginPath(); for (const px of [176, 336]) { x.moveTo(px, 40); x.lineTo(px, h); } for (const py of [256, 430, 600]) { x.moveTo(20, py); x.lineTo(w - 20, py); } x.stroke();
  });
  add(scene, new T.PlaneGeometry(8, 12), new T.MeshBasicMaterial({ map: view, transparent: true, fog: false }), 0, 6, -74);

  /* hanging lamps */
  const brass = std('#c59a4d', { metalness: .7, roughness: .3, emissive: '#3a2608' });
  for (let i = 0; i < 6; i++) for (const x of [-4.2, 4.2]) {
    const z = 2 - i * 12;
    add(scene, new T.CylinderGeometry(.02, .02, 6, 6), brass, x, 10.2, z);
    add(scene, new T.ConeGeometry(.55, .5, 20, 1, true), brass, x, 7.3, z).material.side = T.DoubleSide;
    add(scene, new T.SphereGeometry(.18, 12, 10), new T.MeshBasicMaterial({ color: '#fff0c8' }), x, 7.08, z);
    glow(scene, '#ffc272', 2.8, x, 7.05, z, .85);
    const pool = flat(6, 6, new T.MeshBasicMaterial({ map: dot, color: '#ffb866', transparent: true, opacity: .2, depthWrite: false, blending: T.AdditiveBlending }), x, .06, z); pool.renderOrder = 1;
  }
  /* rolling ladders */
  for (const [x, z, s] of [[-8, -12, -1], [8, -27, 1]]) { const l = new T.Group(); l.position.set(x, 0, z); l.rotation.z = s * -.14; scene.add(l); for (const d of [-.55, .55]) add(l, B(.12, 9, .12), brass, 0, 4.5, d); for (let y = .6; y < 8.8; y += .7) add(l, B(.14, .09, 1.1), brass, 0, y, 0); }

  /* landing spot: a round rug beside the aisle */
  const PAD = small ? V(-3.6, .1, 6) : V(-4.6, .1, 9);
  add(scene, new T.CylinderGeometry(1.7, 1.8, .16, 48), std('#2a1a10', { roughness: .5 }), PAD.x, .1, PAD.z);
  const marks = flat(3.1, 3.1, new T.MeshBasicMaterial({ transparent: true, map: tex(256, 256, x => { x.strokeStyle = '#d6b774'; x.lineWidth = 9; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(128, 128, 78, 0, 7); x.stroke(); }) }), PAD.x, .2, PAD.z);
  for (let i = 0; i < 10; i++) glow(scene, '#ffc272', .6, PAD.x + Math.cos(i * .628) * 1.65, .25, PAD.z + Math.sin(i * .628) * 1.65);

  /* Shelfie's mascot waits beside the pad */
  const mascot = new T.Sprite(new T.SpriteMaterial({ transparent: true, fog: false }));
  mascot.visible = false; mascot.center.set(.5, 0); mascot.scale.set(1.55, 2.1, 1); scene.add(mascot);
  new T.TextureLoader().load('shelfie/mascot.webp', t => { mascot.material.map = t; mascot.material.color.set('#e8e2d8'); mascot.material.needsUpdate = true; mascot.visible = true; }, undefined, () => {});

  /* books that drift through the air, with real public domain covers */
  const covers = ['dracula', 'treasure-island', 'wizard-of-oz', 'arsene-lupin', 'time-machine', 'alice', 'pride-and-prejudice', 'great-gatsby'];
  const loader = new T.TextureLoader(), pages = std('#efe6d0');
  const floaters = Array.from({ length: small ? 7 : 12 }, (_, i) => {
    const skin = std(COL[i % COL.length]), front = std(COL[(i + 1) % COL.length]);
    loader.load(`shelfie/${covers[i % covers.length]}.webp`, t => { front.map = t; front.color.set('#ffffff'); front.emissive.set('#444444'); front.emissiveMap = t; front.needsUpdate = true; }, undefined, () => {});
    const g = add(scene, B(1.05, 1.55, .24), [pages, skin, pages, pages, front, skin]);
    const side = i % 2 ? 1 : -1, row = i >> 1;
    g.userData = { home: V(side * (3.1 + rnd() * 3.4), 2.6 + rnd() * 5, 8 - row * 6 - rnd() * 3), ph: rnd() * 6.3 };
    return g;
  });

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
    const s = sprite(['#d98a5b', '#a8472a', '#f0b890', '#6b2a18'][rnd() * 4 | 0], .75), w = 12 + rnd() * 22;
    s.position.set((rnd() - .5) * 80, 24 + rnd() * 34, -30 + rnd() * 72); s.scale.set(w, w * .7, 1); scene.add(s); return s;
  });
  const smoke = Array.from({ length: 50 }, () => { const s = sprite('#c9a993', 0); scene.add(s); return { s, life: 0, v: V(0, 0, 0) }; });
  let si = 0;

  let arrived = null, gone = null, t = 0, leaving = 0, last = 0, raf = 0;
  const ease = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u));
  function size() {
    const W = innerWidth, H = innerHeight; ren.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const s = $('shfSlot'); $('shfPhone').style.setProperty('--s', Math.min(s.clientWidth / 425, s.clientHeight / 882));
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
    const look = V(0, 6, -12).lerp(V(0, 3.5, -8), u);
    cam.lookAt(leaving ? look.lerp(rocket.position, ease(clamp(leaving / 1.6))) : look);
    clouds.forEach((c, i) => { c.position.x += dt * (i % 2 ? .5 : -.5); c.material.opacity = .7 * clamp((c.position.distanceTo(cam.position) - 4) / 16) * (leaving ? clamp((leaving - 1.6) / 1.6) : clamp(1.25 - t / 4.6)); c.visible = c.material.opacity > .01; });
    const time = now / 1000;
    floaters.forEach((g, i) => { const d = g.userData, a = time * .5 + d.ph; g.position.set(d.home.x + Math.sin(a * .7) * .4, d.home.y + Math.sin(a) * .45, d.home.z); g.rotation.set(Math.sin(a * .8) * .25, Math.sin(a * .45) * .8 - Math.sign(d.home.x) * .3, Math.sin(a * .6 + i) * .3); });
    mascot.position.set(PAD.x + (small ? 2 : 2.6), .05 + (t > 5 && !calm ? Math.abs(Math.sin(time * 3)) * .18 : 0), PAD.z - .4);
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
  solar.landed = true; here = true; document.body.classList.add('shf');
  step(850, () => dust.classList.add('on'));
  step(1500, () => {
    lib = lib || buildLibrary(); box.classList.add('on'); solar.covered = true; phone.show('shelf'); $('shfPeek').textContent = 'See the library';
    lib.start(() => { box.classList.add('up'); demo(); }); step(80, () => dust.classList.remove('on'));
  });
}
function home() {
  dust.classList.add('on');
  step(580, () => { if (lib) lib.stop(); box.classList.remove('on', 'up'); solar.covered = false; solar.landed = false; here = leaving = false; document.body.classList.remove('shf'); dust.classList.remove('on'); });
}
function takeoff() {
  if (!here || leaving) return;
  leaving = true; trip.forEach(clearTimeout); trip = []; stopDemo(); box.classList.remove('up');
  if (calm || !box.classList.contains('on')) home(); else lib.depart(home);
}
$('shfOff').onclick = takeoff;
$('shfPeek').onclick = () => { if (!lib) return; const up = box.classList.toggle('up'); lib.skip(); $('shfPeek').textContent = up ? 'See the library' : 'Open Shelfie'; stopDemo(); };
/* capture phase, so Folio's Escape handler does not act while we are on Mars */
addEventListener('keydown', e => { if (!here) return; e.stopImmediatePropagation(); if (e.key === 'Escape') takeoff(); }, true);

const btn = document.createElement('button');
btn.className = 'btn main'; btn.id = 'shfLand'; btn.textContent = 'Land on Shelfie'; btn.onclick = land;
document.querySelector('#panel .row').prepend(btn);
/* build this world ahead of time, once the rocket has parked here, so landing doesn't freeze */
let soon = 0;
const prepare = () => {
  if (lib || btn.hidden) return;
  if (window.solar.moving || window.solar.landed) { soon = setTimeout(prepare, 250); return; }
  lib = buildLibrary(); if (lib.warm) lib.warm();
};
const sync = () => { const has = $('title').textContent === 'Shelfie'; btn.hidden = !has; if (has) $('visit').hidden = true; clearTimeout(soon); if (has) soon = setTimeout(prepare, 500); };
new MutationObserver(sync).observe($('title'), { childList: true });
sync();
const other = solar.land;
solar.land = () => { if (!btn.hidden) land(); else if (other) other(); };
})();
