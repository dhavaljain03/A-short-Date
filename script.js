// ===== EDIT YOUR SCRIPT HERE (only the words inside quotes) =====
const STORY = [
  {scene:0, text:"Santa: Welcome to The North Poleee, Princess!! 🎅❄️", btn:"Next"},
  {scene:0, text:"Santa: Look, YOUR DHAVALL... YOUR BOYFRIEND!! is waiting for you over there ❤️", btn:"Bye SANTA 👋"},
  {scene:1, text:"Welcome to the North Pole. Someone is waiting for you.", btn:"Start your journey"},
  {scene:1, text:"Dhaval: Will you come on a date with me?", ask:true, wait:3},
  {scene:2, text:"Hold my hand, we're flying!", btn:"Let's go to our next point", wait:16},
  {scene:3, text:"Getting ready to land...", btn:"Take me to dinner", wait:9},
  {scene:4, text:"", serve:true, btn:"Cheers!", wait:26},
  {scene:4, text:"Our date picture!!❤️", btn:"Next", photo:"photo1.jpeg"},
  {scene:4, text:"Tithii: Dhavall Now what are we goona doo ??", btn:"Next", eaten:true},
  {scene:4, text:"Dhaval: I wanted to take you to a very beautiful place, and I know youuu will absolutely LOVE this idea of mineee... You are a big fan of that place! 🙂‍↕️\n\nSo, my Princess, would you like to go there with meee? ❤️", ask:true, eaten:true},
  {scene:1, text:"Dhaval: Are you ready for the ride again my Princess!!❤️👸", btn:"Next", ready:true},
  {scene:1, text:"Tithii: YESS BABBYYY❤️❤️❤️!!", btn:"Start the journey", ready:true},
  {scene:5, text:"HOLD MY HAND WE ARE FLYING", btn:"Tithiiii we are almost at our destination❤️✨️", wait:20},
  {scene:6, text:"Landing on our beach... 🏖️", btn:"Next", wait:8, act:"land"},
  {scene:6, text:"Tithiiii: BABBYYY, ARE WE IN GOAAAA!!!!!! 🌴❤️", btn:"Next", act:"talk"},
  {scene:6, text:"Dhaval: Yess myy LOVE we are in GOAAA!!!!⛱️", btn:"Next", act:"talk"},
  {scene:6, text:"Bye bye sleigh, see you later! 🛷👋", btn:"Let's play!", wait:6, act:"leave"},
  {scene:6, text:"Splash time!! 💦❤️", btn:"Let's build our home", wait:13, act:"swim"},
  {scene:6, text:"", btn:"Next", wait:17, act:"build"},
  {scene:6, act:"sunset", text:"Dhaval: I LOVE YOUU SOO MUCHHHH TITHIIIII!!!!!❤️❤️❤️", btn:"Tithiiii: I LOVE YOUU TOO ❤️", wait:6},
  {scene:7, act:"evening", text:"Our cozy tent home 🏕️", btn:"Next", wait:13},
  {scene:7, act:"evening2", text:"Dhaval: I know you are very tired🫠, let's sleep.... GOOD NIGHT MY LOVE ❤️❤️❤️", btn:"Tithiiii: GOOD NIGHT BABBYYY ❤️", wait:1},
  {scene:7, act:"sleep", text:"Sweet dreams 🌙", btn:"Next", wait:10},
  {scene:7, act:"morning", text:"", btn:"GOOD MORNING BABBYY!!❤️", wait:10},
  {scene:7, act:"wake", text:"Tithiiii: GOOD MORNING BABBYYY!!!! ❤️", btn:"Next", wait:3},
  {scene:7, act:"sit", text:"Dhaval: GOOD MORNING SWEETHEART ❤️", btn:"Next", wait:2},
  {scene:7, act:"hug", text:"Dhaval: This was the BEST DAY of my entire lifeee! 🥹❤️ And I'm genuinely glad that I got to spend this precious time with youuu! 🫶✨❤️.... I LOVEE YOUU BABBBYYY!!!!❤️❤️❤️", btn:"Next", wait:2},
  {scene:7, act:"gift", text:"Dhaval: Babbyy i got something for youu❤️, a special gift🎁", btn:"Open the letter 💌", wait:2},
  {scene:7, act:"hug", letter:true, text:"", btn:"", wait:999}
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
  const cyl=(p,a,b,h,c,x,y,z)=>add(p,new THREE.CylinderGeometry(a,b,h,12),c,x,y,z);
  box(g,80,1,30,0xd2a86e,0,-.5,10);box(g,80,.1,1.6,0xa98252,0,-.03,-4.3);
  for(let i=0;i<260;i++)ball(g,.03+Math.random()*.05,i%9?0xb98f5a:0xfff1dc,Math.random()*30-15,0,Math.random()*18-4);
  const foams=[0,1,2].map(n=>{const q=new THREE.PlaneGeometry(80,.7-n*.15,160,1);q.rotateX(-Math.PI/2);const m=add(g,q,0xffffff,0,.05,-5);m.material.transparent=true;m.base=Float32Array.from(q.attributes.position.array);return m});
  [[-7,-2,1],[-9.5,4,-1],[7.5,-1,-1],[10,5,1],[-5,-4,1]].forEach(([x,z,d])=>{let px=x,py=0;
    for(let i=0;i<9;i++){const a=d*i*.045;cyl(g,.2-i*.008,.25-i*.008,.7,i%2?0x8b6339:0x75512e,px,py+.33,z).rotation.z=-a;px+=Math.sin(a)*.62;py+=Math.cos(a)*.62}
    for(let f=0;f<9;f++){const fr=group(g);fr.position.set(px,py+.1,z);fr.rotation.y=f*.7;let q=fr;
      for(let k=0;k<5;k++){const seg=group(q);seg.position.x=k?.6:0;seg.rotation.z=k?-.24:.45;box(seg,.62,.05,.1,0x4d6b25,.3,0,0);
        [-1,1].forEach(w=>box(seg,.22,.02,.7-k*.11,f%2?0x2e8b3d:0x3fa34a,.3,-.06,w*(.36-k*.05)).rotation.y=w*.5);q=seg}}
    for(let c=0;c<5;c++)ball(g,.24,c%2?0x6f8f2a:0x7a4f24,px+Math.sin(c*1.26)*.3,py-.2,z+Math.cos(c*1.26)*.3)});
  // beach toys
  [0xe63946,0xffffff,0x1d7fd1,0xffd23f].forEach((c,i)=>add(g,new THREE.SphereGeometry(.5,8,12,i*1.57,1.57),c,4,.5,3));
  cyl(g,.3,.22,.45,0xff5d8f,-4,.22,4);box(g,.08,.8,.08,0x2a9d8f,-3.5,.3,4.2).rotation.z=.7;box(g,.25,.3,.05,0x2a9d8f,-3.2,.08,4.2);
  add(g,new THREE.TorusGeometry(.6,.2,10,20),0xff7b00,4.8,.2,0).rotation.x=1.57;
  cyl(g,.06,.06,3,0xffffff,-4.5,1.5,0);cone(g,1.8,.7,0xe63946,-4.5,3.2,0,8);box(g,1.2,.05,2,0x48cae4,-4.5,.04,1);
  [[2,5],[-1.5,6]].forEach(([x,z])=>cone(g,.3,.08,0xff8a5b,x,.05,z,5));
  const dolphins=[0,1,2].map(i=>{const d=group(g);ball(d,.7,0x5f7f99,0,0,0).scale.set(2,.7,.7);ball(d,.55,0xdbe7ee,.15,-.15,0).scale.set(2,.55,.65);
    cone(d,.3,.8,0x5f7f99,1.6,-.05,0).rotation.z=-1.57;cone(d,.3,.7,0x4d6b84,-.1,.6,0).rotation.z=.6;box(d,.5,.08,1.1,0x4d6b84,-1.5,0,0);d.scale.setScalar(1.3);return d});
  const sl=sleigh(g);riders(sl);const seated=sl.children.slice(-2);
  const him=boy(g),her=girl(g),pair=[him,her];
  const splash=[];for(let i=0;i<40;i++)splash.push(ball(g,.09,0xffffff,0,-3,0));
  // sand home
  const sand=0xc4985c,dark=0x9a7240,lines=[];
  [[0,-1.2,3,.08],[1.5,0,.08,2.4],[0,1.2,3,.08],[-1.5,0,.08,2.4],[0,0,.08,2.4],[.7,.3,1.5,.08]].forEach(([x,z,w,d])=>lines.push(box(g,w,.03,d,0x6e4f2a,x,.03,1+z)));
  const home=group(g);home.position.z=1;
  box(home,2.4,1.3,1.6,sand,0,.65,0);cone(home,1.8,1,dark,0,1.8,0,4).rotation.y=.785;
  [-1.4,1.4].forEach(x=>{cyl(home,.42,.5,2,sand,x,1,.6);cone(home,.55,.8,dark,x,2.4,.6)});
  box(home,.5,.75,.1,0x6e4f2a,0,.38,.83);[-.7,.7].forEach(x=>box(home,.35,.35,.1,0x6e4f2a,x,.8,.83));
  box(home,.05,.8,.05,0x6e4f2a,0,2.6,0);box(home,.6,.35,.04,0xff4d6d,.3,2.8,0);
  for(let i=0;i<9;i++)ball(home,.09,i%2?0xffffff:0xff8fab,i*.4-1.6,.08,1.35);
  const shovel=box(g,.1,1,.1,0x2a9d8f,0,-3,0),pile=cone(g,.8,.7,sand,-3,.3,2);
  const clamp=v=>Math.min(Math.max(v,0),1);
  return (t,dt)=>{time+=dt;ocean.wave(time);const act=STORY[step].act;scenes[6].dist=act==='land'||act==='leave'?13:10;
    foams.forEach((f,n)=>{const a=f.geometry.attributes.position,c=(time*.22+n/3)%1;f.material.opacity=Math.sin(c*3.14);
      for(let i=0;i<a.count;i++){const x=f.base[i*3];a.setZ(i,f.base[i*3+2]-2+c*3+Math.sin(x*.4+n*2+time*.6)*.45+Math.sin(x*1.3+n)*.15)}a.needsUpdate=true});
    dolphins.forEach((d,i)=>{const c=(time+i*.7)%8,q=c/2.2;d.visible=q<1;d.position.set(-9+i*4+q*7,-2+Math.sin(q*3.14)*5,-28-i*3);d.rotation.z=Math.cos(q*3.14)*1.1});
    const k=act==='land'?1-Math.pow(1-clamp(t/7),3):1,away=act==='leave'?Math.max(t-1,0):0;
    sl.visible=(act==='land'||act==='talk'||act==='leave')&&away<6;sl.position.set(-14+11*k+away*away*.7,10*(1-k)+away*away*.45,1);sl.rotation.z=Math.min(away*.1,.3);
    if((act==='land'&&t<7)||away)gallop(sl,time);seated.forEach(r=>r.visible=act==='land');
    pair.forEach((q,n)=>{q.visible=act!=='land';q.rotation.set(0,n?-.5:.5,0);q.position.set(n?1:-.2,0,3);q.legs.forEach(l=>l.rotation.x=0);q.arms.forEach((a,m)=>a.rotation.set(0,0,(m?1:-1)*.4))});
    splash.forEach(b=>b.visible=false);shovel.visible=pile.visible=false;home.visible=false;lines.forEach(l=>l.visible=false);
    if(act==='swim'){const run=clamp(t/3),dive=clamp((t-3)/1.2);
      pair.forEach((q,n)=>{const side=n?1:-1,a=time*.9+n*3.14,swim=dive>=1;
        q.position.set(swim?Math.cos(a)*1.6:side,swim?-1.05+Math.sin(time*4+n)*.15:Math.sin(dive*3.14)*2-dive*1.1+(run<1?Math.abs(Math.sin(t*9))*.2:0),swim?-8+Math.sin(a):3-run*9-dive*2);
        q.rotation.set(Math.sin(dive*3.14)*-1.6,swim?-side*.9:3.14,0);
        q.legs.forEach((l,m)=>l.rotation.x=run<1?Math.sin(t*9+m*3.14)*.8:0);
        if(swim)q.arms.forEach((arm,m)=>arm.rotation.z=(m?1:-1)*(1.8+Math.sin(time*7+m*3+n)*.8))});
      if(dive>=1)splash.forEach((b,i)=>{const c=(time*1.3+i*.137)%1,a=i*2.4;b.visible=true;b.position.set(Math.cos(a)*(1+c*1.8),-.4+Math.sin(c*3.14)*1.4,-8+Math.sin(a)*c*2)})}
    if(act==='build'){const draw=clamp((t-1)/4),rise=clamp((t-6)/6),done=t>13;
      lines.forEach((l,i)=>l.visible=rise<.3&&draw*6>i);home.visible=rise>0;home.scale.set(1,Math.max(rise,.01),1);
      him.position.set(-2.6,done?Math.abs(Math.sin(time*6))*.4:-.25,2.2);her.position.set(done?2.6:2-Math.sin(t*1.5)*.5,done?Math.abs(Math.sin(time*6+1.5))*.4:-.2,2.4);
      him.rotation.y=done?.3:1;her.rotation.y=done?-.3:-1;
      if(!done){const swing=Math.sin(time*6);him.rotation.x=.25+swing*.12;her.rotation.x=.3;him.arms[1].rotation.x=-1+swing*.6;her.arms[0].rotation.x=-1+Math.sin(time*9)*.25;
        shovel.visible=pile.visible=true;shovel.position.set(-1.8,.5+swing*.25,2.5);shovel.rotation.z=.6+swing*.4;pile.position.set(-3.8,.3,2.4);pile.scale.setScalar(.4+clamp(t/6));
        splash.slice(0,14).forEach((b,i)=>{const c=(time+i/14)%1;b.visible=true;b.material.color.set(sand);b.position.set(-1.9-c*1.8,.2+Math.sin(c*3.14)*1.2,2.4+Math.sin(i)*.2)})}
      else pair.forEach(q=>q.arms.forEach((a,m)=>a.rotation.z=(m?1:-1)*2.5));
      if(STORY[step].text===''){const line=t<6?"Dhaval digs the sand while Tithiiii draws our home... ✏️":t<13?"Building our home together... 🏰":"Our beautiful home ❤️";if($('cap').textContent!==line)$('cap').textContent=line}}
    const eve=act==='sunset';ocean.material.color.set(eve?0x9a4a6a:0x138fd1);ocean.material.emissive.set(eve?0x3a1408:0);
    if(eve){if(t<.1){yaw=0;pitch=.2}home.visible=true;home.scale.set(1,1,1);home.position.x=-5;
      pair.forEach((q,n)=>{q.position.set(n?2.3:-2.3,.45,3);q.rotation.set(0,0,n?1.57:-1.57);q.arms[n?1:0].rotation.z=(n?1:-1)*(1.6+Math.sin(time)*.1)})}else home.position.x=0;
    if(act!=='build')splash.forEach(b=>b.material.color.set(0xffffff));
  }});
