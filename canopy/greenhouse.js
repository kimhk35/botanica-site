import {installViewer} from './look.js?v=214';
// All controls read the active garden. The original game owns every save and transaction.
const glyphs = {
  water:'M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM8 15q0 3 3 3',
  care:'M12 20c-2-2-9-6-9-12a5 5 0 0 1 9-2 5 5 0 0 1 9 2c0 6-7 10-9 12ZM8 12h2l2-3 2 5 1-2h2',
  ready:'M2 10h20M3 10l2 10h14l2-10M6 10l4-7m8 7-4-7M9 14v3m6-3v3',
  empty:'M3 8h18v4H3zM5 12l2 9h10l2-9M12 8q0-5 6-6-1 5-6 6Zm0 0Q10 3 6 4q1 4 6 4',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  garden:'M12 21V11m0 4Q2 14 2 5q10 0 10 10Zm0 2Q12 7 22 6q0 10-10 11Zm-5 4h10',
  farm:'M3 10l9-8 9 8v11h-7v-7h-4v7H3zM8 10h8',
  field:'M2 19Q6 11 22 11M2 13q8 0 14 7M8 20q2-5 13-5M4 9a4 4 0 0 1 8-1m-4-5V2m6 3 2-1',
  breed:'M5 2C5 15 19 9 19 22M19 2C19 15 5 9 5 22M6 5h12M9 9h6M9 15h6M6 19h12',
  catalog:'M12 6C9 3 5 3 2 4v16c4-1 7-1 10 1 3-2 6-2 10-1V4c-3-1-7-1-10 2Zm0 0v15M5 8l4 1m-4 3 4 1',
  archive:'M5 3h13a2 2 0 0 1 2 2v15H5V3ZM2 7h5m-5 5h5m-5 5h5M11 8h5m-5 4h5',
  shop:'M4 11v10h16V11M2 9l2-6h16l2 6q-2 5-5 1-2 4-5 0-3 4-5 0-3 4-5-1ZM9 21v-6h6v6',
  market:'M3 9l2 12h14l2-12H3Zm4 0a5 5 0 0 1 10 0M9 13a3 3 0 0 0 6 0',
  auction:'M7 5l4-4 9 9-4 4zM11 10 2 19l2 2 9-9m-1 9h10',
  museum:'M2 8l10-6 10 6H2Zm3 3v7m5-7v7m4-7v7m5-7v7M2 21h20',
  village:'M9 12c2-3 4-3 6 0l4 5q1 5-4 4l-3-1-3 1q-5 1-4-4zM5 8a1.6 2.4 0 1 1-1 0zM10 3a1.6 2.4 0 1 1-1 0zM16 3a1.6 2.4 0 1 1-1 0zM21 8a1.6 2.4 0 1 1-1 0z',
  marble:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM8 8h.4m3.6 4h.4m3.6 4h.4',
  'more-menu':'M4 6h16M4 12h16M4 18h16',
  help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9c0-4 6-4 6 0 0 3-3 2-3 5m0 3v.5'
};
const icon = id => `<svg viewBox="0 0 24 24" class="garden-stroke" aria-hidden="true"><path d="${glyphs[id]}"/></svg>`;
const num = n => String(n).padStart(2,'0');

const q = sel=>document.querySelector(sel);
const groups = {water:'물주기', care:'돌봄', ready:'수확', empty:'빈 화분'};
const showOnly = (el,center=true)=>{
  if(!el)return;
  const r=el.getBoundingClientRect();
  const top=(q('.topbar')?.offsetHeight||0)+12;
  const end=innerHeight-(q('#mobileNav')?.offsetHeight||0)-14;
  if(r.top<top||r.bottom>end)el.scrollIntoView({block:center?'center':'nearest',behavior:'instant'});
};

