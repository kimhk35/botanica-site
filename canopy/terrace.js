// In the greenhouse each pot retains its native button and original save slot.
const plank = `<svg class="tr-plank" aria-hidden="true" viewBox="0 0 800 100" preserveAspectRatio="none">
  <path fill="#2c180f" opacity=".37" d="M35 58H778L800 98H22Z"/>
  <path fill="#6c3421" d="M8 38L34 4H766L792 38V88L784 92H16L8 88Z"/>
  <path fill="#e2a962" d="M8 38L33 0H767L792 38Z"/>
  <path fill="#f4cd87" d="M34 2H764L771 11H28Z"/>
  <path stroke="#9f5b35" fill="none" d="M27 12H774M19 25H781M9 37H791M190 0L186 12M627 12L632 25M370 26L369 37"/>
  <path fill="#985629" d="M8 38H792V84H8Z"/>
  <path fill="#c18747" d="M9 41H791V65Q652 57 499 61T226 61T9 74Z"/>
  <path stroke="#643419" opacity=".46" fill="none" stroke-width="1.5" d="M10 46Q102 53 165 48T343 48T555 46T790 46M10 72Q150 68 250 75T428 72T626 75T790 67M8 82Q215 76 371 81T791 78"/>
  <path stroke="#ffe4a5" fill="none" stroke-width="3" d="M9 39H791"/>
  <path fill="#6d3f25" d="M8 83H792L782 91H18Z"/>
  <path fill="#ffdea0" opacity=".42" d="M92 0H224L182 37H39ZM481 0H537L511 36H460ZM613 0H717L711 37H590Z"/>
  <g fill="#205044" stroke="#e5c686" stroke-width="2"><rect x="5" y="38" width="20" height="49" rx="3"/><rect x="775" y="38" width="20" height="49" rx="3"/></g>
  <g fill="#f8d68e"><circle cx="15" cy="47" r="3"/><circle cx="15" cy="78" r="3"/><circle cx="785" cy="47" r="3"/><circle cx="785" cy="78" r="3"/></g>
</svg>`;
const watering = `<svg class="tr-can" viewBox="0 0 145 86" aria-hidden="true"><ellipse cx="78" cy="75" rx="49" ry="7" fill="#27230d" opacity=".34"/>
 <path d="M45 45C38 8 104-11 111 41M96 31C144 4 151 80 99 57" stroke="#294836" stroke-width="8" fill="none"/>
 <path d="M45 44C38 8 104-11 111 41M96 31C144 4 151 80 99 57" stroke="#9dc7a2" stroke-width="4" fill="none"/>
 <path fill="#387c72" stroke="#2b5d56" stroke-width="2" d="M50 51L17 28 9 33 56 72 64 59Z"/>
 <path d="M55 59L13 30" stroke="#b5dec0" stroke-width="3"/>
 <path fill="#c9903b" d="M10 19L2 34 19 36 23 29Z"/><path d="M11 20L3 34" stroke="#ffe5a3" stroke-width="4"/>
 <path d="M44 34L46 68C47 78 106 79 109 68L111 34Z" fill="#62978a" stroke="#375b52" stroke-width="2"/>
 <path d="M86 39L109 34 107 68Q105 73 84 74Z" fill="#255b50"/><ellipse cx="77" cy="34" rx="34" ry="7" fill="#224e44" stroke="#b6d2a8" stroke-width="3"/>
 <path d="M49 59L48 42M54 56V44" stroke="#e1f8ce" stroke-width="2" opacity=".66"/><path d="M46 64Q75 74 109 64" stroke="#b7dfb6" stroke-width="2" fill="none"/>
 <path fill="#ffde89" d="M72 46Q63 55 68 60Q73 64 77 59Q79 55 72 46Z"/></svg>`;
