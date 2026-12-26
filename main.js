const S=[
{n:'Sun',c:'#ffb547',r:6,p:[0,0,0],k:'You are at the centre of my solar system',t:'Praise Nlemchukwu',d:'I build web products and put them live. Each planet out here is one of them. Climb in and have a look.',v:['See my GitHub','https://github.com/redhood22']},
{n:'Farmwise',c:'#c3bfb4',r:1.5,p:[30,0,-8],k:'Mercury · final-year project',t:'Farmwise',d:'My final-year project. It is in the repair dock right now and will reopen once it has had a few fixes.'},
{n:'Folio',c:'#19d46a',r:3,p:[58,0,6],k:'Earth · NGX portfolio tracker',t:'Folio',d:'Track your Nigerian stocks, see which dividends you qualify for, and get alerted before the ex-dividend date.',v:['Visit Folio','https://www.ngxfolio.cc/']},
{n:'Shelfie',c:'#f0e6d2',r:2.5,p:[90,0,-6],k:'Mars · virtual bookshelf',t:'Shelfie',d:'Every book you have read, on one shelf you can share. Search or scan a book, then give it a place.',v:['Visit Shelfie','https://useshelfie.cc/']},
{n:'Edible',c:'#c49cff',r:5,p:[126,0,5],k:'Jupiter · AI meal planner',t:'Edible',d:'Upload a grocery receipt or paste your list and get a meal plan built from what you already bought.',v:['Visit Edible','https://tryediblee.com/']},
{n:'Waitlist',c:'#a9dcff',r:1.2,p:[160,0,-4],k:'Pluto · where Edible started',t:'The waitlist',d:'The small page that collected sign-ups before Edible existed. Far out, but part of the story.',v:['Visit the waitlist','https://ediblee.vercel.app/']}];
const $=id=>document.getElementById(id);
let cur=0,flight=null,go;
function fill(i){const s=S[i],p=$('panel');p.style.setProperty('--c',s.c);$('kicker').textContent=s.k;$('title').textContent=s.t;$('text').textContent=s.d;
 $('visit').hidden=!s.v;if(s.v){$('visit').textContent=s.v[0];$('visit').href=s.v[1];}
 $('next').textContent=i==0?'Launch the rocket':i==S.length-1?'Fly home':'Fly to '+S[i+1].t.replace('The ','the ');
 [...$('map').children].forEach((b,j)=>b.setAttribute('aria-current',j==i));}
S.forEach((s,i)=>{const b=document.createElement('button');b.style.setProperty('--c',s.c);b.setAttribute('aria-label',s.n);b.innerHTML='<i></i><span>'+(i?s.n:'Me')+'</span>';b.onclick=()=>go(i);$('map').append(b);});
go=i=>{cur=i;fill(i)};
$('next').onclick=()=>go((cur+1)%S.length);
fill(0);

try{start()}catch(e){console.error(e)}
function start(){
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));
$('app').prepend(ren.domElement);
const scene=new T.Scene();scene.background=new T.Color('#070a1f');
const cam=new T.PerspectiveCamera(42,1,.1,1200);
scene.add(new T.HemisphereLight(0x8c9cff,0x1a1030,.55));
const key=new T.DirectionalLight(0xffffff,.55);key.position.set(-.4,.6,1);scene.add(key);
const sunL=new T.PointLight(0xffc477,.9,0);scene.add(sunL);
const mat=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:.85},o));
const add=(parent,geo,m,x=0,y=0,z=0)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);parent.add(q);return q};
const box=(a,b,c)=>new T.BoxGeometry(a,b,c);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const noise=v=>Math.sin(v.x*2.1+1)*Math.sin(v.y*2.7+2)*Math.sin(v.z*2.4)+.5*Math.sin(v.x*5+v.y*4)*Math.sin(v.z*6);
function globe(r,detail,paint,rough=0){
 const g=new T.IcosahedronGeometry(1,detail),p=g.attributes.position,cols=[];
 for(let i=0;i<p.count;i+=3){const m=V();for(let j=0;j<3;j++)m.add(V().fromBufferAttribute(p,i+j));m.divideScalar(3).normalize();
  const c=new T.Color(paint(m));c.offsetHSL(0,0,(rnd()-.5)*.035);for(let j=0;j<3;j++)cols.push(c.r,c.g,c.b);}
 for(let i=0;i<p.count;i++){const v=V().fromBufferAttribute(p,i);v.multiplyScalar(r*(1+noise(v)*rough));p.setXYZ(i,v.x,v.y,v.z);}
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();
 return new T.Mesh(g,mat(0xffffff,{vertexColors:true}));}