export function greenhouse({state,ui,plants,art,weather,season,seasonDay,thirsty,esc,show,heading,openPot,plantSeed,close,stage}) {
  installViewer({state,plants,art,esc,show,openPot,stage});
  const root=q('#modalRoot');
  const home=q('#view');
  const getPots=()=>state().plots.slice(0,state().unlocked).map((p,i)=>({p,i}));
  const checks = p=>[p.pest?'병해충':'',p.health<45?'건강 저하':'',p.nutrition<35?'영양 부족':''].filter(Boolean);
  function rows(kind) {
    return getPots().filter(({p})=>{
      if(kind==='empty')return !p;
      if(!p)return false;
      if(kind==='ready')return p.progress>=100;
      if(kind==='water')return thirsty(p);
      return checks(p).length>0;
    });
  }
  function journal(kind) {
    const items=rows(kind);
    const desc={
      ready:'다 자란 식물이에요. 화분을 골라 품질에 영향을 주는 건강을 확인하세요.',
      water:'지금 모두 물주기를 누르면 이 화분들에만 물을 줘요.',
      care:'영양이 부족하거나 건강이 낮거나 병해충이 생긴 식물이에요.',
      empty:'씨앗을 심을 자리를 골라 보세요.'
    };
    let list=items.map(({p,i})=>{
      const plant=p && plants[p.speciesId];
      const detail=kind==='care'?checks(p).join(' / '):kind==='water'?'수분 '+Math.round(p.water)+'%':kind==='ready'?'건강 '+Math.round(p.health)+'%':'씨앗 고르기';
      return `<button class="journal-row" data-review="${i}"><span class="journal-art">${plant?art(plant,p.progress,{plot:p}):icon('empty')}</span><span><small>${i+1}번 화분</small><strong>${plant?esc(plant.name):'비어 있어요'}</strong></span><b>${detail}</b><span>›</span></button>`;
    }).join('');
    show(heading(groups[kind]+'　'+items.length,desc[kind])+`<div class="journal-list">${list}</div>`+
        (kind==='water'?'<button class="primary-btn journal-all" data-water-list>모두 물주기</button>':''),{className:'journal-modal'});
  }
  function forecast(){
    const start=state().day;
    const tips={'맑음':'화분의 수분 표시를 확인해 보세요.','구름 조금':'영양이 부족한 화분은 비료로 돌봐 주세요.','비':'온실 화분에 빗물이 더해져요. 다육식물과 선인장은 과습에 주의하세요.','더위':'흙이 빨리 마르는 식물은 물방울 표시를 챙겨 보세요.'};
    const days=Array.from({length:4},(_,i)=>{
      const day=start+i,[name,symbol]=weather(day);
      return `<div class="glass-day"><div><b>${i===0?'오늘':i===1?'내일':i+'일 뒤'}</b><small>DAY ${num(day)}</small></div>
        <span>${symbol}</span><div><strong>${name}</strong><small>${season(day).name} ${seasonDay(day)}일째</small><p>${tips[name]||''}</p></div></div>`;
    });
    show(heading('온실 날씨','게임 속 나흘간의 날씨와 돌봄 요령이에요.')+days.join(''),{className:'journal-modal'});
  }
  function revealPlot(){
    if(ui.planting&&state()?.tutorial.done)showOnly(home.querySelector('.plot-empty'));
  }
  function render(){
    if(ui.route!=='garden')return;
    const s=state(), [today,weatherMark]=weather(s.day);
    const frame=home.querySelector('.garden-panel');
    const sky=frame.querySelector('.gw');
    sky.insertAdjacentHTML('beforeend',`<div class="glass-caption"><span>DAY ${num(s.day)}　 /　 ${season().name} ${seasonDay()}일째</span><h2>${esc(s.name)}</h2></div>`);
    sky.removeAttribute('aria-hidden');
    if(s.plots.some(Boolean))sky.insertAdjacentHTML('beforeend','<button type="button" class="glass-observe" data-observe>관찰하기 <svg viewBox="0 0 24 24" class="garden-stroke" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg></button>');
    sky.querySelector('.gw-tag').remove();
    sky.insertAdjacentHTML('beforeend',`<button class="glass-forecast" data-weather title="나흘간의 온실 날씨">${weatherMark} ${today}　예보 ›</button>`);
    const bar=Object.entries(groups).map(([k,label])=>{
      const n=rows(k).length;
      return `<button type="button" data-journal="${k}" ${n?'':'disabled'} aria-label="${label} ${n}개${n?' 보기':''}">${icon(k)}<span>${label}</span><b>${n}</b></button>`;
    });
    sky.insertAdjacentHTML('afterend',`<div class="glass-bar" role="group" aria-label="오늘의 화분 관리">${bar.join('')}</div>`);
    const cards=frame.querySelectorAll('.plot[data-plot]');
    cards.forEach(el=>{
      const p=s.plots[+el.dataset.plot];
      el.setAttribute('aria-label',(+el.dataset.plot+1)+'번 '+el.getAttribute('aria-label')+' 성장 '+Math.round(p.progress)+'%');
      const title=el.querySelector('.plot-name');
      if(title)title.title=title.textContent;
    });
    const actions=home.querySelector('.bench-actions');
    frame.before(actions);
    // Keep controls close to the collection without renumbering any pots.
    home.querySelector('.story-bar [data-action="story-open"]')?.setAttribute('aria-label','이 장의 이야기 다시 보기');
    const story=home.querySelector('.story-bar');
    if(story)story.querySelector('small')?.classList.add('story-objective');
    const strip=home.querySelector('.status-strip');
    strip.querySelector('.chip:first-child')?.remove();
    strip.querySelector('.strip-name')?.remove();
    const count=Array.from(strip.children).find(el=>el.textContent.includes('화분'));
    count?.remove();
    home.querySelector('.workbench').after(...home.querySelectorAll('.req-strip,.saga-strip'));
  }
  home.addEventListener('click',e=>{
    const el=e.target.closest('[data-journal],[data-weather]');
    if(!el||!state()||el.disabled)return;
    if(el.hasAttribute('data-weather'))forecast();
    else journal(el.dataset.journal);
  });
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-review],[data-water-list]');
    if(!el||!state())return;
    if(el.hasAttribute('data-water-list')){
      close();
      home.querySelector('[data-action="water-all"]')?.click();
      return;
    }
    const slot=Number(el.dataset.review);
    if(slot>=state().unlocked)return;
    if(state().plots[slot])openPot(slot);
    else plantSeed(slot);
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Tab'||!root.classList.contains('open'))return;
    const controls=Array.from(root.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select,textarea,[tabindex="0"]')).filter(el=>el.getClientRects().length);
    if(!controls.length){e.preventDefault();return;}
    const first=controls[0], last=controls.at(-1);
    if(!controls.includes(document.activeElement)||(e.shiftKey?document.activeElement===first:document.activeElement===last)){
      e.preventDefault();
      (e.shiftKey?last:first).focus();
    }
  });
  function dialog(r){
    const input=r.querySelector('.modal-wrap');
    // Keep keyboard focus inside the active game dialog.
    input.tabIndex=-1;
    input.focus({preventScroll:true});
    const name=input.querySelector('h2')?.textContent;
    if(name)input.setAttribute('aria-label',name);
    if(r.querySelector('.care-modal'))input.classList.add('glass-pot');
    const tutorial=q('#tutorial');
    if(tutorial)tutorial.hidden=true;
  }
  function care(p,plant){
    const warnings=[];
    if(p.water>83)warnings.push('지금 물을 더 주면 건강이 떨어져요.');
    else if(thirsty(p))warnings.push('물을 줄 때예요.');
    if(p.nutrition>84)warnings.push('지금은 비료가 충분해요.');
    else if(p.nutrition<35)warnings.push('비료로 영양을 보충해 보세요.');
    if(p.health<20&&p.progress<100)warnings.unshift('건강이 20 이상이 되어야 다시 자라요.');
    return `${warnings.length?'<div class="glass-notice">'+warnings.join(' ')+'</div>':''}`;
  }
  function raised(animals,animalPath,adult){
    // The inherited cow and sheep follow the initial companions. They were already adults.
    const pair=animalPath?animals.findIndex((a,i)=>a.species==='cow'&&animals[i+1]?.species==='sheep'):-1;
    return animals.some((a,i)=>adult(a)&&(pair<0||i<pair||i>pair+1||a.grown>0));
  }
  function reconcileParents(find){
    if(!find(ui.breedA))ui.breedA=null;
    if(!find(ui.breedB)||(ui.breedA===ui.breedB&&find(ui.breedA)?.amount<2))ui.breedB=null;
    if(!ui.breedA&&ui.breedB){ui.breedA=ui.breedB;ui.breedB=null}
  }
  function levelGate(level,mission,done,goal,xp,label,progress){
    const lines=mission.list.map(t=>`<li>${esc(label(t))}<strong>${done(t)?'완료':Math.max(0,progress(t))+' / '+t.n}</strong></li>`).join('');
    return `<p>경험치를 채우고 레벨 미션을 모두 마치면 교배를 시작할 수 있어요.</p><ul class="gate-tasks"><li>레벨 ${level} 경험치<strong>${Math.min(goal,xp)} / ${goal}</strong></li>${lines}</ul><button class="outlined-btn" data-action="mission-open">미션 보기</button> `;
  }
  function tutorialTarget(step){
    let target=step.target?q(step.target):null;
    if(!target&&step.wait==='harvest')target=q('.bench-actions [data-action=next-day]');
    if(!target&&step.wait==='pick-seed')target=q('[data-route=shop]');
    if(target)showOnly(target);
    return target;
  }
  function positionHint(hint,target){
    const rect=target?.getBoundingClientRect();
    const pad=10, h=hint.offsetHeight, lower=innerHeight-(q('#mobileNav')?.offsetHeight||0)-(innerWidth<=760?(q('#waitTips')?.offsetHeight||0):0)-pad;
    const x=rect?rect.left+rect.width/2:innerWidth/2;
    let y=lower-h;
    if(rect&&rect.width){
      if(rect.bottom+pad+h<=lower)y=rect.bottom+pad;
      else if(rect.top-pad-h>=pad)y=rect.top-pad-h;
      else if(rect.top>innerHeight/2)y=pad;
    }
    hint.style.top=Math.max(pad,Math.min(lower-h,y))+'px';
    hint.style.left=Math.max(pad,Math.min(innerWidth-pad-hint.offsetWidth,x-hint.offsetWidth/2))+'px';
  }
  function navigateIcons(){
    document.querySelectorAll('button.nav-item').forEach(el=>{
      const id=el.dataset.route||el.dataset.action, span=el.querySelector('.nav-icon');
      if(span&&glyphs[id])span.innerHTML=icon(id);
    });
  }
  return {render,revealPlot,dialog,care,raised,reconcileParents,levelGate,tutorialTarget,positionHint,navigateIcons};
}
