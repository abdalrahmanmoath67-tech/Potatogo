function golf(){const[c,g]=canvas();c.width=720;c.height=960;
const A=6,MAX=40,st=S();const hole={x:(Math.random()-.5)*9,z:Math.min(14+st*2.5,32)},end=hole.z+10;
let ball={x:0,z:0},shots=0,state='aim',pow=0,off=0,vx=0,vz=0,yaw=Math.atan2(hole.x,hole.z),cam={x:0,z:0},drag=null,time=0,swing=0,sink=0,conf=[];
const base=()=>Math.atan2(hole.x-ball.x,hole.z-ball.z);
const view=(x,y,z)=>{const s=Math.sin(yaw),k=Math.cos(yaw),dx=x-cam.x+7*s,dz=z-cam.z+7*k;return[dx*k-dz*s,y,dx*s+dz*k]};
const scr=v=>{const f=800/v[2];return[360+v[0]*f,300+(3.6-v[1])*f,f]};
const poly=(col,pts)=>{const v=pts.map(p=>view(...p)),o=[];v.forEach((a,i)=>{const b=v[(i+1)%v.length],ia=a[2]>1,ib=b[2]>1;if(ia)o.push(a);if(ia!=ib){const t=(1-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,1])}});if(o.length<3)return;g.fillStyle=col;g.beginPath();o.forEach((p,i)=>{const q=scr(p);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.fill()};
const disc=(x,y,z,rx,ry,col)=>{const v=view(x,y,z);if(v[2]<1)return;const[X,Y,f]=scr(v);g.fillStyle=col;g.beginPath();g.ellipse(X,Y,rx*f,ry*f,0,0,7);g.fill()};
const seg=(col,w,a,b)=>{const u=view(...a),v=view(...b);if(u[2]<1||v[2]<1)return;const p=scr(u),q=scr(v);g.strokeStyle=col;g.lineWidth=w*(p[2]+q[2])/2;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()};
const label=(t,x,y,s,col='#fff')=>{g.font='800 '+s+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=7;g.strokeStyle='#14240f';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)};
const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*720/r.width,(e.clientY-r.top)*960/r.height]};
c.onpointerdown=e=>{if(state=='aim'){drag=at(e);pow=0;off=0}};
c.onpointermove=e=>{if(!drag||state!='aim')return;const p=at(e);pow=Math.max(0,Math.min(1,(p[1]-drag[1])/360));off=Math.max(-.7,Math.min(.7,(p[0]-drag[0])*.002))};
c.onpointerup=()=>{if(!drag)return;drag=null;if(state!='aim'||pow<.05){pow=0;return}const v=pow*Math.sqrt(2*A*MAX),a=base()+off;vx=Math.sin(a)*v;vz=Math.cos(a)*v;shots++;swing=300;state='roll';beep(220,.1,'square')};
c.onpointercancel=()=>{drag=null;pow=0};
help('اسحب لتحت لتحدد القوة، ويمين ويسار للاتجاه، وارفع إصبعك لتضرب');
loop(dt=>{const d=dt/1000;time+=d;swing=Math.max(0,swing-dt);
if(state=='roll'){const s=Math.hypot(vx,vz),ns=Math.max(0,s-A*d);if(s){vx*=ns/s;vz*=ns/s}ball.x+=vx*d;ball.z+=vz*d;if(Math.abs(ball.x)>6.7){ball.x=Math.sign(ball.x)*6.7;vx*=-.8;beep(300,.05)}if(ball.z<-5.7||ball.z>end-.3){ball.z=Math.max(-5.7,Math.min(end-.3,ball.z));vz*=-.7;beep(300,.05)}
if(Math.hypot(ball.x-hole.x,ball.z-hole.z)<.65&&ns<[9,7,5.5][L]){state='sink';sink=0;ball={...hole}}else if(!ns){state='aim';pow=0;off=0}}
if(state=='sink'){sink+=dt;if(sink>900){state='done';for(let i=0;i<70;i++)conf.push({x:360,y:420,vx:(Math.random()-.5)*.8,vy:-Math.random()*.9,c:`hsl(${rnd(360)},85%,60%)`});win();say('ربحت! دخلت بـ '+shots+' ضربات')}}
const k=Math.min(1,d*3.2);cam.x+=(ball.x-cam.x)*k;cam.z+=(ball.z-cam.z)*k;if(Math.hypot(hole.x-ball.x,hole.z-ball.z)>.8){let turn=base()-yaw;turn=Math.atan2(Math.sin(turn),Math.cos(turn));yaw+=turn*Math.min(1,d*2.6)}
const sky=g.createLinearGradient(0,0,0,450);sky.addColorStop(0,'#38bdf8');sky.addColorStop(1,'#e0f2fe');g.fillStyle=sky;g.fillRect(0,0,720,960);g.fillStyle='#2f7a3a';g.fillRect(0,330,720,630);
for(let i=0;i<7;i++){const x=((i*170-yaw*500)%1190+1190)%1190-200;g.fillStyle='#4c9a52';g.beginPath();g.ellipse(x,335,130,45+i%3*18,0,Math.PI,7);g.fill()}
for(let z=-6;z<end;z+=2)for(let x=-7;x<7;x+=3.5){poly((Math.round((z+6)/2)+Math.round((x+7)/3.5))%2?'#4cb050':'#5cc45c',[[x,0,z],[x+3.5,0,z],[x+3.5,0,Math.min(end,z+2)],[x,0,Math.min(end,z+2)]])}
const walls=[];for(let z=-6;z<end;z+=2)for(const x of[-7,7])walls.push([x,z,x,Math.min(end,z+2)]);for(let x=-7;x<7;x+=3.5)for(const z of[-6,end])walls.push([x,z,x+3.5,z]);
walls.sort((a,b)=>view((b[0]+b[2])/2,0,(b[1]+b[3])/2)[2]-view((a[0]+a[2])/2,0,(a[1]+a[3])/2)[2]).forEach(([a,b,x,z],i)=>{poly(i%2?'#8b5a2b':'#a16a35',[[a,0,b],[x,0,z],[x,.6,z],[a,.6,b]]);seg('#d9a066',.08,[a,.62,b],[x,.62,z])});
disc(hole.x,0,hole.z,.6,.16,'#0f1f0c');
const dist=pow*pow*MAX,aa=base()+off;if(state=='aim'){const show=L==2?Math.min(dist,5):dist;for(let q=1;q<show;q+=1)disc(ball.x+Math.sin(aa)*q,0,ball.z+Math.cos(aa)*q,.13,.05,'#fff');if(L<2&&pow>.05){const x=ball.x+Math.sin(aa)*dist,z=ball.z+Math.cos(aa)*dist,near=Math.hypot(x-hole.x,z-hole.z)<[2,1.3][L];disc(x,0,z,.75,.22,near?'#22c55ecc':'#fbbf24aa')}}
const wave=Math.sin(time*6)*.15;seg('#f1f5f9',.09,[hole.x,0,hole.z],[hole.x,3.2,hole.z]);const rs=Math.cos(yaw),rz=-Math.sin(yaw);poly('#ef4444',[[hole.x,3.2,hole.z],[hole.x+rs*1.3,2.8+wave,hole.z+rz*1.3],[hole.x,2.4,hole.z]]);
if(state=='aim'||swing){const x=ball.x-rs*1.3,z=ball.z-rz*1.3,sw=swing?-(1-swing/300):pow;seg('#1e3a5f',.28,[x-rs*.3,0,z-rz*.3],[x,1,z]);seg('#1e3a5f',.28,[x+rs*.3,0,z+rz*.3],[x,1,z]);seg('#e8590c',.6,[x,1,z],[x+rs*.15,1.9,z+rz*.15]);disc(x+rs*.2,2.45,z+rz*.2,.36,.36,'#f1c08a');disc(x+rs*.2,2.72,z+rz*.2,.42,.18,'#fff');seg('#e2e8f0',.08,[x+rs*.35,1.6,z+rz*.35],[ball.x-rs*(.2+sw*1.6),.15+Math.abs(sw)*2.4,ball.z-rz*(.2+sw*1.6)])}
if(state!='done'){const drop=state=='sink'?Math.min(1,sink/600):0;disc(ball.x,0,ball.z,.3,.09,'#0004');disc(ball.x,.25-drop*.3,ball.z,.26*(1-drop*.6),.26*(1-drop*.6),'#fff')}
const left=Math.hypot(hole.x-ball.x,hole.z-ball.z);g.fillStyle='#0009';g.fillRect(12,12,696,62);label('حفرة '+st+' | ضربات '+shots+' | بعد العلم '+(state=='done'?0:Math.round(left))+'م',360,44,28);
if(state=='aim'){g.fillStyle='#000a';g.fillRect(60,884,600,44);const need=Math.min(1,Math.sqrt(left/MAX)),col=Math.abs(pow-need)<.04?'#22c55e':pow>need?'#ef4444':'#fbbf24';g.fillStyle=col;g.fillRect(66,890,588*pow,32);g.fillStyle='#fff';g.fillRect(64+588*need,874,8,64);label('القوة '+Math.round(pow*100)+'%',360,848,38,col)}
conf=conf.filter(p=>{p.vy+=.0012*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;g.fillStyle=p.c;g.fillRect(p.x,p.y,10,14);return p.y<970});if(state=='done'){label('🎉 دخلت!',360,200,70,'#ffe066');if(!conf.length)return false}});say('')}
games.push(['ميني غولف',golf,svg('<rect width="40" height="40" rx="8" fill="#38bdf8"/><path d="M0 26H40V32Q40 40 32 40H8Q0 40 0 32Z" fill="#4cb050"/><path d="M24 30V6" stroke="#fff" stroke-width="2"/><path d="M24 6L36 11L24 16Z" fill="#ef4444"/><ellipse cx="24" cy="31" rx="6" ry="2" fill="#14240f"/><circle cx="10" cy="30" r="4" fill="#fff"/>'),'Mini golf']);render();
