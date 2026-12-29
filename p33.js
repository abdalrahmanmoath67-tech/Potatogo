{
const FEED='https://gamemonetize.com/feed.php?format=0&num=';
const list=document.createElement('div'),info=document.createElement('p');list.className='list';list.style.marginTop='12px';$('list').after(list,info);
let all=null,shown=0,busy=false;
const find=b=>{b.hidden=!b.dataset.n.includes($('q').value.trim().toLowerCase())};
const play=game=>{const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:50;background:#000;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)';
const x=document.createElement('button');x.textContent=en?'✕ Close':'✕ إغلاق';const f=document.createElement('iframe');f.src=game.url;f.title=game.title;f.allow='autoplay; fullscreen';f.setAttribute('sandbox','allow-scripts allow-same-origin allow-pointer-lock');f.style.cssText='flex:1;border:0;width:100%';x.onclick=()=>w.remove();w.append(x,f);document.body.append(w)};
window.playWeb=play;
const load=async()=>{if(busy)return;busy=true;info.textContent=en?'Loading...':'عم تتحمل ألعاب...';try{if(!all){for(const n of[1000,200,40]){try{const d=await(await fetch(FEED+n)).json();if(d.length){all=d;break}}catch(e){}}if(!all)throw 0}
const q=$('q').value.trim().toLowerCase(),data=q?all.slice(shown):all.slice(shown,shown+40);shown+=data.length;
data.filter(g=>/^https:\/\//.test(g.url)).forEach(g=>{const b=document.createElement('button'),i=document.createElement('img'),t=document.createElement('div');i.src=g.thumb;i.alt='';i.loading='lazy';i.style.cssText='width:100%;max-width:130px;aspect-ratio:1;object-fit:cover;border-radius:10px';t.textContent=g.title;t.dir='auto';b.dataset.n=String(g.title).toLowerCase();b.dataset.u=g.url;b.dataset.t=g.title;b.dataset.img=g.thumb;b.append(i,t);b.onclick=()=>play(g);list.append(b);find(b)});info.textContent='';busy=false}
catch(e){info.textContent=en?'Could not load more games. Tap to retry':'ما تحملت الألعاب. اضغط هون لتجرّب كمان مرة';busy=false;info.onclick=load;return}};
$('q').addEventListener('input',()=>{[...list.children].forEach(find);if($('q').value.trim())load()});
addEventListener('scroll',()=>{if(!$('home').hidden&&!$('q').value&&innerHeight+scrollY>document.body.offsetHeight-600)load()},{passive:true});
load();
}
