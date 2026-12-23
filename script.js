// ===== EDIT YOUR SCRIPT HERE (only the words inside quotes) =====
const STORY = [
  {scene:0, text:"Santa: Welcome to The North Poleee, Princess!! 🎅❄️", btn:"Next"},
  {scene:0, text:"Santa: Look, YOUR BOYY... YOUR BOYFRIEND!! is waiting for you over there ❤️", btn:"Bye SANTA 👋"},
  {scene:1, text:"Welcome to the North Pole. Someone is waiting for you.", btn:"Start your journey"},
  {scene:1, text:"Me: Will you come on a date with me?", ask:true, wait:3},
  {scene:2, text:"Hold my hand, we're flying!", btn:"Let's go to our next point", wait:16},
  {scene:3, text:"Getting ready to land...", btn:"Take me to dinner", wait:9},
  {scene:4, text:"", serve:true, btn:"Cheers!", wait:26},
  {scene:4, text:"Our date picture!!❤️", btn:"Next", photo:"photo1.jpeg"},
  {scene:4, text:"Girl: Dhavall Now what are we goona doo ??", btn:"Next", eaten:true},
  {scene:4, text:"Boy: I wanted to take you to a very beautiful place, and I know youuu will absolutely LOVE this idea of mineee... You are a big fan of that place! 🙂‍↕️\n\nSo, my Princess, would you like to go there with meee? ❤️", ask:true, eaten:true},
  {scene:1, text:"Boy: Are you ready for the ride again my Princess!!❤️👸", btn:"Next", ready:true},
  {scene:1, text:"Girl: YESS BABBYYY❤️❤️❤️!!", btn:"Start the journey", ready:true},
  {scene:5, text:"HOLD MY HAND WE ARE FLYING", btn:"Tithiiii we are almost at our destination❤️✨️", wait:20},
  {scene:6, text:"Landing on our beach... 🏖️", btn:"Next", wait:8},
  {scene:6, text:"Merry Christmas, cutie! Thank you for this date.", btn:"Play again", end:true}
];
const WAITER = [
  "Welcome to our café! Your order is on the way.",
  "Waiter: Here is your Jhol Momos, ma'am.",
  "Waiter: Here is your Kiki Oreo Waffle, ma'am.",
  "Waiter: And here is your Chocolate Choco.",
  "Waiter: Enjoy your date!"
];
const NO_REPLY = "I'll wait right here until you say yes.";
const $ = id => document.getElementById(id);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1640);
scene.fog = new THREE.Fog(0x0b1640, 40, 110);
const cam = new THREE.PerspectiveCamera(55, 1, .1, 400);
const ren = new THREE.WebGLRenderer({antialias:true});
ren.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.prepend(ren.domElement);
function size(){ren.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',size); size();
scene.add(new THREE.HemisphereLight(0xbfd4ff,0x334466,.85));
const sun = new THREE.DirectionalLight(0xfff2d0,.6); sun.position.set(5,10,7); scene.add(sun);

const M = c => new THREE.MeshStandardMaterial({color:c,roughness:.75});
function add(p,geo,c,x=0,y=0,z=0){const m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);p.add(m);return m}
const box=(p,w,h,d,c,x,y,z)=>add(p,new THREE.BoxGeometry(w,h,d),c,x,y,z);
const ball=(p,r,c,x,y,z)=>add(p,new THREE.SphereGeometry(r,14,10),c,x,y,z);
const cone=(p,r,h,c,x,y,z,s=16)=>add(p,new THREE.ConeGeometry(r,h,s),c,x,y,z);
function group(p){const g=new THREE.Group();p.add(g);return g}

// sky
const pts=[];for(let i=0;i<900;i++){const a=Math.random()*6.28,b=Math.random()*1.4;pts.push(150*Math.cos(a)*Math.cos(b),150*Math.sin(b)-10,150*Math.sin(a)*Math.cos(b))}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.7,fog:false}));scene.add(stars);

