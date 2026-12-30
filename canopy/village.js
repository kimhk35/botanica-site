// A presentational layer for the existing village. Actions and save data belong to the game.
export function installVillage({state, ui, season, esc, animals, animalArt, adult, mood, name, selected, zone, render}) {
  const view = document.getElementById('view');
  const places = {home:'마을', pond:'연못가', forest:'숲속'};
  const feelings = {happy:'행복해요', ok:'괜찮아요', sad:'시무룩해요'};
  const stats = [['food','배부름'],['water','촉촉함'],['clean','깔끔함'],['happy','즐거움']];
  const pasture = new URL('./pasture.webp', import.meta.url).href;
  const scrollTo = element => {
    if (!element) return;
    element.focus({preventScroll:true});
    const calm = document.body.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({block:'start', behavior:calm ? 'instant' : 'smooth'});
  };

  view.addEventListener('click', event => {
    if (ui.route !== 'village') return;
    const target = event.target.closest('button');
    if (!target) return;
    if (target.hasAttribute('data-friend-index')) {
      const a = state().animals[Number(target.dataset.friendIndex)];
      if (!a) return;
      ui.selAnimal = a.id;
      ui.vzone = zone(a);
      render();
      const next = view.querySelector('[data-friend-index][aria-pressed=true]');
      next?.focus({preventScroll:true});
      return;
    }
    if (target.matches('[data-care-jump]')) scrollTo(view.querySelector('.v-care'));
    if (target.matches('[data-world-jump]')) scrollTo(view.querySelector('.v-world-card'));
    if (target.matches('[data-props-toggle]')) {
      const world = view.querySelector('#vworld');
      const moving = world.classList.toggle('vale-moving');
      for (const item of world.querySelectorAll('.vanimal,.vwild,.v-treasure')) item.inert = moving;
      target.setAttribute('aria-pressed',String(moving));
      target.textContent = moving ? '배치 완료' : '소품 옮기기';
    }
    if (target.matches('[data-unlock-info]')) {
      const note = view.querySelector('.pasture-need');
      const open = target.getAttribute('aria-expanded') !== 'true';
      view.querySelectorAll('[data-unlock-info]').forEach(el=>el.setAttribute('aria-expanded',String(open && el === target)));
      note.hidden = !open;
      note.textContent = open ? target.title : '';
    }
    // The visible card follows the zone. An empty zone still allows moving the current friend into it.
    if (target.matches('[data-action=v-zone]')) {
      const next = state().animals.find(a => zone(a) === target.dataset.zone);
      if (next && (!selected() || zone(selected()) !== target.dataset.zone)) ui.selAnimal = next.id;
    }
  });
  view.addEventListener('keydown', event => {
    if (ui.route !== 'village' || !event.target.matches('.tab[data-action=v-tab]')) return;
    const tabs = [...view.querySelectorAll('.tab[data-action=v-tab]')];
    const current = tabs.indexOf(event.target);
    const idx = {ArrowLeft: (current+tabs.length-1)%tabs.length, ArrowRight: (current+1)%tabs.length, Home:0, End:tabs.length-1}[event.key];
    if (idx == null) return;
    event.preventDefault();
    tabs[idx].click();
    view.querySelector('.tab.active')?.focus({preventScroll:true});
  });

  // Three planes of trees, atmospheric perspective, reflected shoreline and near grasses.
  function woodlands(id, seasonId) {
    const water = id === 'pond', frost = seasonId === 'winter', fall = seasonId === 'autumn';
    const green = frost ? ['#82a9a4','#537e7a','#1a4f51'] : fall ? ['#f9c257','#c9752f','#913d26'] :
      water ? ['#c5d87a','#609e70','#234e47'] : ['#98c673','#4f916a','#153f38'];
    const fill = (a,b,c) => '<stop stop-color="'+a+'"/><stop offset=".55" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/>';
    const repeat = (n, fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
    const fir = (x,y,k,s) => `<g transform="translate(${x} ${y}) scale(${k})" opacity="${s}"><ellipse cy="7" rx="66" ry="12" fill="#143f34" opacity=".2"/><rect x="-6" y="-104" width="12" height="108" fill="#784935"/>${repeat(4,i=>`<g transform="translate(0 ${-24-i*44}) scale(${1-i*.14})"><path d="M0-112Q-22-44-74-8Q-36-15-70 0Q-18-6-7 7Q12-6 66 1L56-9L77-8Q31-52 0-112Z" fill="url(#valeLeaves)"/><path d="M0-112Q8-46 56-9L22-20L36-4L-6-14Q12-34 0-112" fill="${frost?'#f3feff':'#fff4b9'}" opacity="${frost?.82:.17}"/></g>`)} </g>`;
    return `<svg class="vale-scene" aria-hidden="true" viewBox="0 0 1000 650" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="valeSky" x2="0" y2="1">${fill('#68b3c4','#f9eccb','#f3f1cd')}</linearGradient>
        <linearGradient id="valeLeaves" x2=".88" y2=".62">${fill(...green.slice().reverse())}</linearGradient>
        <linearGradient id="valeGround" x2=".1" y2="1">${frost?fill('#c1dfe3','#fcfffc','#9bc4ce'):fall?fill('#deac59','#f2d786','#ad873a'):fill('#85a94c','#cbdc78','#669755')}</linearGradient>
        <linearGradient id="valeLake" x2="0" y2="1">${frost?fill('#bbd5df','#e3fcfa','#9dccdf'):fill('#346c79','#65bbb4','#afd5b2')}</linearGradient>
        <radialGradient id="valeGlow"><stop stop-color="#fff8cf"/><stop offset="1" stop-color="#ffefb6" stop-opacity="0"/></radialGradient>
      </defs>
      <path fill="url(#valeSky)" d="M0 0H1000V650H0Z"/>
      <circle cx="685" cy="107" r="170" fill="url(#valeGlow)"/><circle cx="685" cy="107" r="33" fill="#fff9d9"/>
      <path fill="#7da4a0" d="M0 206L105 123L170 146L294 78L415 165L494 144L746 207L892 92L1000 161V408H0Z"/>
      <path fill="#e3ece0" d="M232 112L294 78L348 117L307 99L299 113L286 101ZM860 118L892 92L919 109L892 105Z"/>
      <path fill="#507d75" d="M0 123Q155 98 372 202T1000 187V360H0Z"/>
      ${repeat(32,i=>fir((i*117)%1060-24,288+(i*11)%31,.26+((i*5)%8)/28,.62))}
      <path fill="url(#valeGround)" d="M0 263Q320 334 650 277T1000 299V650H0Z"/>
      ${water?`<path fill="url(#valeLake)" stroke="#f8efc1" stroke-width="5" d="M-5 310Q342 268 649 296T1015 295V454Q788 383 631 449Q459 519 292 453Q171 410-5 487Z"/>
        ${repeat(37,i=>`<path d="M${(i*231)%915+18} ${308+(i*73)%115}l${8+i%7*7} 0" stroke="#faffd6" stroke-width="${1+i%3}" opacity=".5" stroke-linecap="round"/>`)}
        ${frost?'':repeat(7,i=>`<g transform="translate(${212+i*96} ${366+(i*21)%60})"><ellipse rx="28" ry="9" fill="#2e8673"/><ellipse cy="-3" rx="27" ry="8" fill="#a0c76e"/><path d="M0 -4Q-24-23-4-11Q0-37 6-12Q24-24 0-4Z" fill="#ffc1cd"/></g>`)}`:
        '<path d="M230 650Q301 498 525 435T506 284L577 284Q791 406 650 445T498 650Z" fill="#f1db9b" opacity=".65"/>'}
      ${repeat(8,i=>fir(i%2?1015-i*43:i*42,350-i*10,1.44-i*.129,.96))}
      ${repeat(48,i=>`<path d="M${(i*173)%1000} ${490+(i*47)%164}l-7-16 10 10 9-15-4 20" fill="#375728" opacity=".17"/>`)}
      ${repeat(12,i=>fir(i%2?1025-i*10:i*10-20,685-i*4,.34+i%3*.18,.9))}
    </svg>`;
  }

  function placeFriends(world, id) {
    const buddies = [...world.querySelectorAll('.vanimal')].sort((a,b)=>parseFloat(a.style.left)-parseFloat(b.style.left));
    const count = buddies.length;
    const rows = count>8 ? 3 : count>4 ? 2 : 1;
    const busy = count>4;
    world.classList.toggle('vale-busy',busy);
    let col = 0;
    const reserved = [];
    for (const [idx, b] of buddies.entries()) {
      const a = state().animals.find(it=>it.id === b.dataset.id);
      const row = idx%rows;
      const span = Math.ceil((count-row)/rows);
      const unit = 87 / span;
      const x = 6.5 + (col+.5)*unit + (rows>1 ? (row%2 ? -3 : 3) : 0);
      const y = rows===1 ? (count===1 ? 80 : idx%2 ? 85 : 72) : rows===2 ? 63+row*25 : 53+row*19;
      const width = Math.min(unit*.94, (rows===1 ? 27 : 15) * (adult(a)?1:.87) * (.65+y/220));
      if(row===rows-1) col++;
      Object.assign(b.style, {left:x+'%',top:y+'%',width:width+'%',zIndex:String(10+y)});
      b.setAttribute('aria-pressed',String(b.classList.contains('sel')));
      b.setAttribute('aria-label',name(a)+' '+feelings[mood(a)]+' 쓰다듬기');
      const note = b.querySelector('.vwish');
      if(note) b.title=note.textContent;
      reserved.push([x,y-width*.45,width*.50]);
      if(note && b.classList.contains('sel') && !busy) reserved.push([x,y-width*1.35,width*.67]);
      b.querySelector('.vname').title = name(a);
    }
    if (world.querySelector('.vwild')) reserved.push([90,50,13]);
    // Keep each treasure reachable even when a new animal joins the second row.
    world.querySelectorAll('.v-treasure').forEach((button,index) => {
      let x = parseFloat(button.style.left), y = parseFloat(button.style.top);
      const scores = [[x,y],[17,38],[49,31],[79,34],[28,26],[62,40],[7,65],[91,76]];
      const clear = ([u,v])=>reserved.every(([ax,ay,r])=>Math.hypot(u-ax,(v-ay)*.74) > r+4);
      [x,y]=scores.find(clear)||scores[index+1];
      reserved.push([x,y,7]);
      Object.assign(button.style,{left:x+'%',top:y+'%'});
      button.setAttribute('aria-label','숨은 보물 '+(index+1));
    });
  }

  function town(world) {
    const game = state();
    const id = view.querySelector('.v-zone.on').dataset.zone;
    world.dataset.vale = id;
    const landscape = world.querySelector('.v-landscape');
    if (id==='home') {
      const picture = new Image();
      picture.className='vale-painting';
      picture.alt='';
      picture.onload=()=>world.classList.add('vale-loaded');
      picture.src = pasture;
      landscape.after(picture);
    } else {
      landscape.insertAdjacentHTML('afterend',woodlands(id,season(game.day).id));
    }
    placeFriends(world,id);
    const card = view.querySelector('.v-world-card');
    const care = view.querySelector('.v-care');
    card.tabIndex=care.tabIndex=-1;
    const zones=card.querySelector('.v-zones');
    zones.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed', String(btn.classList.contains('on'))));
    zones.querySelectorAll('.lock').forEach(lock=>{
      const btn=document.createElement('button');
      btn.className=lock.className;
      btn.type='button';
      btn.dataset.unlockInfo='';
      btn.title=lock.title;
      btn.textContent=lock.textContent;
      btn.setAttribute('aria-expanded','false');
      btn.setAttribute('aria-controls','vale-unlock');
      lock.replaceWith(btn);
    });
    zones.insertAdjacentHTML('afterend','<p class="pasture-need" id="vale-unlock" hidden></p>');
    const details=card.querySelector('.v-world-foot > span:first-child');
    if (world.querySelector('.vdecor')) {
      const controls=card.querySelector('.v-foot-btns');
      controls.classList.add('vale-with-props');
      controls.insertAdjacentHTML('beforeend','<button class="outlined-btn" type="button" data-props-toggle aria-pressed="false" aria-controls="vworld">소품 옮기기</button>');
    }
    const guests=world.querySelector('.v-tourists');
    if (guests) details.append(guests);
    const walk=world.querySelector('.v-walkcard');
    if (walk) world.after(walk);
    const current=selected();
    if (!current) return;
    const roster=game.animals.map((a,i)=>{
      const status = feelings[mood(a)];
      const title = name(a)+' '+places[zone(a)]+' '+status;
      return `<button type="button" data-friend-index="${i}" class="vale-pal ${mood(a)}" title="${esc(title)}" aria-label="${esc(title)}" aria-pressed="${a===current}">
        <span aria-hidden="true">${animalArt(animals[a.species],a.fur,{adult:adult(a),mood:mood(a)})}</span>
        <span><b>${esc(name(a))}</b><small>${places[zone(a)]} / ${status}</small></span></button>`;
    }).join('');
    world.insertAdjacentHTML('afterend',`<div class="vale-tools"><div class="vale-friends" role="group" aria-label="친구 고르기">${roster}</div><button type="button" class="primary-btn" data-care-jump>돌보기 ↓</button></div>`);
    const list=card.querySelector('.vale-friends');
    const friend=list.querySelector('[aria-pressed=true]');
    if(friend) list.scrollLeft=friend.offsetLeft-(list.clientWidth-friend.offsetWidth)/2;
    const low=stats.reduce((p,t)=>current[p[0]]<=current[t[0]] ? p : t);
    const highlight=care.querySelector('.care-list');
    highlight.setAttribute('aria-label',name(current)+' 돌봄 상태');
    if(current[low[0]]<60) highlight.children[stats.indexOf(low)].classList.add('vale-low');
    const message=care.querySelector('.v-mood');
    message.textContent = places[zone(current)]+' / '+message.textContent;
    care.insertAdjacentHTML('beforeend','<button type="button" class="outlined-btn" data-world-jump>마을로 돌아가기 ↑</button>');
    if (!world.querySelector('.vanimal') && !game.animals.some(a=>zone(a)===id)) {
      world.insertAdjacentHTML('beforeend','<p class="vale-empty">아직 이곳에 사는 친구가 없어요.<br>돌봄 메뉴에서 사는 곳을 옮길 수 있어요.</p>');
    }
  }

  return function paintVillage() {
    view.classList.toggle('vale',ui.route==='village');
    if(ui.route!=='village') return;
    const tabs=view.querySelector('.tab-row');
    if(!tabs || tabs.dataset.valeReady) return;
    tabs.dataset.valeReady='1';
    tabs.setAttribute('aria-label','동물마을 메뉴');
    const world=view.querySelector('#vworld');
    if(world) town(world);
    view.querySelectorAll('[data-action=v-mem]').forEach((button,i)=>{
      if(!button.disabled)button.setAttribute('aria-label',(i+1)+'번 카드 뒤집기');
    });
  };
}
