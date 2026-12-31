// A conservatory for the existing six specimen slots. The normal donation dialog
// and original ticket economy remain authoritative.
const butterflies = ['#ffba47','#fd8653','#84ccee','#f4a6bd','#79d2c3','#cee5ff','#daaffb'];
const ribbons = ['잎맥','모래꽃','햇살','꽃비','물결','설산','왕관'];
const tales = [
 '안개 너머로 날개가 반짝였어요. 잎 사이의 길을 따라가요.',
 '바위 그늘에 숨어 있던 나비가 피어나는 꽃을 찾고 있어요.',
 '바람에 실린 허브 향을 따라 나비가 정원으로 날아왔어요.',
 '살랑이는 꽃비 속에 한 쌍의 작은 날개가 보여요.',
 '물결 사이로 난 길을 따라 연못을 건너 볼까요?',
 '산등성이에 햇볕이 들었어요. 설산의 작은 나비를 안내해요.',
 '할머니가 가꾼 정원의 마지막 길을 나비와 함께 걸어요.'
];
const wing = i => `<svg aria-hidden="true" class="mu-wing" viewBox="0 0 60 48">
 <g fill="${butterflies[i]}" stroke="#432f28" stroke-width="2.2">
 ${[1,-1].map(x=>`<g transform="translate(30 24) scale(${x} 1)"><path d="M0 2C4-17 25-25 27-19Q30-5 14 2Q24 17 13 20Q6 23 1 8Z"/><path d="M0 3L16 1M2 0L22-11M4 5L13 14" fill="none" stroke-width="1.5"/><circle cx="20" cy="-13" r="3" fill="#fff5b8"/><circle cx="11" cy="13" r="2" fill="#fff4d7"/></g>`).join('')}
 <ellipse cx="30" cy="26" rx="2.5" ry="10" fill="#433129"/><path d="M30 18L25 9M30 18L35 9"/></g></svg>`;
// The shadow falls away from the dome. Lower exhibits have wider bases.
function plinth(k){
 const a='mu-stone-'+k,b='mu-gilt-'+k;
 return `<svg aria-hidden="true" class="mup-base" viewBox="0 0 200 82">
 <defs>
 <linearGradient id="${a}"><stop stop-color="#132e29"/><stop offset=".12" stop-color="#357364"/><stop offset=".29" stop-color="#69957c"/><stop offset=".52" stop-color="#306153"/><stop offset=".9" stop-color="#132c2c"/><stop offset="1" stop-color="#477763"/></linearGradient>
 <linearGradient id="${b}"><stop stop-color="#92562c"/><stop offset=".08" stop-color="#db9948"/><stop offset=".22" stop-color="#fff4a7"/><stop offset=".38" stop-color="#e3af5c"/><stop offset=".61" stop-color="#b16e34"/><stop offset=".87" stop-color="#764225"/><stop offset="1" stop-color="#fcd489"/></linearGradient></defs>
 <ellipse cx="105" cy="59" rx="93" ry="21" fill="#513022" opacity=".26"/>
 <ellipse cx="100" cy="52" rx="76" ry="22" fill="#4b2815"/>
 <path fill="url(#${b})" d="M24 45v6a76 20 0 0 0 152 0v-6Z"/>
 <path fill="url(#${a})" d="M24 20V46a76 20 0 0 0 152 0V20Z"/>
 ${Array.from({length:17},(_,j)=>{let t=Math.PI*(j+1)/18;return `<path d="M${100-75*Math.cos(t)} ${25+20*Math.sin(t)}v17" stroke="#ffefaa" opacity=".22" stroke-width="${1+3*Math.sin(t)}"/>`}).join('')}
 <path fill="url(#${b})" d="M18 19v7a82 19 0 0 0 164 0v-7Z"/>
 <ellipse cx="100" cy="19" rx="82" ry="18" fill="#ffe3a1" stroke="#fff9dd" stroke-width="1.6"/>
 <ellipse cx="100" cy="19" rx="76" ry="15" fill="#bd9050"/><ellipse cx="100" cy="20" rx="75" ry="14" fill="#ffebbb"/>
 <ellipse cx="100" cy="20" rx="60" ry="11" fill="#e9c07f" stroke="#cda361"/>
 <ellipse cx="105" cy="20" rx="36" ry="8" fill="#613a24" opacity=".44"/></svg>`;
}
const vista=i=>'--dome:var(--dome-'+(i<4?'a':'b')+');--panel:'+(i%2*100)+'% '+(Math.floor(i/2)%2*100)+'%';
// CSS resolves these sheet references against museum.css on the web and on disk.
function habitat(i){
 return `<div class="mup-picture" style="--hall:${i}"></div><div class="mu-pollen mood-${i}" aria-hidden="true">${Array.from({length:13},(_,j)=>`<i style="left:${(j*31+5)%100}%;animation-delay:-${j*.82}s;animation-duration:${6+j%5}s"></i>`).join('')}</div><span class="mu-flier" aria-hidden="true">${wing(i)}</span>`;
}
const medal=id=>'moon:hall:'+id;
const perfect=id=>'moon:clear:'+id;
function tray(s,i,pool) {
 // Daily rotation with no repeats even in a small plant family.
 const options=pool.slice();let seed=(s.day*311+(i+1)*4999)>>>0;
 for(let k=options.length-1;k>0;k--){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0;
   let l=seed%(k+1);
   [options[k],options[l]]=[options[l],options[k]];
 }
 return options;
}

