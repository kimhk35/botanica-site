// The turntable is a view into this save's existing collection. No copied species or rewards.
const bookmarks = new WeakMap();
export function herbarium(root, s, {plants, art, known, esc, level, open}) {
  const anchor = root.querySelector('.taxonomy-row');
  if (!anchor || root.querySelector('.hb-case')) return;
  const found = new Set(s.discovered);
  const plots = new Map();
  s.plots.forEach((plot, i) => {
    if (plot && (!plots.has(plot.speciesId) || s.plots[plots.get(plot.speciesId)].progress < plot.progress))
      plots.set(plot.speciesId, i);
  });
  const pending = p => !found.has(p.id) && (plots.has(p.id) || s.seeds[p.id] > 0);
  const rows = [];
  for (const p of Object.values(plants)) (rows[p.baseIndex] ||= [])[p.variantId] = p;
  const totals = rows.map(row => row.filter(p=>found.has(p.id)).length);
  const recent = [...s.discovered].reverse().find(id=>plants[id]);
  const selected = bookmarks.get(s) || {id: recent || rows.flat().find(pending)?.id || rows[0][0].id, filter:0};
  bookmarks.set(s, selected);
  const filters = [
    ['모든 식물',rows],
    ['새 수집 후보',rows.filter(row=>row.some(pending))],
    ['수집 중',rows.filter((_,i)=>totals[i] > 0 && totals[i] < 10).sort((a,b)=>totals[b[0].baseIndex]-totals[a[0].baseIndex])],
    ['완전 정복',rows.filter((_,i)=>totals[i]===10)]
  ];
  if (!filters[selected.filter][1].includes(rows[plants[selected.id].baseIndex])) selected.filter=0;
  const wrap = document.createElement('section');
  wrap.className='hb-case';
  wrap.setAttribute('aria-label','품종 회전 진열장');
  wrap.innerHTML=`<div class="hb-dome" role="group" aria-label="옆으로 밀어 품종 바꾸기">
    <div class="hb-carousel" aria-hidden="true"><div class="hb-turn"></div><div class="hb-items"></div></div>
    <button type="button" data-spin="-1" aria-label="이전 품종">‹</button>
    <button type="button" data-spin="1" aria-label="다음 품종">›</button>
    <span class="hb-plate"></span>
  </div>
  <div class="hb-desk">
    <div class="hb-title"><h3>품종 진열장</h3><span></span></div>
    <div class="hb-picker">
      <select aria-label="진열할 식물 범위">${filters.map(([name,group],i)=>`<option value="${i}" ${group.length?'':'disabled'}>${name} (${group.length})</option>`).join('')}</select>
      <select aria-label="기초 식물 선택"></select>
    </div>
    <div class="hb-keys" role="group" aria-label="품종 선택"></div>
    <div class="hb-caption" role="status"></div>
    <div class="hb-actions"></div>
  </div>`;
  anchor.before(wrap);
  const q = sel => wrap.querySelector(sel);
  const [filter, picker] = wrap.querySelectorAll('select');
  const keys=q('.hb-keys'), items=q('.hb-items'), dome=q('.hb-dome');
  let row, index;
  function fill() {
    filter.value=String(selected.filter);
    picker.innerHTML=filters[selected.filter][1].map(([p])=>`<option value="${p.baseIndex}">${esc(p.name)}</option>`).join('');
  }
  function setRow(next, first) {
    row=next;
    const i=row[0].baseIndex;
    picker.value=String(i);
    q('.hb-title span').textContent=totals[i]===10?'완전 정복':`${totals[i]} / 10 수집`;
    // Obscured cultivars share a single silhouette instead of rendering six identical specimens.
    let shade;
    function specimen(p){
      if(known(p))return art(p,100);
      if(shade)return '<svg viewBox="0 0 160 151"><use href="#hb-shadow"/></svg>';
      shade=true;
      return art(p,100,{silhouette:true}).replace('<svg ','<svg id="hb-shadow" ');
    }
    items.innerHTML=row.map(p=>`<div class="hb-pot" data-hb-pot="${p.variantId}">${specimen(p)}</div>`).join('');
    for (const svg of items.querySelectorAll('.hb-pot>svg')) svg.setAttribute('preserveAspectRatio','xMidYMax meet');
    keys.innerHTML=row.map((p,j)=>{
      const got=found.has(p.id);
      const label=(known(p)?p.variant:'미공개 품종 '+(j+1))+(got?' 수집 완료':pending(p)?' 보유 중':' 미수집');
      return `<button type="button" aria-label="${esc(label)}" title="${esc(label)}" data-gem="${j}" style="--hb-gem:${known(p)?p.color:'#8e9e95'}"><i>${got?'✓':known(p)?j+1:'?'}</i></button>`;
    }).join('');
    turn(first ?? row.find(pending)?.variantId ?? 0);
  }
  // Translate each pot along an ellipse and keep the closest pot at the front.
  function position(v) {
    [...items.children].forEach((el,i)=>{
      const theta=(i-v)*Math.PI/5;
      const z=(1-Math.cos(theta))/2;
      const focus=Math.pow(1-z,14);
      el.style.left=(50+Math.sin(theta)*42)+'%';
      el.style.bottom=(13+33*z)+'%';
      el.style.zIndex=String(Math.round((1-z)*50));
      el.style.transform=`translateX(-50%) scale(${.21+.26*(1-z)+.53*focus})`;
      el.style.opacity=String(1-.55*z);
    });
  }
  function turn(n) {
    index=(n+10)%10;
    const p=row[index], got=found.has(p.id), seeds=s.seeds[p.id]||0, plot=plots.get(p.id);
    selected.id=p.id;
    position(index);
    [...keys.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(index===i)));
    const title=known(p)?p.variant:'미공개 품종';
    q('.hb-plate').textContent=`${index+1} / 10　${title}`;
    const state=plot!=null?`${plot+1}번 화분 ${Math.floor(s.plots[plot].progress)}%`:
      seeds?`씨앗 ${seeds}개`:!p.shop?'교배 또는 경매':p.unlock>level?`레벨 ${p.unlock}에 판매`:`씨앗 ◈ ${p.price}`;
    q('.hb-caption').innerHTML=`<strong>${esc(title)}　${esc(p.rarity)}</strong><span>${got?'수집 완료':'미수집'} / ${state}</span>`;
    let action='';
    if(plot!=null && open) action=`<button type="button" data-hb-care="${plot}">화분 보기</button>`;
    else if(seeds && s.plots.slice(0,s.unlocked).includes(null)) action=`<button type="button" data-action="plant-now" data-id="${p.id}">심으러 가기</button>`;
    else if(!seeds && p.shop && level>=p.unlock) action=`<button type="button" data-action="buy-seed" data-id="${p.id}" ${s.coins<p.price?'disabled':''}>◈ ${p.price} 구매</button>`;
    else if(totals[p.baseIndex]===10 && !s.claimed.includes('col:m:'+p.baseIndex)) action='<button type="button" data-action="claim-masters">정복 보상 받기</button>';
    else if(row.some(other=>other!==p&&!found.has(other.id))) action='<button type="button" data-hb-next>미수집 찾기</button>';
    q('.hb-actions').innerHTML=`<button type="button" data-action="species-detail" data-id="${p.id}">${known(p)?'성장 살펴보기':'획득 방법'}</button>${action}`;
  }
  fill();
  setRow(rows[plants[selected.id].baseIndex], plants[selected.id].variantId);
  filter.onchange=()=>{
    selected.filter=Number(filter.value);
    fill();
    setRow(filters[selected.filter][1][0]);
  };
  picker.onchange=()=>setRow(rows[Number(picker.value)]);
  wrap.onkeydown=e=>{
    e.stopPropagation();
    if (e.target.tagName==='SELECT') return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      turn(index+(e.key==='ArrowRight'?1:-1));
      keys.children[index].focus({preventScroll:true});
    }
  };
  wrap.onclick=e=>{
    const btn=e.target.closest('button');
    if(!btn)return;
    const d=btn.dataset;
    if('spin' in d)turn(index+Number(d.spin));
    if('gem' in d)turn(+d.gem);
    if('hbCare' in d)open(+d.hbCare);
    if('hbNext' in d) {
      const rotated=[...row.slice(index+1),...row.slice(0,index+1)];
      const target=rotated.find(p=>!found.has(p.id));
      if (target) turn(target.variantId);
      keys.children[index].focus({preventScroll:true});
    }
  };
  let swipe;
  dome.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||e.target.closest('button'))return;
    swipe={x:e.clientX,slot:e.target.closest('.hb-pot')?.dataset.hbPot};
    dome.setPointerCapture(e.pointerId);
  };
  dome.onpointermove=e=>{
    if(!swipe||!e.isPrimary)return;
    if(Math.abs(swipe.x-e.clientX)>5){
      dome.classList.add('hb-grab');
      position(index+(swipe.x-e.clientX)*4/dome.clientWidth);
    }
  };
  function release(e){
    if (!swipe||!e.isPrimary)return;
    const move=(swipe.x-e.clientX)*4/dome.clientWidth;
    dome.classList.remove('hb-grab');
    if(e.type!=='pointerup')position(index);
    else if(Math.abs(move)>.24) turn(index+Math.sign(move)*Math.max(1,Math.round(Math.abs(move))));
    else if(swipe.slot!=null)turn(+swipe.slot);
    else position(index);
    swipe=null;
  }
  dome.onpointerup=dome.onpointercancel=dome.onlostpointercapture=release;
  // Search replaces only listBody. Attach a shortcut to each newly rendered card.
  const list=root.querySelector('#listBody');
  function linkCards(){
    list.querySelectorAll('.species-card').forEach(card=>{
      const id=card.querySelector('[data-action=species-detail]')?.dataset.id;
      if(!plants[id]||card.querySelector('.hb-link'))return;
      const link=document.createElement('button');
      link.className='hb-link';
      link.type='button';
      link.textContent='진열장 보기';
      link.setAttribute('aria-label',rows[plants[id].baseIndex][0].name+' 품종 진열장 보기');
      link.onkeydown=e=>e.stopPropagation();
      link.onclick=()=>{
        selected.filter=0;
        fill();setRow(rows[plants[id].baseIndex],plants[id].variantId);
        keys.children[index].focus({preventScroll:true});
        wrap.scrollIntoView({block:'center',behavior:'instant'});
      };
      card.querySelector('.species-visual').append(link);
    });
  }
  linkCards();
  new MutationObserver(linkCards).observe(list,{childList:true});
}
