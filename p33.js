{
const FEED='https://gamemonetize.com/feed.php?format=0&num=';
const list=document.createElement('div'),info=document.createElement('p');list.className='list';list.style.marginTop='12px';$('list').after(list,info);
let all=null,shown=0,busy=false;
const find=b=>{b.hidden=!b.dataset.n.includes($('q').value.trim().toLowerCase())};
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
const load=async()=>{if(busy)return;busy=true;info.textContent=en?'Loading...':'عم تتحمل ألعاب...';try{if(!all){for(const n of[1000,200,40]){try{const d=await(await fetch(FEED+n)).json();if(d.length){all=d;break}}catch(e){}}if(!all)throw 0}
const q=$('q').value.trim().toLowerCase(),data=q?all.slice(shown):all.slice(shown,shown+40);shown+=data.length;
data.filter(g=>/^https:\/\//.test(g.url)).forEach(g=>{const b=document.createElement('button'),i=document.createElement('img'),t=document.createElement('div');i.src=g.thumb;i.alt='';i.loading='lazy';i.style.cssText='width:100%;max-width:130px;aspect-ratio:1;object-fit:cover;border-radius:10px';t.textContent=g.title;t.dir='auto';b.dataset.n=String(g.title).toLowerCase();b.dataset.u=g.url;b.dataset.t=g.title;b.dataset.img=g.thumb;b.append(i,t);b.onclick=()=>play({url:g.url,title:g.title,img:g.thumb});list.append(b);find(b)});info.textContent='';busy=false}
catch(e){info.textContent=en?'Could not load more games. Tap to retry':'ما تحملت الألعاب. اضغط هون لتجرّب كمان مرة';busy=false;info.onclick=load;return}};
$('q').addEventListener('input',()=>{[...list.children].forEach(find);if($('q').value.trim())load()});
addEventListener('scroll',()=>{if(!$('home').hidden&&!$('q').value&&innerHeight+scrollY>document.body.offsetHeight-600)load()},{passive:true});
load();
}