function tex(size,draw){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'));return new THREE.CanvasTexture(c)}
const dot=tex(64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const moonMap=tex(512,x=>{x.fillStyle='#e9e6d8';x.fillRect(0,0,512,512);
  for(let i=0;i<260;i++){const r=Math.random()**3*45+3,a=Math.random()*512,b=Math.random()*512;x.fillStyle='rgba(110,110,115,.18)';x.beginPath();x.arc(a,b,r,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=r/9;x.beginPath();x.arc(a,b,r,2,5);x.stroke()}});
const moon=new THREE.Mesh(new THREE.SphereGeometry(6,48,48),new THREE.MeshBasicMaterial({map:moonMap,fog:false}));moon.position.set(-10,26,-70);scene.add(moon);
const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:dot,color:0xbcd0ff,opacity:.6,fog:false,depthWrite:false}));glow.scale.set(30,30,1);glow.position.copy(moon.position);scene.add(glow);
function person(p,shirt,hair,long){
  const g=group(p); g.legs=[]; g.arms=[];
  [-1,1].forEach(k=>{ball(g,.085,0xff8f9c,k*.27,1.98,.39).scale.z=.4;ball(g,.022,0xffffff,k*.16+.025,2.135,.525)});
  add(g,new THREE.TorusGeometry(.1,.018,6,14,3.14),0x8a2f3a,0,1.97,.465).rotation.z=3.14159;
  cone(g,.45,1.1,shirt,0,1.15,0);
  ball(g,.48,0xf1c7a3,0,2.1,0);
  ball(g,.5,hair,0,2.24,-.1);
  if(long) box(g,.55,.6,.18,hair,0,1.85,-.4);
  [-.1,.1].forEach(x=>ball(g,.07,0x222222,x*1.6,2.1,.46));
  [-1,1].forEach(s=>{
    g.legs.push(box(g,.16,.7,.16,0x22283a,s*.17,.35,0));
    const a=group(g);a.position.set(s*.28,1.5,0);a.rotation.z=s*.4;
    box(a,.13,.7,.13,shirt,0,-.32,0);g.arms.push(a);
  });
  return g;
}
function santa(p){const s=person(p,0xc81d2b,0xeeeeee);s.scale.setScalar(1.3);
  [[0,1.82,.36,.27],[-.2,1.93,.34,.17],[.2,1.93,.34,.17],[0,1.62,.33,.2]].forEach(([x,y,z,r])=>ball(s,r,0xffffff,x,y,z));
  ball(s,.09,0xe58b7a,0,2.06,.52);
  add(s,new THREE.CylinderGeometry(.34,.37,.14,18),0x151515,0,1,0);box(s,.18,.14,.05,0xf2c14e,0,1,.37);
  add(s,new THREE.CylinderGeometry(.46,.47,.13,18),0xffffff,0,.64,0);
  add(s,new THREE.TorusGeometry(.4,.09,8,20),0xffffff,0,2.45,0).rotation.x=1.57;
  cone(s,.38,.7,0xc81d2b,0,2.8,0);ball(s,.13,0xffffff,0,3.18,0);
  s.legs.forEach(l=>box(l,.24,.2,.34,0x151515,0,-.27,.07));
  ball(s,.5,0x7a5230,-.65,1.05,-.4);return s}
function tree(p,x,z){const g=group(p);g.position.set(x,0,z);g.scale.setScalar(.8+Math.random()*.6);
  box(g,.3,.9,.3,0x5a3820,0,.4,0);
  for(let i=0;i<4;i++){const r=1.15-i*.23,y=1.2+i*.65;cone(g,r,1.1,0x1d5c43,0,y,0,11).rotation.y=i;cone(g,r*.55,.55,0xf2f7ff,0,y+.33,0,11)}}
function mountain(p,r,h,x,y,z){const g=new THREE.ConeGeometry(r,h,24,14),a=g.attributes.position,col=[];
  for(let i=0;i<a.count;i++){let vx=a.getX(i),vy=a.getY(i),vz=a.getZ(i);
    const n=Math.sin(vx*2.1+vy*1.3)*Math.cos(vz*2.3-vy*.9),f=1+n*.22;
    a.setXYZ(i,vx*f,vy+n*h*.03,vz*f);
    const c=new THREE.Color(vy+n*h*.12>h*.12?0xf4f8ff:0x4a5578);col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));m.position.set(x,y+h/2,z);p.add(m);return m}
function ground(p,c){add(p,new THREE.CylinderGeometry(14,11,1.5,32),c,0,-.75,0)}

