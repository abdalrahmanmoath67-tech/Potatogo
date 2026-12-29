{
const FEED='https://gamemonetize.com/feed.php?format=0&num=60&page=';
const home=$('home'),open=document.createElement('button'),box=document.createElement('div');
open.textContent='🌍 آلاف الألعاب';open.style.cssText='width:100%;margin-bottom:10px;background:var(--accent);color:var(--on)';
box.hidden=true;home.prepend(open);
box.innerHTML='<p><button>رجوع</button></p><div class="list"></div><p></p><p><button>ألعاب أكثر</button></p>';
home.after(box);
const[back,more]=box.querySelectorAll('button'),list=box.querySelector('.list'),info=box.querySelectorAll('p')[1];let page=0,busy=false;
const play=game=>{const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:50;background:#000;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)';
const x=document.createElement('button');x.textContent='✕ إغلاق';const f=document.createElement('iframe');f.src=game.url;f.title=game.title;f.allow='autoplay; fullscreen';f.setAttribute('sandbox','allow-scripts allow-same-origin allow-pointer-lock');f.style.cssText='flex:1;border:0;width:100%';x.onclick=()=>w.remove();w.append(x,f);document.body.append(w)};
const load=async()=>{if(busy)return;busy=true;info.textContent='عم تتحمل...';try{const games_=await(await fetch(FEED+(page+1))).json();page++;
games_.filter(g=>/^https:\/\//.test(g.url)).forEach(g=>{const b=document.createElement('button'),i=document.createElement('img'),t=document.createElement('div');i.src=g.thumb;i.alt='';i.loading='lazy';i.style.cssText='width:100%;border-radius:10px';t.textContent=g.title;t.dir='auto';b.append(i,t);b.onclick=()=>play(g);list.append(b)});info.textContent=''}catch(e){info.textContent='ما تحملت الألعاب، تأكد من النت وجرّب كمان مرة'}busy=false};
open.onclick=()=>{home.hidden=true;box.hidden=false;if(!page)load()};back.onclick=()=>{box.hidden=true;home.hidden=false};more.onclick=load;
}
