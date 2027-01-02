// Contact details. The WhatsApp number is written with the country code and no + or leading 0.
const EMAIL='praisenlemchukwu@gmail.com',WHATSAPP='2348131524532',HELLO='Hi Praise, I saw your portfolio';
const LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPAAAADwCAMAAAAJixmgAAABIFBMVEWalaIhIR89KmE/QEBCLmlfYGBqS6J+Uc6Ae4ejfeGagMr+/v4TFBWUZtgEBQXr4/bw6vkmIzHl1/mLWtLo3ffRuPbYw/fcyvY0KUrGqPPi0vkbGCbz7vsiHTFKSkyads+4t7l5eXlZWVmop6lLOWw2Njazltbo4PJmZGvgzvrezvc8MlKJh4u7me7Hw8zAnfJ1V6yifdVbRIenhNdkSpVCNVxTRHDd3N2HY7yYl5gTDSTLyszZ2Ni7pta8usLd0eqCS8gqHURzaojCudBsVpOaauDR0dHe1ud9SMXg3t5cVmmalqKqhuHOzs9gW2re3OO+oetWPYVAQD+hnqjCq93gzPjh4N9/aKV5dYiAXb2Qc7vAvr7AwL8fIB8fICAgHx+Mg3xyAAAAYHRSTlP//////////////wD///9QMP+O/3L/8c///6n/Gv////////////9k/7q8////8f//////////c////82K//+q////////r5H/av///7z/eP//////xWn///////////+yfmKiAAAQTklEQVR42u2diYLaOBJA2XN212DZmBs3hzlMA+lp+gwBOun0kck9ydyzs7v//xcr2ZYs+TYYyw1Urg5g5OeSqkqlspUT9kxyB+AD8O4Cg/JqtRr6Sr2YUYZSwEnD065K3sDjcyVMVpnkLYeddmEIPICH8I0wUcoZ5K1GOO9CxQmstsMPgwe2Mwg8i3TmZQdwJF4oGQSOduJKhQFeReTNooYLEc8dUMAg4jGZtFrDV9HO/ZwCphTsYeMUbM4yOYQFqfAq0EQTMmADkxGsFNr+MnumZtItqcOAc26THq/cEWDSo5WytHORFThXmD6dozyZ8uNOBpNW/7UGJAKuKNl1OgnInQVccAJn0yZtLsUD8J4AP3carQPwrgMXDsAH4MMY3kMNL3vTT62ERNMifUjT/tadL7ho+HE6yIucRO4+pq3hEw22m+clsG1tkaaGwYgjLWYegfATfZMMcC/PG9dAzvfWB47VpbtiFniRkrupAGvZwDWQRyHn+jIBYIY3FZscRNzdOvBIpHHzA627bZnKQcTT9YAjG625SOG2eiCFaGkqOjwS+//5VjW8ECm38DGV6LBLX2JR/tpqyQyzuNgm8AC3JMqddKLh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';
const S=[
{n:'Me',c:'#ffb547',p:[0,0,0],k:'You are at the centre of my solar system',t:"Hi, I'm Praise",d:'I build web products to solve my own problems, and each planet out there is one of them. Climb in and have a look.',a:'Available for freelance work and full-time roles.'},
{n:'Farmwise',s:'Spots crop diseases and says how to treat them',c:'#d6cfc0',p:[54,0,-8],k:'Mercury · final-year project',t:'Farmwise',d:'My final-year project. It spots diseases in your crops and tells you how to prevent or treat them.',v:['Visit Farmwise','https://farmwisee.vercel.app/']},
{n:'Folio',s:'Nigerian stock portfolio and dividend tracker',c:'#19d46a',p:[104,0,6],k:'Earth · NGX portfolio tracker',t:'Folio',d:'You can use it to track your Nigerian stocks, see which dividends you qualify for, and get alerted before the ex-dividend date.',v:['Visit Folio','https://www.ngxfolio.cc/']},
{n:'Shelfie',s:'Your reading history on a shelf you can share',c:'#f0e6d2',p:[162,0,-6],k:'Mars · virtual bookshelf',t:'Shelfie',d:'Every book you have ever read, on one shelf you can share. Find a book by title or scan its barcode, take a closer look in 3D, then make the shelf your own with a finish you love.',v:['Visit Shelfie','https://useshelfie.cc/']},
{n:'Edible',s:'AI meal plans from your grocery receipt',c:'#c49cff',p:[227,0,5],k:'Jupiter · AI meal planner',t:'Edible',d:'Upload a grocery receipt or paste your list and get a meal plan built from what you already bought.',v:['Visit Edible','https://tryediblee.com/']},
{n:'Waitlist',s:'The sign-up page Edible started with',c:'#a9dcff',p:[288,0,-4],k:'Pluto · where Edible started',t:'The waitlist',d:'The small page that collected sign-ups before Edible existed. Far out, but part of the story.',v:['Visit the waitlist','https://ediblee.vercel.app/']}];
const $=id=>document.getElementById(id);
let cur=0,flight=null,go;
function fill(i){const s=S[i];$('panel').style.setProperty('--c',s.c);$('kicker').textContent=s.k;$('title').textContent=s.t;$('text').textContent=s.d;$('avail').textContent=s.a||'';$('avail').hidden=!s.a;
 $('contact').hidden=i!==0;$('topContact').hidden=i===0;
 $('visit').hidden=!s.v;if(s.v){$('visit').textContent=s.v[0];$('visit').href=s.v[1];}
 $('next').textContent=i==0?'Launch the rocket':i==S.length-1?'Fly home':'Fly to '+S[i+1].t.replace('The ','the ');
 [...$('map').children].forEach((b,j)=>b.setAttribute('aria-current',j==i));}
S.forEach((s,i)=>{const b=document.createElement('button');b.style.setProperty('--c',s.c);b.setAttribute('aria-label',s.n);b.innerHTML='<img src="thumbs/'+i+'.webp" alt=""><span>'+s.n+'</span>';b.onclick=()=>go(i);$('map').append(b);
 if(!i)return;const row=document.createElement('li');row.innerHTML='<button><img src="thumbs/'+i+'.webp" alt=""><span><b>'+s.n+'</b><small>'+s.s+'</small></span></button><a href="'+s.v[1]+'" target="_blank" rel="noopener" aria-label="Open '+s.n+'">Open</a>';
 row.querySelector('button').onclick=()=>{$('all').close();go(i)};$('list').append(row);});
