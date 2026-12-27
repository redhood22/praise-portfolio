/* Shelfie phone screens, drawn on a 1186 x 2576 canvas taken from real screenshots. Scale with CSS transform. */
(function(){
var P='shelfie/';
function box(x,y,w,h,s,inner,attr){return '<div '+(attr||'')+' style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;'+(s||'')+'">'+(inner||'')+'</div>'}
function txt(x,y,t,size,extra){return '<span style="left:'+x+'px;top:'+y+'px;font-size:'+size+'px;line-height:1;white-space:nowrap;'+(extra||'')+'">'+t+'</span>'}
var H="font-family:'Hepta Slab',serif;font-weight:600;";
var I={
 home:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 scan:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 8v8M11 8v8M14 8v8M17 8v8"/>',
 shelf:'<path d="M4 10h4v10H4zM10 4h4v16h-4zM16 8h4v12h-4z"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M10.3 3h3.4l.5 2.6 1.6.9 2.5-.9 1.7 3-2 1.7v1.8l2 1.7-1.7 3-2.5-.9-1.6.9-.5 2.6h-3.4l-.5-2.6-1.6-.9-2.5.9-1.7-3 2-1.7v-1.8l-2-1.7 1.7-3 2.5.9 1.6-.9z"/>',
 share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4"/>',
 open:'<path d="M2 5h7a3 3 0 013 3v12a2.5 2.5 0 00-2.5-2H2zM22 5h-7a3 3 0 00-3 3v12a2.5 2.5 0 012.5-2H22z"/>'
};
function ic(n,x,y,s,c,w){return '<svg style="left:'+x+'px;top:'+y+'px" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="'+c+'" stroke-width="'+(w||1.7)+'" stroke-linecap="round" stroke-linejoin="round">'+I[n]+'</svg>'}
function circle(x,y,d,bg,line){return box(x,y,d,d,'border-radius:50%;border:2px solid '+line+';background:'+bg)}
function cover(f,x,y,w,h){return box(x,y,w,h,'border-radius:8px;background:url('+P+f+'.webp) center/cover;box-shadow:0 22px 40px rgba(32,33,31,.3);cursor:pointer','<div style="left:0;top:0;width:100%;height:100%;border-radius:8px;background:linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,255,255,.18) 5%,transparent 9%)"></div>',"data-book='"+f+"'")+box(x+w,y+4,8,h-8,'background:#eee9dc;border-radius:0 6px 6px 0')}
function nav(active,dark){
 var o=box(108,2373,970,171,'border-radius:90px;border:2px solid '+(dark?'#3a352f':'#fff')+';background:'+(dark?'rgba(40,34,31,.92)':'rgba(243,243,238,.88)')+';backdrop-filter:blur(30px);box-shadow:0 20px 50px rgba(0,0,0,.18)');
 var pos={home:[120,274],shelf:[439,593],settings:[758,912]};
 o+=box(pos[active][0],2386,308,145,'border-radius:80px;background:'+(dark?'#f0ebe0':'#20211f'));
 [['home','Home','home'],['shelf','Shelf','shelf'],['settings','Settings','gear']].forEach(function(n){
  var cx=pos[n[0]][1],on=n[0]===active,c=on?(dark?'#1c1814':'#fff'):(dark?'#a39a8c':'#8a8a85');
  o+=ic(n[2],cx-30,2405,60,c,1.9)+txt(cx-90,2478,n[1],27,'width:180px;text-align:center;font-weight:600;color:'+c);
  o+=box(cx-154,2386,308,145,'cursor:pointer','',"data-go='"+n[0]+"'")});
 return o}

/* HOME (light) */
function home(){
 var ink='#20211f',m='#8a8a85',l='#d8d8d2',o='';
 o+=txt(44,132,'Good afternoon, Praise',76,H+'color:'+ink+';letter-spacing:-1px')+circle(1024,108,115,'transparent',l)+ic('home',1061,145,42,ink);
 o+=txt(44,252,'12 books · 5 reading · 5 finished',39,'color:'+m);
 o+=box(43,361,945,115,'border-radius:60px;border:2px solid '+l)+ic('search',90,398,42,m)+txt(169,400,'Add book',39,'color:'+m)+circle(1024,361,115,'transparent',l)+ic('scan',1058,395,50,ink);
 o+=txt(43,580,'Currently reading',50,H+'color:'+ink)+txt(1036,589,'See all',38,'color:'+m);
 o+=box(108,738,804,582,'border:2px solid '+l+';border-radius:40px')+box(949,738,400,582,'border:2px solid '+l+';border-radius:40px');
 o+=cover('dracula',146,772,337,517)+cover('treasure-island',987,772,337,517);
 o+=txt(519,922,'Dracula',42,H+'color:'+ink)+txt(519,981,'Bram Stoker',35,'color:'+m)+box(519,1052,291,17,'border-radius:9px;background:'+l)+box(519,1052,67,17,'border-radius:9px;background:'+ink)+txt(519,1105,'Continue',35,'font-weight:600;color:'+ink);
 o+=txt(43,1488,'Recently added',50,H+'color:'+ink);
 [['dracula',144,'Dracula'],['wizard-of-oz',521,'The Wizard of Oz'],['arsene-lupin',898,'Arsène Lupin']].forEach(function(b){o+=cover(b[0],b[1],1647,273,420)+txt(b[1]-50,2103,b[2],34,'width:373px;text-align:center;color:'+m)});
 o+=box(43,2270,1100,445,'border:2px solid '+l+';border-radius:40px');
 ['#e3d8d0','#e25526','#2f2410','#571519','#d3b25e','#3b6aa8','#10156e','#a98db0','#2c473a','#7d1a14','#e41f2e','#6f4f3f'].forEach(function(c,i){var y=[2355,2329,2350,2329,2329,2329,2349,2332,2329,2349,2343,2329][i];o+=box(88+i*45.9,y,38,2555-y,'border-radius:9px 9px 0 0;background:'+c)});
 o+=box(88,2555,1010,26,'border-top:2px solid '+l+';background:linear-gradient(rgba(32,33,31,.07),transparent)')+txt(88,2625,'12 books on your shelf',39,'font-weight:600;color:'+ink)+txt(1066,2612,'›',62,'color:'+m)+box(43,2270,1100,445,'cursor:pointer','',"data-go='shelf'");
 return {bg:'#f5f5f0',h:3060,body:o,nav:nav('home',false)}}

/* SETTINGS (light) */
function settings(){
 var ink='#20211f',m='#8a8a85',l='#d8d8d2',o='';
 function card(y,h){return box(43,y,1100,h,'border:2px solid '+l+';border-radius:40px')}
 function pill(x,y,w,h,t,c){return box(x,y,w,h,'border:2px solid '+(c||l)+';border-radius:80px;display:flex;align-items:center;justify-content:center;font-size:38px;color:'+(c||ink),t)}
 function head(y,t){return txt(43,y,t,42,H+'color:'+m)}
 function rule(y){return box(88,y,1010,2,'background:'+l)}
 o+=txt(43,128,'Settings',78,H+'color:'+ink)+head(290,'Account')+card(372,570);
 o+=box(88,417,129,129,'border-radius:50%;background:#689f38;color:#fff;font-size:66px;display:flex;align-items:center;justify-content:center','P');
 o+=txt(250,434,'Praise',42,'font-weight:600;color:'+ink)+txt(250,501,'you@example.com',36,'color:'+m)+pill(946,433,151,96,'Edit')+pill(88,589,229,118,'Sign out')+rule(750);
 o+=txt(88,806,'Founding member',38,'font-weight:600;color:'+ink)+txt(88,860,'Unlimited books on every shelf',33,'color:'+m);
 o+=head(1022,'Appearance')+card(1105,576);
 o+=box(88,1150,96,96,'border-radius:50%;border:2px solid '+l+';background:linear-gradient(90deg,#1a110a 50%,#fafaf7 50%)')+txt(218,1180,'Walnut',38,'font-weight:600;color:'+ink)+pill(764,1150,333,96,'Change theme')+rule(1290);
 o+=txt(88,1345,'Decor',38,'font-weight:600;color:'+ink)+txt(88,1400,'2 of 6 placed',33,'color:'+m)+pill(767,1339,330,96,'Manage decor')+rule(1480);
 o+=txt(88,1562,'Color mode',38,'font-weight:600;color:'+m)+box(658,1525,440,112,'border:2px solid '+l+';border-radius:60px')+box(832,1535,127,92,'border-radius:50px;background:'+ink);
 o+=txt(695,1564,'System',34,'color:'+m+';font-weight:600')+txt(858,1564,'Light',34,'color:#fff;font-weight:600')+txt(992,1564,'Dark',34,'color:'+m+';font-weight:600');
 o+=head(1760,'Preferences')+card(1843,154)+txt(99,1903,'Motion',38,'color:'+ink)+box(990,1893,97,54,'border-radius:30px;background:#c59a4d')+box(1039,1896,48,48,'border-radius:50%;background:#fff');
 o+=head(2076,'Data')+card(2160,346)+txt(88,2214,'12 books on your shelf',38,'color:'+ink)+txt(88,2276,'Synced',33,'color:'+m)+pill(88,2344,1009,116,'Clear all books');
 return {bg:'#f5f5f0',h:2576,body:o,nav:nav('settings',false)}}

/* SHELF (light page, walnut case). Scroll 628px to see the whole case. */
function shelf(){
 var ink='#20211f',m='#8a8a85',l='#d8d8d2',o='';
 o+=txt(33,138,'My shelf',76,H+'color:'+ink)+txt(34,253,'12 books · 5 reading',37,'color:'+m)+circle(722,149,116,'#f5f5f0',l)+ic('share',757,184,46,ink);
 o+=box(855,149,299,119,'border-radius:60px;background:'+ink)+ic('open',0,0,0,'none')+txt(893,188,'+',48,'color:#fff')+txt(952,190,'Add book',38,'font-weight:600;color:#fff');
 o+=box(32,340,1122,118,'border-radius:60px;border:2px solid '+l+';background:#f5f5f0')+ic('search',68,377,42,m)+txt(142,382,'Search your shelf',41,'color:#9a9a95');
 [['All','',32,130],['Business','1',183,273],['Fic','1',478,176],['Fiction','1',676,242],['Horror','1',940,240]].forEach(function(c,i){o+=box(c[2],490,c[3],119,'border-radius:60px;border:2px solid '+(i?l:ink)+';background:'+(i?'transparent':ink)+';color:'+(i?ink:'#fff')+';font-size:37px;display:flex;align-items:center;justify-content:center;gap:28px',c[0]+(c[1]?'<i style="position:static;color:'+m+'">'+c[1]+'</i>':''))});
 var Y=628;
 /* zoom bar */
 o+=box(65,106+Y,1056,107,'border-radius:60px;border:2px solid '+l+';background:#f5f5f0;box-shadow:0 16px 36px rgba(0,0,0,.08)')+circle(82,122+Y,72,'transparent',l)+txt(112,139+Y,'-',38,'color:'+m)+box(225,157+Y,678,6,'background:#aaa;border-radius:3px')+box(170,126+Y,48,48,'border-radius:50%;background:#c59a4d;border:9px solid #dcd8ca')+circle(915,122+Y,72,'transparent','#aaa')+txt(939,135+Y,'+',44,'color:'+ink)+box(1001,116+Y,99,82,'border:2px solid #aaa;border-radius:50px;display:flex;align-items:center;justify-content:center;font-size:32px','Fit');
 /* case */
 o+=box(32,244+Y,1122,2064,'border-radius:20px 20px 6px 6px;background:#1a100a;box-shadow:0 40px 90px rgba(20,10,4,.45)');
 o+=box(65,357+Y,1056,1901,'background:radial-gradient(ellipse at 50% 8%,#3a2f27,#1b100b 55%,#140b07);box-shadow:inset 40px 0 60px rgba(0,0,0,.4),inset -40px 0 60px rgba(0,0,0,.4)');
 [291,555,819].forEach(function(x){o+=box(x,385+Y,3,1873,'background:rgba(0,0,0,.28)')});
 o+=box(32,244+Y,1122,113,'border-radius:20px 20px 0 0;background:linear-gradient(#4e2e18,#3a210f 60%,#2c190b);box-shadow:0 14px 30px rgba(0,0,0,.6)')+txt(32,278+Y,'My Shelf',45,'width:1122px;text-align:center;font-family:\'Hepta Slab\',serif;font-style:italic;font-weight:600;letter-spacing:6px;color:#d6b774;text-shadow:0 3px 0 #000');
 var side='background:linear-gradient(90deg,#2a150a,#4a2812 50%,#2a150a)';
 o+=box(32,244+Y,33,2014,side)+box(1121,244+Y,33,2014,side);
 var wood='background:linear-gradient(rgba(130,55,8,.35),rgba(60,25,5,.45)),url('+P+'oak.webp) center/600px;';
 function spine(t,c,x,y,w,bot,dark){var tc=dark?'#1e1e1c':'#f4efe4';return box(x,y+Y,w,bot-y,'border-radius:14px 14px 4px 4px;cursor:pointer;background:linear-gradient(90deg,rgba(0,0,0,.3),rgba(255,255,255,.16) 30%,transparent 65%,rgba(0,0,0,.28)),'+c+';box-shadow:inset 0 5px 0 rgba(255,255,255,.3),0 10px 18px rgba(0,0,0,.45);transition:transform .18s cubic-bezier(.2,.9,.3,1)',
   '<span style="left:0;top:0;width:100%;height:'+(bot-y-90)+'px;writing-mode:vertical-rl;text-align:center;line-height:'+w+'px;padding-top:58px;box-sizing:border-box;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'+H+'font-size:47px;color:'+tc+'">'+t+'</span>'+ic('open',w/2-22,bot-y-68,44,dark?'rgba(30,30,28,.6)':'rgba(244,239,228,.6)'),'class="sp" data-book="'+t+'"')}
 var b=1283;
 o+=spine('Treasure Island','#2f2410',81,660,132,b)+spine('Pride and Prejudice','#571519',565,602,131,b)+spine('Dracula','#3b6aa8',701,602,144,b)+spine('The Time Machine','#10156e',848,652,126,b)+spine('Arsène Lupin','#a98db0',978,625,127,b,1);
 b=2024;
 o+=spine('The Great Gatsby','#2c473a',81,1350,132,b)+spine('The Wizard of Oz','#7d1a14',218,1397,147,b)+spine('Alice in Wonderland','#e41f2e',370,1386,126,b);
 o+='<img src="'+P+'globe.png" style="left:215px;top:'+(753+Y)+'px;width:349px">'+'<img src="'+P+'ivy.png" style="left:493px;top:'+(1587+Y)+'px;width:481px">';
 [[1283,'01'],[2024,'02']].forEach(function(s){o+=box(65,s[0]+Y,1056,33,wood+'box-shadow:0 18px 26px rgba(0,0,0,.65),inset 0 3px 0 rgba(255,255,255,.3)')+box(470,s[0]+Y,247,32,'border-radius:6px;background:linear-gradient(#dfbe6a,#c49c38,#9e751b);border:1px solid #7e580f;box-sizing:border-box;color:#2b1804;font:700 21px/30px \'Hepta Slab\',serif;letter-spacing:2px;text-align:center','• SHELF '+s[1]+' •')});
 o+=box(32,2258+Y,1122,50,'background:linear-gradient(#4a2b14,#2f1a0b,#1b0d05);border-radius:0 0 6px 6px;box-shadow:inset 0 4px 0 rgba(255,255,255,.18)');
 return {bg:'#fafaf7',h:2576+Y,body:o,nav:nav('shelf',false)}}

/* BOOK DETAIL */
var BOOKS={
 'Dracula':['Bram Stoker','dracula','#3b6aa8',418,'A young solicitor travels to a castle in Transylvania and finds that his host has plans for England. Told in diaries and letters.'],
 'Treasure Island':['Robert Louis Stevenson','treasure-island','#8b5a2b',292,'A boy finds a map in a dead sailor\'s chest and sets off after buried gold, with a ship\'s cook he should not trust.'],
 'The Wizard of Oz':['L. Frank Baum','wizard-of-oz','#a04040',259,'A cyclone drops Dorothy and her dog in a strange land, and the road home runs through the Emerald City.'],
 'Arsène Lupin':['Maurice Leblanc','arsene-lupin','#5c3a6b',304,'A gentleman thief with perfect manners stays one step ahead of everyone who tries to catch him.'],
 'The Time Machine':['H. G. Wells','time-machine','#8b5a2b',118,'A Victorian inventor travels hundreds of thousands of years ahead and finds what became of us.'],
 'Pride and Prejudice':['Jane Austen','pride-and-prejudice','#571519',432,'Elizabeth Bennet and Mr Darcy get each other badly wrong before they get each other right.'],
 'The Great Gatsby':['F. Scott Fitzgerald','great-gatsby','#2c473a',180,'A millionaire throws huge parties in the hope that one woman from his past will walk in.'],
 'Alice in Wonderland':['Lewis Carroll','alice','#e41f2e',192,'A girl follows a white rabbit down a hole into a world where nothing behaves as it should.']};
function keyOf(k){if(BOOKS[k])return k;for(var t in BOOKS)if(BOOKS[t][1]===k)return t;return 'Dracula'}
var G={back:'<path d="M15 5l-7 7 7 7"/>',edit:'<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>',bin:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',mark:'<path d="M7 4h10v17l-5-4-5 4z"/>',check:'<path d="M5 13l4 4L19 7"/>'};
for(var g in G)I[g]=G[g];
function detail(k){var t=keyOf(k),b=BOOKS[t],ink='#20211f',m='#8a8a85',l='#d8d8d2',soft='#f5f5f0',o='',dy=80;
 function mid(y,v,size,extra){return txt(0,y+dy,v,size,'width:1186px;text-align:center;'+extra)}
 o+=ic('back',54,62+dy,44,m)+txt(119,66+dy,'Back',39,'color:'+m)+box(40,40+dy,200,90,'cursor:pointer','',"data-back=1");
 o+=circle(874,22+dy,116,soft,l)+ic('edit',909,57+dy,46,ink)+circle(1014,22+dy,116,soft,l)+ic('bin',1049,57+dy,46,'#8b2a2f');
 if(b[1])o+=cover(b[1],397,193+dy,394,608);else o+=box(397,193+dy,394,608,'border-radius:8px;box-shadow:0 22px 40px rgba(32,33,31,.3);background:linear-gradient(90deg,rgba(0,0,0,.3),rgba(255,255,255,.14) 6%,transparent 12%),'+b[2])+txt(437,330+dy,t,44,H+'width:314px;text-align:center;white-space:normal;line-height:1.3;color:'+'#f4efe4');
 o+=mid(900,t,76,H+'color:'+ink)+mid(1016,b[0],42,'color:'+m)+txt(54,1102+dy,'About',50,H+'color:'+ink)+txt(54,1200+dy,b[4],40,'width:1070px;white-space:normal;line-height:64px;color:#3d3e3b');
 o+=box(54,1500+dy,1078,161,'border-radius:44px;background:'+soft);
 [['mark','Want to read',240],['open','Reading',593],['check','Completed',945]].forEach(function(s,i){var c=i===2?ink:m;o+=ic(s[0],s[2]-22,1526+dy,44,c)+txt(s[2]-160,1595+dy,s[1],33,'width:320px;text-align:center;font-weight:600;color:'+c)});
 o+=box(857,1642+dy,176,8,'border-radius:4px;background:'+ink);
 o+=box(54,1705+dy,1078,140,'border-radius:70px;background:'+ink+';color:#fff;font-size:38px;font-weight:600;display:flex;align-items:center;justify-content:center','Read again');
 [377,485,593,701,809].forEach(function(x,i){o+=txt(x-42,1905+dy,'★',86,'color:'+(i<4?'#c59a4d':l))});
 [[54,2050,'Pages',b[3]],[610,2050,'Started','Oct 26, 2026'],[54,2285,'Finished','Nov 2, 2026']].forEach(function(s){o+=box(s[0],s[1]+dy,522,202,'border-radius:44px;border:2px solid '+l+';background:'+soft+';box-sizing:border-box')+txt(s[0]+45,s[1]+52+dy,s[2],33,'color:'+m)+txt(s[0]+45,s[1]+118+dy,s[3],38,'font-weight:600;color:'+ink)});
 o+=box(54,2555+dy,1078,438,'border-radius:44px;border:2px solid '+l+';background:'+soft+';box-sizing:border-box')+txt(99,2610+dy,'Notes',38,'font-weight:600;color:'+ink)+box(99,2675+dy,988,258,'border-radius:32px;border:2px solid '+l+';background:#fff;box-sizing:border-box')+txt(133,2718+dy,'Add a note about this book',38,'color:'+m);
 return {bg:'#fff',h:3140,body:o,nav:''}}

var CSS=':host{display:block;width:1186px;height:2443px;overflow:hidden}*{margin:0;padding:0}.s{position:relative;width:1186px;height:2443px;overflow:hidden;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-style:normal}.sc{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none}.nv{position:absolute;left:0;top:-133px;width:1186px;height:0}.cv{position:relative}.cv div,.cv span,.cv svg,.cv img,.cv i,.nv>div,.nv>span,.nv>svg{position:absolute;font-style:normal}.sp:hover{transform:translateY(-22px)}';
var S={home:home,settings:settings,shelf:shelf};
/* mount into a shadow root; returns a control object */
window.SHELFIE={mount:function(host){var r=host.shadowRoot||host.attachShadow({mode:'open'}),cur='shelf',last='shelf';
 function show(n,arg){if(n!=='book')last=n;cur=n;var s=n==='book'?detail(arg):S[n]();
  r.innerHTML='<style>'+CSS+'</style><div class="s" style="background:'+s.bg+'"><div class="sc"><div class="cv" style="height:'+s.h+'px">'+s.body+'</div></div><div class="nv">'+s.nav+'</div></div>';
  r.querySelectorAll('[data-go]').forEach(function(e){e.onclick=function(){show(e.dataset.go)}});
  r.querySelectorAll('[data-book]').forEach(function(e){e.onclick=function(){show('book',e.dataset.book)}});
  r.querySelectorAll('[data-back]').forEach(function(e){e.onclick=function(){show(last)}});
  if(api.onshow)api.onshow(s.bg,n)}
 var api={show:show,scroller:function(){return r.querySelector('.sc')}};return api}};
})();
