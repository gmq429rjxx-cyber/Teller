// Design vor dem ersten Zeichnen setzen (verhindert Aufblitzen)
try{if(localStorage.getItem('teller-look')==='gruen')document.documentElement.setAttribute('data-look','gruen')}catch(e){}

// Textgröße aus den iPhone-Einstellungen übernehmen (Standard = 16 px, gedeckelt bei 130 %)
try{if(CSS.supports('font','-apple-system-body')){const p=document.createElement('span');p.style.cssText='font:-apple-system-body;position:absolute;visibility:hidden';p.textContent='x';document.documentElement.appendChild(p);const px=parseFloat(getComputedStyle(p).fontSize);p.remove();if(px>0)document.documentElement.style.fontSize=Math.min(20.8,Math.max(16,16*px/17)).toFixed(2)+'px'}}catch(e){}
