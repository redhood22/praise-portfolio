// Landing on Edible (Jupiter): drop through cream clouds onto a kitchen island, then use the app on a phone.
(() => {
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const img = n => (window.EDIBLE_IMG && EDIBLE_IMG[n]) || 'edible/' + n;

document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Open+Sans:wght@400;500;600;700;800&display=swap"><style>
body.ed :is(#panel,#bar,#topContact,#soundBtn){opacity:0!important;pointer-events:none}
#edVeil{position:fixed;inset:0;z-index:31;pointer-events:none;opacity:0;transition:opacity .55s;background:radial-gradient(ellipse at 30% 30%,#fff6ea,transparent 55%),radial-gradient(ellipse at 74% 70%,#d9c2fb,transparent 55%),radial-gradient(ellipse at 20% 80%,#e7b58e,transparent 50%),#cdb2d8}
#edVeil.on{opacity:1}
#edBox{position:fixed;inset:0;z-index:21;visibility:hidden;background:#d9d6d1;overflow:hidden}
#edBox.on{visibility:visible}
#edWorld{position:absolute;inset:0;width:100%;height:100%;display:block}
#edStage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));pointer-events:none}
#edSlot{position:relative;flex:1;min-height:0;width:100%}
#edPhone{position:absolute;left:50%;top:50%;width:417px;height:876px;margin:-438px 0 0 -209px;padding:12px;border-radius:68px;background:linear-gradient(135deg,#9b978f,#3d3b37 16%,#6a665e 50%,#2f2d2a 84%,#9b978f);box-shadow:inset 0 0 0 1.5px #c6c2b9,0 40px 90px rgba(0,0,0,.6);transform:translateY(130vh) scale(var(--s,1));transition:transform 1s cubic-bezier(.2,.85,.2,1);pointer-events:auto}
#edBox.up #edPhone{transform:scale(var(--s,1))}
#edPhone>i{position:absolute;background:linear-gradient(#77736b,#45423d);width:4px;border-radius:3px}
#edGlass{position:relative;width:393px;height:852px;border-radius:56px;overflow:hidden;box-shadow:0 0 0 5px #000;background:#faf5ff;color:#000}
#edStatus{height:47px;display:flex;justify-content:space-between;align-items:center;padding:4px 32px 0 44px;font:600 16px system-ui,-apple-system,sans-serif;background:#faf5ff;color:#000}
#edIsland{position:absolute;left:50%;top:10px;width:120px;height:33px;margin-left:-60px;border-radius:20px;background:#000}
#edView{position:relative;width:393px;height:805px;overflow:hidden}
#edUrl{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);padding:8px 16px;border-radius:99px;background:rgba(255,255,255,.9);border:1px solid #eee;box-shadow:0 4px 14px rgba(0,0,0,.08);font:600 12px system-ui,-apple-system,sans-serif;color:#111;pointer-events:none}
#edBar{position:absolute;bottom:7px;left:50%;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#000;pointer-events:none}
#edSide{display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:auto}
#edSide .row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
#edSide .btn:not(.main){background:rgba(24,20,30,.78);color:#fff;border-color:rgba(255,255,255,.22)}
@media(max-width:760px){#edSide .row{gap:6px}#edSide .btn{padding:9px 10px;font-size:12px;white-space:nowrap}}
@media(min-width:761px){#edSide{position:absolute;right:28px;top:22px;align-items:flex-end}#edSide .row{flex-direction:column;align-items:stretch;text-align:center}}
@media(prefers-reduced-motion:reduce){#edPhone{transition:none}}
</style>`);

const box = document.createElement('div'); box.id = 'edBox';
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Inside planet Edible');
box.innerHTML = `<canvas id="edWorld"></canvas><div id="edStage">
 <div id="edSlot"><div id="edPhone">
  <i style="left:-4px;top:150px;height:34px"></i><i style="left:-4px;top:215px;height:66px"></i><i style="left:-4px;top:296px;height:66px"></i><i style="right:-4px;top:250px;height:104px"></i>
  <div id="edGlass">
   <div id="edStatus"><span id="edTime">8:16</span><svg width="72" height="14" viewBox="0 0 72 14" fill="#000" aria-hidden="true"><path d="M0 9h3v4H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z"/><path d="M33 3c3 0 6 1 8 3l-2 2c-3-3-9-3-12 0l-2-2c2-2 5-3 8-3zm0 5c1.5 0 3 .6 4 1.6L33 13l-4-3.4c1-1 2.5-1.6 4-1.6z"/><rect x="47" y="1" width="21" height="12" rx="3.5" fill="none" stroke="#000" opacity=".5"/><rect x="49" y="3" width="17" height="8" rx="2"/></svg></div>
   <div id="edIsland"></div><div id="edView"></div><div id="edUrl">tryediblee.com</div><div id="edBar"></div>
  </div></div></div>
 <div id="edSide"><div class="row"><a class="btn main" style="--c:#c6a0f6" href="https://tryediblee.com/" target="_blank" rel="noopener">Visit Edible</a><button class="btn" id="edReplay">Replay</button><button class="btn" id="edPeek">See the kitchen</button><button class="btn" id="edOff">Take off</button></div></div>
</div>`;
const veil = document.createElement('div'); veil.id = 'edVeil';
document.body.append(box, veil);

/* ---------- the phone ---------- */
const P = { doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7', up: 'M6 3h9l4 4v14H6zM12 18v-7M9 14l3-3 3 3', cam: 'M3 8h4l2-3h6l2 3h4v11H3zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', menu: 'M4 6h16M4 12h16M4 18h16', right: 'm9 18 6-6-6-6', left: 'M19 12H5M11 6l-6 6 6 6', check: 'M5 12l4 4 10-10', x: 'M6 6l12 12M18 6L6 18', bag: 'M5 4h14v16H5zM9 9a3 3 0 0 0 6 0', ok: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12l3 3 5-6', basket: 'M4 10h16l-2 9H6zM9 10l3-6 3 6M10 13v3M14 13v3', pic: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4', down: 'M12 3v12M7 10l5 5 5-5M5 21h14', heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z', share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 10.5l6.8-4M8.6 13.5l6.8 4', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', hat: 'M7 21h10M7 17h10v-4a4 4 0 0 0-1-8 4.5 4.5 0 0 0-8 0 4 4 0 0 0-1 8z', users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 0 0 0-6M22 21a6 6 0 0 0-4-6', bin: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14', scale: 'M12 4v16M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', flame: 'M12 3c4 5 1 7 5 10-1 4-3 8-5 8s-7-2-6-9c2 3 5 2 3-2z', leaf: 'M5 19c0-9 5-14 15-14 0 10-6 15-15 14zM4 21l8-8', meat: 'M5 5l14 14M19 5L5 19', sprout: 'M12 21v-9M12 12C7 12 5 9 5 5c5 0 7 2 7 7zM12 12c4 0 7-2 7-6-4 0-7 2-7 6z', wheat: 'M4 9h16v10H4zM4 14h16', dumb: 'M4 4h7v7H4zM13 13h7v7h-7z', wave: 'M4 18C6 8 14 4 20 4c0 8-6 16-16 14zM4 20l10-10' };
const ic = (n, s = 16, w = 2, c = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const logo = `<img src="${img('logo.webp')}" width="21" height="20" alt="">`;
const HEADER = `<header><b>${logo}Edible</b><span class="dash"><i>N</i>My Dashboard <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#9ca3af"><path d="m2 3 3 3 3-3"/></svg></span>${ic('menu', 22)}</header>`;
const ITEMS = [['3 lb', 'Chicken Thighs'], ['19.2 oz', 'Ground Turkey'], ['12 ct', 'Eggs, Large'], ['32 oz', 'Spaghetti'], ['15 oz', 'Black Beans'], ['2 x 14.5 oz', 'Diced Tomatoes'], ['8 oz', 'Tomato Sauce'], ['2 x 12 oz', 'Frozen Broccoli'], ['3 lb', 'Yellow Onions'], ['3 bulbs', 'Garlic'], ['16 oz', 'Shredded Cheddar'], ['10 ct', 'Flour Tortillas']];
const DIETS = [['Balanced', 'scale', '#16a34a'], ['Keto', 'flame', '#d97706'], ['Vegan', 'leaf', '#059669'], ['Paleo', 'meat', '#ea580c'], ['Vegetarian', 'sprout', '#16a34a'], ['Low-Carb', 'wheat', '#0284c7'], ['High-Protein', 'dumb', '#dc2626'], ['Mediterranean', 'wave', '#2563eb']];
const DAYS = [['Breakfast Burritos', 'burrito-s', 'Chicken Quesadillas', 'quesadillas', 'Spaghetti with Meat Sauce', 'spaghetti'], ['Chilaquiles with Fried Eggs', 'chilaquiles', 'Turkey Chili', 'chili', 'Chicken Tinga Tacos', 'tacos'], ['Broccoli and Cheddar Frittata', 'frittata-s', 'Chicken Enchiladas', 'enchiladas', 'Baked Spaghetti', 'baked']];
const RECIPES = {
  'Broccoli and Cheddar Frittata': { img: 'frittata', day: 'Day 3', meal: 'Breakfast', t: ['10m', '18m', '28m', '3'], level: ['Hard', '#ef4444', 3, '28 min · 8 steps'],
    ing: ['6 large eggs', '1 cup frozen broccoli florets', '1/3 cup shredded cheddar cheese', '1/3 yellow onion, diced', '1 garlic clove, minced', '1.5 tbsp olive oil', '1 flour tortilla (10-inch), cut into wedges and warmed', 'Salt and black pepper to taste'],
    how: ['Preheat oven to 400°F.', 'Heat 1 tbsp olive oil in a 10-inch oven-safe skillet over medium heat. Add 1/3 of a diced yellow onion and sauté for 2 minutes until softened. Add 1 minced garlic clove and cook for 30 seconds until fragrant.', 'Add 1 cup frozen broccoli florets to the skillet and cook for 3-4 minutes, stirring occasionally, until heated through and any excess moisture has evaporated.', 'While the broccoli cooks, whisk together 6 large eggs in a bowl with salt and black pepper.', 'Pour the eggs over the vegetables, scatter the cheddar on top and bake until set.'], nut: [['Calories', '325kcal'], ['Protein', '25.2g'], ['Carbohydrates', '13.1g'], ['Fat', '19.6g'], ['Dietary Fibre', '2.2g'], ['Sugars', '1.5g'], ['Sodium', '410mg']], tip: 'Start the frittata on the stovetop to set the bottom and edges, then finish in the oven for even, gentle cooking.' },
  'Breakfast Burritos': { img: 'burrito', day: 'Day 1', meal: 'Breakfast', t: ['8m', '12m', '20m', '1'], level: ['Medium', '#f59e0b', 2, '20 min · 6 steps'],
    ing: ['2 large eggs', '1 flour tortilla (8-inch)', '1/4 cup black beans', '1/2 cup diced tomatoes', '1/4 cup diced yellow onion', '1/4 tsp minced garlic', '1/4 cup shredded cheddar', '1 tbsp olive oil', '1/4 tsp cumin', '1/8 tsp salt', 'Pinch of black pepper'],
    how: ['Heat 1 tbsp olive oil in a skillet over medium heat. Add 1/4 cup diced yellow onion and sauté for 2 minutes until softened.', 'Add 1/2 cup diced tomatoes and 1/4 tsp minced garlic, cooking for 1 minute. Season with cumin, salt and pepper. Set salsa aside.', 'In the same skillet, scramble 2 large eggs until just set, about 2 minutes. Remove and set aside.', 'Warm the tortilla, fill with eggs, beans, cheddar and salsa, then roll tightly.'], nut: [['Calories', '525kcal'], ['Protein', '25.3g'], ['Carbohydrates', '43.4g'], ['Fat', '28.3g'], ['Dietary Fibre', '6.4g'], ['Sugars', '1.6g'], ['Sodium', '1293mg']] } };

const HOME = `${HEADER}<div class="scroll" id="sc">
 <section class="hero"><span class="badge">1K+ plans generated for 100+ home cooks</span><h1>Turn your <em>groceries</em> into meal plans instantly</h1><p>Upload a grocery receipt or paste your grocery list and get a personalized, diet-friendly plan that uses only what you bought.</p><button class="pill big" id="goDash">Go to My Dashboard</button><div class="proof"><span class="faces"><i></i><i></i><i></i></span><span><b>★★★★★</b><br>Trusted by 100+ home cooks</span></div></section>
 <div class="card"><div class="lb">${ic('doc', 16, 2, '#c6a0f6')}Paste your grocery list:</div><textarea placeholder="e.g., chicken breast, quinoa, spinach, eggs, yogurt, berries, tofu, broccoli…" aria-label="Grocery list"></textarea><button class="pill soft">Use this text</button><div id="count"></div><hr>
  <div class="lb">${ic('doc', 16, 2, '#c6a0f6')}Or upload a receipt photo:</div><div class="drop" id="drop">${ic('up', 44, 1.6, '#c6a0f6')}<h3>Upload your grocery receipt or shopping list</h3><p>We support receipts from major stores • JPG, PNG, PDF</p><button class="pill" id="choose">${ic('up')}Choose File</button><button class="pill white">${ic('cam')}Take Photo</button><small>💡 Tip: Upload a clear photo for best results</small></div>
  <div id="ready"></div><hr id="diets"><h2>Select your preferred diet</h2><p class="mut">We'll create meals that match your lifestyle</p><span class="pop">MOST POPULAR</span><div class="chips">${[DIETS.slice(0, 3), DIETS.slice(3)].map((g, n) => `<div class="group">${g.map(([name, i, c], k) => `<button class="diet${n || k ? '' : ' on'}"><i style="color:${c};background:${c}14">${ic(i, 14)}</i>${name}</button>`).join('')}</div>`).join('')}</div>
  <hr id="dur"><h2>Select your plan duration</h2><p class="mut">Choose how long you want your meal plan to last</p><label>Plan length<select id="len"><option>Auto (up to 7 days)</option><option>3 days</option></select></label><label>Servings<select id="serv"><option>1</option><option>2</option><option>3</option></select></label><p class="hint">Applies to every meal</p><button class="gen" id="gen">Generate Plan</button></div></div>`;

const PLAN = () => `<div class="scroll white" id="sc">${HEADER}<div class="actions"><button>${ic('down', 15, 2, '#9333ea')}Download Plan (PDF)</button><button>${ic('doc', 15, 2, '#d97706')}Download All Recipes</button><button class="dark">Save to Account</button></div>
${DAYS.map((d, i) => `<h2 class="day">Day ${i + 1}</h2>${['Breakfast', 'Lunch', 'Dinner'].map((m, k) => `<div class="ml ${m[0]}">${m}</div><button class="meal" data-n="${d[k * 2]}"><img src="${img(d[k * 2 + 1] + '.jpg')}" alt=""><b>${d[k * 2]}</b>${ic('right', 16, 2, '#d1d5db')}</button>`).join('')}`).join('')}</div>`;

const RECIPE = n => { const r = RECIPES[n]; return `<div class="ctrls"><button id="back" aria-label="Back">${ic('left', 18, 2.4)}</button><span><button aria-label="Download">${ic('down', 18)}</button><button aria-label="Save">${ic('heart', 18, 2, '#e11d48')}</button><button aria-label="Share">${ic('share', 18)}</button></span></div><div class="scroll" id="sc">
 <img class="heroimg" src="${img(r.img + '.jpg')}" alt="${n}"><div class="rhead"><div class="badges"><span>${r.day}</span><em>${r.meal}</em></div><h1>${n}</h1><div class="stats">${[['Prep', 'clock', '#f97316'], ['Cook', 'hat', '#10b981'], ['Total', 'clock', '#9333ea'], ['Servings', 'users', '#3b82f6']].map(([l, i, c], k) => `<div><i style="background:${c}14">${ic(i, 20, 2, c)}</i><span><small>${l}</small><b>${r.t[k]}</b></span></div>`).join('')}</div><button class="cook">${ic('hat')}Enter Cooking Mode</button></div>
 <div class="card diff"><h2 style="border-color:${r.level[1]}">Difficulty</h2><div><i style="color:${r.level[1]};background:${r.level[1]}14">${ic('hat', 20)}</i><span><b style="color:${r.level[1]}">${r.level[0]}</b><small>${r.level[3]}</small><u>${[0, 1, 2].map(k => `<s style="background:${k < r.level[2] ? r.level[1] : '#e5e7eb'}"></s>`).join('')}</u></span></div></div>
 <div class="card tabs" id="tabs"><div class="tb"><button class="on" data-t="0">Ingredients (${r.ing.length})</button><button data-t="1">Method</button>${r.nut.length ? '<button data-t="2">Nutrition</button>' : ''}</div>
  <div class="pane on">${r.ing.map(x => `<button class="ing"><i></i>${x}</button>`).join('')}</div><div class="pane">${r.how.map((x, k) => `<div class="how"><i>${k + 1}</i><p>${x}</p></div>`).join('')}</div><div class="pane">${r.nut.map(([a, b]) => `<div class="nut"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>${r.tip ? `<div class="card tips"><h2><i>${ic('hat', 18, 2, '#9333ea')}</i>Chef Tips</h2><blockquote>"${r.tip}"</blockquote></div>` : ''}</div>`; };

const CSS = `<style>:host{display:block;width:393px;height:805px;color-scheme:light}*{box-sizing:border-box;margin:0;padding:0}button,select,textarea{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none}
.app{position:relative;width:393px;height:805px;background:#faf5ff;color:#111827;font-family:'Open Sans',system-ui,sans-serif;font-size:14px;overflow:hidden}
.scroll{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none;padding-bottom:40px}
header{position:absolute;z-index:5;left:12px;right:12px;top:8px;height:58px;border-radius:999px;background:rgba(255,255,255,.86);backdrop-filter:blur(12px);box-shadow:0 8px 32px rgba(0,0,0,.08);display:flex;align-items:center;justify-content:space-between;padding:0 16px}header b{display:flex;gap:10px;align-items:center;font-size:16px;font-weight:700}
.dash{display:flex;align-items:center;gap:8px;border:1px solid #e5e7eb;border-radius:99px;padding:4px 12px 4px 4px;font-size:13px;font-weight:600}.dash i{width:28px;height:28px;border-radius:50%;background:#689f38;color:#fff;font-style:normal;display:grid;place-items:center}
.hero{text-align:center;padding:92px 16px 32px}.badge{display:inline-block;background:#fff;border-radius:99px;box-shadow:0 4px 12px rgba(0,0,0,.08);padding:9px 14px;font-size:11px;font-weight:700;color:#374151}
h1{font:700 32px/1.15 Montserrat,sans-serif;letter-spacing:-.025em;margin:22px 0}h1 em{font-style:normal;color:#a855f7}.hero p{color:#6b7280;line-height:1.65;font-size:14px;margin-bottom:28px}
.pill{width:100%;height:44px;border-radius:99px;background:#c6a0f6;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;box-shadow:0 8px 20px rgba(198,160,246,.4)}.pill.big{width:280px;margin:0 auto;height:50px}.pill.soft{background:#dcc6fb;color:#666}.pill.white{background:#fff;border:2px solid #e6d8fb;box-shadow:none}
.proof{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:22px;font-size:12px;color:#6b7280;text-align:left}.proof b{color:#facc15}.faces{display:flex}.faces i{width:34px;height:34px;border-radius:50%;border:2px solid #fff;margin-left:-9px;background:#3a5a57}.faces i+i{background:#7fb6c9}.faces i+i+i{background:#d8b37a}
.card{margin:0 16px 20px;background:#fff;border-radius:16px;box-shadow:0 2px 16px rgba(0,0,0,.05);padding:20px}.lb{display:flex;gap:8px;align-items:center;font-weight:600;margin-bottom:12px}textarea{background:#fff;width:100%;height:96px;resize:none;border:2px solid #f3f4f6;border-radius:12px;padding:12px;outline-color:#c6a0f6}hr{border:0;border-top:1px solid #f0f0f3;margin:22px 0}
.drop{border:2px dashed #d1d5db;border-radius:12px;padding:20px 14px;text-align:center}.drop h3{font-size:14px;font-weight:700;margin:10px 0 6px}.drop p{font-size:12px;color:#6b7280}.mut{font-size:13px;color:#6b7280}#count:not(:empty){margin-top:14px;background:#f3f4f6;border-radius:99px;text-align:center;font-size:12px;color:#6b7280;padding:4px}.drop small{display:block;font-size:11px;color:#888;margin-top:14px}
.prog{height:6px;border-radius:9px;background:#e5e7eb;overflow:hidden;margin:8px 0 14px}.prog i{display:block;height:100%;width:0;background:#c6a0f6}.spin{width:40px;height:40px;border-radius:50%;border:3px solid transparent;border-top-color:#c6a0f6;border-right-color:#c6a0f6;border-bottom-color:#c6a0f6;margin:28px auto 20px;animation:sp .9s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}.file{display:flex;justify-content:space-between;font-size:13px;color:#4b5563}.file b{color:#c084fc;font-weight:600}.drop .note{font-size:13px;color:#4b5563;margin:0 0 26px}
.done{position:relative;border:1.5px solid #86d3b8;background:#ecfdf5;border-radius:10px;padding:14px 26px;color:#16a34a;font-size:13px;font-weight:700;line-height:1.4}.done>svg{position:absolute;left:14px;top:14px}.done .x{position:absolute;right:14px;top:30px;color:#6b7280}.done small{display:block;margin-top:10px;color:#6b7280;font-weight:400}.shot{display:block;width:130px;border-radius:10px;margin:16px auto;box-shadow:0 8px 20px rgba(0,0,0,.14)}.rep{display:block;width:100%;background:#faf5ff;border-radius:99px;padding:11px;color:#9333ea;font-weight:700;font-size:13px}
.ok{display:flex;gap:8px;align-items:center;font-weight:600;margin:20px 0 12px}.items{display:flex;flex-wrap:wrap;gap:8px}.items span{display:flex;align-items:center;gap:14px;height:46px;border:1px solid #eee;background:#f9fafb;border-radius:99px;padding:0 14px 0 10px;font-size:11.5px}.items span svg{color:#9ca3af}
h2{font-size:17px;font-weight:600;margin-bottom:4px}.pop{display:inline-block;margin:14px 0 10px;font-size:10px;font-weight:800;letter-spacing:.12em;color:#9333ea;background:#faf5ff;border-radius:99px;padding:5px 10px}.group{display:flex;flex-wrap:wrap;gap:10px}.group+.group{margin-top:18px}
.diet{display:flex;align-items:center;gap:9px;height:46px;padding:0 18px 0 9px;border:1px solid #f0f0f3;border-radius:99px;font-weight:600;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.04)}.diet i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center}.diet.on{background:#16a34a;color:#fff;box-shadow:0 8px 20px rgba(22,163,74,.3)}.diet.on i{background:rgba(255,255,255,.2)!important;color:#fff!important}
label{display:block;margin-top:14px;font-size:12px;font-weight:600;color:#6b7280}select{display:block;width:100%;height:44px;border:2px solid #e5e7eb;border-radius:12px;background:#f9fafb;padding:0 12px;margin-top:6px;font-size:13px;font-weight:600;color:#111827}.hint{font-size:11px;color:#9ca3af;margin-top:6px}.gen{margin-top:18px;height:48px;padding:0 24px;border-radius:12px;background:#9333ea;color:#fff;font-weight:600;font-size:13px}
.press{transform:scale(.95);box-shadow:0 0 0 3px #9333ea!important}
.toast{position:absolute;z-index:9;left:10px;right:10px;bottom:62px;background:#fff;border:1px solid #e9d5ff;border-radius:12px;box-shadow:0 12px 30px rgba(0,0,0,.12);padding:14px;display:flex;gap:12px;align-items:center;font-size:13px;line-height:1.55;animation:in .35s}.toast i{flex:0 0 30px;height:30px;border-radius:50%;background:#f3e8ff;display:grid;place-items:center}.toast em{margin-left:auto;color:#9ca3af}@keyframes in{from{opacity:0;transform:translateY(14px)}}
.shade{position:absolute;z-index:8;inset:0;background:rgba(0,0,0,.6);display:flex;flex-direction:column;justify-content:center;padding:15px;animation:fade .25s}.shade.soft{background:rgba(170,150,190,.72);padding:20px}@keyframes fade{from{opacity:0}}
.modal{background:#fbfafc;border-radius:16px;overflow:hidden;animation:in .35s}.mh{position:relative;padding:22px 44px 18px 22px}.mh h2{display:flex;gap:8px;align-items:center;color:#111827}.mh p{margin-top:6px}.mh .x{position:absolute;right:18px;top:30px;color:#6b7280}.wait{border-top:1px solid #f0f0f3;height:290px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:14px;color:#4b5563}.wait .spin{border-top-color:#9333ea;border-right-color:#9333ea;border-bottom-color:#9333ea;margin:0 0 18px}.wait small{font-size:13px;color:#9ca3af}
.list{height:428px;overflow-y:auto;scrollbar-width:none;padding:0 22px;background:#fff}.row{display:flex;align-items:center;gap:14px;height:64px;border:1px solid #f0f0f3;border-radius:12px;padding:0 16px 0 12px;margin-bottom:12px;font-size:13px;box-shadow:0 2px 6px rgba(0,0,0,.03)}.row i{font-style:normal;min-width:86px;background:#f9fafb;border-radius:12px;padding:7px 8px;text-align:center}.row svg{margin-left:auto;color:#9ca3af}.mf{padding:14px 22px 22px}.confirm{width:100%;height:44px;border-radius:10px;background:#22b24c;color:#fff;font-weight:600}.foot{display:flex;justify-content:space-between;font-size:12px;color:#9ca3af;margin-top:20px}
.ask{text-align:center;padding:24px 20px}.ask h2{font-size:18px}.ask p{color:#6b7280;font-size:13px;line-height:1.65;margin:12px 0 22px}.ask .play{width:100%;height:44px;border-radius:14px;background:#7e22ce;color:#fff;font-weight:600}.ask .no{margin-top:18px;color:#7e22ce;font-weight:600;font-size:13px}
.game{position:absolute;inset:0;background:radial-gradient(circle at 30% 20%,#f4eefe,#fbfaff 60%);touch-action:none;overflow:hidden}.ghead{position:absolute;left:12px;right:12px;top:26px;display:flex;align-items:center;gap:8px;font-weight:700}.ghead>i{width:32px;height:32px;border-radius:8px;background:#f0e7fd;display:grid;place-items:center}.ghead span,.ghead em,.ghead button{background:#fff;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,.07);height:40px;display:grid;place-items:center;font-style:normal}.ghead span{margin-left:auto;min-width:44px;font-size:9px;line-height:1;color:#6b7280;align-content:center;gap:3px}.ghead span b{font-size:14px;color:#111}.ghead em{color:#e0568a;padding:0 10px;letter-spacing:2px}.ghead button{width:40px}.it{position:absolute;width:46px;height:46px;left:0;top:0}.it img{width:100%;height:100%;object-fit:contain}
.basket{position:absolute;bottom:62px;left:0;width:130px;height:67px}.basket>img{width:100%;display:block}.basket .in{position:absolute;width:30px;height:30px;object-fit:contain}
.center{height:100%;display:grid;place-items:center;padding:22px;background:#fcfbfe}.loader{width:100%;background:#fff;border-radius:24px;box-shadow:0 20px 60px rgba(107,33,168,.09);padding:18px 14px 22px;text-align:center;margin-bottom:72px}
.art{position:relative;width:160px;height:140px;margin:0 auto 12px}.pan{position:absolute;left:11px;top:74px;width:138px;transform-origin:85% 50%;animation:flick 1.05s infinite both}@keyframes flick{0%,24%{transform:none}30%{transform:translateY(5px) rotate(5deg)}40%{transform:translateY(-7px) rotate(-13deg)}52%,86%{transform:none}93%{transform:translateY(4px)}100%{transform:none}}
.food{position:absolute;left:-15px;top:-15px;width:30px;height:30px;object-fit:contain;animation:toss 1.05s infinite both}@keyframes toss{0%,27%{transform:translate(var(--px),var(--py)) rotate(0);animation-timing-function:cubic-bezier(.15,.7,.35,1)}50%{transform:translate(var(--ax),var(--ay)) rotate(360deg);animation-timing-function:ease-in-out}76%{transform:translate(var(--ax),calc(var(--ay) - 5px)) rotate(375deg);animation-timing-function:cubic-bezier(.55,0,.85,.55)}95%,100%{transform:translate(var(--px),var(--py)) rotate(720deg)}}
.art svg{display:block;margin:0 auto}.ln{stroke-dasharray:1 2;stroke-dashoffset:1;opacity:0;animation:3.4s linear infinite}.l0{animation-name:l0}.l1{animation-name:l1}.l2{animation-name:l2}.l3{animation-name:l3}.l4{animation-name:l4}
${[0, 1, 2, 3, 4].map(k => `@keyframes l${k}{0%,${k * 15}%{stroke-dashoffset:1;opacity:0}${k * 15 + 1}%{opacity:1}${k * 15 + 16}%,90%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}`).join('')}
.ring{stroke-dasharray:1;stroke-dashoffset:1;animation:draw .5s ease-out forwards}.disc{opacity:0;animation:show .25s .45s forwards}.tick{stroke-dasharray:1 2;stroke-dashoffset:1;animation:draw .35s .7s ease-out forwards}@keyframes draw{to{stroke-dashoffset:0}}@keyframes show{to{opacity:1}}
.loader h3{font-size:18px;font-weight:600}.loader .msg{color:#9ca3af;font-weight:600;font-size:13px;margin:17px 0}.loader p{font-size:12px;color:#c0c4cc;line-height:1.7;padding:0 6px}.bar{height:7px;border-radius:9px;background:#f3e8ff;margin-top:20px;overflow:hidden}.bar i{display:block;height:100%;width:6%;background:linear-gradient(90deg,#a855f7,#9333ea);border-radius:9px;transition:width 1.6s cubic-bezier(.4,0,.2,1)}.loader .again{margin-top:28px;color:#8b2fc9;font-weight:600;font-size:12px}
.actions{padding:84px 16px 0;display:flex;flex-direction:column;align-items:center;gap:10px}.actions button{display:flex;gap:8px;align-items:center;background:#fff;border-radius:14px;padding:11px 18px;font-weight:700;font-size:13px;box-shadow:0 4px 16px rgba(0,0,0,.06)}.actions .dark{background:#1f2937;color:#fff}
.white{background:#fdfcfe}.day{margin:40px 30px 16px;font-size:19px;font-weight:700}.ml{margin:16px 30px 8px;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.ml.B{color:#92400e}.ml.L{color:#065f46}.ml.D{color:#5b21b6}
.meal{width:333px;height:77px;margin-left:30px;display:flex;align-items:center;gap:12px;text-align:left;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:0 16px 0 12px;box-shadow:0 2px 12px rgba(0,0,0,.05)}.meal img{width:52px;height:52px;border-radius:11px;object-fit:cover}.meal b{flex:1;font-size:13px;font-weight:600}.meal.press b{color:#9333ea}
.ctrls{position:absolute;z-index:6;left:12px;right:12px;top:10px;display:flex;justify-content:space-between}.ctrls span{display:flex;gap:8px}.ctrls button{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.86);box-shadow:0 4px 18px rgba(0,0,0,.14);display:grid;place-items:center}
.heroimg{width:393px;height:250px;object-fit:cover;display:block}.rhead{background:#fff;padding:20px;margin-bottom:20px}.badges{display:flex;gap:12px;align-items:center;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af}.badges em{font-style:normal;background:#f9fafb;border-radius:99px;padding:6px 18px;color:#6b7280}.rhead h1{font:600 20px/1.3 'Open Sans';margin:14px 0 20px}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:14px}.stats div,.diff div{display:flex;gap:12px;align-items:center}.stats i,.diff i{width:44px;height:44px;border-radius:14px;display:grid;place-items:center}.stats small{display:block;font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#9ca3af}.cook{width:100%;height:46px;margin-top:20px;border-radius:14px;background:#c6a0f6;font-weight:700;display:flex;gap:8px;align-items:center;justify-content:center}
.diff h2{border-left:5px solid;padding-left:12px;margin-bottom:18px}.diff span{flex:1;display:flex;flex-wrap:wrap;justify-content:space-between}.diff small{color:#9ca3af;font-size:11px}.diff u{display:flex;gap:6px;width:100%;margin-top:9px}.diff s{flex:1;height:6px;border-radius:9px}
.tabs{padding:12px}.tb{display:flex;gap:4px;padding:4px;background:#f9fafb;border-radius:99px;margin-bottom:12px}.tb button{flex:1;height:38px;border-radius:99px;font-size:12px;font-weight:700;color:#9ca3af}.tb .on{background:#fff;color:#111827;box-shadow:0 2px 10px rgba(0,0,0,.08)}.pane{display:none}.pane.on{display:block;animation:in .3s}
.ing{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:1px solid #f3f4f6;border-radius:14px;padding:14px;margin-bottom:8px}.ing i{flex:0 0 20px;height:20px;border:2px solid #e9d5ff;border-radius:50%}.ing.on i{background:#9333ea}.how{display:flex;gap:14px;padding:14px 4px}.how i{flex:0 0 28px;height:28px;border-radius:50%;border:2px solid #f3e8ff;color:#a855f7;font:700 11px/24px 'Open Sans';text-align:center}.tips{margin-top:20px}.tips h2{display:flex;align-items:center;gap:12px}.tips h2 i{width:36px;height:36px;border-radius:12px;background:#f3e8ff;display:grid;place-items:center}.tips blockquote{margin-top:14px;font-style:italic;color:#4b5563;line-height:1.65;font-size:13px}.how p{font-weight:600;line-height:1.65;font-size:13px}.nut{display:flex;justify-content:space-between;padding:15px 8px;border-bottom:1px solid #f3f4f6;color:#4b5563}.nut b{color:#111827;font-weight:600}
</style>`;

const root = $('edView').attachShadow({ mode: 'open' });
root.innerHTML = CSS + '<div class="app"></div>';
const app = root.querySelector('.app'), q = s => app.querySelector(s);
let timers = [], loop = 0, auto = false, busy = false, screen = '';
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const stopAll = () => { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(loop); busy = false; };
/* a tap hands control to the visitor; a loading step that has started still finishes */
const takeOver = () => { if (!auto) return; auto = false; if (screen === 'home' && !busy) stopAll(); };
const CLOCK = { home: '8:16', ask: '8:17', game: '8:17', gen: '8:17', plan: '8:18', recipe: '8:19' };
const clock = name => { screen = name; $('edTime').textContent = CLOCK[name]; $('edUrl').style.display = name === 'game' ? 'none' : ''; };
const show = (name, html) => { clock(name); app.innerHTML = html; };
const press = el => el && el.classList.add('press');
const scrollTo = (y, el = q('#sc')) => el && el.scrollTo({ top: y, behavior: 'smooth' });
const scrollToEl = (sel, pad = 80) => { const e = q(sel), s = q('#sc'); if (e && s) scrollTo(e.getBoundingClientRect().top - s.getBoundingClientRect().top < 0 ? 0 : s.scrollTop + (e.getBoundingClientRect().top - s.getBoundingClientRect().top) / (parseFloat($('edPhone').style.getPropertyValue('--s')) || 1) - pad); };
function toast(text) { q('.toast')?.remove(); app.insertAdjacentHTML('beforeend', `<div class="toast"><i>${ic('ok', 18, 2.2, '#9333ea')}</i>${text}<em>${ic('x', 14)}</em></div>`); const t = q('.toast'); setTimeout(() => t.remove(), 2400); }
function home() {
  show('home', HOME);
  q('#goDash').onclick = () => scrollToEl('.card', 76);
  q('#choose').onclick = () => { takeOver(); upload(); };
  q('.soft').onclick = upload;
  q('.white').onclick = upload;
  q('.chips').onclick = e => { const b = e.target.closest('.diet'); if (!b) return; app.querySelectorAll('.diet').forEach(d => d.classList.toggle('on', d === b)); };
  q('#gen').onclick = () => { stopAll(); generate(); };
  q('#serv').onchange = () => { const few = q('#serv').value === '3'; q('#len').options[0].text = `Auto (up to ${few ? 3 : 7} days)`; q('.hint').textContent = few ? 'Greyed-out durations need more groceries or fewer servings' : 'Applies to every meal'; };
}
function upload() {
  if (busy) return; busy = true;
  q('#drop').innerHTML = `<div class="spin"></div><div class="file"><span>aldi grocery receipt.jpg</span><b id="pc">0%</b></div><div class="prog"><i id="pg"></i></div><p>Uploading...</p>`;
  [8, 26, 47, 71, 90, 100].forEach((n, k) => later(220 * k, () => { q('#pg').style.width = n + '%'; q('#pc').textContent = n + '%'; }));
  later(1500, () => { q('#drop').innerHTML = `<div class="spin"></div><div class="note">Edible is analyzing your receipt...</div>`; });
  later(2900, uploaded);
}
const HEAD = sub => `<div class="mh"><h2>${ic('bag', 18, 2, '#9333ea')}Verify Ingredients</h2><p class="mut">${sub}</p>`;
function uploaded() {
  app.insertAdjacentHTML('beforeend', `<div class="shade"><div class="modal">${HEAD('AI is analyzing your receipt...')}</div><div class="wait"><div class="spin"></div>Extracting ingredients...<small>This typically takes 5-10 seconds</small></div></div></div>`);
  later(2200, () => {
    q('.shade .modal').innerHTML = `${HEAD('Double check the list before we generate your meal plan.')}<span class="x">${ic('x', 16)}</span></div><div class="list">${ITEMS.map(([a, b]) => `<div class="row"><i>${a}</i>${b}${ic('bin', 14)}</div>`).join('')}</div><div class="mf"><button class="confirm">✓ Confirm List</button><div class="foot"><span>12 items confirmed</span><span>Cancel</span></div></div>`;
    q('.confirm').onclick = confirm_;
    if (auto) { later(900, () => scrollTo(300, q('.list'))); later(2600, () => press(q('.confirm'))); later(3000, confirm_); }
  });
}
function confirm_() {
  stopAll();
  q('.shade')?.remove();
  q('#count').textContent = '22 items ready';
  q('#drop').innerHTML = `<div class="done">${ic('ok', 18, 2, '#16a34a')}Receipt uploaded successfully<small>${ic('pic', 12, 2, '#9333ea')} aldi grocery r... • 211.2 KB<br>OCR confidence: 90%</small><span class="x">${ic('x', 13)}</span></div><img class="shot" src="${img('receipt.jpg')}" alt="Grocery receipt"><button class="rep">Replace receipt</button>`;
  q('#ready').innerHTML = `<div class="ok">${ic('check', 16, 3, '#16a34a')}12 grocery items ready</div><div class="items">${ITEMS.map(([a, b]) => `<span>${a} ${b}${ic('x', 11)}</span>`).join('')}</div>`;
  toast('Confirmed 12 items! Ready to generate.'); scrollToEl('#drop', 140);
  if (auto) {
    later(2000, () => scrollToEl('#ready', 90));
    later(3800, () => scrollToEl('#diets'));
    later(5400, () => scrollToEl('#dur'));
    later(6400, () => { q('#serv').value = '3'; q('#serv').dispatchEvent(new Event('change')); });
    later(7500, () => press(q('#gen'))); later(8000, () => generate());
  }
}
function ask() {
  clock('ask');
  app.insertAdjacentHTML('beforeend', `<div class="shade soft"><div class="modal ask"><h2>Play while you wait?</h2><p>Catch the groceries, dodge the junk. Your plan will be ready before you lose a life.</p><button class="play">Play</button><button class="no">No thanks</button></div></div>`);
  q('.play').onclick = () => { auto = false; stopAll(); game(); };
  q('.no').onclick = () => { stopAll(); q('.shade').remove(); clock('gen'); cook(); };
  if (auto) { later(1500, () => press(q('.play'))); later(1900, game); }
}
function game() {
  show('game', `<div class="game"><div class="ghead"><i>${ic('basket', 18, 2, '#9333ea')}</i>Grocery Catch<span>Score<b id="score">0</b></span><em id="lives">♥♥♥</em><button id="quit" aria-label="Close game">${ic('x', 18)}</button></div><div class="basket"><img src="${img('basket.webp')}" alt=""></div></div>`);
  const G = q('.game'), B = q('.basket'), good = ['egg', 'cheese', 'carrot', 'apple', 'milk', 'tomato'], junk = ['shoe', 'teddy', 'battery', 'sock'];
  let bx = 196, tx = 196, items = [], n = 0, score = 0, lives = 3, wait = 0, prev = performance.now(), over = false;
  const scale = () => G.getBoundingClientRect().width / 393 || 1;
  const move = e => { auto = false; tx = (e.clientX - G.getBoundingClientRect().left) / scale(); };
  G.addEventListener('pointermove', move); G.addEventListener('pointerdown', move);
  const finish = () => { if (over) return; over = true; stopAll(); generate(true); };
  q('#quit').onclick = finish;
  const step = now => {
    const dt = Math.min(.05, Math.max(0, (now - prev) / 1000)); prev = now; wait -= dt;
    if (wait <= 0) { wait = .75; const bad = ++n % 4 === 0, el = document.createElement('div'); el.className = 'it'; const kind = bad ? junk[(n / 4) % 4 | 0] : good[n % 6]; el.innerHTML = `<img src="${img(kind + '.webp')}" alt="">`; G.append(el); items.push({ el, bad, kind, x: 40 + (n * 137) % 310, y: -50 }); }
    if (auto) { const next = items.filter(i => !i.bad && i.y < 670).sort((a, b) => b.y - a.y)[0]; if (next) tx = next.x; }
    bx += (Math.max(65, Math.min(328, tx)) - bx) * Math.min(1, dt * (auto ? 7 : 18)); B.style.transform = `translateX(${bx - 65}px)`;
    items = items.filter(i => {
      i.y += 290 * dt; i.el.style.transform = `translate(${i.x - 23}px,${i.y}px)`;
      const caught = i.y > 660 && i.y < 705 && Math.abs(i.x - bx) < 62;
      if (caught) { if (i.bad) q('#lives').textContent = '♥'.repeat(--lives); else { q('#score').textContent = ++score; if (score <= 9) B.insertAdjacentHTML('beforeend', `<img class="in" src="${img(i.kind + '.webp')}" style="left:${22 + (score * 37) % 58}px;top:${-8 + (score % 3) * 4}px" alt="">`); } }
      if (caught || i.y > 805) i.el.remove(); else return true;
    });
    if (lives <= 0 || (auto && score >= 7)) return finish();
    loop = requestAnimationFrame(step);
  };
  loop = requestAnimationFrame(step);
}
/* where each ingredient rests in the pan, and where it hangs after the flip */
const FOOD = [['carrot', 56, 104, 58, 34], ['broccoli', 31, 109, 33, 62], ['cheese', 73, 112, 73, 48], ['egg', 49, 108, 49, 72], ['tomato', 89, 110, 86, 59]];
function generate(played) {
  show('gen', `<div class="center"><div class="loader"><div class="art" id="art"><img class="pan" src="${img('pan-empty.webp')}" alt="">${FOOD.map(([f, px, py, ax, ay], k) => `<img class="food" src="${img(f + '.webp')}" style="--px:${px}px;--py:${py}px;--ax:${ax}px;--ay:${ay}px;animation-delay:${k * .025}s" alt="">`).join('')}<img class="pan" src="${img('pan-front.webp')}" alt=""></div><h3>Generating your meal plan</h3><div class="msg" id="msg">Building your meals...</div><p>Hang tight. This can take a minute. Your meal plan will be ready soon.</p><div class="bar"><i id="fill"></i></div>${played ? '<button class="again">Play game</button>' : ''}</div></div>`);
  later(60, () => q('#fill').style.width = played ? '50%' : '35%');
  if (played) { q('.again').onclick = () => { stopAll(); game(); }; cook(); } else later(4400, ask);
}
const DOC = `<svg viewBox="38 8 158 214" width="95" height="129" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M74 20H137L184 70V186Q184 210 160 210H74Q50 210 50 186V44Q50 20 74 20Z" fill="#fff"/><path d="M170 93Q173 93 173 100V190Q173 202 161 202H76Q105 188 155 187Q167 170 170 93Z" fill="#ede4fb"/><path d="M74 20H137L184 70V186Q184 210 160 210H74Q50 210 50 186V44Q50 20 74 20Z" stroke="#17121c" stroke-width="8"/><path d="M137 20V48Q139 69 162 70H184Z" fill="#c084fc" stroke="#17121c" stroke-width="8"/>${[[64, 36, '#9333ea'], [96, 80], [122, 80], [148, 80], [174, 52]].map(([y, w, c], k) => `<path class="ln l${k}" pathLength="1" d="M76 ${y}h${w}" stroke="${c || '#a855f7'}" stroke-width="10"/>`).join('')}</svg>`;
const DONE = `<svg style="margin-top:7px!important" viewBox="0 0 170 150" width="130" height="115" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle class="disc" cx="85" cy="75" r="56" fill="#22c55e"/><circle class="ring" pathLength="1" cx="85" cy="75" r="56" stroke="#16a34a" stroke-width="7" transform="rotate(-90 85 75)"/><path class="tick" pathLength="1" d="M59 77l19 19 35-39" stroke="#fff" stroke-width="12"/></svg>`;
function cook() {
  later(2600, () => { q('#msg').textContent = 'Writing your recipes...'; q('#fill').style.width = '76%'; q('#art').innerHTML = DOC; });
  later(7000, () => { q('#msg').textContent = 'Your plan is ready'; q('#fill').style.width = '100%'; q('#art').innerHTML = DONE; q('#art').style.height = '124px'; q('.again')?.remove(); $('edTime').textContent = '8:18'; });
  later(8900, () => plan(true));
}
function plan(fresh) {
  show('plan', PLAN());
  app.querySelectorAll('.meal').forEach(m => m.onclick = () => RECIPES[m.dataset.n] ? (stopAll(), recipe(m.dataset.n)) : toast('Open the Burritos or the Frittata'));
  if (!fresh) return;
  toast('Your meal plan is ready!');
  if (auto) { later(1800, () => scrollTo(360)); later(3800, () => scrollTo(800)); later(5600, () => press(app.querySelector('[data-n^="Broccoli"]'))); later(6200, () => recipe('Broccoli and Cheddar Frittata')); }
}
function recipe(n) {
  show('recipe', RECIPE(n));
  const tabs = [...app.querySelectorAll('.tb button')], panes = app.querySelectorAll('.pane');
  const tab = k => { tabs.forEach((b, i) => b.classList.toggle('on', i === k)); panes.forEach((p, i) => p.classList.toggle('on', i === k)); };
  tabs.forEach((b, k) => b.onclick = () => tab(k));
  app.querySelectorAll('.ing').forEach(b => b.onclick = () => b.classList.toggle('on'));
  q('#back').onclick = () => { stopAll(); plan(false); };
  if (auto) { later(2600, () => scrollToEl('#tabs', 70)); later(5200, () => tab(1)); later(6800, () => scrollTo(q('#sc').scrollTop + 320)); later(8600, () => tab(2)); }
}
function demo() { stopAll(); auto = !calm; home(); if (auto) { later(2600, () => scrollToEl('#drop', 130)); later(4200, () => press(q('#choose'))); later(4700, upload); } }
$('edGlass').addEventListener('pointerdown', takeOver);
$('edGlass').addEventListener('wheel', takeOver, { passive: true });

/* ---------- the kitchen ----------
   The room is a path-traced render (edible/kitchen*.webp). The rocket was rendered separately in the
   same room and light, so it can fly down and sit on the island. Flame, smoke and steam are drawn live. */
// where things sit in each render, as fractions of the image
const VIEWS = {
  wide: {aspect: [2, 1], crop: [0.1727, 0.5765, 0.1214, 0.3434], base: [0.2369, 0.8759], nozzle: [0.2369, 0.8426], pot: [0.283, 0.515]},
  tall: {aspect: [972, 1890], crop: [0.1203, 0.6453, 0.2529, 0.23], base: [0.2539, 0.8419], nozzle: [0.2539, 0.8207], pot: [0.181, 0.55]}
};
let world = null;
function build() {
  const cv = $('edWorld'), g = cv.getContext('2d');
  const load = src => { const i = new Image(); i.onload = () => paint(); i.src = src; return i; };
  const art = {};
  const view = () => {
    const k = innerWidth / innerHeight < .85 ? 'tall' : 'wide';
    art[k] = art[k] || { room: load(img(`kitchen-${k}.webp`)), ship: load(img(`rocket-${k}.webp`)) };
    return Object.assign({}, VIEWS[k], art[k]);
  };

  /* soft puffs built pixel by pixel, canvas gradients left coloured specks on iPhone */
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const makePuff = rgb => {
    const n = 128, al = new Float32Array(n * n), c = document.createElement('canvas'); c.width = c.height = n;
    for (let i = 0; i < 60; i++) { const a = rnd() * 6.283, d = rnd() * 30, px = 64 + Math.cos(a) * d * 1.2, py = 64 + Math.sin(a) * d * .7, r = 10 + rnd() * 16;
      for (let y = Math.max(0, py - r | 0); y < Math.min(n, py + r); y++) for (let x = Math.max(0, px - r | 0); x < Math.min(n, px + r); x++) { const f = 1 - Math.hypot(x - px, y - py) / r; if (f > 0) al[y * n + x] += .2 * f * (1 - al[y * n + x]); } }
    const d = c.getContext('2d').createImageData(n, n);
    for (let i = 0; i < n * n; i++) { d.data.set(rgb, i * 4); d.data[i * 4 + 3] = al[i] * 255; }
    c.getContext('2d').putImageData(d, 0, 0); return c;
  };
  const white = makePuff([255, 255, 255]);
  const tints = [white, makePuff([246, 228, 202]), makePuff([214, 196, 232]), makePuff([230, 188, 150])];
  const soft = (x, y, w, h, a, img) => { if (a <= .005) return; g.globalAlpha = Math.min(1, a); g.drawImage(img || white, x - w / 2, y - h / 2, w, h); g.globalAlpha = 1; };

  /* the atmosphere: puffs placed in a tall column of air that the camera falls through */
  const air = Array.from({ length: 110 }, () => ({ x: rnd() * 2 - 1, z: .4 + rnd() * 1.5, alt: rnd() * 12 - 1.5, s: .6 + rnd() * .7, c: rnd() * 4 | 0 })).sort((a, b) => b.z - a.z);
  const stars = Array.from({ length: 140 }, () => ({ x: rnd(), y: rnd(), r: .4 + rnd() * 1.1 }));
  const cover = Array.from({ length: 34 }, () => ({ x: rnd(), y: rnd(), s: .45 + rnd() * .5, v: rnd() - .5 }));
  const smoke = Array.from({ length: 22 }, (_, i) => ({ side: i % 2 ? 1 : -1, o: rnd(), r: .5 + rnd() * .8, y: rnd() }));

  let arrived = null, gone = null, t = 0, leaving = 0, last = 0, raf = 0, W = 0, H = 0;
  const clamp = u => Math.max(0, Math.min(1, u)), ease = u => u * u * (3 - 2 * u), lerp = (a, b, u) => a + (b - a) * u;
  const mix = (a, b, u) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u))).join(',')})`;
  /* smooth curve through [time, value, speed] keys, so the rocket never jumps or stalls */
  const curve = (keys, x) => {
    if (x >= keys[keys.length - 1][0]) return keys[keys.length - 1][1];
    let i = 0; while (x > keys[i + 1][0]) i++;
    const [t0, v0, m0] = keys[i], [t1, v1, m1] = keys[i + 1], d = t1 - t0, u = (x - t0) / d, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * d * m0 + (-2 * u3 + 3 * u2) * v1 + (u3 - u2) * d * m1;
  };

  function size() {
    W = innerWidth; H = innerHeight;
    const r = Math.min(devicePixelRatio || 1, 2); cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
    const s = $('edSlot'); $('edPhone').style.setProperty('--s', Math.min(s.clientWidth / 425, s.clientHeight / 882));
  }

  function flame(x, y, w, len, power) {
    g.save(); g.translate(x, y);
    [['255,110,30', 1, 1, .75], ['255,178,60', .68, .72, .9], ['255,246,214', .34, .42, 1]].forEach(([c, wk, lk, a]) => {
      const fw = w * wk, fl = len * lk * power * (.9 + Math.random() * .2), f = g.createLinearGradient(0, 0, 0, fl);
      f.addColorStop(0, `rgba(${c},${a})`); f.addColorStop(1, `rgba(${c},0)`); g.fillStyle = f;
      g.beginPath(); g.moveTo(-fw / 2, 0); g.quadraticCurveTo(-fw * .62, fl * .35, 0, fl); g.quadraticCurveTo(fw * .62, fl * .35, fw / 2, 0); g.fill();
    });
    g.restore();
  }

  function paintSky(thick, cam, front) {
    if (!front) {
      const sky = g.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, mix([7, 6, 26], [150, 134, 196], thick));
      sky.addColorStop(.55, mix([30, 22, 66], [214, 178, 190], thick));
      sky.addColorStop(1, mix([96, 70, 132], [243, 214, 178], thick));
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      g.fillStyle = '#fff';
      stars.forEach(s => { g.globalAlpha = clamp(1 - thick * 1.7) * .9; g.beginPath(); g.arc(s.x * W, s.y * H, s.r, 0, 7); g.fill(); });
      g.globalAlpha = 1;
    }
    const base = Math.max(W * .42, H * .34);
    air.forEach(c => {
      if ((c.z < .75) !== front) return;
      const y = H * .5 + (cam - c.alt) / c.z * H * .5, w = base * c.s / c.z;
      if (y < -w || y > H + w) return;
      soft(W * .5 + c.x / c.z * W * .62, y, w, w * .56, (front ? .72 : .95) * clamp(.25 + thick), tints[c.c]);
    });
  }

  /* a solid bank of cloud that hides the change between sky and kitchen */
  function deck(a, drift) {
    if (a <= 0) return;
    g.globalAlpha = Math.min(1, a); g.fillStyle = '#f4e6d2'; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
    const time = performance.now() / 1000;
    cover.forEach(c => { const s = Math.max(W, H) * c.s; soft(c.x * W + c.v * time * 20 % 60, ((c.y * 1.8 + drift) % 1.8 + 1.8) % 1.8 * H - .4 * H, s, s * .66, a * 1.1, tints[c.v > .2 ? 1 : 0]); });
  }

  function paint() {
    const v = view(), room = v.room, ship = v.ship;
    g.clearRect(0, 0, W, H);
    const time = performance.now() / 1000;
    const indoors = leaving ? leaving < 2.5 : t >= 3.9;

    /* where the room sits: cover the screen, keep the island in view, slow push in on arrival */
    const [aw, ah] = v.aspect, u = ease(clamp((t - 3.9) / 3.2)), out = leaving ? ease(clamp((leaving - .9) / 1.6)) : 0;
    const k = Math.max(W / aw, H / ah) * (1 + .07 * (1 - u) + .05 * out);
    const dw = aw * k, dh = ah * k, dx = (W - dw) / 2, dy = (H - dh) * .68;
    const padX = dx + v.base[0] * dw, padY = dy + v.base[1] * dh, cw = v.crop[2] * dw, ch = v.crop[3] * dh;

    /* where the rocket is: bx, by is the point between its feet */
    let bx, by, scale;
    if (!leaving) {
      bx = lerp(W / 2, padX, ease(clamp((t - 2.9) / 2)));
      by = curve([[0, -.02 * H, .42 * H], [2.2, .56 * H, .05 * H], [3.9, .6 * H, .08 * H], [6.1, padY, 0]], t);
      scale = lerp(.8, 1, ease(clamp((t - 1.5) / 3.5)));
    } else {
      const rise = clamp((leaving - .9) / 1.6);
      bx = lerp(padX, W / 2, ease(clamp((leaving - 1.6) / 1.4)));
      by = leaving < 2.5 ? padY - rise * rise * H * .42
        : curve([[2.5, padY - H * .42, -.5 * H], [3.3, .5 * H, -.14 * H], [4.5, -.12 * H, -1.1 * H]], leaving);
      scale = lerp(1, .8, ease(clamp((leaving - 1.6) / 2)));
    }
    const thrust = leaving ? clamp(leaving / .7) : clamp((6.3 - t) / .6);
    const thick = leaving ? clamp(1 - (leaving - 2.9) / 1.5) : ease(clamp(t / 3.4));
    const cam = leaving ? Math.pow(clamp((leaving - 2.5) / 2), 1.2) * 9 : 10.5 * (1 - ease(clamp(t / 4.3)));

    if (!indoors) paintSky(thick, cam, false);
    else if (room.complete && room.naturalWidth) {
      g.drawImage(room, dx, dy, dw, dh);
      /* steam off the pot */
      if (!calm) for (let i = 0; i < 7; i++) { const a = (time * .2 + i / 7) % 1; soft(dx + (v.pot[0] + Math.sin(a * 5 + i) * .006) * dw, dy + v.pot[1] * dh - a * dh * .1, dh * (.05 + a * .07), dh * (.05 + a * .07), Math.sin(a * Math.PI) * .42); }
      const near = 1 - clamp((padY - by) / (dh * .5));
      g.save(); g.translate(padX, padY); g.scale(1, .2);
      const sh = g.createRadialGradient(0, 0, 0, 0, 0, cw * .62);
      sh.addColorStop(0, `rgba(40,34,30,${.42 * near})`); sh.addColorStop(.55, `rgba(40,34,30,${.18 * near})`); sh.addColorStop(1, 'rgba(40,34,30,0)');
      g.fillStyle = sh; g.beginPath(); g.arc(0, 0, cw * .62, 0, 7); g.fill(); g.restore();
    }

    /* the rocket, with a little sway while it is still in the air */
    const air01 = indoors ? clamp((padY - by) / (H * .2)) : 1;
    bx += calm ? 0 : Math.sin(time * 2.1) * 3 * air01;
    const nx = bx + (v.nozzle[0] - v.base[0]) * dw * scale, ny = by + (v.nozzle[1] - v.base[1]) * dh * scale;
    if (thrust > 0) {
      const glow = g.createRadialGradient(nx, ny + ch * .08, 0, nx, ny + ch * .08, cw * .8);
      glow.addColorStop(0, `rgba(255,170,70,${.45 * thrust})`); glow.addColorStop(1, 'rgba(255,170,70,0)');
      g.fillStyle = glow; g.fillRect(nx - cw, ny - cw, cw * 2, cw * 2);
      const room_ = indoors ? Math.max(padY - ny, 4) + ch * .05 + (padY - by > ch * .3 ? ch * .35 : 0) : ch * .6;
      flame(nx, ny, cw * .24 * scale, Math.min(ch * .55, room_), thrust);
    }
    if (ship.complete && ship.naturalWidth) g.drawImage(ship, bx + (v.crop[0] - v.base[0]) * dw * scale, by + (v.crop[1] - v.base[1]) * dh * scale, cw * scale, ch * scale);

    if (indoors) {
      /* exhaust rolling out across the pad and marble */
      const blast = leaving ? thrust * clamp(1 - (padY - by) / (ch * .6)) : thrust * clamp((t - 4.7) / .9);
      if (blast > 0) smoke.forEach(q => { const a = (time * .9 + q.o) % 1; soft(padX + q.side * cw * (.15 + a * 1.25), padY - q.y * ch * .08 * a, cw * q.r * (.35 + a * .7), cw * q.r * (.22 + a * .4), blast * (1 - a) * .85); });
    } else paintSky(thick, cam, true);

    deck(leaving ? Math.min(clamp((leaving - 1.8) / .6), clamp((3.3 - leaving) / .6)) : Math.min(clamp((t - 3.1) / .75), clamp((5 - t) / .9)), leaving ? leaving * .9 : -t * .9);
  }

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (leaving) leaving += dt; else t += dt;
    const room = view().room;
    if (!leaving && t > 3.9 && !(room.complete && room.naturalWidth)) t = 3.9; /* wait in the clouds for the picture */
    if (window.solar) solar.thrust = (leaving ? clamp(leaving / .7) : clamp((6.3 - t) / .6)) * .8;
    paint();
    if (gone && leaving > 4.5) { const done = gone; gone = null; done(); }
    if (arrived && t > 6.8) { const done = arrived; arrived = null; done(); }
    if (!calm) raf = requestAnimationFrame(frame);
  }
  const run = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame); };
  return {
    size,
    start(done) { leaving = 0; gone = null; arrived = done; t = calm ? 8 : 0; size(); run(); },
    depart(done) { arrived = null; t = Math.max(t, 8); leaving = .001; gone = done; run(); },
    stop() { arrived = gone = null; cancelAnimationFrame(raf); },
    skip() { arrived = null; if (!leaving) t = Math.max(t, 8); },
    redraw() { if (calm) raf = requestAnimationFrame(frame); }
  };
}
addEventListener('resize', () => { if (box.classList.contains('on')) { world.size(); world.redraw(); } });

/* ---------- there and back ---------- */
let trip = [], here = false, leaving = false;
const step = (ms, fn) => trip.push(setTimeout(fn, calm ? 0 : ms));
function land() {
  if (solar.landed) return;
  solar.landed = true; here = true; document.body.classList.add('ed');
  step(850, () => veil.classList.add('on'));
  step(1500, () => {
    world = world || build(); box.classList.add('on'); solar.covered = true; stopAll(); auto = false; home(); $('edPeek').textContent = 'See the kitchen';
    world.start(() => { box.classList.add('up'); demo(); }); step(80, () => veil.classList.remove('on'));
  });
}
function back() {
  veil.classList.add('on');
  step(580, () => { if (world) world.stop(); box.classList.remove('on', 'up'); solar.covered = false; solar.landed = false; here = leaving = false; document.body.classList.remove('ed'); veil.classList.remove('on'); });
}
function takeoff() {
  if (!here || leaving) return;
  leaving = true; trip.forEach(clearTimeout); trip = []; stopAll(); box.classList.remove('up');
  if (calm || !box.classList.contains('on')) back(); else world.depart(back);
}
$('edOff').onclick = takeoff;
$('edReplay').onclick = () => { if (!world) return; box.classList.add('up'); world.skip(); $('edPeek').textContent = 'See the kitchen'; demo(); };
$('edPeek').onclick = () => { if (!world) return; const up = box.classList.toggle('up'); world.skip(); $('edPeek').textContent = up ? 'See the kitchen' : 'Open the app'; if (!up) stopAll(); else if (screen !== 'plan' && screen !== 'recipe') demo(); };
addEventListener('keydown', e => { if (!here) return; e.stopImmediatePropagation(); if (e.key === 'Escape') takeoff(); }, true);

const btn = document.createElement('button');
btn.className = 'btn main'; btn.id = 'edLand'; btn.textContent = 'Land on Edible'; btn.onclick = land;
document.querySelector('#panel .row').prepend(btn);
/* build this world ahead of time, once the rocket has parked here, so landing doesn't freeze */
let soon = 0;
const prepare = () => {
  if (world || btn.hidden) return;
  if (window.solar.moving || window.solar.landed) { soon = setTimeout(prepare, 250); return; }
  world = build(); if (world.warm) world.warm();
};
const sync = () => { const has = $('title').textContent === 'Edible'; btn.hidden = !has; if (has) $('visit').hidden = true; clearTimeout(soon); if (has) soon = setTimeout(prepare, 500); };
new MutationObserver(sync).observe($('title'), { childList: true });
sync();
const other = solar.land;
solar.land = () => { if (!btn.hidden) land(); else if (other) other(); };
})();
