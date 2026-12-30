{
const FEED='https://gamemonetize.com/feed.php?format=0&num=';
const list=document.createElement('div'),info=document.createElement('p');list.style.marginTop='12px';$('list').after(list,info);
let all=null,busy=false;
let closeGame=null;
const play=game=>{if(closeGame)closeGame();const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:50;background:#000;display:flex;flex-direction:column;padding-top:max(env(safe-area-inset-top,0px),30px)';
const bar=document.createElement('div');w.className='gwrap';bar.className='gbar';bar.style.cssText='display:flex;gap:10px;padding:8px;position:relative;z-index:2;background:#1d110b';
const x=document.createElement('button'),star=document.createElement('button');x.textContent='✕ إغلاق';x.className='gx';x.style.cssText='flex:1;padding:14px;font-size:1.2rem;touch-action:manipulation';star.style.cssText='padding:8px 22px;font-size:1.6rem';
const key='w:'+game.url,fav={k:key,u:game.url,t:game.title,img:game.img};const paint=()=>{const on=window.isFav&&isFav(key);star.textContent=on?'★':'☆';star.style.color=on?'#d99a00':''};star.onclick=()=>{if(window.toggleFav){toggleFav(fav);paint()}};paint();
const f=document.createElement('iframe');f.src=game.url;f.title=game.title;f.allow='autoplay; fullscreen';f.setAttribute('sandbox','allow-scripts allow-same-origin allow-pointer-lock');f.style.cssText='flex:1;border:0;width:100%;min-height:0';
const remove=()=>{if(!closeGame)return;closeGame=null;removeEventListener('popstate',remove);f.src='about:blank';w.remove()};closeGame=remove;
try{history.pushState({game:1},'')}catch(e){}addEventListener('popstate',remove);
x.onclick=()=>{const back=history.state&&history.state.game;remove();if(back)history.back()};
bar.append(x,star);w.append(bar,f);document.body.append(w)};
const css=document.createElement('style');css.textContent='@media (orientation:landscape){.gwrap{flex-direction:row!important;direction:rtl;padding:0 max(env(safe-area-inset-right,0px),0px) 0 env(safe-area-inset-left,0px)!important}.gbar{flex-direction:column;justify-content:flex-start;width:76px;flex:none;padding:8px 6px!important}.gbar button{flex:none!important;padding:12px 0!important;font-size:1.5rem!important;width:100%}.gbar .gx{font-size:0!important}.gbar .gx::before{content:"✕";font-size:1.6rem}}';document.head.append(css);
window.playWeb=play;
const AR={'Puzzle':'🧩 ألغاز','Racing':'🏎 سباقات','Driving':'🚗 قيادة','Action':'⚔ أكشن','Adventure':'🗺 مغامرات','Arcade':'🕹 أركيد','Hypercasual':'⚡ خفيفة','Girls':'🎀 بنات','Boys':'🧢 أولاد','Sports':'⚽ رياضة','Shooting':'🎯 تصويب','Clicker':'👆 كبس','Multiplayer':'👥 جماعية','2 Player':'🤝 لاعبين','.IO':'🌐 أونلاين','Cooking':'🍳 طبخ','Soccer':'🥅 كرة قدم','Fighting':'🥊 قتال','Stickman':'🕴 ستيكمان','3D':'🧊 ثلاثية الأبعاد','Bejeweled':'💎 جواهر'};
let closed=[],built=false;try{closed=JSON.parse(localStorage.getItem('cats'))||[]}catch(e){}
const CATS={Puzzle:'2048|شطرنج|الذاكرة|طفّي الأضواء|رتّب الأرقام|خمّن الرقم|حساب سريع|المتاهة|متاهة العتمة|فرز الألوان|فك الزحمة|صبّاغ الأرض|حلويات 3|غرّق الألوان|أبراج هانوي|كاشف الألغام|أنقذ الكلب|وين الدولة؟|وصّل الأنابيب|كلمة السر|ركّب المربعات|تركيب الصور|لغز الأسهم',Sports:'بينغ بونغ|رمية السلة|حلبة الملاكمة|ميني غولف|هوكي الهوا|بلياردو 8',Racing:'سيارتين|اقطع الشارع',Action:'قصّاص الفواكه|احمي البالون|حرب الفضاء|رمي السكاكين|دودة الحلويات|السمكة الجوعانة|بوابات الجيش','2 Player':'إكس أو|أربعة بصف|حجر ورقة مقص'};
const myCat=x=>Object.keys(CATS).find(k=>CATS[k].split('|').includes(x[0]))||'Arcade';
const card=g=>{if(g.mine)return myCard(g.mine);const b=document.createElement('button'),i=document.createElement('img'),t=document.createElement('div');i.src=g.thumb;i.alt='';i.loading='lazy';i.style.cssText='width:100%;max-width:130px;aspect-ratio:1;object-fit:cover;border-radius:10px';t.textContent=g.title;t.dir='auto';b.dataset.u=g.url;b.dataset.t=g.title;b.dataset.img=g.thumb;b.append(i,t);b.onclick=()=>play({url:g.url,title:g.title,img:g.thumb});return b};
const section=(name,items)=>{const head=document.createElement('button');head.dataset.cat=name;const arrow=document.createElement('span'),wrap=document.createElement('div'),inner=document.createElement('div'),grid=document.createElement('div'),more=document.createElement('button');
head.style.cssText='display:flex;justify-content:space-between;align-items:center;width:100%;margin:10px 0;font-size:1.2rem';const label=document.createElement('span');label.textContent=(AR[name]||name)+' ('+items.length+')';arrow.textContent='▲';arrow.style.cssText='display:inline-block;transition:transform .45s';head.append(label,arrow);
wrap.style.cssText='display:grid;transition:grid-template-rows .45s ease';inner.style.cssText='overflow:hidden;min-height:0;transform-origin:top left;transition:transform .45s ease,opacity .45s';grid.className='list';more.textContent='المزيد ▼';more.style.marginTop='10px';
let shown=0;const add=()=>{items.slice(shown,shown+6).forEach(g=>grid.append(card(g)));shown+=6;more.hidden=shown>=items.length};more.onclick=add;
const set=shut=>{if(!shut&&!shown)add();wrap.style.gridTemplateRows=shut?'0fr':'1fr';inner.style.transform=shut?'scale(.2)':'none';inner.style.opacity=shut?0:1;inner.style.visibility=shut?'hidden':'visible';arrow.style.transform=shut?'rotate(180deg)':'';head.setAttribute('aria-expanded',!shut)};
head.onclick=()=>{const shut=!closed.includes(name);closed=shut?[...closed,name]:closed.filter(c=>c!=name);try{localStorage.setItem('cats',JSON.stringify(closed))}catch(e){}beep(shut?300:600,.12,'sine');set(shut)};
inner.append(grid,more);wrap.append(inner);list.append(head,wrap);set(closed.includes(name))};
const side=document.createElement('div'),panel=$('stars').parentElement;
if(panel)panel.insertBefore(side,$('stars').previousElementSibling);
const fillSide=names=>{side.innerHTML='';const h=document.createElement('h3');h.textContent='📂 التصنيفات';h.style.margin='16px 0 4px';side.append(h);names.forEach(k=>{const b=document.createElement('button');b.textContent=AR[k]||k;b.style.cssText='display:block;width:100%;margin:6px 0;text-align:start';
b.onclick=()=>{panel.previousElementSibling.click();if($('q').value){$('q').value='';render();draw()}const head=[...list.children].find(e=>e.dataset.cat==k);if(!head)return;if(head.getAttribute('aria-expanded')=='false')head.click();head.scrollIntoView({behavior:'smooth',block:'start'})};side.append(b)})};
const draw=()=>{const q=$('q').value.trim().toLowerCase(),ready=!!window.myCard;list.innerHTML='';if(ready)$('list').style.display=q?'':'none';
if(q){const grid=document.createElement('div');grid.className='list';(all||[]).filter(g=>String(g.title).toLowerCase().includes(q)).slice(0,60).forEach(g=>grid.append(card(g)));list.append(grid);return}
const groups={},add=(k,g)=>(groups[k]||(groups[k]=[])).push(g);if(ready)myGames().forEach(x=>add(myCat(x),{mine:x}));(all||[]).forEach(g=>add(g.category||'غير مصنف',g));
const sorted=Object.entries(groups).sort((a,b)=>b[1].length-a[1].length);sorted.forEach(([k,v])=>section(k,v));fillSide(sorted.map(x=>x[0]))};
window.drawCats=draw;
const load=async()=>{if(busy||all)return;busy=true;info.textContent='عم تتحمل ألعاب...';for(const n of[1000,200,40]){try{const d=await(await fetch(FEED+n)).json();if(d.length){all=d.filter(g=>/^https:\/\//.test(g.url));break}}catch(e){}}busy=false;
if(all){info.textContent='';draw()}else{info.textContent='ما تحملت ألعاب الموزع. اضغط هون لتجرّب كمان مرة';info.onclick=load;draw()}};
$('q').addEventListener('input',draw);
load();
}