function journey(day,i) {
 // One step always goes to a direct neighbour. No display can be repeated.
 const loops=[[0,1,2,5,4,3],[0,3,4,1,2,5],[3,0,1,4,5,2],[2,1,0,3,4,5],[2,5,4,1,0,3],[5,2,1,4,3,0]];
 const path=loops[(day+i*3)%loops.length].slice();
 if((day+i)%4<2)path.reverse();
 const n=4+(day+i)%3;
 return path.slice(-n);
}
const arrow=d=>({1:'→','-1':'←',3:'↓','-3':'↑'})[d];
const dirs=d=>({1:'오른쪽으로','-1':'왼쪽으로',3:'아래로','-3':'위로'})[d];
const stamp=id=>'museum:stamp:'+id;
const gift=id=>'museum:wing:'+id;
const dayPrefix='museum:wings:';
const pos=i=>'--spot:'+(i%3*50)+'% '+Math.floor(i/3)*50+'%';
export function installMuseum({state,ui,plants,art,esc,show,heading,close,render,save,toast,log,xp,navigate,halls,groups,featured,crowd,candidates,placement,admission,rating,level}){
 const home=document.getElementById('view');
 const basics=Object.values(plants).filter(p=>p.variantId===0&&p.shop);
 let active;
 function controls(h){return h.groups.map(id=>`<button type="button" class="outlined-btn" data-mu-choose="${id}">${esc(groups[id].name)} 씨앗</button>`).join('')}
 function moon(s,h,i){
   const choices=tray(s,i,basics.filter(p=>h.groups.includes(p.group))).slice(0,6);
   const order=tray(s,i+11,choices).slice(0,3);
   let step=0,miss=0,lamp=false,assisted=false,won=false;
   show(`<div class="mn-top"><div><small>달빛 탐사　/　${h.name}</small><h2>그림자 속 식물 찾기</h2></div><button type="button" class="modal-close" data-action="close-modal" aria-label="닫기">×</button></div>
    <div class="mn-stage" style="${vista(7)}">
     <div class="mn-riddle" aria-live="polite"></div>
     <div class="mn-shelf">${choices.map((p,k)=>`<button type="button" data-mn-plant="${k}" aria-label="${k+1}번 ${esc(p.name)}"><span>${art(p,100)}</span><b>${esc(p.name)}</b></button>`).join('')}</div></div>
    <div class="mn-base"><p role="status">그림자에 맞는 식물을 세 번 찾아보세요. 도움 없이 모두 맞히면 금별을 받아요.</p>
    <div><button type="button" data-mn-hint aria-pressed="false">이름표 켜기</button><button type="button" data-action="close-modal">관람 계속하기</button></div></div>`,{className:'moon20'});
   const el=document.querySelector('#modalRoot .moon20');
   const clue=el.querySelector('.mn-riddle'),message=el.querySelector('.mn-base p'),hint=el.querySelector('[data-mn-hint]');
   function ask(){
     const p=order[step];
     clue.innerHTML=`<span aria-hidden="true">${art(p,100)}</span><div><small>${step+1} / 3　${h.name}</small><strong>${esc(p.name)}</strong><em>${esc(p.scientific)}</em></div>`;
   }
   ask();
   el.addEventListener('click',ev=>{
      const t=ev.target.closest('button');
      if(!t||won||s!==state()||ui.route!=='museum'||!el.isConnected)return;
      if(t===hint){
         lamp=!lamp;assisted=true;hint.setAttribute('aria-pressed',String(lamp));
         el.classList.toggle('lit',lamp);
         hint.textContent=lamp?'이름표 끄기':'이름표 켜기';
         message.textContent=lamp?'그림자에 색이 돌아왔어요. 이름표를 살펴보세요.':'잎 모양과 줄기의 길이를 살펴보세요.';
         return;
      }
      if(!t.hasAttribute('data-mn-plant')||t.disabled)return;
      const p=choices[Number(t.dataset.mnPlant)];
      if(p!==order[step]){
        miss++;t.classList.add('seen');
        message.textContent='이건 '+p.name+'! 다른 화분을 살펴보세요.';
        return;
      }
      t.classList.add('found');t.disabled=true;
      message.textContent=p.name+' 발견! 다음 그림자를 살펴보세요.';
      if(++step<order.length){ask();return}
      won=true;
      const first=!s.claimed.includes(medal(h.id)),clean=!miss&&!assisted;
      const gem=clean&&!s.claimed.includes(perfect(h.id));
      if(first){s.claimed.push(medal(h.id));xp(8)}
      if(gem)s.claimed.push(perfect(h.id));
      const total=halls.filter(x=>s.claimed.includes(medal(x.id))).length;
      const stars=halls.filter(x=>s.claimed.includes(perfect(x.id))).length;
      const prize=first?'첫 탐사 성공! 경험치 +8':'탐사 성공! 이 관의 경험치는 이미 받았어요.';
      if(first||gem){
        log(h.name+' 달빛 탐사 성공'+(first?' / 경험치 +8':'')+(gem?' / 금별 획득':''));
        save();render();
      }
      el.classList.add('lit','won');
      clue.innerHTML=`<div><small>탐사 완료 ${total}/7　금별 ${stars}/7</small><strong>${clean?'★ 완벽한 관찰':'세 식물을 찾았어요'}</strong><em>${prize}</em></div>`;
      message.textContent=clean?'이름표 없이 한 번에 모두 맞혔어요.': '다시 도전할 때는 이름표 없이 한 번에 세 식물을 찾아보세요.';
      hint.remove();
      const next=halls.slice(i+1).concat(halls.slice(0,i+1)).find(x=>!s.claimed.includes(medal(x.id)))||halls[(i+1)%halls.length];
      el.querySelector('.mn-base>div').insertAdjacentHTML('afterbegin',`<button type="button" data-mu-visit="${next.id}">${next.name} 가기</button>`);
      el.querySelector('.mn-base button').focus({preventScroll:true});
   });
 }
 function suggestions(s,h){
   const seen=new Set(s.museum.halls[h.id].filter(Boolean).map(x=>plants[x.speciesId].baseIndex));
   const ready=new Set(candidates(h.id).map(x=>plants[x.speciesId].baseIndex));
   const growing=new Set(s.plots.map(q=>plants[q?.speciesId]?.baseIndex).filter(x=>x!=null));
   const seeds=new Set(Object.keys(s.seeds).filter(k=>s.seeds[k]>0).map(k=>plants[k]?.baseIndex));
   const stateOf=p=>ready.has(p.baseIndex)?0:growing.has(p.baseIndex)?1:seeds.has(p.baseIndex)?2:p.unlock<=level()?3:4;
   return tray(s,halls.indexOf(h),basics.filter(p=>h.groups.includes(p.group)&&!seen.has(p.baseIndex)))
     .map(p=>({p,rank:stateOf(p)})).sort((a,b)=>a.rank-b.rank);
 }


 function request(s,h,idea) {
   const sample=idea?.p;
   const example=sample?`<div class="mu-example"><div>${art(sample,100)}</div><section><small>이 자리에 어울리는 식물</small><b>${esc(sample.name)}</b><span>${['기증할 수확물이 있어요','온실에서 자라는 중','씨앗을 갖고 있어요','기본 씨앗 '+sample.price+'잎','레벨 '+sample.unlock+'에 씨앗 판매'][idea.rank]}　/　${sample.days}일</span>
    <button type="button" class="outlined-btn" data-action="species-detail" data-id="${sample.id}">도감 보기</button></section></div>`:'';

   const c=candidates(h.id).sort((a,b)=>Number(plants[b.speciesId].baseIndex===sample?.baseIndex)-Number(plants[a.speciesId].baseIndex===sample?.baseIndex));
   const items=c.slice(0,4).map(x=>{
    const p=plants[x.speciesId];
    return `<div class="mup-pick"><span>${art(p)}</span><div><b>${esc(p.name)}</b><small>품질 ${x.quality}</small></div><button type="button" class="primary-btn" data-action="museum-donate" data-uid="${esc(x.uid)}">${placement(x)?.upgrade?'교체하기':'기증하기'}</button></div>`;
   }).join('');
   show(heading(h.name+' 전시 준비')+example+`<p class="mup-guide">추천 식물 외에 이 관에 맞는 수확물도 기증할 수 있어요. 앞자리부터 차례로 채워져요. 같은 종류는 더 높은 등급으로만 교체할 수 있어요.</p>${items||'<p class="mup-call">아직 기증할 수 있는 수확물이 없어요. 씨앗을 골라 온실에서 길러 보세요.</p>'}<div class="mup-links">${controls(h)}<button type="button" class="primary-btn" data-route="garden">온실로 가기</button></div>`);
 }
 function specimen(h,entry,no){
   const p=plants[entry.speciesId];
   show(heading(h.name+' / '+(no+1)+'번 전시대')+`<div class="mup-portrait mu-display" style="${vista(halls.indexOf(h))}"><div>${art(p,100)}</div></div><div class="mup-pane"><h3>${esc(p.name)}</h3><i>${esc(p.scientific)}</i><p>${esc(groups[p.group].name)}　품질 ${entry.quality}　${entry.day}일째 기증</p><p>${esc(groups[p.group].care)}</p><button type="button" class="outlined-btn" data-action="species-detail" data-id="${p.id}">도감 자세히 보기</button></div>`);
 }
 function stamped(s){return halls.filter(h=>s.claimed.includes(stamp(h.id))).length}
 function passport(s){
   const n=stamped(s);
   show(heading('나비 수첩',n+' / 7　나비 도장')+`<p class="mup-guide">각 관에서 나비 길을 완성하고 식물 한 종류 이상을 기증하면 도장을 받아요. 순서는 자유예요. 일곱 개를 모두 모으면 경험치 50을 받아요.</p><div class="mup-page">${halls.map((h,i)=>{
     const path=s.claimed.includes(gift(h.id)),has=s.museum.halls[h.id]?.some(Boolean);
     return `<button type="button" class="${s.claimed.includes(stamp(h.id))?'sealed':''}" style="${vista(i)}" data-mu-visit="${h.id}"><span class="mu-seal">${wing(i)}</span><b>${h.name}</b><small>${path&&has?'도장 획득':!path&&!has?'길 찾기와 기증':path?'기증하기':'나비 길 찾기'}</small><small>${s.claimed.includes(perfect(h.id))?'★ 달빛 금별':s.claimed.includes(medal(h.id))?'달빛 탐사 완료':'달빛 미탐사'}</small></button>`;
   }).join('')}</div>`);
 }
 function giveStamps(s){
   const fresh=halls.filter(h=>s.claimed.includes(gift(h.id))&&!s.claimed.includes(stamp(h.id))&&s.museum.halls[h.id]?.some(Boolean));
   if(!fresh.length)return '';
   fresh.forEach(h=>s.claimed.push(stamp(h.id)));
   const done=stamped(s)===halls.length;
   if(done)xp(50);
   return fresh.map(h=>h.name+' 도장').join(' / ')+(done?'　수첩 완성! 경험치 +50':' 획득');
 }
 function walk(s,h,i,scene){
   const path=journey(s.day,i);
   const spots=[...scene.querySelectorAll('.mup-pot')];
   const row=scene.querySelector('.mup-game');
   let step=0;
   active={s,h,step:pick};
   scene.classList.add('playing');
   const guide=path.slice(1).map((n,k)=>`<i aria-label="${dirs(n-path[k])}">${arrow(n-path[k])}</i>`).join('');
   row.innerHTML=`<div><b>나비 길 찾기</b><em></em></div><div class="mup-directions">${guide}</div><button type="button" data-mu-end>그만하기</button>`;
   const msg=row.querySelector('em');
   const arrows=[...row.querySelectorAll('i')];
   spots.forEach((el,j)=>el.setAttribute('aria-label',(j+1)+'번 전시대'));
   spots[path[0]].classList.add('landed');
   spots[path[0]].insertAdjacentHTML('beforeend',wing(i));
   msg.textContent='나비가 있는 '+(path[0]+1)+'번에서 '+dirs(path[1]-path[0])+' 한 칸 눌러요.';
   arrows[0].classList.add('next');
   if(scene.getBoundingClientRect().bottom>innerHeight-84)scene.scrollIntoView({block:'center',behavior:'instant'});
   spots[path[0]].focus({preventScroll:true});
   function pick(n) {
     if(s!==state()||!scene.isConnected||active?.step!==pick)return;
     const prev=path[step];
     if(n!==path[step+1]){
       msg.textContent='지금은 '+(prev+1)+'번이에요. '+dirs(path[step+1]-prev)+' 한 칸 가요.';
       return;
     }
     const flyer=spots[prev].querySelector('.mu-wing'),from=flyer.getBoundingClientRect();
     spots[n].append(flyer);
     if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&flyer.animate){
       const to=flyer.getBoundingClientRect(),x=from.x-to.x,y=from.y-to.y;
       flyer.animate([{transform:`translate(${x}px,${y}px) rotate(-19deg)`},{transform:`translate(${x*.45}px,${y*.5-24}px) rotate(15deg)`},{transform:'translate(0,0)'}],{duration:390,easing:'ease-out'});
     }
     spots[prev].classList.remove('landed');
     spots[prev].classList.add('visited');
     spots[n].classList.add('landed');
     arrows[step].className='done';
     if(++step<path.length-1){
       arrows[step].className='next';
       msg.textContent=(n+1)+'번에서 '+dirs(path[step+1]-n)+' 한 칸 더 가요.';
       return;
     }
     active=null;
     const gifts=[];
     const first=!s.claimed.includes(gift(h.id));
     if(first){
       s.claimed.push(gift(h.id));
       const used=s.museum.halls[h.id].filter(Boolean).map(t=>plants[t.speciesId].baseIndex);
       const all=basics.filter(p=>h.groups.includes(p.group));
       const available=all.filter(p=>!used.includes(p.baseIndex)).sort((a,b)=>a.unlock-b.unlock);
       const plant=available.find(p=>p.unlock<=level()&&!(s.seeds[p.id]>0))||available[0]||all[0];
       if(plant){s.seeds[plant.id]=(s.seeds[plant.id]||0)+1;gifts.push(plant.name+' 씨앗 1개')}
     }
     if(!s.claimed.includes(dayPrefix+s.day)){
       s.claimed=s.claimed.filter(k=>!k.startsWith(dayPrefix));
       s.claimed.push(dayPrefix+s.day);xp(6);gifts.push('경험치 +6');
     }
     const seal=giveStamps(s);
     if(seal)gifts.push(seal);
     if(gifts.length){log(h.name+' 나비 길 완성 / '+gifts.join(' / '));save()}
     render();
     show(heading(h.name+'의 '+ribbons[i]+'나비')+`<div class="mup-portrait mu-display" style="${vista(i)}">${wing(i)}</div><div class="mup-pane"><h3>나비가 길을 찾았어요!</h3><p>${tales[i]}</p><p>${gifts.length?esc(gifts.join(' / ')):'오늘 보상은 이미 받았어요. 다음 날 또 만나요.'}</p><p>${s.claimed.includes(stamp(h.id))?'나비 도장 '+stamped(s)+' / 7':'이 관에 식물을 기증하면 나비 도장을 받아요.'}</p></div><div class="mup-links"><button class="outlined-btn" data-route="garden">온실 가기</button><button class="primary-btn" data-action="close-modal">관람 계속하기</button></div>`);
   }
 }
 document.addEventListener('click',e=>{
   if(ui.route!=='museum'||!state())return;
   const el=e.target.closest('button');
   if(!el)return;
   const a=el.dataset,s=state(),id=home.querySelector('.mu-tab.on')?.dataset.id,i=halls.findIndex(h=>h.id===id);
   if(i<0)return;
   const h=halls[i],scene=home.querySelector('.mup-stage');
   if(a.muVisit){close();ui.museumHall=a.muVisit;render();return}
   if(a.muChoose){
      close();ui.shopTab='seeds';navigate('shop');
      const choice=home.querySelector('[data-action=filter-group][data-group="'+a.muChoose+'"]');
      choice?.click();home.querySelector('.filters')?.scrollIntoView({block:'start',behavior:'instant'});return;
   }
   if(a.muMoon!==undefined)moon(s,h,i);
   else if(a.muBook!==undefined)passport(s);
   else if(a.muStart!==undefined||a.muShortcut!==undefined){
      if(active)scene.scrollIntoView({block:'center',behavior:'instant'});
      else walk(s,h,i,scene);
   }
   else if(a.muEnd!==undefined)render();
   else if(a.muPot!==undefined){
      const n=Number(a.muPot),entry=s.museum.halls[id][n];
      if(active?.s===s&&active.h===h)active.step(n);
      else if(entry)specimen(h,entry,n);
      else request(s,h,suggestions(s,h)[Number(el.dataset.idea)]);
   }
 });
 return function museumView(){
   active=null;
   if(ui.route!=='museum')return;
   const hero=home.querySelector('.mu-hero'),room=home.querySelector('.mu-room');
   if(!hero||!room||room.querySelector('.mup-stage'))return;
   const s=state(),id=home.querySelector('.mu-tab.on').dataset.id,i=halls.findIndex(h=>h.id===id),h=halls[i];
   const slots=s.museum.halls[id],count=slots.filter(Boolean).length;
   const seal=giveStamps(s);
   if(seal){log(seal);save();toast(seal)}
   const tabs=home.querySelector('.mu-tabs');
   for(const [k,el] of [...tabs.children].entries()){
     const target=halls[k],n=s.museum.halls[target.id].filter(Boolean).length;
     el.style.setProperty('--spot',pos(k).slice(7));
     el.setAttribute('aria-pressed',String(k===i));
     el.innerHTML=`<b>${target.name}</b><small>${n} / 6${s.claimed.includes(stamp(target.id))?' ✓':''}</small>`;
   }
   tabs.insertAdjacentHTML('beforeend',`<button type="button" class="mup-shortcut" data-mu-shortcut>${wing(i)}길 찾기</button>`);
   hero.querySelector('.grow').innerHTML=`<div class="mini-label">BOTANICA　/　PUBLIC GARDEN</div><h2>할머니 식물원</h2><p>한 관에 여섯 종류를 기증하면 다음 날부터 손님 한 명당 ${admission}잎을 받아요.</p>`;
   const addr=home.querySelector('.mu-feature');
   addr.innerHTML=`<b>이번 주 특별전</b> ${halls.find(k=>k.id===featured()).name}　완성하면 손님 두 배 <small>${7-(s.day-1)%7}일 남음</small>`;
   const gameset=s.claimed.includes(gift(id));
   const daily=s.claimed.includes(dayPrefix+s.day);
   const hallscore=rating(id);
   const roomInfo=h.groups.map(g=>groups[g].name).join(' / ');
   const before=halls[(i+6)%7],after=halls[(i+1)%7];
   const ideas=suggestions(s,h);let empty=0;
   const dots=slots.map((p,k)=>{
      const plant=p&&plants[p.speciesId];
      const idea=plant?null:ideas[empty++];
      const label=plant?plant.name:idea?.rank===0?'기증 가능':idea?.rank===1?'재배 중':idea?.rank===2?'씨앗 보유':'전시 준비';
      return `<button type="button" class="mup-pot${plant?' filled':''}" data-mu-pot="${k}" data-idea="${empty-1}" aria-label="${k+1}번 ${esc(label)} ${esc(idea?.p.name||'')}">
       ${plinth(k)}<span class="mup-halo">${plant?art(plant,100):(idea?art(idea.p,100):'')+'<span>+</span>'}</span><span class="mup-label"><i>${k+1}</i><span>${esc(label)}</span></span></button>`;
   }).join('');
   const guide=halls.length;
   room.innerHTML=`<div class="mup-stage" style="${pos(i)};${vista(i)}"><div class="mup-box">
     ${habitat(i)}
     <div class="mup-mark"><small>HALL 0${i+1}　/　0${guide}</small><h3>${h.name}</h3><span>${count} / 6　${roomInfo}</span></div>
     <button type="button" data-mu-moon aria-label="${h.name} 달빛 탐사"><i aria-hidden="true"></i>달빛 탐사${s.claimed.includes(perfect(id))?' ★':s.claimed.includes(medal(id))?' ✓':''}</button>
     <div class="mup-stars" aria-label="관 등급 ${hallscore}점">${'★'.repeat(hallscore)}${'☆'.repeat(5-hallscore)}</div>
     <button type="button" class="mup-prev" data-mu-visit="${before.id}" aria-label="${before.name}으로">‹</button>
     <button type="button" class="mup-next" data-mu-visit="${after.id}" aria-label="${after.name}으로">›</button>
     <div class="mup-pots">${dots}</div></div>
     <div class="mup-game">${wing(i)}<div><b>${ribbons[i]}나비의 길</b><em>${gameset?daily?'오늘 보상 완료 / 자유 연습':'첫 성공으로 경험치 +6':'첫 성공 보상은 이 관의 씨앗 1개'}</em></div>
     <button type="button" data-mu-start>길 찾기</button><button type="button" data-mu-book>나비 수첩 ${stamped(s)}/7</button></div></div>
     <div class="mup-tip">${count===6?'매일 손님 '+crowd(id)+'명 / 입장료 '+(crowd(id)*admission)+'잎':'옅은 화분은 추천 식물이에요. +를 누르면 기증할 수확물을 확인할 수 있어요.'}</div>`;
   const donation=room.nextElementSibling;
   donation.querySelector('h3').textContent='기증할 수확물　/　'+h.name;
   if(!donation.querySelector('.mu-cands'))donation.querySelector('p').textContent='기증할 수확물이 없어요. '+roomInfo+' 씨앗을 골라 온실에서 키워 보세요.';
   donation.insertAdjacentHTML('beforeend','<div class="mup-links">'+controls(h)+'<button class="primary-btn" data-route="garden">온실 가기</button></div>');
   const bottom=room.parentElement.querySelector('.mu-book h3');
   if(bottom)bottom.textContent='손님들이 남긴 이야기';
   for(const btn of donation.querySelectorAll('[data-action=museum-donate]')){
     const target=s.inventory.find(x=>x.uid===btn.dataset.uid);
     btn.textContent=target&&placement(target)?.upgrade?'교체하기':'기증하기';
   }
 };
}