// tent home
make(10,g=>{
  const cyl=(a,b,h,c,x,y,z)=>add(g,new THREE.CylinderGeometry(a,b,h,16),c,x,y,z);
  const flat=(geo,c,x,y,z,o=g)=>{const m=add(o,geo,c,x,y,z);m.material=new THREE.MeshBasicMaterial({color:c,fog:false});return m};
  box(g,12,.2,11,0x8a5a3a,0,-.1,0);cyl(2.6,2.6,.04,0xb8485a,0,.03,1);
  const wall=(w,h,x,y,z,ry,rz)=>{const m=add(g,new THREE.PlaneGeometry(w,h),0xe8d3ae,x,y,z);m.rotation.order='YXZ';m.rotation.set(0,ry,rz)};
  wall(13,8,0,4,-5,0,0);wall(11,8.4,-5.3,3.9,0,1.57,0);wall(11,8.4,5.3,3.9,0,-1.57,0);
  // doorway view
  const view=flat(new THREE.PlaneGeometry(3.4,4.2),0xff8a50,-.6,2.1,-4.96),sunD=flat(new THREE.CircleGeometry(.45,24),0xffd050,-1.2,2,-4.94),moonD=flat(new THREE.CircleGeometry(.4,24),0xf4f2de,.2,0,-4.93);
  flat(new THREE.PlaneGeometry(3.4,1.1),0x274a78,-.6,.55,-4.92);
  [-1,1].forEach(k=>cone(g,.45,4.6,0xc9785a,-.6+k*1.9,2.3,-4.8,8));
  // bathroom door
  box(g,1.5,3.2,.12,0x6b4226,3,1.6,-4.9);ball(g,.09,0xf2c14e,2.5,1.6,-4.8);box(g,.6,.3,.05,0xffffff,3,2.7,-4.82);
  // living corner
  box(g,1.2,.6,2.6,0x3f7a6a,-4.2,.5,-1.5);box(g,.35,1.2,2.6,0x356857,-4.75,1,-1.5);[-2.3,-.7].forEach(z=>box(g,.4,.45,.6,0xf2c14e,-4.4,1.05,z));cyl(.6,.6,.12,0x6b4226,-2.8,.6,-1.5);cyl(.1,.2,.6,0x6b4226,-2.8,.3,-1.5);
  // bed
  box(g,3,.6,3.8,0x6b4226,2.4,.35,.6);box(g,2.8,.3,3.6,0xfff6ea,2.4,.8,.6);box(g,3,1.6,.25,0x55331d,2.4,.9,-1.35);
  [1.75,3.05].forEach(x=>box(g,1,.22,.6,0xffffff,x,1.02,-.8));
  const blanket=box(g,2.9,.35,2,0xd65a72,2.4,1.15,1.4);
  // lanterns and chandelier
  [[-4,-4],[4.4,2.8],[-3.5,2.8]].forEach(([x,z])=>{flat(new THREE.CylinderGeometry(.22,.22,.5,10),0xffb648,x,.35,z);cone(g,.35,.3,0x3a2416,x,.75,z,8)});
  box(g,.04,2,.04,0x3a2416,0,6,-1);add(g,new THREE.TorusGeometry(.9,.06,8,32),0xd9a441,0,5,-1).rotation.x=1.57;
  for(let k=0;k<10;k++){const a=k*.628;flat(new THREE.SphereGeometry(.12,10,8),0xffe29a,Math.cos(a)*.9,5.15,-1+Math.sin(a)*.9);ball(g,.06,0xdff6ff,Math.cos(a)*.9,4.7,-1+Math.sin(a)*.9)}
  const warm=new THREE.PointLight(0xffab4a,1.1,16);warm.position.set(0,4.5,0);g.add(warm);
  const him=boy(g),her=girl(g),pair=[him,her];pair.forEach(q=>q.rotation.order='YXZ');
  const hearts=[0,1,2,3,4].map(()=>ball(g,.1,0xff4d79,0,0,0));
  const clamp=v=>Math.min(Math.max(v,0),1),C=c=>new THREE.Color(c);
  return t=>{const act=STORY[step].act;
    const night=act==='evening'?clamp((t-2)/9):act==='morning'?1-clamp((t-1)/7):act==='evening2'||act==='sleep'?1:0;
    const morning=['morning','wake','sit','hug','gift'].includes(act);
    view.material.color.copy(C(morning?0x9fdcff:0xff8a50)).lerp(C(0x0b1640),night);
    sunD.position.y=2.4-night*2.6;moonD.position.y=night*3.2;sunD.visible=sunD.position.y>1.2;moonD.visible=moonD.position.y>1.3;
    warm.intensity=.5+night*.7;
    if(t<.1){yaw=.15;pitch=.25}
    if(act==='sleep'){yaw=t*.628;pitch=.9}
    hearts.forEach(h=>h.visible=false);
    pair.forEach((q,n)=>{q.legs.forEach(l=>l.visible=true);q.arms.forEach((a,m)=>a.rotation.set(0,0,(m?1:-1)*.4))});
    if(act.startsWith('evening')){const kiss=Math.max(Math.sin(t*1.4),0);
      pair.forEach((q,n)=>{q.position.set(n?.25:-1.25,0,1.2);q.rotation.set(n?0:kiss*.45,n?-1.57:1.57,0);q.arms[n?1:0].rotation.set(-1.4-(n?kiss*.3:0),0,0)});
      hearts.forEach((h,i)=>{h.visible=kiss>.3;h.position.set(-.5+Math.sin(i*2)*.4,2+(t*.8+i*.3)%1.5,1.2)})}
    else{const lying=act==='sleep'||act==='morning',up=act==='wake'?clamp((t-1)/1.5):lying?0:1;
      pair.forEach((q,n)=>{const girlUp=n&&(act==='wake'||(act==='morning'&&t>8)),sit=girlUp?1:up;
        q.position.set(n?2.85:1.95,1.05-sit*.45,1.2-sit*.6);q.rotation.set(-1.57*(1-sit),n?-.25*(act==='morning'?sit*3:1):.25,0);
        q.legs.forEach(l=>l.visible=false);
        if(lying&&!girlUp)q.arms[n?0:1].rotation.set(-1.2,0,n?-.9:.9)});
      if(act==='wake'&&t<2){her.arms[0].rotation.set(-1.2,0,-1+Math.sin(t*12)*.3)}
      if(act==='hug'){him.position.x=2.15;her.position.x=2.65;him.rotation.y=1.2;her.rotation.y=-1.2;pair.forEach(q=>q.arms.forEach(a=>a.rotation.x=-1.4));
        hearts.forEach((h,i)=>{h.visible=true;h.position.set(2.4+Math.sin(i*2)*.6,2.4+(t*.7+i*.3)%1.8,.8)})}}
    blanket.visible=true;
    if(act==='morning'){const line=t<8?"The night turns into morning... 🌅":"Tithiiii wakes up and looks at Dhaval 🥰";if($('cap').textContent!==line)$('cap').textContent=line}
  }});