function oval(p,r,c,x,y,z,sx,sy,sz){const m=ball(p,r,c,x,y,z);m.scale.set(sx,sy,sz);return m}
function sleigh(p){const g=group(p);g.deer=[];
  box(g,2.4,.25,1.6,0x8c101c,0,.6,0);
  [-.8,.8].forEach(z=>{box(g,2.4,.7,.12,0xc4182b,0,1,z);box(g,2.5,.08,.16,0xf2c14e,0,1.38,z);box(g,3,.1,.1,0xf2c14e,0,.15,z);
    add(g,new THREE.TorusGeometry(.4,.06,8,14,3.14),0xf2c14e,1.5,.55,z).rotation.z=-1.57});
  box(g,.18,1.4,1.6,0xc4182b,-1.25,1.35,0).rotation.z=.2;
  const spots=[];for(let i=0;i<4;i++)spots.push([2.5+i*1.35,-.6],[2.5+i*1.35,.6]);spots.push([8,0]);
  spots.forEach(([x,z],i)=>{const d=group(g);d.position.set(x,0,z);g.deer.push(d);
    oval(d,.35,0x8a5a32,0,.9,0,1.5,.85,.8);oval(d,.15,0xf1e3cc,-.5,1,0,1,1,1);
    box(d,.2,.6,.2,0x8a5a32,.45,1.2,0).rotation.z=-.5;
    oval(d,.2,0x9b6a40,.68,1.5,0,1.3,.9,.9);ball(d,i===8?.11:.07,i===8?0xff2233:0x1a1210,.94,1.47,0);
    [-1,1].forEach(k=>{box(d,.05,.55,.05,0xe8d3a8,.55,1.9,k*.14).rotation.x=k*.5;box(d,.3,.05,.05,0xe8d3a8,.66,1.95,k*.2).rotation.z=.5;ball(d,.025,0x111111,.82,1.57,k*.14)});
    d.legs=[];[-.32,.32].forEach(lx=>[-.15,.15].forEach(lz=>{const l=group(d);l.position.set(lx,.8,lz);add(l,new THREE.CylinderGeometry(.07,.045,.7,7),0x6b4226,0,-.35,0);d.legs.push(l)}))});
  box(g,6.8,.04,.04,0xf2c14e,4.6,1.05,0);
  return g}
function riders(s){[[0x17171c,0x2b1a10,false,-.2,-.38],[0x6b7a2a,0x3a2012,true,.2,.38]].forEach(a=>{const r=person(s,a[0],a[1],a[2]);r.position.set(a[3],.3,a[4]);r.rotation.y=Math.PI/2;r.legs.forEach(l=>l.visible=false)})}


const scenes=[];
function make(dist,build){const g=group(scene);g.visible=false;scenes.push({g,dist,tick:build(g)})}
function land(p){const w=group(p);ground(w,0xeef4ff);
  for(let i=0;i<12;i++){const a=i/12*6.28;tree(w,Math.cos(a)*10,Math.sin(a)*10)}
  [[-9,-13,7],[1,-16,10],[11,-13,6]].forEach(([x,z,h])=>{mountain(w,5.5,h,x,0,z)});
  return w}
const boy=p=>person(p,0x17171c,0x2b1a10), girl=p=>person(p,0x6b7a2a,0x5a2e18,true);
function cloudSet(p){const all=group(p),list=[];for(let i=0;i<30;i++){const c=group(all);for(let j=0;j<4;j++)ball(c,1+Math.random(),0x9fb2e8,j*1.3,Math.random()*.6,0);c.position.set(Math.random()*70-35,-5-Math.random()*4,Math.random()*50-25);list.push(c)}
  return (dt,y)=>{all.position.y=y;list.forEach(c=>{c.position.x-=dt*8;if(c.position.x<-35)c.position.x=35})}}
function gallop(sl,t){sl.deer.forEach((d,i)=>{d.position.y=Math.sin(t*6+i)*.2;d.legs.forEach((l,j)=>l.rotation.z=Math.sin(t*9+i+j*3)*.7)})}

make(10,g=>{land(g);const s=santa(g),flake=snow(g);return (t,dt)=>{flake(dt);s.arms[1].rotation.z=2.5+Math.sin(t*6)*.3}});
make(11,g=>{land(g);const sl=sleigh(g);sl.position.set(-4,0,-3);const flake=snow(g);
  const me=boy(g),her=girl(g);me.position.set(1,0,2);
  return (t,dt)=>{flake(dt);const walking=step>=3,k=STORY[step].ready?1:walking?Math.min(t/3,1):0;
    her.position.set(-1,0,2);her.rotation.y=1;
    me.position.set(3-2.6*k,walking&&k<1?Math.abs(Math.sin(t*8))*.2:0,2);me.rotation.y=walking?-1.4:0;
    me.legs.forEach((l,i)=>l.rotation.x=walking&&k<1?Math.sin(t*8+i*3.14)*.6:0)}});
