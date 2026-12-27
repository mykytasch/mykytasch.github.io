const ads=document.currentScript.dataset.ads,box=document.getElementById('ck');
function load(){if(!ads)return;const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ads;document.head.appendChild(s)}
const c=localStorage.getItem('consent');if(!c)box.hidden=false;else if(c==='yes')load();
box.addEventListener('click',e=>{const v=e.target.dataset.c;if(!v)return;localStorage.setItem('consent',v);box.hidden=true;if(v==='yes')load()});
const sub=document.getElementById('sub');
if(sub&&!localStorage.getItem('sub')){let t,done=false;
const show=()=>{if(done)return;if(!box.hidden){t=setTimeout(show,3000);return}done=true;sub.hidden=false;localStorage.setItem('sub','seen')};
t=setTimeout(show,20000);addEventListener('scroll',()=>{if(scrollY>300){clearTimeout(t);show()}},{passive:true});
const close=()=>sub.hidden=true;document.getElementById('sub-x').onclick=close;document.getElementById('sub-go').onclick=close;
addEventListener('keydown',e=>{if(e.key==='Escape')close()})}
document.getElementById('ck-open').addEventListener('click',e=>{e.preventDefault();box.hidden=false});
