// A closer view of each occupied pot. The only past frames available are recorded growth values.
export function installViewer({state,plants,art,esc,show,openPot,stage}) {
  const root=document.getElementById('modalRoot');
  let selected=0;
  const collection=()=>state().plots.map((p,i)=>({p,i})).filter(x=>x.p);
  function display(step=0,initial=false) {
    const pots=collection();
    if(!pots.length)return;
    selected=initial?0:(selected+step+pots.length)%pots.length;
    if(initial)show('<div class="observation"></div>',{className:'observe-modal'});
    const panel=root.querySelector('.observation');
    const {p,i}=pots[selected], plant=plants[p.speciesId];
    const marks=(p.album||[]).filter(frame=>Number.isFinite(frame.progress)&&frame.day<state().day)
      .concat({day:state().day,progress:p.progress});
    const now=marks.length-1;
    const many=pots.length>1;
    panel.parentElement.setAttribute('aria-label','온실 관찰하기');
    panel.innerHTML=`<div class="observatory">
      <div class="observe-title"><span>온실 관찰하기　 ${selected+1} / ${pots.length}</span>
        <button type="button" class="modal-close" aria-label="닫기" data-action="close-modal">×</button></div>
      <div class="observe-plant"></div>
      ${many?'<button type="button" data-turn="-1" aria-label="이전 화분">‹</button><button type="button" data-turn="1" aria-label="다음 화분">›</button>':''}
      </div><div class="observe-body"><div class="observe-header"><div aria-live="polite"><small>${i+1}번 화분</small>
      <h2>${esc(plant.name)}</h2></div><button class="primary-btn" data-inspect="${i}">${p.progress>=100?'수확 전 확인':'돌보기'}</button></div>
      <div class="observe-today"><div class="observe-stats">${[['수분',p.water],['영양',p.nutrition],['건강',p.health]].map(([k,n])=>`<div>${k}<b>${Math.round(n)}%</b><i><em style="width:${n}%"></em></i></div>`).join('')}</div><div class="observe-then"></div></div>
      <div class="observe-age"><b>성장 기록</b><output></output></div>
      ${now?`<input type="range" min="0" max="${now}" step="1" value="${now}" aria-label="기록 날짜 선택">
      <div class="observe-dates"><span>DAY ${marks[0].day}</span><span>오늘</span></div>`:'<p>하루를 보내면 이전 모습과 비교할 수 있어요.</p>'}</div>`;
    function update(pos) {
      const frame=marks[pos], isToday=pos===now;
      panel.querySelector('.observe-plant').innerHTML=art(plant,frame.progress,isToday?{plot:p}:{});
      const value='DAY '+frame.day+'　'+stage({progress:frame.progress,health:100})+' '+Math.round(frame.progress)+'%';
      panel.querySelector('output').textContent=value;
      panel.querySelector('input')?.setAttribute('aria-valuetext',value);
      panel.querySelector('.observe-stats').setAttribute('aria-label','현재 상태');
      panel.querySelector('.observe-stats').setAttribute('aria-hidden',String(!isToday));
      panel.querySelector('[data-inspect]').disabled=!isToday;
      panel.classList.toggle('past',!isToday);
      if(!isToday) {
        const change=Math.round(p.progress)-Math.round(frame.progress);
        panel.querySelector('.observe-then').textContent=change>0?'이날부터 오늘까지 '+change+'%p 자랐어요.':change===0?'오늘과 성장률이 같아요.':'오늘 성장률은 '+Math.round(p.progress)+'%예요.';
      }
    }
    const slider=panel.querySelector('input');
    slider?.addEventListener('input',()=>update(+slider.value));
    update(now);
    const target=step?panel.querySelector('[data-turn="'+step+'"]'):panel.querySelector('.modal-close');
    target?.focus({preventScroll:true});
  }
  document.getElementById('view').addEventListener('click',e=>{if(e.target.closest('[data-observe]'))display(0,true)});
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-turn],[data-inspect]');
    if(!el)return;
    if(el.dataset.turn)display(+el.dataset.turn);
    else openPot(+el.dataset.inspect);
  });
  root.addEventListener('keydown',e=>{
    if(!e.target.closest('.observation')||e.target.type==='range'||collection().length<2)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      display(e.key==='ArrowLeft'?-1:1);
    }
  });
  let start;
  root.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&e.target.closest('.observe-plant')?e.touches[0]:null;
  },{passive:true});
  root.addEventListener('touchend',e=>{
    if(!start||!e.target.closest('.observe-plant')||!root.querySelector('.observation')||collection().length<2)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))display(dx<0?1:-1);
    start=null;
  },{passive:true});
}
