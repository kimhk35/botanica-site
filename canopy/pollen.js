// Match harvest stacks separately by species. Retain just enough copies of a
// variant for its best pair. Never consume a harvest from a preview.
function pairs(s,{plants,forecast,ui}) {
  const groups=new Map(), options=[];
  const first=s.inventory.find(v=>v.uid===ui.breedA);
  for(const v of s.inventory) {
    const p=plants[v.speciesId];
    if(!p||!v.amount||first&&plants[first.speciesId].baseIndex!==p.baseIndex)continue;
    if(!groups.has(p.baseIndex))groups.set(p.baseIndex,new Map());
    const row=groups.get(p.baseIndex);
    if(!row.has(p.variantId))row.set(p.variantId,[]);
    const q=row.get(p.variantId);
    const n=Math.min(2,v.amount-(v===first?1:0));
    for(let k=0;k<n;k++)q.push(v);
    q.sort((a,b)=>b.quality-a.quality).splice(2);
  }
  function add(a,b){
    if(!a||!b)return;
    const p=forecast(a,b);
    if(p)options.push({a,b,p});
  }
  for(const row of groups.values()){
    if(first){for(const [b] of row.values())add(first,b);continue}
    const variants=Array.from(row.values());
    variants.forEach(([a,b],i)=>{
      add(a,b);
      for(let k=i+1;k<variants.length;k++)add(a,variants[k][0]);
    });
  }
  const score=({p})=>(p.cost<=s.coins?400:0)+(p.recipe?200:0)+p.rate;
  return options.sort((a,b)=>score(b)-score(a)||a.p.cost-b.p.cost);
}
const knob='<i class="pl-knob"></i>';
function jar(image,gem){
  return `<span class="pl-jar" aria-hidden="true" style="--pl-gem:${gem||'#cc913e'}">${knob}<i class="pl-base"></i>${image}<i class="pl-glaze"></i></span>`;
}
function rateBar(rate){
  return `<div class="pl-rate" aria-hidden="true"><i style="width:${rate}%"></i></div>`;
}
function training(anchor,{plants,forecast,art,plantId,variants}){
  const stage=document.createElement('section');
  stage.className='pl-study';
  stage.innerHTML=`<div class="pl-cap"><h3>꽃가루 실험대</h3><span>무료 연습</span></div>
  <p>같은 식물 두 개의 품질을 바꿔 보세요. 수확물과 동전은 그대로예요.</p>
  <div class="pl-tabs">${[33,225,0].map(id=>`<button type="button" data-pl-base="${id}">${plants[plantId(id,0)].name}</button>`).join('')}</div>
  <div class="pl-scene"></div>
  <label>부모 품질 <input type="range" min="20" max="100" step="1" value="65"><output>65점</output></label>
  <div class="pl-meter"><strong>예상 성공률 <span></span></strong>${rateBar(0)}</div>
  <div class="pl-challenge"><b role="status"></b><button type="button">성공률 맞히기</button></div>
  <div class="pl-answers"><b>성공하면 어떤 색이 될까요?</b><div class="pl-tabs"></div></div>`;
  anchor.after(stage);
  const q=s=>stage.querySelector(s),slider=q('input');
  let base=33,variant=1,round=-1;
  const check=q('.pl-challenge button'),status=q('.pl-challenge b');
  // Derive all targets from the real forecasting function so a bonus or
  // future rule change cannot leave a target unreachable by the slider.
  const targetQuality=[52,78,35];
  check.addEventListener('click',()=>{
    round=(round+1)%(targetQuality.length+1);
    update();
  });
  function update(){
    const quality=+slider.value;
    const v={speciesId:plantId(base,0),quality};
    const {rate}=forecast(v,v);
    q('output').textContent=quality+'점';
    q('.pl-meter span').textContent=rate+'%';
    q('.pl-rate i').style.width=rate+'%';
    if(round<0){
      status.textContent='품질 눈금을 움직여 보세요';
    }else if(round===targetQuality.length){
      status.textContent='★ ★ ★　세 번 모두 성공!';
      check.textContent='다시 도전';
    }else{
      const test={...v,quality:targetQuality[round]},target=forecast(test,test).rate;
      const success=Math.abs(target-rate)<=1;
      status.textContent=(round+1)+'/3　목표 '+target+'% ±1%p';
      check.disabled=!success;
      check.textContent=success?(round===2?'성공! 결과 보기':'성공! 다음 목표'):rate<target?'품질 높이기':'품질 낮추기';
    }
  }
  function paint(){
    const src=plantId(base,0),item={speciesId:src,quality:75};
    const ids=forecast(item,item).recipe.result;
    q('.pl-scene').innerHTML=`<span>${jar(art(plants[src]))}<b>기본 2개</b></span><em>→</em><span>${jar(art(plants[plantId(base,variant)]),variants[variant].color)}<b>${variants[variant].name} 예시</b></span>`;
    stage.querySelectorAll('[data-pl-base]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.plBase===base));
    const tabs=q('.pl-answers .pl-tabs');
    if(!tabs.children.length)tabs.innerHTML=ids.map(i=>`<button type="button" data-pl-var="${i}"><i style="background:${variants[i].color}"></i>${variants[i].name}</button>`).join('');
    tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.plVar===variant));
    update();
  }
  stage.addEventListener('click',e=>{
    const el=e.target.closest('[data-pl-var],[data-pl-base]');
    if(!el)return;
    if(el.dataset.plVar)variant=+el.dataset.plVar;
    else base=+el.dataset.plBase;
    paint();
  });
  slider.addEventListener('input',update);
  paint();
}
function podSVG(i,ready){
  const id='pl-pod-'+i;
  return `<svg class="pod-svg" viewBox="0 0 86 87" aria-hidden="true">
    <defs>
      <linearGradient id="${id}" x2=".87" y2=".4"><stop stop-color="#254d30"/><stop offset=".31" stop-color="#86bd44"/><stop offset=".62" stop-color="${ready?'#ffe377':'#b1da87'}"/><stop offset=".9" stop-color="#46782b"/><stop offset="1" stop-color="#2b5832"/></linearGradient>
      <radialGradient id="${id}-p" cx=".33" cy=".26" r=".69"><stop stop-color="#fffabc"/><stop offset=".43" stop-color="${ready?'#ffca47':'#bedc65'}"/><stop offset="1" stop-color="${ready?'#b9681f':'#669432'}"/></radialGradient>
    </defs>
    <ellipse fill="#81441b33" cx="42" cy="79" rx="26" ry="4"/>
    <path d="M60 15Q58 6 67 3M58 12Q42 -1 26 13Q42 22 58 12" stroke="#55853a" fill="#95c85f" stroke-width="3"/>
    <path d="M61 10C19 16 45 49 13 74Q65 67 61 10Z" fill="url(#${id})" stroke="#36542a"/>
    ${[[51,23],[46,37],[40,51],[30,63]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${ready?8:6}" fill="url(#${id}-p)" stroke="#496125" stroke-opacity=".4"/>`).join('')}
    <path d="M61 11Q67 61 11 76Q62 76 61 11Z" fill="url(#${id})" stroke="#5b8530"/>
    <path d="M59 14Q28 21 39 36M33 53Q39 43 38 39" fill="none" stroke="#edf2a2" stroke-width="2"/>
    ${ready?'<path d="M68 35l3 8 7 3-7 3-3 9-3-9-7-3 7-3zM25 19l2 5 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffa300"/>':''}</svg>`;
}
export function pollen(root,s,api){
  if(!root||!s||root.querySelector('.pl-study,.pl-work'))return;
  const bench=root.querySelector('.bench');
  if(!bench){
    const gate=root.querySelector('.upgrade-panel');
    if(gate)training(gate,api);
    return;
  }
  const {plants,forecast,ui,draw}=api;
  root.querySelectorAll('.pod-row .pod-svg').forEach((el,i)=>el.outerHTML=podSVG(i,el.closest('.ready')));
  const a=s.inventory.find(v=>v.uid===ui.breedA),b=s.inventory.find(v=>v.uid===ui.breedB);
  const selected=a&&b&&forecast(a,b);
  const options=pairs(s,api);
  bench.classList.add('pl-work');
  const q=k=>bench.querySelector(k);
  q('.panel-head h3').textContent='꽃가루 작업대';
  q('.panel-head .muted').textContent=a?'부모를 눌러 빼기':'같은 식물 두 개';
  const row=q('.bench-row');
  const scene=document.createElement('div');
  scene.className='pl-scene';
  row.before(scene);
  row.querySelectorAll('.parent').forEach((el,i)=>{
    const v=i?b:a;
    const svg=el.querySelector('svg');
    if(i)scene.insertAdjacentHTML('beforeend','<em>×</em>');
    if(!v){
      const t=document.createElement('button');
      t.type='button';
      t.className='parent empty';
      t.innerHTML=jar('<strong>+</strong>')+`<b>${i?'두':'첫'} 번째 부모</b><small>수확물 고르기</small>`;
      t.onclick=()=>{const target=root.querySelector('.pick:not(.dim),.b-empty');target?.scrollIntoView({block:'center'});target?.focus({preventScroll:true})};
      el.remove();scene.append(t);
    }else{
      el.innerHTML=jar('',plants[v.speciesId].color)+`<b>${plants[v.speciesId].name}</b><small>품질 ${v.quality}점</small>`;
      if(svg)el.querySelector('.pl-glaze').before(svg);
      scene.append(el);
    }
  });
  row.querySelectorAll('.op').forEach(el=>el.remove());
  if(selected){
    const odds=q('.odds');
    odds.after(document.createRange().createContextualFragment(rateBar(selected.rate)));
    const text=!selected.recipe?'새 품종 없이 부모 씨앗 하나를 받아요.':'하루 뒤에 열어 보세요. 실패해도 부모 씨앗 하나를 받아요.';
    q('.result').insertAdjacentHTML('beforeend',`<small>${text}</small>`);
    if(!q('[data-action=breed-start]').disabled)q('[data-action=breed-start]').textContent=selected.recipe?'교배하기':'부모 씨앗 복제하기';
    if(!selected.recipe){
      q('.result>b').textContent='씨앗 복제';
      if(a.speciesId!==b.speciesId)q('.result-art').innerHTML=`<div class="multi">${api.art(plants[a.speciesId])}${api.art(plants[b.speciesId])}</div>`;
    }
  }else if(!b){
    q('.result').textContent=!options.length?(a?'이 식물의 수확물이 하나 더 필요해요.':'같은 식물을 두 개 수확하면 시작할 수 있어요.'):a?'두 번째 부모를 고르면 성공률을 알려 드려요.':'아래에서 직접 고르거나 추천 조합을 올려 보세요.';
  }
  if(!a&&!options.length)training(bench,api);
  if(!options.length||b)return;
  const guide=document.createElement('div');
  guide.className='pl-suggest';
  bench.append(guide);
  let current=0;
  guide.innerHTML=`<div><b></b><small></small></div><button type="button" class="pl-load">${a?'짝 고르기':'추천 조합 올리기'}</button>${options.length>1?'<button type="button" class="pl-next">다음</button>':''}`;
  function suggest(){
    const {a:x,b:y,p}=options[current];
    const lhs=plants[x.speciesId],rhs=plants[y.speciesId];
    guide.querySelector('b').textContent=lhs.name+' × '+(lhs.id===rhs.id?lhs.variant:rhs.variant);
    guide.querySelector('small').textContent=(p.recipe?'교배 성공률 '+p.rate+'%':'부모 씨앗 복제')+'　◈ '+p.cost;
    if(guide.querySelector('.pl-next'))guide.querySelector('.pl-next').textContent=`다음 ${current+1}/${options.length}`;
  }
  guide.querySelector('.pl-load').onclick=()=>{
    ui.breedA=options[current].a.uid;ui.breedB=options[current].b.uid;
    draw();
    const panel=root.querySelector('.pl-work');
    panel?.scrollIntoView({block:'center'});
    panel?.querySelector('.parent')?.focus({preventScroll:true});
  };
  guide.querySelector('.pl-next')?.addEventListener('click',()=>{current=(current+1)%options.length;suggest()});
  suggest();
}
