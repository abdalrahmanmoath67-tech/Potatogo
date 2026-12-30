const sh=document.createElement('button');
sh.textContent='📤 شارك potatogo';
sh.style.cssText='width:100%;margin-bottom:10px';
sh.onclick=async()=>{
  const url='https://abdalrahmanmoath67-tech.github.io/Potatogo/';
  try{
    if(navigator.share) await navigator.share({title:'potatogo',url});
    else{await navigator.clipboard.writeText(url);sh.textContent='✔ انتسخ الرابط'}
  }catch(e){}
};
$('home').prepend(sh);
