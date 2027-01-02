// Landing on Folio: drop through clouds into a candlestick city, then use Folio on a phone.
(() => {
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAGES = {"landing": {"css": ":host{--base:#0a0a0a;--surface:#111;--card:#161616;--text:#f5f5f5;--muted:rgba(245,245,245,.55);--faint:rgba(245,245,245,.35);--accent:#00c853;--border:rgba(255,255,255,.08)}\n*{box-sizing:border-box}.body{margin:0;width:393px;min-height:100vh;background:var(--base);color:var(--text);font-family:Sora,sans-serif;overflow-x:hidden}nav{height:64px;padding:0 20px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);position:sticky;top:0;background:rgba(10,10,10,.96);z-index:20}.logo{font-size:22px;font-weight:800}.logo i{color:var(--accent);font-style:normal}.hero{padding:72px 20px 48px}.badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border:1px solid rgba(0,200,83,.2);border-radius:100px;background:rgba(0,200,83,.08);font-size:13px;color:var(--accent);margin-bottom:32px}.dot{width:7px;height:7px;border-radius:50%;background:var(--accent);box-shadow:0 0 8px var(--accent)}h1{font-size:34px;line-height:1.15;letter-spacing:-1.5px;font-weight:800;margin:0 0 24px}h1 span{color:var(--accent)}.hero p{font-size:15px;line-height:1.7;color:rgba(245,245,245,.65);margin:0 0 40px}.cta{border:0;border-radius:8px;background:var(--accent);color:#0a0a0a;font-family:Sora,sans-serif;font-size:16px;font-weight:600;padding:15px 32px}.note{display:block;margin-top:20px;font-size:13px;color:var(--faint)}section{padding:72px 20px}.label{font-size:12px;color:var(--accent);font-weight:700;letter-spacing:.15em;text-transform:uppercase}h2{font-size:32px;line-height:1.25;margin:16px 0 32px}.feature{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px;margin-bottom:16px}.feature .emoji{font-size:28px;margin-bottom:16px}.feature h3{font-size:18px;margin:0 0 10px}.feature p{font-size:14px;line-height:1.75;color:var(--muted);margin:0}.step{background:#111;border:1px solid var(--border);border-radius:20px;overflow:hidden;margin-bottom:16px}.stephead{height:200px;background:#161616;padding:32px 20px;display:flex;align-items:center;justify-content:center}.stepbody{padding:28px}.stepbody h3{font-size:22px;margin:0 0 10px}.stepbody p{font-size:15px;line-height:1.65;color:var(--muted);margin:0}.pricing{background:#0d1f13;border:1px solid rgba(0,200,83,.35);border-radius:20px;padding:36px 32px}.price{font-size:52px;font-weight:800}.per{font-size:14px;color:var(--faint);margin:6px 0 32px}.faq{border-bottom:1px solid var(--border);padding:24px 0}.faq b{display:block;font-size:15px}.faq p{font-size:14px;line-height:1.75;color:var(--muted)}footer{border-top:1px solid var(--border);padding:32px 20px;text-align:center;color:var(--faint);font-size:12px}.menu{width:24px;height:24px;stroke:var(--text)}", "html": "<nav><span class=\"logo\">folio<i>.</i></span><svg class=\"menu\" viewBox=\"0 0 24 24\" fill=\"none\" stroke-width=\"2\"><path d=\"M3 6h18M3 12h18M3 18h18\"/></svg></nav>\n<main>\n<div class=\"hero\"><div class=\"badge\"><span class=\"dot\"></span>Built for Nigerian investors</div><h1>Know what your<br><span>NGX portfolio</span><br>is really worth.</h1><p>Track every Nigerian stock you own, every dividend you've earned, and every payment still coming, all in one dashboard.</p><button class=\"cta\">Start for free</button><span class=\"note\">No credit card required. Free plan available.</span></div>\n<section><span class=\"label\">What Folio does</span><h2>Everything you need to understand your investments</h2>\n<div class=\"feature\"><div class=\"emoji\">📤</div><h3>Automatic import</h3><p>Upload your broker's contract note PDFs and Folio reads your trade history automatically. No typing, no spreadsheets.</p></div>\n<div class=\"feature\"><div class=\"emoji\">📊</div><h3>Live portfolio value</h3><p>See the current market value of every stock you own, updated in real time using live NGX price data. Know exactly where you stand at any moment.</p></div>\n<div class=\"feature\"><div class=\"emoji\">✅</div><h3>Dividend eligibility checker</h3><p>For every stock in your portfolio, Folio tells you whether you qualify for the next dividend payment and alerts you before the ex-dividend deadline.</p></div>\n<div class=\"feature\"><div class=\"emoji\">🔔</div><h3>Dividend alerts</h3><p>Get notified by email when an ex-dividend date is approaching, and again when the dividend actually lands in your account. Never miss a payment or wonder if it's arrived.</p></div>\n</section>\n<section><span class=\"label\">How to Get Started</span><h2>Get your full investment picture in <span style=\"color:var(--accent)\">3 simple steps</span></h2>\n<div class=\"step\"><div class=\"stephead\"><div style=\"width:260px;background:#1e1e1e;border:1px solid var(--border);border-radius:12px;padding:20px\"><div style=\"font-size:11px;color:var(--muted);margin-bottom:8px\">CREATE ACCOUNT</div><div style=\"background:#2a2a2a;border-radius:8px;padding:10px 14px;margin-bottom:10px;font-size:13px;color:var(--muted)\">your@email.com</div><div style=\"background:#00c853;border-radius:8px;padding:11px;text-align:center;font-size:13px;font-weight:700;color:#000\">Create free account →</div></div></div><div class=\"stepbody\"><h3>Create your free account</h3><p>Sign up with your email address in under a minute. No payment details needed to get started.</p></div></div>\n<div class=\"step\"><div class=\"stephead\"><div style=\"font-size:13px;color:var(--accent)\">✓ 3 trades imported</div></div><div class=\"stepbody\"><h3>Import your holdings</h3><p>Upload your contract note PDFs and Folio reads your trade history automatically. No typing required.</p></div></div>\n<div class=\"step\"><div class=\"stephead\"><div style=\"width:260px;background:#1e1e1e;border-radius:12px;padding:16px\"><div style=\"font-size:11px;color:var(--muted)\">PORTFOLIO VALUE</div><div style=\"font-size:28px;font-weight:800;margin-top:12px\">₦847,200</div><div style=\"font-size:12px;color:var(--accent);margin-top:4px\">↑ +12.4% this year</div></div></div><div class=\"stepbody\"><h3>See your full picture</h3><p>Your dashboard comes alive instantly. Live prices, total portfolio value, dividend income earned, and exactly which stocks you qualify for. No guesswork.</p></div></div></section>\n<section><span class=\"label\">Simple pricing</span><h2>Start free. Upgrade when you're ready.</h2><div class=\"pricing\"><div style=\"font-size:13px;color:var(--muted);letter-spacing:.1em;text-transform:uppercase\">Premium</div><div class=\"price\">₦1,500</div><div class=\"per\">per month</div><p style=\"font-size:14px;line-height:1.8;color:rgba(245,245,245,.85)\">✓ Unlimited stock tracking<br>✓ Dividend eligibility<br>✓ Dividend alerts<br>✓ Income projections</p><button class=\"cta\" style=\"width:100%;margin-top:20px\">Upgrade to Premium</button></div></section>\n<section><span class=\"label\">What investors are saying</span><h2>Built for Nigerian investors,<br>by one of them.</h2><div class=\"faq\"><b>Finally know exactly which stocks I qualify for before the ex-date.</b><p>Chukwuemeka A. · @emeka_invests</p></div><div class=\"faq\"><b>I had 3 years of Meristem contract notes in my Gmail. Folio pulled all of it in one go.</b><p>Taiwo B. · @taiwo_ngx</p></div></section>\n</main><footer><div class=\"logo\">folio<i>.</i></div><p>© 2026 Folio. Built for Nigerian investors.</p></footer>"}, "import": {"css": ":host{--base:#080808;--surface:#141414;--elevated:#1e1e1e;--text:#f5f5f5;--muted:rgba(245,245,245,.55);--faint:rgba(245,245,245,.25);--accent:#00c853;--border:rgba(255,255,255,.07)}*{box-sizing:border-box}.body{margin:0;width:393px;min-height:100vh;background:var(--base);color:var(--text);font-family:Sora,sans-serif}.main{padding:28px 16px 88px}.home{position:absolute;top:40px;right:16px;width:36px;height:36px;border-radius:10px;background:var(--elevated);border:1px solid var(--border);display:flex;align-items:center;justify-content:center}h1{font-size:26px;font-weight:800;margin:12px 0 4px}.sub{font-size:14px;color:var(--muted);margin:0 0 32px}.intro{font-size:15px;color:var(--muted);line-height:1.6;margin:0 0 32px}.card{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:32px 28px;margin-bottom:16px}.icon{width:48px;height:48px;border-radius:12px;background:rgba(0,200,83,.08);display:flex;align-items:center;justify-content:center;margin-bottom:16px}.card h2{font-size:17px;margin:0 0 8px}.card p{font-size:14px;line-height:1.6;color:var(--muted);margin:0}.soon{font-size:12px;color:#ffaa00;font-weight:600;margin-top:12px}.bottom{position:fixed;bottom:0;left:0;width:393px;height:66px;background:#0f0f0f;border-top:1px solid var(--border);display:flex}.tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--muted);font-size:10px}.tab.active{color:var(--accent);background:rgba(0,200,83,.08);border-radius:12px}", "html": "<div class=\"main\"><div class=\"home\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></svg></div><h1>Import Holdings</h1><p class=\"sub\">Works with Meristem (Meritrade) contract notes</p><p class=\"intro\">Choose how you want to import your holdings. Both methods read Meristem Stockbrokers contract notes, including notes for trades made through Meritrade, and add your trades automatically.</p>\n<div class=\"card\"><div class=\"icon\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#00c853\" stroke-width=\"2\"><path d=\"M12 3v12M7 8l5-5 5 5M5 21h14\"/></svg></div><h2>Upload PDFs</h2><p>Upload your Meristem Stockbrokers contract note PDFs directly. Works for any trades you have saved locally.</p></div>\n<div class=\"card\"><div class=\"icon\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#00c853\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/></svg></div><h2>Connect Gmail</h2><p>Connect your Gmail and Folio automatically finds Meristem Stockbrokers contract note emails, including notes for trades made through Meritrade.</p><div class=\"soon\">Coming soon</div></div></div>\n"}, "dashboard": {"css": ":host{color-scheme:dark}*{box-sizing:border-box}.body{color:#f5f5f5;background:#080808;font-family:Sora,sans-serif}.main{padding:20px 14px 28px}\n.main h1{font-size:26px;font-weight:800;margin:0 0 6px;padding:0 11px}.sub{font-size:14px;color:#5c5c5c;margin:0;padding:0 11px}\n.home{position:absolute;top:18px;right:14px;width:32px;height:32px;border-radius:10px;background:#1e1e1e;border:1px solid #2a2a2a;display:grid;place-items:center;color:#8a8a8a}\n.top{padding:0 11px;margin-top:34px}.label{font-size:11px;color:#5c5c5c;font-weight:600;letter-spacing:.14em}.total{font-size:34px;font-weight:700;margin:14px 0 0}\n.split{display:flex;margin-top:26px;padding-top:18px;border-top:1px solid #1a1a1a}.split>div{flex:1}.split>div+div{border-left:1px solid #1e1e1e;padding-left:12px}.split small{display:block;font-size:11px;color:#5c5c5c;font-weight:600;margin-bottom:10px}.split b{font-size:15px;font-weight:600}.split em{display:block;font-style:normal;font-size:12px;font-weight:600;color:#00c853;margin-top:4px}\n.head{display:flex;justify-content:space-between;align-items:center;font-size:15px;font-weight:700}.head span:last-child,.view{font-size:12px;color:#5c5c5c;font-weight:600;cursor:pointer}\n.holds{margin-top:34px}.holds>.head{padding:0 21px;margin-bottom:16px}.scroll{display:flex;gap:11px;overflow-x:auto;scrollbar-width:none}\n.hc{flex:0 0 286px;height:65px;display:flex;align-items:center;gap:11px;padding:0 14px;border-radius:13px;background:#1e1e1e;border:1px solid #2a2a2a}.mid{flex:1;min-width:0}.r{display:flex;justify-content:space-between;gap:6px;font-size:13px;line-height:1.35}.nm{color:#666;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.logo{width:32px;height:32px;border-radius:8px;background:#fff;object-fit:cover;flex:none}.logo.sm{width:22px;height:22px;border-radius:6px}\n.up,.dn{font-size:12px;font-weight:600;color:#00c853;white-space:nowrap}.dn{color:#ff4d4d}\n.box{margin-top:29px;padding:22px;border-radius:16px;background:#141414;border:1px solid #232323}.box+.box{margin-top:18px}\n.row2{display:flex;align-items:center;gap:10px;margin-top:9px;font-size:13px;color:#8a8a8a;font-weight:600}.row2:first-of-type{margin-top:20px}.row2 b{margin-left:auto;color:#00c853}\n.big{font-size:22px;font-weight:700;margin:18px 0 10px}.note{font-size:12px;color:#5c5c5c;margin:6px 0 0}", "html": "<div class=\"main\"><div class=\"home\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/></svg></div><h1>Dashboard</h1><p class=\"sub\">Your portfolio overview</p><div class=\"top\"><div class=\"label\">TOTAL PORTFOLIO VALUE</div><div class=\"total\">₦5,000,000.00</div><div class=\"split\"><div><small>Total Gain / Loss</small><b>₦620,000.00</b><em>+14.16%</em></div><div><small>Annual Dividend Income <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#00c853\" stroke-width=\"2.4\" style=\"vertical-align:-1px\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 11v6M12 7h.01\"/></svg></small><b>₦348,500.00</b></div></div></div><div class=\"holds\"><div class=\"head\"><span>Holdings</span><span class=\"view\">View all holdings →</span></div><div class=\"scroll\"><div class=\"hc\"><img class=\"logo\" data-logo=\"GTCO\"><div class=\"mid\"><div class=\"r\"><b>GTCO</b><b>₦1,039,500.00</b></div><div class=\"r\"><span class=\"nm\">GUARANTY TRUST HOLDING</span><span class=\"up\">+₦188,500.00 (+22.15%)</span></div></div></div><div class=\"hc\"><img class=\"logo\" data-logo=\"DANGCEM\"><div class=\"mid\"><div class=\"r\"><b>DANGCEM</b><b>₦1,309,700.00</b></div><div class=\"r\"><span class=\"nm\">DANGOTE CEMENT PLC</span><span class=\"up\">+₦249,600.00 (+23.55%)</span></div></div></div><div class=\"hc\"><img class=\"logo\" data-logo=\"BUAFOODS\"><div class=\"mid\"><div class=\"r\"><b>BUAFOODS</b><b>₦950,500.00</b></div><div class=\"r\"><span class=\"nm\">BUA FOODS PLC</span><span class=\"dn\">-₦26,600.00 (-2.72%)</span></div></div></div></div></div><div class=\"box\"><div class=\"head\"><span>Recently Received</span><span>View All →</span></div><div class=\"row2\"><img class=\"logo sm\" data-logo=\"GTCO\"><span>GTCO</span><b>₦58,075.00</b></div><div class=\"row2\"><img class=\"logo sm\" data-logo=\"MTNN\"><span>MTNN</span><b>₦48,600.00</b></div></div><div class=\"box\"><div class=\"head\"><span>Projected Growth</span><span>View All →</span></div><div class=\"big\">₦103,926,000.00</div><p class=\"note\">What your portfolio could be worth in 20 years</p></div><div class=\"box\"><div class=\"head\"><span>Portfolio Value Over Time</span></div><p class=\"note\">Based on your holdings</p><svg width=\"100%\" viewBox=\"0 0 300 120\" style=\"margin-top:14px\"><path d=\"M0 100 L45 88 L90 94 L135 66 L180 72 L225 44 L260 50 L300 14 V120 H0Z\" fill=\"rgba(0,200,83,.14)\"/><path d=\"M0 100 L45 88 L90 94 L135 66 L180 72 L225 44 L260 50 L300 14\" fill=\"none\" stroke=\"#00c853\" stroke-width=\"2.5\"/></svg></div></div>"}, "holdings": {"css": ":host{--base:#080808;--surface:#141414;--elevated:#1e1e1e;--text:#f5f5f5;--muted:rgba(245,245,245,.55);--faint:rgba(245,245,245,.25);--accent:#00c853;--danger:#ff4d4d;--border:rgba(255,255,255,.07)}*{box-sizing:border-box}body{}.body{margin:0;color:#f5f5f5;background:#080808;font-family:Sora,sans-serif}.actions{display:flex;gap:7px;margin-top:30px;padding:0 11px}.actions span{height:36px;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:10px;font-size:13px;font-weight:600;border:1px solid #2a2a2a;background:#1e1e1e;padding:0 15px}\n.actions .add{background:#00c853;color:#04160b;border-color:#00c853}.actions .del{background:rgba(255,77,77,.08);color:#ff4d4d;border-color:rgba(255,77,77,.22)}\n.total{font-size:34px;font-weight:700;margin:14px 0 0}.label{font-size:11px;font-weight:600;letter-spacing:.14em}\n.split{display:flex;margin-top:26px;padding-top:12px;border-top:1px solid #1a1a1a}.split>div{flex:1}.split>div+div{border-left:1px solid #1e1e1e;padding-left:12px}.smalllabel{font-size:11px;font-weight:600;margin-bottom:8px}.smallvalue{font-size:15px;font-weight:600}\n.holding{display:flex;align-items:center;gap:13px;height:97px;padding:0 22px;margin-bottom:11px;border-radius:16px;background:#1e1e1e;border:1px solid #2a2a2a}\n.logo{width:40px;height:40px;border-radius:10px;background:#fff;object-fit:cover;flex:none}.who{min-width:0;flex:1}.name{font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ticker{font-size:12px;color:#666;margin-top:6px}.units{font-size:11px;color:#555;margin-top:3px}\n.fig{text-align:right;flex:none}.v{font-size:13px;font-weight:700;margin-bottom:5px}.up,.dn{font-size:11.5px;font-weight:600;color:#00c853}.dn{color:#ff4d4d}", "html": "<div class=\"main\"><div class=\"home\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/></svg></div><h1>Holdings</h1><p class=\"sub\">5 stocks in your portfolio</p><div class=\"actions\"><span>+ Import</span><span class=\"add\">+&nbsp; Add Stock</span><span class=\"del\"><svg width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6\"/></svg>Delete</span></div><div class=\"summary\"><div class=\"label\">TOTAL VALUE</div><div class=\"total\">₦5,000,000.00</div><div class=\"split\"><div><div class=\"smalllabel\">Total Invested</div><div class=\"smallvalue\">₦4,380,000.00</div></div><div><div class=\"smalllabel\">Total Gain / Loss</div><div class=\"smallvalue\" style=\"color:#00c853\">₦620,000.00</div></div></div></div><div class=\"holding\"><img class=\"logo\" data-logo=\"DANGCEM\"><div class=\"who\"><div class=\"name\">DANGOTE CEMENT PLC</div><div class=\"ticker\">DANGCEM</div><div class=\"units\">1,000 units</div></div><div class=\"fig\"><div class=\"v\">₦1,309,700.00</div><div class=\"up\">+₦249,600.00 (+23.55%)</div></div></div><div class=\"holding\"><img class=\"logo\" data-logo=\"BUAFOODS\"><div class=\"who\"><div class=\"name\">BUA FOODS PLC</div><div class=\"ticker\">BUAFOODS</div><div class=\"units\">1,250 units</div></div><div class=\"fig\"><div class=\"v\">₦950,500.00</div><div class=\"dn\">-₦26,600.00 (-2.72%)</div></div></div><div class=\"holding\"><img class=\"logo\" data-logo=\"GTCO\"><div class=\"who\"><div class=\"name\">GUARANTY TRUST HOLDING CO</div><div class=\"ticker\">GTCO</div><div class=\"units\">9,000 units</div></div><div class=\"fig\"><div class=\"v\">₦1,039,500.00</div><div class=\"up\">+₦188,500.00 (+22.15%)</div></div></div><div class=\"holding\"><img class=\"logo\" data-logo=\"MTNN\"><div class=\"who\"><div class=\"name\">MTN NIGERIA COMMUNICATIONS</div><div class=\"ticker\">MTNN</div><div class=\"units\">1,500 units</div></div><div class=\"fig\"><div class=\"v\">₦1,119,000.00</div><div class=\"up\">+₦172,000.00 (+18.16%)</div></div></div><div class=\"holding\"><img class=\"logo\" data-logo=\"ZENITHBANK\"><div class=\"who\"><div class=\"name\">ZENITH BANK PLC</div><div class=\"ticker\">ZENITHBANK</div><div class=\"units\">8,000 units</div></div><div class=\"fig\"><div class=\"v\">₦581,300.00</div><div class=\"up\">+₦36,500.00 (+6.70%)</div></div></div></div>"}, "dividends": {"css": ":host{--base:#080808;--surface:#141414;--elevated:#1e1e1e;--text:#f5f5f5;--muted:rgba(245,245,245,.55);--faint:rgba(245,245,245,.25);--accent:#00c853;--warn:#ffaa00;--border:rgba(255,255,255,.07)}*{box-sizing:border-box}.body{margin:0;width:393px;min-height:100vh;background:var(--base);color:var(--text);font-family:Sora,sans-serif}.main{padding:28px 16px 88px}.main h1{font-size:26px;font-weight:800;margin:12px 12px 4px}.sub{font-size:14px;color:var(--muted);margin:0 12px 32px}.summary{padding:0 12px;margin-bottom:32px}.label{font-size:11px;color:var(--muted);font-weight:600}.large{font-size:36px;font-weight:700;margin:8px 0}.gross{font-size:12px;color:var(--muted)}.split{display:flex;gap:12px;margin-top:20px;padding-top:20px;border-top:1px solid var(--border)}.split div{flex:1}.line{width:1px!important;background:var(--border);flex:0 0 1px!important}.tabs{display:inline-flex;background:var(--elevated);border:1px solid var(--border);border-radius:100px;padding:4px;margin:0 12px 24px}.tabs span{padding:8px 20px;border-radius:100px;font-size:14px;font-weight:600}.active{background:#fff;color:#000}.cards{display:flex;flex-direction:column;gap:12px}.card{background:var(--surface);border:1px solid rgba(0,200,83,.12);border-radius:16px;padding:16px 20px}.top{display:flex;justify-content:space-between;align-items:center}.left{display:flex;align-items:center;gap:12px}.logo{width:40px;height:40px;border-radius:10px;background:#fff;object-fit:cover}.company{font-size:14px;font-weight:700}.meta{font-size:12px;color:var(--muted);margin-top:2px}.amount{text-align:right}.net{font-size:17px;font-weight:800;color:var(--accent)}.grossamount{font-size:11px;color:var(--muted);margin-top:2px}.bottomline{display:flex;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border)}.badge{font-size:12px;font-weight:700;color:var(--accent);background:rgba(0,200,83,.08);padding:4px 12px;border-radius:20px}.days{font-size:12px;color:var(--muted)}.bottomnav{position:fixed;bottom:0;left:0;width:393px;height:66px;background:#0f0f0f;border-top:1px solid var(--border);display:flex}.tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--muted);font-size:10px}.tab.active{color:var(--accent);background:rgba(0,200,83,.08);border-radius:12px;margin:6px 4px}.label{font-size:11px;letter-spacing:.14em;text-transform:uppercase}.split .label{font-size:11px;letter-spacing:0;text-transform:none}.tabs{margin:0 0 20px}.card{border-radius:16px}.none{border:1px solid #222;background:#141414;border-radius:16px;padding:36px 24px;text-align:center;font-size:13px;color:#666}.chartcard{margin-top:12px;border:1px solid #222;background:#141414;border-radius:16px;padding:22px 20px}.chartcard b{font-size:14px}.chartcard p{font-size:12px;color:#5c5c5c;margin:6px 0 16px}", "html": "<div class=\"main\"><div class=\"home\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/></svg></div><h1>Dividends</h1><p class=\"sub\">Track dividend payments across your portfolio</p><div class=\"summary\"><div class=\"label\">Received This Year <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#00c853\" stroke-width=\"2.4\" style=\"vertical-align:-1px\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 11v6M12 7h.01\"/></svg></div><div class=\"large\">₦348,500.00</div><div class=\"gross\">₦387,222.22 gross</div><div class=\"split\"><div><div class=\"label\">Upcoming Payments <svg width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#00c853\" stroke-width=\"2.4\" style=\"vertical-align:-1px\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 11v6M12 7h.01\"/></svg></div><div style=\"font-size:15px;font-weight:600;margin-top:6px\">₦127,350.00</div><div class=\"gross\">3 payments</div></div><div class=\"line\"></div><div><div class=\"label\">Received Last Year</div><div style=\"font-size:15px;font-weight:600;margin-top:6px\">₦292,100.00</div></div></div></div><div class=\"tabs\"><span class=\"active\">Upcoming</span><span>Received</span></div>\n<div class=\"cards\"><div class=\"card\"><div class=\"top\"><div class=\"left\"><img class=\"logo\" data-logo=\"GTCO\"><div><div class=\"company\">Guaranty Trust Holding</div><div class=\"meta\">18-06-2026</div><div class=\"meta\">To be paid 30-06-2026</div></div></div><div class=\"amount\"><div class=\"net\">₦58,075.00</div><div class=\"grossamount\">1,900 × ₦34.00</div></div></div><div class=\"bottomline\"><span class=\"badge\">✓ Eligible</span><span class=\"days\">Buy before · 12d</span></div></div>\n<div class=\"card\" style=\"border-color:rgba(255,170,0,.1)\"><div class=\"top\"><div class=\"left\"><img class=\"logo\" data-logo=\"MTNN\"><div><div class=\"company\">MTN Nigeria</div><div class=\"meta\">Not announced</div></div></div><div class=\"amount\"><div class=\"net\" style=\"color:var(--warn)\">₦32.00/share</div></div></div><div class=\"bottomline\"><span class=\"badge\" style=\"color:var(--warn);background:rgba(255,170,0,.1)\">Date TBC</span></div></div></div><div class=\"none\" hidden>No payments to show.</div><div class=\"chartcard\"><b>Your dividend income by month</b><p>Net amount received, after 10% withholding tax</p><svg width=\"100%\" viewBox=\"0 0 300 174\" font-size=\"10\" fill=\"#666\"><path d=\"M36 150.0 H298\" stroke=\"#242424\" stroke-dasharray=\"3 3\"/><text x=\"28\" y=\"154.0\" text-anchor=\"end\">₦0k</text><path d=\"M36 115.0 H298\" stroke=\"#242424\" stroke-dasharray=\"3 3\"/><text x=\"28\" y=\"119.0\" text-anchor=\"end\">₦40k</text><path d=\"M36 80.0 H298\" stroke=\"#242424\" stroke-dasharray=\"3 3\"/><text x=\"28\" y=\"84.0\" text-anchor=\"end\">₦80k</text><path d=\"M36 45.0 H298\" stroke=\"#242424\" stroke-dasharray=\"3 3\"/><text x=\"28\" y=\"49.0\" text-anchor=\"end\">₦120k</text><path d=\"M36 10.0 H298\" stroke=\"#242424\" stroke-dasharray=\"3 3\"/><text x=\"28\" y=\"14.0\" text-anchor=\"end\">₦160k</text><rect x=\"102.8\" y=\"125.5\" width=\"19\" height=\"24.5\" rx=\"4\" fill=\"#00c853\"/><rect x=\"124.4\" y=\"66.0\" width=\"19\" height=\"84.0\" rx=\"4\" fill=\"#00c853\"/><rect x=\"146.0\" y=\"95.8\" width=\"19\" height=\"54.2\" rx=\"4\" fill=\"#00c853\"/><rect x=\"210.8\" y=\"27.5\" width=\"19\" height=\"122.5\" rx=\"4\" fill=\"#00c853\"/><rect x=\"232.4\" y=\"54.6\" width=\"19\" height=\"95.4\" rx=\"4\" fill=\"#00c853\"/><text x=\"47.5\" y=\"168\" text-anchor=\"middle\">J</text><text x=\"69.1\" y=\"168\" text-anchor=\"middle\">F</text><text x=\"90.7\" y=\"168\" text-anchor=\"middle\">M</text><text x=\"112.3\" y=\"168\" text-anchor=\"middle\">A</text><text x=\"133.9\" y=\"168\" text-anchor=\"middle\">M</text><text x=\"155.5\" y=\"168\" text-anchor=\"middle\">J</text><text x=\"177.1\" y=\"168\" text-anchor=\"middle\">J</text><text x=\"198.7\" y=\"168\" text-anchor=\"middle\">A</text><text x=\"220.3\" y=\"168\" text-anchor=\"middle\">S</text><text x=\"241.9\" y=\"168\" text-anchor=\"middle\">O</text><text x=\"263.5\" y=\"168\" text-anchor=\"middle\">N</text><text x=\"285.1\" y=\"168\" text-anchor=\"middle\">D</text></svg></div></div>"}, "projection": {"css": ":host{--base:#080808;--surface:#141414;--elevated:#1e1e1e;--text:#f5f5f5;--muted:rgba(245,245,245,.55);--faint:rgba(245,245,245,.25);--accent:#00c853;--border:rgba(255,255,255,.07)}*{box-sizing:border-box}.body{margin:0;width:393px;min-height:100vh;background:var(--base);color:var(--text);font-family:Sora,sans-serif}.main{padding:28px 16px 88px}.main h1{font-size:26px;font-weight:800;margin:12px 12px 4px}.sub{font-size:14px;color:var(--muted);margin:0 12px 32px}.summary{padding:0 12px;margin-bottom:32px}.label{font-size:12px;color:var(--muted);font-weight:600;letter-spacing:.08em;text-transform:uppercase}.large{font-size:36px;font-weight:700;margin:10px 0 2px}.hint{font-size:12px;color:var(--muted)}.split{display:flex;gap:12px;margin-top:20px;padding-top:20px;border-top:1px solid var(--border)}.split>div{flex:1}.line{width:1px!important;background:var(--border);flex:0 0 1px!important}.smalllabel{font-size:11px;color:var(--muted);font-weight:600;margin-bottom:6px}.smallvalue{font-size:15px;font-weight:600}.panel{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:24px;margin-bottom:32px}.paneltitle{font-size:15px;font-weight:700;margin-bottom:20px}.field{margin-bottom:20px}.field label{display:block;font-size:13px;color:var(--muted);font-weight:600;margin-bottom:8px}.field input{width:100%;padding:11px 14px;border-radius:10px;background:var(--elevated);border:1px solid var(--border);color:var(--text);font-family:Sora;font-size:14px}.field small{display:block;font-size:12px;color:var(--faint);margin-top:6px}.buttons{display:flex;gap:10px}.yes,.no{padding:10px 18px;border-radius:10px;font-family:Sora;font-size:14px;font-weight:600}.yes{background:rgba(0,200,83,.08);border:1px solid rgba(0,200,83,.2);color:var(--accent)}.no{background:rgba(255,255,255,.04);border:1px solid var(--border);color:var(--muted)}.charthead{display:flex;justify-content:space-between;margin-bottom:24px}.legend{display:flex;gap:8px;font-size:10px;color:var(--muted);margin-top:10px}.legend i{width:12px;height:3px;border-radius:2px;display:inline-block;margin-right:4px}.graph{height:220px;background:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px);background-size:100% 44px;position:relative;overflow:hidden}.line1,.line2,.line3{position:absolute;left:20px;right:10px;height:2px;transform-origin:left center}.line1{bottom:55px;transform:rotate(-12deg);background:#80cbc4}.line2{bottom:70px;transform:rotate(-17deg);background:var(--accent)}.line3{bottom:85px;transform:rotate(-23deg);background:#ffaa00}.bottomnav{position:fixed;bottom:0;left:0;width:393px;height:66px;background:#0f0f0f;border-top:1px solid var(--border);display:flex}.tab{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:var(--muted);font-size:10px}.tab.active{color:var(--accent);background:rgba(0,200,83,.08);border-radius:12px;margin:6px 4px}", "html": "<div class=\"main\"><h1>Income Projection</h1><p class=\"sub\">See where your portfolio could be in the future</p><div class=\"summary\"><div class=\"label\">Current Portfolio Value</div><div class=\"large\">₦5,000,000.00</div><div class=\"hint\">Starting point for projections</div><div class=\"split\"><div><div class=\"smalllabel\">Potential Dividend Income</div><div class=\"smallvalue\" style=\"color:var(--accent)\">₦387,000.00</div></div><div class=\"line\"></div><div><div class=\"smalllabel\">Monthly Contribution</div><div class=\"smallvalue\">₦50,000.00</div><div class=\"hint\">Extra you plan to invest monthly</div></div></div></div>\n<div class=\"panel\"><div class=\"paneltitle\">Adjust assumptions</div><div class=\"field\"><label>Monthly contribution (₦)</label><input value=\"50000\"><small>Extra money you plan to invest each month</small></div><div class=\"field\"><label>Time horizon: <span style=\"color:var(--accent)\">20 years</span></label><input type=\"range\" value=\"20\" min=\"1\" max=\"30\"><small>1 year&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;30 years</small></div><div class=\"field\"><label>Custom growth rate (% per year)</label><input placeholder=\"Leave empty for 3 scenarios\"><small>Empty shows conservative / base / optimistic scenarios</small></div><div class=\"field\"><label>Reinvest dividends (DRIP)</label><div class=\"buttons\"><span class=\"yes\">Yes, reinvest</span><span class=\"no\">No, take cash</span></div><small>Dividends are reinvested and compound over time</small></div></div>\n<div class=\"panel\"><div class=\"charthead\"><div><div class=\"paneltitle\" style=\"margin:0 0 4px\">Portfolio value over 20 years</div><div class=\"hint\">Starting from ₦5,000,000.00 + ₦50,000/month · dividends reinvested</div></div></div><div class=\"legend\"><span><i style=\"background:#80cbc4\"></i>Conservative (8%)</span><span><i style=\"background:var(--accent)\"></i>Base (12%)</span><span><i style=\"background:#ffaa00\"></i>Optimistic (18%)</span></div><div class=\"graph\"><div class=\"line1\"></div><div class=\"line2\"></div><div class=\"line3\"></div></div></div></div>\n"}, "alert": {"css": ".body{margin:0;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#f5f5f5}.wrap{width:393px;margin:0 auto;padding:40px 20px}.brand{font-size:22px;font-weight:700;letter-spacing:-.5px;padding-bottom:32px}.brand i{color:#00c853;font-style:normal}.card{background:#111;border:1px solid rgba(255,255,255,.08);border-radius:20px;padding:40px 32px}.eyebrow{font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#00c853}.card h1{font-size:24px;font-weight:800;line-height:1.3;margin:12px 0 20px}.copy{font-size:15px;line-height:1.7;color:rgba(245,245,245,.65);margin:0 0 28px}.table{background:#0a0a0a;border:1px solid rgba(255,255,255,.08);border-radius:12px;margin-bottom:28px;padding:16px 20px}.row{display:flex;justify-content:space-between;padding:8px 0;font-size:13px}.row span:first-child{color:rgba(245,245,245,.45)}.row span:last-child{color:#f5f5f5}.fine{font-size:12px;line-height:1.6;color:rgba(245,245,245,.35);margin:0}.footer{text-align:center;padding-top:24px;font-size:12px;color:rgba(245,245,245,.35)}.footer a{color:#00c853;text-decoration:none}", "html": "<div class=\"wrap\"><div class=\"brand\">folio<i>.</i></div><div class=\"card\"><div class=\"eyebrow\">Dividend coming up</div><h1>Hi Ada, GTCO has announced its ex-dividend date.</h1><p class=\"copy\">You hold 1,900 units of Guaranty Trust Holding (GTCO), so you're set to qualify. No action needed, just don't sell before the ex-date if you want this payout.</p><div class=\"table\"><div class=\"row\"><span>Dividend per share</span><span>₦34.00</span></div><div class=\"row\"><span>Ex-dividend date</span><span>18 June 2026</span></div><div class=\"row\"><span>Payment date</span><span>30 June 2026</span></div><div class=\"row\"><span>Est. payout (before tax)</span><span>₦64,600.00</span></div></div><p class=\"fine\">You're getting this because dividend alerts are on in your Folio settings.</p></div><div class=\"footer\"><p>Need help? Email <a href=\"mailto:support@mail.ngxfolio.cc\">support@mail.ngxfolio.cc</a>.</p><p>Folio: Nigerian investment tracking, built for real investors.</p></div></div>"}};
const FOLIO_LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAR+0lEQVR4nO3dz6un8//H8dc55ucbH2bM7x8GjYwSGQrD6pMNU0oUmkYWM6xkIetZUcqP8gdYSSnlR0pZfGJlg5SwoMxC2UySMpoxju/C93Acc+a83+e8r+t1XdfjdltjXtfrLJ739/N6OzNT6KTRaPRH7TMATMvp06dnap+Bf/IDqcSAB/ibQGifC2+BYQ8wOVHQLJfbAAMfYPoEwXS5zCkw8AHaJwhWx+WtkKEP0B1iYHIubAKGPkD3iYHxuKRlGPoA/SUGluZilmDwAwyHEPg3F7KAoQ8wfGLgTy6hGPwAidJDIPrhDX4AUkMg8qENfgAWSwuBqIc1+AFYTkoIRDykwQ/ApIYeArO1D9A0wx+AlRj6/Bhs3Qz9BwdAe4a4DRjcAxn8ADRlSCEwqFcAhj8ATRrSnBlEyQzpBwJAP/R9G9D7DYDhD0ANfZ8/vQ6Avl8+AP3W5znUy/VFny8cgGHq2yuB3m0ADH8Auqhv86lXAdC3ywUgS5/mVC/WFX26UAAopfuvBDq/ATD8Aeijrs+vTgdA1y8PAC6ky3OsswHQ5UsDgHF1dZ51MgC6elkAsBJdnGudC4AuXhIArFbX5lunAqBrlwMA09SlOdeZAOjSpQBAU7oy7zoRAF25DABoQxfmXvUA6MIlAEDbas+/qgFQ++EBoKaac7BaABj+AFBvHlYJAMMfAP5WYy62HgCGPwD8W9vzsdUAMPwBYGltzsnWAsDwB4DltTUvWwkAwx8AxtfG3Kz+ewAAgPY1HgA+/QPA5Jqen40GgOEPACvX5BxtLAAMfwBYvabmqe8AAECgRgLAp38AmJ4m5urUA8DwB4Dpm/Z8nWoAGP4A0JxpzlnfAQCAQFMLAJ/+AaB505q3UwkAwx8A2jONuesVAAAEWnUA+PQPAO1b7fy1AQCAQKsKAJ/+AaCe1czhFQeA4Q8A9a10HnsFAACBVhQAPv0DQHesZC7bAABAoIkDwKd/AOieSeezDQAABJooAHz6B4DummRO2wAAQKCxA8CnfwDovnHntQ0AAAQaKwB8+geA/hhnbtsAAEAgAQAAgZYNAOt/AOif5ea3DQAABLpgAPj0DwD9daE5bgMAAIEEAAAEWjIArP8BoP+Wmuc2AAAQSAAAQKDzBoD1PwAMx/nmug0AAAQSAAAQ6F8BYP0PAMOzeL7bAABAIAEAAIEEAAAE+kcAeP8PAMO1cM7bAABAIAEAAIEEAAAE+isAvP8HgOGbn/c2AAAQSAAAQCABAACBBAAABJopxRcAASCNDQAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAECgWb8DAADy2AAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEEgAAEEgAAEAgAQAAgQQAAAQSAAAQSAAAQCABAACBBAAABBIAABBIAABAIAEAAIEEAAAEWlP7AMBkLrroorJr166ya9eusn379rJjx46ybdu2smnTprJp06Zy+eWXl//85z9l48aNZTQaldFoVNavX18uuuiiMjs7W9asWVNmZ/vT/nv27ClnzpypfQwYHAEAHXXppZeWAwcOlOuvv74cOHCg7N+/v1x11VVlz549Ze3atbWPB/ScAIAOmJmZKdddd105dOhQOXjwYDl48GDZv39/mZmZqX00YKAEAFSyZcuWcvfdd5e777673HnnnWXLli21jwQEEQDQou3bt5f777+/3HfffeWWW27p1bt4YFgEADRs7dq15fDhw+Xo0aPlrrvuMvSBThAA0JAtW7aU48ePl6NHj5atW7fWPg7APwgAmLLdu3eXJ598shw5cqRs2LCh9nEAzksAwJRcdtll5amnniqPP/54Wb9+fe3jAFyQAIBVmpmZKY888kg5ceJE2bx5c+3jAIxFAMAqXH311eWVV14pt99+e+2jAEzE15FhhY4cOVI+/PBDwx/oJRsAmNCGDRvKyy+/XB588MHaRwFYMQEAE9i5c2d57bXXyo033lj7KACrIgBgTHv37i1vvfVW2bdvX+2jAKya7wDAGPbt21feeecdwx8YDAEAy7jmmmvKu+++W/bu3Vv7KABT4xUAXMDOnTvLO++8U3bs2FH7KABTZQMAS1i3bl159dVXDX9gkAQALOHZZ58tt956a+1jADRCAMB5PPzww+Wxxx6rfQyAxggAWOTAgQPlhRdeqH0MgEYJAFjk+eef97f5AYMnAGCBBx54oBw6dKj2MQAaNzMajf6ofQjogksuuaR8/PHHvvXfMXv27ClnzpypfQwYHBsA+H/PPPOM4Q/EEABQStm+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';

document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap"><style>
#panel,#bar,#topContact,#soundBtn{transition:opacity .4s}
body.landed :is(#panel,#bar,#topContact,#soundBtn){opacity:0!important;pointer-events:none}
#warp{position:fixed;inset:0;z-index:30;pointer-events:none;opacity:0;transition:opacity .55s;background:radial-gradient(ellipse at 30% 40%,#b4d8c4,transparent 60%),radial-gradient(ellipse at 75% 65%,#8fc2a7,transparent 55%),#5f9a7e}
#warp.on{opacity:1}
#inside{position:fixed;inset:0;z-index:20;visibility:hidden;background:#04110c;overflow:hidden}
#inside.on{visibility:visible}
#world{position:absolute;inset:0;width:100%;height:100%;display:block}
#stage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;padding:calc(12px + env(safe-area-inset-top,0px)) 12px calc(12px + env(safe-area-inset-bottom,0px));pointer-events:none}
#slot{position:relative;flex:1;min-height:0;width:100%}
#iphone{position:absolute;left:50%;top:50%;width:417px;height:876px;margin:-438px 0 0 -209px;padding:12px;border-radius:68px;background:linear-gradient(135deg,#9b978f,#3d3b37 16%,#6a665e 50%,#2f2d2a 84%,#9b978f);box-shadow:inset 0 0 0 1.5px #c6c2b9,0 40px 90px rgba(0,0,0,.7);transform:translateY(130vh) scale(var(--s,1));transition:transform 1s cubic-bezier(.2,.85,.2,1);pointer-events:auto}
#inside.up #iphone{transform:scale(var(--s,1))}
#iphone>i{position:absolute;background:linear-gradient(#77736b,#45423d);width:4px;border-radius:3px}
#glass{position:relative;width:393px;height:852px;border-radius:56px;background:#080808;overflow:hidden;box-shadow:0 0 0 5px #000;display:flex;flex-direction:column;color:#f5f5f5;font-family:Sora,system-ui,sans-serif}
#status{height:54px;flex:none;display:flex;justify-content:space-between;align-items:center;padding:4px 34px 0 46px;font-weight:600;font-size:16px}
#island{position:absolute;z-index:4;left:50%;top:11px;transform:translateX(-50%);width:125px;height:36px;border-radius:24px;background:#000;overflow:hidden;border:0;padding:0;color:#f5f5f5;text-align:left;font-family:inherit;transition:width .45s cubic-bezier(.3,1.3,.5,1),height .45s cubic-bezier(.3,1.3,.5,1),border-radius .45s}
#island.open{width:369px;height:92px;border-radius:34px;cursor:pointer}
#island span{display:flex;gap:12px;align-items:center;padding:22px 20px;width:369px;opacity:0;transition:opacity .25s}
#island.open span{opacity:1;transition-delay:.2s}
#island img{width:40px;height:40px;border-radius:10px}#island b{display:block;font-size:14px}#island small{font-size:12px;color:#9a9a9a}
#view{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
#tabs{position:static;transform:none;max-width:none;margin:0;border:0;border-top:1px solid #1c1c1c;border-radius:0;gap:2px;flex:none;display:flex;background:#0f0f0f;padding:7px 8px 24px}
#tabs button{flex:1;background:none;border:0;color:#666;font:500 10px Sora,system-ui,sans-serif;display:grid;justify-items:center;gap:5px;padding:7px 0 6px;border-radius:12px;cursor:pointer}
#tabs button[aria-current=true]{color:#00c853;font-weight:600;background:rgba(0,200,83,.08)}
#tabs em{width:18px;height:18px;border-radius:50%;background:#ff9500;color:#fff;font:700 10px/18px Sora,sans-serif;font-style:normal}
#tabs.off{display:none}
#homebar{position:absolute;bottom:8px;left:50%;width:140px;height:5px;margin-left:-70px;border-radius:3px;background:#f5f5f5}
#side{display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:auto}
#side .row{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
#side small{color:#cfe9da;text-shadow:0 1px 8px #000;font-size:12px}
@media(max-width:760px){#side .row{gap:6px}#side .btn{padding:10px 13px;font-size:13px}#side small{font-size:11px}}
@media(min-width:761px){#side{position:absolute;right:28px;bottom:24px;align-items:flex-end}#side .row{justify-content:flex-end}}
@media(prefers-reduced-motion:reduce){#iphone,#island{transition:none}}
</style>`);

const box = document.createElement('div'); box.id = 'inside';
box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Inside planet Folio');
box.innerHTML = `<canvas id="world"></canvas><div id="stage">
 <div id="slot"><div id="iphone">
  <i style="left:-4px;top:150px;height:34px"></i><i style="left:-4px;top:215px;height:66px"></i><i style="left:-4px;top:296px;height:66px"></i><i style="right:-4px;top:250px;height:104px"></i>
  <div id="glass">
   <div id="status"><span>9:41</span><svg width="72" height="14" viewBox="0 0 72 14" fill="#f5f5f5" aria-hidden="true"><path d="M0 9h3v4H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3z"/><path d="M33 3c3 0 6 1 8 3l-2 2c-3-3-9-3-12 0l-2-2c2-2 5-3 8-3zm0 5c1.5 0 3 .6 4 1.6L33 13l-4-3.4c1-1 2.5-1.6 4-1.6z"/><rect x="47" y="1" width="21" height="12" rx="3.5" fill="none" stroke="#f5f5f5" opacity=".5"/><rect x="49" y="3" width="17" height="8" rx="2"/></svg></div>
   <button id="island"><span><img alt="" src="${FOLIO_LOGO}"><p style="margin:0"><b>Folio</b><small>GTCO goes ex-dividend soon. Tap to read.</small></p></span></button>
   <div id="view"></div><nav id="tabs"></nav><div id="homebar"></div>
  </div></div></div>
 <div id="side"><div class="row"><a class="btn main" style="--c:#00c853" href="https://www.ngxfolio.cc/" target="_blank" rel="noopener">Visit Folio</a><button class="btn" id="peek">See the city</button><button class="btn" id="takeoff">Take off</button></div></div>
</div>`;
const warp = document.createElement('div'); warp.id = 'warp';
document.body.append(box, warp);

/* ---------- Folio's own screens, isolated so their styles cannot clash with the site ---------- */
const root = $('view').attachShadow({ mode: 'open' });
let timers = [];
const later = (ms, fn) => timers.push(setTimeout(fn, ms));
const stopDemo = () => { timers.forEach(clearTimeout); timers = []; $('island').classList.remove('open'); };

/* real company logos come from the logos/ folder; initials show if a file is missing */
function logo(img) {
  const name = img.dataset.logo, types = ['svg', 'png', 'jpg', 'webp'];
  let i = 0;
  img.onerror = () => {
    if (i < types.length) { img.src = `logos/${name}.${types[i++]}`; return; }
    img.onerror = null;
    img.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#fff"/><text x="20" y="25" font-family="sans-serif" font-size="13" font-weight="700" text-anchor="middle" fill="#111">${name.slice(0, 2)}</text></svg>`);
  };
  img.onerror();
}
function growth(years) {
  const value = r => { let v = 5000000; for (let m = 0; m < years * 12; m++) v = v * (1 + r / 12) + 50000; return v; };
  const top = value(.18), line = (r, c) => `<polyline fill="none" stroke="${c}" stroke-width="2.5" points="${Array.from({ length: years + 1 }, (_, y) => { let v = 5000000; for (let m = 0; m < y * 12; m++) v = v * (1 + r / 12) + 50000; return `${(y / years * 300).toFixed(1)},${(200 - v / top * 190).toFixed(1)}`; }).join(' ')}"/>`;
  const money = v => '₦' + (v / 1e6).toFixed(1) + 'M';
  return `<svg viewBox="0 0 300 204" width="100%">${line(.08, '#80cbc4')}${line(.12, '#00c853')}${line(.18, '#ffaa00')}</svg><div class="hint" style="margin-top:12px">After ${years} years: ${money(value(.08))} / ${money(value(.12))} / ${money(value(.18))}</div>`;
}
const REAL = `.main{padding:20px 14px 28px}.main h1{font-size:26px;font-weight:800;margin:0 0 6px;padding:0 11px}.sub{font-size:14px;color:#5c5c5c;margin:0;padding:0 11px}
.home{position:absolute;top:18px;right:14px;width:32px;height:32px;border-radius:10px;background:#1e1e1e;border:1px solid #2a2a2a;display:grid;place-items:center;color:#8a8a8a}
.label,.smalllabel{color:#5c5c5c}.hint,.field small,.legend,.gross{color:#555}.field label{color:#8a8a8a}
.summary{margin:32px 0;padding:0 11px}.panel{padding:20px}input[type=range]{accent-color:#00c853}`;
function show(name) {
  const p = PAGES[name];
  root.innerHTML = `<style>${p.css}
   .body{width:393px;min-height:100%;position:relative;animation:in .35s both}@keyframes in{from{opacity:0;transform:translateY(10px)}}
   ${['holdings', 'dividends', 'projection'].includes(name) ? REAL : ''}*{box-sizing:border-box}button{cursor:pointer}button,input{font-family:Sora,sans-serif}</style><div class="body">${p.html}</div>`;
  $('view').scrollTop = 0;
  root.querySelectorAll('img[data-logo]').forEach(logo);
  if (name === 'dividends') {
    const tabs = root.querySelectorAll('.tabs span'), list = root.querySelector('.cards'), none = root.querySelector('.none');
    tabs.forEach((t, i) => t.onclick = () => { stopDemo(); tabs.forEach((o, j) => o.className = i === j ? 'active' : ''); list.hidden = i === 1; none.hidden = i === 0; });
  }
  if (name === 'projection') { const m = root.querySelector('.main'), s = m.querySelector('.field input[type=range] + small'); if (s) { s.textContent = ''; s.style.cssText = 'display:flex;justify-content:space-between'; s.innerHTML = '<span>1 year</span><span>30 years</span>'; } m.insertAdjacentHTML('afterbegin', HOME); }
  $('tabs').classList.toggle('off', name === 'landing' || name === 'alert');
  [...$('tabs').children].forEach(b => b.setAttribute('aria-current', b.dataset.k === (name === 'import' ? 'holdings' : name)));
  if (name === 'landing') root.querySelectorAll('.cta').forEach(b => b.onclick = () => { stopDemo(); show('import'); });
  if (name === 'import') root.querySelector('.card').onclick = () => { stopDemo(); runImport(); };
  if (name === 'projection') {
    const graph = root.querySelector('.graph'), range = root.querySelector('input[type=range]');
    graph.style.cssText = 'height:auto;background:none;margin-top:14px';
    graph.innerHTML = growth(20);
    range.oninput = () => { stopDemo(); graph.innerHTML = growth(+range.value); range.parentNode.querySelector('label span').textContent = range.value + ' years'; };
  }
  if (name === 'dashboard') root.querySelector('.view').onclick = () => { stopDemo(); show('holdings'); };
}
function runImport() {
  const h = root.querySelector('.card h2'), p = root.querySelector('.card p');
  h.textContent = 'Reading your contract note…'; p.textContent = 'Finding your trades';
  later(1000, () => { h.textContent = '✓ Trades imported'; p.textContent = 'Building your dashboard'; });
  later(2000, () => show('dashboard'));
  later(3800, () => { $('island').classList.add('open'); later(3500, () => $('island').classList.remove('open')); });
}
function demo() {
  stopDemo(); show('landing');
  later(2600, () => show('import'));
  later(4200, runImport);
  later(12500, () => show('dividends'));
  later(16500, () => show('projection'));
}
const HOME = "<div class=\"home\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z\"/></svg></div>";
const ICONS = { dashboard: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z', holdings: 'M2 7h20v14H2zM8 7V3h8v4', dividends: 'M3 4h18v18H3zM3 10h18M8 2v4M16 2v4', projection: 'M3 18l6-6 4 4 8-10', profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6' };
Object.entries(ICONS).forEach(([k, d]) => {
  const b = document.createElement('button'); b.dataset.k = k;
  b.innerHTML = k === 'profile' ? '<em>P</em>Profile' : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>${k[0].toUpperCase() + k.slice(1)}`;
  if (k !== 'profile') b.onclick = () => { stopDemo(); show(k); };
  $('tabs').append(b);
});
$('view').addEventListener('pointerdown', stopDemo);
$('view').addEventListener('wheel', stopDemo, { passive: true });
$('island').onclick = () => { stopDemo(); show('alert'); $('tabs').classList.remove('off'); };

/* ---------- the city ---------- */
let city = null;
function buildCity() {
  let finish = null;
  const T = THREE, V = (x, y, z) => new T.Vector3(x, y, z), small = innerWidth <= 760;
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ren = new T.WebGLRenderer({ canvas: $('world'), antialias: true, powerPreference: 'high-performance' });
  ren.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.25));
  ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.15;
  const scene = new T.Scene(), HAZE = '#123a2b';
  scene.fog = new T.FogExp2(HAZE, .0095);
  const cam = new T.PerspectiveCamera(46, 1, .5, 700);
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.anisotropy = 4; return t; };
  const std = (color, o) => new T.MeshStandardMaterial(Object.assign({ color, roughness: .7 }, o));
  const add = (p, geo, m, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geo, m); q.position.set(x, y, z); p.add(q); return q; };
  const B = (a, b, c) => new T.BoxGeometry(a, b, c);

  scene.add(new T.Mesh(new T.SphereGeometry(500, 32, 16), new T.ShaderMaterial({ side: T.BackSide, fog: false, depthWrite: false,
    vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 p;void main(){vec3 c=mix(vec3(.07,.23,.17),vec3(.008,.025,.05),smoothstep(0.,.45,p.y));gl_FragColor=vec4(c,1.);}' })));
  const sp = []; for (let i = 0; i < 900; i++) { const a = rnd() * 6.283, e = .15 + rnd() * 1.35; sp.push(Math.cos(a) * Math.cos(e) * 450, Math.sin(e) * 450, Math.sin(a) * Math.cos(e) * 450); }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
  scene.add(new T.Points(sg, new T.PointsMaterial({ size: 1.4, sizeAttenuation: false, color: '#cfe4ff', fog: false, transparent: true, opacity: .8 })));

  scene.add(new T.HemisphereLight(0x8fc9b0, 0x10151c, .75));
  const moon = new T.DirectionalLight(0xbcd4ff, .8); moon.position.set(-30, 50, 20); scene.add(moon);
  const fill = new T.PointLight(0xffc58a, 1.1, 40, 2); fill.position.set(6, 7, 10); scene.add(fill);

  const dot = tex(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  const glow = (parent, color, size, x, y, z, op = 1) => { const s = new T.Sprite(new T.SpriteMaterial({ map: dot, color, opacity: op, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); s.scale.set(size, size, 1); s.position.set(x, y, z); parent.add(s); return s; };

  /* candlestick towers: whole buildings with windows, one wick on the roof */
  const towers = new T.Group(); scene.add(towers);
  const facade = (up, h) => {
    const H = Math.round(h * 24), lit = [];
    const skin = tex(128, H, (x, w) => {
      const g = x.createLinearGradient(0, 0, w, H); g.addColorStop(0, up ? '#2b5c49' : '#b8525f'); g.addColorStop(1, up ? '#16342b' : '#74303b'); x.fillStyle = g; x.fillRect(0, 0, w, H);
      for (let y = 10; y < H - 20; y += 16) {
        x.fillStyle = 'rgba(190,215,205,.13)'; x.fillRect(0, y - 4, w, 2);
        const floor = rnd() < .04;
        for (let i = 0; i < 6; i++) {
          x.fillStyle = ['#07130f', '#0b1a17', '#10221f'][rnd() * 3 | 0]; x.fillRect(8 + i * 20, y, 14, 10);
          x.fillStyle = 'rgba(160,200,215,.10)'; x.fillRect(8 + i * 20, y, 14, 3);
          if (rnd() < (floor ? .6 : .055)) lit.push([8 + i * 20, y, ['#ffd59a', '#e9b872', '#bcd6e8'][rnd() * 3 | 0], .45 + rnd() * .55]);
        }
      }
      lit.forEach(([a, b, c, o]) => { x.globalAlpha = o; x.fillStyle = c; x.fillRect(a, b, 14, 10); x.globalAlpha = 1; });
    });
    const light = tex(128, H, (x, w) => {
      x.fillStyle = '#000'; x.fillRect(0, 0, w, H);
      lit.forEach(([a, b, c, o]) => { x.globalAlpha = o; x.fillStyle = c; x.fillRect(a, b, 14, 10); });
      x.globalAlpha = .8; x.fillStyle = up ? '#28e58a' : '#ff8e9c'; x.fillRect(0, 0, w, 4);
    });
    return [skin, light];
  };
  const kinds = [];
  [8, 12, 17, 23, 30].forEach(h => [true, false].forEach(up => {
    const [skin, light] = facade(up, h), roof = std(up ? '#12261f' : '#55242c');
    const face = std('#ffffff', { map: skin, emissive: '#ffffff', emissiveMap: light, emissiveIntensity: .85, roughness: .42, metalness: .2 });
    if (!up) face.color.setRGB(1.4, 1.15, 1.15);   /* the green night light dims red, so lift it to match */
    kinds.push({ h, up, mats: [face, face, roof, roof, face, face], list: [] });
  }));
  for (let row = 0; row < 3; row++) for (let i = 0; i < 17; i++) for (const s of [-1, 1]) {
    const z = 22 - i * 9.5 + (rnd() - .5) * 2, x = s * (13.6 + row * 9 + rnd() * 2);
    const k = kinds[Math.min(9, Math.max(0, (row + Math.floor(rnd() * 3)) * 2 + (rnd() < .68 ? 0 : 1)))];
    if (s < 0 && row === 0 && z > 0 && z < 18) continue;   /* leave room for the rocket's plaza */
    k.list.push({ x, z, w: 4 + rnd() * 1.6 });
  }
  for (let i = -7; i <= 7; i++) kinds[4 + Math.floor(rnd() * 6)].list.push({ x: i * 7, z: -150 - rnd() * 25, w: 5 });
  const o = new T.Object3D(), unit = B(1, 1, 1);
  const put = (mesh, i, x, y, z, sx, sy, sz) => { o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); };
  kinds.forEach(k => {
    if (!k.list.length) return;
    const n = k.list.length, body = new T.InstancedMesh(unit, k.mats, n), glowColor = k.up ? '#35f29a' : '#ff8d9b';
    const wick = new T.InstancedMesh(unit, new T.MeshBasicMaterial({ color: glowColor }), n);
    k.list.forEach((b, i) => {
      put(body, i, b.x, k.h / 2, b.z, b.w, k.h, b.w);
      const len = 2 + rnd() * 4; put(wick, i, b.x, k.h + len / 2, b.z, .28, len, .28);
      glow(towers, glowColor, 1.3, b.x, k.h + len, b.z, .65);
    });
    body.frustumCulled = wick.frustumCulled = false; towers.add(body, wick);
  });
  const asphalt = tex(256, 256, x => { x.fillStyle = '#8a8d8f'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 5000; i++) { const v = 90 + rnd() * 90 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(rnd() * 256, rnd() * 256, 2, 2); } });
  asphalt.wrapS = asphalt.wrapT = T.RepeatWrapping; asphalt.repeat.set(60, 60);
  const ground = add(scene, new T.PlaneGeometry(400, 400), std('#34393c', { map: asphalt, roughness: 1, metalness: 0 }), 0, 0, -60);
  ground.rotation.x = -Math.PI / 2;
  const flat = (w, d, m, x, y, z) => { const q = add(scene, new T.PlaneGeometry(w, d), m, x, y, z); q.rotation.x = -Math.PI / 2; return q; };
  const paint = new T.MeshBasicMaterial({ color: '#b9c4b8' }), yellow = new T.MeshBasicMaterial({ color: '#d9a92e' });
  for (const s of [-1, 1]) {
    flat(.12, 190, paint, s * 6.4, .03, -70); flat(.12, 190, yellow, s * .18, .03, -70);
    add(scene, B(3.6, .25, 190), std('#232c2b', { roughness: .9 }), s * 8.5, .12, -70);
    for (let i = 0; i < 26; i++) flat(.14, 2.6, paint, s * 3.3, .03, 16 - i * 6.5);
  }
  for (let i = -5; i <= 5; i++) flat(.6, 3.4, paint, i * 1.15, .035, -8);

  /* trees and streetlights */
  const spots = []; for (let i = 0; i < 16; i++) for (const s of [-1, 1]) { const z = 10 - i * 9; if (!(s < 0 && z > 0 && z < 18)) spots.push([s * 9.4, z]); }
  const trunks = new T.InstancedMesh(new T.CylinderGeometry(.13, .2, 1.8, 7), std('#3a2a1d'), spots.length);
  const leafGeo = new T.IcosahedronGeometry(1, 2), lp = leafGeo.attributes.position;
  for (let i = 0; i < lp.count; i++) { const v = V(0, 0, 0).fromBufferAttribute(lp, i), r = 1 + .18 * Math.sin(v.x * 9) * Math.sin(v.y * 11) * Math.sin(v.z * 7); lp.setXYZ(i, v.x * r, v.y * r, v.z * r); }
  leafGeo.computeVertexNormals();
  const leaves = new T.InstancedMesh(leafGeo, std('#1f6a3a', { roughness: 1, flatShading: true }), spots.length * 4);
  spots.forEach(([x, z], i) => {
    put(trunks, i, x, 1.1, z, 1, 1, 1);
    [[0, 2.9, 0, 1.05], [.6, 2.45, .2, .7], [-.55, 2.5, -.25, .75], [.05, 3.6, .1, .7]].forEach(([a, b, c, r], j) => put(leaves, i * 4 + j, x + a, b, z + c, r, r, r));
  });
  scene.add(trunks, leaves);
  const pole = std('#3c454b', { metalness: .85, roughness: .35 }), lens = new T.MeshBasicMaterial({ color: '#fff0c8' });
  const arm = new T.TubeGeometry(new T.QuadraticBezierCurve3(V(0, 4.6, 0), V(0, 5.75, 0), V(1.35, 5.45, 0)), 20, .055, 8);
  const beam = new T.MeshBasicMaterial({ color: '#ffc676', transparent: true, opacity: .055, side: T.DoubleSide, depthWrite: false, blending: T.AdditiveBlending });
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
    const z = 3 - i * 12, lamp = new T.Group(); lamp.position.set(s * 7.1, 0, z); if (s > 0) lamp.rotation.y = Math.PI; scene.add(lamp);
    add(lamp, new T.CylinderGeometry(.14, .2, .5, 12), pole, 0, .45, 0);
    add(lamp, new T.CylinderGeometry(.06, .1, 4.2, 12), pole, 0, 2.6, 0);
    add(lamp, arm, pole);
    const head = add(lamp, new T.SphereGeometry(.3, 20, 12, 0, 6.283, 0, Math.PI / 2), pole, 1.55, 5.36, 0); head.scale.set(1.5, .7, .85);
    const glass_ = add(lamp, new T.CircleGeometry(.26, 20), lens, 1.55, 5.35, 0); glass_.rotation.x = Math.PI / 2; glass_.scale.set(1.45, .8, 1);
    glow(lamp, '#ffd08a', 2, 1.55, 5.22, 0, .9);
    add(lamp, new T.ConeGeometry(2, 5.2, 24, 1, true), beam, 1.55, 2.7, 0);
    const pool = flat(5.5, 5.5, new T.MeshBasicMaterial({ map: dot, color: '#ffb866', transparent: true, opacity: .3, depthWrite: false, blending: T.AdditiveBlending }), s * 5.55, .06, z);
    pool.renderOrder = 1;
  }

  /* cars */
  const profile = pts => { const s = new T.Shape(); s.moveTo(...pts[0]); pts.slice(1).forEach(p => s.lineTo(...p)); return s; };
  const slab = (pts, d) => { const g = new T.ExtrudeGeometry(profile(pts), { depth: d, bevelEnabled: true, bevelSize: .09, bevelThickness: .09, bevelSegments: 3 }); g.translate(0, 0, -d / 2); return g; };
  const hull = slab([[-1.9, .35], [1.9, .35], [1.95, .75], [1.2, .95], [-1.55, 1], [-1.92, .8]], 1.5);
  const cabin = slab([[-1.15, .98], [.95, .95], [.35, 1.48], [-.7, 1.5]], 1.34);
  const glass = std('#0a1622', { metalness: .9, roughness: .08 }), tyre = std('#090909', { roughness: .9 });
  const wheel = new T.CylinderGeometry(.34, .34, .24, 18); wheel.rotateX(Math.PI / 2);
  const paints = ['#b8262f', '#d8dbe0', '#1d4f91', '#e0a21b', '#16181d', '#2b7a5a'].map(c => std(c, { metalness: .65, roughness: .22 }));
  const cars = Array.from({ length: small ? 8 : 12 }, (_, i) => {
    const g = new T.Group(), dir = i % 2 ? 1 : -1, body = new T.Group(); g.add(body);
    add(body, hull, paints[i % 6]); add(body, cabin, glass);
    for (const x of [-1.25, 1.25]) for (const z of [-.74, .74]) add(body, wheel, tyre, x, .34, z);
    for (const z of [-.5, .5]) { glow(body, '#fff1cf', .9, 2.05, .68, z); glow(body, '#ff2a2a', .6, -2.05, .78, z); }
    body.rotation.y = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
    g.position.x = dir > 0 ? -(i % 4 < 2 ? 1.8 : 4.8) : (i % 4 < 2 ? 1.8 : 4.8);
    scene.add(g); return { g, dir, z: -i * 13 - rnd() * 5, v: 8 + rnd() * 5 };
  });

  /* landing pad beside the avenue, in front of the camera */
  const PAD = V(-8.5, .25, 9);
  add(scene, new T.CylinderGeometry(1.5, 1.65, .3, 48), std('#2a3133', { metalness: .6, roughness: .45 }), PAD.x, .35, PAD.z);
  const marks = flat(2.7, 2.7, new T.MeshBasicMaterial({ transparent: true, map: tex(256, 256, x => { x.strokeStyle = '#ffd34d'; x.lineWidth = 9; x.beginPath(); x.arc(128, 128, 112, 0, 7); x.stroke(); x.lineWidth = 3; x.beginPath(); x.arc(128, 128, 78, 0, 7); x.stroke(); }) }), PAD.x, .51, PAD.z);
  for (let i = 0; i < 10; i++) glow(scene, '#5cffb0', .7, PAD.x + Math.cos(i * .628) * 1.48, .55, PAD.z + Math.sin(i * .628) * 1.48);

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

  /* soft clouds and smoke, built from many faint puffs */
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
    const s = sprite(['#8fc7aa', '#3f7a5e', '#d8f3e6', '#1f5a41'][rnd() * 4 | 0], .75), w = 12 + rnd() * 22;
    s.position.set((rnd() - .5) * 90, 38 + rnd() * 30, -35 + rnd() * 80); s.scale.set(w, w * .7, 1); scene.add(s); return s;
  });
  const smoke = Array.from({ length: 60 }, () => { const s = sprite('#aab8b2', 0); scene.add(s); return { s, life: 0, v: V(0, 0, 0) }; });
  let si = 0;

  let arrived = null, t = 0, last = 0, raf = 0, W = 1, H = 1;
  const ease = u => u * u * (3 - 2 * u), clamp = u => Math.max(0, Math.min(1, u));
  function size() {
    W = innerWidth; H = innerHeight; ren.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
    const s = $('slot'); $('iphone').style.setProperty('--s', Math.min(s.clientWidth / 425, s.clientHeight / 882));
  }
  let leaving = 0, gone = null;
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (leaving) leaving += dt; else t += dt;
    const u = ease(clamp(t / 5));                        /* 5 seconds from sky to street */
    const end = small ? V(-5.6, 4.8, 24) : V(-1.5, 4.8, 23);
    const r = 1 - Math.pow(1 - clamp(t / 5.3), 2.4);
    const lift = leaving ? Math.pow(clamp((leaving - .9) / 3.4), 2) : 0, follow = leaving ? ease(clamp((leaving - 1.1) / 3.2)) : 0;
    cam.position.set(0, 74, 46).lerp(end, u).lerp(V(PAD.x + 6, 56, 40), follow);
    rocket.position.set(PAD.x, PAD.y + .75 + (1 - r) * 52 + lift * 70, PAD.z + (1 - r) * 3);
    const look = V(0, 28, -20).lerp(V(small ? -5.8 : -.6, small ? 4.6 : 4.4, -12), u);
    cam.lookAt(leaving ? look.lerp(rocket.position, ease(clamp(leaving / 1.6))) : look);
    clouds.forEach((c, i) => { c.position.x += dt * (i % 2 ? .5 : -.5); c.material.opacity = .68 * clamp((c.position.distanceTo(cam.position) - 4) / 16) * (leaving ? clamp((leaving - 1.6) / 1.6) : clamp(1.3 - t / 6)); c.visible = c.material.opacity > .01; });
    const thrust = leaving ? clamp(leaving / .8) : clamp((5.5 - t) / 1.2);
    fire.visible = thrust > 0; fire.scale.set(1, thrust * (.9 + Math.random() * .2), 1); burn.intensity = thrust * 3;
    if (leaving ? leaving < 2.4 : t > 3.6 && t < 5.6) for (let i = 0; i < 2; i++) { const q = smoke[si++ % 60], a = Math.random() * 6.283; q.life = 1; q.s.position.set(PAD.x, .8, PAD.z); q.v.set(Math.cos(a) * (2 + Math.random() * 3), .3 + Math.random(), Math.sin(a) * (2 + Math.random() * 3)); }
    smoke.forEach(q => { if (q.life <= 0) return; q.life -= dt * .45; q.s.position.addScaledVector(q.v, dt); q.v.multiplyScalar(1 - dt * .9); const k = 1.2 + (1 - q.life) * 5; q.s.scale.set(k, k * .7, 1); q.s.material.opacity = Math.max(0, q.life) * .55; });
    cars.forEach(c => { c.z += c.dir * c.v * dt; if (c.z > 12) c.z -= 152; if (c.z < -140) c.z += 152; c.g.position.z = c.z; });
    if (window.solar) solar.thrust = thrust * .8;
    ren.render(scene, cam);
    if (gone && leaving > 4) { const done = gone; gone = null; done(); }
    if (arrived && t > 6.4) { const done = arrived; arrived = null; done(); }
    if (!calm) raf = requestAnimationFrame(frame);
  }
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
    depart(done) { arrived = null; t = Math.max(t, 6.5); leaving = .001; gone = done; cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(frame); },
    start(done) { if (finish) finish(); leaving = 0; gone = null; arrived = done; t = calm ? 8 : 0; last = 0; smoke.forEach(q => { q.life = 0; q.s.material.opacity = 0; }); size(); cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); },
    stop() { arrived = gone = null; cancelAnimationFrame(raf); },
    skip() { arrived = null; },
    redraw() { if (calm) raf = requestAnimationFrame(frame); }
  };
}
addEventListener('resize', () => { if (box.classList.contains('on')) { city.size(); city.redraw(); } });

/* ---------- there and back ---------- */
let trip = [];
const step = (ms, fn) => trip.push(setTimeout(fn, calm ? 0 : ms));
function land() {
  if (solar.landed) return;
  solar.landed = true; document.body.classList.add('landed');
  step(850, () => warp.classList.add('on'));
  step(1500, () => { city = city || buildCity(); box.classList.add('on'); solar.covered = true; show('landing'); city.start(() => { box.classList.add('up'); $('peek').textContent = 'See the city'; demo(); }); step(80, () => warp.classList.remove('on')); });
}
let leavingNow = false;
function home() {
  warp.classList.add('on');
  step(580, () => { if (city) city.stop(); box.classList.remove('on', 'up'); solar.covered = false; solar.landed = false; leavingNow = false; document.body.classList.remove('landed'); warp.classList.remove('on'); });
}
function takeoff() {
  if (!solar.landed || leavingNow) return;
  leavingNow = true; trip.forEach(clearTimeout); trip = []; stopDemo(); box.classList.remove('up');
  if (calm || !box.classList.contains('on')) home(); else city.depart(home);
}
$('takeoff').onclick = takeoff;
$('peek').onclick = () => { if (!city) return; const up = box.classList.toggle('up'); city.skip(); $('peek').textContent = up ? 'See the city' : 'Open Folio'; stopDemo(); if (!root.innerHTML) show('landing'); };
addEventListener('keydown', e => { if (e.key === 'Escape') takeoff(); });

const btn = document.createElement('button');
btn.className = 'btn main'; btn.id = 'landBtn'; btn.textContent = 'Land on Folio'; btn.onclick = land;
document.querySelector('#panel .row').prepend(btn);
/* build this world ahead of time, once the rocket has parked here, so landing doesn't freeze */
let soon = 0;
const prepare = () => {
  if (city || btn.hidden) return;
  if (window.solar.moving || window.solar.landed) { soon = setTimeout(prepare, 250); return; }
  city = buildCity(); if (city.warm) city.warm();
};
const sync = () => { const has = $('title').textContent === 'Folio'; btn.hidden = !has; if (has) $('visit').hidden = true; clearTimeout(soon); if (has) soon = setTimeout(prepare, 500); };
new MutationObserver(sync).observe($('title'), { childList: true });
sync();
window.solar.land = () => { if (!btn.hidden) land(); };
})();
