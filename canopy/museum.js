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
const plinth = `<svg aria-hidden="true" class="mup-base" viewBox="0 0 200 65">
 <ellipse cx="105" cy="49" rx="86" ry="15" fill="#241a12" opacity=".27"/>
 <path d="M27 29Q100 2 173 29V47Q100 74 27 47Z" fill="#713d25"/>
 <path d="M27 31Q100 54 173 31V44Q100 68 27 44Z" fill="#b36639"/>
 <path d="M18 20V29C18 54 182 54 182 29V20Z" fill="#774627"/>
 <path d="M19 21V26C19 51 181 51 181 26V21Z" fill="#dbac66"/>
 <ellipse cx="100" cy="20" rx="81" ry="18" fill="#f6d694" stroke="#fff1bd" stroke-width="2"/>
 <ellipse cx="100" cy="20" rx="69" ry="13" fill="#ad7747"/><ellipse cx="100" cy="19" rx="68" ry="12" fill="#d5a66d"/>
 <ellipse cx="110" cy="20" rx="43" ry="10" fill="#573c24" opacity=".34"/></svg>`;
function porch(i){
 const colors=[['#205639','#42864f','#93b74c'],['#346151','#6f9d61','#d0b263'],['#366542','#72953d','#bac954'],['#2c5f4b','#57824b','#ffa6ba'],['#165746','#328a73','#91bc51'],['#214654','#358377','#8cb39a'],['#245735','#5d8741','#de764e']][i];
 const shrubs=Array.from({length:15},(_,k)=>`<g transform="translate(${k*8-12} ${475+12*Math.cos(k)}) rotate(${5*k-28}) scale(${1.4-k*.054})"><path d="M0 0Q-34-49 0 -${55+k%4*13}Q22 -36 0 0" fill="${colors[k%3]}"/><path d="M0-6L-4-50" stroke="#edf795" opacity=".52" stroke-width="1.8"/></g>`).join('');
 const side=`<path d="M12 392V0H54V384Z" fill="#153f34"/><path d="M20 386V0H40V384" fill="#377059"/><path d="M22 387V0M47 374V0" stroke="#cab581" stroke-width="4"/><path d="M0 7H250Q85 13 48 151H35V57H0Z" fill="#164235"/><path d="M42 140Q88 20 240 5M40 98Q83 27 161 4" stroke="#f8db99" stroke-width="4" fill="none"/><path d="M7 116H58V135H7ZM5 328H61V360H5Z" fill="#bd8848" stroke="#e5c983" stroke-width="6"/><path d="M112 32V74" stroke="#173829" stroke-width="4"/><path d="M92 85H132L124 123H100Z" fill="#ffd46c" stroke="#533c24" stroke-width="5"/><path d="M86 88L112 64L138 88ZM92 127L112 142L132 127Z" fill="#183b2c"/><path d="M109 92V117" stroke="#fffee2" stroke-width="9"/>${shrubs}`;
 return `<svg class="mup-canopy" aria-hidden="true" viewBox="0 0 900 460" preserveAspectRatio="none"><path d="M0 285Q448 230 900 285V460H0Z" fill="#0f362c" opacity=".38"/><path d="M0 292Q450 230 900 292V460H0Z" fill="#966343" opacity=".94"/>${[295,312,334,363,400,450].map((y,j)=>`<path d="M0 ${y}Q450 ${y-65+10*j} 900 ${y}" fill="none" stroke="#664529" stroke-width="5"/><path d="M0 ${y+4}Q450 ${y-61+10*j} 900 ${y+4}" fill="none" stroke="#edc789" stroke-width="3"/>`).join('')}${Array.from({length:8},(_,k)=>`<path d="M${87+k*105} ${262+1.9*(k-3.5)**2} L${k*145-55} 465" stroke="#643b25" opacity=".38" stroke-width="2"/>`).join('')}${side}<g transform="translate(900 0) scale(-1 1)">${side}</g></svg>`;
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
 function request(s,h) {
   const c=candidates(h.id);
   const items=c.slice(0,4).map(x=>{
    const p=plants[x.speciesId];
    return `<div class="mup-pick"><span>${art(p)}</span><div><b>${esc(p.name)}</b><small>품질 ${x.quality}</small></div><button type="button" class="primary-btn" data-action="museum-donate" data-uid="${esc(x.uid)}">${placement(x)?.upgrade?'교체하기':'기증하기'}</button></div>`;
   }).join('');
   show(heading(h.name+' 전시 준비')+`<p class="mup-guide">수확한 식물을 한 개씩 기증해요. 같은 종류의 식물은 더 높은 등급으로만 바꿔 전시할 수 있어요.</p>${items||'<p class="mup-call">아직 기증할 수 있는 수확물이 없어요. 씨앗을 골라 온실에서 길러 보세요.</p>'}<div class="mup-links">${controls(h)}<button type="button" class="primary-btn" data-route="garden">온실로 가기</button></div>`);
 }
 function specimen(h,entry,no){
   const p=plants[entry.speciesId];
   show(heading(h.name+' / '+(no+1)+'번 전시대')+`<div class="mup-portrait" style="${pos(halls.indexOf(h))}"><div>${art(p,100)}</div></div><div class="mup-pane"><h3>${esc(p.name)}</h3><i>${esc(p.scientific)}</i><p>${esc(groups[p.group].name)}　품질 ${entry.quality}　${entry.day}일째 기증</p><p>${esc(groups[p.group].care)}</p><button type="button" class="outlined-btn" data-action="species-detail" data-id="${p.id}">도감 자세히 보기</button></div>`);
 }
 function stamped(s){return halls.filter(h=>s.claimed.includes(stamp(h.id))).length}
 function passport(s){
   const n=stamped(s);
   show(heading('나비 수첩',n+' / 7　나비 도장')+`<p class="mup-guide">각 관에서 나비 길을 완성하고 식물 한 종류 이상을 기증하면 도장을 받아요. 순서는 자유예요. 일곱 개를 모두 모으면 경험치 50을 받아요.</p><div class="mup-page">${halls.map((h,i)=>{
     const path=s.claimed.includes(gift(h.id)),has=s.museum.halls[h.id]?.some(Boolean);
     return `<button type="button" class="${s.claimed.includes(stamp(h.id))?'sealed':''}" data-mu-visit="${h.id}">${wing(i)}<b>${h.name}</b><small>${path&&has?'도장 획득':!path&&!has?'길 찾기와 기증':path?'기증하기':'나비 길 찾기'}</small></button>`;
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
     spots[n].append(spots[prev].querySelector('.mu-wing'));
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
     show(heading(h.name+'의 '+ribbons[i]+'나비')+`<div class="mup-portrait" style="${pos(i)}">${wing(i)}</div><div class="mup-pane"><h3>나비가 길을 찾았어요!</h3><p>${tales[i]}</p><p>${gifts.length?esc(gifts.join(' / ')):'오늘 보상은 이미 받았어요. 다음 날 또 만나요.'}</p><p>${s.claimed.includes(stamp(h.id))?'나비 도장 '+stamped(s)+' / 7':'이 관에 식물을 기증하면 나비 도장을 받아요.'}</p></div><div class="mup-links"><button class="outlined-btn" data-route="garden">온실 가기</button><button class="primary-btn" data-action="close-modal">관람 계속하기</button></div>`);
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
   if(a.muBook!==undefined)passport(s);
   else if(a.muStart!==undefined||a.muShortcut!==undefined){
      if(active)scene.scrollIntoView({block:'center',behavior:'instant'});
      else walk(s,h,i,scene);
   }
   else if(a.muEnd!==undefined)render();
   else if(a.muPot!==undefined){
      const n=Number(a.muPot),entry=s.museum.halls[id][n];
      if(active?.s===s&&active.h===h)active.step(n);
      else if(entry)specimen(h,entry,n);
      else request(s,h);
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
   const dots=slots.map((p,k)=>{
      const plant=p&&plants[p.speciesId];
      const label=plant?plant.name:'전시 준비';
      return `<button type="button" class="mup-pot${plant?' filled':''}" data-mu-pot="${k}" aria-label="${k+1}번 ${esc(label)}">
       ${plinth}<span class="mup-halo">${plant?art(plant,100):'<span>+</span>'}</span><span class="mup-label"><i>${k+1}</i><span>${esc(label)}</span></span></button>`;
   }).join('');
   const guide=halls.length;
   room.innerHTML=`<div class="mup-stage" style="${pos(i)}"><div class="mup-box">
     <div class="mup-picture"></div>${porch(i)}
     <div class="mup-mark"><small>HALL 0${i+1}　/　0${guide}</small><h3>${h.name}</h3><span>${count} / 6　${roomInfo}</span></div>
     <div class="mup-stars" aria-label="관 등급 ${hallscore}점">${'★'.repeat(hallscore)}${'☆'.repeat(5-hallscore)}</div>
     <button type="button" class="mup-prev" data-mu-visit="${before.id}" aria-label="${before.name}으로">‹</button>
     <button type="button" class="mup-next" data-mu-visit="${after.id}" aria-label="${after.name}으로">›</button>
     <div class="mup-pots">${dots}</div></div>
     <div class="mup-game">${wing(i)}<div><b>${ribbons[i]}나비의 길</b><em>${gameset?daily?'오늘 보상 완료 / 자유 연습':'첫 성공으로 경험치 +6':'첫 성공 보상은 이 관의 씨앗 1개'}</em></div>
     <button type="button" data-mu-start>길 찾기</button><button type="button" data-mu-book>나비 수첩 ${stamped(s)}/7</button></div></div>
     <div class="mup-tip">${count===6?'매일 손님 '+crowd(id)+'명 / 입장료 '+(crowd(id)*admission)+'잎':'빈 전시대의 +를 눌러 기증할 식물을 찾아보세요.'}</div>`;
   const donation=room.nextElementSibling;
   donation.querySelector('h3').textContent='기증할 수확물　/　'+h.name;
   if(!donation.querySelector('.mu-cands'))donation.querySelector('p').textContent='기증할 수확물이 없어요. '+roomInfo+' 씨앗을 골라 온실에서 키워 보세요.';
   donation.insertAdjacentHTML('beforeend','<div class="mup-links">'+controls(h)+'<button class="primary-btn" data-route="garden">온실 가기</button></div>');
   const bottom=room.parentElement.querySelector('.mu-book h3');
   if(bottom)bottom.textContent='손님들이 남긴 이야기';
   for(const btn of donation.querySelectorAll('[data-action=museum-donate]'))btn.textContent='기증하기';
 };
}