$('allBtn').onclick=()=>$('all').showModal();$('allClose').onclick=()=>$('all').close();
$('wa').href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(HELLO);$('send').href='mailto:'+EMAIL+'?subject='+encodeURIComponent(HELLO);$('mail').textContent=EMAIL;
go=i=>{cur=i;fill(i)};
$('next').onclick=()=>go((cur+1)%S.length);
$('contact').onclick=$('topContact').onclick=()=>{$('copy').textContent='Copy email';$('card').showModal()};
$('close').onclick=()=>$('card').close();
$('copy').onclick=()=>navigator.clipboard.writeText(EMAIL).then(()=>$('copy').textContent='Copied').catch(()=>getSelection().selectAllChildren($('mail')));
/* tapping the dim area outside a box closes it */
['card','all'].forEach(id=>$(id).addEventListener('click',e=>{if(e.target===$(id))$(id).close()}));
fill(0);

try{start()}catch(e){console.error(e)}
function start(){
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});ren.setPixelRatio(Math.min(devicePixelRatio,innerWidth<=760?1.5:1.25));
$('app').prepend(ren.domElement);
const scene=new T.Scene();scene.background=new T.Color('#02030a');
const cam=new T.PerspectiveCamera(42,1,.1,2000);
const LIGHT=V(-.65,.35,.65).normalize();
scene.add(new T.HemisphereLight(0x9aa8ff,0x241830,.55));
const key=new T.DirectionalLight(0xfff1de,1.05);key.position.copy(LIGHT);scene.add(key);
const mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.55},o));
const add=(parent,geo,m,x=0,y=0,z=0)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);parent.add(q);return q};
const box=(a,b,c)=>new T.BoxGeometry(a,b,c);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new T.CanvasTexture(c)}
function glow(color,size,op){const map=canvasTex(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,color);g.addColorStop(.4,color+'55');g.addColorStop(1,color+'00');x.fillStyle=g;x.fillRect(0,0,128,128)});
 const s=new T.Sprite(new T.SpriteMaterial({map,transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending}));s.scale.set(size,size,1);return s}

/* ---------- surfaces: painted ONCE into textures at load, so each frame stays cheap ---------- */
const small=innerWidth<=760;
const NOISE=`varying vec2 vUv;
float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}
float crater(vec3 p){vec3 i=floor(p),f=fract(p);float d=1.;
for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z),c=i+g;
vec3 o=vec3(hash(c),hash(c+7.1),hash(c+13.7));d=min(d,length(g+o-f)/(.16+.34*hash(c+3.3)));}
return d<1.?smoothstep(.55,.88,d)*(1.-smoothstep(.88,1.,d))-(1.-smoothstep(.2,.85,d))*.4:0.;}`;
const SURF={
sun:`float a=fbm(p*5.),b=fbm(p*16.+a*2.);vec3 c=mix(vec3(.85,.25,.02),vec3(1.,.62,.08),smoothstep(.3,.65,b));
c=mix(c,vec3(1.,.93,.6),smoothstep(.55,.8,a*b*2.));c*=1.-.5*smoothstep(.62,.75,fbm(p*2.6+4.));`,
/* Farmwise: rocky world with patchwork crop fields, some of them diseased */
farm:`float h=fbm(p*3.);vec3 c=mix(vec3(.3,.25,.2),vec3(.62,.55,.45),smoothstep(.3,.7,h));
vec3 q=p*8.+fbm(p*4.)*.8;float k=hash(floor(q));
vec3 f=k<.4?vec3(.24,.52,.16):k<.65?vec3(.55,.7,.2):k<.85?vec3(.86,.7,.25):vec3(.45,.27,.1);
f*=.82+.28*step(.5,fract((q.x+q.y*(k>.5?1.:-1.))*3.));f=mix(f,vec3(.36,.16,.05),step(.62,fbm(p*14.))*step(k,.4));
c=mix(c,f,smoothstep(.45,.5,fbm(p*2.+2.)));`,
/* Folio: deep ink oceans, continents in Folio green */
folio:`float h=fbm(p*1.7+fbm(p*3.)*.8);float land=smoothstep(.555,.57,h);
vec3 sea=mix(vec3(.02,.05,.1),vec3(.04,.17,.22),smoothstep(.42,.56,h));
vec3 g=mix(vec3(.02,.34,.16),vec3(.1,.82,.42),fbm(p*7.));vec3 c=mix(sea,g,land);
c=mix(c,vec3(.6,1.,.78),(smoothstep(.55,.56,h)-land)*.6);c=mix(c,vec3(.9,.97,.95),smoothstep(.86,.93,abs(p.y)+(h-.5)*.3));`,
clouds:`float n=fbm(p*2.6+fbm(p*5.)*1.4);vec3 c=vec3(1.);alpha=smoothstep(.56,.82,n)*.7;`,
/* Shelfie: warm Martian ground */
mars:`float h=fbm(p*2.+fbm(p*4.));vec3 c=mix(vec3(.42,.17,.08),vec3(.82,.45,.22),smoothstep(.3,.68,h));
c=mix(c,vec3(.29,.15,.1),smoothstep(.52,.66,fbm(p*1.6+5.))*.8);c*=1.+(fbm(p*20.)-.5)*.35;
c=mix(c,vec3(.96,.93,.86),smoothstep(.86,.9,p.y+(h-.5)*.15));`,
/* Edible: cream and purple bands with a tomato-red storm */
edible:`float w=fbm(p*vec3(3.,9.,3.));float y=p.y+(w-.5)*.13+(fbm(p*14.)-.5)*.03;
float t=sin(y*17.)*.5+sin(y*31.+1.)*.3+sin(y*7.)*.2;
vec3 c=mix(vec3(.5,.31,.78),vec3(.95,.9,.98),smoothstep(-.35,.35,t));c=mix(c,vec3(.98,.82,.55),smoothstep(.45,.8,sin(y*11.+2.)));
c=mix(c,vec3(.52,.74,.4),smoothstep(.8,.95,sin(y*9.+4.))*.7);
vec3 s=normalize(vec3(-.2,-.33,1.));vec3 q=p-s;float r=length(q*vec3(1.,1.7,1.));
c=mix(c,vec3(.99,.86,.78),1.-smoothstep(.28,.36,r));c=mix(c,mix(vec3(.82,.14,.08),vec3(.98,.42,.24),fbm(vec3(r*30.,atan(q.y,q.x)*2.+r*25.,1.))),1.-smoothstep(.2,.27,r));`,
pluto:`float h=fbm(p*3.);vec3 c=mix(vec3(.3,.28,.42),vec3(.72,.8,.95),smoothstep(.32,.66,h));
vec2 q=(p.xy-vec2(.1,-.1))*2.3;q.y-=abs(q.x)*.65;float heart=(1.-smoothstep(.75,.9,length(q)+(fbm(p*9.)-.5)*.35))*step(0.,p.z);
c=mix(c,vec3(.97,.95,1.),heart);c*=1.+(fbm(p*18.)-.5)*.3;`,
sky:`float band=exp(-pow(dot(p,normalize(vec3(.25,1.,.45)))*3.6,2.));float n=fbm(p*5.),dust=smoothstep(.45,.7,fbm(p*11.+3.));
vec3 c=vec3(.008,.012,.035)+mix(vec3(.07,.08,.17),vec3(.17,.12,.13),n)*band*smoothstep(.25,.75,n)*(1.-.75*dust);c+=vec3(.035,.012,.06)*smoothstep(.5,.8,fbm(p*2.+8.));`};
const bakeCam=new T.OrthographicCamera(-1,1,1,-1,0,1),bakeScene=new T.Scene(),quad=new T.Mesh(new T.PlaneGeometry(2,2));bakeScene.add(quad);
/* fine grain per surface: [amount, craters] */
const GRAIN={farm:[.3,.35],folio:[.28,0],mars:[.42,.55],edible:[.16,0],pluto:[.3,.5]};
function bake(kind,w){if(small&&w>1024)w/=2;
 const [grain,pits]=GRAIN[kind]||[0,0];
 const extra=grain?`c*=1.+(fbm(p*38.)-.5)*${grain.toFixed(2)}+(fbm(p*11.)-.5)*${(grain*.8).toFixed(2)};`+(pits?`c*=1.+(crater(p*5.)*.55+crater(p*13.)*.35)*${pits.toFixed(2)};`:''):'';
 const rt=new T.WebGLRenderTarget(w,w/2,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
 quad.material=new T.ShaderMaterial({vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:NOISE+`void main(){float th=(1.-vUv.y)*3.14159265,ph=vUv.x*6.2831853;vec3 p=vec3(-cos(ph)*sin(th),cos(th),sin(ph)*sin(th));float alpha=1.;${SURF[kind]}${extra}gl_FragColor=vec4(c,alpha);}`});
 ren.setRenderTarget(rt);ren.render(bakeScene,bakeCam);ren.setRenderTarget(null);quad.material.dispose();
 rt.texture.anisotropy=4;return rt.texture}
const ball=(r,m)=>new T.Mesh(new T.SphereGeometry(r,96,64),m);
const RELIEF={farm:.03,folio:.09,mars:.12,edible:.04,pluto:.07};
const planet=(kind,r,w=2048)=>{const map=bake(kind,w);return ball(r,new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:RELIEF[kind],roughness:.88}))};

