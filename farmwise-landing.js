// Landing on Farmwise (Mercury): down through a warm morning haze onto a farm inside a crater, then the app on a phone.
(() => {
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap"><style>
body.fw :is(#panel,#bar,#topContact,#soundBtn){opacity:0!important;pointer-events:none}
#fwHaze{position:fixed;inset:0;z-index:31;pointer-events:none;opacity:0;transition:opacity .55s;background:radial-gradient(ellipse at 66% 30%,#fff6dc,transparent 55%),radial-gradient(ellipse at 25% 72%,#f0b873,transparent 60%),#e7b581}
#fwHaze.on{opacity:1}
#fw{position:fixed;inset:0;z-index:21;visibility:hidden;background:#2a1c10;overflow:hidden}
#fw.on{visibility:visible}
#fwWorld{position:absolute;inset:0;width:100%;height:100%;display:block}
#fwStage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));pointer-events:none}
#fwSlot{position:relative;flex:1;min-height:0;width:100%}
#fwPhone{position:absolute;left:50%;top:50%;width:417px;height:876px;margin:-438px 0 0 -209px;padding:12px;border-radius:68px;background:linear-gradient(135deg,#a89a82,#403a30 16%,#72695a 50%,#302b23 84%,#a89a82);box-shadow:inset 0 0 0 1.5px #d3c7ae,0 40px 90px rgba(40,20,0,.55);transform:translateY(130vh) scale(var(--s,1));transition:transform 1.15s cubic-bezier(.2,.85,.2,1);pointer-events:auto}
#fw.up #fwPhone{transform:scale(var(--s,1))}
#fwPhone>i{position:absolute;background:linear-gradient(#807560,#474035);width:4px;border-radius:3px}
#fwGlass{position:relative;width:393px;height:852px;border-radius:56px;overflow:hidden;box-shadow:0 0 0 5px #000;background:#FFFBF5;color:#000}
#fwStatus{height:47px;display:flex;justify-content:space-between;align-items:center;padding:4px 32px 0 44px;font:600 16px system-ui,-apple-system,sans-serif}
#fwIsland{position:absolute;left:50%;top:10px;width:120px;height:33px;margin-left:-60px;border-radius:20px;background:#000}
#fwView{width:393px;height:805px}
#fwBar{position:absolute;bottom:7px;left:50%;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#000;pointer-events:none}
#fwSide{display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:auto}
#fwSide .row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
@media(max-width:760px){#fwSide .row{gap:6px}#fwSide .btn{padding:10px 13px;font-size:13px}}
@media(min-width:761px){#fwSide{position:absolute;right:28px;bottom:24px;align-items:flex-end}}
@media(prefers-reduced-motion:reduce){#fwPhone{transition:none}}
</style>`);

const box = document.createElement('div'); box.id = 'fw';
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Inside planet Farmwise');
box.innerHTML = `<canvas id="fwWorld"></canvas><div id="fwStage">
 <div id="fwSlot"><div id="fwPhone">
  <i style="left:-4px;top:150px;height:34px"></i><i style="left:-4px;top:215px;height:66px"></i><i style="left:-4px;top:296px;height:66px"></i><i style="right:-4px;top:250px;height:104px"></i>
  <div id="fwGlass">
   <div id="fwStatus"><span>9:41</span><svg width="72" height="14" viewBox="0 0 72 14" fill="#000" aria-hidden="true"><path d="M0 9h3v4H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z"/><path d="M33 3c3 0 6 1 8 3l-2 2c-3-3-9-3-12 0l-2-2c2-2 5-3 8-3zm0 5c1.5 0 3 .6 4 1.6L33 13l-4-3.4c1-1 2.5-1.6 4-1.6z"/><rect x="47" y="1" width="21" height="12" rx="3.5" fill="none" stroke="#000" opacity=".5"/><rect x="49" y="3" width="17" height="8" rx="2"/></svg></div>
   <div id="fwIsland"></div><div id="fwView"></div><div id="fwBar"></div>
  </div></div></div>
 <div id="fwSide"><div class="row"><a class="btn main" style="--c:#FAC775" href="https://farmwisee.vercel.app/" target="_blank" rel="noopener">Visit Farmwise</a><button class="btn" id="fwPeek">See the farm</button><button class="btn" id="fwOff">Take off</button></div></div>
</div>`;
const haze = document.createElement('div'); haze.id = 'fwHaze';
document.body.append(box, haze);

/* ---------- the phone: Farmwise, as exported from the real app ---------- */
const svg = (d, n = 20, w = 1.8) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON = {
  menu: 'M4 6h16M4 12h16M4 18h16', close: 'M6 6l12 12M18 6L6 18',
  sprout: 'M12 21v-9M12 12c0-4-3-6-8-6 0 4 3 7 8 6zM12 12c0-4 3-6 8-6 0 4-3 7-8 6z',
  sunrise: 'M4 16h2M18 16h2M7 16a5 5 0 0 1 10 0M3 20h18M12 5v2.5M5.5 9.5L7 11M18.5 9.5L17 11',
  notes: 'M5 5h14v15H5zM9 3v4M15 3v4M9 11h6M9 15h4', clip: 'M9 4H7v17h10V4h-2M9 2.5h6v3.5H9z',
  shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', shieldOk: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
  ok: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 12.2l2.3 2.3 4.5-4.6', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.1' };
const NAV = `<nav class="nav"><button class="logo" data-go="home">Farm<span>Wise</span></button><button class="menu" aria-label="Open menu">${svg(ICON.menu, 18, 2.2)}</button></nav>
<div class="drop-menu" hidden>${[['sunrise', 'Weather', 'data-go="weather"'], ['shield', 'How it works', 'data-jump="how"'], ['info', 'FAQ', 'data-jump="faq"'], ['clip', 'Practices', 'data-go="practices"']].map(m => `<button class="mi" ${m[2]}>${svg(ICON[m[0]], 17, 1.7)}<span>${m[1]}</span></button>`).join('')}<hr><button class="start" data-go="upload">Get Started Now</button></div>`;
const OFFERS = [['sprout', 'green', 'Disease Detection', 'Snap a photo of your crop and get an instant AI-powered diagnosis with treatment advice.', 'upload'],
  ['sunrise', '', 'Weather Forecast', 'Hyperlocal daily and weekly forecasts tailored to your farm location anywhere in the world.', 'weather'],
  ['notes', '', 'Best Practices', 'Locally curated farming guides for maize, tomato, pepper, potato and more.', 'practices']];
const STEPS = [['Upload photo', 'Snap a photo of your leaf or pick your location. No registration required for quick tools.'],
  ['AI Analysis', 'Our specialized models analyze the visual patterns and environmental data in real-time.'],
  ['Get results', 'Receive actionable treatment plans or farming tips tailored to your specific situation.']];
const FAQ = [['Is FarmWise free to use?', 'Yes, FarmWise is free to use.'], ['Which crops does disease detection support?', 'Maize, tomato, pepper, potato and groundnut.'],
  ['Does it work without internet?', 'Open the full app to read this answer.'], ['How accurate is the disease detection?', 'Open the full app to read this answer.'],
  ['Can I use it outside Nigeria?', 'Yes, FarmWise works globally.']];
const BACK = '<button class="back" data-go="home">‹ &nbsp; Back to home</button>';
const HEAD = `${BACK}<h1 class="t">Crop Disease Detection</h1><p class="intro">Upload or snap a photo of your crop leaf for an instant AI diagnosis</p>`;
const CROPS = ['🌽 Maize', '🍅 Tomato', '🫑 Pepper', '🥔 Potato', '🥜 Groundnut'];
const SCREENS = {
  home: () => `<main><div class="hero">
<div class="badge"><i></i>Smart farming for every farmer, everywhere</div>
<h1>Spot Crop Disease<br><em>Before It Spreads.</em></h1>
<p class="copy">Upload a photo of any leaf and get an instant AI diagnosis, with treatment steps built for Nigerian farms. Plus real-time weather and farming guidance, all in one place.</p>
<button class="primary" data-go="upload">Detect a Disease Now ↓</button>
<section class="hub"><h2>Try it out <em>here</em></h2><div class="quick"><div class="tabs"><button class="on" data-tab="0">Diagnose Crop</button><button data-tab="1">Check Weather</button></div>
<div class="upbox"><div class="cam">📷</div><h3>Diagnose your crop</h3><p>Pick a tool below to begin</p><div class="acts"><button class="dk" data-go="upload">↑ Upload Photo</button><button class="lt" data-go="upload">◎ Snap Photo</button></div></div></div></section></div>
<section class="how" data-sec="how"><p class="eb">How it works</p><h2>From field to insight<br>in seconds.</h2>${STEPS.map((x, i) => `<div class="step"><b>0${i + 1}</b><div><h3>${x[0]}</h3><p>${x[1]}</p></div></div>`).join('')}</section>
<section class="offers" data-sec="offers"><p class="eb">What FarmWise offers</p><h2>Everything your farm<br>needs</h2>${OFFERS.map(x => `<button class="offer" data-go="${x[4]}"><i class="${x[1]}">${svg(ICON[x[0]], 24)}</i><h3>${x[2]}</h3><p>${x[3]}</p><u></u></button>`).join('')}</section>
<section class="faq" data-sec="faq"><p class="eb">FAQ</p><h2>Questions we get a<br>lot</h2>${FAQ.map(x => `<div class="qa"><button data-faq><span>${x[0]}</span><i>+</i></button><p hidden>${x[1]}</p></div>`).join('')}</section>
<section class="cta" data-sec="cta"><p class="eb">Ready to start?</p><h2>Start farming smarter<br><em>today</em></h2><p class="sub">Join farmers already using FarmWise for better harvests, healthier crops, and smarter decisions.</p>
<button class="free" data-go="upload">Get Started Free</button><div class="perks">${[['shield', 'Free to use'], ['shieldOk', 'AI-powered insights'], ['ok', 'Works globally']].map(x => `<span><i>${svg(ICON[x[0]], 18)}</i>${x[1]}</span>`).join('')}</div></section>
<footer data-sec="foot"><div class="fl">Farm<span>Wise</span></div><p>Building the future of digital agriculture for the modern small-scale farmer. Easy to use, everywhere you go.</p>
<h4>Explorer</h4><button data-jump="how">How it works</button><button data-go="weather">Weather Forecast</button><button data-go="upload">Disease Detection</button>
<h4>Support</h4><button data-jump="faq">FAQ</button><button data-live>Email Us</button><p class="note" aria-live="polite"></p>
<hr><small>© 2026 FarmWise Agriculture Hub</small><small class="legal"><span>Privacy Policy</span><span>Terms of Use</span></small></footer></main>`,
  upload: () => `<main class="page">${HEAD}
<section class="sec"><div class="st"><span class="num">01</span><h2>Select your crop</h2></div><div class="chips">${CROPS.map((c, i) => `<button class="${i ? '' : 'on'}" data-chip>${c}</button>`).join('')}</div></section>
<section class="sec"><div class="st"><span class="num">02</span><h2>Provide a photo</h2></div><div class="toggle"><button class="on" data-chip>↑ &nbsp; Upload</button><button data-chip>▣ &nbsp; Camera</button></div>
<div class="zone"><div class="sprout">🌿</div><h3>Drop your photo here</h3><p>or click to browse — JPG, PNG, WEBP supported</p><button class="pill" data-analyse>↑ &nbsp; Upload Photo</button></div></section></main>`,
  loading: () => `<main class="page">${HEAD}<div class="picked"><img src="farmwise/leaf.jpg" alt="Maize leaf"><div><strong>Selected crop: Maize</strong><p>Photo ready for analysis</p></div></div>
<div class="wait"><div class="spin"></div><h2>Analysing your crop…</h2><p>Checking leaf patterns and disease markers</p><div class="pulse">•••</div></div></main>`,
  result: () => `<main class="page">${BACK}<div class="st"><span class="num">03</span><h2 class="big">Diagnosis Results</h2></div>
<div class="status"><b>!</b><div><h2>Common Rust</h2><p>Confidence: 94% · Maize</p></div></div>
<div class="card"><h3>What we found</h3><p>Small reddish-brown pustules are present on the leaf surface. These symptoms are consistent with maize common rust and may spread rapidly in humid conditions.</p></div>
<div class="urgent"><i></i>Act within 7 days</div>
<div class="card"><h3>🌿 &nbsp;Treatment Steps</h3><ul><li>Remove severely infected leaves and dispose of them away from the field.</li><li>Apply a suitable rust fungicide according to the product label.</li><li>Improve airflow by maintaining recommended plant spacing.</li></ul></div>
<div class="card"><h3>◆ &nbsp;Prevention Tip</h3><p>Use resistant maize varieties and rotate fields where possible. Inspect leaves weekly during wet weather.</p></div>
<button class="again" data-go="upload">↻ &nbsp; Analyse Another Photo</button></main>`,
  weather: () => `<main class="page">${BACK}<h1 class="t">Weather Forecast</h1><p class="intro">Hyperlocal forecasts tailored for your farm</p>
<form class="search"><input placeholder="Search any city, town or village..." aria-label="Search a place"><button class="pill">Search</button></form><p class="note" aria-live="polite"></p>
<section class="now"><div class="wh"><div><small>Current weather</small><h2>Kano, Nigeria</h2><p>Clear sky</p></div><div class="bigsun">☀️</div></div><div class="temp">32<sup>°C</sup></div>
<div class="metrics">${[['Feels like', '34°C'], ['Humidity', '40%'], ['Wind', '10 km/h'], ['Max today', '34°C']].map(m => `<div><small>${m[0]}</small><strong>${m[1]}</strong></div>`).join('')}</div></section>
<section class="tips"><h3>🌿 AI Farming Tips</h3><ul><li>Check soil moisture before watering today.</li><li>Avoid spraying pesticides if rain is likely.</li><li>Keep drainage channels clear.</li></ul></section>
<section class="fore"><small>5-day forecast</small>${[['Tue', '☀️', 'Clear sky', '34° / 21°'], ['Wed', '⛅', 'Partly cloudy', '33° / 22°'], ['Thu', '🌧️', 'Rain showers', '29° / 20°'], ['Fri', '☀️', 'Sunny', '35° / 22°']].map(d => `<div class="day"><b>${d[0]}</b><span>${d[1]}</span><span>${d[2]}</span><strong>${d[3]}</strong></div>`).join('')}</section></main>`,
  practices: () => `<main class="page">${BACK}<h1 class="t">Farming Best Practices</h1><p class="intro">Locally curated growing guides + AI advisor for your crops</p>
<div class="crtabs">${CROPS.map((c, i) => `<button class="${i ? '' : 'on'}" data-live>${c}</button>`).join('')}</div>
<div class="side"><div class="stitle">🌽 Maize Guide</div><div class="sections"><button data-live>🌱 Planting</button><button class="on">🪱 Soil &amp; Prep</button><button data-live>📏 Spacing</button><button data-live>💧 Watering</button></div></div>
<section class="guide"><div class="gh"><i>🪱</i><div><small>Maize · 2 of 6</small><h2>Soil &amp; Land Prep</h2></div></div><div class="gb"><p>Maize loves rich soil that doesn't hold too much water—loamy soil is perfect. Before you plant, dig down about 30cm to loosen the earth. It is also a great idea to mix in organic compost a couple of weeks early to give the soil a natural nutrient boost.</p>
<div class="pn"><button data-live>← Previous</button><div class="dots"><i></i><i></i><i></i><i></i><i></i><i></i></div><button class="next" data-live>Next →</button></div></div></section>
<p class="note" aria-live="polite"></p>
<section class="chat"><h3>Ask the FarmWise Advisor</h3><button class="q" data-live>When should I plant maize?</button><button class="q" data-live>How much fertilizer?</button><form><input placeholder="Ask about Maize farming…" aria-label="Ask about maize"><button aria-label="Send">↑</button></form></section></main>`
};
const CSS = `<style>
:host{display:block;width:393px;height:805px}*{box-sizing:border-box;margin:0;padding:0}
.pg{position:relative;width:393px;height:805px;overflow-y:auto;scrollbar-width:none;background:#FFFBF5;color:#412402;font-family:'Geist',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
main{animation:in .32s ease both}@keyframes in{from{opacity:0;transform:translateY(12px)}}
button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;transition:transform .15s,background .2s}button.tap{transform:scale(.94)}
.page{padding:18px 24px 48px}.back{font-size:13px;color:#854F0B;margin-bottom:22px;display:block}.t{font-size:28px;margin-bottom:6px}.intro{font-size:14px;line-height:1.5;color:#854F0B;margin-bottom:28px}
.wrap{position:relative;width:393px;height:805px;overflow:hidden;font-family:'Geist',system-ui,sans-serif;color:#412402}
.nav{position:absolute;top:12px;left:20px;right:20px;height:53px;border-radius:30px;background:#FAEFDC;border:1px solid #FBD79C;box-shadow:0 10px 28px rgba(186,117,23,.09);display:flex;align-items:center;justify-content:space-between;padding:0 15px 0 24px;z-index:4}
.logo{font-size:16.5px;font-weight:600;letter-spacing:-.3px}.logo span{color:#BA7517}.menu{width:36px;height:36px;border-radius:50%;background:#FBE4BF;display:grid;place-items:center}
.drop-menu{position:absolute;top:73px;left:20px;right:20px;z-index:5;background:rgba(255,250,242,.74);-webkit-backdrop-filter:blur(26px);backdrop-filter:blur(26px);border:1px solid #FBD79C;border-radius:24px;padding:14px 16px 16px;box-shadow:0 18px 44px rgba(65,36,2,.16);animation:drop .24s ease both}.drop-menu[hidden]{display:none}@keyframes drop{from{opacity:0;transform:translateY(-10px) scale(.98)}}
.mi{display:flex;align-items:center;gap:12px;width:100%;height:48px;padding:0 16px;border-radius:14px;color:#854F0B;font-size:14px}.mi svg{opacity:.65}.mi:active{background:#FAEEDA}
.drop-menu hr{border:0;border-top:1px solid #FBE4BF;margin:10px 0 12px}.start{display:block;width:100%;height:44px;border-radius:16px;background:#412402;color:#FAEEDA;font-size:14px;font-weight:600}
.hero{padding:96px 24px 48px;text-align:center;overflow:hidden;background:linear-gradient(160deg,#FFFBF5,#FFF7EC 40%,#FFFBF5)}
.badge{display:inline-flex;align-items:center;gap:8px;height:27px;padding:0 16px;border:1px solid #FCE8C6;background:rgba(255,255,255,.65);border-radius:20px;font-size:9.2px;font-weight:600;letter-spacing:.35px;text-transform:uppercase;color:#633806;box-shadow:0 1px 4px rgba(186,117,23,.08)}.badge i{width:6px;height:6px;border-radius:50%;background:#BA7517}
.hero h1{font-size:48px;font-weight:500;line-height:53px;letter-spacing:-1.3px;margin:18px 0 28px}em{color:#BA7517;font-style:italic;font-weight:500}
.copy{font-size:16px;line-height:26px;color:#92601F;margin:0 -2px 48px}.primary{width:284px;height:64px;border-radius:999px;background:#412402;color:#fff;font-weight:600;font-size:16px;box-shadow:0 18px 34px rgba(65,36,2,.18)}
.hub{margin-top:170px;text-align:left}.hub h2{text-align:center;font-size:30px;font-weight:500;letter-spacing:-.6px;margin-bottom:26px}.quick{background:rgba(255,255,255,.72);border:1px solid rgba(250,199,117,.4);border-radius:26px;padding:14px;box-shadow:0 12px 32px rgba(65,36,2,.05)}
.tabs{display:flex;background:#F5EDD8;border-radius:22px;padding:5px}.tabs button{flex:1;border-radius:18px;padding:11px 4px;color:#854F0B;font-size:12px;font-weight:600}.tabs .on{background:#412402;color:#FAEEDA}
.upbox{border:2px dashed #D4B896;border-radius:22px;margin-top:16px;padding:22px 14px;text-align:center}.cam{width:54px;height:54px;margin:0 auto 12px;border-radius:16px;background:#FAEEDA;display:flex;align-items:center;justify-content:center;font-size:24px}.upbox h3{font-size:18px;font-weight:600;margin-bottom:6px}.upbox p{font-size:12px;color:#854F0B}
.acts{display:flex;gap:8px;margin-top:16px}.acts button{flex:1;border-radius:12px;padding:12px 5px;font-size:12px;font-weight:600}.dk{background:#412402;color:#fff}.lt{background:#fff;border:1px solid #F0E6D0}
.eb{font-size:12px;font-weight:600;letter-spacing:.13em;text-transform:uppercase;color:#BA7517;text-align:center}
.how{background:#fff;padding:128px 24px}.how .eb{text-align:left;letter-spacing:.34em}.how h2{font-size:31px;font-weight:500;line-height:34px;letter-spacing:-.4px;margin:24px 0 44px}
.step{display:flex;gap:17px;margin-top:38px}.step b{font-size:24px;font-weight:400;line-height:28px;color:#FAC775}.step h3{font-size:17px;font-weight:600;line-height:24px;margin-bottom:8px}.step p{font-size:13.6px;line-height:22.7px;color:#92601F}
.offers{background:#FFF9F1;padding:128px 24px}.offers h2,.faq h2,.cta h2{text-align:center;font-size:35px;font-weight:500;line-height:40px;letter-spacing:-.8px;margin-top:22px}.offers h2{margin-bottom:64px}
.offer{display:block;width:100%;text-align:left;background:#fff;border:1px solid #FEF5E6;border-radius:40px;padding:40px;box-shadow:0 14px 34px rgba(186,117,23,.07)}.offer+.offer{margin-top:33px}.offer i{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:#FAEEDA;color:#BA7517}.offer i.green{background:#EAF3DE;color:#3B6D11}
.offer h3{font-size:20px;font-weight:600;margin:28px 0 14px}.offer p{font-size:13.8px;line-height:22.7px;color:#92601F}.offer u{display:block;width:24px;height:2px;background:#FAC775;margin-top:30px}
.faq{background:#fff;padding:124px 24px 78px}.faq h2{margin-bottom:64px}.qa{background:#FFFCF5;border:1px solid #FCEBD0;border-radius:16px;margin-top:16px}
.qa button{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;text-align:left;padding:26px 24px;font-size:16px;font-weight:600;line-height:24px}.qa button i{font-style:normal;font-weight:400;font-size:24px;color:#BA7517;transition:transform .2s}.qa.open i{transform:rotate(45deg)}.qa p{padding:0 24px 24px;font-size:13.8px;line-height:22px;color:#92601F}
.cta{background:linear-gradient(#FFFCF5,#FFF8F0);border-top:1px solid #FCF0DC;padding:82px 20px 80px;text-align:center}.cta .eb{font-size:10px;letter-spacing:.3em}.cta h2 em{display:inline-block;margin-top:6px;font-size:32px}
.sub{font-size:13.8px;line-height:22.7px;color:#92601F;margin:28px 6px 0}.free{margin-top:32px;width:207px;height:60px;border-radius:999px;background:#412402;color:#FAEEDA;font-size:14px;font-weight:600;box-shadow:0 18px 34px rgba(65,36,2,.16)}
.perks{display:flex;flex-wrap:wrap;justify-content:center;gap:38px 40px;margin-top:66px}.perks span{display:flex;align-items:center;gap:11px;font-size:13.8px;font-weight:500;color:#854F0B}.perks i{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#FBEFDC;border:1px solid #FBDDA8;color:#BA7517}
footer{background:#412402;padding:84px 24px 80px;text-align:center}.fl{font-size:24px;font-weight:700;letter-spacing:-.6px;color:#FAEEDA}.fl span{color:#FAC775}footer p{font-size:13.8px;line-height:22.7px;color:#B08445;margin:30px 14px 0}
footer h4{font-size:12px;font-weight:700;letter-spacing:.34em;text-transform:uppercase;color:#FAC775;margin:58px 0 24px}footer button{display:block;margin:0 auto;padding:7px 0;color:#CBB491;font-size:12.5px;line-height:18px}
footer .note{margin:0;color:#FAC775;font-size:12px}footer hr{border:0;border-top:1px solid rgba(250,199,117,.08);margin:72px 0 32px}footer small{display:block;font-size:9px;letter-spacing:.34em;text-transform:uppercase;color:#80633C}.legal{display:flex;justify-content:center;gap:32px;margin-top:20px}
.sec{margin-bottom:32px}.st{display:flex;align-items:center;gap:12px;margin-bottom:16px}.num{font-size:22px;color:#FAC775;font-weight:300}.st h2{font-size:18px}.st .big{font-size:20px}
.chips{display:flex;flex-wrap:wrap;gap:8px}.chips button{border:1px solid #E8D5B0;background:#fff;color:#633806;border-radius:999px;padding:9px 15px;font-size:12px}.chips .on{background:#BA7517;color:#fff;border-color:#BA7517}
.toggle{display:inline-flex;background:#F5EDD8;border-radius:999px;padding:3px;margin-bottom:16px}.toggle button{border-radius:999px;padding:9px 22px;color:#854F0B;font-size:12px}.toggle .on{background:#412402;color:#FFFBF5}
.zone{border:1.5px dashed #D4B896;border-radius:16px;padding:32px 20px;text-align:center;background:rgba(250,238,218,.2)}.sprout{font-size:34px;margin-bottom:10px}.zone h3{font-size:15px;margin-bottom:6px}.zone p{font-size:12px;color:#854F0B;margin-bottom:18px}
.pill{border-radius:999px;background:#412402;color:#FAEEDA;padding:13px 26px;font-size:13px;font-weight:700}
.note{font-size:12px;color:#BA7517;font-weight:700;text-align:center;margin:8px 0;min-height:15px}
.picked{display:flex;align-items:center;gap:14px;border:1px solid #E8D5B0;background:#fff;border-radius:16px;padding:10px;margin-bottom:24px}.picked img{width:74px;height:74px;border-radius:12px;object-fit:cover}.picked strong{font-size:14px}.picked p{font-size:12px;color:#854F0B;margin-top:5px}
.wait{height:390px;border:1px solid #FAEEDA;border-radius:20px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.spin{width:48px;height:48px;border:4px solid #FAEEDA;border-top-color:#BA7517;border-radius:50%;animation:sp 1s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}.wait h2{font-size:18px;margin:22px 0 8px}.wait p{font-size:13px;color:#854F0B}.pulse{margin-top:18px;color:#BA7517;letter-spacing:5px;animation:pu 1.4s ease-in-out infinite}@keyframes pu{50%{opacity:.3}}
.status{margin-top:4px;border-radius:16px;padding:16px 18px;background:#FFFBEB;border:1px solid #FCD34D;display:flex;align-items:center;gap:12px}.status b{width:38px;height:38px;border-radius:50%;background:#F59E0B;color:#fff;display:flex;align-items:center;justify-content:center}.status h2{font-size:17px;margin-bottom:5px}.status p{font-size:12px;color:#854F0B}
.card{background:#fff;border:1px solid #FAEEDA;border-radius:16px;margin-top:14px;padding:18px;animation:in .35s ease both}.card h3{font-size:15px;margin-bottom:10px}.card p,.card li{font-size:13px;line-height:1.65}.card ul{padding-left:18px}
.urgent{display:inline-flex;align-items:center;gap:7px;border-radius:999px;background:#FEF3C7;padding:7px 13px;margin-top:14px;font-size:12px;font-weight:700;color:#92400E}.urgent i{width:7px;height:7px;border-radius:50%;background:#F59E0B}
.again{display:block;margin:18px auto 0;border:1px solid #E8D5B0;border-radius:999px;background:#fff;padding:11px 24px;font-size:13px;font-weight:700}
.search{display:flex;gap:6px}.search input{flex:1;min-width:0;border:1px solid rgba(250,199,117,.5);border-radius:999px;background:#fff;height:43px;padding:0 14px;font-size:12px;color:#412402}.search .pill{padding:0 18px;font-size:12px}
.now{background:#fff;border:1px solid rgba(250,199,117,.4);border-radius:24px;padding:20px}.wh{display:flex;justify-content:space-between}.now small,.fore>small{font-size:9px;text-transform:uppercase;letter-spacing:1.5px;color:#854F0B}.wh h2{font-size:18px;margin:6px 0}.wh p{font-size:12px;color:#854F0B}.bigsun{font-size:44px}.temp{font-size:68px;line-height:.9;margin:18px 0}.temp sup{font-size:20px}
.metrics{display:grid;grid-template-columns:1fr 1fr;gap:8px}.metrics div{background:#FFFBF5;border-radius:12px;padding:10px}.metrics small{display:block;text-transform:none;letter-spacing:0;font-size:10px;margin-bottom:3px}.metrics strong{font-size:13px}
.tips{background:#FAEEDA;border:1px solid #FAC775;border-radius:16px;margin-top:12px;padding:14px}.tips h3{font-size:10px;color:#BA7517;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:8px}.tips ul{padding-left:18px}.tips li{font-size:12px;color:#633806;line-height:1.5;margin:6px 0}
.fore{background:#fff;border:1px solid rgba(250,199,117,.4);border-radius:20px;margin-top:12px;padding:16px}.day{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(250,199,117,.2);padding:9px 0;font-size:12px}.day:last-child{border:0}.day b{width:34px}.day span:nth-child(3){flex:1;text-align:center;color:#854F0B;font-size:11px}
.crtabs{display:flex;gap:6px;flex-wrap:wrap;margin:-6px 0 20px}.crtabs button{border:2px solid #E8D5B0;border-radius:999px;padding:7px 10px;font-size:11px;font-weight:700}.crtabs .on{background:#BA7517;border-color:#BA7517;color:#fff}
.side{background:#FAEEDA;border-radius:18px;padding:12px;margin-bottom:14px}.stitle{font-size:10px;font-weight:700;color:#BA7517;text-transform:uppercase;letter-spacing:1px;padding:3px 6px 9px}.sections{display:flex;gap:4px}.sections button{white-space:nowrap;border-radius:10px;padding:8px 7px;color:#854F0B;font-size:10px}.sections .on{background:#fff;color:#412402;box-shadow:0 2px 8px rgba(65,36,2,.08)}
.guide{background:#fff;border:1px solid #FAEEDA;border-radius:18px;overflow:hidden;box-shadow:0 4px 24px rgba(65,36,2,.07)}.gh{background:#FEF9ED;border-bottom:1px solid #FAEEDA;padding:15px 18px;display:flex;align-items:center;gap:10px}.gh i{width:44px;height:44px;border-radius:13px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;font-style:normal}.gh small{font-size:9px;color:#BA7517;text-transform:uppercase;font-weight:700}.gh h2{font-size:17px;margin-top:3px}
.gb{padding:18px}.gb p{font-size:13px;line-height:1.75;margin-bottom:18px}.pn{display:flex;justify-content:space-between;align-items:center;gap:8px}.pn button{border:2px solid #E8D5B0;border-radius:999px;background:#FAEEDA;padding:9px 12px;font-size:11px}.pn .next{border-color:#412402;background:#412402;color:#fff}.dots{display:flex;gap:4px}.dots i{width:6px;height:6px;border-radius:9px;background:#E8D5B0}.dots i:nth-child(2){width:16px;background:#BA7517}
.chat{margin-top:8px;border:1px solid #FAEEDA;border-radius:18px;background:#fff;padding:16px}.chat h3{font-size:15px;margin-bottom:12px}.q{border:1px solid #F5EDD8;border-radius:999px;padding:8px 10px;font-size:10px;color:#633806;margin:0 5px 5px 0}.chat form{margin-top:10px;border:1px solid #E8D5B0;border-radius:999px;padding:4px 4px 4px 12px;display:flex;gap:8px}.chat input{flex:1;min-width:0;border:0;background:none;font-size:11px;color:#412402}.chat form button{width:30px;height:30px;border-radius:50%;background:#412402;color:#fff}
</style>`;
const root = $('fwView').attachShadow({ mode: 'open' });
let timers = [];
const later = (ms, fn) => timers.push(setTimeout(fn, calm ? 0 : ms));
const stopDemo = () => { timers.forEach(clearTimeout); timers = []; };
const q = s => root.querySelector(s);
let shown = '', busy = 0;
function go(name) {
  clearTimeout(busy); shown = name;
  const pg = q('.pg'); pg.innerHTML = SCREENS[name](); pg.scrollTop = 0; q('.top').innerHTML = name === 'home' ? NAV : '';
}
const analyse = () => { go('loading'); busy = setTimeout(() => go('result'), 2600); };
const menu = open => { const m = q('.drop-menu'); if (!m) return; m.hidden = !open; q('.menu').innerHTML = svg(open ? ICON.close : ICON.menu, 18, 2.2); };
const jump = name => { if (shown !== 'home') go('home'); const el = q(`[data-sec=${name}]`); q('.pg').scrollTo({ top: el.offsetTop + (name === 'foot' ? 0 : 40), behavior: 'smooth' }); };
function reset() {
  clearTimeout(busy); root.innerHTML = CSS + '<div class="wrap"><div class="pg"></div><div class="top"></div></div>';
  const note = text => { const n = q('.note'); if (n) { n.textContent = text; n.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } };
  q('.wrap').onclick = e => {
    const b = e.target.closest('button'); if (!b) return menu(false);
    if (b.classList.contains('menu')) return menu(q('.drop-menu').hidden);
    menu(false);
    if (b.dataset.go) go(b.dataset.go);
    else if (b.dataset.jump) jump(b.dataset.jump);
    else if (b.hasAttribute('data-faq')) { const qa = b.parentNode; qa.querySelector('p').hidden = !qa.classList.toggle('open'); }
    else if (b.dataset.tab === '1') go('weather');
    else if (b.hasAttribute('data-chip')) [...b.parentNode.children].forEach(c => c.classList.toggle('on', c === b));
    else if (b.hasAttribute('data-analyse')) {
      if (q('.chips .on').textContent.includes('Maize')) analyse();
      else { let n = q('.note'); if (!n) { n = document.createElement('p'); n.className = 'note'; q('.zone').after(n); } note('This leaf is maize. Try other crops on the live app.'); }
    }
    else if (b.hasAttribute('data-live')) note('Open the full app to see more.');
  };
  q('.wrap').onsubmit = e => { e.preventDefault(); note('Open the full app to try this.'); };
  go('home');
}
/* plays through the three things Farmwise does, and stops the moment someone touches the screen */
function demo() {
  stopDemo(); reset(); if (calm) return;
  const scroll = y => q('.pg').scrollTo({ top: y, behavior: 'smooth' });
  const tap = s => { const el = q(s); if (el) { el.classList.add('tap'); setTimeout(() => el.classList.remove('tap'), 220); } };
  const run = () => {
    let at = 0; const then = (wait, fn) => later(at += wait, fn);
    then(2200, () => tap('.menu')); then(250, () => menu(true)); then(2600, () => menu(false));
    then(900, () => tap('.primary')); then(300, () => go('upload'));
    then(1700, () => scroll(240)); then(1100, () => tap('[data-analyse]')); then(300, analyse);
    then(5000, () => scroll(230)); then(2400, () => scroll(600));
    then(3000, () => go('weather')); then(2400, () => scroll(360)); then(2600, () => scroll(700));
    then(2800, () => go('practices')); then(2600, () => scroll(260)); then(3000, () => scroll(600));
    then(3200, () => go('home')); then(1200, () => jump('how')); then(2800, () => scroll(q('[data-sec=how]').offsetTop + 370));
    then(2600, () => jump('offers')); then(2600, () => scroll(q('[data-sec=offers]').offsetTop + 620));
    then(2800, () => jump('faq')); then(3000, () => jump('cta')); then(3000, () => jump('foot'));
    then(3200, () => { go('home'); run(); });
  };
  run();
}
$('fwGlass').addEventListener('pointerdown', stopDemo);
$('fwGlass').addEventListener('wheel', stopDemo, { passive: true });

/* ---------- the farm ---------- */
let lib = null, making = null;
function makeSome(ms) {
  making = making || makeFarm();
  const until = performance.now() + ms; let step;
  do step = making.next(); while (!step.done && performance.now() < until);
  if (step.done) lib = step.value;
  return step.done;
}
function buildFarm() { makeSome(Infinity); return lib; }
function* makeFarm() {
  let finish = null;
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), small = innerWidth <= 760;
  let seed = 41; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ren = new T.WebGLRenderer({ canvas: $('fwWorld'), antialias: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio, small ? 1.35 : 1.25));
  ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.08;
  /* the farm never moves, so its shadows are drawn once and kept */
  ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.shadowMap.autoUpdate = false; ren.shadowMap.needsUpdate = true;
  const scene = new T.Scene(); scene.fog = new T.FogExp2('#e9bd8e', .0056);
  const cam = new T.PerspectiveCamera(46, 1, .5, 700);
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 8; return t; };
  const std = (color, o) => new T.MeshStandardMaterial(Object.assign({ color, roughness: .75 }, o));
  const add = (p, geo, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); p.add(q); return q; };
  const solid = (p, geo, m, x, y, z) => { const q = add(p, geo, m, x, y, z); q.castShadow = q.receiveShadow = true; return q; };
  const B = (a, b, c) => new T.BoxGeometry(a, b, c), Cy = (a, b, h, n = 12) => new T.CylinderGeometry(a, b, h, n);

  /* morning sky, with the sun far bigger than it looks from Earth */
  const sunDir = V(small ? .15 : .58, .21, -1).normalize();
  scene.add(new T.Mesh(new T.SphereGeometry(450, 48, 24), new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false, uniforms: { s: { value: sunDir } },
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p;uniform vec3 s;void main(){vec3 d=normalize(p);
      vec3 c=mix(vec3(.914,.741,.557),vec3(.72,.74,.76),smoothstep(0.,.14,d.y));c=mix(c,vec3(.34,.52,.76),smoothstep(.1,.34,d.y));c=mix(c,vec3(.07,.14,.33),smoothstep(.34,.95,d.y));
      float k=max(dot(d,s),0.);c+=vec3(1.,.72,.36)*pow(k,14.)*.35+vec3(1.,.9,.65)*pow(k,220.)*.55;c=mix(c,vec3(1.,.97,.86),smoothstep(.99855,.99885,dot(d,s)));gl_FragColor=vec4(c,1.);}` })));

  scene.add(new T.HemisphereLight(0xdfe9ff, 0x7a5230, .62));
  const sun = new T.DirectionalLight(0xffe2b4, 1.25); sun.position.set(34, 30, 4); sun.target.position.set(0, 0, -14);
  sun.castShadow = true; sun.shadow.mapSize.set(small ? 768 : 1536, small ? 768 : 1536); sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
  Object.assign(sun.shadow.camera, { left: -38, right: 38, top: 34, bottom: -34, near: 1, far: 110 }); scene.add(sun, sun.target);
  const dot = tex(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const glow = (parent, color, size, x, y, z, op = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map: dot, color, opacity: op, transparent: true, depthWrite: false, blending: T.AdditiveBlending, fog: false })); s.scale.set(size, size, 1); s.position.set(x, y, z); parent.add(s); return s; };

  /* smooth random noise used to shape the land */
  const hash = (x, y, z = 0) => { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return n - Math.floor(n); };
  const fade = v => v * v * (3 - 2 * v), mix = (a, b, v) => a + (b - a) * v, sstep = (a, b, v) => fade(Math.max(0, Math.min(1, (v - a) / (b - a))));
  const noise = (x, y, z = 0) => {
    const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = fade(x - i), v = fade(y - j), w = fade(z - k);
    const layer = d => mix(mix(hash(i, j, k + d), hash(i + 1, j, k + d), u), mix(hash(i, j + 1, k + d), hash(i + 1, j + 1, k + d), u), v);
    return mix(layer(0), layer(1), w);
  };
  const fbm = (x, y, n = 4) => { let v = 0, a = .5; for (let o = 0; o < n; o++) { v += a * noise(x, y, o * 7); x *= 2.03; y *= 2.03; a *= .5; } return v; };

  const C = h => new T.Color(h), c = new T.Color();
  /* level farmland on the floor of a crater, with Mercury's grey rim all around */
  const height = (x, z) => {
    const d = Math.hypot(x, z + 12) + (fbm(x * .05, z * .05) - .5) * 22;
    const rim = sstep(64, 108, d), peaks = fbm(x * .045 + 4, z * .045);
    return rim * (5 + peaks * peaks * 30) + sstep(46, 70, d) * fbm(x * .1, z * .1) * 2.5;
  };
  const step = small ? 2.4 : 1.7, ground = new T.PlaneGeometry(440, 300, Math.round(440 / step), Math.round(300 / step));
  ground.rotateX(-Math.PI / 2); ground.translate(0, 0, -110);
  const gp = ground.attributes.position;
  for (let i = 0; i < gp.count; i++) { gp.setY(i, height(gp.getX(i), gp.getZ(i))); if (i % 300 === 299) yield; }
  ground.computeVertexNormals();
  yield;
  const gn = ground.attributes.normal, gcol = new Float32Array(gp.count * 3);
  const grass = C('#7c8f3a'), lush = C('#55752b'), dry = C('#bf9a55'), rockDark = C('#6a5c52'), rockLight = C('#b6a390');
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), y = gp.getY(i), z = gp.getZ(i), n = fbm(x * .11, z * .11);
    c.copy(grass).lerp(lush, sstep(.4, .65, fbm(x * .05 + 11, z * .05))).lerp(dry, sstep(.5, .72, n));
    const d = Math.hypot(x, z + 12);
    if (d > 44) { const rock = rockDark.clone().lerp(rockLight, sstep(.25, .75, fbm(x * .22, z * .22 + y * .35))); c.lerp(rock, sstep(46, 62, d + (n - .5) * 24)); if (y > 6) c.lerp(rockLight, sstep(.86, .98, gn.getY(i)) * .7); }
    c.toArray(gcol, i * 3);
    if (i % 300 === 299) yield;
  }
  ground.setAttribute('color', new T.BufferAttribute(gcol, 3));
  const grainTex = (base, a, b, n) => tex(256, 256, (x, w) => {
    x.fillStyle = base; x.fillRect(0, 0, w, w);
    for (let i = 0; i < n; i++) { x.fillStyle = rnd() < .5 ? a : b; const s = 1 + rnd() * 2.6; x.fillRect(rnd() * w, rnd() * w, s, s * (1 + rnd())); }
  });
  const speck = grainTex('#dcdcdc', 'rgba(90,90,90,.45)', 'rgba(255,255,255,.7)', 5000);
  speck.wrapS = speck.wrapT = T.RepeatWrapping; speck.repeat.set(60, 40);
  add(scene, ground, new T.MeshStandardMaterial({ vertexColors: true, map: speck, bumpMap: speck, bumpScale: .08, roughness: 1 })).receiveShadow = true;
  yield;

  /* ploughed plots: real ridges and furrows, rows running away to the horizon */
  const soil = grainTex('#9a6a40', 'rgba(60,34,16,.6)', 'rgba(205,160,110,.55)', 5200);
  soil.wrapS = soil.wrapT = T.RepeatWrapping;
  const ROW = 1.15;
  const plot = (x0, x1, z0, z1) => {
    const rows = Math.max(1, Math.round((x1 - x0) / ROW)), w = rows * ROW, d = z1 - z0;
    const g = new T.PlaneGeometry(w, d, rows * 6, 1); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, col = new Float32Array(p.count * 3), hi = C('#d9b48c'), lo = C('#8a6a52');
    for (let i = 0; i < p.count; i++) { const k = .5 - .5 * Math.cos((p.getX(i) + w / 2) / ROW * Math.PI * 2); p.setY(i, .02 + k * .2); c.copy(lo).lerp(hi, k).toArray(col, i * 3); }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals();
    const map = soil.clone(); map.repeat.set(w / 5, d / 5); map.needsUpdate = true;
    add(scene, g, new T.MeshStandardMaterial({ vertexColors: true, map, roughness: 1 }), x0 + w / 2, 0, z0 + d / 2).receiveShadow = true;
    return Array.from({ length: rows }, (_, i) => x0 + (i + .5) * ROW);
  };
  const PAD = small ? V(-3.6, .1, 6) : V(-5.4, .1, 9), SIGN = small ? V(2.1, 0, 4) : V(6.6, 0, 6);
  const clear = (x, z, r) => Math.hypot(x - PAD.x, z - PAD.z) > 3.4 + r && Math.hypot(x - SIGN.x, z - SIGN.z) > 2 + r;

  /* the plants, built leaf by leaf */
  const wind = { value: 0 };
  const plantMat = new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: .8, emissive: '#1d2a08' });
  plantMat.onBeforeCompile = sh => {
    sh.uniforms.uWind = wind;
    sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\n transformed.x += sin(uWind*1.7 + instanceMatrix[3][0]*.6 + instanceMatrix[3][2]*.35) * .035 * position.y * position.y;\n#endif');
  };
  const builder = () => {
    const pos = [], col = [];
    const tri = (a, b, c2, k) => { [a, b, c2].forEach(p => { pos.push(p[0], p[1], p[2]); col.push(k.r, k.g, k.b); }); };
    const quad = (a, b, c2, d, k, k2 = k) => { tri(a, b, c2, k); tri(a, c2, d, k2); };
    return { tri, quad,
      /* a leaf that arches up and out, then droops */
      leaf(x, y, z, a, len, wid, rise, colour, fold = .25, segs = 4) {
        const dx = Math.cos(a), dz = Math.sin(a), at = u => [x + dx * len * u, y + rise * Math.sin(u * 2.5) - u * u * len * .22, z + dz * len * u];
        for (let s = 0; s < segs; s++) {
          const u = s / segs, v = (s + 1) / segs, p = at(u), n = at(v), w0 = wid * Math.sin(.35 + u * 2.75), w1 = wid * Math.sin(.35 + v * 2.75), k = colour.clone().multiplyScalar(.82 + u * .4);
          quad([p[0] - dz * w0, p[1] + w0 * fold, p[2] + dx * w0], [p[0], p[1], p[2]], [n[0], n[1], n[2]], [n[0] - dz * w1, n[1] + w1 * fold, n[2] + dx * w1], k);
          quad([p[0], p[1], p[2]], [p[0] + dz * w0, p[1] + w0 * fold, p[2] - dx * w0], [n[0] + dz * w1, n[1] + w1 * fold, n[2] - dx * w1], [n[0], n[1], n[2]], k.clone().multiplyScalar(1.14));
        }
      },
      stem(x, y, z, h, r, colour) { for (let i = 0; i < 5; i++) { const a = i * 1.2566, b = a + 1.2566; quad([x + Math.cos(a) * r, y, z + Math.sin(a) * r], [x + Math.cos(b) * r, y, z + Math.sin(b) * r], [x + Math.cos(b) * r * .5, y + h, z + Math.sin(b) * r * .5], [x + Math.cos(a) * r * .5, y + h, z + Math.sin(a) * r * .5], colour); } },
      done() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; }
    };
  };
  const maize = () => {
    const b = builder(), green = C('#5f9a2c'), stalk = C('#8aa23e'), h = 1.7 + rnd() * .3;
    b.stem(0, 0, 0, h, .055, stalk);
    for (let i = 0; i < 9; i++) b.leaf(0, .18 + i * h * .092, 0, i * 2.4 + rnd(), .55 + rnd() * .35 - i * .015, .075, .24 + rnd() * .2, green);
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + rnd(); b.leaf(0, h - .04, 0, a, .22, .016, .34, C('#e3c373'), 0, 2); }
    for (let i = 0; i < 2; i++) { const a = rnd() * 6.3, y = h * (.42 + i * .17), x = Math.cos(a) * .07, z = Math.sin(a) * .07; b.stem(x, y, z, .3, .075, C('#c9c25a')); b.leaf(x, y + .28, z, a, .14, .02, .06, C('#d8a85a'), 0, 2); }
    return b.done();
  };
  const bush = (fruit, big) => {
    const b = builder(), green = C(big ? '#4c8a2a' : '#6a9c30');
    for (let i = 0; i < (big ? 22 : 16); i++) { const y = big ? .1 + rnd() * .5 : .04 + rnd() * .16; b.leaf(0, y, 0, i * 2.4 + rnd(), .2 + rnd() * .24, .075, .1 + rnd() * .14, green); }
    if (big) b.stem(0, 0, 0, .62, .03, C('#6f8b34'));
    if (fruit) for (let i = 0; i < 7; i++) {   /* small faceted fruit */
      const a = rnd() * 6.3, d = .12 + rnd() * .22, x = Math.cos(a) * d, y = .2 + rnd() * .34, z = Math.sin(a) * d, r = .075, k = C(fruit);
      const pts = [[x + r, y, z], [x, y, z + r], [x - r, y, z], [x, y, z - r]];
      pts.forEach((p, j) => { const n = pts[(j + 1) % 4]; b.tri(p, [x, y + r, z], n, k.clone().multiplyScalar(1.15)); b.tri(p, n, [x, y - r, z], k.clone().multiplyScalar(.75)); });
    }
    return b.done();
  };
  const o = new T.Object3D(), tint = new T.Color();
  const sow = (geo, spots, lo, hi) => {
    const m = new T.InstancedMesh(geo, plantMat, spots.length);
    spots.forEach(([x, z], i) => {
      o.position.set(x + (rnd() - .5) * .16, .2, z + (rnd() - .5) * .2); o.rotation.set(0, rnd() * 6.3, 0); o.scale.setScalar(lo + rnd() * (hi - lo)); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      const k = .86 + rnd() * .28; m.setColorAt(i, tint.setRGB(k, k, k * (.9 + rnd() * .2)));
    });
    m.frustumCulled = false; m.receiveShadow = true; m.castShadow = !small; scene.add(m); return m;
  };
  const along = (xs, z0, z1, gap, farGap) => { const out = []; xs.forEach(x => { for (let z = z1 - .4; z > z0 + .3; z -= z > -14 ? gap : farGap) if (clear(x, z, 0)) out.push([x, z]); }); return out; };

  const wide = small ? 22 : 33;
  const leftRows = plot(-wide, small ? -6.6 : -9.5, -40, 9), rightRows = plot(small ? 6.6 : 10.5, wide, -40, 9);
  const maizeSpots = [...along(leftRows, -40, 9, small ? 1.15 : .95, small ? 2.3 : 1.55), ...along(rightRows, -40, 9, small ? 1.15 : .95, small ? 2.3 : 1.55)];
  for (let v = 0; v < 3; v++) { sow(maize(), maizeSpots.filter((_, i) => i % 3 === v), .82, 1.14); yield; }
  const tomRows = plot(small ? -5.9 : -8.6, -2.5, -24, small ? 1.5 : 3);
  sow(bush('#d6331f', true), along(tomRows, -24, small ? 1.5 : 3, .95, 1.2), .8, 1.1); yield;
  const nutRows = plot(2.5, small ? 5.9 : 9.4, -24, small ? 0 : 1);
  sow(bush(null, false), along(nutRows.filter((_, i) => i % 2 === 0), -24, 1, .62, .9), .9, 1.25);
  sow(bush('#e8a020', true), along(nutRows.filter((_, i) => i % 2), -24, 1, .95, 1.2), .75, 1.05); yield;

  /* the dirt track up the middle to the barn */
  const path = add(scene, new T.PlaneGeometry(4.2, 66), new T.MeshStandardMaterial({ color: '#c99a66', map: (() => { const m = soil.clone(); m.repeat.set(1, 14); m.needsUpdate = true; return m; })(), roughness: 1 }), 0, .03, -7);
  path.rotation.x = -Math.PI / 2; path.receiveShadow = true;
  /* grass tufts, stones and little flowers near the camera */
  const tuftGeo = (() => { const b = builder(); for (let i = 0; i < 9; i++) b.leaf((rnd() - .5) * .16, 0, (rnd() - .5) * .16, rnd() * 6.3, .14 + rnd() * .2, .018, .16 + rnd() * .22, C(rnd() < .35 ? '#c2a653' : '#779a34'), 0); return b.done(); })();
  const tufts = []; for (let i = 0; tufts.length < (small ? 170 : 380) && i < 4000; i++) { const x = (rnd() - .5) * (small ? 30 : 56), z = 3 + rnd() * 17; if (clear(x, z, -1.2)) tufts.push([x, z]); }
  sow(tuftGeo, tufts, .7, 1.5).position.y = -.2;
  const petals = (() => { const b = builder(); for (let i = 0; i < 5; i++) b.leaf(0, .2, 0, i * 1.2566, .09, .04, .02, C('#ffffff'), 0, 2); b.stem(0, 0, 0, .2, .012, C('#5c8a2c')); return b.done(); })();
  const blooms = tufts.filter((_, i) => i % 5 === 0), flowers = sow(petals, blooms, .8, 1.3); flowers.position.y = -.2;
  blooms.forEach((_, i) => flowers.setColorAt(i, tint.set(['#ffffff', '#ffd54a', '#ff8a5c'][i % 3])));
  yield;

  /* trees */
  const leafy = Array.from({ length: 3 }, (_, v) => {
    const g = new T.IcosahedronGeometry(1, 3), q = g.attributes.position, p = V(0, 0, 0), col = new Float32Array(q.count * 3), lo = C('#2f5a20'), hi = C('#8aac3c');
    for (let i = 0; i < q.count; i++) { p.fromBufferAttribute(q, i); p.multiplyScalar(.72 + noise(p.x * 3 + v * 9, p.y * 3, p.z * 3) * .55); q.setXYZ(i, p.x, p.y, p.z); }
    for (let i = 0; i < q.count; i += 3) { c.copy(lo).lerp(hi, sstep(-.8, .9, q.getY(i)) * .75 + hash(v, i) * .25); for (let j = 0; j < 3; j++) c.toArray(col, (i + j) * 3); }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  });
  const crownMat = new T.MeshStandardMaterial({ vertexColors: true, roughness: .95, flatShading: true }), bark = std('#6b4a2e', { roughness: 1 });
  const tree = (x, z, s) => {
    const g = new T.Group(); g.position.set(x, height(x, z), z); g.scale.setScalar(s); scene.add(g);
    solid(g, Cy(.16, .3, 2.2, 8), bark, 0, 1.1, 0);
    [[0, 3.1, 0, 1.45], [.95, 2.6, .2, 1], [-.9, 2.7, -.1, 1.05], [.15, 4, -.2, .95], [-.2, 2.5, .8, .85]].forEach(([a, b, d, r]) => { const m = solid(g, leafy[rnd() * 3 | 0], crownMat, a, b, d); m.scale.setScalar(r); m.rotation.y = rnd() * 6; });
  };
  for (let i = 0; i < (small ? 22 : 34); i++) { const x = -46 + i * (small ? 4.3 : 2.8) + rnd() * 2; tree(x, -44 - rnd() * 9, .9 + rnd() * .8); if (i % 5 === 0) yield; }
  for (let i = 0; i < 10; i++) tree((i % 2 ? 1 : -1) * (wide + 3 + rnd() * 7), 6 - i * 4.5, 1 + rnd() * .7);
  yield;

  /* the barn and silo at the end of the track */
  const planks = (base, line) => tex(256, 256, (x, w) => { x.fillStyle = base; x.fillRect(0, 0, w, w); for (let i = 0; i < w; i += 16) { x.fillStyle = line; x.fillRect(i, 0, 2, w); for (let k = 0; k < 24; k++) { x.fillStyle = `rgba(0,0,0,${rnd() * .12})`; x.fillRect(i + rnd() * 14, rnd() * w, 2, 6 + rnd() * 30); } } });
  const barn = new T.Group(); barn.position.set(small ? 2.6 : 9.5, 0, -31); barn.rotation.y = -.22; scene.add(barn);
  const wall = std('#ffffff', { map: planks('#a8412c', '#6d2617') }), trim = std('#f4e6cc'), tin = std('#8d8a86', { metalness: .55, roughness: .45 });
  solid(barn, B(7, 3.8, 5), wall, 0, 1.9, 0);
  const gable = new T.Shape(); gable.moveTo(-3.5, 0); gable.lineTo(-2.5, 1.7); gable.lineTo(0, 2.6); gable.lineTo(2.5, 1.7); gable.lineTo(3.5, 0);
  const gg = new T.ExtrudeGeometry(gable, { depth: 5, bevelEnabled: false }); gg.translate(0, 0, -2.5); solid(barn, gg, wall, 0, 3.8, 0);
  [[-3, .85, 2, Math.atan2(1.7, 1)], [-1.25, 2.15, 2.66, Math.atan2(.9, 2.5)], [1.25, 2.15, 2.66, -Math.atan2(.9, 2.5)], [3, .85, 2, -Math.atan2(1.7, 1)]].forEach(([x, y, len, a]) => { solid(barn, B(len + .2, .14, 5.5), tin, x, 3.86 + y, 0).rotation.z = a; });
  solid(barn, B(2.4, 2.7, .1), std('#5a2c18'), 0, 1.35, 2.52);
  [[0, 2.72, 2.6, 0], [0, .06, 2.6, 0]].forEach(([x, y, l]) => solid(barn, B(l, .16, .14), trim, x, y, 2.57));
  [-1.25, 0, 1.25].forEach(x => solid(barn, B(.14, 2.7, .14), trim, x, 1.36, 2.57));
  [-.62, .62].forEach(x => [-1, 1].forEach(s => { solid(barn, B(.11, 2.95, .11), trim, x, 1.36, 2.58).rotation.z = s * .43; }));
  solid(barn, B(1, 1, .1), trim, 0, 4.7, 2.52); solid(barn, B(.76, .76, .12), std('#3a2414', { emissive: '#ffb347', emissiveIntensity: .35 }), 0, 4.7, 2.54);
  const siloX = small ? 7.4 : 15.2, silo = std('#d8d4cc', { metalness: .45, roughness: .4 });
  solid(scene, Cy(1.6, 1.6, 8, 28), silo, siloX, 4, -32);
  solid(scene, new T.SphereGeometry(1.62, 28, 14, 0, 6.3, 0, 1.6), std('#a8412c', { roughness: .5 }), siloX, 8, -32);
  for (let i = 1; i < 8; i++) add(scene, new T.TorusGeometry(1.62, .04, 6, 40), tin, siloX, i, -32).rotation.x = Math.PI / 2;
  yield;

  /* wind pump */
  const steelMat = std('#8a8f95', { metalness: .7, roughness: .4 }), rod = (p, a, b, r, m) => { const d = b.clone().sub(a), q = solid(p, Cy(r, r, d.length(), 6), m, 0, 0, 0); q.position.copy(a).addScaledVector(d, .5); q.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return q; };
  const pump = new T.Group(); pump.position.set(small ? -4.6 : -11, 0, -26); scene.add(pump);
  const H = 9, foot = (i, y) => { const k = 1.5 * (1 - y / H) + .22; return V((i & 1 ? 1 : -1) * k, y, (i & 2 ? 1 : -1) * k); };
  for (let i = 0; i < 4; i++) rod(pump, foot(i, 0), foot(i, H), .08, steelMat);
  [[0, 1], [1, 3], [3, 2], [2, 0]].forEach(([a, b]) => [0, 3, 6].forEach(y => { rod(pump, foot(a, y), foot(b, y + 3), .035, steelMat); rod(pump, foot(a, y + 3), foot(b, y + 3), .04, steelMat); }));
  const rotor = new T.Group(); rotor.position.set(0, H + .3, .5); pump.add(rotor);
  for (let i = 0; i < 14; i++) { const arm = new T.Group(); arm.rotation.z = i / 14 * Math.PI * 2; const blade = add(arm, B(.34, 1.25, .04), steelMat, 0, 1.15, 0); blade.rotation.y = .45; rotor.add(arm); }
  add(rotor, new T.TorusGeometry(1.75, .03, 6, 40), steelMat); add(rotor, new T.SphereGeometry(.2, 12, 10), std('#a8412c'));
  rod(pump, V(0, H + .3, .4), V(0, H + .3, -2), .05, steelMat); solid(pump, B(.05, .9, 1.1), std('#a8412c'), 0, H + .3, -2.2);

  /* a weather station, reading the wind for the farm */
  const station = new T.Group(); station.position.set(small ? 4.3 : 9.2, 0, small ? -2 : 2); scene.add(station);
  solid(station, Cy(.06, .08, 3.2, 8), steelMat, 0, 1.6, 0); solid(station, B(.5, .55, .35), std('#f1ede4'), 0, 1.3, 0);
  solid(station, B(1, .04, .7), std('#1d3557', { metalness: .6, roughness: .25 }), 0, 2.2, .25).rotation.x = .6;
  const cups = new T.Group(); cups.position.y = 3.25; station.add(cups);
  for (let i = 0; i < 3; i++) { const arm = new T.Group(); arm.rotation.y = i * 2.094; rod(arm, V(0, 0, 0), V(.55, 0, 0), .02, steelMat); const cup = add(arm, new T.SphereGeometry(.13, 12, 8, 0, Math.PI), std('#c02c1c', { side: T.DoubleSide }), .6, 0, 0); cups.add(arm); }

  /* scarecrow */
  const crow = new T.Group(); crow.position.set(small ? -3.4 : 4.6, 0, small ? -9 : -6); crow.rotation.y = -.15; scene.add(crow);
  const wood = std('#7a5534', { roughness: 1 }), straw = std('#d9ad4e', { roughness: 1 }), shirt = std('#2f6f9a', { roughness: 1 });
  solid(crow, Cy(.07, .07, 2.4, 8), wood, 0, 1.2, 0); solid(crow, B(.62, .75, .3), shirt, 0, 1.75, 0);
  solid(crow, B(1.7, .22, .22), shirt, 0, 1.98, 0); [-.93, .93].forEach(x => solid(crow, new T.ConeGeometry(.14, .34, 8), straw, x, 1.96, 0).rotation.z = x > 0 ? 1.57 : -1.57);
  solid(crow, new T.SphereGeometry(.26, 16, 12), std('#d8b57a', { roughness: 1 }), 0, 2.4, 0);
  solid(crow, Cy(.52, .52, .05, 20), straw, 0, 2.57, 0); solid(crow, new T.ConeGeometry(.3, .38, 18), straw, 0, 2.78, 0);
  [-.09, .09].forEach(x => add(crow, new T.SphereGeometry(.035, 8, 6), std('#2a1a0e'), x, 2.44, .24));
  yield;

  /* wooden fence along the near edge of the plots */
  const fence = (x0, x1, z) => { for (let x = x0; x <= x1 + .01; x += 2) { solid(scene, B(.16, 1.05, .16), wood, x, .5, z); if (x + 2 <= x1 + .01) [.42, .82].forEach(y => solid(scene, B(2, .1, .07), wood, x + 1, y, z)); } };
  if (small) { fence(-20, -8, 10); fence(6.6, 20.6, 10.4); } else { fence(-31, -11, 10.6); fence(11, 31, 10.6); }

  /* the farm's sign */
  const signTex = tex(1024, 512, (x, w, h) => {
    x.fillStyle = '#FFFBF5'; x.fillRect(0, 0, w, h); x.strokeStyle = '#BA7517'; x.lineWidth = 26; x.strokeRect(13, 13, w - 26, h - 26);
    x.textBaseline = 'alphabetic'; x.font = '700 190px Arial,Helvetica,sans-serif';
    const a = x.measureText('Farm').width, b = x.measureText('Wise').width, left = (w - a - b) / 2;
    x.fillStyle = '#412402'; x.fillText('Farm', left, 270); x.fillStyle = '#BA7517'; x.fillText('Wise', left + a, 270);
    x.textAlign = 'center'; x.fillStyle = '#854F0B'; x.font = '600 64px Arial,Helvetica,sans-serif'; x.fillText('Spot crop disease early', w / 2, 400);
  });
  const sign = new T.Group(); sign.position.copy(SIGN); sign.rotation.y = small ? -.12 : -.28; sign.scale.setScalar(small ? .8 : 1); scene.add(sign);
  [-1.6, 1.6].forEach(x => solid(sign, B(.2, 2.6, .2), wood, x, 1.3, -.08));
  solid(sign, B(4, 2, .14), wood, 0, 2.1, 0);
  add(sign, new T.PlaneGeometry(3.8, 1.85), new T.MeshStandardMaterial({ map: signTex, roughness: .8, emissive: '#ffffff', emissiveMap: signTex, emissiveIntensity: .22 }), 0, 2.1, .08);

  /* landing spot */
  solid(scene, Cy(1.75, 1.95, .24, 48), std('#b9ac98', { roughness: .85 }), PAD.x, .12, PAD.z);
  add(scene, new T.TorusGeometry(1.2, .06, 8, 48), std('#BA7517'), PAD.x, .25, PAD.z).rotation.x = Math.PI / 2;
  for (let i = 0; i < 12; i++) glow(scene, '#ffd27a', .55, PAD.x + Math.cos(i * .524) * 1.72, .3, PAD.z + Math.sin(i * .524) * 1.72);

  /* sprinklers watering the rows */
  const jets = [[small ? -8 : -10.5, 2], [small ? 7.5 : 11.5, -8], [-10, -16]], DROPS = small ? 70 : 130;
  const dropPos = new Float32Array(jets.length * DROPS * 3), dropGeo = new T.BufferGeometry(); dropGeo.setAttribute('position', new T.BufferAttribute(dropPos, 3));
  const drops = new T.Points(dropGeo, new T.PointsMaterial({ size: .13, map: dot, color: '#eaf6ff', transparent: true, opacity: .85, depthWrite: false })); drops.frustumCulled = false; scene.add(drops);
  jets.forEach(([x, z]) => solid(scene, Cy(.05, .05, 1.9, 8), steelMat, x, .95, z));
  const spray = time => { let k = 0; jets.forEach(([x, z], j) => { for (let i = 0; i < DROPS; i++) { const u = (i / DROPS + time * .55 + j * .3) % 1, a = time * .9 + j * 2 + (i % 5) * .05, d = u * (3.4 + (i % 7) * .08); dropPos[k++] = x + Math.cos(a) * d; dropPos[k++] = 1.9 + u * 2.2 - u * u * 3.4; dropPos[k++] = z + Math.sin(a) * d; } }); dropGeo.attributes.position.needsUpdate = true; };

  /* birds, and pollen drifting in the light */
  const ink = new T.MeshBasicMaterial({ color: '#4a3526', side: T.DoubleSide });
  const wing = side => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, .12, side * .8, 0, -.05, 0, 0, -.12], 3)); return g; };
  const birds = Array.from({ length: 6 }, (_, i) => { const g = new T.Group(), l = add(g, wing(-1), ink), r = add(g, wing(1), ink); scene.add(g); return { g, l, r, i }; });
  const motes = []; for (let i = 0; i < (small ? 160 : 320); i++) motes.push((rnd() - .5) * 44, .4 + rnd() * 9, 20 - rnd() * 40);
  const moteGeo = new T.BufferGeometry(); moteGeo.setAttribute('position', new T.Float32BufferAttribute(motes, 3));
  const pollen = new T.Points(moteGeo, new T.PointsMaterial({ size: .09, map: dot, color: '#ffe9a8', transparent: true, opacity: .75, depthWrite: false, blending: T.AdditiveBlending })); pollen.frustumCulled = false; scene.add(pollen);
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
  /* warm haze on the way down, and a puff of dust at touchdown */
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
    const s = sprite(['#fff4e0', '#ffd9a6', '#ffeac8', '#f0bd8c'][rnd() * 4 | 0], .75), w = 12 + rnd() * 22;
    s.position.set((rnd() - .5) * 80, 24 + rnd() * 34, -30 + rnd() * 72); s.scale.set(w, w * .7, 1); scene.add(s); return s;
  });
  const smoke = Array.from({ length: 50 }, () => { const s = sprite('#e9c79c', 0); scene.add(s); return { s, life: 0, v: V(0, 0, 0) }; });
  let si = 0;

  let arrived = null, gone = null, t = 0, leaving = 0, last = 0, raf = 0;
  const ease = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u));
  function size() {
    const W = innerWidth, H = innerHeight; ren.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const s = $('fwSlot'); $('fwPhone').style.setProperty('--s', Math.min(s.clientWidth / 425, s.clientHeight / 882));
  }
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (leaving) leaving += dt; else t += dt;
    const u = ease(clamp(t / 5));
    const end = small ? V(0, 5.6, 24) : V(0, 5.4, 22);
    const r = 1 - Math.pow(1 - clamp(t / 5.3), 2.4);
    const lift = leaving ? Math.pow(clamp((leaving - .9) / 3.4), 2) : 0, follow = leaving ? ease(clamp((leaving - 1.1) / 3.2)) : 0;
    cam.position.set(0, 62, 34).lerp(end, u).lerp(V(PAD.x + 5, 46, 32), follow);
    rocket.position.set(PAD.x, PAD.y + .5 + (1 - r) * 46 + lift * 70, PAD.z);
    const look = V(0, 4, -12).lerp(V(0, 3.4, -8), u);
    cam.lookAt(leaving ? look.lerp(rocket.position, ease(clamp(leaving / 1.6))) : look);
    clouds.forEach((c, i) => { c.position.x += dt * (i % 2 ? .5 : -.5); c.material.opacity = .7 * clamp((c.position.distanceTo(cam.position) - 4) / 16) * (leaving ? clamp((leaving - 1.6) / 1.6) : clamp(1.25 - t / 4.6)); c.visible = c.material.opacity > .01; });
    const time = now / 1000; wind.value = time; spray(time);
    rotor.rotation.z -= dt * 1.1; cups.rotation.y += dt * 4;
    birds.forEach(b => { const a = time * .13 + b.i * .22, f = Math.sin(time * 6 + b.i * 2) * .5; b.g.position.set(Math.cos(a) * 24 + (b.i % 3) * 1.6, 12 + (b.i % 3) * .9 + Math.sin(a * 3) * .6, -34 + Math.sin(a) * 14); b.g.rotation.y = -a; b.l.rotation.z = -f; b.r.rotation.z = f; });
    const mp = moteGeo.attributes.position; for (let i = 0; i < mp.count; i++) { let x = mp.getX(i) + dt * (.25 + (i % 4) * .08); if (x > 22) x -= 44; mp.setX(i, x); mp.setY(i, mp.getY(i) + Math.sin(time + i) * dt * .15); } mp.needsUpdate = true;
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
        show(i => i >= at && i < at + 4); cull(false); ren.shadowMap.needsUpdate = false; ren.render(scene, cam); at += 4;
        if (at < parts.length) { id = requestAnimationFrame(next); return; }
        end(); ren.shadowMap.needsUpdate = true; 
      };
      finish = end; id = requestAnimationFrame(next);
    },
    size,
    start(done) { if (finish) { finish(); ren.shadowMap.needsUpdate = true; } leaving = 0; gone = null; arrived = done; t = calm ? 8 : 0; smoke.forEach(q => { q.life = 0; q.s.material.opacity = 0; }); size(); run(); },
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
  solar.landed = true; here = true; document.body.classList.add('fw');
  step(850, () => haze.classList.add('on'));
  step(1500, () => {
    lib = lib || buildFarm(); box.classList.add('on'); solar.covered = true; reset(); $('fwPeek').textContent = 'See the farm';
    lib.start(() => { box.classList.add('up'); demo(); }); step(80, () => haze.classList.remove('on'));
  });
}
function home() {
  haze.classList.add('on');
  step(580, () => { if (lib) lib.stop(); box.classList.remove('on', 'up'); solar.covered = false; solar.landed = false; here = leaving = false; document.body.classList.remove('fw'); haze.classList.remove('on'); });
}
function takeoff() {
  if (!here || leaving) return;
  leaving = true; trip.forEach(clearTimeout); trip = []; stopDemo(); clearTimeout(busy); box.classList.remove('up');
  if (calm || !box.classList.contains('on')) home(); else lib.depart(home);
}
$('fwOff').onclick = takeoff;
$('fwPeek').onclick = () => { if (!lib) return; const up = box.classList.toggle('up'); lib.skip(); $('fwPeek').textContent = up ? 'See the farm' : 'Open the app'; stopDemo(); };
/* capture phase, so Folio's Escape handler does not act while we are on Mercury */
addEventListener('keydown', e => { if (!here) return; e.stopImmediatePropagation(); if (e.key === 'Escape') takeoff(); }, true);

const btn = document.createElement('button');
btn.className = 'btn main'; btn.id = 'fwLand'; btn.textContent = 'Land on Farmwise'; btn.onclick = land; btn.style.setProperty('--c', '#FAC775');
document.querySelector('#panel .row').prepend(btn);
/* build this world ahead of time, once the rocket has parked here, so landing doesn't freeze */
let soon = 0;
const prepare = () => {
  if (lib || btn.hidden) return;
  if (window.solar.moving || window.solar.landed) { soon = setTimeout(prepare, 250); return; }
  if (!makeSome(7)) { soon = requestAnimationFrame(prepare); return; }
  if (lib.warm) requestAnimationFrame(() => lib.warm());
};
const sync = () => { const has = $('title').textContent === 'Farmwise'; btn.hidden = !has; if (has) $('visit').hidden = true; clearTimeout(soon); cancelAnimationFrame(soon); if (has) soon = setTimeout(prepare, 500); };
new MutationObserver(sync).observe($('title'), { childList: true });
sync();
const other = solar.land;
solar.land = () => { if (!btn.hidden) land(); else if (other) other(); };
})();
