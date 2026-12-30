(()=>{
const I=(d,f)=>`<svg viewBox="0 0 24 24" ${f?'fill="currentColor"':'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}><path d="${d}"/></svg>`;
const play=I('M8 5l11 7-11 7z',1),arr=I('M9 5l7 7-7 7'),pen=I('M4 20l1-5L16 4l4 4L9 19zM14 6l4 4'),copy=I('M9 9h11v11H9zM5 15H4V4h11v1'),trash=I('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5'),db_=I('M4 5c0-4 16-4 16 0s-16 4-16 0v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0');
const css=document.createElement('style');css.textContent=`
#home{padding:0;background:radial-gradient(120% 30% at 100% 0,#4a0a5c 0,#1c0526 40%,transparent 70%),#0b0414;color:#f7f2fc;font-family:Roboto,system-ui,sans-serif}
#hw{width:360px;margin:0 auto;padding:0 14px 84px;position:relative}
#home svg{width:18px;height:18px;flex:none}
#home button{display:flex;align-items:center;justify-content:center;gap:6px;background:#180b26;border:1px solid #2f1c43;color:#f7f2fc;padding:0;transition:transform .12s}
#home button:active{transform:scale(.95)}
#hw header{height:152px;position:relative}
#hw header:before{content:"";position:absolute;width:300px;height:150px;right:-150px;top:55px;background:linear-gradient(160deg,#64127855,transparent 60%);border-radius:50% 0 0 0;transform:rotate(-18deg)}
#logo{position:absolute;left:4px;top:28px}#home #logo{width:84px;height:84px}
#hw h1{position:absolute;left:96px;top:46px;margin:0;font-size:33px;letter-spacing:-.8px;white-space:nowrap}h1 b{color:#ff1f87}
#hw header p{position:absolute;left:96px;top:88px;margin:0;font-size:11.5px;line-height:15px;color:#bdb0cc}
#hw header i{position:absolute;left:99px;top:123px;width:100px;height:9px;border-top:2.5px solid #ff1f87;border-radius:50%;transform:rotate(-4deg)}
#home .rd{position:absolute;top:12px;width:37px;height:37px;border-radius:50%}
#home #new{width:100%;height:87px;justify-content:flex-start;gap:17px;padding:0 20px;border:1.5px solid #ec2ca0;border-radius:15px;background:linear-gradient(110deg,#24092f,#3b0c48 55%,#72075a);box-shadow:0 0 14px #ff1f8755,inset 0 0 14px #ff1f8733;text-align:left;font-weight:400}
.plus{width:54px;height:54px;border-radius:12px;background:#ff1f7e;display:grid;place-items:center}#home .plus svg{width:28px;height:28px}
#new .tx{flex:1}#new b{display:block;font-size:15.5px}#new small{font-size:10.5px;color:#c9b9d6}
.sb{display:flex;align-items:center;gap:16px;height:38px;margin:14px 0 20px;padding:0 15px;border:1px solid #2f1c43;border-radius:19px;background:#150a22;color:#bdb0cc}
#home .sb input{flex:1;background:none;border:0;padding:0;font-size:11px;outline:0}
.sh{display:flex;justify-content:space-between;align-items:center;margin-bottom:13px}.sh h3{margin:0;font-size:16px;border-left:5px solid #ff1f87;padding-left:11px;line-height:22px}
#home .pill{height:29px;padding:0 9px 0 11px;border-radius:10px;font-size:10px;font-weight:700}#home .pill svg{width:14px;height:14px}
.pc,.stg{display:flex;align-items:center;height:69px;margin-bottom:12px;border:1px solid #2b183d;border-radius:13px;background:#140920;padding:0 7px 0 5px}
#home .th{width:65px;height:57px;border-radius:8px;background:linear-gradient(135deg,#3b1754,#a8246e) center/cover;border:0;flex:none}
.in{flex:1;min-width:0;margin-left:12px;font-size:9.5px;color:#a99dba}.in b{display:block;color:#fff;font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:3px}
.in span{display:flex;gap:6px;align-items:center;line-height:16px}#home .in svg{width:11px;height:11px}
#home .ac{width:24px;height:24px;border-radius:50%;margin-left:4px;flex:none}#home .ac svg{width:12px;height:12px}#home .ac.del{color:#ff3f77;border-color:#53183a}
#home .dots{background:none;border:0;width:17px;height:34px}
.stg{padding:0 13px 0 15px}.ring{width:45px;height:45px;border-radius:50%;background:conic-gradient(#ff1f87 var(--p),#4b1d63 0);display:grid;place-items:center}.ring div{width:37px;height:37px;border-radius:50%;background:#140920;display:grid;place-items:center}
#nav{position:fixed;left:0;right:0;bottom:0;padding-bottom:env(safe-area-inset-bottom);background:#150923;border-top:1px solid #35204b;border-radius:22px 22px 0 0;display:flex;justify-content:center}
#home #nav button{width:88px;height:56px;flex-direction:column;gap:3px;border:0;border-bottom:2px solid transparent;border-radius:0;background:none;font-size:10px;color:#b7aac7}
#home #nav button.on{color:#ff1f87;border-color:#ff1f87}#home #nav svg{width:22px;height:22px}
#md button{display:block;width:100%;margin-top:8px}`;
document.head.append(css);
const h=$('home'),nw=$('new'),inst=$('inst');
h.innerHTML=`<div id="hw"><header>
<svg id="logo" viewBox="0 0 90 90"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff2b8e"/><stop offset="1" stop-color="#8d2ad6"/></linearGradient></defs><g transform="rotate(-12 45 45)" fill="url(#lg)"><path d="M17 17h58v15H17z"/><path d="M27 17h9l-9 15h-8zM47 17h9l-9 15h-9zM67 17h8l-9 15h-9z" fill="#22072f"/><rect x="17" y="34" width="60" height="40" rx="7"/><rect x="23" y="39" width="48" height="29" rx="3" fill="#22072f"/><path d="M39 43l20 11-20 11z"/></g><path d="M12 54C-8 75 22 90 82 55C42 77 6 76 12 54z" fill="#ff1f87"/></svg>
<h1>Corta <b>Aí</b></h1><p>Seu editor de vídeos completo,<br>grátis e no seu celular!</p><i></i>
<button class="rd" id="cfg" style="right:47px" aria-label="Configurações">${I('M12 9a3 3 0 100 6 3 3 0 000-6M10 3h4l1 3 3-1 2 4-2 3 2 3-2 4-3-1-1 3h-4l-1-3-3 1-2-4 2-3-2-3 2-4 3 1z')}</button>
<button class="rd" id="crown" style="right:0;color:#ffc21f" aria-label="Recursos">${I('M3 7l5 4 4-7 4 7 5-4-2 12H5z',1)}</button></header>
<div id="slot"></div><label class="sb">${I('M10 4a6 6 0 100 12 6 6 0 000-12M15 15l5 5')}<input id="q" type="search" placeholder="Buscar projetos..."></label>
<div class="sh"><h3 id="st">Projetos Recentes</h3><button class="pill" id="all"></button></div><div id="list"></div>
<div class="stg"><div class="ring" id="ring"><div>${db_}</div></div><div class="in"><b>Armazenamento</b><span id="use"></span></div><button class="pill" id="mng">Gerenciar ${arr}</button></div></div>
<nav id="nav">${[['Início','M3 11l9-8 9 8v10h-6v-6H9v6H3z',1],['Projetos','M4 4h16v16H4zM10 8l6 4-6 4z'],['Ferramentas','M4 20L17 7M15 4l5 5M4 4l5 2 11 14-2 1L6 9z'],['Sobre','M12 3a9 9 0 100 18 9 9 0 000-18M12 11v6M12 7v.1']].map((n,i)=>`<button data-n="${i}">${I(n[1],n[2])}${n[0]}</button>`).join('')}</nav>
<dialog id="md"></dialog>`;
nw.innerHTML=`<span class="plus">${I('M12 5v14M5 12h14')}</span><span class="tx"><b>Criar Novo Projeto</b><small>Comece a editar seus vídeos agora</small></span>${arr}`;
nw.className='';$('slot').replaceWith(nw);
let data=[],showAll=false,tab=0;
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`),mb=n=>n>=1073741824?(n/1073741824).toFixed(1)+' GB':(n/1048576).toFixed(1)+' MB';
function modal(title,html,btns=[]){const d=$('md');d.innerHTML=`<h3>${esc(title)}</h3>${html}`;for(const[t,f]of[...btns,['Fechar']]){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{d.close();f?.()};d.append(b)}d.open||d.showModal()}
async function load(){const all=await req(st('projects').getAll());all.sort((a,b)=>b.updated-a.updated);
 data=await Promise.all(all.map(async p=>{let size=0,thumb;for(const id of p.media){const m=await req(st('media').get(id));if(m){size+=m.blob?.size||0;thumb||=m.thumb}}return{p,size,thumb}}));
 list();const e=await navigator.storage?.estimate?.()||{},u=e.usage||0,q=e.quota||0;
 $('use').textContent=q?`${mb(u)} de ${mb(q)} usados`:mb(data.reduce((a,x)=>a+x.size,0))+' em mídias';$('ring').style.setProperty('--p',(q?Math.max(2,u/q*100):0)+'%')}
function list(){const q=$('q').value.trim().toLowerCase(),f=data.filter(x=>x.p.name.toLowerCase().includes(q)),v=showAll||q?f:f.slice(0,3);
 $('st').textContent=showAll?'Todos os Projetos':'Projetos Recentes';$('all').innerHTML=(showAll?'Ver menos ':'Ver Todos ')+arr;
 $('list').innerHTML=v.map(({p,size,thumb})=>{const d=new Date(p.updated),day=d.toLocaleDateString('pt-BR'),name=p.name.replace(/^(Projeto [\d/]+),.*/,'$1');
 return`<div class="pc" data-id="${p.id}"><button class="th" data-a="open" aria-label="Abrir" ${thumb?`style="background-image:url(${thumb})"`:''}>${play}</button><div class="in" data-a="open"><b>${esc(name)}</b><span>${I('M12 3a9 9 0 100 18 9 9 0 000-18M12 7v5h4')}${day===new Date().toLocaleDateString('pt-BR')?d.toLocaleTimeString('pt-BR'):day}</span><span>${db_}${mb(size)}</span></div>
 ${[['play',play,'Tocar'],['ren',pen,'Renomear'],['dup',copy,'Duplicar'],['del',trash,'Excluir']].map(a=>`<button class="ac ${a[0]}" data-a="${a[0]}" aria-label="${a[2]}">${a[1]}</button>`).join('')}<button class="dots" data-a="more" aria-label="Mais">${I('M12 5v.1M12 12v.1M12 19v.1')}</button></div>`}).join('')||`<p style="text-align:center;color:#a99dba">${q?'Nenhum projeto encontrado.':'Nenhum projeto ainda. Crie o primeiro.'}</p>`}
async function act(a,p){
 if(a==='open'||a==='play'){await open(p);if(a==='play'&&p.clips.length)window.play_();return}
 if(a==='ren'){const n=prompt('Novo nome do projeto',p.name)?.trim();if(!n)return;p.name=n;await req(st('projects','readwrite').put(p))}
 if(a==='dup'){try{const c=structuredClone(p),map={};c.id=uid();c.name=p.name+' (cópia)';c.updated=Date.now();
   for(const id of p.media){const m=await req(st('media').get(id));if(m){map[id]=uid();await req(st('media','readwrite').put({...m,id:map[id]}))}}
   c.media=Object.values(map);c.clips.forEach(x=>{if(x.mid)x.mid=map[x.mid]});await req(st('projects','readwrite').put(c))}catch{alert('Não foi possível duplicar. Verifique o espaço livre.')}}
 if(a==='del'){if(!confirm(`Apagar "${p.name}"?`))return;for(const id of p.media)await req(st('media','readwrite').delete(id));await req(st('projects','readwrite').delete(p.id))}
 if(a==='more')return modal(p.name,'',[['Abrir',()=>act('open',p)],['Renomear',()=>act('ren',p)],['Duplicar',()=>act('dup',p)],['Excluir',()=>act('del',p)]]);
 await load()}
window.play_=()=>$('play').click();
$('list').onclick=e=>{const a=e.target.closest('[data-a]'),c=e.target.closest('.pc');if(a&&c)act(a.dataset.a,data.find(x=>x.p.id===c.dataset.id).p)};
function mark_(i){tab=i;[...$('nav').children].forEach((b,n)=>b.classList.toggle('on',n===i))}
$('q').oninput=list;$('all').onclick=()=>{showAll=!showAll;mark_(showAll?1:0);list()};
$('nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;
 if(n<2){mark_(n);showAll=n===1;list();h.scrollTop=0}
 else if(n===2)modal('Ferramentas','<p>Cortar, dividir, texto, sobreposição, ajustes e exportação ficam dentro do editor.</p>',data[0]?[['Abrir último projeto',()=>act('open',data[0].p)]]:[['Criar projeto',()=>nw.click()]]);
 else modal('Sobre o Corta Aí','<p>Editor de vídeos gratuito. Funciona offline e seus arquivos ficam no seu aparelho.</p>')};
$('cfg').onclick=()=>modal('Configurações','<p>Proteja os projetos contra a limpeza automática do navegador.</p>',[['Proteger meus projetos',async()=>modal('Armazenamento',await navigator.storage?.persist?.()?'<p>Proteção ativada.</p>':'<p>O navegador não permitiu. Instalar o app pode ajudar.</p>')],...(inst.hidden?[]:[['Instalar app',()=>inst.click()]])]);
$('crown').onclick=()=>modal('Tudo liberado','<p>O Corta Aí é grátis, sem marca-d’água e sem plano pago.</p>');
$('mng').onclick=()=>modal('Gerenciar armazenamento',data.length?'<p>Toque num projeto para apagar.</p>':'<p>Nenhum projeto salvo.</p>',[...data].sort((a,b)=>b.size-a.size).map(x=>[`${x.p.name} · ${mb(x.size)}`,()=>act('del',x.p)]));
h.append(inst);inst.style.display='none';
const fit=()=>{const z=Math.min(innerWidth,480)/360;$('hw').style.zoom=z;$('nav').style.zoom=z};addEventListener('resize',fit);fit();
home=async()=>{mark_(showAll?1:0);await load()};
if(db)home();
})();