const bodies=S.map(s=>{const g=new T.Group();g.position.set(...s.p);scene.add(g);const spin=new T.Group();g.add(spin);return{g,spin,orbit:[]}});
const orbiter=(b,speed,tx,tz,start=0)=>{const tilt=new T.Group();tilt.rotation.set(tx,0,tz);const o=new T.Group();o.rotation.y=start;tilt.add(o);b.g.add(tilt);b.orbit.push([o,speed]);return o};
function onSurface(parent,obj,dir,h){obj.position.copy(dir).multiplyScalar(h);obj.quaternion.setFromUnitVectors(V(0,1,0),dir);parent.add(obj)}
const ll=(lat,lon)=>V(Math.cos(lat)*Math.sin(lon),Math.sin(lat),Math.cos(lat)*Math.cos(lon));

/* Sun */
let b=bodies[0];b.spin.add(ball(6,new T.MeshBasicMaterial({map:bake('sun',1024)})));b.g.add(glow('#ff7a1a',23,.65));
/* Mercury: Farmwise */
b=bodies[1];b.spin.add(planet('farm',1.5));
/* Earth: Folio, with candlestick skylines and a rising chart line */
b=bodies[2];b.spin.add(planet('folio',3,2048));
b.spin.add(ball(3.035,new T.MeshStandardMaterial({map:bake('clouds',1024),transparent:true,depthWrite:false})));
const up=mat('#3dff92',{emissive:'#0d7a3c'}),down=mat('#ff5468',{emissive:'#73101f'});
[[.45,.2],[-.35,1.5],[.2,2.8],[-.5,4],[.55,5.1],[-.1,-.6]].forEach(([lat,lon])=>{for(let i=0;i<5;i++){
 const h=.35+i*.17+rnd()*.2,m=i&&rnd()<.3?down:up,c=new T.Group();add(c,box(.19,h,.19),m,0,h/2,0);add(c,box(.04,h+.35,.04),m,0,h/2,0);onSurface(b.spin,c,ll(lat,lon+i*.1),2.98)}});