const icons={
 lens:'M17 17L23 23M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0M7 11h8m-4-4v8',
 grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
 add:'M12 5V19M5 12H19',unlock:'M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0M12 14V17',
 sprout:'M12 21V11C7 13 3 10 3 5C8 4 12 6 12 11C12 5 15 3 21 3C21 9 18 11 12 11M4 22Q12 17 20 22'
};
const icon=k=>`<svg class="tr-icon" aria-hidden="true" viewBox="0 0 26 26"><path d="${icons[k]}"/></svg>`;
const countLabel = (s)=>'화분 '+s.plots.filter(Boolean).length+' / '+s.unlocked;
export function installTerrace({state,ui,plants,art,pot,thirsty,esc,season,weather}){
 const home=document.getElementById('view'),modal=document.getElementById('modalRoot');
 let last,stage,grid,cards=[],cols=0,slot=-1,zoom=false;
 const sizes=typeof ResizeObserver==='function'?new ResizeObserver(()=>arrange()):null;
 if(!sizes)window.addEventListener('resize',()=>arrange());
 function arrange(){
   if(!stage?.isConnected||!grid||!cards.length)return;
   const w=grid.clientWidth;
   const next=zoom?(w<302?1:w<580?2:3):(w<302?2:w<467?3:4);
   if(cols===next)return;
   cols=next;
   const focused=document.activeElement;
   const shelf=document.createDocumentFragment();
   for(let i=0;i<cards.length;i+=cols){
     const row=document.createElement('div');
     row.className='tr-row';
     row.innerHTML=plank;
     row.append(...cards.slice(i,i+cols));
     shelf.append(row);
   }
   grid.style.setProperty('--tr-count',String(cols));
   grid.replaceChildren(shelf);
   if(cards.includes(focused))focused.focus({preventScroll:true});
 }
 function zoomText(){
   const btn=stage.querySelector('[data-tr-zoom]');
   stage.classList.toggle('tr-zoom',zoom);
   btn.setAttribute('aria-pressed',String(zoom));
   btn.innerHTML=icon(zoom?'grid':'lens')+(zoom?'기본 보기':'크게 보기');
 }
 home.addEventListener('click',event=>{
    if(!event.target.closest('[data-tr-zoom]')||ui.route!=='garden')return;
    zoom=!zoom;zoomText();arrange();
 });
 // A comparison always uses the actually selected species. No future progress is saved.
 const addPreview=()=>{
   const viewer=modal.querySelector('.observatory');
   if(!viewer||viewer.querySelector('[data-tr-compare]'))return;
   const inspect=modal.querySelector('[data-inspect]');
   const s=state();
   const p=s?.plots[Number(inspect?.dataset.inspect)];
   if(!p||!plants[p.speciesId])return;
   const el=document.createElement('button');
   el.type='button';el.dataset.trCompare='';
   el.setAttribute('aria-pressed','false');el.innerHTML=icon('sprout')+'다 자란 모습과 비교';
   viewer.append(el);
   el.onclick=()=>{
     const on=!viewer.classList.contains('tr-compare');
     viewer.classList.toggle('tr-compare',on);
     el.setAttribute('aria-pressed',String(on));
     el.innerHTML=icon('sprout')+(on?'한 그루만 보기':'다 자란 모습과 비교');
     if(on) {
       viewer.insertAdjacentHTML('beforeend','<div class="tr-grown">'+art(plants[p.speciesId],100)+'</div><span class="tr-note">선택한 날</span><span class="tr-note tr-note-grown">다 자란 예시</span>');
     } else viewer.querySelectorAll('.tr-grown,.tr-note').forEach(x=>x.remove());
   };
 };
 new MutationObserver(addPreview).observe(modal,{childList:true,subtree:true});
 return function drawTerrace(){
   const frame=home.querySelector('.garden-panel');
   if(frame===last)return;
   sizes?.disconnect();
   last=frame;
   cards=[];grid=null;stage=null;cols=0;
   if(!frame||ui.route!=='garden')return;
   const s=state();
   if(slot!==ui.slot){zoom=false;slot=ui.slot}
   const sky=frame.querySelector('.gw');
   grid=frame.querySelector('.garden-grid');
   if(!grid||!sky)return;
   const wx=weather(s.day)[0],sun=wx==='맑음'||wx==='더위';
   stage=document.createElement('div');
   stage.className='tr-stage tr-'+season().id+(sun?' tr-sun':'')+(wx==='비'?' tr-rain':'');
   stage.dataset.theme=s.decor.theme;
   stage.innerHTML='<div class="tr-depth" aria-hidden="true"></div><div class="tr-flecks" aria-hidden="true"></div>';
   frame.classList.add('tr-panel');
   frame.append(stage);stage.append(sky,grid);
   frame.querySelector('.glass-bar')?.classList.add('tr-journal');
   sky.querySelector('.glass-caption')?.insertAdjacentHTML('beforeend','<button type="button" data-tr-zoom></button>');
   zoomText();
   const all=[...grid.querySelectorAll('.plot')];
   cards=all.filter(card=>card.matches('[data-action="pot"]'));
   const lock=all.find(card=>card.matches('[data-action="unlock-slot"]'));
   const details=document.createElement('div');
   details.className='tr-capacity';
   details.innerHTML='<span>'+icon('sprout')+countLabel(s)+'</span>';
   if(lock){
     const cost=lock.querySelector('small')?.textContent;
     lock.className='tr-open';
     lock.innerHTML=icon('unlock')+'화분 늘리기 <b>'+esc(cost||'')+'</b>';
     lock.setAttribute('aria-label','화분 늘리기 '+(cost||''));
     details.append(lock);
   }
   stage.append(details);
   cards.forEach((card,index)=>{
     const p=s.plots[index];
     if(!p){
       card.insertAdjacentHTML('beforeend','<div class="tr-pot"><svg viewBox="0 0 160 151" aria-hidden="true">'+pot()+'</svg></div>');
       const plus=card.querySelector('.empty-plus');
       if(plus)plus.innerHTML=icon('add');
     } else {
       const status=card.querySelector('.plot-status');
       if(status)status.textContent=p.progress>=100?'수확하기':p.health<20?'돌봄 필요':Math.round(p.progress)+'% 자람';
       const flag=card.querySelector('.pot-badge.ready');
       if(flag)flag.textContent='수확';
       const meter=card.querySelector('.growth-track');
       if(meter)meter.title='성장 '+Math.round(p.progress)+'%';
       if(thirsty(p))card.classList.add('tr-dry');
     }
   });
   const title=home.querySelector('.bench-side .panel-head h3');
   if(title)title.innerHTML=watering+'씨앗 주머니';
   const basket=home.querySelector('.bench-side .b-empty');
   if(basket&&basket.textContent.includes('바구니'))basket.innerHTML='<svg class="tr-basket" aria-hidden="true" viewBox="0 0 96 68"><ellipse cx="48" cy="62" rx="37" ry="5" fill="#81582b40"/><path fill="none" stroke="#835035" stroke-width="6" d="M20 34C20 -5 76 -5 76 34"/><ellipse cx="48" cy="32" rx="41" ry="10" fill="#723918" stroke="#efb357" stroke-width="4"/><path d="M7 32Q47 48 89 32L77 58Q48 68 19 58Z" fill="#d19549" stroke="#965628" stroke-width="3"/><path fill="none" stroke="#92592e" stroke-width="2" d="M10 41Q48 55 86 41M16 50Q48 62 80 50M22 36L30 61M35 39L39 63M48 40V64M61 39L57 63M74 36L66 61"/><path d="M8 32Q49 46 88 32" stroke="#ffe59b" stroke-width="5" fill="none"/></svg>바구니가 비었어요.<br>금빛 이름표가 달린 화분을 눌러 수확해 보세요.';
   arrange();sizes?.observe(grid);
 }
}
