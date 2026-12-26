$('re').onclick=()=>{
  const k=cur[1]===farm?'farm':cur[1]===seaFood?'sea':null;
  if(k&&confirm('بدك تمسح تقدمك وتبدأ من الصفر؟'))
    try{localStorage.removeItem(k)}catch(e){}
  start();
};