const trend=[-.45,-.3,-.36,-.16,-.22,0,-.07,.18,.1,.38].map((lat,i)=>ll(lat,-1.1+i*.25).multiplyScalar(3.2));
const lineMat=new T.MeshBasicMaterial({color:'#7dffb6'}),curve=new T.CatmullRomCurve3(trend,false,'catmullrom',.15);
b.g.add(new T.Mesh(new T.TubeGeometry(curve,160,.035,8),lineMat));
const tip=new T.Mesh(new T.ConeGeometry(.13,.3,12),lineMat);tip.position.copy(trend[9]);tip.quaternion.setFromUnitVectors(V(0,1,0),curve.getTangent(1));b.g.add(tip);
/* Mars: Shelfie, shelves built on the ground and two book moons */
b=bodies[3];b.spin.add(planet('mars',2.5));
/* Covers are read from the covers/ folder; a plain titled cover shows if a file is missing */
function book(file,title,color){const c=document.createElement('canvas');c.width=256;c.height=384;const x=c.getContext('2d');
 x.fillStyle=color;x.fillRect(0,0,256,384);x.strokeStyle='#f0e6d2';x.lineWidth=5;x.strokeRect(18,18,220,348);x.fillStyle='#f0e6d2';x.textAlign='center';x.font='bold 28px Georgia, serif';title.split('|').forEach((s,i)=>x.fillText(s,128,120+i*40));
 const map=new T.CanvasTexture(c);map.anisotropy=ren.capabilities.getMaxAnisotropy();const img=new Image();img.onload=()=>{x.drawImage(img,0,0,256,384);map.needsUpdate=true};img.src='covers/'+file+'.webp';
 const g=new T.Group(),m=mat(color,{roughness:.7}),face=new T.MeshStandardMaterial({map,roughness:.6,emissive:'#ffffff',emissiveMap:map,emissiveIntensity:.18});
 add(g,box(1,1.5,.05),[m,m,m,m,face,m],0,0,.11);add(g,box(1,1.5,.05),m,0,0,-.11);add(g,box(.07,1.5,.27),m,-.5,0,0);add(g,box(.93,1.42,.17),mat('#efe6cf',{roughness:1}),.01,0,0);return g}
const BOOKS=[['pride-and-prejudice','PRIDE AND|PREJUDICE','#7d2f3b'],['time-machine','THE TIME|MACHINE','#2f4a6b'],['great-gatsby','THE GREAT|GATSBY','#1f3b5c'],['dracula','DRACULA','#4a1d22'],['alice','ALICE IN|WONDERLAND','#4f8f63'],['wizard-of-oz','THE WIZARD|OF OZ','#3c6e47'],['treasure-island','TREASURE|ISLAND','#7a5230'],['arsene-lupin','ARSENE|LUPIN','#a8462c']];
for(let k=0;k<10;k++){const q=book(...BOOKS[2+k%6]);q.scale.setScalar(.8);onSurface(b.spin,q,ll(Math.asin(-.78+k*.173),k*2.4),2.68);q.quaternion.setFromUnitVectors(V(0,0,1),q.position.clone().normalize())}
const qa=new T.Quaternion(),tiltQ=[.14,-.16].map(z=>new T.Quaternion().setFromEuler(new T.Euler(.06,z<0?.3:-.3,z)));
const moons=[[0,4,.1,.25,.6],[1,5,-.07,-.3,3.6]].map(([n,r,sp,tz,a])=>{const o=orbiter(b,sp,.2,tz,a),k=book(...BOOKS[n]);k.position.x=r;o.add(k);return{o,k}});
/* Jupiter: Edible, with food and a grocery receipt being scanned */
b=bodies[4];const jup=planet('edible',5,2048);b.spin.add(jup);
const lathe=(pts,m)=>new T.Mesh(new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),32),m);
const green=mat('#3f8f2f'),brown=mat('#5b3a1e');
const leaves=(g,y,n,len,flat)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2,l=add(g,new T.ConeGeometry(.07,len,6),green,Math.cos(a)*.12,y,Math.sin(a)*.12);l.rotation.set(Math.sin(a)*flat,0,-Math.cos(a)*flat)}};
const FOOD={
apple(){const g=new T.Group();g.add(lathe([[0,-.42],[.2,-.5],[.44,-.3],[.52,.05],[.44,.36],[.22,.46],[0,.34]],mat('#c8202c',{roughness:.3})));add(g,new T.CylinderGeometry(.025,.035,.3,8),brown,0,.48,0).rotation.z=-.25;const l=add(g,new T.SphereGeometry(.16,12,8),green,.17,.55,0);l.scale.set(1,.15,.55);l.rotation.z=.35;return g},
tomato(){const g=new T.Group();add(g,new T.SphereGeometry(.48,32,24),mat('#e5331f',{roughness:.25})).scale.y=.82;leaves(g,.4,6,.34,1.45);add(g,new T.CylinderGeometry(.03,.03,.18,8),green,0,.47,0);return g},
carrot(){const g=new T.Group();g.add(lathe([[0,-.8],[.07,-.6],[.13,-.2],[.2,.3],[.21,.48],[.12,.57],[0,.58]],mat('#f07a12')));leaves(g,.82,5,.55,.4);return g},
banana(){const g=new T.Group(),seg=40,rad=8,curve=new T.QuadraticBezierCurve3(V(-.75,.3,0),V(0,-.42,0),V(.75,.3,0));
 const geo=new T.TubeGeometry(curve,seg,.2,rad,false),p=geo.attributes.position;
 for(let i=0;i<=seg;i++){const u=i/seg,c=curve.getPointAt(u),s=.22+.78*Math.pow(Math.sin(Math.PI*(u*.9+.05)),.6);for(let j=0;j<=rad;j++){const n=i*(rad+1)+j,v=V().fromBufferAttribute(p,n).sub(c).multiplyScalar(s).add(c);p.setXYZ(n,v.x,v.y,v.z)}}
 geo.computeVertexNormals();add(g,geo,mat('#ffd42a',{flatShading:true}));[-.76,.76].forEach(x=>add(g,new T.SphereGeometry(.055,10,8),brown,x,.31,0));return g},
broccoli(){const g=new T.Group();add(g,new T.CylinderGeometry(.14,.2,.55,12),mat('#9fbf5a'),0,-.2,0);const m=mat('#2f7d32',{roughness:.95,flatShading:true});
 [[0,.3,0,.3],[.3,.17,0,.22],[-.3,.17,0,.22],[0,.17,.3,.22],[0,.17,-.3,.22],[.18,.3,.18,.2],[-.18,.3,-.18,.2]].forEach(([x,y,z,r])=>add(g,new T.IcosahedronGeometry(r,1),m,x,y,z));return g},
egg(){return lathe([[0,-.42],[.24,-.36],[.34,-.14],[.32,.12],[.2,.38],[0,.48]],mat('#f1dcc0',{roughness:.6}))},
bread(){const s=new T.Shape();s.moveTo(-.45,-.4);s.lineTo(.45,-.4);s.lineTo(.45,.12);s.bezierCurveTo(.75,.55,-.75,.55,-.45,.12);s.lineTo(-.45,-.4);
 const geo=new T.ExtrudeGeometry(s,{depth:.18,bevelEnabled:true,bevelSize:.05,bevelThickness:.04,bevelSegments:2});geo.center();
 const g=new T.Group();add(g,geo,[mat('#f3d9a4',{roughness:1}),mat('#a8651f',{roughness:.8})]);return g}};
