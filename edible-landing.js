// Landing on Edible (Jupiter): drop through cream clouds onto a kitchen island, then use the app on a phone.
(() => {
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const img = n => (window.EDIBLE_IMG && EDIBLE_IMG[n]) || 'edible/' + n;

document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Open+Sans:wght@400;500;600;700;800&display=swap"><style>
body.ed :is(#panel,#map,#topContact,#soundBtn){opacity:0!important;pointer-events:none}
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
#edBar{position:absolute;bottom:7px;left:50%;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#000;pointer-events:none}
#edSide{display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:auto}
#edSide .row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
#edSide small{color:#fff;font-size:12px;background:rgba(24,20,30,.72);padding:3px 10px;border-radius:99px}
#edSide .btn:not(.main){background:rgba(24,20,30,.78);color:#fff;border-color:rgba(255,255,255,.22)}
@media(max-width:760px){#edSide{order:-1}#edSide .row{gap:6px}#edSide .btn{padding:9px 10px;font-size:12px;white-space:nowrap}#edSide small{font-size:11px}}
@media(min-width:761px){#edSide{position:absolute;right:28px;top:22px;align-items:flex-end}#edSide .row{flex-direction:column;align-items:stretch;text-align:center}}
@media(prefers-reduced-motion:reduce){#edPhone{transition:none}}
</style>`);

const box = document.createElement('div'); box.id = 'edBox';
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Inside planet Edible');
box.innerHTML = `<canvas id="edWorld"></canvas><div id="edStage">
 <div id="edSlot"><div id="edPhone">
  <i style="left:-4px;top:150px;height:34px"></i><i style="left:-4px;top:215px;height:66px"></i><i style="left:-4px;top:296px;height:66px"></i><i style="right:-4px;top:250px;height:104px"></i>
  <div id="edGlass">
   <div id="edStatus"><span>9:41</span><svg width="72" height="14" viewBox="0 0 72 14" fill="#000" aria-hidden="true"><path d="M0 9h3v4H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z"/><path d="M33 3c3 0 6 1 8 3l-2 2c-3-3-9-3-12 0l-2-2c2-2 5-3 8-3zm0 5c1.5 0 3 .6 4 1.6L33 13l-4-3.4c1-1 2.5-1.6 4-1.6z"/><rect x="47" y="1" width="21" height="12" rx="3.5" fill="none" stroke="#000" opacity=".5"/><rect x="49" y="3" width="17" height="8" rx="2"/></svg></div>
   <div id="edIsland"></div><div id="edView"></div><div id="edBar"></div>
  </div></div></div>
 <div id="edSide"><div class="row"><a class="btn main" style="--c:#c6a0f6" href="https://tryediblee.com/" target="_blank" rel="noopener">Visit Edible</a><button class="btn" id="edReplay">Replay</button><button class="btn" id="edPeek">See the kitchen</button><button class="btn" id="edOff">Take off</button></div><small>Demo with a sample receipt</small></div>
</div>`;
const veil = document.createElement('div'); veil.id = 'edVeil';
document.body.append(box, veil);

/* ---------- the phone ---------- */
const P = { doc: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7', up: 'M6 3h9l4 4v14H6zM12 18v-7M9 14l3-3 3 3', cam: 'M3 8h4l2-3h6l2 3h4v11H3zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', menu: 'M4 6h16M4 12h16M4 18h16', right: 'm9 18 6-6-6-6', left: 'M19 12H5M11 6l-6 6 6 6', check: 'M5 12l4 4 10-10', down: 'M12 3v12M7 10l5 5 5-5M5 21h14', heart: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z', share: 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 10.5l6.8-4M8.6 13.5l6.8 4', clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', hat: 'M7 21h10M7 17h10v-4a4 4 0 0 0-1-8 4.5 4.5 0 0 0-8 0 4 4 0 0 0-1 8z', users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 11a3 3 0 0 0 0-6M22 21a6 6 0 0 0-4-6', bin: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14', scale: 'M12 4v16M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', flame: 'M12 3c4 5 1 7 5 10-1 4-3 8-5 8s-7-2-6-9c2 3 5 2 3-2z', leaf: 'M5 19c0-9 5-14 15-14 0 10-6 15-15 14zM4 21l8-8', meat: 'M5 5l14 14M19 5L5 19', sprout: 'M12 21v-9M12 12C7 12 5 9 5 5c5 0 7 2 7 7zM12 12c4 0 7-2 7-6-4 0-7 2-7 6z', wheat: 'M4 9h16v10H4zM4 14h16', dumb: 'M4 4h7v7H4zM13 13h7v7h-7z', wave: 'M4 18C6 8 14 4 20 4c0 8-6 16-16 14zM4 20l10-10' };
const ic = (n, s = 16, w = 2, c = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const logo = `<img src="${img('logo.webp')}" width="30" height="29" alt="">`;
const HEADER = `<header><b>${logo}Edible</b><span class="dash"><i>A</i>My Dashboard <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#9ca3af"><path d="m2 3 3 3 3-3"/></svg></span>${ic('menu', 22)}</header>`;
const ITEMS = [['3 lb', 'Chicken Thighs'], ['19.2 oz', 'Ground Turkey'], ['12 ct', 'Eggs, Large'], ['32 oz', 'Spaghetti'], ['15 oz', 'Black Beans'], ['2 x 14.5 oz', 'Diced Tomatoes'], ['8 oz', 'Tomato Sauce'], ['1 bag', 'Frozen Broccoli'], ['3 ct', 'Yellow Onions'], ['3 bulbs', 'Garlic'], ['16 oz', 'Shredded Cheddar'], ['10 ct', 'Flour Tortillas']];
const DIETS = [['Balanced', 'scale', '#16a34a'], ['Keto', 'flame', '#d97706'], ['Vegan', 'leaf', '#059669'], ['Paleo', 'meat', '#ea580c'], ['Vegetarian', 'sprout', '#16a34a'], ['Low-Carb', 'wheat', '#0284c7'], ['High-Protein', 'dumb', '#dc2626'], ['Mediterranean', 'wave', '#2563eb']];
const DAYS = [['Breakfast Burritos', 'burrito-s', 'Chicken Quesadillas', 'quesadillas', 'Spaghetti with Meat Sauce', 'spaghetti'], ['Chilaquiles with Fried Eggs', 'chilaquiles', 'Turkey Chili', 'chili', 'Chicken Tinga Tacos', 'tacos'], ['Broccoli and Cheddar Frittata', 'frittata-s', 'Chicken Enchiladas', 'enchiladas', 'Baked Spaghetti', 'baked']];
const RECIPES = {
  'Broccoli and Cheddar Frittata': { img: 'frittata', day: 'Day 3', meal: 'Breakfast', t: ['10m', '18m', '28m', '3'], level: ['Hard', '#ef4444', 3, '28 min · 8 steps'],
    ing: ['6 large eggs', '1 cup frozen broccoli florets', '1/3 cup shredded cheddar cheese', '1/3 yellow onion, diced', '1 garlic clove, minced', '1.5 tbsp olive oil', '1 flour tortilla (10-inch), cut into wedges and warmed', 'Salt and black pepper'],
    how: ['Preheat oven to 400°F.', 'Heat 1 tbsp olive oil in a 10-inch oven-safe skillet over medium heat. Add 1/3 of a diced yellow onion and sauté for 2 minutes until softened. Add 1 minced garlic clove and cook for 30 seconds until fragrant.', 'Add 1 cup frozen broccoli florets to the skillet and cook for 3-4 minutes, stirring occasionally, until heated through and any excess moisture has evaporated.', 'While the broccoli cooks, whisk together 6 large eggs in a bowl with salt and black pepper.', 'Pour the eggs over the vegetables, scatter the cheddar on top and bake until set.'], nut: [] },
  'Breakfast Burritos': { img: 'burrito', day: 'Day 1', meal: 'Breakfast', t: ['8m', '12m', '20m', '1'], level: ['Medium', '#f59e0b', 2, '20 min · 6 steps'],
    ing: ['2 large eggs', '1 flour tortilla (8-inch)', '1/4 cup black beans', '1/2 cup diced tomatoes', '1/4 cup diced yellow onion', '1/4 tsp minced garlic', '1/4 cup shredded cheddar', '1 tbsp olive oil', '1/4 tsp cumin', '1/8 tsp salt', 'Pinch of black pepper'],
    how: ['Heat 1 tbsp olive oil in a skillet over medium heat. Add 1/4 cup diced yellow onion and sauté for 2 minutes until softened.', 'Add 1/2 cup diced tomatoes and 1/4 tsp minced garlic, cooking for 1 minute. Season with cumin, salt and pepper. Set salsa aside.', 'In the same skillet, scramble 2 large eggs until just set, about 2 minutes. Remove and set aside.', 'Warm the tortilla, fill with eggs, beans, cheddar and salsa, then roll tightly.'], nut: [['Calories', '525kcal'], ['Protein', '25.3g'], ['Carbohydrates', '43.4g'], ['Fat', '28.3g'], ['Dietary Fibre', '6.4g'], ['Sugars', '1.6g'], ['Sodium', '1293mg']] } };

const receipt = `<svg viewBox="0 0 90 120" width="90" height="120"><path d="M6 2h78v116l-6-4-7 4-7-4-7 4-6-4-7 4-7-4-7 4-7-4-7 4-6-4z" fill="#fdfcf8" stroke="#d6d3cc"/><text x="45" y="16" text-anchor="middle" font="700 9px sans-serif" font-size="9" font-weight="700">SAMPLE MART</text>${Array.from({ length: 12 }, (_, i) => `<path d="M14 ${26 + i * 6.4}h${30 + (i * 7) % 18}M68 ${26 + i * 6.4}h9" stroke="#777" stroke-width="2"/>`).join('')}<text x="14" y="109" font-size="8" font-weight="700">TOTAL</text><text x="62" y="109" font-size="8" font-weight="700">$29.26</text></svg>`;

const HOME = `${HEADER}<div class="scroll" id="sc">
 <section class="hero"><span class="badge">1K+ plans generated for 100+ home cooks</span><h1>Turn your <em>groceries</em> into meal plans instantly</h1><p>Upload a grocery receipt or paste your grocery list and get a personalized, diet-friendly plan that uses only what you bought.</p><button class="pill big" id="goDash">Go to My Dashboard</button><div class="proof"><span class="faces"><i></i><i></i><i></i></span><span><b>★★★★★</b><br>Trusted by 100+ home cooks</span></div></section>
 <div class="card"><div class="lb">${ic('doc', 16, 2, '#c6a0f6')}Paste your grocery list:</div><textarea placeholder="e.g., chicken breast, quinoa, spinach, eggs, yogurt, berries, tofu, broccoli…" aria-label="Grocery list"></textarea><button class="pill soft">Use this text</button><hr>
  <div class="lb">${ic('doc', 16, 2, '#c6a0f6')}Or upload a receipt photo:</div><div class="drop" id="drop">${ic('up', 44, 1.6, '#c6a0f6')}<h3>Upload your grocery receipt or shopping list</h3><p>We support receipts from major stores • JPG, PNG, PDF</p><button class="pill" id="choose">${ic('up')}Choose File</button><button class="pill white">${ic('cam')}Take Photo</button><small>💡 Tip: Upload a clear photo for best results</small></div>
  <div id="ready"></div><hr id="diets"><h2>Select your preferred diet</h2><p class="mut">We'll create meals that match your lifestyle</p><span class="pop">MOST POPULAR</span><div class="chips">${DIETS.map(([n, i, c], k) => `<button class="diet${k ? '' : ' on'}"><i style="color:${k ? c : '#fff'}">${ic(i, 14)}</i>${n}</button>`).join('')}</div>
  <hr id="dur"><h2>Select your plan duration</h2><p class="mut">Choose how long you want your meal plan to last</p><label>Plan length<select><option>Auto (up to 7 days)</option><option>3 days</option></select></label><label>Servings<select id="serv"><option>1</option><option>2</option><option>3</option></select></label><p class="hint">Applies to every meal</p><button class="gen" id="gen">Generate Plan</button></div></div>`;

const PLAN = () => `${HEADER}<div class="scroll" id="sc"><div class="actions"><button>${ic('down', 15, 2, '#9333ea')}Download Plan (PDF)</button><button>${ic('doc', 15, 2, '#d97706')}Download All Recipes</button><button class="dark">Save to Account</button></div>
${DAYS.map((d, i) => `<h2 class="day">Day ${i + 1}</h2>${['Breakfast', 'Lunch', 'Dinner'].map((m, k) => `<div class="ml ${m[0]}">${m}</div><button class="meal" data-n="${d[k * 2]}"><img src="${img(d[k * 2 + 1] + '.jpg')}" alt=""><b>${d[k * 2]}</b>${ic('right', 16, 2, '#d1d5db')}</button>`).join('')}`).join('')}</div>`;

const RECIPE = n => { const r = RECIPES[n]; return `<div class="ctrls"><button id="back" aria-label="Back">${ic('left', 18, 2.4)}</button><span><button aria-label="Download">${ic('down', 18)}</button><button aria-label="Save">${ic('heart', 18, 2, '#e11d48')}</button><button aria-label="Share">${ic('share', 18)}</button></span></div><div class="scroll" id="sc">
 <img class="heroimg" src="${img(r.img + '.jpg')}" alt="${n}"><div class="rhead"><div class="badges"><span>${r.day}</span><em>${r.meal}</em></div><h1>${n}</h1><div class="stats">${[['Prep', 'clock', '#f97316'], ['Cook', 'hat', '#10b981'], ['Total', 'clock', '#9333ea'], ['Servings', 'users', '#3b82f6']].map(([l, i, c], k) => `<div><i style="background:${c}14">${ic(i, 20, 2, c)}</i><span><small>${l}</small><b>${r.t[k]}</b></span></div>`).join('')}</div><button class="cook">${ic('hat')}Enter Cooking Mode</button></div>
 <div class="card diff"><h2 style="border-color:${r.level[1]}">Difficulty</h2><div><i style="color:${r.level[1]};background:${r.level[1]}14">${ic('hat', 20)}</i><span><b style="color:${r.level[1]}">${r.level[0]}</b><small>${r.level[3]}</small><u>${[0, 1, 2].map(k => `<s style="background:${k < r.level[2] ? r.level[1] : '#e5e7eb'}"></s>`).join('')}</u></span></div></div>
 <div class="card tabs" id="tabs"><div class="tb"><button class="on" data-t="0">Ingredients (${r.ing.length})</button><button data-t="1">Method</button>${r.nut.length ? '<button data-t="2">Nutrition</button>' : ''}</div>
  <div class="pane on">${r.ing.map(x => `<button class="ing"><i></i>${x}</button>`).join('')}</div><div class="pane">${r.how.map((x, k) => `<div class="how"><i>${k + 1}</i><p>${x}</p></div>`).join('')}</div><div class="pane">${r.nut.map(([a, b]) => `<div class="nut"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div></div>`; };

const CSS = `<style>:host{display:block;width:393px;height:805px;color-scheme:light}*{box-sizing:border-box;margin:0;padding:0}button,select,textarea{font:inherit;color:inherit}button{cursor:pointer;border:0;background:none}
.app{position:relative;width:393px;height:805px;background:#faf5ff;color:#111827;font-family:'Open Sans',system-ui,sans-serif;font-size:14px;overflow:hidden}
.scroll{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none;padding-bottom:40px}
header{position:absolute;z-index:5;left:12px;right:12px;top:8px;height:58px;border-radius:999px;background:rgba(255,255,255,.86);backdrop-filter:blur(12px);box-shadow:0 8px 32px rgba(0,0,0,.08);display:flex;align-items:center;justify-content:space-between;padding:0 16px}header b{display:flex;gap:8px;align-items:center;font-size:17px;font-weight:800}
.dash{display:flex;align-items:center;gap:8px;border:1px solid #e5e7eb;border-radius:99px;padding:4px 12px 4px 4px;font-size:13px;font-weight:600}.dash i{width:28px;height:28px;border-radius:50%;background:#689f38;color:#fff;font-style:normal;display:grid;place-items:center}
.hero{text-align:center;padding:92px 16px 32px}.badge{display:inline-block;background:#fff;border-radius:99px;box-shadow:0 4px 12px rgba(0,0,0,.08);padding:9px 14px;font-size:11px;font-weight:700;color:#374151}
h1{font:700 32px/1.15 Montserrat,sans-serif;letter-spacing:-.025em;margin:22px 0}h1 em{font-style:normal;color:#a855f7}.hero p{color:#6b7280;line-height:1.65;font-size:14px;margin-bottom:28px}
.pill{width:100%;height:46px;border-radius:99px;background:#c6a0f6;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;margin-top:10px;box-shadow:0 8px 20px rgba(198,160,246,.4)}.pill.big{width:280px;margin:0 auto;height:50px}.pill.soft{background:#dcc6fb;color:#666}.pill.white{background:#fff;border:2px solid #e6d8fb;box-shadow:none}
.proof{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:22px;font-size:12px;color:#6b7280;text-align:left}.proof b{color:#facc15}.faces{display:flex}.faces i{width:34px;height:34px;border-radius:50%;border:2px solid #fff;margin-left:-9px;background:#3a5a57}.faces i+i{background:#7fb6c9}.faces i+i+i{background:#d8b37a}
.card{margin:0 16px 20px;background:#fff;border-radius:16px;box-shadow:0 2px 16px rgba(0,0,0,.05);padding:20px}.lb{display:flex;gap:8px;align-items:center;font-weight:700;margin-bottom:12px}textarea{background:#fff;width:100%;height:96px;resize:none;border:2px solid #f3f4f6;border-radius:12px;padding:12px;outline-color:#c6a0f6}hr{border:0;border-top:1px solid #f0f0f3;margin:22px 0}
.drop{border:2px dashed #d1d5db;border-radius:12px;padding:20px 14px;text-align:center}.drop h3{font-size:15px;margin:10px 0 6px}.drop p,.mut{font-size:12px;color:#6b7280}.drop small{display:block;font-size:11px;color:#888;margin-top:14px}
.prog{height:6px;border-radius:9px;background:#e5e7eb;overflow:hidden;margin:8px 0 16px}.prog i{display:block;height:100%;width:0;background:#c6a0f6;transition:width 1.4s}.spin{width:44px;height:44px;border-radius:50%;border:3px solid #eee;border-top-color:#c6a0f6;margin:30px auto 22px;animation:sp .9s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}.file{display:flex;justify-content:space-between;font-size:13px;color:#6b7280}.rep{color:#c084fc;font-weight:700;font-size:13px;margin-top:14px}
.ok{display:flex;gap:8px;align-items:center;font-weight:700;margin:20px 0 12px}.items{display:flex;flex-wrap:wrap;gap:8px}.items span{border:1px solid #e5e7eb;background:#f9fafb;border-radius:99px;padding:7px 12px;font-size:11px}
h2{font-size:17px;font-weight:700;margin-bottom:4px}.pop{display:inline-block;margin:14px 0 10px;font-size:10px;font-weight:800;letter-spacing:.12em;color:#9333ea;background:#faf5ff;border-radius:99px;padding:5px 10px}.chips{display:flex;flex-wrap:wrap;gap:10px}
.diet{display:flex;align-items:center;gap:9px;height:46px;padding:0 16px 0 9px;border:1px solid #f0f0f3;border-radius:99px;font-weight:700;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.04)}.diet i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#f7f7fb}.diet.on{background:#16a34a;color:#fff;box-shadow:0 8px 20px rgba(22,163,74,.3)}.diet.on i{background:rgba(255,255,255,.2);color:#fff!important}
label{display:block;margin-top:14px;font-size:11px;font-weight:800;color:#6b7280}select{display:block;width:100%;height:44px;border:2px solid #e5e7eb;border-radius:12px;background:#f9fafb;padding:0 12px;margin-top:6px;font-size:13px;font-weight:700;color:#111827}.hint{font-size:10px;color:#9ca3af;margin-top:6px}.gen{margin-top:18px;height:48px;padding:0 24px;border-radius:12px;background:#9333ea;color:#fff;font-weight:700}
.press{transform:scale(.95);box-shadow:0 0 0 3px #9333ea!important}
.toast{position:absolute;z-index:9;left:16px;right:16px;bottom:34px;background:#fff;border:1px solid #e5e7eb;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,.12);padding:14px;display:flex;gap:10px;align-items:center;font-size:13px;animation:in .35s}@keyframes in{from{opacity:0;transform:translateY(14px)}}
.shade{position:absolute;z-index:8;inset:0;background:rgba(40,20,60,.42);display:flex;flex-direction:column;justify-content:center;padding:16px;animation:fade .25s}@keyframes fade{from{opacity:0}}
.modal{background:#fff;border-radius:22px;padding:20px;animation:in .35s}.modal h2{color:#111}.list{height:330px;overflow-y:auto;scrollbar-width:none;margin:14px 0}.row{display:flex;align-items:center;gap:12px;border:1px solid #f0f0f3;border-radius:12px;padding:10px;margin-bottom:8px;font-size:13px}.row i{font-style:normal;width:84px;background:#f9fafb;border-radius:8px;padding:6px;text-align:center}.row svg{margin-left:auto;color:#9ca3af}.confirm{width:100%;height:46px;border-radius:12px;background:#16a34a;color:#fff;font-weight:700}.foot{display:flex;justify-content:space-between;font-size:12px;color:#9ca3af;margin-top:12px}
.ask{text-align:center}.ask p{color:#6b7280;font-size:13px;line-height:1.6;margin:10px 0 20px}.ask .play{width:100%;height:46px;border-radius:14px;background:#7e22ce;color:#fff;font-weight:700}.ask .no{margin-top:16px;color:#7e22ce;font-weight:700;font-size:13px}
.game{position:absolute;inset:0;background:radial-gradient(#fff,#f3e8ff);touch-action:none;overflow:hidden}.ghead{position:absolute;left:16px;right:16px;top:14px;display:flex;align-items:center;gap:10px;font-weight:800}.ghead span{margin-left:auto;background:#fff;border-radius:14px;padding:6px 12px;font-size:13px;box-shadow:0 2px 10px rgba(0,0,0,.06)}.ghead em{font-style:normal;color:#e879a8;background:#fff;border-radius:14px;padding:6px 10px}.it{position:absolute;width:46px;height:46px;left:0;top:0;font-size:36px;text-align:center;line-height:46px}.it img{width:100%}
.basket{position:absolute;bottom:40px;left:0;width:130px;height:67px}
.center{height:100%;display:grid;place-items:center;padding:16px}.loader{width:100%;background:#fff;border-radius:32px;box-shadow:0 20px 60px rgba(107,33,168,.1);padding:34px 18px;text-align:center}
.art{position:relative;width:170px;height:150px;margin:0 auto 20px}.art>img{position:absolute;left:0;top:56px;width:170px}.food{position:absolute;width:38px;top:82px;animation:toss 1.5s infinite}@keyframes toss{0%,12%{transform:none}48%{transform:translateY(var(--h)) rotate(180deg)}84%,100%{transform:rotate(360deg)}}
.art svg path.w{stroke-dasharray:80;stroke-dashoffset:80;animation:wr 3s linear infinite}@keyframes wr{30%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}
.loader h3{font-size:19px}.loader .msg{color:#9ca3af;font-weight:700;margin:14px 0}.loader p{font-size:12px;color:#b4b8c0;line-height:1.6}.bar{height:8px;border-radius:9px;background:#f3e8ff;margin-top:20px;overflow:hidden}.bar i{display:block;height:100%;width:6%;background:linear-gradient(90deg,#a855f7,#9333ea);border-radius:9px;transition:width 1.6s cubic-bezier(.4,0,.2,1)}
.actions{padding:84px 16px 0;display:flex;flex-direction:column;align-items:center;gap:10px}.actions button{display:flex;gap:8px;align-items:center;background:#fff;border-radius:14px;padding:11px 18px;font-weight:700;font-size:13px;box-shadow:0 4px 16px rgba(0,0,0,.06)}.actions .dark{background:#1f2937;color:#fff}
.day{margin:28px 16px 12px;font-size:19px;font-weight:800}.ml{margin:14px 16px 8px;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.ml.B{color:#92400e}.ml.L{color:#065f46}.ml.D{color:#5b21b6}
.meal{width:361px;margin-left:16px;display:flex;align-items:center;gap:12px;text-align:left;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:8px 14px 8px 8px;box-shadow:0 2px 12px rgba(0,0,0,.05)}.meal img{width:50px;height:50px;border-radius:11px;object-fit:cover}.meal b{flex:1;font-size:13px}
.ctrls{position:absolute;z-index:6;left:12px;right:12px;top:10px;display:flex;justify-content:space-between}.ctrls span{display:flex;gap:8px}.ctrls button{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.86);box-shadow:0 4px 18px rgba(0,0,0,.14);display:grid;place-items:center}
.heroimg{width:393px;height:250px;object-fit:cover;display:block}.rhead{background:#fff;padding:20px;margin-bottom:20px}.badges{display:flex;gap:12px;align-items:center;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#9ca3af}.badges em{font-style:normal;background:#f9fafb;border-radius:99px;padding:6px 18px;color:#6b7280}.rhead h1{font:700 21px/1.3 'Open Sans';margin:14px 0 20px}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:14px}.stats div,.diff div{display:flex;gap:12px;align-items:center}.stats i,.diff i{width:44px;height:44px;border-radius:14px;display:grid;place-items:center}.stats small{display:block;font-size:9px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#9ca3af}.cook{width:100%;height:46px;margin-top:20px;border-radius:14px;background:#c6a0f6;font-weight:700;display:flex;gap:8px;align-items:center;justify-content:center}
.diff h2{border-left:5px solid;padding-left:12px;margin-bottom:18px}.diff span{flex:1;display:flex;flex-wrap:wrap;justify-content:space-between}.diff small{color:#9ca3af;font-size:11px}.diff u{display:flex;gap:6px;width:100%;margin-top:9px}.diff s{flex:1;height:6px;border-radius:9px}
.tabs{padding:12px}.tb{display:flex;gap:4px;padding:4px;background:#f9fafb;border-radius:99px;margin-bottom:12px}.tb button{flex:1;height:38px;border-radius:99px;font-size:12px;font-weight:700;color:#9ca3af}.tb .on{background:#fff;color:#111827;box-shadow:0 2px 10px rgba(0,0,0,.08)}.pane{display:none}.pane.on{display:block;animation:in .3s}
.ing{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:1px solid #f3f4f6;border-radius:14px;padding:14px;margin-bottom:8px}.ing i{flex:0 0 20px;height:20px;border:2px solid #e9d5ff;border-radius:50%}.ing.on i{background:#9333ea}.how{display:flex;gap:14px;padding:14px 4px}.how i{flex:0 0 28px;height:28px;border-radius:50%;border:2px solid #f3e8ff;color:#a855f7;font:700 11px/24px 'Open Sans';text-align:center}.how p{font-weight:600;line-height:1.65;font-size:13px}.nut{display:flex;justify-content:space-between;padding:15px 8px;border-bottom:1px solid #f3f4f6;color:#4b5563}.nut b{color:#111827}
</style>`;

const root = $('edView').attachShadow({ mode: 'open' });
root.innerHTML = CSS + '<div class="app"></div>';
const app = root.querySelector('.app'), q = s => app.querySelector(s);
let timers = [], loop = 0, auto = false, screen = '';
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const stopAll = () => { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(loop); };
/* a tap hands control to the visitor; timers that finish a loading step still need to run */
const takeOver = () => { if (!auto) return; auto = false; if (screen === 'home') { stopAll(); if (q('#drop .spin')) uploaded(); } };
const show = (name, html) => { screen = name; app.innerHTML = html; };
const press = el => el && el.classList.add('press');
const scrollTo = (y, el = q('#sc')) => el && el.scrollTo({ top: y, behavior: 'smooth' });
const scrollToEl = (sel, pad = 80) => { const e = q(sel), s = q('#sc'); if (e && s) scrollTo(e.getBoundingClientRect().top - s.getBoundingClientRect().top < 0 ? 0 : s.scrollTop + (e.getBoundingClientRect().top - s.getBoundingClientRect().top) / (parseFloat($('edPhone').style.getPropertyValue('--s')) || 1) - pad); };
function toast(text) { q('.toast')?.remove(); app.insertAdjacentHTML('beforeend', `<div class="toast">${ic('check', 18, 2.4, '#9333ea')}${text}</div>`); const t = q('.toast'); setTimeout(() => t.remove(), 2400); }

function home() {
  show('home', HOME);
  q('#goDash').onclick = () => scrollToEl('.card', 76);
  q('#choose').onclick = () => { takeOver(); upload(); };
  q('.soft').onclick = upload;
  q('.white').onclick = upload;
  q('.chips').onclick = e => { const b = e.target.closest('.diet'); if (!b) return; app.querySelectorAll('.diet').forEach((d, k) => { d.classList.toggle('on', d === b); d.querySelector('i').style.color = d === b ? '#fff' : DIETS[k][2]; }); };
  q('#gen').onclick = () => { stopAll(); ask(); };
}
function upload() {
  q('#drop').innerHTML = `<div class="spin"></div><div class="file"><span>sample-receipt.jpg</span><span>Uploading…</span></div><div class="prog"><i></i></div>`;
  later(60, () => { const i = q('.prog i'); if (i) i.style.width = '100%'; });
  later(1700, uploaded);
}
function uploaded() {
  q('#drop').innerHTML = receipt + '<div class="rep">Replace receipt</div>';
  app.insertAdjacentHTML('beforeend', `<div class="shade"><div class="modal"><h2>Verify Ingredients</h2><p class="mut">Double check the list before we generate your meal plan.</p><div class="list">${ITEMS.map(([a, b]) => `<div class="row"><i>${a}</i>${b}${ic('bin', 14)}</div>`).join('')}</div><button class="confirm">✓ Confirm List</button><div class="foot"><span>12 items confirmed</span><span>Cancel</span></div></div></div>`);
  q('.confirm').onclick = confirm_;
  if (auto) { later(900, () => scrollTo(260, q('.list'))); later(2400, () => press(q('.confirm'))); later(2800, confirm_); }
}
function confirm_() {
  q('.shade')?.remove();
  q('#ready').innerHTML = `<div class="ok">${ic('check', 16, 3, '#16a34a')}12 grocery items ready</div><div class="items">${ITEMS.map(([a, b]) => `<span>${a} ${b}</span>`).join('')}</div>`;
  toast('Confirmed 12 items! Ready to generate.'); scrollToEl('#ready', 90);
  if (auto) {
    later(2000, () => scrollToEl('#diets'));
    later(3800, () => scrollToEl('#dur'));
    later(5000, () => press(q('#gen'))); later(5500, ask);
  }
}
function ask() {
  screen = 'ask';
  app.insertAdjacentHTML('beforeend', `<div class="shade"><div class="modal ask"><h2>Play while you wait?</h2><p>Catch the groceries, dodge the junk. Your plan will be ready before you lose a life.</p><button class="play">Play</button><button class="no">No thanks</button></div></div>`);
  q('.play').onclick = () => { auto = false; stopAll(); game(); };
  q('.no').onclick = () => { stopAll(); generate(); };
  if (auto) { later(1500, () => press(q('.play'))); later(1900, game); }
}
function game() {
  show('game', `<div class="game"><div class="ghead">🧺 Grocery Catch<span>Score <b id="score">0</b></span><em id="lives">♥♥♥</em><button id="quit" aria-label="Close game">✕</button></div><img class="basket" src="${img('basket.webp')}" alt=""></div>`);
  const G = q('.game'), B = q('.basket'), good = ['egg', 'cheese', 'tomato', 'carrot', 'broccoli'], junk = ['👟', '🧸', '🔋'];
  let bx = 196, tx = 196, items = [], n = 0, score = 0, lives = 3, wait = 0, prev = performance.now(), over = false;
  const scale = () => G.getBoundingClientRect().width / 393 || 1;
  const move = e => { auto = false; tx = (e.clientX - G.getBoundingClientRect().left) / scale(); };
  G.addEventListener('pointermove', move); G.addEventListener('pointerdown', move);
  const finish = () => { if (over) return; over = true; stopAll(); generate(); };
  q('#quit').onclick = finish;
  const step = now => {
    const dt = Math.min(.05, Math.max(0, (now - prev) / 1000)); prev = now; wait -= dt;
    if (wait <= 0) { wait = .75; const bad = ++n % 4 === 0, el = document.createElement('div'); el.className = 'it'; el.innerHTML = bad ? junk[n % 3] : `<img src="${img(good[n % 5] + '.webp')}" alt="">`; G.append(el); items.push({ el, bad, x: 40 + (n * 137) % 310, y: -50 }); }
    if (auto) { const next = items.filter(i => !i.bad && i.y < 690).sort((a, b) => b.y - a.y)[0]; if (next) tx = next.x; }
    bx += (Math.max(65, Math.min(328, tx)) - bx) * Math.min(1, dt * (auto ? 7 : 18)); B.style.transform = `translateX(${bx - 65}px)`;
    items = items.filter(i => {
      i.y += 290 * dt; i.el.style.transform = `translate(${i.x - 23}px,${i.y}px)`;
      const caught = i.y > 680 && i.y < 725 && Math.abs(i.x - bx) < 62;
      if (caught) { if (i.bad) q('#lives').textContent = '♥'.repeat(--lives); else q('#score').textContent = ++score; }
      if (caught || i.y > 805) i.el.remove(); else return true;
    });
    if (lives <= 0 || (auto && score >= 7)) return finish();
    loop = requestAnimationFrame(step);
  };
  loop = requestAnimationFrame(step);
}
function generate() {
  const foods = [['broccoli', 30, -76], ['tomato', 58, -100], ['egg', 46, -60], ['cheese', 80, -84], ['carrot', 66, -52]];
  show('gen', `${HEADER}<div class="center"><div class="loader"><div class="art" id="art"><img src="${img('pan-empty.webp')}" alt="">${foods.map(([f, x, h], k) => `<img class="food" src="${img(f + '.webp')}" style="position:absolute;left:${x}px;top:82px;width:36px;--h:${h}px;animation-delay:${k * .07}s" alt="">`).join('')}<img src="${img('pan-front.webp')}" alt=""></div><h3>Generating your meal plan</h3><div class="msg" id="msg">Building your meals...</div><p>Hang tight. This can take a minute. Your meal plan will be ready soon.</p><div class="bar"><i id="fill"></i></div></div></div>`);
  later(60, () => q('#fill').style.width = '35%');
  later(3200, () => { q('#msg').textContent = 'Writing your recipes...'; q('#fill').style.width = '72%'; q('#art').innerHTML = `<svg viewBox="0 0 170 150" width="170" height="150" fill="none" stroke-linecap="round"><path d="M45 8h55l28 28v96q0 10-10 10H52q-10 0-10-10V18q0-10 10-10z" fill="#fff" stroke="#17121c" stroke-width="5"/><path d="M100 8v28h28z" fill="#c084fc" stroke="#17121c" stroke-width="5"/>${[50, 68, 86, 104, 122].map((y, k) => `<path class="w" d="M60 ${y}h${k % 4 ? 52 : 34}" stroke="#9333ea" stroke-width="7" style="animation-delay:${k * .4}s"/>`).join('')}</svg>`; });
  later(6600, () => { q('#msg').textContent = 'Your plan is ready'; q('#fill').style.width = '100%'; q('#art').innerHTML = `<svg viewBox="0 0 170 150" width="170" height="150"><circle cx="85" cy="75" r="56" fill="#22c55e" stroke="#16a34a" stroke-width="7"/><path d="M59 77l19 19 35-39" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`; });
  later(8300, () => plan(true));
}
function plan(fresh) {
  show('plan', PLAN());
  app.querySelectorAll('.meal').forEach(m => m.onclick = () => RECIPES[m.dataset.n] ? (stopAll(), recipe(m.dataset.n)) : toast('This demo has the Burritos and the Frittata'));
  if (!fresh) return;
  toast('Your meal plan is ready!');
  if (auto) { later(1800, () => scrollTo(330)); later(3800, () => scrollTo(720)); later(5600, () => press(app.querySelector('[data-n^="Broccoli"]'))); later(6200, () => recipe('Broccoli and Cheddar Frittata')); }
}
function recipe(n) {
  show('recipe', RECIPE(n));
  const tabs = [...app.querySelectorAll('.tb button')], panes = app.querySelectorAll('.pane');
  const tab = k => { tabs.forEach((b, i) => b.classList.toggle('on', i === k)); panes.forEach((p, i) => p.classList.toggle('on', i === k)); };
  tabs.forEach((b, k) => b.onclick = () => tab(k));
  app.querySelectorAll('.ing').forEach(b => b.onclick = () => b.classList.toggle('on'));
  q('#back').onclick = () => { stopAll(); plan(false); };
  if (auto) { later(2600, () => scrollToEl('#tabs', 70)); later(5200, () => tab(1)); later(6800, () => scrollTo(q('#sc').scrollTop + 320)); }
}
function demo() { stopAll(); auto = !calm; home(); if (auto) { later(2600, () => scrollToEl('#drop', 130)); later(4200, () => press(q('#choose'))); later(4700, upload); } }
$('edGlass').addEventListener('pointerdown', takeOver);
$('edGlass').addEventListener('wheel', takeOver, { passive: true });

/* ---------- the kitchen ----------
   The room is a path-traced render (edible/kitchen*.webp). The rocket was rendered separately in the
   same room and light, so it can fly down and sit on the island. Flame, smoke and steam are drawn live. */
// where things sit in each render, as fractions of the image
const VIEWS = {
  wide: {crop: [0.1727, 0.5882, 0.1214, 0.3448], base: [0.2369, 0.8882], nozzle: [0.2369, 0.855], pot: [0.283, 0.515]},
  tall: {crop: [0.1203, 0.6528, 0.2529, 0.2309], base: [0.2539, 0.8498], nozzle: [0.2539, 0.8286], pot: [0.181, 0.55]}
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

  /* soft puff built pixel by pixel, canvas gradients left coloured specks on iPhone */
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const puff = (() => {
    const n = 128, al = new Float32Array(n * n), c = document.createElement('canvas'); c.width = c.height = n;
    for (let i = 0; i < 60; i++) { const a = rnd() * 6.283, d = rnd() * 30, px = 64 + Math.cos(a) * d * 1.2, py = 64 + Math.sin(a) * d * .7, r = 10 + rnd() * 16;
      for (let y = Math.max(0, py - r | 0); y < Math.min(n, py + r); y++) for (let x = Math.max(0, px - r | 0); x < Math.min(n, px + r); x++) { const f = 1 - Math.hypot(x - px, y - py) / r; if (f > 0) al[y * n + x] += .2 * f * (1 - al[y * n + x]); } }
    const d = c.getContext('2d').createImageData(n, n);
    for (let i = 0; i < n * n; i++) { d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = 255; d.data[i * 4 + 3] = al[i] * 255; }
    c.getContext('2d').putImageData(d, 0, 0); return c;
  })();
  const soft = (x, y, w, h, a) => { if (a <= .005) return; g.globalAlpha = Math.min(1, a); g.drawImage(puff, x - w / 2, y - h / 2, w, h); g.globalAlpha = 1; };

  const clouds = Array.from({ length: 46 }, () => ({ x: rnd(), y: rnd(), s: .5 + rnd() * .6, v: rnd() - .5 }));
  const smoke = Array.from({ length: 22 }, (_, i) => ({ side: i % 2 ? 1 : -1, o: rnd(), r: .5 + rnd() * .8, y: rnd() }));

  let arrived = null, gone = null, t = 0, leaving = 0, last = 0, raf = 0, W = 0, H = 0;
  const clamp = u => Math.max(0, Math.min(1, u)), ease = u => u * u * (3 - 2 * u);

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

  function paint() {
    const v = view(), room = v.room, ship = v.ship;
    g.clearRect(0, 0, W, H);
    if (!room.complete || !room.naturalWidth) return;
    /* cover the screen, keeping the island in view, with a slow push in as the rocket arrives */
    const u = ease(clamp(t / 6)), out = leaving ? ease(clamp((leaving - 1) / 2.6)) : 0;
    const k = Math.max(W / room.naturalWidth, H / room.naturalHeight) * (1 + .09 * (1 - u) + .06 * out);
    const dw = room.naturalWidth * k, dh = room.naturalHeight * k, dx = (W - dw) / 2, dy = (H - dh) * .68;
    g.drawImage(room, dx, dy, dw, dh);

    /* steam off the pot */
    const time = performance.now() / 1000;
    if (!calm) for (let i = 0; i < 7; i++) { const a = (time * .2 + i / 7) % 1; soft(dx + (v.pot[0] + Math.sin(a * 5 + i) * .006) * dw, dy + v.pot[1] * dh - a * dh * .1, dh * (.05 + a * .07), dh * (.05 + a * .07), Math.sin(a * Math.PI) * .42); }

    /* the rocket */
    const down = 1 - Math.pow(1 - clamp(t / 4.8), 2.6);
    const up = leaving ? Math.pow(clamp((leaving - .7) / 2.4), 2.2) : 0;
    const lift = ((1 - down) + up) * (dy + v.base[1] * dh + 60);
    const bx = dx + v.base[0] * dw, by = dy + v.base[1] * dh, cw = v.crop[2] * dw, ch = v.crop[3] * dh;
    const near = 1 - clamp(lift / (dh * .5));
    g.save(); g.translate(bx, by); g.scale(1, .2);
    const sh = g.createRadialGradient(0, 0, 0, 0, 0, cw * .62);
    sh.addColorStop(0, `rgba(40,34,30,${.5 * near})`); sh.addColorStop(.55, `rgba(40,34,30,${.22 * near})`); sh.addColorStop(1, 'rgba(40,34,30,0)');
    g.fillStyle = sh; g.beginPath(); g.arc(0, 0, cw * .62, 0, 7); g.fill(); g.restore();

    const thrust = leaving ? clamp(leaving / .7) : clamp((5 - t) / 1.1);
    const nx = dx + v.nozzle[0] * dw, ny = dy + v.nozzle[1] * dh - lift;
    if (thrust > 0) {
      const glow = g.createRadialGradient(nx, ny + ch * .08, 0, nx, ny + ch * .08, cw * .8);
      glow.addColorStop(0, `rgba(255,170,70,${.45 * thrust})`); glow.addColorStop(1, 'rgba(255,170,70,0)');
      g.fillStyle = glow; g.fillRect(nx - cw, ny - cw, cw * 2, cw * 2);
      flame(nx, ny, cw * .24, Math.min(ch * .5, Math.max(by - ny, 4) + ch * .05 + (lift > ch * .3 ? ch * .35 : 0)), thrust);
    }
    if (ship.complete && ship.naturalWidth) g.drawImage(ship, dx + v.crop[0] * dw, dy + v.crop[1] * dh - lift, cw, ch);

    /* exhaust rolling out across the marble */
    const blast = leaving ? thrust * clamp(1 - up * 1.6) : thrust * clamp((t - 2.6) / 1.4);
    if (blast > 0) smoke.forEach(q => { const a = (time * .9 + q.o) % 1; soft(bx + q.side * cw * (.15 + a * 1.25), by - q.y * ch * .08 * a, cw * q.r * (.35 + a * .7), cw * q.r * (.22 + a * .4), blast * (1 - a) * .85); });

    /* cream clouds you fall through on the way in, and again on the way out */
    const fog = leaving ? clamp((leaving - 2.3) / 1) : clamp(1 - t / 2.6);
    if (fog > 0) clouds.forEach(c => { const s = Math.max(W, H) * c.s; soft(c.x * W + c.v * time * 14 % 60, (c.y * 1.6 - .3) * H - (leaving ? -1 : 1) * (1 - fog) * H * .7, s, s * .7, fog * 1.3); });
  }

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (leaving) leaving += dt; else t += dt;
    if (window.solar) solar.thrust = (leaving ? clamp(leaving / .7) : clamp((5 - t) / 1.1)) * .8;
    paint();
    if (gone && leaving > 3.4) { const done = gone; gone = null; done(); }
    if (arrived && t > 5.2) { const done = arrived; arrived = null; done(); }
    if (!calm) raf = requestAnimationFrame(frame);
  }
  const run = () => { cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame); };
  return {
    size,
    start(done) { leaving = 0; gone = null; arrived = done; t = calm ? 8 : 0; size(); run(); },
    depart(done) { arrived = null; t = Math.max(t, 6.5); leaving = .001; gone = done; run(); },
    stop() { arrived = gone = null; cancelAnimationFrame(raf); },
    skip() { arrived = null; },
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
const sync = () => { const has = $('title').textContent === 'Edible'; btn.hidden = !has; if (has) $('visit').hidden = true; };
new MutationObserver(sync).observe($('title'), { childList: true });
sync();
const other = solar.land;
solar.land = () => { if (!btn.hidden) land(); else if (other) other(); };
})();
