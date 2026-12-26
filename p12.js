function hungryFish(){const[c,g]=canvas();c.height=480;const TAU=Math.PI*2;
const K=[[11,'#dbe9f4','#7d9cb8','سردين'],[16,'#ffa040','#e85d00','المهرج'],[22,'#5ab0ff','#1546b8','الجرّاح'],[29,'#ffe9a0','#c99a20','المنفوخ'],[37,'#9fb6c9','#2d4a66','التونة'],[47,'#c9a6ff','#5a2ca0','أبو سيف'],[60,'#c3ccd4','#566573','القرش'],[76,'#7fa8d8','#1f3864','الحوت']];
const need=[0,6,16,32,55,85,125,180];let me={x:180,y:240,t:1,d:1,m:0},tx=180,ty=240,a=[],fx=[],pts=0,time=0,spawn=0,safe=2500,combo=0,last=0,cyc=0,sc=1,banner=0,bangText='';
c.onpointerdown=c.onpointermove=e=>{const[x,y]=pos(c,e);tx=x;ty=y*480/360};
const shape=(f,p)=>{g.fillStyle=f;g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length;i+=2)g.quadraticCurveTo(...p[i],...p[i+1]);g.fill()};
const dot=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
function fish(t,x,y,d,mouth,ph,hero){const[r,l,dk]=K[t],h=r*[.45,.65,.8,.85,.55,.42,.5,.55][t],w=Math.sin(time/110+ph)*r*.22;g.save();g.translate(x,y);g.scale(d*sc,sc);if(hero){g.shadowColor='#fff';g.shadowBlur=14}
shape(dk,[[-r*.8,0],[-r*1.2,-h*.2+w],[-r*1.55,-h*.9+w],[-r*1.2,w],[-r*1.55,h*.9+w],[-r*1.2,h*.2+w],[-r*.8,0]]);
shape(dk,[[-r*.4,-h*.8],[-r*.1,-h*1.55],[r*(t==6?.05:.35),-h*.85]]);
const gr=g.createLinearGradient(0,-h,0,h);gr.addColorStop(0,dk);gr.addColorStop(.55,l);gr.addColorStop(1,'#ffffff');
shape(gr,[[r,0],[r*.6,-h*1.15],[-r*.2,-h],[-r*.7,-h*.7],[-r,0],[-r*.7,h*.7],[-r*.2,h],[r*.6,h*1.15],[r,0]]);g.shadowBlur=0;g.strokeStyle='#0c2438';g.lineWidth=1.2;g.stroke();
g.save();g.clip();if(t==1)[-.55,0,.45].forEach(k=>{rect(g,r*k-r*.11,-h,r*.22,h*2,'#fff')});
if(t==2)shape('#0c1f55',[[-r*.7,0],[-r*.1,-h*1.2],[r*.4,-h*.2],[0,h*.1],[-r*.7,0]]);
if(t==0||t==4)for(let i=0;i<5;i++)rect(g,-r*.6+i*r*.26,-h,2,h*.8,'#0c243855');
if(t>=4)for(let i=0;i<14;i++)dot(Math.cos(i*2.4)*r*.6,-h*.3+Math.sin(i*5)*h*.3,r*.025,'#ffffff55');
g.restore();
if(t==3)for(let i=0;i<14;i++){const an=i/14*TAU;shape('#8a6a10',[[Math.cos(an-.12)*r*.85,Math.sin(an-.12)*h*.95],[Math.cos(an)*r*1.15,Math.sin(an)*h*1.3],[Math.cos(an+.12)*r*.85,Math.sin(an+.12)*h*.95]])}
if(t==5)shape(dk,[[r*.85,-h*.25],[r*1.4,-h*.1],[r*1.95,0],[r*1.4,h*.05],[r*.85,h*.1]]);
if(t>=6){g.strokeStyle=dk;g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.arc(r*.1-i*r*.12,h*.05,h*.4,-.6,.6);g.stroke()}}
shape(dk,[[r*.05,h*.25],[-r*.2,h*.6],[-r*.45,h*1.05+w*.6],[-r*.05,h*.8],[r*.2,h*.35]]);
const o=mouth*h*.45;shape('#4a0d18',[[r*.99,0],[r*.7,-o],[r*.45,h*.12],[r*.7,o+h*.2],[r*.99,0]]);if(t==6&&o>2)for(let i=0;i<4;i++)shape('#fff',[[r*(.6+i*.09),-o*.6],[r*(.64+i*.09),-o*.6+6],[r*(.68+i*.09),-o*.6]]);
const e=Math.max(3,r*.13);dot(r*.55,-h*.35,e,'#fff');dot(r*.58,-h*.35,e*.6,'#08121c');dot(r*.55,-h*.4,e*.22,'#fff');if(t>=4){g.strokeStyle='#08121c';g.lineWidth=2.5;g.beginPath();g.moveTo(r*.4,-h*.65);g.lineTo(r*.72,-h*.48);g.stroke()}g.restore()}
const burst=(x,y,col,n)=>{for(let i=0;i<n;i++)fx.push({x,y,vx:(Math.random()-.5)*.2,vy:(Math.random()-.6)*.2,l:700,c:i%2?col:'#ffffffaa',r:2+rnd(4)})};
loop(dt=>{time+=dt;spawn-=dt;safe-=dt;banner-=dt;
const dx=tx-me.x,dy=ty-me.y,dist=Math.hypot(dx,dy),sp=Math.min(dist,.2*dt);if(dist>2){me.x+=dx/dist*sp;me.y+=dy/dist*sp;if(Math.abs(dx)>4)me.d=Math.sign(dx)}
if(spawn<0&&a.length<10){spawn=520;let t=rnd(Math.min(8,me.t+3));if(Math.random()<.45)t=rnd(me.t+1);const d=Math.random()<.5?1:-1;a.push({t,d,x:d>0?-150:510,y:40+rnd(400),v:(.035+Math.random()*.045)*[.8,1,1.3][L]*(1+cyc*.1),ph:rnd(9)})}
const bg=g.createLinearGradient(0,0,0,480);bg.addColorStop(0,'#3fc6e8');bg.addColorStop(1,'#04233f');g.fillStyle=bg;g.fillRect(0,0,360,480);
for(let i=0;i<4;i++){const x=i*110+Math.sin(time/1800+i)*30;shape('#ffffff12',[[x,0],[x+20,0],[x+40,0],[x,240],[x-30,480],[x-60,480],[x-80,480]])}
for(let i=0;i<9;i++){const x=i*43+10,s=Math.sin(time/600+i)*14;shape(i%2?'#14704a':'#0f5a50',[[x-6,480],[x+s-10,440],[x+s,390-i%3*25],[x+s+8,440],[x+6,480]])}
for(let i=0;i<14;i++){g.strokeStyle='#ffffff55';g.lineWidth=1;g.beginPath();g.arc((i*97)%360+Math.sin(time/500+i)*6,480-(time*(.02+i%3*.01)+i*71)%500,2+i%4,0,TAU);g.stroke()}
const R=K[me.t][0]*sc;let near=false,dead=false;let eaten=false;a=a.filter(o=>{if(eaten)return false;o.x+=o.d*o.v*dt;const y=o.y+Math.sin(time/500+o.ph)*7,r=K[o.t][0]*sc,d=Math.hypot(o.x-me.x,y-me.y),can=o.t<=me.t;if(can&&d<R+r+35)near=true;
if(d<(R+r)*.68){if(can){const k=time-last<1800;combo=k?combo+1:1;last=time;const got=(o.t+1)*(combo>=3?2:1);pts+=got;me.m=1;burst(o.x,y,K[o.t][2],16);fx.push({x:o.x,y,vx:0,vy:-.04,l:800,n:'+'+got});beep(190,.07,'square');later(()=>beep(110,.09,'sawtooth'),60);
if(me.t==7&&pts>=cyc*240+240){cyc++;sc=1+Math.min(cyc,3)*.15;me.t=0;a.length=0;safe=2500;banner=2200;bangText='الجولة '+(cyc+1)+': سمك أكبر!';[523,659,784,1047].forEach((f,i)=>later(()=>beep(f,.18,'triangle'),i*100));eaten=true;return false}if(me.t<7&&pts>=cyc*240+need[me.t+1]){me.t++;banner=1800;bangText='تطورت! صرت '+K[me.t][3];burst(me.x,me.y,'#ffe066',40);[523,659,784].forEach((f,i)=>later(()=>beep(f,.15,'triangle'),i*90))}return false}else if(safe<0)dead=true}
fish(o.t,o.x,y,o.d,o.t>me.t&&d<R+r+30?1:0,o.ph);if(!can&&o.x>0&&o.x<360)txt(g,'⚠',o.x,y-r-4,14);return o.x>-170&&o.x<530});
me.m=Math.max(near?.6:0,me.m-dt/250);if(safe<0||time%200<120)fish(me.t,me.x,me.y,me.d,me.m*Math.abs(Math.sin(time/70)),0,true);
fx=fx.filter(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.n){g.fillStyle='#fff';g.font='800 18px sans-serif';g.fillText(p.n,p.x,p.y)}else dot(p.x,p.y,Math.max(0,p.r*p.l/700),p.c);return p.l>0});
rect(g,10,10,340,14,'#0006');const lo=cyc*240+need[me.t],hiv=cyc*240+(need[me.t+1]??240);rect(g,12,12,336*Math.max(0,Math.min(1,(pts-lo)/(hiv-lo))),10,'#ffd43b');g.fillStyle='#fff';g.font='800 16px sans-serif';g.textAlign='center';g.fillText(K[me.t][3]+' | جولة '+(cyc+1)+' | النقاط '+pts+(combo>=3&&time-last<1800?' | ×2 🔥':''),180,42);if(banner>0){g.font='800 28px sans-serif';g.fillText(bangText,180,120)}
if(dead){burst(me.x,me.y,'#ff6b6b',20);return over('أكلتك سمكة أكبر. نقاطك: '+pts)}});
help('حرّك إصبعك لتسبح. كول الأصغر منك أو قدّك، واهرب من اللي عليه ⚠');say('')}
games.push(['السمكة الجوعانة',hungryFish,svg('<rect width="40" height="40" rx="8" fill="#1c7ed6"/><path d="M10 20L2 11V29Z" fill="#e85d00"/><ellipse cx="22" cy="20" rx="15" ry="10" fill="#ffa040"/><path d="M19 11V29M26 12V28" stroke="#fff" stroke-width="3"/><circle cx="31" cy="17" r="3" fill="#fff"/><circle cx="32" cy="17" r="1.6"/>'),'Hungry fish']);render();