const food=orbiter(b,.12,.22,-.16),names=Object.keys(FOOD),snacks=[];
for(let i=0;i<14;i++){const a=i/14*Math.PI*2,f=FOOD[names[i%7]]();f.position.set(Math.cos(a)*7,Math.sin(i*2.3)*.35,Math.sin(a)*7);f.scale.setScalar(1.15);f.rotation.set(rnd()-.5,rnd()*6,rnd()-.5);food.add(f);snacks.push(f)}
/* Pluto: the waitlist flag, with the Edible logo on waving cloth */
b=bodies[5];b.spin.add(planet('pluto',1.2,1024));b.spins=false;bodies[4].spins=false;
const metal=mat('#d9dbe6',{metalness:.8,roughness:.3});
add(b.g,new T.CylinderGeometry(.035,.035,2,10),metal,0,2.1,0);add(b.g,new T.SphereGeometry(.07,12,10),mat('#e8c25a',{metalness:.7}),0,3.12,0);
const cloth=document.createElement('canvas');cloth.width=384;cloth.height=256;const cx=cloth.getContext('2d');cx.fillStyle='#eadfff';cx.fillRect(0,0,384,256);cx.fillStyle='#9a6be0';cx.fillRect(0,0,14,256);
const flagTex=new T.CanvasTexture(cloth),logo=new Image();logo.onload=()=>{cx.drawImage(logo,82,18,220,220);flagTex.needsUpdate=true};logo.src=LOGO;
const flag=add(b.g,new T.PlaneGeometry(1.5,1,24,12),new T.MeshStandardMaterial({map:flagTex,side:T.DoubleSide,roughness:.8,emissive:'#ffffff',emissiveMap:flagTex,emissiveIntensity:.3}),.78,2.55,0);
const flagRest=Float32Array.from(flag.geometry.attributes.position.array);
function wave(t){const p=flag.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=flagRest[i*3],y=flagRest[i*3+1],u=(x+.75)/1.5,s=Math.sin(u*7-t*4+y*1.5);p.setXYZ(i,x,y+s*.04*u-.08*u*u,s*.16*u)}p.needsUpdate=true;flag.geometry.computeVertexNormals()}

/* ---------- sky: stars and a faint Milky Way ---------- */
const sky=new T.Mesh(new T.SphereGeometry(900,32,24),new T.MeshBasicMaterial({map:bake('sky',2048),side:T.BackSide,depthWrite:false}));
scene.add(sky);
const uTime={value:0};
const starMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,uniforms:{uTime,dpr:{value:ren.getPixelRatio()}},
 vertexShader:`attribute float size;uniform float uTime;uniform float dpr;varying vec3 vC;void main(){vC=color*(.82+.18*sin(uTime*2.+position.x*7.));gl_PointSize=size*dpr;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.15,1.,d));gl_FragColor=vec4(vC,a);}`});
const pos=[],col=[],size=[],tint=['#ffffff','#ffffff','#cfdcff','#a9c0ff','#fff2d6','#ffcfa0'];
for(let i=0;i<(small?1800:3500);i++){const u=rnd()*2-1,a=rnd()*Math.PI*2,q=Math.sqrt(1-u*u),R=500;pos.push(Math.cos(a)*q*R,u*R,Math.sin(a)*q*R);
 const c=new T.Color(tint[rnd()*tint.length|0]).multiplyScalar(.45+rnd()*.55);col.push(c.r,c.g,c.b);const k=rnd();size.push(k>.995?5+rnd()*3:k>.95?3+rnd():1.2+rnd()*1.3)}
const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(pos,3));sg.setAttribute('color',new T.Float32BufferAttribute(col,3));sg.setAttribute('size',new T.Float32BufferAttribute(size,1));
const stars=new T.Points(sg,starMat);stars.frustumCulled=false;scene.add(stars);

/* ---------- asteroid belt between Mars and Jupiter ---------- */
const rockTex=canvasTex(256,256,x=>{x.fillStyle='#8a8079';x.fillRect(0,0,256,256);
 for(let i=0;i<2600;i++){const v=60+rnd()*150|0;x.fillStyle=`rgba(${v+8},${v},${v-8},.5)`;x.beginPath();x.arc(rnd()*256,rnd()*256,rnd()**3*9+.6,0,7);x.fill()}
 for(let i=0;i<45;i++){const px=rnd()*256,py=rnd()*256,r=4+rnd()**2*18;x.fillStyle='rgba(35,28,24,.45)';x.beginPath();x.arc(px,py,r,0,7);x.fill();x.strokeStyle='rgba(215,205,190,.55)';x.lineWidth=r*.18;x.beginPath();x.arc(px,py,r,.2,2.6);x.stroke()}});
function rockShape(detail){const g=new T.IcosahedronGeometry(1,detail),p=g.attributes.position;
 const dents=Array.from({length:7},()=>[V(rnd()-.5,rnd()-.5,rnd()-.5).normalize(),.3+rnd()*.4]),o=rnd()*9;
 for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i).normalize();
  let r=1+.28*Math.sin(v.x*2.3+o)*Math.sin(v.y*2.9+o*2)+.16*Math.sin(v.y*5.1+v.z*4+o)+.08*Math.sin(v.x*11+o)*Math.sin(v.z*13+v.y*7);
  dents.forEach(([d,w])=>{const k=v.distanceTo(d)/w;if(k<1)r-=.2*(1-k*k)*w*2});
  p.setXYZ(i,v.x*r,v.y*r,v.z*r)}
 g.computeVertexNormals();return g}