const sunBall=new THREE.Mesh(new THREE.SphereGeometry(4,24,24),new THREE.MeshBasicMaterial({color:0xffe066,fog:false}));scene.add(sunBall);
const night=new THREE.Color(0x2b4080),noon=new THREE.Color(0xbfe6ff);
function sky(d){dome.material.uniforms.d.value=d;scene.fog.color.copy(night).lerp(noon,d);
  stars.visible=moon.visible=glow.visible=d<.5;aurora.forEach(m=>{m.material.opacity=.6*(1-d);m.visible=d<1});
  sunBall.visible=d>0;sunBall.position.set(10,8+18*d,-75);sun.intensity=.6+.4*d;lamp.visible=d<.5;
  const e=cur===6&&STORY[step].act==='sunset';dome.material.uniforms.e.value=e?1:0;sunBall.material.color.set(e?0xffa040:0xffe066);sun.color.set(e?0xff9a55:0xfff2d0);
  if(e){scene.fog.color.set(0xd9705a);stars.visible=moon.visible=glow.visible=false;aurora.forEach(m=>m.visible=false);sunBall.visible=true;sunBall.position.set(-3,Math.max(9-t*.4,1.5),-75)}}

// soft moonlight shadows
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.001;
Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18});
scenes.forEach(sc=>sc.g.traverse(o=>{if(o.isMesh&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}}));