function snow(p){const n=700,v=[];for(let i=0;i<n;i++)v.push(Math.random()*40-20,Math.random()*22,Math.random()*30-12);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({map:dot,size:.28,transparent:true,depthWrite:false}));p.add(pts);
  return dt=>{const a=g.attributes.position;for(let i=0;i<n;i++){let y=a.getY(i)-dt*(1.5+i%4*.4);if(y<0)y=22;a.setY(i,y);a.setX(i,a.getX(i)+Math.sin(y+i)*dt*.4)}a.needsUpdate=true}}
function birds(p){const list=[];for(let i=0;i<7;i++){const b=group(p);b.w=[-1,1].map(k=>{const w=group(b);box(w,.18,.04,.6,0xdfe6ff,0,0,k*.3);w.k=k;return w});ball(b,.13,0xdfe6ff,0,0,0);list.push(b)}
  return (t,y)=>list.forEach((b,i)=>{b.position.set((t*3+i*1.1)%30-15,y+4.5+(i%3)*.6+Math.sin(t+i)*.3,-2-(i%4));b.w.forEach(w=>w.rotation.x=w.k*Math.sin(t*9+i)*.7)})}
function ride(takeoff){make(15,g=>{const w=land(g),sl=sleigh(g);riders(sl);const clouds=cloudSet(g),flake=snow(g);
  const sky=group(g),fly=birds(sky);
  const peak=mountain(sky,8,15,0,-15,0),far=[0,1,2,3].map(i=>mountain(sky,7,12+i*2,0,-17,-18-i*3));
  const star=box(g,4,.05,.05,0xffffff,0,0,-30);star.rotation.z=.4;
  const self=(t,dt)=>{
    const k=takeoff?Math.min(Math.max(t-3,0)/5,1):1-Math.min(t/8,1), flying=k>0;
    w.position.y=-30*k*k;w.visible=k<.99;clouds(dt,25*(1-k));
    flake(dt);
    sky.visible=takeoff&&k>=1;
    const ft=Math.max(t-8,0),px=35-(ft*7)%80,lift=sky.visible?6*Math.exp(-((px-1)**2)/130):0;
    peak.position.x=px;far.forEach((m,i)=>m.position.x=40-(ft*3+i*22)%80);
    const y=(flying?Math.sin(t*1.5)*.4*k:0)+lift;
    sl.position.set(-3,y,0);self.y=lift;
    sl.rotation.z=takeoff?Math.sin(k*3.14)*.3:-Math.sin(k*3.14)*.25;
    fly(t,y);
    const q=(t%5)/1.2;star.visible=q<1;star.position.set(14-q*20,24-q*8,-30);
    if(flying||takeoff)gallop(sl,t)};
  return self})}
ride(true); ride(false);