const rockMat=new T.MeshStandardMaterial({map:rockTex,bumpMap:rockTex,bumpScale:.12,roughness:1});
const belt=[],dummy=new T.Object3D(),tones=['#d9cfc4','#b8a999','#9c928a','#c4ad93'];
/* three detailed shapes for the big rocks, three light ones for pebbles */
for(let n=0;n<6;n++){const big=n<3,count=big?(small?10:18):(small?80:160),mesh=new T.InstancedMesh(rockShape(big?7:2),rockMat,count),list=[];
 for(let i=0;i<count;i++){const z=rnd()*150-95,r=194+(rnd()+rnd()-1)*9,size=big?.5+rnd()**2*.9:.07+rnd()**2*.3;
  list.push({p:V(Math.sqrt(r*r-z*z),(rnd()+rnd()-1)*5-1.5,z),s:V(size*(1+rnd()*.5),size*(.65+rnd()*.35),size),a:rnd()*6,w:(rnd()-.5)*(big?.3:.9)});
  mesh.setColorAt(i,new T.Color(tones[rnd()*4|0]))}
 mesh.frustumCulled=false;scene.add(mesh);belt.push({mesh,list})}
function tumble(t){belt.forEach(({mesh,list})=>{list.forEach((k,i)=>{dummy.position.copy(k.p);dummy.scale.copy(k.s);dummy.rotation.set(k.a+t*k.w,k.a*2+t*k.w*.7,0);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)});mesh.instanceMatrix.needsUpdate=true})}
tumble(0);

/* ---------- shooting stars, drawn far behind whatever you are looking at ---------- */
scene.add(cam);
const meteors=[0,1,2].map(()=>{const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-1,0,0],3));g.setAttribute('color',new T.Float32BufferAttribute([1,1,1,0,0,0],3));
 const line=new T.Line(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
 line.visible=false;line.frustumCulled=false;cam.add(line);return{line,life:0,v:V()}});
let nextMeteor=1.5;
function shoot(dt){nextMeteor-=dt;
 if(nextMeteor<0){const q=meteors.find(q=>q.life<=0);nextMeteor=1.5+Math.random()*3.5;
  if(q){const h=38,w=h*cam.aspect,a=-.25-Math.random()*.6,dir=Math.random()<.5?1:-1;
   q.v.set(Math.cos(a)*dir,Math.sin(a),0).multiplyScalar(55+Math.random()*35);
   q.line.position.set((Math.random()*2-1)*w,Math.random()*h*1.2-h*.2,-100);
   q.line.rotation.z=Math.atan2(q.v.y,q.v.x);q.line.scale.x=7+Math.random()*9;q.life=1;q.line.visible=true}}
 meteors.forEach(q=>{if(q.life<=0)return;q.life-=dt*1.2;q.line.position.addScaledVector(q.v,dt);q.line.material.opacity=Math.sin(Math.PI*Math.max(0,q.life));q.line.visible=q.life>0})}

/* ---------- rocket ---------- */
const rocket=new T.Group(),rk=new T.Group();rocket.add(rk);scene.add(rocket);
const white=mat('#eef0f6',{metalness:.45,roughness:.3}),red=mat('#d8402a',{metalness:.3,roughness:.35}),dark=mat('#3a3d48',{metalness:.8,roughness:.35});
rk.add(lathe([[0,-.55],[.25,-.55],[.32,-.3],[.34,.1],[.3,.45]],white),lathe([[.3,.45],[.21,.78],[.09,1],[0,1.07]],red),lathe([[.2,-.72],[.14,-.55]],dark));
add(rk,new T.TorusGeometry(.13,.028,10,24),dark,0,.15,.335);add(rk,new T.SphereGeometry(.12,20,14),mat('#2b7fb8',{metalness:.6,roughness:.1}),0,.15,.27);
for(let i=0;i<3;i++){const a=i*2.094,f=add(rk,box(.045,.48,.3),red,Math.sin(a)*.4,-.45,Math.cos(a)*.4);f.rotation.y=a}
const flame=add(rk,new T.ConeGeometry(.15,.7,16,1,true),new T.MeshBasicMaterial({color:'#ffb547',transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}),0,-1.05,0);flame.rotation.x=Math.PI;
const fg=glow('#ff9a3d',1.5,.8);fg.position.y=-.85;rk.add(fg);
const puffs=Array.from({length:70},()=>{const p=glow('#ffb080',.8,0);scene.add(p);return{p,life:0}});let pi=0;

/* ---------- camera and travel ---------- */
let dive=null,diveT=0;
let W,H,phone,offY=0,fitH=0,hoodTop=0;
const panel=$('panel');
function resize(){W=$('app').clientWidth;H=$('app').clientHeight;phone=W<=760;ren.setSize(W,H);cam.aspect=W/H;offY=null;frameUp()}
/* on phones the planet lives between the top buttons and the text */
function frameUp(){
 let want=0;
 if(phone){const top=$('soundBtn')?$('soundBtn').getBoundingClientRect().bottom+6:70,bottom=Math.max(top+170,panel.offsetTop);
  want=H/2-(top+bottom)/2;fitH=(bottom-top)/2;hoodTop=top}
 offY=offY===null?want:offY+(want-offY)*.12;
 cam.setViewOffset(W,H,phone?0:-W*.2*(1-diveT),offY*(1-diveT),W,H);cam.updateProjectionMatrix()}
/* size = how far each world's decorations reach; lift = aim point above its centre */
const extent=[6.3,2.8,4,4.4,6.6,2.3],lift=[0,-.25,0,0,0,.95];
const reach=[10,3,4.8,5,7.8,2.8];
function aim(i){return bodies[i].g.position.clone().add(V(0,lift[i],0))}
function view(i){let d;
 if(phone){const px=Math.max(70,Math.min(fitH,W*.49));d=extent[i]*(H/2)/(Math.tan(21*Math.PI/180)*px)}
 else d=reach[i]*Math.max(3.3,5/cam.aspect);
 return aim(i).add(V(0,d*.18,d))}
addEventListener('resize',resize);new ResizeObserver(resize).observe($('app'));resize();
/* parking orbit around a world, and the direction of travel along it */
function park(i,t){const r=reach[i]*.92+.5,a=t*.45+1;return bodies[i].g.position.clone().add(V(Math.cos(a)*r,Math.sin(a)*r*.2+r*.15,Math.sin(a)*r))}
function drift(i,t){const a=t*.45+1;return V(-Math.sin(a),Math.cos(a)*.2,Math.cos(a)).normalize()}
/* a flight leaves along the orbit it was on and arrives along the next one, so it never snaps round */
function route(a,b){const p0=park(a,clock),p3=park(b,clock),k=p0.distanceTo(p3)*.38,side=(a+b)%4<2?1:-1,high=V(0,(a+b)%2?7:12,side*7);
 return new T.CubicBezierCurve3(p0,p0.clone().addScaledVector(drift(a,clock),k).add(high),p3.clone().addScaledVector(drift(b,clock),-k).add(high),p3)}
