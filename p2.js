function chess(){
 const q=grid(8),val={p:1,n:3,b:3,r:5,q:9,k:100};let b=[...'rnbqkbnr','pppppppp',...Array(32).fill(''),...'PPPPPPPP',...'RNBQKBNR'].flatMap(x=>[...x].length?[...x]:['']),sel=null,busy=false,over=false,turn=true;
 const white=p=>p&&p<'a';
 function pseudo(B,w){const m=[];B.forEach((p,i)=>{if(!p||white(p)!=w)return;const x=i%8,y=i>>3,t=p.toLowerCase();
  const go=(dx,dy,far)=>{let X=x+dx,Y=y+dy;while(X>=0&&X<8&&Y>=0&&Y<8){const j=Y*8+X;if(B[j]){if(white(B[j])!=w)m.push([i,j]);break}m.push([i,j]);if(!far)break;X+=dx;Y+=dy}};
  if(t=='p'){const d=w?-1:1,f=i+d*8;if(f>=0&&f<64&&!B[f]){m.push([i,f]);if(y==(w?6:1)&&!B[f+d*8])m.push([i,f+d*8])}[-1,1].forEach(s=>{const j=f+s;if(x+s>=0&&x+s<8&&B[j]&&white(B[j])!=w)m.push([i,j])})}
  else if(t=='n')[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(v=>go(...v));
  else{if(t!='b')[[1,0],[-1,0],[0,1],[0,-1]].forEach(v=>go(...v,t!='k'));if(t!='r')[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(v=>go(...v,t!='k'))}});return m}
 const make=(B,[i,j])=>{const n=[...B];n.t=new Set(B.t).add(i).add(j);if(n[i].toLowerCase()=='k'&&Math.abs(j-i)==2){const from=j>i?i+3:i-4,to=(i+j)/2;n[to]=n[from];n[from]=''}n[j]=n[i];n[i]='';if(n[j]=='P'&&j<8)n[j]='Q';if(n[j]=='p'&&j>55)n[j]='q';return n};
 const check=(B,w)=>{const k=B.indexOf(w?'K':'k');return pseudo(B,!w).some(m=>m[1]==k)};
 function castles(B,w){const k=w?60:4,t=B.t||new Set,m=[];if(B[k]!=(w?'K':'k')||t.has(k)||check(B,w))return m;
  [[k+3,1],[k-4,-1]].forEach(([r,d])=>{if(B[r]!=(w?'R':'r')||t.has(r))return;for(let s=k+d;s!=r;s+=d)if(B[s])return;if(!check(make(B,[k,k+d]),w)&&!check(make(B,[k,k+2*d]),w))m.push([k,k+2*d])});return m}
 const legal=(B,w)=>[...pseudo(B,w).filter(m=>!check(make(B,m),w)),...castles(B,w)];
 const score=B=>B.reduce((s,p)=>p?s+(white(p)?-1:1)*val[p.toLowerCase()]:s,0);
 function draw(){const t=sel==null?[]:legal(b,turn).filter(m=>m[0]==sel).map(m=>m[1]);q.forEach((e,i)=>{const p=b[i];e.style.background=i==sel?'#f08c00':t.includes(i)?'#8ce99a':((i%8+(i>>3))%2?'#a0693c':'#f3dcae');e.innerHTML=p?piece(p):''})}
 function end(w){if(legal(b,w).length)return false;over=true;if(check(b,w)){say(F?'كش مات، ربح '+(w?'الأسود':'الأبيض'):w?'كش مات، ربح الكمبيوتر':'كش مات، ربحت');w&&!F?lose():win()}else say('تعادل');return true}
 function nm(B,w,d,a,z){if(!d)return(w?-1:1)*score(B);for(const m of pseudo(B,w)){if((B[m[1]]||'').toLowerCase()=='k')return 1000+d;a=Math.max(a,-nm(make(B,m),!w,d-1,-z,-a));if(a>=z)break}return a}
 function ai(){let best=-1e9,pick;legal(b,false).forEach(m=>{const s=-nm(make(b,m),true,L,-1e9,1e9)+Math.random()*[4,.5,.1][L];if(s>best){best=s;pick=m}});b=make(b,pick);beep(300);busy=false;draw();if(!end(true))say(check(b,true)?'كش ملك':'دورك')}
 q.forEach((e,i)=>e.onclick=()=>{if(busy||over)return;if(b[i]&&white(b[i])==turn){sel=i;beep(500,.04)}else if(sel!=null&&legal(b,turn).some(m=>m[0]==sel&&m[1]==i)){b=make(b,[sel,i]);sel=null;beep(600);draw();if(end(!turn))return;if(F){turn=!turn;say('دور '+(turn?'الأبيض':'الأسود'));draw();return}busy=true;say('الكمبيوتر بفكر');later(ai,250);return}draw()});
 const bar=document.createElement('p');themes.forEach((t,i)=>{const x=document.createElement('button');x.textContent=t;const mark=()=>[...bar.children].forEach((y,k)=>y.style.borderColor=k==theme?'var(--accent)':'');x.onclick=()=>{theme=i;mark();draw()};bar.append(x,' ');if(i==2)mark()});$('area').prepend(bar);
 say('إنت الأبيض. للتبييت: اختار الملك وانقله مربعين');draw();
}
function catcher(){
 const[c,g]=canvas();let x=180,score=0,lives=[5,3,2][L],wait=0,drops=[];
 c.onpointermove=c.onpointerdown=e=>x=pos(c,e)[0];say('حرّك السلة والقط البطاطا');
 loop(dt=>{wait-=dt;if(wait<0){wait=800;drops.push({x:25+Math.random()*310,y:0})}
  g.clearRect(0,0,360,360);
  drops=drops.filter(d=>{d.y+=dt*(.15+score*.004)*[.7,1,1.5][L];potato(g,d.x,d.y,18);if(d.y<325)return true;if(Math.abs(d.x-x)<45){score++;beep(700)}else{lives--;beep(150,.2)}say('النقاط: '+score+' | المحاولات: '+lives);return false});
  g.fillStyle='#8a5a2b';g.beginPath();g.moveTo(x-40,320);g.lineTo(x+40,320);g.lineTo(x+28,352);g.lineTo(x-28,352);g.fill();
  if(lives<=0){lose();say('خلصت اللعبة. نقاطك: '+score);return false}});
}
function tapper(){
 const[c,g]=canvas();let n=0,left=10000,r=110;say('اكبس البطاطا خلال 10 ثواني');
 c.onpointerdown=()=>{if(left>0){n++;r=130;beep(300+n*5,.05)}};
 loop(dt=>{if(n)left-=dt;r+=(110-r)*.2;g.clearRect(0,0,360,360);potato(g,180,180,r);if(n)say('كبسات: '+n+' | باقي: '+Math.max(0,Math.ceil(left/1000)));if(left<=0){if(n>=[30,50,70][L]){win();say('ربحت')}else{lose();say('خسرت')}return false}});
}
function memory(){
 const N=[6,8,10][L];grid(4);const box=$('area').firstChild;box.innerHTML='<button></button>'.repeat(2*N);const q=[...box.children];
 const art=['🦁','🐼','🦊','🐸','🐙','🦄','🚀','🚗','🚁','🍉','🍓','🍍','🌵','👻','👽','🎸','⚽','🍕'];
 const icon=k=>svg(`<text x="20" y="31" font-size="30" text-anchor="middle">${art[k]}</text>`),pick=[...art.keys()].sort(()=>Math.random()-.5).slice(0,N);
 let open=[],found=0;say('لاقي الأزواج المتشابهة');
 [...Array(2*N).keys()].sort(()=>Math.random()-.5).forEach((v,i)=>{const e=q[i],k=pick[v%N];e.onclick=()=>{if(open.length>1||e.innerHTML)return;e.innerHTML=icon(k);beep(400+k*60);open.push([e,k]);if(open.length<2)return;if(open[0][1]==k){open=[];if(++found==N){say('ربحت');win()}}else later(()=>{open.forEach(o=>o[0].innerHTML='');open=[]},700)}});
}
const ic=s=>svg(s);
const games=[['الأفعى',snake,ic('<path d="M6 30H18V12H32" fill="none" stroke="#4c9a3f" stroke-width="7" stroke-linecap="round"/>')],['2048',g2048,ic('<rect x="3" y="3" width="34" height="34" rx="6" fill="#f08c00"/><text x="20" y="25" text-anchor="middle" font-size="13">2048</text>')],['إكس أو',ttt,ic('<path d="M4 12L18 28M18 12L4 28" stroke="#d9480f" stroke-width="4"/><circle cx="29" cy="20" r="8" fill="none" stroke="#6b3fa0" stroke-width="4"/>')],['شطرنج',chess,ic(`<g fill="#a0693c">${shapes.n}<path d="M9 33H31V37H9Z"/></g>`)],['صيّاد البطاطا',catcher,ic('<ellipse cx="20" cy="10" rx="9" ry="7" fill="#c98a3d"/><path d="M5 22H35L30 36H10Z" fill="#8a5a2b"/>')],['سباق الكبسات',tapper,ic('<ellipse cx="20" cy="20" rx="17" ry="13" fill="#c98a3d"/><circle cx="14" cy="17" r="2"/><circle cx="26" cy="17" r="2"/>')],['الذاكرة',memory,ic('<circle cx="12" cy="20" r="9" fill="#1971c2"/><path d="M28 10L38 30H18Z" fill="#e03131"/>')]];
let L=1,F=false;
function ask(a,f){$('area').innerHTML='';btns(a,i=>{$('area').innerHTML='';say('');beep(600);f(i)})}
function start(){stop();F=false;$('name').textContent=en?cur[3]:cur[0];const lv=()=>{say('اختار المستوى');ask(['سهل','متوسط','صعب'],i=>{L=i;cur[1]()})};
 if(![ttt,chess,four,pong,rps].includes(cur[1]))return lv();say('مع مين بدك تلعب؟');ask(['ضد الكمبيوتر','مع صديق'],i=>{F=i==1;F?cur[1]():lv()})}
function render(){$('list').innerHTML='';games.filter(x=>(x[0]+(x[3]||'').toLowerCase()).includes($('q').value.trim().toLowerCase())).forEach(x=>{const b=document.createElement('button');b.innerHTML=x[2]+(en?x[3]:x[0]);b.onclick=()=>{cur=x;$('home').hidden=true;$('stage').hidden=false;beep(600);start()};$('list').append(b)})}
$('q').oninput=render;$('re').onclick=start;
$('back').onclick=()=>{stop();$('stage').hidden=true;$('home').hidden=false};
$('mute').onclick=()=>{muted=!muted;label()};
const rnd=n=>Math.random()*n|0;
const rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,5);g.fill()};
const btns=(a,f)=>{const d=document.createElement('p');a.forEach((t,i)=>{const b=document.createElement('button');b.textContent=tr(t);b.onclick=()=>f(i);d.append(b,' ')});$('area').append(d)};
const over=m=>{lose();say(m);return false};
function mole(){const size=[3,4,5][L],q=grid(size);let at=-1,n=0,left=20;const next=()=>{if(at>=0)q[at].innerHTML='';if(!left--){win();say('النقاط: '+n);at=-1;return}at=rnd(size*size);q[at].innerHTML=svg('<ellipse cx="20" cy="24" rx="13" ry="15" fill="#8a5a2b"/><circle cx="15" cy="18" r="2"/><circle cx="25" cy="18" r="2"/><circle cx="20" cy="24" r="4" fill="#f783ac"/>');later(next,[1100,850,650][L])};q.forEach((b,i)=>b.onclick=()=>{if(i==at){n++;beep(700);b.innerHTML='';at=-1;say('النقاط: '+n)}});next()}
function simon(){const q=grid(2),c=['#e03131','#2f9e44','#1971c2','#f59f00'];let s=[],k=0,lock=true;const flash=i=>{q[i].style.opacity=1;beep(300+i*130,.25,'sine');later(()=>q[i].style.opacity=.45,300)};const round=()=>{lock=true;k=0;s.push(rnd(4));say('الجولة: '+s.length);const gap=[700,500,340][L];s.forEach((v,j)=>later(()=>flash(v),600+j*gap));later(()=>lock=false,600+s.length*gap)};q.forEach((b,i)=>{b.style.background=c[i];b.style.opacity=.45;b.onclick=()=>{if(lock)return;flash(i);if(i!=s[k]){lock=true;over('خسرت. الجولة: '+s.length)}else if(++k==s.length){lock=true;later(round,600)}}});round()}
function lights(){const m=[3,4,5][L],q=grid(m),a=Array(m*m).fill(0);let done=false;const hit=i=>[i,i-m,i+m,i%m?i-1:-1,i%m<m-1?i+1:-1].forEach(j=>{if(j>=0&&j<m*m)a[j]^=1});const draw=()=>q.forEach((b,i)=>b.style.background=a[i]?'#ffd43b':'#495057');for(let i=0;i<[3,7,12][L];i++)hit(rnd(m*m));if(!a.includes(1))hit(5);q.forEach((b,i)=>b.onclick=()=>{if(done)return;hit(i);beep(500);draw();if(!a.includes(1)){done=true;win();say('ربحت')}});say('طفّي كل المربعات');draw()}
