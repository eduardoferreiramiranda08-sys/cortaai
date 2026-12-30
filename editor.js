(()=>{
const I=d=>`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const P_='M7 4l13 8-13 8z',FULL='M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5';
const el_=(t,id,h='')=>{const e=document.createElement(t);if(id)e.id=id;e.innerHTML=h;return e};
const btn=(id,icon,label,fn)=>{const b=$(id)||el_('button',id);b.className='';b.innerHTML=I(icon)+(label?`<span>${label}</span>`:'');b.setAttribute('aria-label',label||id);if(fn)b.onclick=fn;return b};
const css=el_('style');css.textContent=`
#ed{background:#0c0314;color:#f6f0fb;font-family:Roboto,system-ui,sans-serif;user-select:none}
#ed svg,#sht svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
#ed button,#ed select{display:flex;align-items:center;justify-content:center;gap:5px;background:#1a0a27;border:1px solid #37194a;border-radius:11px;color:#f6f0fb;padding:0 8px;min-height:40px;font-size:11px}
#ed button:disabled{opacity:.35}
#top,#tr,#bot{display:flex;align-items:center;gap:6px;padding:6px 8px;flex:none}#top{overflow-x:auto;gap:4px}#ed #top button{padding:0 6px;gap:3px}#ed #top #bk{min-width:36px}#ed #asp{min-height:40px}
#ed #stage{position:relative;min-height:90px;background:linear-gradient(150deg,#14041f 30%,#3a0850 48%,#12031c 52%,#21052f)}
#ed #stage canvas{background:#000}
#ed #pp{position:absolute;left:50%;top:50%;margin:-26px;width:52px;height:52px;border-radius:50%;background:#12061ccc}
#ed #fs{position:absolute;right:8px;bottom:8px;width:40px}
#tr{justify-content:space-between;gap:2px;border-block:1px solid #2a1239}#ed #tr button{background:none;border:0;min-width:34px;padding:0 4px}
#ed #tr #cut{background:#ff1878;padding:0 10px;font-weight:700}#ed #tr #pl{width:44px;height:44px;border:2px solid #ff1878;border-radius:50%}
#time{font-size:11px;white-space:nowrap}
#work{display:flex;height:clamp(150px,34dvh,270px);flex:none}
#side{width:70px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;padding:6px 5px;flex:none}#ed #side button{flex-direction:column;gap:1px;font-size:9.5px;min-height:44px;flex:none;white-space:normal}
#ed #tl{flex:1;overflow:auto;background:#0c0314;overscroll-behavior:contain}
#ed #in{min-width:100%;margin-left:0}#ed #ruler{position:sticky;top:0;z-index:3;height:26px;background:#0c0314;color:#d9cbe6}
#ed #ruler span{height:14px;top:4px;border-color:#5a3a70}
.row{position:absolute;left:0;right:0;height:46px;border-radius:8px;background:#170823}
#ed .c{height:46px;border:1.5px solid #8b3bd1;background-color:#35124f;border-radius:8px;padding:2px 14px;z-index:1;touch-action:pan-x pan-y}
#ed .c.audio{background-color:#2b0a55;background-size:100% 100%;background-repeat:no-repeat}#ed .c.text{background-color:#6b1650}
#ed .c.sel{border:2px solid #ff3d97;touch-action:none}.c small{position:absolute;right:15px;bottom:2px}
.c i{position:absolute;top:0;bottom:0;width:13px;background:#fff;display:none}.c i:after{content:"";position:absolute;left:5px;top:14px;height:16px;border-left:3px solid #35124f}.c.sel i{display:block}
#ed #layer{position:sticky;left:0;width:calc(100vw - 76px);border-style:dashed;position:absolute;height:40px}
#ed #ph{background:#ff1878;width:3px;z-index:4}#ph:before{content:attr(data-t);position:absolute;top:0;left:0;background:#ff1878;border-radius:6px;padding:2px 5px;font-size:10px;white-space:nowrap}
#bot{margin:0 6px 6px;border:1px solid #37194a;border-radius:18px;background:#170823;gap:0;padding:5px}
#ed #bot button{flex:1;flex-direction:column;gap:2px;background:none;border:0;min-height:48px;padding:0;font-size:9.5px;min-width:0}#ed #bot #exp{background:#ff1878;border-radius:13px;flex:1.3}
#sht{position:fixed;left:0;right:0;bottom:0;z-index:20;max-height:55dvh;overflow:auto;background:#1a0a27;border-top:2px solid #ff1878;border-radius:18px 18px 0 0;padding:10px 10px calc(10px + env(safe-area-inset-bottom))}
#sht header{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}#sht button{min-height:42px}
#opts{display:flex;flex-wrap:wrap;gap:8px}#sht #props{max-height:none;padding:0}#sht #lib{flex-wrap:wrap}
@media(orientation:landscape){#work{height:38dvh}#top,#tr,#bot{padding-block:2px}#ed #bot button{min-height:40px}}`;
document.head.append(css);
const ed=$('ed'),stage=$('stage'),tl=$('tl'),box=$('in'),zoom=$('zoom'),oldBars=[...ed.querySelectorAll(':scope>.bar:not(#lib)')];
const sheet=el_('div','sht','<header><b></b><button>Fechar</button></header><div id="opts"></div>');sheet.hidden=true;document.body.append(sheet);
sheet.append($('props'),$('lib'),zoom);sheet.querySelector('header button').onclick=()=>sheet.hidden=true;
let only=null,muted=false;
function show(title,o={}){sheet.hidden=false;sheet.querySelector('b').textContent=title;const box_=$('opts');box_.innerHTML='';
 for(const[t,f]of o.list||[]){const b=el_('button');b.textContent=t;b.onclick=()=>{sheet.hidden=true;f()};box_.append(b)}
 only=o.only;$('props').hidden=only===undefined;$('lib').hidden=!o.lib;zoom.hidden=!o.zoom;if(only!==undefined)props()}
const set=o=>{const c=clip();if(c){Object.assign(c,o);commit()}else alert('Selecione um clipe na timeline.')};
const pick=accept=>{const f=$('file');f.accept=accept;f.click()};
const jump=dir=>{const pts=[0,total(),...P.clips.flatMap(c=>[c.s,c.s+c.d])].sort((a,b)=>a-b);const t=dir>0?pts.find(p=>p>T+.05):pts.reverse().find(p=>p<T-.05);pause();T=t??T;mark()};
const toggle=()=>playing?pause():play();
const top_=el_('div','top');ed.prepend(top_);
top_.append(btn('bk','M15 5l-7 7 7 7','',()=>$('back').click()),btn('proj','M4 8h16v12H4zM4 8l2-4 14 1-1 3','Projeto ▾',()=>show('Projeto: '+P.name,{list:[['Renomear',()=>{const n=prompt('Nome do projeto',P.name)?.trim();if(n){P.name=n;save()}}],['Ver projetos',()=>$('back').click()]]})),$('asp'),btn('undo','M9 7L4 12l5 5M4 12h11a5 5 0 010 10','Desfazer'),btn('redo','M15 7l5 5-5 5M20 12H9a5 5 0 000 10','Refazer'),$('back'));
$('back').hidden=true;$('asp').add(new Option('3:4'));$('asp').add(new Option('4:5'));
stage.append(btn('pp',P_,'',toggle),btn('fs',FULL,'',()=>document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen?.()));
const trp=el_('div','tr');stage.after(trp);
trp.append(btn('cut','M6 9a3 3 0 100-6 3 3 0 000 6M6 21a3 3 0 100-6 3 3 0 000 6M8 8l12 10M8 16L20 6','Cortar',()=>show('Cortar',{list:['split','cutL','cutR','dup'].map((id,i)=>[['Dividir','Aparar início','Aparar fim','Duplicar'][i],()=>$(id).onclick()])})),$('time'),btn('pv','M18 5L8 12l10 7zM6 5v14','',()=>jump(-1)),btn('pl',P_,'',toggle),btn('nx','M6 5l10 7-10 7zM18 5v14','',()=>jump(1)),
btn('mute','M4 9h4l5-4v14l-5-4H4zM16 9c2 2 2 4 0 6','',()=>{audio();muted=!muted;muted?master.disconnect(ac.destination):master.connect(ac.destination);$('mute').style.opacity=muted?.35:1}),
btn('cf','M12 9a3 3 0 100 6 3 3 0 000-6M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3','',()=>show('Ajustes do editor',{zoom:1,list:[['Tela cheia do app',()=>$('full').onclick()],['Diagnóstico',()=>$('diag').onclick()]]})));
const work=el_('div','work'),side=el_('div','side');trp.after(work);work.append(side);
side.append(btn('am','M12 5v14M5 12h14','Adicionar mídia',()=>{$('file').accept='video/*,image/*,audio/*';show('Mídias: toque para colocar na timeline',{lib:1})}),btn('au','M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0M20 16a3 3 0 11-6 0 3 3 0 016 0','Áudio',()=>{show('Mídias: toque para colocar na timeline',{lib:1});pick('audio/*')}),btn('txt','M5 6V4h14v2M12 4v16M9 20h6','Texto'),
btn('stk','M12 3a9 9 0 100 18 9 9 0 000-18M8 14q4 4 8 0M9 9v.1M15 9v.1','Stickers',()=>show('Stickers',{list:['😀','😂','😍','🔥','❤️','👍','⭐','🎉'].map(s=>[s,()=>add({kind:'text',text:s,color:'#ffffff',size:150,font:'sans-serif',d:3,tr:1,s:T})])})),
btn('fx','M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z','Efeitos',()=>show('Efeitos',{list:[['Fade entrada',()=>set({fi:1})],['Fade saída',()=>set({fo:1})],['Desfoque',()=>set({blur:6})],['Espelhar',()=>set({flip:clip()?.flip?0:1})],['Sem efeitos',()=>set({fi:0,fo:0,blur:0,flip:0})]]})));
work.append(tl);
const bot=el_('div','bot');work.after(bot);const panel=(t,l)=>()=>show(t,{only:l});
const filt=(bri,con,sat)=>()=>set({bri,con,sat});
bot.append(btn('split','M9 4H6v16h3M15 4h3v16h-3','Dividir'),btn('spd','M4 18a9 9 0 1116 0M12 14l4-4','Velocidade',panel('Velocidade',['Velocidade'])),btn('vl','M4 9h4l5-4v14l-5-4H4zM16 9c2 2 2 4 0 6','Volume',panel('Volume',['Volume','Fade in (s)','Fade out (s)'])),
btn('flt','M12 3a5 5 0 100 10 5 5 0 000-10M8 11a5 5 0 100 10 5 5 0 000-10M16 11a5 5 0 100 10 5 5 0 000-10','Filtros',()=>show('Filtros',{list:[['Original',filt(100,100,100)],['Vivo',filt(105,115,145)],['Preto e branco',filt(100,110,0)],['Suave',filt(110,85,90)],['Escuro',filt(75,115,100)]]})),
btn('adj','M4 6h16M4 12h16M4 18h16M9 4v4M15 10v4M8 16v4','Ajustar',panel('Ajustar',null)),btn('del','M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13','Excluir'),btn('exp','M12 15V3M7 8l5-5 5 5M5 14v6h14v-6','Exportar'));
const hid=el_('div');hid.hidden=true;hid.append($('play'),$('cutL'),$('cutR'),$('dup'),$('full'),$('diag'));ed.append(hid);oldBars.forEach(b=>b.remove());
const layer=el_('button','layer','+ Adicionar camada');layer.onclick=e=>{e.stopPropagation();P.layers=(P.layers||0)+1;save();render()};
const waves=new Map();
async function wave(m){if(waves.has(m.id))return;waves.set(m.id,'');try{const blob=await(await fetch(m.url)).blob();if(blob.size>25e6)return;
 const buf=await new OfflineAudioContext(1,1,8000).decodeAudioData(await blob.arrayBuffer()),d=buf.getChannelData(0),n=160,step=Math.max(1,d.length/n|0);let path='';
 for(let i=0;i<n;i++){let p=0;for(let j=i*step;j<(i+1)*step;j+=8)p=Math.max(p,Math.abs(d[j]||0));const h=Math.max(1,p*18);path+=`M${i*2+1} ${22-h}V${22+h}`}
 waves.set(m.id,`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 44' preserveAspectRatio='none'><path d='${path}' stroke='#9b30ff'/></svg>`)}")`);nodes.forEach(x=>x.sig='');render()}catch{}}
let rows=[];
render=function(){if(!P)return;const t0=performance.now(),max=Math.max(2,...P.clips.map(c=>c.tr)),n=max+1+(P.layers||0);
 rows=[0,2,1];for(let i=3;i<n;i++)rows.push(i);const y=tr=>28+rows.indexOf(tr)*51;
 const W=Math.max(tl.clientWidth,total()*pps+200);box.style.width=W+'px';box.style.height=y(rows.at(-1))+51+44+'px';
 const step=pps>=100?1:pps>=40?2:pps>=20?5:10;let h='';for(let s=0;s<=W/pps;s+=step)h+=`<span style="left:${s*pps}px">${s}s</span>`;$('ruler').innerHTML=h;
 box.querySelectorAll('.row').forEach(r=>r.remove());for(const tr of rows){const r=el_('div');r.className='row';r.style.top=y(tr)+'px';box.prepend(r)}
 layer.style.top=y(rows.at(-1))+51+'px';box.append(layer);
 const ids=new Set();for(const c of P.clips){ids.add(c.id);let d=nodes.get(c.id);if(!d){d=el_('div');d.dataset.id=c.id;nodes.set(c.id,d)}if(!d.isConnected)box.append(d);
  const m=media[c.mid],label=c.kind==='text'?c.text:m?.name||'';if(c.kind==='audio'&&m)wave(m);
  const sig=[c.s,c.d,pps,y(c.tr),c.id===sel,label].join('|');if(d.sig===sig)continue;d.sig=sig;
  d.className=`c ${c.kind}${c.id===sel?' sel':''}`;d.style.cssText=`transform:translateX(${c.s*pps}px);width:${c.d*pps}px;top:${y(c.tr)}px`;
  if(c.kind==='audio')d.style.backgroundImage=waves.get(c.mid)||'';else if(m?.thumb)d.style.backgroundImage=`url(${m.thumb})`;
  d.textContent=c.kind==='audio'?'♫':label;d.insertAdjacentHTML('beforeend',`<small>${c.d.toFixed(1)}s</small><i data-h="l" style="left:0"></i><i data-h="r" style="right:0"></i>`)}
 for(const[id,d]of nodes)if(!ids.has(id)){d.remove();nodes.delete(id)}tlMs=performance.now()-t0;head();mark()};
const oh=head;head=function(){oh();$('ph').dataset.t=fmt(T);if(playing){const x=T*pps;if(x>tl.scrollLeft+tl.clientWidth-30||x<tl.scrollLeft)tl.scrollLeft=x-30}};
const icons=()=>{for(const id of['pl','pp'])$(id).innerHTML=I(playing?'M8 5v14M16 5v14':P_);$('pp').hidden=playing};
const op=play,os=pause;play=function(){op();icons()};pause=function(){os();icons()};
const opr=props;props=function(){opr();const c=clip();if(only)[...$('props').children].forEach(l=>l.hidden=!only.includes(l.firstChild.textContent));
 if(!c&&only!==undefined)$('props').textContent='Selecione um clipe na timeline.';
 const av=c&&(c.kind==='video'||c.kind==='audio');$('spd').disabled=$('vl').disabled=!av;$('flt').disabled=!c||c.kind==='audio';$('adj').disabled=$('del').disabled=$('split').disabled=!c};
box.onclick=e=>{if(rec)return;const d=e.target.closest('.c');if(d){sel=d.dataset.id;render();props();return}pause();T=Math.min(total(),Math.max(0,(e.clientX-box.getBoundingClientRect().left)/pps));sel=null;render();props()};
box.onpointerdown=ev=>{const d=ev.target.closest('.c');if(!d||rec||d.dataset.id!==sel)return;const c=clip(),o={...c},x=ev.clientX,y0=ev.clientY,side_=ev.target.dataset.h,av=c.kind==='video'||c.kind==='audio',dur=media[c.mid]?.dur;let moved=false;
 d.setPointerCapture(ev.pointerId);
 d.onpointermove=m=>{let dx=(m.clientX-x)/pps;if(Math.abs(m.clientX-x)<4&&Math.abs(m.clientY-y0)<12&&!moved)return;moved=true;
  if(side_==='l'){dx=Math.max(-o.s,Math.min(o.d-.1,dx));if(av)dx=Math.max(-o.in/o.sp,dx);c.s=o.s+dx;c.d=o.d-dx;if(av)c.in=o.in+dx*o.sp}
  else if(side_==='r'){c.d=Math.max(.1,o.d+dx);if(av&&dur)c.d=Math.min(c.d,(dur-c.in)/c.sp)}
  else{c.s=Math.max(0,o.s+dx);const r=rows[Math.max(0,Math.min(rows.length-1,rows.indexOf(o.tr)+Math.round((m.clientY-y0)/51)))];c.tr=r}
  d.style.transform=`translateX(${c.s*pps}px)`;d.style.width=c.d*pps+'px';d.style.top=28+rows.indexOf(c.tr)*51+'px';mark()};
 d.onpointerup=d.onpointercancel=()=>{d.onpointermove=d.onpointerup=d.onpointercancel=null;d.sig='';if(moved)commit()}};
icons();
})();