function face(dir,k){rocket.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize()),k)}
const look=bodies[0].g.position.clone();
cam.position.copy(view(0));rocket.position.copy(park(0,0));

/* ---------- travel: scroll or drag flies the rocket between neighbouring planets ----------
   flight = {a, b, u}: u is how far we are from planet a to planet b (0 to 1) */
const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x)),smooth=x=>x*x*(3-2*x);
let clock=0,last=performance.now(),locked=false,quietAt=0,touching=false;
function show(i){if(cur!==i){cur=i;fill(i)}}
function land(){const end=flight.u>.5?flight.b:flight.a;flight=null;$('panel').style.opacity='';show(end)}

/* star map, buttons and arrow keys */
go=i=>{if(solar.landed)return;i=clamp(i,0,S.length-1);if(flight)land();if(i===cur)return;
 if(calm){show(i);return}
 flight={a:cur,b:i,u:0,to:1,auto:true,t:0,dur:Math.min(3.2,2+Math.abs(i-cur)*.25)}};

/* wheel and finger: amount is in "planets", positive means onwards */
function drive(amount){
 quietAt=performance.now()+(touching?1e9:220);
 if(locked||!amount||solar.landed)return;
 if(flight&&flight.auto)return;
 if(calm){const i=clamp(cur+Math.sign(amount),0,S.length-1);show(i);locked=true;return}
 if(!flight){const b=cur+Math.sign(amount);if(b<0||b>=S.length)return;flight={a:cur,b,u:0,to:0}}
 const dir=Math.sign(flight.b-flight.a);
 flight.to=clamp(flight.to+amount*dir,0,1);
 flight.released=false;
 if(flight.to===1){locked=true;flight.released=true}}        /* one planet per gesture */

/* gesture over: only past 85% does it finish by itself; otherwise the rocket waits where you left it */
function release(){quietAt=0;locked=false;if(flight&&!flight.auto&&!flight.released){
 if(flight.to>=.85)flight.to=1;else if(flight.to<=.15)flight.to=0;flight.released=true}}

/* drag sideways (or with the mouse) to turn the world you are at */
const spinV={x:0,y:0},UP=V(0,1,0),RIGHT=V(1,0,0);
function turn(i,dx,dy){const g=bodies[i].g;g.rotateOnWorldAxis(UP,dx);g.rotateOnWorldAxis(RIGHT,dy)}
let turning=false;
window.solar={thrust:0,sun:1,moving:false};

function frame(now){
 const dt=Math.min((now-last)/1000,.05);last=now;const m=calm?0:dt;clock+=m;uTime.value=clock;
 frameUp();
 bodies.forEach(b=>{if(b.spins!==false&&!turning)b.spin.rotation.y+=m*.06;b.orbit.forEach(([o,s])=>o.rotation.y+=m*s)});
 jup.rotation.y=Math.sin(clock*.2)*.18;wave(clock);
 snacks.forEach(f=>f.rotation.y+=m*.5);
 if(!calm){tumble(clock);shoot(dt)}
 if(!turning&&!flight){turn(cur,spinV.x,spinV.y);const k=Math.exp(-dt*3);spinV.x*=k;spinV.y*=k}
 if(quietAt&&now>quietAt)release();

 let speed=0,roll=0;
 solar.moving=!!flight;
 if(!solar.landed){dive=null;diveT=Math.max(0,diveT-dt/1.1)}
 if(flight){const f=flight,was=f.u;
  if(f.auto){f.t+=dt;f.u=smooth(clamp(f.t/f.dur,0,1))}else f.u+=(f.to-f.u)*(1-Math.exp(-dt*(f.released?2.6:10)));
  speed=Math.abs(f.u-was)/Math.max(dt,.001);
  const e=f.u,hop=Math.sin(e*Math.PI),path=route(f.a,f.b);
  rocket.position.copy(path.getPoint(e));
  if(!calm)face(path.getTangent(clamp(e,.001,.999)),1-Math.exp(-dt*9));
  roll=Math.abs(f.b-f.a)>0?smooth(clamp((e-.25)/.5,0,1))*Math.PI*2:0;
  cam.position.lerp(view(f.a).lerp(view(f.b),e).add(V(0,hop*6,hop*12)),.3);
  look.lerp(aim(f.a).lerp(aim(f.b),e).lerp(rocket.position,hop*.85),.3);
  show(e>.5?f.b:f.a);
  panel.style.opacity=1-clamp(Math.min(e,1-e)*3.5,0,1);
  if(f.auto?f.t>=f.dur:f.released&&(f.to===0||f.to===1)&&Math.abs(f.u-f.to)<.004){f.u=f.to;land()}
 }else if(solar.landed){
  /* dive: the rocket goes into the planet and the camera follows it down */
  const c=bodies[cur].g.position;
  if(!dive){dive={cam:cam.position.clone(),rocket:rocket.position.clone(),dir:cam.position.clone().sub(c).normalize()}}
  diveT=Math.min(1,diveT+dt/1.55);
  const r=smooth(clamp(diveT*1.45,0,1)),k=Math.pow(diveT,2.2),into=c.clone().addScaledVector(dive.dir,2.2);
  rocket.position.copy(dive.rocket).lerp(c.clone().addScaledVector(dive.dir,6),Math.min(1,r*2)).lerp(into,clamp(r*2-1,0,1));
  face(c.clone().sub(rocket.position),.25);rocket.scale.setScalar(1-.6*r);
  cam.position.copy(dive.cam).lerp(c.clone().addScaledVector(dive.dir,3.12),k);look.lerp(c,.2)
 }else{rocket.scale.lerp(V(1,1,1),.1);rocket.position.lerp(park(cur,clock),rocket.position.distanceTo(park(cur,clock))>.3?.12:1);if(!calm)face(drift(cur,clock),1-Math.exp(-dt*6));
  cam.position.lerp(view(cur),.08);look.lerp(aim(cur),.1)}

 rk.rotation.y=roll;
 solar.thrust=solar.landed?1-diveT:clamp(speed*2,0,1);solar.sun=flight?clamp(flight.a===0?1-flight.u*2:flight.b===0?flight.u*2-1:0,0,1):cur===0?1:0;
 flame.scale.set(1,(speed>.03?1.6:.7)+Math.sin(now*.04)*.12,1);
 if(speed>.03){const q=puffs[pi++%70];q.life=1;q.p.position.copy(V(0,-1.1,0).applyQuaternion(rocket.quaternion).add(rocket.position))}
 puffs.forEach(q=>{q.life=Math.max(0,q.life-dt*1.4);q.p.material.opacity=q.life*.55;const s=.3+(1-q.life)*1.6;q.p.scale.set(s,s,1)});
 sky.position.copy(cam.position);stars.position.copy(cam.position);
 cam.lookAt(look);cam.updateMatrixWorld();
 moons.forEach(({o,k},i)=>{o.updateWorldMatrix(true,false);o.getWorldQuaternion(qa).invert();k.quaternion.copy(qa).multiply(cam.quaternion).multiply(tiltQ[i])});
 if(!solar.covered)ren.render(scene,cam);requestAnimationFrame(frame)}
