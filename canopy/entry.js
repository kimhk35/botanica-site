// The save slot API stays in the game. The picker only retains drafts until a garden opens.
export function entry({state, slots, lastSlot, history, show, escapeHtml: esc, numbers, choose}) {
  const root = document.getElementById('modalRoot');
  let index;
  const draft = new Map();
  const leaf = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 36V21Q17 10 4 8Q4 24 19 24M20 29Q18 8 36 4C37 17 32 23 20 22M20 25L30 12M18 22L10 15"/></svg>';
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
  const badge = '<svg aria-hidden="true" viewBox="0 0 120 28"><path d="M2 16h28q19 0 28-8m-16 7q-6-9-14-7 5 8 14 7m9-3q-3 10-12 10 5-8 12-10M118 16H90Q71 16 62 8m16 7q6-9 14-7-5 8-14 7m-9-3q3 10 12 10-5-8-12-10M60 2l4 6-4 6-4-6Z"/></svg>';
  function paint(demoNote = '') {
    const data = slots();
    const last = data.find(s => s.index === lastSlot() && !s.empty && !s.broken);
    index ??= last?.index ?? data.find(s=>!s.empty && !s.broken)?.index ?? 0;
    const tabs = data.map(s => {
      const name = s.broken ? '기록 확인' : s.empty ? '새 정원' : esc(s.name);
      return `<button type="button" class="leaf-tab" data-garden="${s.index}" aria-pressed="${s.index === index}">
        <span>${leaf}정원 ${s.index+1}</span><b>${name}</b></button>`;
    }).join('');
    const panes = data.map(s => {
      const id = s.index;
      const saves = history(id);
      const extra = saves.length ? `<button type="button" data-action="backup-list" data-index="${id}">지난 기록</button>` : '';
      const remove = s.empty ? '' : `<button type="button" data-action="slot-delete" data-index="${id}" aria-label="정원 ${id+1} 지우기">정원 지우기</button>`;
      const body = s.empty
        ? `<label for="slotName${id}">정원 이름 <small>선택</small></label>
          <input id="slotName${id}" class="leaf-name" maxlength="12" type="text" enterkeyhint="go" autocomplete="off" placeholder="예) 햇살 정원" value="${esc(draft.get(id) || '')}">`
        : s.broken ? `<p>기록을 읽을 수 없어요. ${saves.some(r=>r.ok) ? '지난 기록에서 복원할 수 있어요.' : '복원할 기록이 없어요.'}</p>`
        : `<strong class="leaf-owner">${esc(s.name)}</strong>
           <div class="leaf-stats"><b>DAY ${numbers(s.day)}</b><span>◈ ${numbers(s.coins)} 잎</span><span>도감 ${numbers(s.discovered)}종</span></div>`;
      return `<section class="leaf-pane" data-slot="${id}" ${id===index?'':'hidden'}>${body}
        ${s.broken?'':`<button type="button" class="leaf-go" data-action="${s.empty?'slot-new':'slot-open'}" data-index="${id}">${s.empty?'새 정원 시작':'이어 하기'}${arrow}</button>`}
        ${remove||extra?`<div class="leaf-tools">${extra}${remove}</div>`:''}</section>`;
    }).join('');
    const motes = Array.from({length:14},(_,i)=>`<i class="ts-mote" style="left:${(i*31+19)%97}%;bottom:${6+(i*17)%61}%;animation-delay:-${i*1.17}s"></i>`).join('');
    show(`<div class="leaf-cover"><div class="leaf-scene" aria-hidden="true">${motes}</div>
       <div class="leaf-home">
         <div class="leaf-brand">${badge}<h1>BOTANICA</h1><p>할머니의 온실에서 시작하는 나만의 정원</p></div>
         <div class="leaf-frame">
           <div class="leaf-select" role="group" aria-label="정원 고르기">${tabs}</div>
           ${panes}${demoNote}
         </div>
         <div class="leaf-foot">
          ${state() ? '<button type="button" data-action="close-modal">게임으로 돌아가기</button>' : ''}
          ${location.protocol==='file:'?'':'<a href="./download.html" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>앱 다운로드</a>'}
         </div>
       </div></div>`,{className:'slot-modal title-modal leaf-modal',onClose:()=>{ if(!state())setTimeout(choose,0); }});
    root.querySelector('.leaf-modal').setAttribute('aria-label','보태니카 정원 고르기');
    root.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  }
  root.addEventListener('click', e=>{
    const tab=e.target.closest('[data-garden]');
    if(tab){
      index=Number(tab.dataset.garden);
      root.querySelectorAll('[data-garden]').forEach(el=>el.setAttribute('aria-pressed',String(el===tab)));
      root.querySelectorAll('[data-slot]').forEach(el=>el.hidden=Number(el.dataset.slot)!==index);
    }
    if(e.target.closest('[data-pick-again]')) choose();
  });
  root.addEventListener('input',e=>{
    if(e.target.matches('.leaf-name')) draft.set(index,e.target.value);
  });
  root.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.isComposing&&e.target.matches('.leaf-name')) {
      e.preventDefault();
      e.target.closest('[data-slot]').querySelector('[data-action="slot-new"]').click();
    }
  });
  return {paint,reset(){draft.clear();index=undefined;}};
}
