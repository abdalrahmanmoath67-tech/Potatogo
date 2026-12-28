{
const toss=()=>{const[c,g]=canvas();c.height=640;let s={power:0,gold:0,coins:0,best:0};try{s=JSON.parse(localStorage.getItem('toss'))||s}catch(e){}
const save=()=>{try{localStorage.setItem('toss',JSON.stringify(s))}catch(e){}};const t_=(a,b)=>en?b:a;
let state='hold',h=0,v=0,x=180,spin=0,combo=0,cam=0,time=0,msg='',ml=0,arm=0,coins=[],top=0;
const P=(pts,f,w=4)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=f;g.fill();g.lineJoin='miter';g.lineWidth=w;g.strokeStyle='#14100c';g.stroke()};
const L_=(a,b,w=4,col='#14100c')=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
const word=(t,X,Y,z,col='#fff')=>{g.font='900 '+z+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#14100c';g.strokeText(t,X,Y);g.fillStyle=col;g.fillText(t,X,Y)};
const INK='#2b1608';
const blob=(x,y,rx,ry,a,b,rot=0)=>{const q=g.createRadialGradient(x-rx*.35,y-ry*.4,Math.min(rx,ry)*.1,x,y,Math.max(rx,ry)*1.15);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);g.fill();g.stroke()};
const limb=(pts,w,col)=>{g.lineCap='round';g.lineJoin='round';for(const[width,color]of[[w+6,INK],[w,col],[w*.3,'#ffffff38']]){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(...pts[0]);g.quadraticCurveTo(...pts[1],...pts[2]);g.stroke()}};
const curve=(a,m,b,w=3,col=INK)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...m,...b);g.stroke()};
const eye=(x,y,r,scared)=>{blob(x,y,r,r*1.15,'#fff','#e8eef7');blob(x+1,y+1,r*.55,r*.6,'#8a5a2b','#2b1608');oval(g,x-r*.15,y-r*.3,r*.22,r*.22,'#fff');curve([x-r,y-r*(scared?1.8:1.3)],[x,y-r*(scared?2.3:2)],[x+r,y-r*(scared?1.6:1.6)],4)};
const spud=(X,Y,a,scared)=>{g.save();g.translate(X,Y);g.rotate(a);const f=scared?Math.sin(time/60)*8:0;
limb([[-12,26],[-22,40],[-20,52+f]],9,'#3a86ff');limb([[12,26],[22,40],[20,52-f]],9,'#3a86ff');blob(-22,55+f,12,7,'#ff6b6b','#b5172c');blob(22,55-f,12,7,'#ff6b6b','#b5172c');
limb([[-24,0],[-42,-6],[-46,-26-f]],8,'#e2a24d');limb([[24,0],[42,-6],[46,-26+f]],8,'#e2a24d');blob(-46,-30-f,8,8,'#ffd9a0','#c9822f');blob(46,-30+f,8,8,'#ffd9a0','#c9822f');
blob(0,-2,31,37,'#ffdf9e','#b9741f');for(const[x,y]of[[-19,14],[17,20],[21,-20],[-8,27]])oval(g,x,y,2.5,2,'#9a5f1c');
curve([0,-37],[-4,-52],[-15,-52],3,'#2f9e44');blob(-13,-52,9,5,'#b2f2bb','#2f9e44',.4);blob(9,-48,10,5,'#b2f2bb','#2f9e44',-.6);
eye(-11,-10,9,scared);eye(12,-10,9,scared);oval(g,-21,5,6,4,'#ff7b7b99');oval(g,22,5,6,4,'#ff7b7b99');
if(scared){blob(1,13,10,11,'#9d2b3f','#4a0d18');oval(g,1,19,6,3,'#ff8fa3')}else{g.fillStyle='#6d1424';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-13,7);g.quadraticCurveTo(1,30,16,7);g.closePath();g.fill();g.stroke();rect(g,-7,7,17,5,'#fff')}g.restore()};
const man=(Y)=>{const up=arm>0?1-Math.abs(arm-130)/130:0;g.save();g.translate(180,Y);oval(g,0,8,74,10,'#0004');
limb([[-24,-52],[-34,-28],[-32,-4]],22,'#33528c');limb([[24,-52],[34,-28],[32,-4]],22,'#33528c');blob(-38,0,24,12,'#a0673a','#4a2a12');blob(38,0,24,12,'#a0673a','#4a2a12');
g.fillStyle=g.createLinearGradient(-60,-140,60,-50);g.fillStyle.addColorStop(0,'#ff8a65');g.fillStyle.addColorStop(1,'#c92a2a');g.strokeStyle=INK;g.lineWidth=3.5;g.beginPath();g.moveTo(-38,-50);g.bezierCurveTo(-52,-88,-80,-134,-48,-148);g.quadraticCurveTo(0,-162,48,-148);g.bezierCurveTo(80,-134,52,-88,38,-50);g.closePath();g.fill();g.stroke();
curve([-34,-122],[-18,-106],[-2,-122],3,'#7a1010');curve([2,-122],[18,-106],[34,-122],3,'#7a1010');curve([0,-120],[2,-94],[0,-62],2,'#7a1010');
rect(g,-40,-62,80,13,'#3b2314');blob(0,-55,11,8,'#ffe066','#c99a20');
for(const k of[-1,1]){const elbow=[k*96,-104-up*40],hand=[k*50,-112-up*78];limb([[k*56,-138],[k*92,-138-up*10],elbow],27,'#e8a849');blob(k*78,-134-up*12,19,16,'#ffd9a0','#c9822f',k*.4);limb([elbow,[k*86,-82-up*60],hand],19,'#e8a849');blob(hand[0],hand[1],15,13,'#ffd9a0','#b9741f');curve([hand[0]-6*k,hand[1]-6],[hand[0],hand[1]],[hand[0]-4*k,hand[1]+7],2)}
blob(0,-182,38,40,'#ffdf9e','#b9741f');eye(-14,-188,8,false);eye(14,-188,8,false);
g.fillStyle='#4a2a12';g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-4,-170);g.bezierCurveTo(-20,-180,-30,-164,-40,-174);g.bezierCurveTo(-34,-152,-12,-154,0,-164);g.bezierCurveTo(12,-154,34,-152,40,-174);g.bezierCurveTo(30,-164,20,-180,4,-170);g.fill();g.stroke();
curve([-11,-153],[0,-143],[11,-153]);blob(0,-174,7,6,'#f3b869','#b9741f');
g.fillStyle='#1d3557';g.beginPath();g.moveTo(-36,-206);g.quadraticCurveTo(-30,-240,4,-238);g.quadraticCurveTo(36,-236,36,-206);g.closePath();g.fill();g.stroke();rect(g,-42,-209,84,9,'#e63946');g.restore()};
const throwIt=q=>{const power=(1.35+s.power*.14)*(1+.13*Math.min(combo,28));v=power*q;state='fly';arm=260;x=180;top=h;beep(250+combo*25,.18,'sawtooth');for(let i=0;i<7;i++)coins.push({x:40+rnd(280),h:h+200+Math.random()*v*v*340})};
c.onpointerdown=e=>{const r=c.getBoundingClientRect(),X=(e.clientX-r.left)*360/r.width,Y=(e.clientY-r.top)*640/r.height;
if(state=='hold'){if(Y>575){const k=X<180?'power':'gold',cost=(k=='power'?30:40)*(s[k]+1);if(s.coins>=cost){s.coins-=cost;s[k]++;save();beep(800,.2,'triangle')}else beep(150,.2);return}combo=0;h=110;throwIt(1);return}
if(state=='fly'&&v<0&&h<330){const d=Math.abs(h-130);if(d<55){combo++;msg=t_('ممتاز!','PERFECT!');ml=700;throwIt(1.08)}else if(d<190){combo++;msg=t_('منيح','GOOD');ml=600;throwIt(.94)}}else if(state=='crash'&&time>900){state='hold';h=0;cam=0;coins=[]}};
help(t_('اكبس لترمي، ولما ينزل قريب من الإيدين اكبس كمان مرة','Tap to toss, tap again as he nears the hands'));
loop(dt=>{time+=dt;ml-=dt;arm-=dt;
if(state=='fly'){v=Math.max(-1.35,v-.0012*dt);h+=v*dt;spin+=dt*.004*(1+combo*.05);top=Math.max(top,h);coins=coins.filter(o=>{if(Math.abs(o.h-h)<40&&Math.abs(o.x-x)<80){s.coins+=1+s.gold;beep(1200,.04,'sine');return false}return o.h>h-700});
if(h<=40&&v<0){h=40;state='crash';time=0;s.best=Math.max(s.best,Math.round(top/10));save();beep(80,.5,'sawtooth')}}
if(state=='hold'){h=110;spin=0}cam=Math.max(0,h-280);const m=h/10,Z=[['#7ad7f0','#fde2b3'],['#3a86ff','#a9def9'],['#ff7b54','#ffd56b'],['#1b1b5c','#6a4c93'],['#07041a','#240046']],z=m<80?0:m<220?1:m<500?2:m<1100?3:4;
const q=g.createLinearGradient(0,0,0,640);q.addColorStop(0,Z[z][0]);q.addColorStop(1,Z[z][1]);g.fillStyle=q;g.fillRect(0,0,360,640);
if(z==0)P([[300,60],[330,40],[350,80],[320,100]],'#ffd43b');if(z==1||z==2)for(let i=0;i<5;i++){const X=(i*113+time*.02)%460-50,Y=(i*157+cam*.6)%700-30;P([[X-44,Y],[X-20,Y-24],[X+2,Y-10],[X+22,Y-30],[X+48,Y]],'#fff',3)}
if(z>=3){for(let i=0;i<45;i++){const X=(i*97)%360,Y=(i*151+cam*.3)%640,r=2+i%3;P([[X,Y-r*2],[X+r,Y],[X,Y+r*2],[X-r,Y]],['#fff','#ffd43b','#9bf6ff'][i%3],0.5)}const Y=(cam*.25)%800-80;P([[270,Y-40],[312,Y-16],[306,Y+32],[262,Y+40],[236,Y]],z==4?'#c77dff':'#adb5bd');if(z==4)L_([220,Y+20],[330,Y-20],7,'#ffd43b')}
const ground=520+cam;if(ground<900){[[0,150,'#e76f51'],[52,220,'#2a9d8f'],[108,120,'#f4a261'],[230,200,'#457b9d'],[292,140,'#e63946']].forEach(([X,H,col],i)=>{P([[X,ground],[X,ground-H],[X+34,ground-H-18-i%2*14],[X+62,ground-H],[X+62,ground]],col,3);for(let y=ground-H+16;y<ground-20;y+=34)P([[X+14,y],[X+32,y-4],[X+30,y+16],[X+14,y+18]],'#ffe8a3',2)});P([[-10,ground],[370,ground],[370,ground+400],[-10,ground+400]],'#6a994e');man(ground)}
coins.forEach(o=>{const Y=520-o.h+cam;if(Y>-20&&Y<660){const w=Math.abs(Math.sin(time/150+o.x))*11+3;P([[o.x,Y-15],[o.x+w,Y],[o.x,Y+15],[o.x-w,Y]],'#ffd43b',3)}});
const Y=520-h+cam;if(state=='crash'){for(let i=0;i<8;i++){const a=i*.8;P([[x,500+cam],[x+Math.cos(a)*90,500+cam+Math.sin(a)*40],[x+Math.cos(a+.3)*40,500+cam+Math.sin(a+.3)*20]],'#ffd43b',3)}spud(x,500+cam,1.9,true)}else spud(x,Y,state=='fly'?spin:0,v<0);
if(state=='fly'&&v<0&&h<330){const d=Math.abs(h-130),col=d<55?'#38d94b':'#ffd43b';g.strokeStyle=col;g.lineWidth=6;g.strokeRect(120,520+cam-190,120,110);word(t_('اكبس!','TAP!'),180,520+cam-215,30,col)}
word(Math.max(0,Math.round(m-4))+' m',180,44,44);word('◆ '+s.coins,54,90,22,'#ffd43b');word(t_('أعلى ','Best ')+s.best+' m',290,90,18);if(combo>1&&state=='fly')word('x'+combo,310,140,34,'#ff6b6b');if(ml>0)word(msg,180,130,34,'#ffe066');if(m>1100)word(t_('المجرة!','GALAXY!'),180,180,30,'#c77dff');
if(state=='hold'){word(t_('اكبس لترمي','TAP TO TOSS'),180,170,32);[[t_('قوة ','Power ')+s.power,30*(s.power+1)],[t_('ذهب ','Gold ')+s.gold,40*(s.gold+1)]].forEach(([n,p],i)=>{P([[i*180+8,582],[i*180+172,578],[i*180+168,634],[i*180+12,630]],i?'#f4a261':'#e76f51');word(n+' | ◆'+p,i*180+90,607,18)})}
if(state=='crash'){word(t_('وقع!','CRASH!'),180,200,56,'#ff6b6b');word(Math.round(top/10)+' m',180,255,34);word(t_('اكبس لتعيد','Tap to retry'),180,300,22)}});say('')};
games.push(['طيّر البطاطا',toss,svg('<rect width="40" height="40" rx="8" fill="#3a86ff"/><path d="M14 5L27 7L32 17L27 28L16 30L8 22L9 11Z" fill="#e8a849" stroke="#14100c" stroke-width="2"/><path d="M14 5L27 7L20 17L9 11Z" fill="#f7cd6b"/><path d="M12 14L18 13L16 19ZM22 11L29 13L24 18Z" fill="#fff" stroke="#14100c"/><path d="M15 23L27 21L20 27Z" fill="#d7263d"/><path d="M10 39L14 32M30 39L26 32" stroke="#fff" stroke-width="3"/>'),'Potato toss']);
const before=start;start=()=>{if(!cur||cur[1]!==toss)return before();stop();F=false;L=1;const tag=$('name').nextElementSibling;if(tag)tag.style.display='none';$('name').textContent=en?cur[3]:cur[0];$('area').innerHTML='';say('');toss()};
render();
}
