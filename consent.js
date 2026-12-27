const ads=document.currentScript.dataset.ads,box=document.getElementById('ck');
function load(){if(!ads)return;const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ads;document.head.appendChild(s)}
const c=localStorage.getItem('consent');if(!c)box.hidden=false;else if(c==='yes')load();
box.addEventListener('click',e=>{const v=e.target.dataset.c;if(!v)return;localStorage.setItem('consent',v);box.hidden=true;if(v==='yes')load()});
document.getElementById('ck-open').addEventListener('click',e=>{e.preventDefault();box.hidden=false});
