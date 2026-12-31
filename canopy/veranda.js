// Greenhouse lenses only read the current pots. They never write to the garden.
const lenses={water:'수분',nutrition:'영양',health:'건강'};
const views=new WeakMap();
function make(tag,cls,caption){
 const e=document.createElement(tag);e.className=cls;
 if(caption)e.textContent=caption;
 if(tag==='button')e.type='button';
 return e;
}
function emblem(i){
 const mark=make('i','vr-item');
 mark.setAttribute('aria-hidden','true');
 mark.style.backgroundPosition=(i%4)*100/3+'% '+Math.floor(i/4)*100/3+'%';
 return mark;
}
function leaf(x,y,angle,scale=1){
 return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})"><path d="M0 0Q9-10 24 1C17 9 6 15 0 0" fill="url(#vr-glaze)" stroke="#133e2b" stroke-width=".6"/><path d="M1 0Q9 4 21 1M10 2L14-1M13 2l3 3" fill="none" stroke="#e0ec8f" stroke-width=".9" opacity=".72"/></g>`
}
const fringe=`<svg class="vr-vines" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="vr-glaze" x1=".1" y1=".2" x2=".28" y2="1"><stop stop-color="#dccd5d"/><stop offset=".44" stop-color="#88b53d"/><stop offset=".5" stop-color="#54832d"/><stop offset="1" stop-color="#154b31"/></linearGradient><radialGradient id="vr-pearl" cx=".36" cy=".3"><stop stop-color="#fff"/><stop offset=".72" stop-color="#ffe573"/><stop offset="1" stop-color="#ca7026"/></radialGradient></defs>
 <g fill="none" stroke="#385627" stroke-width="2.9"><path d="M-5 121Q10 80 3 54T13-8Q50 17 102-5M405 72Q389 51 398-10Q357 17 303-6"/></g>
 ${[[6,91,86,.85],[4,64,62,.78],[4,42,70,.72],[7,31,98],[7,13,61,.8],[11,1,27],[22,2,-5],[40,4,20,.8],[54,4,1,.83],[76,1,22,.7],[89,0,5,.72],[198,-3,23,.8],[205,-5,62,.61],[298,-1,8,.65],[332,2,159,.88],[342,3,147,.83],[357,2,175,.82],[369,5,153],[388,1,169],[400,5,143],[398,16,105,.85],[396,28,79,.93],[396,48,92,.85],[399,63,72,.68]].map(e=>leaf(...e)).join('')}
 <g fill="url(#vr-pearl)"><circle cx="39" cy="9" r="2.7"/><circle cx="44" cy="11" r="2"/><circle cx="356" cy="8" r="3.2"/><circle cx="361" cy="9" r="2.4"/><circle cx="366" cy="12" r="1.9"/></g>
</svg>`;
function weatherLine(root,ui){
 const strip=root.querySelector('.status-strip');
 if(!strip)return;
 const headline=make('div','vr-news');
 const fold=make('button','vr-day');
 const season=strip.querySelector('.season small');
 fold.append(emblem(3),make('span','','정원 소식'));
 fold.setAttribute('aria-label','계절과 시세 및 이야기 목표가 담긴 정원 소식 '+(season?.textContent||''));
 strip.before(headline);
 strip.id='vr-today';
 fold.setAttribute('aria-controls',strip.id);
 headline.append(fold,...strip.querySelectorAll('button'));
 const toggle=()=>{strip.hidden=!ui.expanded;fold.setAttribute('aria-expanded',String(ui.expanded))};
 fold.onclick=()=>{ui.expanded=!ui.expanded;toggle()};
 toggle();
}
function instruments(stage,actions,ui,s){
 const bar=make('div','vr-lenses');
 bar.id='vr-lenses';
 bar.setAttribute('role','group');bar.setAttribute('aria-label','화분별로 볼 정보');
 const toggle=make('button','vr-scope','상태 보기');
 toggle.setAttribute('aria-controls',bar.id);
 const cards=Array.from(stage.querySelectorAll('.plot[data-plot]'),card=>{
   const id=Number(card.dataset.plot),pot=s.plots[id],base=card.getAttribute('aria-label');
   const meter=make('span','vr-gauge'),readout=make('span',''),track=make('i','');
   meter.append(readout,track);meter.setAttribute('aria-hidden','true');card.append(meter);
   return {card,pot,base,readout,track};
 });
 const select=key=>{
   ui.lens=key;
   stage.dataset.lens=key;
   bar.hidden=!key;
   toggle.setAttribute('aria-expanded',String(!!key));
   toggle.replaceChildren(emblem(key?3:14),document.createTextNode(key?'성장 보기':'상태 보기'));
   for(const btn of bar.children)btn.setAttribute('aria-pressed',String(btn.dataset.read===key));
   for(const {card,pot,base,readout,track} of cards){
     const n=Math.round(pot[key]??0);
     readout.textContent=key?lenses[key]+' '+n+'%':'';
     track.style.setProperty('--level',n+'%');
     card.setAttribute('aria-label',key?base+' '+readout.textContent:base);
   }
 };
 for(const [k,caption] of Object.entries(lenses)){
   const b=make('button','',caption);
   b.dataset.read=k;
   b.onclick=()=>select(k);
   bar.append(b);
 }
 toggle.onclick=()=>select(ui.lens?'':'water');
 const day=actions.querySelector('[data-action=next-day]');
 // During the introduction the guide targets the original day button explicitly.
 if(s.tutorial?.done){
   if(cards.length)day.replaceWith(toggle);
   else{
     const seeds=make('button','vr-seeds','씨앗 찾기');seeds.prepend(emblem(5));
     seeds.onclick=()=>{const seed=document.querySelector('#view .seed-grid button:enabled,#view .sd-pocket button[data-route=shop]');seed?.focus({preventScroll:true});seed?.scrollIntoView({block:'center'})};
     day.replaceWith(seeds);
   }
   stage.before(bar);select(cards.length?ui.lens:'');
 }
}
function atmosphere(stage,s,ui){
 const grid=stage.querySelector('.garden-grid');
 stage.insertAdjacentHTML('beforeend',fringe);
 const old=ui.before;
 ui.before=s.plots.map(p=>p&&{uid:p.uid,water:p.water,nutrition:p.nutrition});
 const sameDay=ui.day===s.day;ui.day=s.day;
 if(sameDay&&old)for(const card of grid.querySelectorAll('.plot[data-plot]')){
   const i=Number(card.dataset.plot),before=old[i],now=s.plots[i];
   if(!before||before.uid!==now.uid)continue;
   const water=before.water<now.water;
   if(!water&&before.nutrition>=now.nutrition)continue;
   const spritz=make('span','vr-spritz'+(water?'':' vr-feed'));
   spritz.setAttribute('aria-hidden','true');
   for(let n=0;n<7;n++){
     const bit=make('i','');
     bit.style.setProperty('--left',25+n*8+'%');bit.style.animationDelay=n%3*.11+n*.04+'s';
     spritz.append(bit);
   }
   card.append(spritz);
   setTimeout(()=>spritz.remove(),1500);
 }
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('reduce-motion'))return;
 const depth=stage.querySelector('.tr-depth'),rays=stage.querySelector('.tr-flecks');
 let frame=0;
 const lean=x=>{
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
     if(!stage.isConnected)return;
     depth.style.transform='translateX('+(-x*1.6)+'%)';
     rays.style.transform='translateX('+(x*1.7)+'%)';
   })
 };
 stage.onpointermove=e=>{
   if(e.pointerType!=='mouse')return;
   const box=stage.getBoundingClientRect();
   lean(2*(e.clientX-box.left)/box.width-1);
 };
 stage.onpointerleave=()=>lean(0);
}
export function veranda(root,s){
 const stage=root.querySelector('.tr-stage'),actions=root.querySelector('.bench-actions');
 if(!stage||!actions||stage.classList.contains('vr-glass'))return;
 stage.classList.add('vr-glass');
 const ui=views.get(s)||{expanded:false,lens:''};
 views.set(s,ui);
 weatherLine(root,ui);
 const book=root.querySelector('.story-bar');
 if(book)book.classList.add('vr-book');
 actions.classList.add('vr-actions');
 for(const [act,i,label] of [['water-all',0,'모두 물주기'],['harvest-all',6,'모두 수확'],['next-3days',2,'3일 보내기']]){
   const el=actions.querySelector('[data-action="'+act+'"]');
   if(!el)continue;
   const key=el.querySelector('kbd');
   el.replaceChildren(emblem(i),document.createTextNode(label));
   if(key)el.append(key);
 }
 instruments(stage,actions,ui,s);
 atmosphere(stage,s,ui);
}