function glow(color,size,op){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,color);g.addColorStop(.45,color+'66');g.addColorStop(1,color+'00');x.fillStyle=g;x.fillRect(0,0,128,128);
 const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending}));s.scale.set(size,size,1);return s;}
function onSurface(parent,obj,dir,h){obj.position.copy(dir).multiplyScalar(h);obj.quaternion.setFromUnitVectors(V(0,1,0),dir);parent.add(obj);}
const randDir=()=>V(rnd()-.5,rnd()-.5,rnd()-.5).normalize();

const bodies=S.map((s,i)=>{const g=new T.Group();g.position.set(s.p[0]*1.8,s.p[1],s.p[2]);scene.add(g);const spin=new T.Group();g.add(spin);return{g,spin,r:s.r,orbit:[]}});
const orbiter=(b,speed,tx,tz)=>{const tilt=new T.Group();tilt.rotation.set(tx,0,tz);const o=new T.Group();tilt.add(o);b.g.add(tilt);b.orbit.push([o,speed]);return o};

/* Sun */
let b=bodies[0];
const sun=globe(6,4,v=>noise(v.clone().multiplyScalar(2))>.15?'#ffd66b':'#ff9a3d',.025);
sun.material=new T.MeshBasicMaterial({vertexColors:true});b.spin.add(sun);b.g.add(glow('#ff9a3d',30,.75));
/* Mercury: under repair */
b=bodies[1];b.spin.add(globe(1.5,3,v=>noise(v.clone().multiplyScalar(3))>.2?'#7d7a78':'#a7a29b',.04));
const sc=orbiter(b,.25,.35,.2),orange=mat('#ff8a3d');
[-.6,.6].forEach(y=>{const t=add(sc,new T.TorusGeometry(2,.04,5,8),orange,0,y,0);t.rotation.x=Math.PI/2});
for(let i=0;i<8;i++){const a=i*Math.PI/4;add(sc,box(.07,1.5,.07),orange,Math.cos(a)*2,0,Math.sin(a)*2)}
/* Earth: Folio */
b=bodies[2];const land=v=>noise(v)>.12;
b.spin.add(globe(3,4,v=>land(v)?(noise(v)>.45?'#19d46a':'#0f9a4e'):'#101a2b',.015));
for(let k=0;k<6;k++){const centre=randDir(),side=V().crossVectors(centre,V(0,1,0)).normalize();
 for(let i=0;i<7;i++){const d=centre.clone().addScaledVector(side,(i-3)*.11).normalize(),h=.25+i*.09+rnd()*.35,up=i==0||rnd()>.25;
  const c=new T.Group(),m=mat(up?'#3dff92':'#ff5468',{emissive:up?'#0d6b38':'#6b1020'});add(c,box(.19,h,.19),m,0,h/2,0);add(c,box(.04,h+.35,.04),m,0,h/2,0);onSurface(b.spin,c,d,2.98);}}
const coins=orbiter(b,.35,.45,-.25),gold=mat('#ffcc4d',{metalness:.5,roughness:.35,emissive:'#5a3b00'});
for(let i=0;i<14;i++){const a=i/14*Math.PI*2,c=add(coins,new T.CylinderGeometry(.27,.27,.07,14),gold,Math.cos(a)*4.6,0,Math.sin(a)*4.6);c.rotation.set(Math.PI/2,0,-a)}
b.g.add(glow('#19d46a',12,.3));
/* Mars: Shelfie */
b=bodies[3];b.spin.add(globe(2.5,4,v=>Math.abs(noise(v.clone().multiplyScalar(1.4)))<.08?'#6e2b1f':noise(v)>.3?'#d9764a':'#b4533a',.03));
const covers=['#f0e6d2','#e0603f','#4f8f63','#2f4a6b','#d8a85b','#7d2f3b'];
for(let k=0;k<9;k++){const shelf=new T.Group();add(shelf,box(1.15,.09,.34),mat('#4a2c1d'),0,0,0);let x=-.52;
 while(x<.45){const w=.08+rnd()*.09,h=.3+rnd()*.25;add(shelf,box(w,h,.26),mat(covers[rnd()*6|0]),x+w/2,h/2+.045,0);x+=w+.012}
 onSurface(b.spin,shelf,randDir(),2.54);}
