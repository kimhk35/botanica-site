// A single self-contained scene keeps the saved photograph and the playable map in sync.
export function installFarm({state,ui,weather,season,seasonDay,esc,navigate,plants,animals,animalArt,rawArt,pot,decorArt,acc,openSeed,name,zone,thirsty,mature,mood,cropArt,cropStage}) {
  let image;
  function backdrop() {
    return image ||= fetch(new URL('./meadow14.webp',import.meta.url)).then(r=>{
      if(!r.ok)throw Error('valley');
      return r.blob();
    }).then(blob=>new Promise((resolve,reject)=>{
      const read=new FileReader();
      read.onload=()=>resolve(read.result);
      read.onerror=reject;
      read.readAsDataURL(blob);
    })).catch(()=>null);
  }
  const label=(x,y,text,w=128)=>`<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-18" width="${w}" height="39" rx="18" fill="#28351f" opacity=".35"/><rect x="${-w/2}" y="-21" width="${w}" height="39" rx="18" fill="#103c31" stroke="#ffe0a0" stroke-width="2"/><text text-anchor="middle" y="6" font-size="21" font-weight="800" fill="#fff7d2">${esc(text)}</text></g>`;
  const defs={
    sky:['#a1dbe2','#f9dfb0'],lawn:['#b5d162','#759639'],roof:['#e18942','#a54224'],
    wood:['#d9a361','#8d522e'],glass:['#b5e0d6','#4e9784'],shutter:['#359780','#134436'],
    brick:['#c36635','#773727'],pond:['#74c8c0','#22848a'],soil:['#a1653e','#673922']
  };
  const resources='<defs>'+Object.entries(defs).map(([k,c])=>`<linearGradient id="estate-${k}" x2="0.2" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>`).join('')+`
  <g id="estate-flower"><path d="M0 0q-4-13-12-14q12-1 14 8q6-11 14-10q-8 7-10 16" fill="#4c762f"/><path d="M2 0l-2-16" stroke="#5b7931" stroke-width="3"/><circle cy="-17" r="6" fill="currentColor"/><circle cy="-17" r="2.5" fill="#edaf35"/></g>
  <pattern id="estate-plank" width="15" height="14" patternUnits="userSpaceOnUse"><path d="M0 0v14" stroke="#602510" opacity=".38" stroke-width="3"/></pattern>
  </defs>`;
  const group=(go,title,content)=>`<g class="fm-hit estate-hit" role="button" tabindex="0" aria-label="${esc(title)}" data-estate="${go}"><title>${esc(title)}</title>${content}</g>`;
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  function borders(x,y,n,spacing){
    return repeat(n,i=>`<use href="#estate-flower" color="${['#fff5c8','#ffb59e','#ffe084','#d5acfc'][i%4]}" transform="translate(${x+i*spacing} ${y+i*27%14}) scale(${.6+i*7%8/10})"/>`);
  }
  const base = `<rect width="1200" height="690" fill="url(#estate-sky)"/><path d="M0 172Q240 88 480 178T970 150L1200 152V690H0Z" fill="url(#estate-lawn)"/><image class="estate-view" x="0" y="0" width="1200" height="690" preserveAspectRatio="none"/>
    <path d="M825 700Q890 580 839 423Q797 289 868 171M837 420Q623 385 436 478Q306 513 127 476" fill="none" stroke="#b97b3e" stroke-width="44" stroke-linecap="round" opacity=".45"/>
    <path d="M825 700Q890 580 839 423Q797 289 868 171M837 420Q623 385 436 478Q306 513 127 476" fill="none" stroke="#f3d9a2" stroke-width="39" stroke-linecap="round"/>
    <path d="M825 700Q890 580 839 423Q797 289 868 171" fill="none" stroke="#ffe7ba" opacity=".9" stroke-width="22" stroke-dasharray="6 11"/>
    <ellipse cx="200" cy="606" rx="174" ry="62" fill="#6a9237" opacity=".7"/>
    <ellipse cx="202" cy="602" rx="153" ry="53" fill="url(#estate-pond)" stroke="#b4a26c" stroke-width="9"/>
    <path d="M98 593q12-7 24 0t24 0M219 633q12-7 24 0t24 0M195 575q12-7 24 0t24 0" fill="none" stroke="#beebe0" stroke-width="3"/>
    ${repeat(9,i=>`<ellipse cx="${55+i*9}" cy="${604+i*5}" rx="15" ry="8" fill="${i%2?'#98ae5c':'#6d923e'}"/>`)}
    ${repeat(6,i=>`<ellipse cx="${240+i*13}" cy="${583+(i%2)*11}" rx="13" ry="6" fill="#92b240"/>`)}
    ${borders(8,534,14,14)}${borders(275,642,10,13)}${borders(1145,637,5,12)}`;
  const glasshouse=group('garden','온실 열기',`
    <ellipse cx="263" cy="461" rx="236" ry="28" fill="#382800" opacity=".23"/>
    <path d="M45 455V211L245 112 444 211V455Z" fill="url(#estate-glass)" stroke="#184c3c" stroke-width="10" stroke-linejoin="round"/>
    <path d="M444 211l44-27v237l-44 34z" fill="#356754" stroke="#254d38" stroke-width="4"/>
    <path d="M245 112l45-22 198 94-44 27z" fill="#75b79b" stroke="#265f45" stroke-width="6"/>
    <path d="M96 219l-45 80v-44l20-36M322 219l-89 153v-36l66-117M418 219l-93 158v-65l55-93" fill="#fbfff6" opacity=".23"/>
    <path d="M145 165v288M245 115v334M345 165v288M46 216h396" fill="none" stroke="#f8f5cd" opacity=".78" stroke-width="5"/>
    <path d="M34 216l211-105 206 101M451 212l43-25" fill="none" stroke="#194837" stroke-width="15" stroke-linecap="round"/>
    <path d="M34 212l211-105 206 101M451 208l43-25" fill="none" stroke="#ffdf99" stroke-width="4" stroke-linecap="round"/>
    ${[310,438].map(y=>`<rect x="38" y="${y}" width="416" height="16" rx="3" fill="url(#estate-wood)"/><path d="M38 ${y}h416" stroke="#ffdf9b" stroke-width="4"/>`).join('')}
    <rect x="28" y="450" width="435" height="21" rx="6" fill="url(#estate-shutter)"/>
    ${label(245,162,'온실　→')}`);
  const stable=group('village','동물마을 열기',`
    <ellipse cx="1032" cy="346" rx="143" ry="30" opacity=".24" fill="#432913"/>
    <path d="M926 347V228l93-70 96 70v119z" fill="url(#estate-brick)"/>
    <path d="M926 347V228l93-70 96 70v119z" fill="url(#estate-plank)"/>
    <path d="M1115 347l57-27V210l-57 19z" fill="#773421" stroke="#f7cd89" stroke-width="4"/>
    <path d="M913 240l106-91 60-12 106 74-69 25-97-75z" fill="url(#estate-roof)"/>
    <path d="M1036 148l101 80M1050 144l104 78M1066 141l101 74" stroke="#773421" stroke-width="4" opacity=".6"/>
    <path d="M912 240l107-83 97 80 68-26M930 232v113h184V233" stroke="#ffedc4" stroke-width="8" fill="none" stroke-linejoin="round"/>
    <rect x="983" y="254" width="73" height="91" fill="#673820" stroke="#ffe6aa" stroke-width="6"/>
    <path d="M983 254l73 91M983 345l73-91" stroke="#ffe6aa" stroke-width="5"/>
    <rect x="1002" y="195" width="32" height="30" rx="5" fill="#1d483d" stroke="#ffedc4" stroke-width="4"/>
    ${label(1016,124,'동물마을　→',164)}
    <path d="M883 389H1187M883 412H1187" stroke="#ab8844" stroke-width="10"/>
    <path d="M883 386H1187M883 409H1187" stroke="#fff0c8" stroke-width="9"/>
    ${repeat(7,i=>`<path d="M${887+i*49} 367v61" stroke="#fbe1a6" stroke-width="10" stroke-linecap="round"/>`)}
    ${borders(884,424,8,11)}${borders(1099,416,9,11)}`);
  function fields(f) {
    const mini=(kind,y)=>{
      const all=f[kind], wet=kind==='paddy';
      const slices=all.map((tile,i)=>{
        const cx=33+(i+.5)*276/all.length;
        return `<g transform="translate(${cx} 0)"><path d="M0 0v56" stroke="${wet?'#bce2d4':'#89512e'}" stroke-width="6"/>
         ${tile.crop?repeat(Math.max(1,Math.floor(7/all.length)),k=>`<g transform="translate(${(k-(Math.max(1,Math.floor(7/all.length))-1)/2)*34} 44) scale(.85)">${cropArt(tile.crop,{progress:tile.progress})}</g>`):''}</g>`;
      }).join('');
      return `<g transform="translate(0 ${y})"><path d="M28 2h286l-10 67H18Z" fill="url(#estate-wood)" stroke="#693e1d" stroke-width="3"/><path d="M28 0h286l-10 56H18Z" fill="${wet?'url(#estate-pond)':'url(#estate-soil)'}" stroke="#e1b374" stroke-width="5"/>${slices}</g>`;
    };
    return group('field','들판 열기',`<g transform="translate(485 213) skewX(-3)">${mini('paddy',0)}${mini('dry',79)}${label(173,-29,'들판　→')}</g>`);
  }
  const place=(svg,x,y,w,h)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  function growing(s){
    let out='';
    const locked=s.unlocked<=8, rows=Math.max(1,Math.ceil((s.unlocked-8)/4));
    const y=locked?485:419;
    out+=group(locked?'expand':'garden',locked?'화분 늘리기':'바깥 텃밭 열기',`<rect x="449" y="${y+9}" width="348" height="${rows*82}" rx="14" fill="#673e1a"/><rect x="449" y="${y}" width="348" height="${rows*82}" rx="14" fill="url(#estate-soil)" stroke="#dab379" stroke-width="5"/>
    ${repeat(rows*4,i=>`<path d="M468 ${y+11+i*20}h310" stroke="#552f1c" stroke-width="7" stroke-linecap="round"/>`)}
    ${locked?label(625,526,'＋ 텃밭 열기',174):label(624,391,'바깥 텃밭',144)}`);
    if(locked)out+=borders(443,585,23,16);
    const planter=pot();
    for(let i=0;i<s.unlocked;i++){
      const inside=i<8, plant=s.plots[i],species=plants[plant?.speciesId];
      const x=inside?43+i%4*101:454+i%4*85;
      const y=inside?201+Math.floor(i/4)*129:413+Math.floor((i-8)/4)*82;
      const w=inside?101:78,h=inside?111:87;
      const svg=plant?rawArt(species,plant.progress,{plot:plant,potSVG:inside?planter:''}):inside?`<svg viewBox="0 0 160 151">${planter}</svg>`:'';
      const msg=(i+1)+'번 '+(plant?species.name+' '+Math.round(plant.progress)+'%':'빈 화분에 심기');
      const tag=plant?(plant.progress>=100?'수확':thirsty(plant)?'물':''):'+';
      const tile=place(svg.replace('viewBox="0 0 160 151"','viewBox="28 6 104 145"'),x,y,w,h);
      const indicator=tag==='물'?`<g transform="translate(${x+w-16} ${y+27})"><circle r="14" fill="#114a4c" stroke="#c2ece3" stroke-width="2"/><path d="M0-10C-3-5-7 0-7 3a7 7 0 0 0 14 0C7 0 3-5 0-10" fill="#a5e9fd"/><path d="M-4 2q-1 3 3 4" stroke="#fff" stroke-width="2" fill="none"/></g>`:
        tag?`<g transform="translate(${x+w/2} ${plant?y+18:y+h-40})"><rect x="-20" y="-14" width="40" height="28" rx="13" fill="${plant?'#efd27a':'#164b41'}" stroke="#fff9d6" stroke-width="2"/><text text-anchor="middle" font-weight="800" font-size="16" y="6" fill="${plant?'#442916':'#fff8d8'}">${tag}</text></g>`:'';
      out+=`<g class="fm-hit estate-hit" tabindex="0" role="button" aria-label="${esc(msg)}" ${plant?'data-farm-plot':'data-estate-empty'}="${i}"><title>${esc(msg)}</title><rect x="${x+3}" y="${y+10}" width="${w-5}" height="${h-7}" fill="transparent"/>${tile}${indicator}</g>`;
    }
    return out;
  }
  function friends(s){
    let out=(s.village?.decor||[]).slice(0,12).map(a=>`<svg x="${830+a.x*2.7}" y="${357+(a.y-40)*2.8}" width="92" height="80" viewBox="0 0 126 110">${decorArt(a.type)}</svg>`).join('');
    const count=s.animals.length;
    const cols=count>6?4:Math.min(3,count),rows=Math.ceil(count/cols)||1;
    s.animals.forEach((a,i)=>{
      const size=Math.min(mature(a)?133:106,310/cols+10,220/rows+14);
      const x=880+(i%cols+.5)*310/cols-size/2;
      const y=441+(Math.floor(i/cols)+.72)*(208/rows)-size*.8;
      const markup=animalArt(animals[a.species],a.fur,{adult:mature(a),mood:mood(a),acc:acc(a)}).replace('viewBox="0 0 120 120"','viewBox="14 22 92 92"');
      out+=`<g class="fm-hit estate-hit" tabindex="0" role="button" aria-label="${esc(name(a))}" data-farm-animal="${esc(a.id)}"><title>${esc(name(a))}</title><ellipse cx="${x+size*.5}" cy="${y+size*.93}" rx="${size*.36}" ry="9" fill="#443319" opacity=".3"/>${place(markup,x,y,size,size)}</g>`;
    });
    return out;
  }
  function navigateTo(go){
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
    root.innerHTML=resources+base+glasshouse+fields(s.field)+stable+growing(s)+friends(s)+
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
    photo.textContent='사진 저장';
    photo.before(Object.assign(document.createElement('button'),{type:'button',className:'estate-zoom',textContent:'크게 보기'}));
    photo.previousElementSibling.setAttribute('data-estate-zoom','');
    photo.previousElementSibling.setAttribute('aria-pressed','false');
    root.parentElement.insertAdjacentHTML('afterend',summary(s));
    photo.disabled=true;
    backdrop().then(src=>{
      if(!root.isConnected)return;
      const landscape=root.querySelector('.estate-view');
      if(src)landscape.setAttribute('href',src);
      else landscape.remove();
      photo.disabled=false;
    });
  }
}