// gradient sky
const dome=new THREE.Mesh(new THREE.SphereGeometry(200,32,16),new THREE.ShaderMaterial({uniforms:{d:{value:0},e:{value:0}},side:THREE.BackSide,depthWrite:false,
  vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform float d;uniform float e;varying float h;void main(){vec3 low=vec3(.17,.25,.50),mid=vec3(.05,.09,.27),top=vec3(.01,.02,.09);vec3 c=mix(low,mid,smoothstep(-.05,.3,h));c=mix(c,top,smoothstep(.3,.8,h));vec3 sunny=mix(vec3(.75,.9,1.),vec3(.2,.55,.95),smoothstep(0.,.5,h));vec3 dusk=mix(vec3(1.,.55,.25),mix(vec3(.85,.3,.45),vec3(.2,.12,.4),smoothstep(.12,.55,h)),smoothstep(0.,.18,h));gl_FragColor=vec4(mix(mix(c,sunny,d),dusk,e),1.);}'}));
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
  t=0; if(s.letter) letter();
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
  scenes[cur].tick(t,dt);sky(cur===5?scenes[5].tick.day||0:cur===6&&STORY[step].act!=='sunset'?1:0);
  if(!$('btns').firstChild&&t>(STORY[step].wait||.5))buttons();
  const r=scenes[cur].dist*zoom*Math.max(1,.75/cam.aspect)*(1+.5*Math.exp(-age*1.3));
  cam.position.set(Math.sin(yaw+Math.sin(age*.2)*.18)*Math.cos(pitch)*r,1.5+Math.sin(pitch)*r,Math.cos(yaw+Math.sin(age*.2)*.18)*Math.cos(pitch)*r);
  const up=scenes[cur].tick.y||0;cam.position.y+=up*.6;cam.lookAt(0,1.5+up*.6,0);ren.render(scene,cam);
})();

// ===== SANTA'S OPENING TALK (edit the words between the ` marks) =====
const INTRO = [
  {text:`MERRY CHRISTMAS TITHII!!! , Ohhh sorry I meann Princess.... ,,, Princess TITHIII!!!❤️🥰 ... that's what he called youu.... PRINCESS!!`, btn:"Merry Christmas SANTA🎅!!"},
  {text:`Merry Christmas!!!🎄❤️ ... Well, YOU do look like a PRINCESS!!! A very beautiful and CUTE princess🫶❤️. I thought Dhaval called you Princess out of love and affection for youuu! ❤️ ... BUT YOU REALLLYY DO LOOK LIKE A PRINCESS!!!!❤️👸`, btn:"Next"},
  {text:`Now i can see, why he Loves you so muchh , and Princess Tithii!! i think he really is obsessed with you , and he really LOVES YOUU A LOT!!!❤️❤️❤️`, btn:"Next"},
  {text:`Anywaysss, Dhavalll requested something from me... I mean, YOUR DHAVALLL ❤️ requested my sleigh! 🛷🦌 for youuu...

At first, I didn't agree to his request, but after seeing his true determination and how much he loves youuu🫶, I finally agreed!!!!

Sooo, PRINCESS TITHIII!!! Would you like to come to my place, which people believe to be my home... THE NORTH POLEEEEE!!! 🎅❄️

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

// ===== THE LETTER (edit the words here) =====
const LETTER = `My dearest Babbbyyyy!!!! MY PRINCESS, MY LOVEEE!!!! ❤️❤️❤️
MERRRYYYY CHRISTMASSSS, MY LOVE!!! 🎅🏻🎄❤️
Youuu knowww, this time I don't want any Christmas presents or gifts because I already have YOUUU in my lifeee!!! 🥹❤️ And honestly, no gift in this entire world could ever compare to you. You are the biggest blessing, the most beautiful part of my life, and my favourite person in this whole wide world..... MY EVERYTHINGGGG!!! ❤️
Thank youuu so much for making me feel loved, understood and cared for. 🫶🏻✨ Thank you for laughing with me, entertaining my childish side, likee with my silly things and making even the most ordinary moments feel special. Sometimes I wonder if you even realise how much happiness your little things bring into my life.🥰🥰
I genuinely LOVE seeing you happy. Like, genuinely happy😊 When you laugh, when you feel loved because of something I have done, or when I do something stupid to keep that beautiful smile on your face, there is this unexplainable happiness inside me. It's like seeing you happy makes my entire day better.

Sometimes I just sit and think about our 9th class days. 🥹
That little classroom, where I first met you. Who would have thought that a simple Hiii and Good Morning would eventually turn into this beautiful journey? From those initial conversations to becoming such an important part of each others lives, from knowing you as just another person to calling you MY LOVE OF MY LIFE🧬 MY GIRLFRIEND, MY PRINCESS and MY WHOLE WORLD🌎❤️
Agar kisi ne muje kaha thaa tera and Tithii kaa ye sab hogaa , I would have not believed them at that point... BUTTTTT here we areee🥰🥰🥰.....

And you know whattt? I still LOVE those little things I do for you.
Like waking you up every morning just because I want to hear your voice. <3 ,, even when I have slept just an hour before, pata nahi kaise, I still wake up just to call you and wake you up 😂❤️ I don't even have a proper explanation for it. Pata nahi, bas mann karta hai. Hearing your voice, talking to you for those few minutes, and knowing that I've started my day with you just feels right.
Even when I'm exhausted, sleepy or completely drained, I somehow still find myself texting you, checking on you or helping you out with whatever you need. Not because I have to, but because I WANT TO. Because even on my busiest days, you're someone I naturally make time for. And honestly, I never want you to feel like you're alone when you have me by your side. ❤️
I LOVEEE YOU SOOO MUCHHH, MY GIRLLLL!!! 🥹❤️
Like Mujee nhii chaiyee giftsss wageraa. I just want US. I want to build many more little homes with you, just like we did earlier in this website 😋🏡❤️ I want to chase more sunsets just like we didd<3 ❤️, explore different cities, visit new cafés and restaurants, take random pictures justt likee wee diddd<3💗 , Sleeping next to youuu [ PLEASE GODD] waking up beside youuu and specially byy YOUUUU ( AHHHH!!!!!🧿🧿), annoying you, making you laugh, stealing your attention and , laugh over the smallest things and have those long conversations where we forget about everything else. ... FAVVV

THISS IS HOW I WANNA SPENDD MY... EVERYYYYDAYYYY 🥹❤️

I hope I make you feel as loved, special and precious... And I hope that whenever you look back at us, you feel that you have been genuinely loved, cared for and appreciated. Because you deserve all of that and so much more. ❤️🧿
I LOVE YOUUU, MY PRINCESS!!!❤️❤️❤️

Today, tomorrow, on Christmas, on every ordinary Monday, on every difficult day and on all the beautiful days waiting for us.
TODAY AND ALWAYS. ❤️❤️❤️
Merry Christmas once again, my babyyyy!!! 🎅🏻🎄
YOURS,
DHAVALLLLLL ❤️`;
const font=document.createElement('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&display=swap';document.head.append(font);
css.textContent+=`#letter{position:fixed;inset:0;z-index:30;overflow-y:auto;background:#3a1420ee;padding:16px}
#paper{max-width:480px;margin:auto;background:#fff8e8;color:#4a2030;border-radius:14px;padding:20px 14px;font:1.45rem/1.5 'Dancing Script',cursive;text-align:center}
.pic{width:42%;background:#fff;padding:6px 6px 18px;box-shadow:0 4px 12px #0004;margin-bottom:14px}.pic img{width:100%;display:block}
.l{float:left;transform:rotate(-7deg);margin-right:10px}.r{float:right;transform:rotate(7deg);margin-left:10px}`;
function letter(){
  const bg=document.createElement('div');bg.id='letter';
  const paper=document.createElement('div');paper.id='paper';bg.append(paper);
  const lines=LETTER.split('\n').filter(x=>x.trim());
  const spots=[0,1,3,5,7,9,11,13,15,18];
  lines.forEach((line,i)=>{const n=spots.indexOf(i);
    if(n>=0){const d=document.createElement('div');d.className='pic '+(n%2?'r':'l');d.innerHTML=`<img src="photo${n+2}.jpeg" alt="photo${n+2}">`;paper.append(d)}
    const p=document.createElement('p');p.textContent=line;paper.append(p)});
  const b=document.createElement('button');b.textContent='The End ❤️';b.style.clear='both';
  b.onclick=()=>{bg.remove();intro(0)};paper.append(b);
  document.body.append(bg);
}
css.textContent+=`#paper{font-size:1.25rem;padding:20px 14px}#paper p{margin:0 0 14px}.pic{width:40%}.l{clear:left}.r{clear:right}`;

// sunset: Dhaval draws a heart, seen from a drone view (wait, draw, "For youu", then drone)
{const g=scenes[6].g,[him,her]=g.children.filter(o=>o.legs),art=group(g),dots=[],base=scenes[6].tick;
for(let i=0;i<90;i++){const a=i/90*6.283;dots.push(ball(art,.08,0x6e4520,.15*16*Math.sin(a)**3,.05,1.5-.15*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))))}
const names=new THREE.Mesh(new THREE.PlaneGeometry(3.4,.85),new THREE.MeshBasicMaterial({transparent:true,map:tex(512,x=>{x.fillStyle='#4a2a10';x.font='bold 60px cursive';x.textAlign='center';x.scale(1,4);x.fillText('Tithii ♥ Dhaval',256,82)})}));
names.rotation.x=-1.57;names.position.set(0,.07,1.4);art.add(names);
const s=STORY.find(x=>x.act==='sunset'),words=s.text;s.wait=20;
scenes[6].tick=(t,dt)=>{base(t,dt);art.visible=STORY[step].act==='sunset';if(!art.visible)return;
  const n=Math.min(Math.max((t-5)/7,0),1),a=n*6.283;
  dots.forEach((d,i)=>d.visible=i<n*90);names.visible=t>11.5;
  if(t>5){him.position.set(n<1?2.6*Math.sin(a)**3:-2.8,0,n<1?1.5-2.4*Math.cos(a):2);him.rotation.set(n<1?.4:0,n<1?a:.8,0);him.arms[1].rotation.set(n<1?-.9:0,0,.4)}
  if(t>7.5){her.position.set(2.9,0,2.6);her.rotation.set(0,-.8,0)}
  const up=Math.min(Math.max((t-15)/3,0),1);pitch=.3+up*.9;yaw=up*Math.sin((t-15)*.3)*.5;scenes[6].dist=12;
  const line=t<5?"Watching the sunset together... 🌅":t<12?"Dhaval is drawing something in the sand... ✏️":t<15?"Dhaval: For youu ❤️":t<19?"❤️":words;if($('cap').textContent!==line)$('cap').textContent=line}}
