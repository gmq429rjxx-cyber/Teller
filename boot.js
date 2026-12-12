// Design vor dem ersten Zeichnen setzen (verhindert Aufblitzen)
try{if(localStorage.getItem('teller-look')==='gruen')document.documentElement.setAttribute('data-look','gruen')}catch(e){}
