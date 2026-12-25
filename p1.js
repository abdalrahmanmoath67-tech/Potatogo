const $=id=>document.getElementById(id);
let ac,muted=false,timers=[],raf=0,cur;
function beep(f=440,d=.08,type='square'){if(muted)return;try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.08,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const win=()=>[523,659,784,1047].forEach((f,i)=>later(()=>beep(f,.2,'triangle'),i*120));
const lose=()=>beep(120,.5,'sawtooth');
const later=(f,ms)=>timers.push(setTimeout(f,ms));
let en=false;
const words='اختار المستوى=Choose a level|سهل=Easy|متوسط=Medium|صعب=Hard|اللاعب الأول=Player 1|اللاعب الثاني=Player 2|مع مين بدك تلعب؟=Who do you want to play with?|ضد الكمبيوتر=Vs computer|مع صديق=Vs friend|إنت X، ابدأ=You are X, start|ربح الكمبيوتر=Computer wins|ربح اللاعب=Winner:|إنت الأبيض. للتبييت: اختار الملك وانقله مربعين=You are white. To castle, move the king two squares|الكمبيوتر بفكر=Computer is thinking|كش مات، ربحت=Checkmate, you win|كش مات، =Checkmate, |كش ملك=Check|دورك=Your turn|دور=Turn:|تعادل=Draw|اسحب بإصبعك أو استعمل الأسهم=Swipe or use arrows|خلصت الحركات. نقاطك=No moves left. Score|خلصت اللعبة. نقاطك=Game over. Score|خسرت. نقاطك=You lost. Score|خسرت. الجولة=You lost. Round|خسرت. الوقت=You lost. Time|خسرت=You lost|ربحت. محاولات=You win. Tries|ربحت=You win|النقاط=Score|المحاولات=Lives|محاولات=Tries|حرّك السلة والقط البطاطا=Move the basket, catch potatoes|اكبس البطاطا خلال 10 ثواني=Tap the potato for 10 seconds|كبسات=Taps|باقي=Left|لاقي الأزواج المتشابهة=Find the pairs|الجولة=Round|طفّي كل المربعات=Turn off all squares|رتّب من 1 إلى 15=Order 1 to 15|صفّ 4 ورا بعض=Line up 4|حرّك المضرب=Move the paddle|اكبس لتطير=Tap to fly|اهرب من الصخور=Dodge the rocks|الوقت=Time|استنى الأخضر=Wait for green|سرعتك بالملي ثانية=Your time in ms|بكّير كتير=Too early|خمّن رقم من 1 إلى=Guess 1 to|جرّب=Try|أكبر=Higher|أصغر=Lower|اختار=Choose|الكمبيوتر=Computer|حجر=Rock|ورقة=Paper|مقص=Scissors|الأبيض=White|الأسود=Black|ربح =Winner: '.split('|').map(x=>x.split('='));
const tr=t=>en?words.reduce((s,[a,b])=>s.split(a).join(b),t):t;
const say=t=>$('info').textContent=tr(t);
function stop(){timers.forEach(clearTimeout);timers=[];cancelAnimationFrame(raf);onkeydown=null}
function loop(f){let last=performance.now();const s=t=>{const dt=Math.min(t-last,50);last=t;if(f(dt)!==false)raf=requestAnimationFrame(s)};raf=requestAnimationFrame(s)}
function canvas(){$('area').innerHTML='<canvas width="360" height="360"></canvas>';const c=$('area').firstChild;return[c,c.getContext('2d')]}
const pos=(c,e)=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*360/r.height]};
function swipe(el,f){let s;el.onpointerdown=e=>s=[e.clientX,e.clientY];el.onpointerup=e=>{if(!s)return;const x=e.clientX-s[0],y=e.clientY-s[1];if(Math.max(Math.abs(x),Math.abs(y))>20)f(Math.abs(x)>Math.abs(y)?[Math.sign(x),0]:[0,Math.sign(y)])};
onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();f(d)}}}
function oval(g,x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
function potato(g,x,y,r){oval(g,x,y,r,r*.8,'#c98a3d');[-1,1].forEach(s=>{oval(g,x+s*r*.3,y-r*.15,r*.12,r*.16,'#2b170b')});g.strokeStyle='#2b170b';g.lineWidth=2;g.beginPath();g.arc(x,y+r*.1,r*.3,.3,2.8);g.stroke()}

function snake(){
 const[c,g]=canvas();let s=[[5,9],[4,9],[3,9]],d=[1,0],next=d,acc=0,score=0,food=[12,9];
 say('اسحب بإصبعك أو استعمل الأسهم');swipe(c,n=>{if(n[0]!=-d[0]||n[1]!=-d[1])next=n});
 loop(dt=>{acc+=dt;if(acc>[190,130,80][L]){acc=0;d=next;const h=[s[0][0]+d[0],s[0][1]+d[1]];
  if(h.some(v=>v<0||v>17)||s.slice(0,-1).some(p=>p+''==h)){lose();say('خسرت. نقاطك: '+score);return false}
  s.unshift(h);if(h+''==food){score++;beep(700);say('النقاط: '+score);do food=[Math.random()*18|0,Math.random()*18|0];while(s.some(p=>p+''==food))}else s.pop()}
  g.clearRect(0,0,360,360);potato(g,food[0]*20+10,food[1]*20+10,10);
  s.forEach((p,i)=>oval(g,p[0]*20+10,p[1]*20+10,10,10,i%2?'#4c9a3f':'#62b851'));
  const[x,y]=s[0];[-4,4].forEach(o=>{oval(g,x*20+10+(d[1]?o:3*d[0]),y*20+10+(d[0]?o:3*d[1]),3,3,'#fff')})});
}
function g2048(){
 const[c,g]=canvas();let b=Array(16).fill(0),score=0,busy=false;
 const add=()=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0),i=e[Math.random()*e.length|0];b[i]=Math.random()<[.97,.9,.65][L]?2:4;return i};
 const X=i=>i%4*90+45,Y=i=>(i/4|0)*90+45;
 function tile(v,x,y,z=1){const h=40*z;g.fillStyle=`hsl(${45-Math.log2(v)*9},80%,${75-Math.log2(v)*4}%)`;g.beginPath();g.roundRect(x-h,y-h,h*2,h*2,12*z);g.fill();g.fillStyle='#2b170b';g.font=`800 ${28*z}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(v,x,y)}
 function back(){g.clearRect(0,0,360,360);g.fillStyle='#8884';for(let i=0;i<16;i++){g.beginPath();g.roundRect(X(i)-40,Y(i)-40,80,80,12);g.fill()}}
 function anim(ms,f,done){let t=0;loop(dt=>{t=Math.min(1,t+dt/ms);back();f(t);if(t==1){if(done)later(done,0);return false}})}
 swipe(c,([dx,dy])=>{if(busy)return;const old=b.slice(),n=Array(16).fill(0),moves=[],pop=[];
  for(let l=0;l<4;l++){const ids=[0,1,2,3].map(k=>{const j=dx+dy>0?3-k:k;return dx?l*4+j:j*4+l});let k=0,free=true;
   ids.forEach(i=>{const v=old[i];if(!v)return;const last=ids[k-1];if(k&&free&&n[last]==v){n[last]*=2;score+=v*2;pop.push(last);free=false;moves.push([i,last,v])}else{n[ids[k]]=v;moves.push([i,ids[k],v]);k++;free=true}})}
  if(n+''==old+'')return;busy=true;beep(pop.length?520:220,.07,'triangle');
  anim(140,t=>{const e=t*(2-t);moves.forEach(([a,z,v])=>tile(v,X(a)+(X(z)-X(a))*e,Y(a)+(Y(z)-Y(a))*e))},()=>{b=n;const fresh=add();say('النقاط: '+score);
   anim(160,t=>b.forEach((v,i)=>{if(v)tile(v,X(i),Y(i),i==fresh?.3+.7*t:pop.includes(i)?1+.18*Math.sin(t*Math.PI):1)}),()=>{busy=false;if(!b.some((v,i)=>!v||(i%4<3&&v==b[i+1])||v==b[i+4])){lose();say('خلصت الحركات. نقاطك: '+score)}})})});
 add();add();back();b.forEach((v,i)=>v&&tile(v,X(i),Y(i)));say('النقاط: 0');
}
function grid(n){$('area').innerHTML=`<div class="grid" style="grid-template-columns:repeat(${n},1fr)">${'<button></button>'.repeat(n*n)}</div>`;return[...$('area').firstChild.children]}
const svg=(s,v='0 0 40 40')=>`<svg viewBox="${v}">${s}</svg>`;
function ttt(){xo(F)}
function xo(friend){
 let turn='X';
 const q=grid(3),b=Array(9).fill('');let over=false;say(friend?'دور X':'إنت X، ابدأ');
 const art={X:svg('<path d="M8 8L32 32M32 8L8 32" stroke="#d9480f" stroke-width="6" stroke-linecap="round"/>'),O:svg('<circle cx="20" cy="20" r="13" fill="none" stroke="#6b3fa0" stroke-width="6"/>')};
 const L=['012','345','678','036','147','258','048','246'];
 const line=p=>L.some(l=>[...l].every(i=>b[i]==p));
 const put=(i,p)=>{b[i]=p;q[i].innerHTML=art[p];beep(p=='X'?600:350);if(line(p)){over=true;say(friend?'ربح اللاعب '+p:p=='X'?'ربحت':'ربح الكمبيوتر');friend||p=='X'?win():lose()}else if(b.every(x=>x)){over=true;say('تعادل')}};
 let busy=false;
 q.forEach((e,i)=>e.onclick=()=>{if(over||busy||b[i])return;if(friend){put(i,turn);turn=turn=='X'?'O':'X';if(!over)say('دور '+turn);return}put(i,'X');if(over)return;busy=true;later(()=>{const free=b.map((v,k)=>v?-1:k).filter(k=>k>=0);const find=p=>free.find(k=>{b[k]=p;const w=line(p);b[k]='';return w});const mm=p=>{if(line(p=='O'?'X':'O'))return[-1];let best=[-2];b.forEach((v,k)=>{if(v)return;b[k]=p;const r=-mm(p=='O'?'X':'O')[0];b[k]='';if(r>best[0])best=[r,k]});return best[0]<-1?[0]:best};put(L==2?mm('O')[1]:L?find('O')??find('X')??free[rnd(free.length)]:free[rnd(free.length)],'O');busy=false},350)});
}
const shapes={p:'<circle cx="20" cy="13" r="6"/><path d="M12 33L17 18H23L28 33Z"/>',r:'<path d="M10 7H15V11H18V7H22V11H25V7H30V17H27V33H13V17H10Z"/>',n:'<path d="M12 33C12 22 20 22 19 19L9 23L8 18L19 7L22 4L23 8C33 13 30 25 29 33Z"/>',b:'<circle cx="20" cy="6" r="3"/><path d="M20 9C31 17 27 25 24 28L28 33H12L16 28C13 25 9 17 20 9Z"/>',q:'<path d="M11 33L7 11L15 20L20 6L25 20L33 11L29 33Z"/>',k:'<path d="M18 3H22V7H26V11H22V15C36 12 33 23 28 27V33H12V27C7 23 4 12 18 15V11H14V7H18Z"/>'};
let theme=0;
const themes=['كلاسيك','أقراص','بطاطا'];
function piece(p){const w=p<'a',f=w?'#fff':'#241208',o=w?'#241208':'#fff',sh=shapes[p.toLowerCase()]+'<path d="M9 33H31V37H9Z"/>';
 const G=(x,fill=f,line=o)=>`<g fill="${fill}" stroke="${line}" stroke-width="1.5">${x}</g>`;
 if(theme==1)return svg(`<circle cx="20" cy="20" r="18" fill="${f}" stroke="#f08c00" stroke-width="3"/><g transform="translate(6 6) scale(.7)">${G(sh,o,o)}</g>`);
 if(theme==2){const skin=w?'#ffe3a3':'#6b3a1c';return svg(`<ellipse cx="20" cy="28" rx="14" ry="11" fill="${skin}" stroke="#241208" stroke-width="1.5"/><circle cx="15" cy="27" r="2" fill="${o}"/><circle cx="25" cy="27" r="2" fill="${o}"/><path d="M16 32Q20 35 24 32" fill="none" stroke="${o}" stroke-width="1.5"/><g transform="translate(9 0) scale(.55)">${G(shapes[p.toLowerCase()],skin,'#241208')}</g>`)}
 return svg(G(sh))}
