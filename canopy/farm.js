import {visitPond,doneToday} from './pond.js?v=219';
// A single self-contained scene keeps the saved photograph and the playable map in sync.
export function installFarm({state,ui,show,play,save,render,xp,log,weather,season,seasonDay,esc,navigate,plants,animals,animalArt,rawArt,pot,decorArt,acc,openSeed,name,zone,thirsty,mature,mood,cropArt,cropStage}) {
  let image;
  function backdrop() {
    return image ||= fetch(new URL('./vista.webp',import.meta.url)).then(r=>{
      if(!r.ok)throw Error('valley');
      return r.blob();
    }).then(blob=>new Promise((resolve,reject)=>{
      const read=new FileReader();
      read.onload=()=>resolve(read.result);
      read.onerror=reject;
      read.readAsDataURL(blob);
    })).catch(()=>null);
  }
  const resources=`<defs>
   <radialGradient id="gold-lamp"><stop stop-color="#fffedf"/><stop offset=".12" stop-color="#ffe489" stop-opacity=".96"/><stop offset=".45" stop-color="#ffb646" stop-opacity=".44"/><stop offset="1" stop-color="#ff8c1c" stop-opacity="0"/></radialGradient>
   <radialGradient id="gold-mote"><stop stop-color="#fffce1"/><stop offset=".2" stop-color="#ffff85"/><stop offset="1" stop-color="#faff6b" stop-opacity="0"/></radialGradient>
   <linearGradient id="dusk19" x1=".05" x2=".55" y2="1"><stop stop-color="#ffb753"/><stop offset=".47" stop-color="#bc493d"/><stop offset="1" stop-color="#512058"/></linearGradient>
   <linearGradient id="night19" x1=".12" x2=".52" y2="1"><stop stop-color="#181852"/><stop offset=".56" stop-color="#082953"/><stop offset="1" stop-color="#031c39"/></linearGradient>
   <linearGradient id="pond19-blue" x2="0" y2="1"><stop stop-color="#378991"/><stop offset="1" stop-color="#93dbbd"/></linearGradient>
   <linearGradient id="soil19" x2="0" y2="1"><stop stop-color="#653625"/><stop offset=".7" stop-color="#8b502d"/><stop offset="1" stop-color="#bc7942"/></linearGradient>
   <linearGradient id="beam19" x2="0" y2="1"><stop stop-color="#c6944e"/><stop offset="1" stop-color="#743b1b"/></linearGradient>
   <linearGradient id="sign19" x2=".08" y2="1"><stop stop-color="#326449"/><stop offset="1" stop-color="#123933"/></linearGradient>
   <pattern id="earth19grain" width="37" height="21" patternUnits="userSpaceOnUse">
     <path d="M1 3l3 1M7 13l4-1M22 10l3-1M17 18l4-1M32 4h4M14 5l1 1M26 16h3" stroke="#ebb56e" stroke-opacity=".48" stroke-width="1.8" stroke-linecap="round"/>
     <path d="M0 6h4M13 3h2M30 14l3-1M18 10h3M5 18h4M15 14h3" stroke="#241005" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/>
   </pattern>
  </defs>`;
  const label=(x,y,text,w=150)=>`<g data-placard="" transform="translate(${x} ${y})">
    <rect x="${-w/2}" y="-20" width="${w}" height="51" rx="24" fill="#352318" opacity=".62"/>
    <rect x="${-w/2}" y="-25" width="${w}" height="49" rx="24" fill="url(#sign19)" stroke="#ffe5a3" stroke-width="2.7"/>
    <path d="M-7 24L0 32L7 24" fill="#ffe69d"/><text text-anchor="middle" font-weight="800" font-size="27" y="9" fill="#fff9dd">${text}</text></g>`;
  const group=(go,title,content)=>`<g class="fm-hit estate-hit" role="button" tabindex="0" aria-label="${esc(title)}" data-estate="${go}"><title>${esc(title)}</title>${content}</g>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const base=`<rect width="1200" height="690" fill="#98b56a"/><image class="estate-view" x="0" y="0" width="1200" height="690" preserveAspectRatio="none" href="./canopy/vista.webp"/>
    <g pointer-events="none" fill="none" stroke-linecap="round" stroke="#effaff" stroke-width="2.3">
      ${repeat(17,i=>`<path class="estate-ripple" style="animation-delay:-${i*.36}s" opacity=".57" d="M${i<6?624+i*14:87+i*71%326} ${i<6?219+i*17%40:499+i*49%156}q7 3 15 0t9 0"/>`)}
    </g>`;
  function lights(){
    return `<g class="estate-light" pointer-events="none">
     <g class="estate-sunset" opacity="0"><rect width="1200" height="690" fill="url(#dusk19)" opacity=".36"/><ellipse cx="103" cy="82" rx="513" ry="420" fill="url(#gold-lamp)" opacity=".68"/></g>
     <g class="estate-night" opacity="0"><rect width="1200" height="690" fill="url(#night19)" opacity=".69"/>
       <ellipse cx="670" cy="182" rx="210" ry="216" fill="#94e4fb" opacity=".08"/>
       ${repeat(24,i=>`<circle cx="${385+i*37%491}" cy="${8+i*13%47}" r="${.6+i%3*.6}" fill="#effaff" opacity=".9"/>`)}
       <path d="M636 8a20 20 0 1 0 17 29A22 22 0 0 1 636 8Z" fill="#fff8d9"/>
     </g>
     <g class="estate-lanterns" opacity="0">
       ${[[64,247,84],[485,248,84],[944,251,59],[1046,246,64],[998,269,125],[229,85,48],[284,82,44],[335,83,38],[994,177,53],[1080,105,48],[1143,177,47],[932,120,45],[696,244,14]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.07}" fill="url(#gold-lamp)"/>`).join('')}
       <ellipse cx="288" cy="285" rx="192" ry="109" fill="url(#gold-lamp)" opacity=".29"/>
       ${repeat(42,i=>`<circle class="estate-glow" style="animation-delay:-${i*.47}s" fill="url(#gold-mote)" cx="${41+Math.round(556+542*Math.sin(i*5.771+7))}" cy="${438+Math.round(95+109*Math.cos(i*2.35))}" r="${3+i%7}"/>`)}
     </g></g>`;
  }
  const glasshouse=group('garden','온실 열기',`<path fill="transparent" d="M21 194L69 122 280 22 501 133 528 194Z"/>${label(277,147,'온실',121)}`);
  const stable=group('village','동물마을 열기',`<path fill="transparent" d="M852 234L988 114 1176 150 1196 305 855 320Z"/>${label(1033,130,'동물마을',174)}`);
  const pond=group('pond','수련 연못에서 반딧불이 놀이',`<ellipse cx="217" cy="564" rx="187" ry="78" fill="transparent"/>${label(192,525,'수련 연못',179)}`);
  function bed(x,y,w,h,wet,n){
    const soil=wet?'pond19-blue':'soil19';
    const shape=`M${x+12} ${y}h${w-17}l5 ${h}h-${w}Z`;
    return `<path d="${shape}" transform="translate(4 17)" fill="#312519" stroke="#312519" opacity=".32" stroke-width="9"/>
       <path d="${shape}" transform="translate(0 10)" fill="url(#beam19)" stroke="#74471c" stroke-width="6" stroke-linejoin="round"/>
       <path d="${shape}" fill="url(#${soil})" stroke="#c58c4b" stroke-width="7" stroke-linejoin="round"/>
       <path d="M${x-1} ${y+h-2}h${w+2}M${x+11} ${y-3}h${w-18}" stroke="#ffe5a2" stroke-width="3"/>
       ${wet?'':`<path d="${shape}" fill="url(#earth19grain)"/>`}
       <path d="M${x+15} ${y+3}h${w-25}" stroke="#41291b" stroke-opacity=".32" stroke-width="5"/>
       ${repeat(4,i=>`<circle cx="${x+9+i*(w-18)/3}" cy="${y+h+5}" r="2.3" fill="#563425" stroke="#dda857"/>`)}
       ${repeat(wet?5:4,i=>`<path d="M${x+16} ${y+6+i*(h-10)/5}h${w-25}" stroke="${wet?'#d5ffff':'#4a1c0d'}" stroke-width="${wet?1.7:4}" stroke-linecap="round" opacity=".52" stroke-dasharray="${wet?'11 24 5 26':'none'}"/>`)}
       ${repeat(n-1,i=>`<path d="M${x+10+(i+1)*(w-18)/n} ${y+3}l-4 ${h-6}" stroke="#fcd590" opacity=".53" stroke-width="3"/>`)}`;
  }
  function fields(f){
    const row=(kind,x,y,w)=>{const list=f[kind];
      return bed(x,y,w,43,kind==='paddy',list.length)+list.map((tile,i)=>tile.crop?
        `<g transform="translate(${x+7+(i+.5)*(w-10)/list.length} ${y+26}) scale(${Math.min(.9,10/list.length)})">${cropArt(tile.crop,{progress:tile.progress})}</g>`:'').join('');
    };
    return group('field','들판 열기',row('paddy',561,292,235)+row('dry',550,354,222)+label(668,249,'들판',124));
  }

  const place=(svg,x,y,w,h)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  function growing(s){
    const locked=s.unlocked<=8,rows=Math.max(1,Math.ceil((s.unlocked-8)/4));
    const y=locked?460:462-Math.max(0,rows-3)*26;
    let out=group(locked?'expand':'garden',locked?'화분 늘리기':'바깥 텃밭 열기',
      repeat(rows,i=>bed(412-i*5,y+i*63,275,47,false,4))+(locked?label(552,476,'＋ 텃밭 열기',195):''));
    const planter=pot();
    for(let i=0;i<s.unlocked;i++){
      const inside=i<8,plant=s.plots[i],species=plants[plant?.speciesId],r=Math.floor(i/4);
      const x=inside?91+i%4*94:416+i%4*67-(r-2)*5;
      const top=inside?182+r*91:y-62+(r-2)*63;
      const w=inside?95:68,h=inside?101:88;
      const svg=plant?rawArt(species,plant.progress,{plot:plant,potSVG:inside?planter:''}):inside?`<svg viewBox="0 0 160 151">${planter}</svg>`:'';
      const msg=(i+1)+'번 '+(plant?species.name+' '+Math.round(plant.progress)+'%':'빈 화분에 심기');
      const tag=plant?(plant.progress>=100?'수확':thirsty(plant)?'물':''):'+';
      const tile=place(svg.replace('viewBox="0 0 160 151"','viewBox="10 5 140 146"'),x,top,w,h);
      const indicator=tag?`<g data-placard="" transform="translate(${x+(plant?w*.79:w*.5)} ${plant?top+22:top+h-42})"><rect x="${tag.length>1?-27:-17}" y="-17" width="${tag.length>1?54:34}" height="34" rx="17" fill="${tag==='물'?'#165171':plant?'#ffda72':'#114336'}" stroke="#fff7c5" stroke-width="2.4"/><text text-anchor="middle" font-weight="800" font-size="${plant?20:29}" y="${plant?7:10}" fill="${plant&&tag!=='물'?'#45270d':'#fffcee'}">${tag}</text></g>`:'';
      out+=`<g class="fm-hit estate-hit" tabindex="0" role="button" aria-label="${esc(msg)}" ${plant?'data-farm-plot':'data-estate-empty'}="${i}"><title>${esc(msg)}</title><rect x="${x+1}" y="${top+9}" width="${w-2}" height="${h-9}" fill="transparent"/><ellipse cx="${x+w*.52}" cy="${top+h-8}" rx="${w*.36}" ry="6" fill="#382014" opacity=".37"/>${tile}${indicator}</g>`;
    }
    return out;
  }
  function friends(s){
    let out=(s.village?.decor||[]).slice(0,12).map(a=>`<svg x="${817+a.x*2.81}" y="${322+Math.min(100,Math.max(0,a.y))*1.54}" width="83" height="80" viewBox="0 0 126 110">${decorArt(a.type)}</svg>`).join('');
    const count=s.animals.length;
    const cols=count>6?4:Math.min(3,count),rows=Math.ceil(count/cols)||1;
    s.animals.forEach((a,i)=>{
      const size=Math.min(mature(a)?139:106,328/cols+8,178/rows+18);
      const x=831+(i%cols+.5)*319/cols-size/2;
      const y=350+(Math.floor(i/cols)+.82)*(179/rows)-size*.85+(i%2?11:-4);
      const markup=animalArt(animals[a.species],a.fur,{adult:mature(a),mood:mood(a),acc:acc(a)}).replace('viewBox="0 0 120 120"','viewBox="14 22 92 92"');
      out+=`<g class="fm-hit estate-hit" tabindex="0" role="button" aria-label="${esc(name(a))}" data-farm-animal="${esc(a.id)}"><title>${esc(name(a))}</title><ellipse cx="${x+size*.5}" cy="${y+size*.93}" rx="${size*.36}" ry="9" fill="#382d15" opacity=".38"/>${place(markup,x,y,size,size)}</g>`;
    });
    return out;
  }
  const skies=new WeakMap();
  function setLight(s,index,root){
    skies.set(s,index);
    root.querySelector('.estate-fg').setAttribute('opacity',index===2?'.87':index===1?'.95':'1');
    for(const [i,v] of ['sunset','night','lanterns'].entries()){
      root.querySelector('.estate-'+v).setAttribute('opacity',i===2?(index===1?.65:index===2?1:0):Number(index===i+1));
    }
    home.querySelectorAll('[data-sky19]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.sky19===index)));
    home.querySelector('.estate-note').textContent=['낮','노을','밤'][index]+' 풍경　/　게임 시간은 그대로예요.';
  }
  const names=['낮','노을','밤'];
  const fills=['#ffe08d','#ff9767','#c9e3fb'];
  function toolbar(s,root){
    const frame=root.parentElement;
    frame.insertAdjacentHTML('beforebegin',`<div class="estate-toolbar">
     <div class="estate-sky" role="group" aria-label="정원 조명">${names.map((title,i)=>`<button type="button" data-sky19="${i}"><span style="--tone:${fills[i]}" aria-hidden="true"></span>${title}</button>`).join('')}</div>
     <small class="estate-note" aria-live="polite"></small></div>`);
    const win=doneToday(s);
    frame.insertAdjacentHTML('afterend',`<button type="button" data-estate="pond" class="estate-invite">
      <span><b>수련 연못</b><small>반딧불이가 지나간 순서를 기억해요</small></span>
      <strong>${win?'다시 놀기':'꽃 피우기'}　›</strong></button>${summary(s)}`);
    setLight(s,skies.get(s)||0,root);
    for(const el of home.querySelectorAll('[data-sky19]'))el.onclick=()=>setLight(s,+el.dataset.sky19,root);
  }

  function navigateTo(go){
    if(go==='pond')return visitPond({state,show,play,save,render,xp,log});
    if(go==='village')ui.villageTab='town';
    if(go==='expand'){ui.shopTab='pots';go='shop'}
    if(go==='field')ui.fieldTab='farm';
    navigate(go);
  }
  function summary(s){
    const active=s.plots.filter(Boolean);
    const ripe=active.filter(p=>p.progress>=100).length,water=active.filter(thirsty).length;
    const fields=s.field.paddy.concat(s.field.dry);
    const rows=[
      ['garden','온실',ripe?'수확할 식물 '+ripe+'그루':water?'물 줄 식물 '+water+'그루':'빈 화분 '+(s.unlocked-active.length)+'칸'],
      ['field','들판','심은 땅 '+fields.filter(t=>t.crop).length+'칸 / '+fields.length+'칸'],
      ['village','동물마을','친구 '+s.animals.length+'마리'],
      ['catalog','식물 도감','발견한 식물 '+s.discovered.length+'종']
    ];
    return `<nav class="estate-cards" aria-label="정원 바로가기">${rows.map(([go,title,info])=>`<button type="button" data-estate="${go}"><b>${title}</b><span>${info}</span><i aria-hidden="true">↗</i></button>`).join('')}</nav>`;
  }
  const home=document.getElementById('view');
  home.addEventListener('click',e=>{
    if(ui.route!=='farm')return;
    const t=e.target.closest('[data-estate],[data-estate-empty],[data-farm-animal],[data-estate-zoom]');
    if(!t)return;
    if(t.hasAttribute('data-estate-zoom')){
      const wide=document.querySelector('#farmFrame').classList.toggle('estate-wide');
      t.setAttribute('aria-pressed',String(wide));t.textContent=wide?'전체 보기':'크게 보기';
    }else if(t.hasAttribute('data-estate-empty')){
      navigate('garden');openSeed(Number(t.dataset.estateEmpty));
    }else if(t.hasAttribute('data-farm-animal')){
      const a=state().animals.find(a=>a.id===t.dataset.farmAnimal);
      if(a){ui.villageTab='town';ui.vzone=zone(a)}
    }else navigateTo(t.dataset.estate);
  });
  return function renderFarm(){
    if(ui.route!=='farm')return;
    const root=home.querySelector('.farm-svg');
    if(!root||root.dataset.estateReady)return;
    root.dataset.estateReady='1';
    const s=state();
    root.setAttribute('role','group');
    root.setAttribute('font-family','sans-serif');
    root.setAttribute('width','1200');
    root.setAttribute('height','690');
    root.innerHTML=resources+base+lights()+'<g class="estate-fg">'+fields(s.field)+growing(s)+friends(s)+'</g>'+glasshouse+stable+pond+
      `<text x="1180" y="674" text-anchor="end" fill="#fff5cf" stroke="#17392e" paint-order="stroke" stroke-width="4" font-size="17" font-weight="700">${esc(s.name)}　/　DAY ${s.day}　/　BOTANICA</text>`;
    root.addEventListener('keydown',ev=>{
      const n=ev.target.closest('.estate-hit');
      if(!n||ev.key!=='Enter'&&ev.key!==' ')return;
      ev.preventDefault();ev.stopPropagation();
      n.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    });
    if(document.body.classList.contains('reduce-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches)
      root.querySelectorAll('animate,animateTransform').forEach(e=>e.remove());
    home.querySelector('.page-title').textContent=s.name;
    home.querySelector('.page-desc').textContent=season().name+' '+seasonDay()+'일째　/　'+weather(s.day)[0]+'　/　화분이나 친구를 눌러 돌보세요.';
    const photo=home.querySelector('[data-action="farm-photo"]');
    photo.textContent='사진 저장';photo.title='표지판을 빼고 지금 풍경을 사진으로 저장해요';
    photo.before(Object.assign(document.createElement('button'),{type:'button',className:'estate-zoom',textContent:'크게 보기'}));
    photo.previousElementSibling.setAttribute('data-estate-zoom','');
    photo.previousElementSibling.setAttribute('aria-pressed','false');
    toolbar(s,root);
    photo.disabled=true;
    backdrop().then(src=>{
      if(!root.isConnected)return;
      const landscape=root.querySelector('.estate-view');
      if(src)landscape.setAttribute('href',src);
      else landscape.removeAttribute('href');
      photo.disabled=false;
    });
  }
}
