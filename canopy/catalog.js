// The selected specimen stays in this view controller only. No save data changes.
function makeCatalog({
  getState, speciesById, plantArt, escapeHtml, showModal, modalHead, closeModal,
  ui, groupNames, isKnown, groupInfo, dailyProfit
}) {
  const view = document.getElementById('view');
  const stages = [[32, '새싹'], [55, '어린 식물'], [82, '다 자람'], [100, '수확']];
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
        <strong>${escapeHtml(p.name)}</strong>
        <small>${escapeHtml(groupNames[p.group])} / ${escapeHtml(p.rarity)}</small>
      </div>`).join('');
    const html = modalHead('식물 비교') + `
      <div class="pair-plants">${heads}</div>
      <div class="pair-stages" role="group" aria-label="성장 모습">
        ${stages.map(([progress, label]) => `<button type="button" data-stage="${progress}" aria-pressed="${progress === 100}">${label}</button>`).join('')}
      </div>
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
      const button = event.target.closest('[data-stage]');
      if (!button || button.getAttribute('aria-pressed') === 'true') return;
      dialog.querySelectorAll('[data-stage]').forEach(el => el.setAttribute('aria-pressed', String(el === button)));
      dialog.querySelectorAll('.pair-picture').forEach((el, idx) => {
        el.innerHTML = plantArt(pair[idx], Number(button.dataset.stage));
      });
    });
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const buttons = dialog.querySelectorAll('button');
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
