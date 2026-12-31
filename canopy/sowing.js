import {phase} from './growth.js?v=220';

// Empty pot picker. Only the game's two planting commands consume seeds.
const marks={
  sprout:'M12 21v-8M12 16C4 16 3 12 2 7q10 0 10 9Zm0-4C12 5 15 3 22 3q-1 9-10 9ZM6 21h12',
  pot:'M3 6h18v4H3zM5 10l2 10h10l2-10',
  sun:'M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  seed:'M20 4Q9 4 5 10a6.4 6.4 0 0 0 9 9Q20 16 20 4ZM4 20l9-9',
  zoom:'M2 10a8 8 0 1 0 16 0 8 8 0 1 0-16 0ZM16 16l6 6M6.5 10h7M10 6.5v7',
  close:'M6 6l12 12M18 6 6 18',
  shop:'M4 11v10h16V11M2 9l2-6h16l2 6q-2 5-5 1-2 4-5 0-3 4-5 0-3 4-5-1ZM9 21v-6h6v6',
  arrow:'M5 12h14m-6-6 6 6-6 6',
  search:'M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0ZM15 15l6 6',
  back:'M19 12H5l6-6m-6 6 6 6',
  play:'M6 4v16l13-8Z',
  pause:'M8 5v14m8-14v14',
  many:'M1 8h10v3H1zM2 11l1.5 7h5L10 11M13 8h10v3H13zM14 11l1.5 7h5l1.5-7',
  reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="sw-mark"><path d="${marks[k]}"/></svg>`;
const tint={flowers:'gold',veggies:'apricot',vegetables:'apricot',fruits:'apricot',aquatic:'water',rare:'rose',herbs:'lime',succulents:'sage',cacti:'gold'};
const stock=(p,count)=>`<span class="sw-meta"><span>${icon('sun')}${p.days}일</span><span>${icon('seed')}${count}개 보유</span></span>`;

export function seedPicker({state,plants,groups,info,format,esc,art,show}){
  return function open(index){
    const save=state();
    if(!save||index<0||index>=save.unlocked||save.plots[index])return;
    const empty=save.plots.slice(0,save.unlocked).filter(v=>!v).length;
    const owned=Object.entries(save.seeds).filter(([id,n])=>plants[id]&&n>0)
      .map(([id,count])=>({p:plants[id],count})).sort((a,b)=>b.p.tier-a.p.tier||b.count-a.count);
    const controls=owned.length>=7;
    let frame=0;
    function stop(){cancelAnimationFrame(frame);frame=0}
    const dismiss=`<button type="button" class="modal-close" data-action="close-modal" aria-label="닫기">${icon('close')}</button>`;
    show(`<div class="sw-picker">
        <header class="sw-top">
          <div class="sw-tools" aria-hidden="true"><i></i><i></i></div>
          <div class="sw-label">${icon('sprout')}온실 <i></i> ${index+1}번 화분</div>
          <h2>씨앗 심기</h2>${dismiss}
        </header>
        <div class="sw-counts"><strong>보유 씨앗 <b>${owned.length}종</b></strong><span>${icon('pot')}빈 화분 <b>${empty}개</b></span></div>
        ${controls?`<div class="sw-filter"><label>${icon('search')}<input type="search" placeholder="식물 이름이나 분류" aria-label="씨앗 찾기" autocomplete="off" data-seed-find></label>
          <select data-seed-sort aria-label="씨앗 정렬"><option value="tier">희귀도순</option><option value="days">성장 빠른순</option><option value="stock">수량 많은순</option><option value="name">이름순</option></select></div>`:''}
        <div class="sw-scroll"><div class="sw-list"></div></div>
        <footer class="sw-foot"><span><i class="sw-coins" aria-hidden="true"></i><b>${format(save.coins)}</b> 코인</span>
          <button type="button" data-route="shop">${icon('shop')}씨앗 상점${icon('arrow')}</button></footer>
      </div><div class="sw-detail" hidden></div>`,{className:'sowing',onClose:stop});
    const modal=document.querySelector('#modalRoot .sowing');
    modal.setAttribute('aria-label',(index+1)+'번 화분에 씨앗 심기');
    const q=s=>modal.querySelector(s),list=q('.sw-list'),scroller=q('.sw-scroll'),panel=q('.sw-picker'),detail=q('.sw-detail');
    const find=q('[data-seed-find]'),sort=q('[data-seed-sort]');
    function actions(p,count){
      const n=Math.min(empty,count),id=esc(p.id),name=esc(p.name);
      return `<div class="sw-actions"><button type="button" data-action="plant-seed" data-id="${id}" data-index="${index}" aria-label="${name} ${index+1}번 화분에 심기">${icon('sprout')}여기에 심기</button>
        ${n>1?`<button type="button" data-action="plant-fill" data-id="${id}" data-index="${index}" aria-label="${name} ${index+1}번부터 빈 화분 ${n}곳에 심기">${icon('many')}${n}곳에 심기</button>`:''}</div>`;
    }
    const tags=p=>`<span class="sw-kind">${esc(groups[p.group])}<i></i><span class="sw-tier t${p.tier}">${esc(p.rarity)}</span></span>`;
    function card({p,count}){
      return `<article class="sw-card sw-${tint[p.group]||'leaf'}">
        <button type="button" data-preview="${esc(p.id)}" aria-label="${esc(p.name)} 자라는 모습 미리 보기">
          <span class="sw-portrait" aria-hidden="true">${art(p,100)}<i>${icon('zoom')}</i></span>
          <span class="sw-text">${tags(p)}<strong>${esc(p.name)}</strong>${stock(p,count)}</span>
        </button>
        ${actions(p,count)}
      </article>`;
    }
    let shown=0,matches=[];
    function page(){
      q('.sw-next')?.remove();
      const slice=matches.slice(shown,shown+9);
      shown+=slice.length;
      list.insertAdjacentHTML('beforeend',slice.map(card).join('')+(shown<matches.length?
        `<button type="button" class="sw-next">더 보기 <small>${shown} / ${matches.length}</small></button>`:''));
    }
    function update(){
      const term=find?.value.trim().replace(/\s/g,'').toLowerCase();
      matches=term?owned.filter(({p})=>(p.name+groups[p.group]+p.rarity).toLowerCase().replace(/\s/g,'').includes(term)):owned.slice();
      if(sort?.value==='days')matches.sort((a,b)=>a.p.days-b.p.days);
      if(sort?.value==='stock')matches.sort((a,b)=>b.count-a.count);
      if(sort?.value==='name')matches.sort((a,b)=>a.p.name.localeCompare(b.p.name,'ko'));
      list.replaceChildren();shown=0;scroller.scrollTop=0;
      if(matches.length)page();
      else list.innerHTML=`<div class="sw-none"><i></i>${owned.length?'<strong>일치하는 씨앗이 없어요</strong><button type="button" data-sw-clear>전체 씨앗 보기</button>':'<strong>씨앗 주머니가 비었어요</strong><p>상점에서 이 화분에 심을 씨앗을 골라 보세요.</p>'}</div>`;
    }
    update();
    find?.addEventListener('input',update);
    sort?.addEventListener('change',update);
    panel.addEventListener('click',e=>{
      const btn=e.target.closest('button');
      if(!btn)return;
      if(btn.classList.contains('sw-next')){
        const prev=shown;page();
        list.children[prev]?.querySelector('[data-preview]')?.focus();
      }
      if(btn.hasAttribute('data-sw-clear')){find.value='';update();find.focus()}
      if(btn.dataset.preview)preview(btn);
    });
    function preview(btn){
      const p=plants[btn.dataset.preview],count=save.seeds[p.id];
      const scroll=scroller.scrollTop;
      panel.remove();detail.hidden=false;modal.scrollTop=0;
      modal.setAttribute('aria-label',p.name+' 성장 미리보기');
      detail.innerHTML=`<div class="sw-window">
          <button type="button" class="sw-return">${icon('back')}씨앗 목록</button>${dismiss}
          <div class="sw-model" aria-hidden="true"></div>
          <span class="sw-stage"></span>
        </div>
        <div class="sw-observe">
          <div class="sw-heading"><h2>${esc(p.name)}</h2>${stock(p,count)}</div>
          <p>${esc(info(p).care)}</p>
          <div class="sw-trace"><button type="button" data-sw-play></button><input type="range" min="0" max="100" value="100" aria-label="성장 미리보기"></div>
          <div class="sw-phases">${[0,24,68,100].map(n=>`<button type="button" data-sw-percent="${n}"><span aria-hidden="true">${art(p,n)}</span>${esc(phase(p,n))}</button>`).join('')}</div>
        </div>
        <footer class="sw-sow"><span>${icon('pot')}${index+1}번 화분</span>${actions(p,count)}</footer>`;
      const back=q('.sw-return'),range=q('.sw-trace input'),model=q('.sw-model'),caption=q('.sw-stage'),play=q('[data-sw-play]');
      const stages=Array.from(detail.querySelectorAll('[data-sw-percent]'));
      let pos=100;
      function paint(n){
        pos=n;
        const r=Math.min(n<100?99:100,Math.round(n));
        model.innerHTML=art(p,n);range.value=r;
        caption.textContent=phase(p,n)+' '+r+'%';
        range.setAttribute('aria-valuetext',caption.textContent);
        range.style.setProperty('--pc',r+'%');
        for(const el of stages)el.setAttribute('aria-pressed',+el.dataset.swPercent===n?'true':'false');
      }
      function label(){
        play.innerHTML=icon(frame?'pause':pos===100?'reset':'play');
        play.setAttribute('aria-label',frame?'성장 재생 멈춤':pos===100?'성장 과정 다시 보기':'성장 재생');
      }
      function jump(n){stop();paint(n);label()}
      back.onclick=()=>{
        stop();detail.replaceChildren();detail.hidden=true;detail.before(panel);
        modal.setAttribute('aria-label',(index+1)+'번 화분에 씨앗 심기');
        scroller.scrollTop=scroll;
        btn.focus({preventScroll:true});
      };
      range.oninput=()=>jump(+range.value);
      for(const el of stages)el.onclick=()=>jump(+el.dataset.swPercent);
      play.onclick=()=>{
        if(frame){stop();label();return}
        if(pos===100)paint(0);
        const base=pos,start=performance.now();
        const step=document.body.classList.contains('reduce-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches?350:45;
        let last=start-step;
        function tick(t){
          if(!model.isConnected){stop();return}
          if(t-last>=step){
            last=t;paint(Math.min(100,base+Math.max(0,t-start)/71));
            if(pos>=100){stop();label();return}
          }
          frame=requestAnimationFrame(tick);
        }
        frame=requestAnimationFrame(tick);label();
      };
      jump(100);
      back.focus({preventScroll:true});
    }
  };
}
