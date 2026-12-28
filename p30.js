{
const toss=()=>{const[c,g]=canvas();c.height=640;let s={power:0,gold:0,coins:0,best:0};try{s=JSON.parse(localStorage.getItem('toss'))||s}catch(e){}
const save=()=>{try{localStorage.setItem('toss',JSON.stringify(s))}catch(e){}};const t_=(a,b)=>en?b:a;
let state='hold',h=0,v=0,x=180,spin=0,combo=0,cam=0,time=0,msg='',ml=0,arm=0,coins=[],top=0;
const P=(pts,f,w=4)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=f;g.fill();g.lineJoin='miter';g.lineWidth=w;g.strokeStyle='#14100c';g.stroke()};
const L_=(a,b,w=4,col='#14100c')=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
const word=(t,X,Y,z,col='#fff')=>{g.font='900 '+z+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=6;g.strokeStyle='#14100c';g.strokeText(t,X,Y);g.fillStyle=col;g.fillText(t,X,Y)};
const face=(k)=>{P([[-22,-10],[-6,-13],[-9,3]],'#fff',3);P([[5,-18],[23,-12],[11,0]],'#fff',3);P([[-14,-8],[-9,-8],[-11,-2]],'#14100c',1);P([[12,-13],[17,-12],[13,-6]],'#14100c',1);L_([0,-12],[8,4],3);L_([8,4],[-2,6],3);k?P([[-14,11],[16,9],[2,28]],'#8d1b2d',3):P([[-14,13],[16,10],[5,20],[-6,18]],'#d7263d',3)};
const spud=(X,Y,a,scared)=>{g.save();g.translate(X,Y);g.rotate(a);P([[-18,26],[-30,48],[-18,48],[-8,30]],'#2e86ab');P([[14,28],[26,50],[38,46],[24,24]],'#2e86ab');P([[-28,-6],[-50,-22],[-44,-28],[-24,-18]],'#f4a259');P([[28,-10],[50,-28],[54,-20],[30,2]],'#f4a259');P([[-10,-36],[20,-34],[34,-8],[24,26],[-4,34],[-30,16],[-32,-14]],'#e8a849');P([[-10,-36],[20,-34],[4,-4],[-32,-14]],'#f7cd6b',2);P([[34,-8],[24,26],[-4,34],[4,-4]],'#b86b2b',2);P([[-6,-36],[-2,-52],[6,-38],[18,-50],[14,-34]],'#3a9d5d',3);face(scared);g.restore()};
const man=(Y)=>{const up=arm>0?-70:0;g.save();g.translate(180,Y);
P([[-46,0],[-18,0],[-10,-52],[-36,-52]],'#1d3557');P([[18,0],[46,0],[36,-52],[10,-52]],'#457b9d');P([[-54,8],[-14,8],[-18,-6],[-46,-6]],'#d7263d');P([[14,8],[54,8],[46,-6],[18,-6]],'#d7263d');
P([[-46,-50],[46,-50],[68,-126],[6,-144],[-68,-126]],'#e76f51');P([[-68,-126],[6,-144],[-4,-50],[-46,-50]],'#f4a261',3);P([[6,-144],[68,-126],[14,-92]],'#f9c74f',3);P([[-46,-62],[46,-62],[46,-50],[-46,-50]],'#14100c');
for(const k of[-1,1])P([[k*58,-124],[k*94,-92+up*.5],[k*66,-90+up],[k*42,-112+up],[k*56,-100+up*.5],[k*44,-108]],k<0?'#e8a849':'#b86b2b');
g.translate(0,-166);P([[-20,-30],[18,-34],[34,-4],[22,24],[-16,26],[-34,2]],'#e8a849');P([[-20,-30],[18,-34],[-2,0],[-34,2]],'#f7cd6b',2);face(false);P([[-24,-28],[-8,-52],[2,-36],[16,-54],[24,-30]],'#1d3557',3);g.restore()};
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
