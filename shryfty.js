// Лише для перегляду шрифтів на закритій адресі. На живий сайт не йде.
(()=>{const L=[['a','1 Зараз'],['b','2 Fixel'],['c','3 Легкий'],['d','4 Nyght']],K='mv-font',r=document.documentElement;
const set=v=>{v==='a'?delete r.dataset.font:r.dataset.font=v;try{localStorage.setItem(K,v)}catch{};n.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',L[i][0]===v))};
const n=document.createElement('div');n.id='fsw';n.innerHTML=L.map(x=>'<button>'+x[1]+'</button>').join('');n.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>set(L[i][0]));document.body.append(n);
let v=new URLSearchParams(location.search).get('font');try{v=v||localStorage.getItem(K)}catch{};set(v||'b')})();
