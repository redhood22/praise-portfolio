// Engine sound for the rocket. Off until the visitor turns it on.
(() => {
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.style.cssText = 'position:absolute;top:18px;left:18px;z-index:5';
  btn.textContent = 'Sound off';
  btn.setAttribute('aria-pressed', 'false');
  document.getElementById('app').append(btn);

  let ctx, gain, filter, on = false, thrust = 0, holdUntil = 0;

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    // two seconds of soft "brown" noise, looped
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      data[i] = last * 3.5;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    gain = ctx.createGain();
    gain.gain.value = 0;
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
    setInterval(update, 50);
  }

  function update() {
    const target = performance.now() < holdUntil ? 1 : 0;
    thrust += (target - thrust) * (target > thrust ? 0.15 : 0.06);
    const t = ctx.currentTime;
    gain.gain.setTargetAtTime(on ? 0.03 + thrust * 0.22 : 0, t, 0.08);
    filter.frequency.setTargetAtTime(220 + thrust * 700, t, 0.08);
  }

  // rev the engine for a moment
  const rev = ms => { holdUntil = Math.max(holdUntil, performance.now() + ms); };

  btn.addEventListener('click', () => {
    if (!ctx) build();
    ctx.resume();
    on = !on;
    btn.textContent = on ? 'Sound on' : 'Sound off';
    btn.setAttribute('aria-pressed', String(on));
    if (on) rev(600);
  });

  addEventListener('wheel', () => rev(250), { passive: true });
  addEventListener('touchmove', () => rev(250), { passive: true });
  addEventListener('keydown', e => { if (e.key.startsWith('Arrow')) rev(1800); });
  addEventListener('click', e => { if (e.target.closest('#next, #map button')) rev(2200); }, true);
  document.addEventListener('visibilitychange', () => {
    if (ctx) document.hidden ? ctx.suspend() : ctx.resume();
  });
})();
