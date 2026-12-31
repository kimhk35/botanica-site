// Art is local to this render. Never write to the garden or rebuild action controls.
function stamp(node,id) {
  const img=document.createElement('i');
  img.className='ex-token';
  img.setAttribute('aria-hidden','true');
  img.style.backgroundPosition=(id%4)*100/3+'% '+Math.floor(id/4)*100/3+'%';
  node.prepend(img);
}
function stand(plant) {
  const stage=document.createElement('div');
  stage.className='ex-stand';
  plant.before(stage);
  stage.append(plant);
}
function priceChart(plot){
  const line=plot.querySelector('polyline');
  if(!line||plot.querySelector('polygon'))return;
  const fill=line.getAttribute('stroke');
  const area=document.createElementNS(plot.namespaceURI,'polygon');
  area.setAttribute('points','0,30 '+line.getAttribute('points')+' 100,30');
  area.setAttribute('fill',fill);
  area.setAttribute('opacity','.14');
  plot.prepend(area);
  for(const pt of Array.from(line.points).slice(0,-1)) {
    const dot=document.createElementNS(plot.namespaceURI,'circle');
    dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);
    dot.setAttribute('r','1.45');dot.setAttribute('fill',fill);
    plot.append(dot);
  }
}
function planters(panel,state) {
  if(!panel||!state)return;
  const tray=document.createElement('div');
  tray.className='ex-tray';
  const n=Math.min(20,state.unlocked);
  tray.setAttribute('role','img');
  tray.setAttribute('aria-label','화분 '+n+'개 열림. 키우는 식물 '+state.plots.slice(0,n).filter(Boolean).length+'개');
  for(let i=0;i<20;i++){
    const pot=document.createElement('i');
    pot.className=i>=n?'locked':state.plots[i]?'growing':'available';
    if(i===n)pot.classList.add('next');
    tray.append(pot);
  }
  panel.querySelector('p')?.after(tray);
}
export function tradeScreen(root,route,state){
  if(!root || !['garden','auction','market','shop','breed'].includes(route))return;
  const all=(sel,fn)=>root.querySelectorAll(sel).forEach(fn);
  if(route==='garden'){
    const basket=root.querySelector('.b-list,.b-empty')?.closest('.panel');
    basket?.classList.add('ex-basket');
    all('.b-item>svg',stand);
    all('.b-empty',el=>stamp(el,6));
    all('.fair-bar>span:first-child',el=>{el.textContent='';stamp(el,8)});
  }
  if(route==='shop'){
    planters(root.querySelector('.upgrade-panel'),state);
    all('[data-action=shop-tab]',(el,i)=>{
      const n={seeds:5,equip:0,pots:4,decor:3}[el.dataset.tab];
      if(n===undefined)return;
      el.textContent=el.textContent.trim().replace(/^\S+\s+/u,'');
      stamp(el,n);
    });
  }
  if(route==='market'){
    all('.trend-fire',el=>{el.textContent='';stamp(el,6)});
    all('.trend-cell .spark',priceChart);
    all('.bank-balance',el=>stamp(el,11));
  }
  if(route==='auction'){
    all('[data-action=auction-tab]',el=>stamp(el,el.dataset.tab==='bid'?10:6));
    all('.auction-card',(el,i)=>{el.style.setProperty('--lot',String(i%3));el.dataset.lot=String(i%3)});
  }
  if(route==='breed'){
    all('.pick',el=>el.setAttribute('aria-pressed',el.classList.contains('on')?'true':'false'));
    all('.b-empty',el=>stamp(el,6));
    all('.pick>svg,.parent>svg',stand);
    all('.lab-card .panel-head h3',el=>{el.textContent=el.textContent.replace(/^🧪\s*/u,'');stamp(el,2)});
    all('.pod.empty',el=>stamp(el,5));
  }
}
export function tradePopup(root) {
  const panel=root.querySelector('.modal-wrap.fair-modal,.modal-wrap.pod-modal');
  if(!panel)return;
  panel.classList.add('trade18');
  if(panel.classList.contains('pod-modal'))return;
  const head=panel.querySelector('.modal-top');
  if(head){
    const title=head.querySelector('h2');
    title.textContent=title.textContent.replace(/^🏆\s*/u,'');
    stamp(head,8);
    const sub=panel.querySelector('.modal-sub');
    if(sub)sub.textContent=sub.textContent.replaceAll(' · ',' / ');
  }
  panel.querySelectorAll('.fair-ent>svg').forEach(stand);
}