// restaurant
make(9,g=>{
  const cyl=(p,a,b,h,c,x,y,z)=>add(p,new THREE.CylinderGeometry(a,b,h,24),c,x,y,z);
  const glowing=(m,c)=>(m.material=new THREE.MeshBasicMaterial({color:c}),m);
  const wall=(w,h,c,x,y,z,ry)=>{const m=add(g,new THREE.PlaneGeometry(w,h),c,x,y,z);m.rotation.y=ry;return m};
  for(let k=0;k<16;k++) box(g,.98,.2,12,k%2?0x7a4a2a:0x8a5732,k-7.5,-.1,1);
  wall(16,8,0x8c4a36,0,4,-5,0);wall(12,8,0x6e382b,-8,4,1,1.57);wall(12,8,0x6e382b,8,4,1,-1.57);
  [-2.8,.2].forEach(x=>{box(g,2.4,2.8,.1,0x3a2416,x,3.5,-4.95);glowing(box(g,2.1,2.5,.1,0,x,3.5,-4.9),0x14265a);box(g,.08,2.5,.1,0x3a2416,x,3.5,-4.82)});
  box(g,1.6,3.4,.15,0x4a2c1a,3.2,1.7,-4.9);glowing(ball(g,.2,0,3.2,2.6,-4.8),0xffd27a);
  for(let k=0;k<33;k++){const x=k*.45-7.2;glowing(ball(g,.07,0,x,5.6-Math.abs(Math.sin(k*.39))*.7,-4.7),0xffd36b)}
  [-2,2].forEach(x=>{box(g,.03,2,.03,0x222222,x,5.8,-1);glowing(cone(g,.5,.5,0,x,4.7,-1),0xffc45c);
    const l=new THREE.PointLight(0xffaa3c,.9,13);l.position.set(x,4.2,-.5);g.add(l)});
  [-4.5,5].forEach(x=>{cyl(g,.4,.3,.8,0xb5653a,x,.4,-3.8);for(let k=0;k<7;k++)ball(g,.42,0x2f7a48,x+Math.sin(k*2)*.4,1.1+k*.18,-3.8+Math.cos(k*3)*.3)});
  cyl(g,1.15,1.15,.1,0xc98f55,0,1.08,.3);cyl(g,.12,.4,1.05,0x3a2416,0,.52,.3);
  cyl(g,.07,.07,.25,0xfff3d0,0,1.25,-.3);glowing(ball(g,.07,0,0,1.45,-.3),0xffb030);
  [boy(g),girl(g)].forEach((q,k)=>{const d=k?1:-1;q.position.set(d*1.55,-.15,.3);q.rotation.y=-d*1.2;q.legs.forEach(l=>l.visible=false);
    box(g,.85,.18,.7,0x5a3420,d*1.65,.65,.3);box(g,.15,1.6,.7,0x5a3420,d*2.05,1.4,.3)});

  const w=person(g,0xf4f1ea,0x17120f);box(w,.5,.6,.08,0x222222,0,.95,.38);box(w,.22,.09,.06,0xc4182b,0,1.64,.36);
  w.arms.forEach(a=>{a.rotation.set(-1.2,0,0)});
  const tray=cyl(w,.62,.62,.05,0xc0c4cc,0,1.3,.75);
  const dishes=[0,1,2].map(()=>group(g)),[mo,wa,dr]=dishes;
  cyl(mo,.32,.2,.18,0xf4f4f4,0,.09,0);cyl(mo,.29,.29,.03,0xd9531e,0,.18,0);
  for(let k=0;k<6;k++){const a=k*1.05;ball(mo,.09,0xfff0d8,Math.cos(a)*.16,.21,Math.sin(a)*.16).scale.y=.75}
  cyl(wa,.34,.34,.03,0xf4f4f4,0,.02,0);box(wa,.42,.09,.42,0xd99a45,0,.08,0);
  [-.1,.1].forEach(v=>{box(wa,.025,.02,.42,0x8a5520,v,.13,0);box(wa,.42,.02,.025,0x8a5520,0,.13,v)});
  ball(wa,.11,0xfff8ee,0,.19,0);[[-.12,.1],[.13,-.08]].forEach(([x,z])=>cyl(wa,.09,.09,.06,0x1c1210,x,.17,z));
  cyl(dr,.16,.12,.46,0x5a3019,0,.23,0);cyl(dr,.17,.17,.05,0xfff1dc,0,.48,0);box(dr,.03,.45,.03,0xe8334a,.05,.65,0).rotation.z=-.25;

  const door=new THREE.Vector3(3.2,0,-4.3),stop=new THREE.Vector3(0,0,-1.45),to=[[-.55,.3],[.55,.3],[0,.85]];
  return t=>{
    const come=Math.min(t/4,1),leave=Math.min(Math.max(t-20,0)/4,1),moving=come<1||(leave>0&&leave<1);
    w.position.lerpVectors(door,stop,come-leave);w.visible=leave<1;
    w.position.y=moving?Math.abs(Math.sin(t*7))*.08:0;
    w.rotation.y=moving?(leave>0?2.3:-.84):0;
    w.legs.forEach((l,k)=>l.rotation.x=moving?Math.sin(t*7+k*3.14)*.6:0);
    const a=w.rotation.y;
    dishes.forEach((d,k)=>{
      const e=Math.min(Math.max((t-4.5-k*5)/1.4,0),1),ox=(k-1)*.4;
      const x=w.position.x+Math.sin(a)*.75+Math.cos(a)*ox,z=w.position.z+Math.cos(a)*.75-Math.sin(a)*ox;
      d.position.set(x+(to[k][0]-x)*e,1.33-.2*e+Math.sin(e*3.14)*.35,z+(to[k][1]-z)*e)});
    tray.visible=t<16;const eaten=!!STORY[step].eaten;dishes.forEach(d=>d.visible=!eaten);if(eaten)w.visible=false;
    if(STORY[step].serve){const line=WAITER[t<4.5?0:t<9.5?1:t<14.5?2:t<20?3:4];if($('cap').textContent!==line)$('cap').textContent=line}
  }});

