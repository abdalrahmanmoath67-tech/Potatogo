const tt=(a,b)=>en?b:a;
const tall=h=>{const[c,g]=canvas();c.height=h;return[c,g,e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*h/r.height]}]};
const bgr=(g,h,a,b)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,360,h)};
const gem=(g,x,y,r,h)=>{const q=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);q.addColorStop(0,`hsl(${h},100%,85%)`);q.addColorStop(.5,`hsl(${h},85%,58%)`);q.addColorStop(1,`hsl(${h},80%,32%)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const cube=(g,x,y,s,h)=>{rect(g,x,y,s,s,`hsl(${h},75%,35%)`);rect(g,x+2,y+2,s-4,s-5,`hsl(${h},85%,58%)`);rect(g,x+4,y+4,s-8,s*.22,`hsl(${h},100%,80%)`)};
const big=(g,t,x,y,s,col='#fff')=>{g.font='800 '+s+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#0008';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y)};
const card=(n,e,fn,h,art)=>games.push([n,fn,svg(`<rect width="40" height="40" rx="8" fill="hsl(${h},70%,48%)"/><circle cx="33" cy="7" r="14" fill="#fff3"/>${art}`),e]);
function tiles(){const[c,g,at]=tall(640);const SONGS=[['Für Elise','76 75 76 75 76 71 74 72 69 60 64 69 71 64 68 71 72 64 76 75 76 75 76 71 74 72 69'],['Ode to Joy','64 64 65 67 67 65 64 62 60 60 62 64 64 62 62 64 64 65 67 67 65 64 62 60 60 62 64 62 60 60'],['Turkish March','71 69 68 69 72 74 72 71 72 76 77 76 75 76 83 81 80 81 83 81 80 81 84 81 84'],['Jingle Bells','64 64 64 64 64 64 64 67 60 62 64 65 65 65 65 65 64 64 64 64 62 62 64 62 67'],['Twinkle Star','60 60 67 67 69 69 67 65 65 64 64 62 62 60 67 67 65 65 64 64 62'],['Mountain King','59 61 62 64 66 62 66 65 61 65 64 60 64 59 61 62 64 66 62 66 71 69 66 62 66 69']];
let song,notes,ni=0,list=[],u=0,s=480,lane=-1,go=false,score=0,combo=0,fb='',fl=0,bad=null,dead=0,hue=200,loops=0,held={},fx=[];
const next=()=>{let k;do k=rnd(SONGS.length);while(SONGS[k]==song);song=SONGS[k];notes=song[1].split(' ').map(Number);ni=0};next();
const add=()=>{if(ni>=notes.length){next();loops++;fb='★'.repeat(Math.min(3,loops))+' '+song[0];fl=1500}let l;do l=rnd(4);while(l==lane);lane=l;const len=Math.random()<.14?2:1;list.push({l,u,len,n:notes[ni++],done:false,fill:0});u+=len};while(u<6)add();
const play=n=>{const f=440*2**((n-69)/12);beep(f,.6,'triangle');beep(f*2,.25,'sine')};
const fail=(l,y)=>{bad={l,y};dead=1;beep(90,.6,'sawtooth')};
c.onpointerdown=e=>{if(dead)return;const[x,y]=at(e),l=Math.min(3,x/90|0),t=list.find(q=>!q.done);const bot=s-t.u*160,top=bot-t.len*160;
if(l==t.l&&y>top-60&&y<bot+60){t.done=true;go=true;play(t.n);combo++;const perfect=y>380;score+=perfect?2:1;fb=(perfect?'PERFECT':'GREAT')+(combo>2?' x'+combo:'');fl=500;fx.push({x:l*90+45,y,r:10});if(t.len>1)held[e.pointerId]=t}else if(go&&y>top&&y<bot)fail(l,y)};
c.onpointerup=c.onpointercancel=e=>delete held[e.pointerId];
help(tt('اضغط البلاطة الغامقة بالترتيب، وضل ضاغط على الطويلة. ما تفوّت ولا وحدة','Tap dark tiles in order, hold the long ones'));
loop(dt=>{const sp=Math.min(.75,[.24,.32,.42][L]+score*.0012+loops*.02);fl-=dt;hue=(hue+dt*.008)%360;
if(go&&!dead){s+=sp*dt;for(const k in held){const t=held[k];if(t.fill<1){t.fill=Math.min(1,t.fill+sp*dt/160/t.len*1.5);if(t.fill==1){score+=3;beep(1200,.1,'sine')}}}}
while(s-(u-5)*160>0)add();bgr(g,640,`hsl(${hue},80%,62%)`,`hsl(${(hue+90)%360},75%,38%)`);for(let i=0;i<22;i++)gem(g,(i*83)%360,(i*137+s*.2)%640,2+i%5,(hue+i*20)%360);for(let i=1;i<4;i++)rect(g,i*90-1,0,2,640,'#fff6');
list=list.filter(t=>{const bot=s-t.u*160,top=bot-t.len*160;if(!t.done&&top>600&&!dead)fail(t.l,590);if(top<640&&bot>0){const q=g.createLinearGradient(0,top,0,bot);q.addColorStop(0,t.done?'#ffffff33':'#111433');q.addColorStop(1,t.done?'#ffffff88':t.len>1?'#3b2a8c':'#232a5c');g.fillStyle=q;g.fillRect(t.l*90+2,top+2,86,t.len*160-4);if(!t.done){rect(g,t.l*90+8,bot-16,74,6,`hsl(${(hue+180)%360},100%,70%)`);if(t.len>1){rect(g,t.l*90+42,top+30,6,t.len*160-60,'#7df9ff');gem(g,t.l*90+45,bot-40,18,190)}}if(t.fill)rect(g,t.l*90+8,bot-t.fill*(t.len*160-8),74,t.fill*(t.len*160-8),'#7df9ffaa')}return top<660});
if(!go)big(g,tt('ابدأ','START'),list[0].l*90+45,410,26);
fx=fx.filter(f=>{f.r+=dt*.25;g.strokeStyle=`rgba(255,255,255,${Math.max(0,1-f.r/80)})`;g.lineWidth=5;g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.stroke();return f.r<80});
if(bad&&dead%200<100)rect(g,bad.l*90+2,bad.y-60,86,120,'#ff2d55');big(g,score,180,48,54);big(g,song[0],180,90,16);if(fl>0)big(g,fb,180,150,30,'#ffe066');
if(dead){dead+=dt;if(dead>900)return over(tt('خسرت. نقاطك: ','You lost. Score: ')+score)}})}
function bubbles(){const[c,g,at]=tall(480),H=[0,45,130,210,285].slice(0,3+L),R=20;let rows=[],ball=null,nx=H[rnd(H.length)],cur1=H[rnd(H.length)],aim=[180,100],shots=0,score=0;
const xy=(r,i)=>[R+i*40+(r%2?20:0),R+r*35];const line=()=>[...Array(9)].map(()=>H[rnd(H.length)]);for(let r=0;r<5;r++)rows.push(line());
const near=(r,i)=>{const o=r%2?0:-1;return[[r,i-1],[r,i+1],[r-1,i+o],[r-1,i+o+1],[r+1,i+o],[r+1,i+o+1]].filter(([a,b])=>a>=0&&a<rows.length&&b>=0&&b<9&&rows[a][b]!=null)};
const flood=(start,same)=>{const seen=new Set(start.map(String)),q=[...start];for(const[r,i]of q)for(const[a,b]of near(r,i))if(!seen.has(a+','+b)&&(!same||rows[a][b]==rows[r][i])){seen.add(a+','+b);q.push([a,b])}return q};
const land=()=>{let best,d=1e9;for(let r=0;r<=rows.length;r++)for(let i=0;i<9;i++){if(rows[r]?.[i]!=null)continue;const[x,y]=xy(r,i),h=Math.hypot(x-ball.x,y-ball.y);if(h<d){d=h;best=[r,i]}}const[r,i]=best;while(rows.length<=r)rows.push(Array(9).fill(null));rows[r][i]=ball.h;ball=null;const grp=flood([[r,i]],true);
if(grp.length>2){grp.forEach(([a,b])=>rows[a][b]=null);const top=rows[0].map((v,b)=>v!=null?[0,b]:null).filter(Boolean),keep=new Set(flood(top,false).map(String));let n=grp.length;rows.forEach((row,a)=>row.forEach((v,b)=>{if(v!=null&&!keep.has(a+','+b)){row[b]=null;n++}}));score+=n*10;beep(700,.12,'triangle')}else beep(300);
if(++shots%6==0)rows.unshift(line());while(rows.length&&rows.at(-1).every(v=>v==null))rows.pop()};
c.onpointerdown=c.onpointermove=e=>aim=at(e);c.onpointerup=e=>{aim=at(e);if(ball)return;const a=Math.atan2(Math.min(-20,aim[1]-440),aim[0]-180);ball={x:180,y:440,vx:Math.cos(a)*.7,vy:Math.sin(a)*.7,h:cur1};cur1=nx;nx=H[rnd(H.length)];beep(500,.05)};
help(tt('صوّب وارفع إصبعك. 3 فقاعات بنفس اللون بتفرقع','Aim and release. Match 3 colors'));
loop(dt=>{bgr(g,480,'#2b1055','#0f9b8e');if(ball)for(let k=0;k<4&&ball;k++){ball.x+=ball.vx*dt/4;ball.y+=ball.vy*dt/4;if(ball.x<R||ball.x>360-R){ball.vx*=-1;ball.x=Math.max(R,Math.min(360-R,ball.x))}if(ball.y<R||rows.some((row,r)=>row.some((v,i)=>v!=null&&Math.hypot(xy(r,i)[0]-ball.x,xy(r,i)[1]-ball.y)<34)))land()}
rows.forEach((row,r)=>row.forEach((v,i)=>v!=null&&gem(g,...xy(r,i),R-1,v)));const a=Math.atan2(Math.min(-20,aim[1]-440),aim[0]-180);for(let k=1;k<9;k++)gem(g,180+Math.cos(a)*k*28,440+Math.sin(a)*k*28,4,cur1);gem(g,180,440,R,cur1);gem(g,240,456,12,nx);if(ball)gem(g,ball.x,ball.y,R,ball.h);big(g,score,50,455,24);
if(!rows.length){win();say(tt('ربحت! نقاطك: ','You win! ')+score);return false}if(rows.length*35>400)return over(tt('خسرت. نقاطك: ','You lost. ')+score)})}
card('بلاط البيانو','Piano tiles',tiles,260,'<path d="M5 4H13V24H5ZM22 12H30V34H22Z" fill="#111433"/><path d="M14 0V40M21 0V40M31 0V40" stroke="#fff8"/>');
card('فقاعات ملونة','Bubble shooter',bubbles,180,'<circle cx="11" cy="11" r="7" fill="#f43f5e"/><circle cx="25" cy="11" r="7" fill="#facc15"/><circle cx="18" cy="22" r="7" fill="#a855f7"/><circle cx="20" cy="35" r="4" fill="#fff"/>');
