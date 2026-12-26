// Space ambience, rocket engine and the crackle of the sun. Muted until the icon is tapped.
(() => {
  const icon = on => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/>${on ? '<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>' : '<path d="m16 9 6 6M22 9l-6 6"/>'}</svg>`;
  const btn = document.createElement('button');
  btn.id = 'soundBtn';
  btn.className = 'btn';
  document.getElementById('app').append(btn);
  let ctx, master, on = false, thrust = 0, engine, hiss, fire, engineTone;
  const show = () => {
    btn.innerHTML = icon(on);
    btn.setAttribute('aria-label', on ? 'Mute sound' : 'Turn sound on');
    btn.setAttribute('aria-pressed', String(on));
  };
  show();

  // looped noise. 'brown' is a deep rumble, 'white' is a hiss, 'crackle' is random little pops
  function noise(kind, seconds) {
    const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0, pop = 0, amp = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      else if (kind === 'crackle') {
        if (pop <= 0 && Math.random() < 0.00015) { pop = 40 + Math.random() * 300; amp = Math.random() ** 2; }
        d[i] = pop-- > 0 ? w * amp * Math.min(1, pop / 60) : 0;
      } else d[i] = w;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true; src.start();
    return src;
  }
  function chain(source, type, freq, q) {
    const f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0;
    source.connect(f).connect(g).connect(master);
    return { f, g: g.gain };
  }
  function tone(freq, type, level) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = level;
    o.connect(g).connect(master); o.start();
    return { o, g: g.gain };
  }

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    // deep-space pad: two slightly detuned notes and a fifth above
    tone(110, 'sine', 0.018); tone(110.7, 'sine', 0.018); tone(164.8, 'sine', 0.009);
    engine = chain(noise('brown', 3), 'lowpass', 220, 0.8);
    hiss = chain(noise('white', 2), 'bandpass', 1800, 0.6);
    engineTone = tone(55, 'triangle', 0);
    // the sun: a soft roar plus crackles, faded by how close you are
    const sun = ctx.createGain(); sun.gain.value = 0; sun.connect(master);
    const burn = (src, type, freq, level) => {
      const f = ctx.createBiquadFilter(), g = ctx.createGain();
      f.type = type; f.frequency.value = freq; g.gain.value = level;
      src.connect(f).connect(g).connect(sun);
    };
    burn(noise('crackle', 5), 'bandpass', 1100, 0.07);
    burn(noise('brown', 4), 'bandpass', 420, 0.1);
    fire = sun.gain;
    setInterval(update, 50);
  }

  function update() {
    const s = window.solar || { thrust: 0, sun: 0 };
    thrust += (s.thrust - thrust) * (s.thrust > thrust ? 0.2 : 0.07);
    const t = ctx.currentTime, set = (param, v) => param.setTargetAtTime(v, t, 0.08);
    set(master.gain, on ? 1 : 0);
    set(engine.g, 0.012 + thrust * 0.15);
    set(engine.f.frequency, 180 + thrust * 800);
    set(hiss.g, thrust * thrust * 0.02);
    set(engineTone.g, thrust * 0.03);
    set(engineTone.o.frequency, 50 + thrust * 45);
    set(fire, s.sun);
  }

  btn.addEventListener('click', () => {
    if (!ctx) build();
    ctx.resume();
    on = !on;
    show();
  });
  document.addEventListener('visibilitychange', () => {
    if (ctx) document.hidden ? ctx.suspend() : ctx.resume();
  });
})();
