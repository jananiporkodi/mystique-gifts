{const root=document.documentElement,b=document.querySelector('.mb'),m=document.getElementById('menu'),t=document.querySelector('.top'),small=matchMedia('(max-width:1060px)');
const set=(o,back)=>{root.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');if(o)t.classList.remove('up');if(back)b.focus()};
b.onclick=()=>set(b.getAttribute('aria-expanded')!=='true');
m.onclick=e=>{if(e.target===m||e.target.closest('a'))set(false)};
small.onchange=()=>set(false);
addEventListener('keydown',e=>{if(!root.classList.contains('menu-open'))return;if(e.key==='Escape')set(false,true);
 if(e.key==='Tab'){const l=[b,...m.querySelectorAll('a')],i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus()}});
/* On the home page the tag for the part you are reading hangs lower. */
const S=[...m.querySelectorAll('[data-s]')].flatMap(a=>a.dataset.s.split(' ').map(id=>[document.getElementById(id),a])).filter(x=>x[0]);
if(S.length){let on;const mark=()=>{let n=null;for(const [s,a] of S){const r=s.getBoundingClientRect();if(r.top<innerHeight*.45&&r.bottom>innerHeight*.45)n=a}if(n===on)return;on?.removeAttribute('aria-current');n?.setAttribute('aria-current','true');on=n};addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark()}}