// day flight and beach
function sea(p,w,h,y,z){const g=new THREE.PlaneGeometry(w,h,100,80);g.rotateX(-Math.PI/2);const base=Float32Array.from(g.attributes.position.array);
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x138fd1,roughness:.25,metalness:.15,flatShading:true}));m.position.set(0,y,z);p.add(m);
  m.wave=time=>{const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=base[i*3],q=base[i*3+2];a.setY(i,Math.sin(x*.35+time*1.6)*.25+Math.sin(q*.5+time*2.2)*.3+Math.sin((x+q)*.9+time*3)*.08)}a.needsUpdate=true};return m}
make(15,g=>{const w=land(g),sl=sleigh(g);riders(sl);const clouds=cloudSet(g),flake=snow(g),ocean=sea(g,240,240,-40,0);let time=0;
  const self=(t,dt)=>{time+=dt;
    const k=Math.min(Math.max(t-3,0)/5,1),x=Math.min(Math.max((t-9)/9,0),1),d=x*x*(3-2*x);self.day=d;
    w.position.y=-30*k*k;w.visible=k<.99;clouds(dt,25*(1-k));flake(d<.3?dt:0);g.children.forEach(o=>{if(o.isPoints)o.visible=d<.3});
    ocean.visible=d>0;ocean.position.y=-40+29*d;ocean.wave(time);
    sl.position.set(-3,Math.sin(t*1.5)*.4*k,0);sl.rotation.z=Math.sin(k*3.14)*.3;gallop(sl,t)};
  return self});
make(13,g=>{let time=0;const ocean=sea(g,240,140,-.5,-75);
  box(g,80,1,30,0xfbf3e0,0,-.5,10);
  const foam=new THREE.PlaneGeometry(80,.9,120,1);foam.rotateX(-Math.PI/2);const f=add(g,foam,0xffffff,0,.04,-5),base=Float32Array.from(foam.attributes.position.array);
  [-8,9,13].forEach(x=>{const tr=group(g);tr.position.set(x,0,-2);tr.rotation.z=x<0?.15:-.15;add(tr,new THREE.CylinderGeometry(.18,.32,5,8),0x8a5a32,0,2.5,0);
    for(let i=0;i<7;i++){const leaf=group(tr);leaf.position.y=5;leaf.rotation.y=i*.9;box(leaf,2.4,.06,.6,0x2f9a4a,1.1,-.2,0).rotation.z=-.3}});
  const sl=sleigh(g);riders(sl);
  return (t,dt)=>{time+=dt;ocean.wave(time);
    const a=foam.attributes.position;for(let i=0;i<a.count;i++){const x=base[i*3];a.setZ(i,base[i*3+2]+Math.sin(time*1.3)*.9+Math.sin(x*.5+time)*.35)}a.needsUpdate=true;
    const e=1-(1-Math.min(t/7,1))**3;sl.position.set(-14+11*e,10*(1-e),1);if(t<7)gallop(sl,t)}});
const sunBall=new THREE.Mesh(new THREE.SphereGeometry(4,24,24),new THREE.MeshBasicMaterial({color:0xffe066,fog:false}));scene.add(sunBall);
const night=new THREE.Color(0x2b4080),noon=new THREE.Color(0xbfe6ff);
function sky(d){dome.material.uniforms.d.value=d;scene.fog.color.copy(night).lerp(noon,d);
  stars.visible=moon.visible=glow.visible=d<.5;aurora.forEach(m=>{m.material.opacity=.6*(1-d);m.visible=d<1});
  sunBall.visible=d>0;sunBall.position.set(10,8+18*d,-75);sun.intensity=.6+.4*d;lamp.visible=d<.5}

// soft moonlight shadows
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.001;
Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18});
scenes.forEach(sc=>sc.g.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}}));

