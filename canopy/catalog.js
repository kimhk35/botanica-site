import {phase} from './growth.js?v=218';
// The selected specimen stays in this view controller only. No save data changes.
function makeCatalog({
  getState, speciesById, plantArt, escapeHtml, showModal, modalHead, closeModal,
  ui, groupNames, isKnown, groupInfo, dailyProfit
}) {
  const view = document.getElementById('view');
  // These are preview percentages. They never enter a garden or alter its clock.
  const milestones = [18,44,74,100];
  const modalRoot = document.getElementById('modalRoot');
  let stopPreview = null;
  const playIcon = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2.8v12.4L15 9z"/></svg>';
  const pauseIcon = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 3h4v12H4zM10 3h4v12h-4z"/></svg>';

  function previewStrip(plants) {
    const at = n => plants.map(p => p.name+' '+phase(p,n)).join(' / ');
    return `<section class="folio-controls" aria-label="성장 미리보기">
      <div class="folio-bar">
        <b>성장 미리보기</b>
        <output class="folio-percent" aria-live="off">100%</output>
        <button type="button" class="folio-play" aria-label="성장 과정 재생">${playIcon}재생</button>
      </div>
      <input class="folio-scrub" type="range" min="0" max="100" value="100" aria-label="미리 볼 성장률">
      <div class="pair-stages" role="group" aria-label="단계별 모습">
        ${milestones.map(n=>`<button type="button" data-stage="${n}" aria-pressed="${n===100}" aria-label="${escapeHtml(n+'% '+at(n))}">
          <span class="folio-frames" aria-hidden="true">${plants.map(p=>plantArt(p,n)).join('')}</span>
          <span>${n}%</span>
        </button>`).join('')}
      </div></section>`;
  }

  function attachPreview(dialog,plants,artBoxes,captions) {
    stopPreview?.dispose();
    const strip = dialog.querySelector('.folio-controls');
    const scrub = strip.querySelector('.folio-scrub');
    const meter = strip.querySelector('output');
    const play = strip.querySelector('.folio-play');
    const keys = [...strip.querySelectorAll('[data-stage]')];
    let timer = 0;
    let progress = 100;
    const info = n=>plants.map(p=>p.name+' '+phase(p,n)).join(' / ');
    function present(n, init=false) {
      if (progress===n && !init) return;
      progress = n;
      const shown=n===100?100:Math.min(99,Math.round(n));
      scrub.value = String(shown);
      scrub.style.setProperty('--folio-pct',n+'%');
      scrub.setAttribute('aria-valuetext', shown+'% '+info(n));
      meter.textContent = shown+'%';
      keys.forEach((key,i) => key.setAttribute('aria-pressed',String(n===milestones[i])));
      dialog.classList.toggle('folio-ripe',n===100);
      for (const [i,p] of plants.entries()) {
        if (!init) artBoxes[i].innerHTML=plantArt(p,n);
        captions[i].textContent=phase(p,n);
      }
    }
    function pause(){
      if (timer) clearInterval(timer);
      timer=0;
      play.innerHTML=playIcon+'재생';
      play.setAttribute('aria-label',progress===100?'성장 과정 처음부터 재생':'성장 과정 이어서 재생');
      play.classList.remove('running');
    }
    function dispose(){
      if (timer) clearInterval(timer);
      timer=0;
      document.removeEventListener('visibilitychange',visibility);
    }
    function visibility(){if(document.hidden && timer)pause()}
    document.addEventListener('visibilitychange',visibility);
    stopPreview={dialog,dispose};
    function run(){
      if(timer){pause();return}
      if(progress===100)present(0);
      play.innerHTML=pauseIcon+'멈춤';
      play.setAttribute('aria-label','성장 과정 일시 정지');
      play.classList.add('running');
      const stepped=document.body.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
      timer=setInterval(()=>{
        if(!dialog.isConnected){dispose();return}
        const next=stepped ? milestones.find(n=>n>progress) : Math.min(100,progress+(progress<54?.75:.5));
        present(next??100);
        if(progress===100)pause();
      },stepped?1050:48);
    }
    play.addEventListener('click',run);
    scrub.addEventListener('input',()=>{present(+scrub.value);pause()});
    keys.forEach((key,i)=>key.addEventListener('click',()=>{present(milestones[i]);pause()}));
    strip.addEventListener('keydown',event=>{
      if(event.code==='Space' || /^Arrow/.test(event.key))event.stopPropagation();
    });
    present(100,true);
  }

  function detailPreview(panel,plant) {
    const dialog=panel.closest('.modal-wrap');
    if(!dialog||!plant||!isKnown(plant)||!panel.querySelector(':scope > svg'))return;
    dialog.classList.add('folio-dialog');
    dialog.setAttribute('aria-label',plant.name+' 상세 정보');
    const box=document.createElement('div');
    box.className='folio-solo';
    box.append(panel.querySelector(':scope > svg'));
    panel.prepend(box);
    const caption=document.createElement('span');
    caption.className='folio-phase';
    panel.append(caption);
    const latin=dialog.querySelector('.detail-latin');
    if(latin)latin.insertAdjacentHTML('afterend',previewStrip([plant]));
    else panel.insertAdjacentHTML('afterend',previewStrip([plant]));
    attachPreview(dialog,[plant],[box],[caption]);
  }
  // The game replaces the whole modal on open. Observe direct children only so
  // changing an SVG or scrubbing the preview never reinitializes the dialog.
  new MutationObserver(()=>{
    if(stopPreview&&!stopPreview.dialog.isConnected){
      stopPreview.dispose();
      stopPreview=null;
    }
    const art=modalRoot.querySelector('.detail-art[data-growth-id]:not([data-growth-id=""])');
    if(art && !art.querySelector('.folio-solo')){
      detailPreview(art,speciesById[art.dataset.growthId]);
    }
  }).observe(modalRoot,{childList:true});

  const icon = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18M12 20V9M12 15C6 15 3.5 12 3 6c5.5.4 9 4 9 9ZM12 12c0-5 3.5-8.5 9-9-.4 5.5-4 9-9 9Z"/></svg>';
  let owner = null;
  let first = null;
  const examples = {}, groupTotals = {};
  for (const plant of Object.values(speciesById)) {
    groupTotals[plant.group] = (groupTotals[plant.group] || 0) + 1;
    if (plant.variantId === 0 && plant.shop && !examples[plant.group]) examples[plant.group] = plant;
  }

  function illustrateGroups() {
    const collected = {};
    for (const id of owner.discovered) {
      const group = speciesById[id]?.group;
      if (group) collected[group] = (collected[group] || 0) + 1;
    }
    view.querySelectorAll('.taxonomy-tile').forEach(tile => {
      const plant = examples[tile.dataset.group];
      if (!plant || !isKnown(plant)) return;
      const art = tile.querySelector('.category-emoji');
      art.innerHTML = plantArt(plant, 100);
      art.setAttribute('aria-hidden', 'true');
      tile.classList.add('pair-group');
      tile.style.setProperty('--plant-tint', groupInfo(plant).tone);
      tile.querySelector('.micro-line i').style.width =
        (100 * (collected[plant.group] || 0) / groupTotals[plant.group]) + '%';
      tile.setAttribute('aria-pressed', String(ui.filters.group === tile.dataset.group));
    });
  }

  function compare(left, right, opener) {
    const pair = [left, right];
    const row = (label, value) => '<tr><td>' + value(left) + '</td><th scope="row">' +
      label + '</th><td>' + value(right) + '</td></tr>';
    const heads = pair.map(p => `<div class="pair-specimen">
        <div class="pair-picture" aria-hidden="true">${plantArt(p, 100)}</div>
        <span class="folio-phase"></span><strong>${escapeHtml(p.name)}</strong>
        <small>${escapeHtml(groupNames[p.group])} / ${escapeHtml(p.rarity)}</small>
      </div>`).join('');
    const html = modalHead('식물 비교') + `
      <div class="pair-plants">${heads}</div>
      ${previewStrip(pair)}
      <table class="pair-table" aria-label="재배 정보 비교">
        <thead><tr><th scope="col">${escapeHtml(left.name)}</th><th scope="col">항목</th><th scope="col">${escapeHtml(right.name)}</th></tr></thead>
        <tbody>
        ${row('성장 기간', p => p.days + '일')}
        ${row('씨앗값', p => p.shop ? '◈ ' + p.price : '교배 또는 경매')}
        ${row('하루 수익', p => '약 ◈ ' + dailyProfit(p))}
        ${row('보유 씨앗', p => (owner.seeds[p.id] || 0) + '개')}
        ${row('돌보는 법', p => escapeHtml(groupInfo(p).care))}
        </tbody>
      </table>
      <p class="pair-note">도감의 예상 수익이에요. 실제 수익은 품질과 시세에 따라 달라요.</p>
      <div class="pair-footer">
        <button type="button" class="outlined-btn" data-pair-end>비교 마치기</button>
        <button type="button" class="primary-btn" data-action="close-modal" title="${escapeHtml(left.name)} 기준으로 다시 비교">다른 식물과 비교</button>
      </div>`;
    showModal(html, {
      className: 'pair-dialog',
      onClose: () => opener.isConnected && opener.focus({preventScroll: true})
    });
    const dialog = document.querySelector('#modalRoot .pair-dialog');
    dialog.setAttribute('aria-label', '식물 비교');
    dialog.addEventListener('click', event => {
      if (event.target.closest('[data-pair-end]')) {
        first = null;
        refreshSelection();
        closeModal();
        return;
      }
    });
    attachPreview(dialog,pair,dialog.querySelectorAll('.pair-picture'),dialog.querySelectorAll('.folio-phase'));
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const buttons = dialog.querySelectorAll('button,input');
      const start = buttons[0], last = buttons[buttons.length - 1];
      if (event.target === (event.shiftKey ? start : last)) {
        event.preventDefault();
        (event.shiftKey ? last : start).focus();
      }
    });
  }

  function refreshSelection() {
    const bar = view.querySelector('.pair-bar');
    if (!bar) return;
    bar.classList.toggle('pair-active', !!first);
    bar.querySelector('[role="status"]').innerHTML = first
      ? `<b>${escapeHtml(first.name)}</b><span>비교할 식물을 하나 더 골라 주세요.</span>`
      : view.querySelector('[data-pair-id]') ? '두 식물의 비교 버튼을 차례로 눌러 보세요.' : '이름이 공개된 품종끼리 비교할 수 있어요.';
    bar.hidden = !first && !view.querySelector('.species-card');
    bar.querySelector('[data-pair-clear]').hidden = !first;
    view.querySelectorAll('[data-pair-id]').forEach(el => {
      const active = el.dataset.pairId === first?.id;
      el.setAttribute('aria-pressed', String(active));
      el.textContent = active ? '해제' : '비교';
      const plant = speciesById[el.dataset.pairId];
      el.setAttribute('aria-label', plant.name + (active ? ' 비교 해제' : ' 비교'));
      el.closest('.species-card').classList.toggle('pair-selected', active);
    });
  }

  // Keep Space on these buttons from advancing the game day.
  view.addEventListener('keydown', event => {
    if (event.code === 'Space' && event.target.closest('[data-pair-id], [data-pair-jump], [data-pair-clear]')) event.stopPropagation();
  });
  view.addEventListener('click', event => {
    const target = event.target.closest('[data-pair-id], [data-pair-jump], [data-pair-clear]');
    if (!target || owner !== getState()) return;
    if (target.hasAttribute('data-pair-jump')) {
      view.querySelector('#plantSearch').focus({preventScroll: true});
      view.querySelector('.filters').scrollIntoView({block:'start', behavior:'instant'});
      return;
    }
    if (target.hasAttribute('data-pair-clear')) {
      first = null;
      refreshSelection();
      target.closest('.pair-bar').focus({preventScroll: true});
      return;
    }
    const plant = speciesById[target.dataset.pairId];
    if (!plant || !isKnown(plant)) return;
    if (first && first !== plant && isKnown(first)) {
      compare(first, plant, target);
      return;
    }
    first = first === plant ? null : plant;
    refreshSelection();
  });

  return function renderComparison() {
    const state = getState();
    if (state !== owner || !state || (first && !isKnown(first))) first = null;
    owner = state;
    const list = view.querySelector('#listBody');
    if (!state || !list || list.querySelector('.pair-bar')) return;
    const aside = view.querySelector('.page-aside');
    if (ui.route === 'catalog' && aside && !aside.querySelector('[data-pair-jump]')) {
      illustrateGroups();
      aside.parentElement.classList.add('pair-heading');
      aside.insertAdjacentHTML('beforeend', `<button type="button" class="primary-btn" data-pair-jump>${icon}식물 검색과 비교 ↓</button>`);
    }
    view.querySelector('#plantSearch').placeholder = '이름 또는 학명으로 검색';
    const groupStrip = view.querySelector('.group-scroll');
    groupStrip.querySelectorAll('.group-pill').forEach(el => el.setAttribute('aria-pressed', String(el.classList.contains('on'))));
    const active = groupStrip.querySelector('.on');
    if (active) {
      const item = active.getBoundingClientRect(), strip = groupStrip.getBoundingClientRect();
      if (item.left < strip.left || item.right > strip.right) groupStrip.scrollLeft += item.left - strip.left - 6;
    }
    list.insertAdjacentHTML('afterbegin', `<div class="pair-bar" tabindex="-1">${icon}<div role="status"></div><button type="button" hidden data-pair-clear>선택 해제</button></div>`);
    list.querySelectorAll('.species-card:not(.unknown) [data-action="species-detail"]').forEach(el => {
      const p = speciesById[el.dataset.id];
      if (p && isKnown(p)) el.insertAdjacentHTML('afterend', `<button type="button" data-pair-id="${escapeHtml(p.id)}"></button>`);
    });
    refreshSelection();
  };
}

export {makeCatalog};