const ring=orbiter(b,.22,.3,.3);
for(let i=0;i<18;i++){const a=i/18*Math.PI*2,bk=new T.Group();add(bk,box(.52,.72,.1),mat('#f4ecd8'));const m=mat(covers[i%6]);[-.075,.075].forEach(z=>add(bk,box(.58,.78,.045),m,0,0,z));add(bk,box(.06,.78,.2),m,-.29,0,0);
 bk.position.set(Math.cos(a)*4.1,Math.sin(i*2)*.25,Math.sin(a)*4.1);bk.rotation.set(rnd()*.5,-a+rnd(),rnd()*.5);ring.add(bk)}
/* Jupiter: Edible */
b=bodies[4];const bands=['#c49cff','#f4e9ff','#9a5cf0','#ffd36e','#c49cff','#7cc46a','#e7d4ff','#8a4fd8','#ff9d57'];
const tomatoDir=V(-.15,-.3,1).normalize();
const jup=globe(5,6,v=>bands[Math.floor((v.y+1+Math.sin(v.x*5+v.z*3)*.045)*7.5)%bands.length]);b.spin.add(jup);
const tom=new T.Group();add(tom,new T.SphereGeometry(1.15,14,10),mat('#ff4b3a')).scale.y=.5;
for(let i=0;i<5;i++){const l=add(tom,new T.ConeGeometry(.16,.8,4),mat('#3f9a3a'),Math.cos(i*1.256)*.33,.6,Math.sin(i*1.256)*.33);l.rotation.set(Math.sin(i*1.256)*1.5,0,-Math.cos(i*1.256)*1.5)}
onSurface(b.g,tom,tomatoDir,4.85);
const food=orbiter(b,.16,.25,-.18);
for(let i=0;i<16;i++){const a=i/16*Math.PI*2,k=i%4,f=add(food,k==0?new T.ConeGeometry(.2,.85,6):k==1?new T.SphereGeometry(.34,9,7):k==2?new T.TorusGeometry(.27,.14,6,10):new T.IcosahedronGeometry(.36,0),
 mat(['#ff8c2e','#ff4b3a','#e9b06a','#6fbf4f'][k]),Math.cos(a)*7.2,0,Math.sin(a)*7.2);f.rotation.set(rnd()*3,rnd()*3,rnd()*3)}
b.g.add(glow('#a86bff',19,.28));b.spins=false;
/* Pluto: waitlist */
b=bodies[5];b.spin.add(globe(1.2,2,v=>noise(v)>.15?'#eef7ff':'#94b9dd',.06));
add(b.g,new T.CylinderGeometry(.035,.035,1.5,6),mat('#e8e8f5'),0,1.8,0);
const flag=add(b.g,box(.9,.5,.05),mat('#c49cff'),.46,2.28,0);

/* stars */
const sp=[];for(let i=0;i<2600;i++)sp.push(rnd()*520-180,rnd()*260-130,-rnd()*220+40-(i%3)*20);
const sg=new T.BufferGeometry();sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));
scene.add(new T.Points(sg,new T.PointsMaterial({color:'#dcd9ff',size:.45,transparent:true,opacity:.8})));

/* rocket */
const rocket=new T.Group(),rk=new T.Group();rocket.add(rk);scene.add(rocket);
const white=mat('#f3f1ff'),red=mat('#ff6b4a');
add(rk,new T.CylinderGeometry(.3,.36,1,12),white);add(rk,new T.ConeGeometry(.3,.6,12),red,0,.8,0);
add(rk,new T.SphereGeometry(.15,10,8),mat('#5ad1ff',{emissive:'#14506b'}),0,.12,.28);
for(let i=0;i<3;i++){const a=i*2.094,f=add(rk,box(.07,.5,.34),red,Math.sin(a)*.4,-.42,Math.cos(a)*.4);f.rotation.y=a}
const flame=add(rk,new T.ConeGeometry(.22,.85,8),new T.MeshBasicMaterial({color:'#ffb547'}),0,-.95,0);flame.rotation.x=Math.PI;
const fg=glow('#ffb547',1.8,.8);fg.position.y=-.8;rk.add(fg);
const puffs=Array.from({length:60},()=>{const p=glow('#ff9a5a',.8,0);scene.add(p);return{p,life:0}});let pi=0;