// gradient sky
const dome=new THREE.Mesh(new THREE.SphereGeometry(200,32,16),new THREE.ShaderMaterial({uniforms:{d:{value:0}},side:THREE.BackSide,depthWrite:false,
  vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float d;varying float h;void main(){vec3 low=vec3(.17,.25,.50),mid=vec3(.05,.09,.27),top=vec3(.01,.02,.09);vec3 c=mix(low,mid,smoothstep(-.05,.3,h));c=mix(c,top,smoothstep(.3,.8,h));vec3 sunny=mix(vec3(.75,.9,1.),vec3(.2,.55,.95),smoothstep(0.,.5,h));gl_FragColor=vec4(mix(c,sunny,d),1.);}'}));
dome.renderOrder=-1;scene.add(dome);scene.fog.color.set(0x2b4080);

// northern lights
const aurora=[0x38ffb0,0x55c8ff,0xa56bff].map((col,n)=>{
  const g=new THREE.PlaneGeometry(150,16,60,1),a=g.attributes.position,cols=[];
  for(let i=0;i<a.count;i++){const c=new THREE.Color(col).multiplyScalar(i<61?0:.55);cols.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,depthWrite:false,fog:false}));
  m.position.set(n*12-12,20+n*5,-90-n*4);m.base=Float32Array.from(a.array);scene.add(m);return m});
function shimmer(time){aurora.forEach((m,n)=>{const a=m.geometry.attributes.position;
  for(let i=0;i<a.count;i++){const x=m.base[i*3];a.setY(i,m.base[i*3+1]+Math.sin(x*.08+time*.6+n*2)*4)}a.needsUpdate=true})}

// warm lantern glow near the characters
const lamp=new THREE.PointLight(0xffb45a,1,14);lamp.position.set(-2,3,2);scene.add(lamp);

let age=0,step=0,t=0,yaw=.3,pitch=.2,zoom=1,cur=-1;
function go(i){
  const restart=i===0; step=i; const s=STORY[i];
  if(s.scene!==cur||restart){age=0;ren.domElement.animate([{opacity:0},{opacity:1}],900);if(cur>=0)scenes[cur].g.visible=false;cur=s.scene;scenes[cur].g.visible=true;yaw=.3;zoom=1}
  if(!s.end) t=0;
  $('cap').textContent=s.text; $('btns').innerHTML='';
  $('ui').classList.toggle('end',!!(s.end||s.photo));
  if(s.photo){const img=new Image();img.src=s.photo;img.alt='Add photo1.jpeg to the date folder';$('cap').prepend(img)}
}
function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;$('btns').append(b)}
function buttons(){const s=STORY[step];
  if(s.ask){button('Yes',()=>go(step+1));button('No',()=>$('cap').textContent=NO_REPLY)}
  else button(s.btn,()=>s.end?intro(0):go(step+1));
}
const touches=new Map(),c=ren.domElement;
c.onpointerdown=e=>{touches.set(e.pointerId,e);c.setPointerCapture(e.pointerId)};
c.onpointerup=c.onpointercancel=e=>touches.delete(e.pointerId);
const gap=()=>{const [a,b]=[...touches.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};
c.onpointermove=e=>{const old=touches.get(e.pointerId);if(!old)return;
  const before=touches.size===2?gap():0;touches.set(e.pointerId,e);
  if(before)zoom*=before/Math.max(gap(),1);
  else{yaw-=(e.clientX-old.clientX)*.008;pitch+=(e.clientY-old.clientY)*.005}
  pitch=Math.max(.05,Math.min(1.2,pitch));zoom=Math.max(.4,Math.min(1.8,zoom))};
go(0);
const clock=new THREE.Clock();
(function loop(){requestAnimationFrame(loop);
  const dt=Math.min(clock.getDelta(),.05);t+=dt;age+=dt;shimmer(clock.elapsedTime);lamp.intensity=1+Math.sin(clock.elapsedTime*9)*.08;
  scenes[cur].tick(t,dt);sky(cur===5?scenes[5].tick.day||0:cur===6?1:0);
  if(!$('btns').firstChild&&t>(STORY[step].wait||.5))buttons();
  const r=scenes[cur].dist*zoom*Math.max(1,.75/cam.aspect)*(1+.5*Math.exp(-age*1.3));
  cam.position.set(Math.sin(yaw+Math.sin(age*.2)*.18)*Math.cos(pitch)*r,1.5+Math.sin(pitch)*r,Math.cos(yaw+Math.sin(age*.2)*.18)*Math.cos(pitch)*r);
  const up=scenes[cur].tick.y||0;cam.position.y+=up*.6;cam.lookAt(0,1.5+up*.6,0);ren.render(scene,cam);
})();

// ===== SANTA'S OPENING TALK (edit the words between the ` marks) =====
const INTRO = [
  {text:`MERRY CHRISTMAS GIRL!!! , Ohhh sorry I meann Princess.... ,,, Princess TITHIII!!!❤️🥰 ... that's what he called youu.... PRINCESS!!`, btn:"Merry Christmas SANTA🎅!!"},
  {text:`Merry Christmas!!!🎄❤️ ... Well, YOU do look like a PRINCESS!!! A very beautiful and CUTE princess🫶❤️. I thought the boy called you Princess out of love and affection for youuu! ❤️ ... BUT YOU REALLLYY DO LOOK LIKE A PRINCESS!!!!❤️👸`, btn:"Next"},
  {text:`Now i can see, why he Loves you so muchh , and Princess girll!! i think he really is obsessed with you , and he really LOVES YOUU A LOT!!!❤️❤️❤️`, btn:"Next"},
  {text:`Anywaysss, the boyyy requested something from me... I mean, YOUR BOYYY ❤️ requested my sleigh! 🛷🦌 for youuu...

At first, I didn't agree to his request, but after seeing his true determination and how much he loves youuu🫶, I finally agreed!!!!

Sooo, PRINCESS GIRLLLL!!! Would you like to come to my place, which people believe to be my home... THE NORTH POLEEEEE!!! 🎅❄️

Would you like to come there PRINCESS?!?! ❤️👸`, ask:true}
];
const css=document.createElement('style');
css.textContent=`
#intro{position:fixed;inset:0;z-index:20;overflow:hidden;display:flex;flex-direction:column;align-items:center;background:radial-gradient(circle at 50% 20%,#b3202f,#5a0d18 60%,#0f3b2a);padding:calc(14px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom));box-sizing:border-box}
#santa{font-size:min(28vw,15vh);line-height:1.2;animation:pop .8s,bob 2.5s .8s infinite}
#talk{position:relative;z-index:2;background:#fffaf0;color:#3a1420;border:4px solid #f2c14e;border-radius:24px;padding:16px;max-width:440px;min-height:0;overflow-y:auto;white-space:pre-line;text-align:center}
#choices{position:relative;z-index:2;margin-top:12px;min-height:56px}
#choices button{background:#1f7a4d;border:2px solid #f2c14e}
.deco{position:absolute;bottom:4px;font-size:52px;opacity:.85}
.flake{position:absolute;top:-30px;color:#fff;pointer-events:none;animation:fall linear infinite}
.shake{animation:shake .4s}
@keyframes fall{to{transform:translate(30px,110vh) rotate(360deg)}}
@keyframes pop{from{transform:scale(0)}}
@keyframes bob{50%{transform:translateY(-8px)}}
@keyframes shake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}`;
document.head.append(css);
const box2=document.createElement('div');box2.id='intro';
box2.innerHTML='<div id="santa">🎅</div><div id="talk"></div><div id="choices"></div><span class="deco" style="left:8px">🎄</span><span class="deco" style="right:8px">🎁</span>';
document.body.append(box2);
for(let i=0;i<40;i++){const f=document.createElement('span');f.className='flake';f.textContent='❄';
  f.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*16}px;animation-duration:${5+Math.random()*7}s;animation-delay:-${Math.random()*12}s`;box2.append(f)}
let typing;
function intro(i){
  const d=INTRO[i],letters=Array.from(d.text),talk=$('talk'),area=$('choices');let k=0;
  box2.style.display='flex';talk.textContent='';area.innerHTML='';clearInterval(typing);
  const add2=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;area.append(b)};
  typing=setInterval(()=>{talk.textContent+=letters[k++];talk.scrollTop=talk.scrollHeight;
    if(k<letters.length)return;clearInterval(typing);
    if(d.ask){add2('YES',()=>{box2.style.display='none';go(0)});
      add2('NO',()=>{area.classList.remove('shake');void area.offsetWidth;area.classList.add('shake')})}
    else add2(d.btn,()=>intro(i+1));
  },30);
}
intro(0);

css.textContent+=`#cap{white-space:pre-line;max-height:45vh;overflow-y:auto}#cap img{display:block;margin:0 auto 10px;max-width:100%;max-height:36vh;border-radius:14px}`;
