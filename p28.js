{
const dogGame=()=>{const[c,g]=canvas();let pts=[],drawing=false,started=false,time=0,vx=0,vy=0,w=0;const st=S(),bees=[...Array(Math.min(12,2+L*2+st))].map((_,i)=>({x:i%2?350:10,y:10+rnd(150)}));
c.onpointerdown=e=>{if(!started){drawing=true;pts=[pos(c,e)]}};
c.onpointermove=e=>{if(!drawing)return;const p=pos(c,e),q=pts.at(-1),d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d>6){const k=Math.ceil(d/6);for(let i=1;i<=k;i++)pts.push([q[0]+(p[0]-q[0])*i/k,q[1]+(p[1]-q[1])*i/k])}};
c.onpointerup=c.onpointercancel=()=>{if(drawing){drawing=false;started=true;beep(600)}};
help('ارسم قد ما بدك وارفع إصبعك. النحل رح يزيح رسمتك، فخلّيها تحمي الكلب من كل الجهات');
loop(dt=>{g.clearRect(0,0,360,360);rect(g,0,322,360,38,'#2f9e44');txt(g,'🐶',180,298,48);let dead=false;
if(started){time+=dt;const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length,heavy=40+pts.length;
bees.forEach(b=>{const d=Math.hypot(180-b.x,298-b.y)||1,nx=b.x+((180-b.x)/d*.07+(Math.random()-.5)*.14)*dt,ny=b.y+((298-b.y)/d*.07+(Math.random()-.5)*.14)*dt;let near=null,m=14;for(const p of pts){const q=Math.hypot(p[0]-nx,p[1]-ny);if(q<m){m=q;near=p}}
if(near){const ux=(near[0]-b.x),uy=(near[1]-b.y),l=Math.hypot(ux,uy)||1,f=dt*.0022/heavy*20;vx+=ux/l*f;vy+=uy/l*f;w+=((near[0]-cx)*uy-(near[1]-cy)*ux)/l*f/900}else{b.x=nx;b.y=Math.min(ny,315)}if(d<26)dead=true});
const co=Math.cos(w*dt),si=Math.sin(w*dt);pts=pts.map(([x,y])=>[cx+(x-cx)*co-(y-cy)*si+vx*dt,cy+(x-cx)*si+(y-cy)*co+vy*dt]);
const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),sx=Math.max(0,4-Math.min(...xs))+Math.min(0,356-Math.max(...xs)),sy=Math.min(0,318-Math.max(...ys));if(sx||sy){pts=pts.map(([x,y])=>[x+sx,y+sy]);if(sx)vx=0;if(sy)vy=0}
vx*=.9;vy*=.9;w*=.9}
g.lineCap='round';g.lineJoin='round';for(const[width,color]of[[11,'#3b1d6e'],[7,'#9c6ade']]){g.strokeStyle=color;g.lineWidth=width;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}
bees.forEach(b=>txt(g,'🐝',b.x,b.y,24));if(started)say('اصمد: '+Math.max(0,8-time/1000|0));if(dead)return over('خسرت');if(time>8000)return done()})};
const x=games.find(x=>x[0]=='أنقذ الكلب');if(x)x[1]=dogGame;render();
}
