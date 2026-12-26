function fruitMerge(){const[c,g]=canvas();c.height=615;const TAU=Math.PI*2,LINE=110;
const F=[[13,'#ff8a9a','#d6002f','كرز'],[18,'#ff9a8a','#e8332b','فراولة'],[24,'#c9a0ff','#7030c0','عنب'],[29,'#fff59a','#f2c200','ليمون'],[36,'#ffc070','#f26a00','برتقال'],[44,'#ff8080','#c4141c','تفاح'],[52,'#ffd9c0','#ff8a80','دراق'],[62,'#ffe680','#e59a00','أناناس'],[74,'#d9f7a0','#7cc43c','شمام'],[90,'#6fd45f','#14702a','بطيخ']];
let a=[],fx=[],x=180,nx=rnd(3),cur1=rnd(3),wait=0,score=0,danger=0,time=0,best=0,won=false;try{best=+localStorage.getItem('fm')||0}catch(e){}
const path=p=>{g.beginPath();p.forEach(([X,Y],i)=>i?g.lineTo(X,Y):g.moveTo(X,Y));g.closePath()};
const dot=(X,Y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(X,Y,r,0,TAU);g.fill()};
const leaf=(X,Y,s,an)=>{g.save();g.translate(X,Y);g.rotate(an);g.fillStyle='#3fae3a';g.beginPath();g.ellipse(s/2,0,s/2,s/4,0,0,TAU);g.fill();g.strokeStyle='#1f6b22';g.lineWidth=1;g.beginPath();g.moveTo(0,0);g.lineTo(s*.8,0);g.stroke();g.restore()};
function fruit(t,X,Y,rot=0,s=1){const[r,l,d]=F[t];g.save();g.translate(X,Y);g.scale(s,s);g.rotate(rot);const gr=g.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r*1.05);gr.addColorStop(0,l);gr.addColorStop(1,d);g.fillStyle=gr;g.strokeStyle='#3a1206';g.lineWidth=3;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.stroke();
g.save();g.clip();if(t==1)for(let i=0;i<14;i++)dot(Math.cos(i*2.4)*r*(.3+i%3*.22),Math.sin(i*2.4)*r*(.3+i%3*.22),1.4,'#ffe680');
if(t==2)for(let i=0;i<7;i++)dot(Math.cos(i*.9)*r*.55,Math.sin(i*.9)*r*.55,r*.27,'#ffffff20');
if(t==3||t==4)for(let i=0;i<22;i++)dot(Math.cos(i*2.4)*r*Math.sqrt(i/22),Math.sin(i*2.4)*r*Math.sqrt(i/22),1,'#ffffff55');
if(t==7){g.strokeStyle='#b06a00';g.lineWidth=2;for(let i=-3;i<=3;i++){path([[i*20-r,-r],[i*20+r,r]]);g.stroke();path([[i*20+r,-r],[i*20-r,r]]);g.stroke()}}
if(t==8){g.strokeStyle='#eaffc0';g.lineWidth=2;for(let i=-2;i<=2;i++){g.beginPath();g.ellipse(0,0,Math.abs(i)*r*.38+2,r,0,0,TAU);g.stroke()}}
if(t==9){g.strokeStyle='#0b4d1c';g.lineWidth=9;for(let i=-2;i<=2;i++){g.beginPath();for(let j=-9;j<=9;j++){const Y2=j*r/9,X2=i*r*.42*Math.cos(j/7)+(j%2)*4;j>-9?g.lineTo(X2,Y2):g.moveTo(X2,Y2)}g.stroke()}}g.restore();
if(t==6){g.strokeStyle='#e0605a';g.lineWidth=2;g.beginPath();g.moveTo(0,-r);g.quadraticCurveTo(r*.45,0,0,r*.8);g.stroke()}
if(t==7)for(let i=-2;i<=2;i++)leaf(0,-r+3,r*.55,-Math.PI/2+i*.42);else if(t==1)for(let i=0;i<5;i++)leaf(0,-r+3,r*.6,i*.75+.1);else if(t!=2||1){g.strokeStyle='#6b3a1c';g.lineWidth=3;g.beginPath();g.moveTo(0,-r+2);g.quadraticCurveTo(2,-r-7,8,-r-9);g.stroke();if(t!=3&&t!=9)leaf(2,-r-3,r*.5,-.35)}
g.fillStyle='#ffffff70';g.beginPath();g.ellipse(-r*.45,-r*.45,r*.24,r*.14,-.7,0,TAU);g.fill();
const blink=(time+t*700)%3200<130,e=r*.1+1.2;[-1,1].forEach(k=>{const X2=k*r*.32;if(blink)rect(g,X2-e,r*.05,e*2,2,'#2b120a');else{dot(X2,r*.08,e,'#2b120a');dot(X2-e*.3,r*.08-e*.35,e*.38,'#fff')}dot(k*r*.55,r*.3,e*.9,'#ff5a7a66')});g.strokeStyle='#2b120a';g.lineWidth=1.6;g.beginPath();g.arc(0,r*.22,r*.15,.2,2.9);g.stroke();g.restore()}
const drop=()=>{if(wait>0)return;const r=F[cur1][0];a.push({x:Math.max(r,Math.min(360-r,x)),y:60,vx:0,vy:0,t:cur1,rot:0,age:0,pop:0});cur1=nx;nx=rnd(score>200?5:3);wait=480;beep(320,.08,'sine')};
c.onpointerdown=c.onpointermove=e=>x=pos(c,e)[0];c.onpointerup=e=>{x=pos(c,e)[0];drop()};
const step=dt=>{for(const o of a){o.px=o.x;o.py=o.y;o.vy+=.0016*dt;o.x+=o.vx*dt;o.y+=o.vy*dt}
for(let it=0;it<12;it++){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(p.gone||q.gone)continue;const rp=F[p.t][0],rq=F[q.t][0],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||.1,o=rp+rq+1-d;if(o<=0)continue;
if(p.t==q.t){const X=(p.x+q.x)/2,Y=(p.y+q.y)/2,t=p.t+1;p.gone=q.gone=true;score+=t*(t+1)/2;a.push({x:X,y:Y,px:X,py:Y,vx:0,vy:-.1,t,rot:0,age:500,pop:1});if(t==9)won=true;for(let k=0;k<14+t*2;k++){const an=Math.random()*TAU,v=.05+Math.random()*.2;fx.push({x:X,y:Y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,l:600,c:F[p.t][k%2+1]})}fx.push({x:X,y:Y,vx:0,vy:-.05,l:800,n:'+'+t*(t+1)/2});beep(260+t*75,.18,'triangle');later(()=>beep(390+t*90,.15,'sine'),70);continue}
const nX=dx/d,nY=dy/d,mp=rp*rp,mq=rq*rq,wp=mq/(mp+mq),wq=1-wp;p.x-=nX*o*wp;p.y-=nY*o*wp;q.x+=nX*o*wq;q.y+=nY*o*wq}
for(const o of a){const r=F[o.t][0];o.x=Math.max(r+5,Math.min(355-r,o.x));o.y=Math.min(550-r,o.y)}}
a=a.filter(o=>!o.gone);for(const o of a){o.vx=Math.max(-.5,Math.min(.5,(o.x-o.px)/dt))*.97;o.vy=Math.max(-.5,Math.min(.8,(o.y-o.py)/dt))*.99;o.rot+=o.vx*dt/F[o.t][0];o.age+=dt/4;o.pop=Math.max(0,o.pop-dt/60)}};
loop(dt=>{time+=dt;wait-=dt;for(let k=0;k<4;k++)step(dt/4);
const near=a.some(o=>o.age>900&&o.y-F[o.t][0]<LINE+35),above=a.some(o=>o.age>900&&o.y-F[o.t][0]<LINE);danger=above?danger+dt:0;
const bg=g.createLinearGradient(0,0,0,615);bg.addColorStop(0,'#fff3d6');bg.addColorStop(1,'#ffd9a0');g.fillStyle=bg;g.fillRect(0,0,360,615);
g.setLineDash([10,8]);g.strokeStyle=near?'#e0001b':'#a07850';g.lineWidth=near&&time%500<250?5:3;path([[0,LINE],[360,LINE]]);g.stroke();
if(wait<=0){const r=F[cur1][0],X=Math.max(r,Math.min(360-r,x));g.strokeStyle='#a0785080';g.lineWidth=2;path([[X,60],[X,550]]);g.stroke();fruit(cur1,X,60)}g.setLineDash([]);
a.forEach(o=>fruit(o.t,o.x,o.y,o.rot,1+Math.sin(o.pop*Math.PI)*.08));
fx=fx.filter(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.n){txt(g,p.n,p.x,p.y,22)}else{p.vy+=.0004*dt;dot(p.x,p.y,Math.max(0,p.l/120),p.c)}return p.l>0});
txt(g,score,42,22,30);txt(g,'الأفضل '+Math.max(best,score),56,46,13);txt(g,'التالي',320,14,13);g.save();g.translate(320,40);g.scale(.8,.8);fruit(nx,0,0,0,Math.min(1,20/F[nx][0]));g.restore();
rect(g,0,550,360,65,'#8a5a2b');rect(g,0,558,360,57,'#fff8e6');rect(g,0,LINE,5,445,'#8a5a2b');rect(g,355,LINE,5,445,'#8a5a2b');for(let i=0;i<10;i++)fruit(i,22+i*35,588,0,12/F[i][0]);
if(score>best){try{localStorage.setItem('fm',score)}catch(e){}}if(won){win();say('مبروك! فزت ووصلت البطيخة. نقاطك: '+score);return false}if(danger>2000)return over('خسرت. نقاطك: '+score)});
help('حرّك إصبعك وارفعه لتنزّل الفاكهة. كل فاكهتين متشابهتين بيصيروا أكبر');say('')}
games.push(['دمج الفواكه',fruitMerge,svg('<rect width="40" height="40" rx="8" fill="#ffd9a0"/><circle cx="16" cy="25" r="12" fill="#2f9e44"/><circle cx="29" cy="16" r="8" fill="#f26a00"/><circle cx="14" cy="10" r="5" fill="#d6002f"/><path d="M11 23h2M19 23h2M13 29q3 3 6 0" stroke="#2b120a" stroke-width="2" fill="none"/>'),'Fruit merge']);
