// ramas doradas: tallo curvo con hojas y flores
const P=[[250,375],[105,345],[55,250],[62,95]];
const at=t=>{const u=1-t,c=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];return[0,1].map(i=>c.reduce((a,v,k)=>a+v*P[k][i],0))};
let g='<path d="M250 375C105 345 55 250 62 95" fill="none" stroke="url(#o)" stroke-width="3"/>';
for(let i=1;i<=11;i++){const t=i/11.5,[x,y]=at(t),[a,b]=at(t+.02),ang=Math.atan2(b-y,a-x)*180/Math.PI;
for(const s of(i==11?[0]:[-1,1]))g+=`<path d="M0 0Q15 -11 36 0Q15 11 0 0Z" fill="url(#o)" transform="translate(${x} ${y}) rotate(${ang+s*48})"/>`;
if(i%3==1){const fx=x+(i%2?24:-24),fy=y-14;for(let k=0;k<5;k++)g+=`<ellipse cx="${fx}" cy="${fy-9}" rx="6" ry="10" fill="url(#o)" transform="rotate(${k*72} ${fx} ${fy})"/>`;g+=`<circle cx="${fx}" cy="${fy}" r="4" fill="#8e6c31"/>`}}

const svg=()=>`<svg viewBox="0 0 500 700" preserveAspectRatio="none"><defs><linearGradient id="o" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="500" y2="700"><stop stop-color="#fff3d0"/><stop offset=".45" stop-color="#a98444"/><stop offset=".7" stop-color="#f4e0ac"/><stop offset="1" stop-color="#8e6c31"/></linearGradient></defs><rect width="500" height="700" style="fill:var(--champ)"/><image class="papel" width="500" height="700" preserveAspectRatio="xMidYMid slice"/></svg>`;
document.querySelectorAll('.door').forEach(d=>d.insertAdjacentHTML('afterbegin',svg()));

// papel del sobre: busca img/Fondo1 con cualquiera de estas extensiones
const EXT=['png','jpg','jpeg','webp','PNG','JPG','JPEG'];
(function probar(i){
  if(i==EXT.length){console.warn('No se encontró img/Fondo1');return}
  const ruta='img/Fondo1.'+EXT[i],im=new Image();
  im.onload=()=>document.querySelectorAll('.papel').forEach(p=>p.setAttribute('href',ruta));
  im.onerror=()=>probar(i+1);
  im.src=ruta;
})(0);

const s=document.getElementById('s');
document.getElementById('seal').onclick=()=>s.classList.add('open');

// pétalos dorados
for(let i=0;i<18;i++){
  const p=document.createElement('i');
  p.className='petalo';
  p.style.left=Math.random()*95+'%';
  p.style.animationDelay=3+Math.random()*7+'s';
  document.querySelector('.paper').appendChild(p);
}

// al abrir, la tarjeta pasa a pantalla completa
const historia=document.getElementById('historia');
document.getElementById('seal').addEventListener('click',()=>{
  setTimeout(()=>{
    historia.prepend(document.querySelector('.stage .paper').cloneNode(true));
    document.body.classList.add('ir');
    },1200);
},{once:true});

// aparición de cada capítulo
const ver=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('ver')),{root:historia,threshold:.2});
document.querySelectorAll('.linea article').forEach(a=>ver.observe(a));

// la línea se dibuja al deslizar
const linea=document.querySelector('.linea'),trazo=document.querySelector('.trazo');
historia.onscroll=()=>{
  const avance=innerHeight*.7-linea.getBoundingClientRect().top;
  trazo.style.height=Math.max(0,Math.min(avance,linea.offsetHeight-120))+'px';
};