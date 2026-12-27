{
for(let i=games.length-1;i>=0;i--)if(/[غق]ولف/.test(games[i][0])&&games[i][1]!==golf)games.splice(i,1);
let seen=false;for(let i=games.length-1;i>=0;i--)if(games[i][1]===golf){if(seen)games.splice(i,1);seen=true}
const cover=()=>$('startbtn')&&$('startbtn').remove();
const oldStop=stop;stop=()=>{cover();oldStop()};
const oldLoop=loop;loop=f=>{cover();const b=document.createElement('button');b.id='startbtn';b.textContent=en?'▶ Tap to start':'▶ اضغط لتبدأ';b.style.cssText='display:block;width:100%;margin:6px 0;padding:18px;font-size:1.5rem;background:#2f9e44;color:#fff';b.onclick=()=>{cover();fit();oldLoop(f)};$('area').prepend(b);requestAnimationFrame(fit)};
const head=show=>{document.querySelector('h1').hidden=!show;$('gear').hidden=!show;if(!show)$('set').hidden=true};
function fit(){const c=$('area').querySelector('canvas');if(!c)return;head(false);c.style.width=`min(100%, calc((100vh - 190px) * ${c.width/c.height}))`;c.style.width=`min(100%, calc((100dvh - 190px) * ${c.width/c.height}))`;$('name').style.margin='4px';$('stage').scrollIntoView({block:'start'})}
new MutationObserver(()=>{if($('area').querySelector('canvas'))requestAnimationFrame(fit)}).observe($('area'),{childList:true});
$('back').addEventListener('click',()=>head(true));
render();
}