let W,H,phone;
function resize(){W=$('app').clientWidth;H=$('app').clientHeight;phone=W<=760;ren.setSize(W,H);cam.aspect=W/H;
 cam.setViewOffset(W,H,phone?0:-W*.2,phone?H*.22:0,W,H);cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();
const reach=[10,3,5.2,4.9,7.8,2.8];
function view(i){const a=cam.aspect,d=reach[i]*(phone?Math.max(3.1,2.9/a):Math.max(3.3,5/a));return bodies[i].g.position.clone().add(V(0,d*.18,d))}
function park(i,t){const r=reach[i]*.92+.5,a=t*.45+1;return bodies[i].g.position.clone().add(V(Math.cos(a)*r,Math.sin(a*.7)*r*.25+r*.15,Math.sin(a)*r))}
function face(dir){rocket.quaternion.slerp(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize()),.25)}
const look=bodies[0].g.position.clone();
cam.position.copy(view(0));rocket.position.copy(park(0,0));

go=i=>{if(i===cur||flight)return;
 if(calm){cur=i;fill(i);return}
 const from=rocket.position.clone(),dur=2.4,to=park(i,clock+dur);
 const mid=from.clone().add(to).multiplyScalar(.5).add(V(0,9,9));
 flight={i,t:0,dur,path:new T.QuadraticBezierCurve3(from,mid,to),cf:cam.position.clone(),lf:look.clone()};
 $('panel').classList.add('away')};

let clock=0,last=performance.now();
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function frame(now){
 const dt=Math.min((now-last)/1000,.05);last=now;const m=calm?0:dt;clock+=m;
 bodies.forEach(b=>{if(b.spins!==false)b.spin.rotation.y+=m*.09;b.orbit.forEach(([o,s])=>o.rotation.y+=m*s)});
 jup.rotation.y=Math.sin(clock*.3)*.12;flag.rotation.y=Math.sin(clock*2)*.25;
 flame.scale.set(1,(flight?1.5:.7)+Math.sin(now*.04)*.15,1);
 if(flight){const f=flight;f.t+=dt;const u=Math.min(f.t/f.dur,1),e=ease(u),to=bodies[f.i].g.position;
  rocket.position.copy(f.path.getPoint(e));face(f.path.getTangent(Math.min(e,.99)));
  const hop=Math.sin(u*Math.PI);
  cam.position.lerpVectors(f.cf,view(f.i),e).add(V(0,hop*6,hop*12));
  look.lerpVectors(f.lf,to,e).lerp(rocket.position,hop*.85);
  const tail=V(0,-1.1,0).applyQuaternion(rocket.quaternion).add(rocket.position);
  const q=puffs[pi++%60];q.life=1;q.p.position.copy(tail);
  if(u>.65&&cur!==f.i){cur=f.i;fill(cur);$('panel').classList.remove('away')}
  if(u>=1)flight=null;
 }else{const next=park(cur,clock);if(!calm)face(next.clone().sub(rocket.position));rocket.position.lerp(next,calm?1:.08);
  cam.position.lerp(view(cur),.06);look.lerp(bodies[cur].g.position,.08)}
 puffs.forEach(q=>{q.life=Math.max(0,q.life-dt*1.4);q.p.material.opacity=q.life*.6;const s=.3+(1-q.life)*1.6;q.p.scale.set(s,s,1)});
 cam.lookAt(look);ren.render(scene,cam);requestAnimationFrame(frame)}
requestAnimationFrame(frame);

const step=d=>go(Math.max(0,Math.min(S.length-1,cur+d)));
addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowDown')step(1);if(e.key=='ArrowLeft'||e.key=='ArrowUp')step(-1)});
let quiet=0;addEventListener('wheel',e=>{const n=performance.now();if(n>quiet&&Math.abs(e.deltaY)>12)step(Math.sign(e.deltaY));quiet=n+220},{passive:true});
let px=null;ren.domElement.addEventListener('pointerdown',e=>px=e.clientX);
ren.domElement.addEventListener('pointerup',e=>{if(px!==null&&Math.abs(e.clientX-px)>50)step(e.clientX<px?1:-1);px=null});
}
