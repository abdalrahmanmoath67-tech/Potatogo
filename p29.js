{
const PRIVACY='https://abdalrahmanmoath67-tech.github.io/Potatogo/privacy-policy.html';
const LANGS={ar:'العربية',en:'English',fr:'Français',es:'Español',tr:'Türkçe',de:'Deutsch'};
const W={'Back':['Retour','Atrás','Geri','Zurück'],'New game':['Nouvelle partie','Nueva partida','Yeni oyun','Neues Spiel'],'Search games':['Chercher un jeu','Buscar juegos','Oyun ara','Spiele suchen'],'Choose a level':['Choisis un niveau','Elige un nivel','Seviye seç','Wähle ein Level'],'Easy':['Facile','Fácil','Kolay','Leicht'],'Medium':['Moyen','Medio','Orta','Mittel'],'Hard':['Difficile','Difícil','Zor','Schwer'],'Who do you want to play with?':['Avec qui jouer ?','¿Con quién juegas?','Kiminle oynayacaksın?','Mit wem spielst du?'],'Vs computer':['Contre l’ordinateur','Contra la máquina','Bilgisayara karşı','Gegen Computer'],'Vs friend':['Contre un ami','Contra un amigo','Arkadaşa karşı','Gegen Freund'],'▶ Tap to start':['▶ Toucher pour jouer','▶ Toca para empezar','▶ Başlamak için dokun','▶ Zum Starten tippen']};
const T={ar:['إضافة لعبة','الإعدادات','اللغة','الصوت','قيّم اللعبة','سياسة الخصوصية','قريباً'],en:['Add a game','Settings','Language','Sound','Rate the game','Privacy Policy','Coming soon'],fr:['Ajouter un jeu','Paramètres','Langue','Son','Note le jeu','Confidentialité','Bientôt'],es:['Añadir juego','Ajustes','Idioma','Sonido','Valora el juego','Privacidad','Pronto'],tr:['Oyun ekle','Ayarlar','Dil','Ses','Oyunu puanla','Gizlilik','Yakında'],de:['Spiel vorschlagen','Einstellungen','Sprache','Ton','Spiel bewerten','Datenschutz','Bald']};
let lang='ar';try{lang=localStorage.getItem('lang')||'ar'}catch(e){}if(!T[lang])lang='ar';
const make=(tag,css,text)=>{const e=document.createElement(tag);e.style.cssText=css||'';if(text)e.textContent=text;return e};
const open=make('button','position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:8px;z-index:20;padding:6px 12px;font-size:1.5rem;line-height:1.2','☰');open.ariaLabel='menu';
const shade=make('div','position:fixed;inset:0;background:#0008;z-index:30;display:none');
const menu=make('div','position:fixed;top:0;bottom:0;left:0;width:min(80vw,300px);background:var(--card);color:var(--ink);z-index:31;padding:calc(16px + env(safe-area-inset-top,0px)) 16px 16px;overflow:auto;transform:translateX(-105%);transition:transform .25s;text-align:start');
const show=v=>{menu.style.transform=v?'translateX(0)':'translateX(-105%)';shade.style.display=v?'block':'none'};
const item='display:block;width:100%;margin:10px 0;text-align:start';
const add=make('button',item),head=make('h3','margin:16px 0 4px'),soft=make('div','opacity:.8;font-size:.95rem;border-inline-start:3px solid var(--accent);padding-inline-start:10px'),lbl=make('label','display:block;margin:8px 0'),pick=make('select','width:100%;padding:8px;font:inherit;border-radius:10px'),snd=make('p','margin:8px 0'),sl=make('span'),rate=make('h3','margin:18px 0 4px'),link=make('a','display:block;margin:20px 0;color:var(--ink);font-weight:800');
for(const k in LANGS){const o=make('option','',LANGS[k]);o.value=k;pick.append(o)}
link.href=PRIVACY;link.target='_blank';link.rel='noopener';
const lt=make('span');lbl.append(lt,pick);snd.append(sl,' ',$('mute'));soft.append(lbl,snd);$('stars').style.direction='ltr';
menu.append(add,head,soft,rate,$('stars'),link);document.body.append(open,shade,menu);
$('gear').style.display='none';$('set').style.display='none';
const form=typeof sug!='undefined'&&/^https?:/.test(sug.getAttribute('href'))?sug.href:'';if(typeof sug!='undefined')sug.remove();
add.onclick=()=>form?window.open(form,'_blank'):alert(T[lang][6]);
const extra=()=>{const i=['fr','es','tr','de'].indexOf(lang);if(i<0)return;const w=document.createTreeWalker($('stage'),4);let n;while(n=w.nextNode()){const m=W[n.nodeValue];if(m)n.nodeValue=m[i]}const q=W['Search games'][i];$('q').placeholder=q};
const apply=()=>{en=lang!='ar';document.documentElement.dir=en?'ltr':'rtl';document.documentElement.lang=lang;const t=T[lang];add.textContent='➕ '+t[0];head.textContent='⚙ '+t[1];lt.textContent=t[2];sl.textContent=t[3]+':';rate.textContent='⭐ '+t[4];link.textContent='🔒 '+t[5];pick.value=lang;label();render();extra()};
pick.onchange=()=>{lang=pick.value;try{localStorage.setItem('lang',lang)}catch(e){}apply();if(!$('stage').hidden)start()};
new MutationObserver(extra).observe($('stage'),{childList:true,subtree:true});
new MutationObserver(()=>{open.style.display=$('stage').hidden?'':'none';extra()}).observe($('stage'),{attributes:true});
open.onclick=()=>show(true);shade.onclick=()=>show(false);
let from=null;document.addEventListener('touchstart',e=>{const t=e.touches[0];from=[t.clientX,t.clientY]},{passive:true});
document.addEventListener('touchend',e=>{if(!from)return;const t=e.changedTouches[0],dx=t.clientX-from[0],dy=Math.abs(t.clientY-from[1]);from=null;if(dy>60||!$('stage').hidden)return;if(dx>70)show(true);if(dx<-70)show(false)},{passive:true});
apply();
}
