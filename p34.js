{
const EN=Object.fromEntries('الأفعى=Snake|2048=2048|إكس أو=Tic Tac Toe|شطرنج=Chess|صيّاد البطاطا=Potato Catcher|سباق الكبسات=Tap Race|الذاكرة=Memory|اضرب الخلد=Whack a Mole|ردّد الألوان=Color Echo|طفّي الأضواء=Lights Out|رتّب الأرقام=Sliding Puzzle|أربعة بصف=Four in a Row|بينغ بونغ=Ping Pong|كسّر الطوب=Brick Breaker|البطاطا الطايرة=Flying Potato|اهرب من الصخور=Rock Dodge|فرقع البالونات=Balloon Pop|سرعة البديهة=Reaction Time|خمّن الرقم=Guess the Number|حساب سريع=Quick Math|حجر ورقة مقص=Rock Paper Scissors|قصّاص الفواكه=Fruit Slicer|احمي البالون=Balloon Guard|المتاهة=Maze|متاهة العتمة=Dark Maze|فرز الألوان=Color Sort|فك الزحمة=Traffic Jam|برج المكعبات=Block Tower|بوابات الجيش=Army Gates|صبّاغ الأرض=Floor Painter|اقطع الشارع=Road Crossing|حلويات 3=Sweet Match|غرّق الألوان=Color Flood|أبراج هانوي=Tower of Hanoi|كاشف الألغام=Minesweeper|نط البطاطا=Potato Jump|حرب الفضاء=Space Battle|اقفز الحواجز=Hurdle Run|أنقذ الكلب=Save the Dog|ادمج وابني=Merge and Build|رمية السلة=Basket Shot|رمي السكاكين=Knife Throw|دمج الفواكه=Fruit Merge|السمكة الجوعانة=Hungry Fish|مزرعة البطاطا الهاربة=Runaway Farm|مطعم البحر=Sea Restaurant|وين الدولة؟=Find the Country|حلبة الملاكمة=Boxing|وصّل الأنابيب=Pipe Connect|كلمة السر=Secret Word|ميني غولف=Mini Golf|بلاط البيانو=Piano Tiles|فقاعات ملونة=Bubble Shooter|مكعبات ساقطة=Falling Blocks|ركّب المربعات=Block Fit|قفزة الألوان=Color Jump|هوكي الهوا=Air Hockey|سيارتين=Two Cars|دودة الحلويات=Candy Worm|طيّر البطاطا=Potato Toss|بلياردو 8=8 Ball Pool|تركيب الصور=Photo Jigsaw|لغز الأسهم=Arrow Puzzle'.split('|').map(x=>x.split('=')));
const nm=x=>EN[x[0]]||x[3]||x[0];games.forEach(x=>x[3]=nm(x));
const css=document.createElement('style');css.textContent='.list button{position:relative}.fav{position:absolute;top:2px;right:6px;z-index:2;font-size:30px;line-height:1;color:#fff;-webkit-text-stroke:1.5px #3b2314;padding:4px}.fav.on{color:#ffc400;text-shadow:0 0 10px #ffd43b}';document.head.append(css);
let favs=[];try{favs=JSON.parse(localStorage.getItem('favs'))||[]}catch(e){}
const title=t=>{const h=document.createElement('h2');h.textContent=t;h.style.margin='10px 0';return h};
const favTitle=title('⭐ المفضلة'),favList=document.createElement('div'),allTitle=title('الكل');favList.className='list';$('list').before(favTitle,favList,allTitle);
const has=k=>favs.some(f=>f.k==k);
const star=(b,f)=>{let s=b.querySelector('.fav');if(!s){s=document.createElement('span');s.className='fav';s.setAttribute('role','button');s.setAttribute('aria-label','مفضلة');b.append(s)}s.textContent=has(f.k)?'★':'☆';s.classList.toggle('on',has(f.k));
s.onclick=e=>{e.stopPropagation();toggle(f)}};
const toggle=f=>{if(has(f.k))favs=favs.filter(o=>o.k!=f.k);else{favs.push(f);beep(1000,.12,'triangle')}try{localStorage.setItem('favs',JSON.stringify(favs))}catch(x){}refresh()};window.isFav=has;window.toggleFav=toggle;
const openGame=x=>{cur=x;$('home').hidden=true;$('stage').hidden=false;beep(600);start()};
const card=x=>{const b=document.createElement('button');b.innerHTML=x[2]+nm(x);b.dataset.k=x[0];b.onclick=()=>openGame(x);star(b,{k:x[0]});return b};
const webCards=()=>document.querySelectorAll('#home [data-u]');
const webStar=b=>star(b,{k:'w:'+b.dataset.u,u:b.dataset.u,t:b.dataset.t,img:b.dataset.img});
const drawFavs=()=>{favList.innerHTML='';favs.forEach(f=>{if(f.u){const b=document.createElement('button'),i=document.createElement('img'),t=document.createElement('div');i.src=f.img;i.alt='';i.style.cssText='width:100%;max-width:130px;aspect-ratio:1;object-fit:cover;border-radius:10px';t.textContent=f.t;t.dir='auto';b.append(i,t);b.onclick=()=>window.playWeb&&playWeb({url:f.u,title:f.t,img:f.img});star(b,f);favList.append(b)}else{const x=games.find(x=>x[0]==f.k);if(x)favList.append(card(x))}});
const q=$('q').value.trim();const none=!favList.children.length||!!q;favList.style.display=favTitle.style.display=none?'none':'';allTitle.style.display=q?'none':''};
function refresh(){document.querySelectorAll('#home [data-k]').forEach(b=>{const x=games.find(x=>x[0]==b.dataset.k);if(x)star(b,{k:x[0]})});webCards().forEach(webStar);drawFavs()}
render=()=>{const q=$('q').value.trim().toLowerCase();$('list').innerHTML='';games.filter(x=>(x[0]+' '+nm(x)).toLowerCase().includes(q)).forEach(x=>{const b=card(x);$('list').append(b)});drawFavs()};
$('q').oninput=render;
new MutationObserver(()=>webCards().forEach(b=>{if(!b.querySelector('.fav'))webStar(b)})).observe($('home'),{childList:true,subtree:true});
new MutationObserver(()=>{if(cur&&$('name').textContent==cur[0]&&nm(cur)!=cur[0])$('name').textContent=nm(cur)}).observe($('name'),{childList:true});
const pick=document.querySelector('select');if(pick){if(en){pick.value='ar';pick.onchange()}pick.closest('label').style.display='none'}
const mine=document.createElement('button');$('back').after(' ',mine);const paintMine=()=>{mine.textContent=cur&&has(cur[0])?'★':'☆';mine.style.color=cur&&has(cur[0])?'#d99a00':''};mine.onclick=()=>{if(cur){toggle({k:cur[0]});paintMine()}};new MutationObserver(paintMine).observe($('name'),{childList:true});
window.myCard=card;window.myGames=()=>games;
render();webCards().forEach(webStar);window.drawCats&&drawCats();
}