requestAnimationFrame(frame);

const step=d=>go((flight?flight.b:cur)+d);
addEventListener('keydown',e=>{if($('card').open||$('all').open)return;if(e.key=='ArrowRight'||e.key=='ArrowDown')step(1);if(e.key=='ArrowLeft'||e.key=='ArrowUp')step(-1)});
/* about six mouse-wheel notches, or half a screen of finger travel, per planet */
addEventListener('wheel',e=>{if($('card').open||e.ctrlKey)return;const px=e.deltaY*(e.deltaMode===1?33:1);drive(clamp(px,-120,120)/600)},{passive:true});
let finger=null;
const cv=ren.domElement;
function spinBy(dx,dy){if(flight||solar.landed)return;const k=5/Math.max(320,Math.min(W,H));spinV.x=dx*k;spinV.y=dy*k;turn(cur,spinV.x,spinV.y)}
$('app').addEventListener('touchstart',e=>{
 if($('card').open||$('all').open||e.touches.length>1||(panel.contains(e.target)&&panel.scrollHeight>panel.clientHeight+2)){finger=null;return}
 finger={x:e.touches[0].clientX,y:e.touches[0].clientY,mode:null};locked=false;spinV.x=spinV.y=0},{passive:true});
$('app').addEventListener('touchmove',e=>{if(!finger)return;const t=e.touches[0],dx=t.clientX-finger.x,dy=t.clientY-finger.y;
 if(!finger.mode){if(Math.hypot(dx,dy)<10)return;
  finger.mode=!flight&&Math.abs(dx)>Math.abs(dy)*1.1?'turn':'travel';turning=finger.mode==='turn';touching=finger.mode==='travel'}
 e.preventDefault();
 if(finger.mode==='turn')spinBy(dx,dy);else drive(-dy/(innerHeight*.6));
 finger.x=t.clientX;finger.y=t.clientY},{passive:false});
const lift_=()=>{if(!finger)return;const travelled=finger.mode==='travel';finger=null;turning=false;touching=false;if(travelled)release()};
$('app').addEventListener('touchend',lift_);$('app').addEventListener('touchcancel',lift_);
/* mouse: click and drag to turn */
let mouse=null;cv.style.cursor='grab';
cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;mouse={x:e.clientX,y:e.clientY};turning=true;spinV.x=spinV.y=0;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
cv.addEventListener('pointermove',e=>{if(!mouse)return;spinBy(e.clientX-mouse.x,e.clientY-mouse.y);mouse={x:e.clientX,y:e.clientY}});
/* a tap on the planet lands on it */
let press=null;const ray=new T.Raycaster();
cv.addEventListener('pointerdown',e=>press={x:e.clientX,y:e.clientY});
cv.addEventListener('pointerup',e=>{if(!press||flight||Math.hypot(e.clientX-press.x,e.clientY-press.y)>6)return;
 const b=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);
 if(ray.intersectObject(bodies[cur].spin,true).length&&solar.land)solar.land()});
const drop=()=>{mouse=null;turning=false;cv.style.cursor='grab'};cv.addEventListener('pointerup',drop);cv.addEventListener('pointercancel',drop);
}

/* what the rocket's metal mirrors on each planet: four soft studio lights, painted straight onto a small cube.
   Rendering and blurring a real scene for this froze phones as the rocket arrived. */
window.rocketReflections = () => {
  const N = 64, base = [31, 16, 10];
  const lamps = [[-8, 6, 4, [188, 212, 255], 3], [8, 3, 2, [255, 180, 102], 2.5], [0, 9, -3, [255, 255, 255], 2], [-3, -4, 7, [255, 154, 90], 2]]
    .map(([x, y, z, c, r]) => { const d = Math.hypot(x, y, z); return { x: x / d, y: y / d, z: z / d, c, size: Math.asin(r / d) }; });
  const face = [(s, t) => [1, -t, -s], (s, t) => [-1, -t, s], (s, t) => [s, 1, t], (s, t) => [s, -1, -t], (s, t) => [s, -t, 1], (s, t) => [-s, -t, -1]];
  const sides = face.map(f => {
    const cv = document.createElement('canvas'); cv.width = cv.height = N;
    const g = cv.getContext('2d'), img = g.createImageData(N, N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const [x, y, z] = f((i + .5) / N * 2 - 1, (j + .5) / N * 2 - 1), d = Math.hypot(x, y, z), px = (j * N + i) * 4, col = base.slice();
      lamps.forEach(l => { const a = Math.acos(Math.max(-1, Math.min(1, (-x * l.x + y * l.y + z * l.z) / d))), k = Math.max(0, Math.min(1, (l.size * 1.15 - a) / (l.size * .3))); for (let n = 0; n < 3; n++) col[n] += (l.c[n] - col[n]) * k; });
      img.data[px] = col[0]; img.data[px + 1] = col[1]; img.data[px + 2] = col[2]; img.data[px + 3] = 255;
    }
    g.putImageData(img, 0, 0); return cv;
  });
  const t = new THREE.CubeTexture(sides); t.needsUpdate = true; return t;
};
