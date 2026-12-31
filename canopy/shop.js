// Render the same grown specimen in both places. Only the game performs transactions.
const coins='<i class="sd-money" aria-hidden="true"></i>';
const marks={
 time:'M3 6h18v15H3zM8 3v6m8-6v6M3 11h18M8 16h2m4 0h2',
 income:'M3 21h18M6 17v-3m6 3v-6m6 6V8M3 10l5-5 4 2 7-5',
 bag:'M4 8h16l1 13H3L4 8zm4 3V7a4 4 0 0 1 8 0v4',
 lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2'
};
const icon=key=>`<svg viewBox="0 0 24 24" class="sd-mark" aria-hidden="true"><path d="${marks[key]}"/></svg>`;
const shelter=`<svg viewBox="0 0 210 170" preserveAspectRatio="none" class="sd-window" aria-hidden="true">
<g fill="none" stroke="#fffcea" stroke-width="3"><path d="M13 150V99a92 88 0 0 1 184 0v51M105 11v139M13 99h184M39 39l66 60 66-60"/></g>
<path d="M3 147v-41q28 2 34 31-7-43 17-53 10 35-9 56 8-16 31-20l-9 27zm204 0v-45q-13 1-22 25 4-36-11-44-12 16-1 46-17-29-32-20 7 25 23 38z" fill="#5b8050" opacity=".18"/>
</svg>`;
const tone=g=>({flowers:1,fruits:2,vegetables:2,herbs:3,aquatic:4,cacti:2,succulents:4,rare:1}[g]||0);

export function seedCounter({state,ui,plants,art,esc,groups,format,stock,level,badge,mastered,profit,family}){
 function pocket(){
   const garden=state();
   const owned=Object.entries(garden.seeds).filter(([id,n])=>plants[id]&&n>0).sort(([a,n],[b,m])=>plants[b].tier-plants[a].tier||m-n);
   const selected=plants[ui.planting];
   const hint=selected?`<b>${esc(selected.name)}</b> 씨앗을 심을 빈 화분을 누르세요.`:owned.length?'씨앗을 선택한 뒤 빈 화분을 누르세요.':'아래에서 씨앗을 사서 빈 화분에 심어 보세요.';
   function packet(p,n){
     const pick=ui.planting===p.id;
     const label=n?`${p.name} 씨앗 ${n}개 보유. 성장 ${p.days}일`:`${p.name} 씨앗 1개 사기. ${p.price} 코인`;
     return `<button type="button" class="seed sd-${tone(p.group)} ${n?pick?'on':'':'buy'}" data-action="${n?'pick-seed':'quick-buy'}" data-id="${p.id}" ${n?`aria-pressed="${pick}"`:garden.coins<p.price?'disabled':''} aria-label="${esc(label)}" title="${esc(label)}">
       <span class="seed-n">${n?format(n)+'개':coins+format(p.price)}</span>
       <span class="sd-plant" aria-hidden="true">${art(p,100)}</span><b>${esc(p.name)}</b>
       <small>${!n?'바로 사기':pick?'선택 중':p.days+'일'}</small>
     </button>`;
   }
   const offers=stock();
   return `<section class="panel sd-pocket"><div class="panel-head"><h3>씨앗 주머니</h3><button type="button" class="mini-btn" data-action="buy-fertilizer" title="비료 5개 사기" aria-label="비료 ${garden.fertilizer}개 보유. 90 코인으로 비료 5개 사기">비료 ${garden.fertilizer} <span>+5 ${coins}90</span></button></div>
      <p class="panel-sub">${hint}</p>
      ${owned.length?`<div class="seed-grid" aria-label="보유한 씨앗">${owned.map(([id,n])=>packet(plants[id],n)).join('')}</div>`:''}
      ${offers.length?`<div class="sd-divider">추천 씨앗</div><div class="seed-grid" aria-label="씨앗 바로 사기">${offers.map(p=>packet(p,0)).join('')}</div>`:''}
      <button type="button" class="link-btn more" data-route="shop">상점에서 더 많은 씨앗 보기 ↗</button></section>`;
 }
 function card(p){
   const garden=state(),owned=garden.seeds[p.id]||0;
   const locked=level()<p.unlock,short=required=>format(required-garden.coins);
   const insufficient=!locked&&garden.coins<p.price;
   const hint=locked?`레벨 ${p.unlock}에서 열림`:insufficient?`${short(p.price)} 코인 부족`:`씨앗 1개 사기. 구입 후 ${format(garden.coins-p.price)} 코인`;
   const stamp=mastered(p.baseIndex)?'<span class="owned-stamp master">완전 정복</span>':garden.discovered.includes(p.id)?'<span class="owned-stamp">✓ 수집</span>':'';
   return `<article class="species-card sd-card sd-${tone(p.group)}">
     <div class="species-visual">${shelter}<span class="species-id">#${String(p.no).padStart(4,'0')}</span>${badge(p)}${stamp}
       <div class="plant-art">${art(p,100)}</div>
     </div>
     <div class="species-body">
       <div class="family">${esc(groups[p.group])} / ${esc(family(p.family))}</div>
       <h4>${esc(p.name)}</h4><div class="latin">${esc(p.scientific)}</div>
       <div class="sd-stats">
         <span>${icon('time')}성장 <b>${p.days}일</b></span>
         <span>${icon('income')}하루 약 <b>${coins}${format(profit(p))}</b></span>
         <span>${icon('bag')}씨앗 보유 <b>${format(owned)}개</b></span>
       </div>
       <div class="species-actions">
         <button type="button" class="outlined-btn" data-action="species-detail" data-id="${p.id}" aria-label="${esc(p.name)} 자세히">자세히</button>
         <button type="button" class="primary-btn ${insufficient?'sd-short':''}" data-action="buy-seed" data-id="${p.id}" ${locked?'disabled':''} title="${hint}" aria-label="${esc(p.name)} ${format(p.price)} 코인. ${hint}">
           <span>${locked?icon('lock')+'Lv.'+p.unlock:insufficient?'부족':'사기'}</span><b>${coins}${format(p.price)}</b>
         </button>
       </div>
     </div></article>`;
 }
 return {pocket,card};
}
