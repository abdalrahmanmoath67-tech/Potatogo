{
const K='#2b170b';
const P=(d,f)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="1.6" stroke-linejoin="round"/>`,O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${K}" stroke-width="1.4"/>`,D=(x,y,r,f=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,S=(d,c,w=2.5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,hi=S('M10 15Q12 9 18 8','#fff9',2.5);
const eyes=(y)=>D(15,y,3,'#fff')+D(25,y,3,'#fff')+D(15.5,y+.5,1.7)+D(25.5,y+.5,1.7);
const house=(c,h)=>P(`M8 37V${h}H32V37Z`,'#ffe8cc')+P(`M4 ${h+2}L20 ${h-12}L36 ${h+2}Z`,c)+P('M17 37V28H23V37Z','#8a5a2b');
const arrow=a=>`<g transform="rotate(${a} 20 20)">${P('M20 3L35 20H26V36H14V20H5Z','#4dabf7')}${S('M18 17V31','#fff8',3)}</g>`;
const A={
'🍉':P('M3 14H37C37 41 3 41 3 14Z','#2f9e44')+P('M7 14H33C33 34 7 34 7 14Z','#ff6b6b')+D(14,20,1.6)+D(20,26,1.6)+D(26,20,1.6),
'🍎':P('M20 12C31 4 40 16 34 28C29 39 24 37 20 35C16 37 11 39 6 28C0 16 9 4 20 12Z','#f03e3e')+S('M20 12Q19 6 23 3',K)+P('M22 7Q30 2 32 8Q27 12 22 7Z','#51cf66')+hi,
'🍌':P('M6 8C8 26 20 32 36 27C32 39 8 40 4 22Q3 13 6 8Z','#ffe066')+S('M9 22Q14 31 28 32','#fab005'),
'🍓':P('M5 14C10 6 30 6 35 14C34 27 24 37 20 38C16 37 6 27 5 14Z','#f03e5e')+P('M10 9L20 2L30 9L24 13L20 9L16 13Z','#40c057')+D(13,19,1.2,'#fff')+D(26,19,1.2,'#fff')+D(20,27,1.2,'#fff'),
'💣':O(18,23,14,'#343a40')+P('M22 7L31 13L28 17L19 11Z','#868e96')+S('M28 11Q33 4 36 8','#e8590c')+D(36,8,3,'#ffd43b')+hi,
'👾':P('M7 34V18C7 3 33 3 33 18V34L27 28L20 36L13 28Z','#9775fa')+S('M12 8L7 2M28 8L33 2',K)+eyes(18)+S('M15 26Q20 29 25 26',K,1.8),
'🚀':P('M13 24L5 35L14 32ZM27 24L35 35L26 32Z','#f03e3e')+P('M20 2C31 11 29 26 26 33H14C11 26 9 11 20 2Z','#e9ecef')+O(20,16,5,'#4dabf7')+P('M15 33L20 40L25 33Z','#ffa94d'),
'🌵':P('M16 39V10C16 3 25 3 25 10V39Z','#37b24d')+S('M16 24H9V15M25 28H32V19','#37b24d',6)+S('M20 9V36','#8ce99a',1.5),
'🚗':P('M3 29V21L9 19L14 10H27L33 19L38 22V29Z','#f03e3e')+P('M15 13H20V19H11ZM23 13H26L30 19H23Z','#a5d8ff')+O(11,29,5,'#495057')+O(29,29,5,'#495057')+D(36,23,1.8,'#ffe066'),
'🚌':P('M3 31V8H37V31Z','#fcc419')+P('M6 12H13V20H6ZM16 12H23V20H16ZM26 12H34V20H26Z','#a5d8ff')+O(11,31,5,'#495057')+O(29,31,5,'#495057'),
'🐶':P('M9 9C0 8 1 28 8 27ZM31 9C40 8 39 28 32 27Z','#8a5a2b')+O(20,21,15,'#e8a45c')+P('M11 27C11 19 29 19 29 27C29 38 11 38 11 27Z','#fff4e0')+eyes(17)+D(20,25,3)+S('M20 27V30M16 31Q20 34 24 31',K,1.6),
'🐝':O(14,11,8,'#d0ebff')+O(26,11,8,'#d0ebff')+O(20,24,13,'#ffd43b')+S('M15 14V35M25 14V35',K,4)+eyes(22),
'🏀':O(20,20,17,'#f76707')+S('M3 20H37M20 3V37M8 8Q20 20 8 32M32 8Q20 20 32 32',K,1.5)+hi,
'⭐':P('M20 2L25 14L38 15L28 24L31 37L20 30L9 37L12 24L2 15L15 14Z','#ffd43b')+eyes(19)+S('M16 25Q20 28 24 25',K,1.6),
'🍬':P('M12 20L2 12V28ZM28 20L38 12V28Z','#f783ac')+O(20,20,11,'#f03e5e')+S('M14 16Q20 14 26 24','#fff',3),
'🍭':S('M20 24V39','#dee2e6',4)+O(20,15,14,'#da77f2')+S('M20 15C25 15 25 22 18 22C9 22 9 7 21 6','#fff',3),
'🍫':P('M8 4H32V36H8Z','#8a4b2a')+S('M20 6V34M10 15H30M10 26H30','#5c2e14',2)+hi,
'🍩':O(20,20,17,'#e8a45c')+O(20,19,13,'#f783ac')+O(20,20,5,'#fff4e0')+S('M11 15L13 17M26 12L28 11M28 25L29 28M13 26L16 25','#fff',2),
'🍪':O(20,20,17,'#d99a4e')+D(13,14,3,'#6b3a1c')+D(26,13,2.5,'#6b3a1c')+D(24,27,3.5,'#6b3a1c')+D(12,27,2,'#6b3a1c')+hi,
'🌱':S('M20 36V20','#2f9e44',4)+P('M20 22C8 24 5 14 6 10C16 9 20 15 20 22ZM20 18C20 8 28 5 35 7C35 16 28 20 20 18Z','#69db7c'),
'🌿':S('M20 38V8','#2f9e44',3)+[10,19,28].map(y=>P(`M20 ${y+6}Q8 ${y+6} 7 ${y-4}Q18 ${y-3} 20 ${y+6}Q22 ${y-3} 33 ${y-4}Q32 ${y+6} 20 ${y+6}Z`,'#51cf66')).join(''),
'🌳':P('M17 38V24H23V38Z','#8a5a2b')+O(12,19,9,'#37b24d')+O(28,19,9,'#37b24d')+O(20,12,11,'#51cf66'),
'🏠':house('#f03e3e',21),'🏢':P('M9 38V4H31V38Z','#74c0fc')+S('M14 10H17M23 10H26M14 18H17M23 18H26M14 26H17M23 26H26','#fff',4),
'🏰':P('M5 38V12H9V16H13V12H17V20H23V12H27V16H31V12H35V38Z','#ced4da')+P('M16 38V30Q20 23 24 30V38Z','#8a5a2b')+S('M20 20V5','#8a5a2b')+P('M20 5L29 8L20 11Z','#f03e3e'),
'👑':P('M4 32L3 10L13 20L20 6L27 20L37 10L36 32Z','#ffd43b')+D(20,26,3,'#f03e3e')+D(11,26,2,'#4dabf7')+D(29,26,2,'#4dabf7'),
'⬆️':arrow(0),'➡️':arrow(90),'⬇️':arrow(180),'⬅️':arrow(270)};
const full=e=>`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 40 40">${A[e]}</svg>`,IM={};
for(const e in A){IM[e]=new Image();IM[e].src='data:image/svg+xml,'+encodeURIComponent(full(e))}
const proto=CanvasRenderingContext2D.prototype,ft=proto.fillText;
proto.fillText=function(t,x,y,...r){const im=IM[t];if(!im)return ft.call(this,t,x,y,...r);const s=parseInt(this.font.match(/(\d+)px/)[1])*1.25;this.drawImage(im,x-s/2,y-s/2,s,s)};
oval=(g,x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();if(rx>6){g.fillStyle='#ffffff40';g.beginPath();g.ellipse(x-rx*.3,y-ry*.4,rx*.35,ry*.22,-.5,0,7);g.fill()}};
const pot=potato;potato=(g,x,y,r)=>{g.save();g.shadowColor='#0006';g.shadowBlur=8;g.shadowOffsetY=4;oval(g,x,y,r,r*.8,'#c98a3d');g.restore();pot(g,x,y,r);oval(g,x-r*.45,y-r*.4,r*.22,r*.12,'#ffe0a8')};
const paint=()=>$('area').querySelectorAll('button').forEach(b=>{const t=b.textContent;if(A[t])b.innerHTML=svg(A[t])});
new MutationObserver(paint).observe($('area'),{childList:true,subtree:true,characterData:true});
games.forEach(x=>{const m=x[2].match(/fill="(#\w+)"\/><text[^>]*>([^<]+)</);if(m&&A[m[2]])x[2]=svg(`<rect width="40" height="40" rx="8" fill="${m[1]}"/><g transform="translate(5 5) scale(.75)">${A[m[2]]}</g>`)});
const css=document.createElement('style');css.textContent='@keyframes pop{from{opacity:0;transform:scale(.6)}}@keyframes up{from{opacity:0;transform:translateY(24px)}}#stage:not([hidden]),.list button{animation:up .35s both}#area canvas,#area .grid button{animation:pop .3s both}#area button svg{animation:pop .2s}.list button:hover{transform:translateY(-4px)}#next{animation:pop .4s;background:#2f9e44;color:#fff;font-size:1.3rem;margin:8px}';document.head.append(css);
const stage=()=>{try{return +localStorage.getItem('st-'+cur[0])||1}catch(e){return mem[cur[0]]||1}},mem={};
const setStage=n=>{mem[cur[0]]=n;try{localStorage.setItem('st-'+cur[0],n)}catch(e){}};
const base=loop;loop=f=>{const k=F?1:Math.min(2,1+(stage()-1)*.06);base(dt=>f(dt*k))};
const tag=document.createElement('p');$('name').after(tag);
const show=()=>{if(cur)tag.textContent=F?'':'المرحلة '+stage()};
new MutationObserver(show).observe($('name'),{childList:true});
new MutationObserver(()=>{const t=$('info').textContent;show();if(F||$('next')||!(t.includes('ربحت')||t.includes('You win')))return;setStage(stage()+1);const b=document.createElement('button');b.id='next';b.textContent='المرحلة '+stage()+' ◀';b.onclick=()=>{b.remove();stop();say('');show();cur[1]()};$('info').after(b)}).observe($('info'),{childList:true});
const clear=()=>$('next')&&$('next').remove();$('back').addEventListener('click',clear);$('re').addEventListener('click',clear);
render();
}
