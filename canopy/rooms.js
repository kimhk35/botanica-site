// Dialogs retain the original controls and actions. Only their presentation is shared.
const node=(kind,cls,txt)=>{
  const v=document.createElement(kind);v.className=cls;
  if(txt!=null)v.textContent=txt;
  return v;
};
const coords=[1.3,50,98.7];
function scene(el,no,atlas='rooms'){
  const x=coords[no%3],y=coords[Math.floor(no/3)];
  el.style.setProperty('--room-xy',x+'% '+y+'%');
  el.dataset.atlas18=atlas;
}
function seal(no){
  const v=node('i','rm-seal');
  v.setAttribute('aria-hidden','true');
  v.style.backgroundPosition=(no%4)*100/3+'% '+Math.floor(no/4)*100/3+'%';
  return v;
}
function trimMark(el){
  const first=el?.firstChild;
  if(first?.nodeType===3)first.nodeValue=first.nodeValue.replace(/^[^\p{L}\p{N}]+\s*/u,'');
}
const themes={
 settings:[0,'정원 관리'],manual:[1,'정원사 수첩'],mission:[2,'오늘의 목표'],quiz:[3,'식물 연구실'],report:[4,'오늘의 정원'],
 event:[5,'오늘의 사건'],weather:[6,'온실 관측소'],water:[7,'들판 퍼즐'],glass:[8,'온실 꾸미기'],care:[0,'나의 온실','districts'],
 press:[1,'정원사의 표본'],history:[3,'저장 관리','districts'],confirm:[0,'나의 온실','districts'],safe:[3,'저장 관리','districts'],
 exhibition:[6,'식물원','biomes'],passport:[3,'식물원','biomes'],detail:[2,'식물 도감','districts'],compare:[1,'식물 도감'],
 generic:[0,'정원 소식','districts']
};
const occasions={
 merchant:[4,'districts',5],bugs:[0,'biomes',1],meteor:[7,'biomes',15],rainbow:[6,'rooms',3],stray:[3,'biomes',13],
 bees:[4,'biomes',2],school:[3,'rooms',9],reporter:[4,'rooms',9],gust:[6,'rooms',0],letter:[5,'rooms',9],
 forage:[0,'biomes',13],monsoon:[6,'rooms',0],busker:[0,'rooms',8],parcel:[5,'rooms',12],hedgehog:[0,'biomes',6],festival:[8,'biomes',12]
};
function weatherIcon(kind,i){
  const sun=kind==='맑음'||kind==='더위',rain=kind==='비',part=kind==='구름 조금';
  const key='rm-sky-'+i;
  return `<svg viewBox="0 0 74 70" aria-hidden="true">
   <defs>
    <radialGradient id="${key}s" cx=".36" cy=".23" r=".74"><stop stop-color="#fffee4"/><stop offset=".47" stop-color="#ffdb57"/><stop offset=".83" stop-color="#fcab2d"/><stop offset="1" stop-color="#d8781d"/></radialGradient>
    <linearGradient id="${key}c" x2=".18" y2="1"><stop stop-color="#fff"/><stop offset=".58" stop-color="${rain?'#a8c6d6':'#ecfbff'}"/><stop offset="1" stop-color="${rain?'#61889e':'#a3cbd6'}"/></linearGradient>
   </defs>
   ${sun||part?`<g transform="${sun?'translate(37 34)':'translate(45 25) scale(.78)'}"><path d="M0-30V-24M0 30v-6M-30 0h6M30 0h-6M-21-21l4 4M21 21l-4-4M-21 21l4-4M21-21l-4 4" stroke="#efa421" stroke-width="5" stroke-linecap="round"/><circle r="18.5" fill="url(#${key}s)" stroke="#f6b137"/></g>`:''}
   ${sun?'':`<g transform="translate(${part?-4:0} ${rain?-5:3})"><path d="M19 50C4 50 3 30 18 28C18 12 40 8 46 23C53 19 60 25 59 31C73 34 70 50 59 50Z" fill="url(#${key}c)" stroke="#699eae" stroke-width="1.5"/><path d="M22 29q2-10 12-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`}
   ${rain?'<path d="M22 52l-3 6m18-6-5 11m20-11-3 7" stroke-linecap="round" stroke-width="4" stroke="#4284ae"/>':''}</svg>`;
}
function guide(panel){
  const book=panel.querySelector('.modal-help');
  const routes=['garden','garden','garden','market','breed','village','field','farm','catalog','museum','breed','garden'];
  const chapters=Array.from(book.querySelectorAll('h3'));
  const entries=chapters.map((h,i)=>{
    const p=h.nextElementSibling,el=node('details','rm-chapter'),heading=node('summary','');
    heading.tabIndex=0;el.name='botanica-guide';h.replaceWith(el);
    // Preserve the existing instruction artwork and all twelve explanations.
    const n=h.firstChild;
    if(n.nodeType===3)n.nodeValue=n.nodeValue.replace(/^\d+\.\s*/,'');
    heading.append(h,node('span','rm-no',String(i+1).padStart(2,'0')));
    if(i===0)p.textContent='빈 화분을 열고 식물 그림을 누르면 심기 전에 자라는 모습을 볼 수 있어요. 여기에 심기를 누르면 선택한 화분에 심고 여러 곳에 심으면 이 화분부터 채워요. 씨앗 주머니에서 씨앗을 먼저 골라도 돼요.';
    el.append(heading,p);
    const link=document.querySelector('#navigation [data-route="'+routes[i]+'"] .nav-label');
    if(link&&!document.querySelector('#navigation [data-route="'+routes[i]+'"].active')){
      const go=node('button','rm-jump',link.textContent+' 열기 →');
      go.type='button';go.dataset.route=routes[i];el.append(go);
    }
    el.addEventListener('toggle',()=>{
      if(!el.open||!el.isConnected)return;
      const view=panel.querySelector('.rm-body');
      if(!view)return;
      const here=el.getBoundingClientRect(),box=view.getBoundingClientRect();
      if(here.top<box.top||here.bottom>box.bottom)view.scrollTop+=here.top-box.top-5;
    });
    return el;
  });
  if(entries.length)entries[0].open=true;
}
function settings(panel){
 const rows=Array.from(panel.querySelectorAll('.setting-row'));
 const steps=['게임 화면마다 어울리는 음악이 흘러요','물 주기와 수확 소리 등을 조절해요','상단의 소리 버튼으로도 바꿀 수 있어요','정원 전체의 글씨를 크게 보여줘요','빛과 흔들림 효과를 줄여요','아침에 특별한 사건이 덜 자주 생겨요'];
 for(const [i,row] of rows.entries()){
   const title=row.querySelector('strong'),input=row.querySelector('input');
   trimMark(title);
   if(steps[i])row.querySelector('small').textContent=steps[i];
   if(input.type==='range'){
     const read=node('output','rm-volume');
     input.id='rm-'+input.dataset.setting;read.htmlFor.add(input.id);
     const sync=()=>{read.textContent=input.value+'%';input.style.setProperty('--gain',input.value+'%')};
     input.addEventListener('input',sync);sync();title.append(read);
   }
 }
 const record=panel.querySelector('.play-log');
 if(record){
   const label=record.querySelector('strong'),box=node('details','rm-record'),summary=node('summary','','보호자용 놀이 기록');
   summary.tabIndex=0;record.replaceWith(box);label?.remove();box.append(summary,record);
 }
}
function quiz(panel){
 let idx=0;
 for(const opt of panel.querySelectorAll('.quiz-choices>*')){
   const no=String(++idx);
   const v=opt.firstChild;
   if(v?.nodeType===3)v.nodeValue=v.nodeValue.replace(/^\s*\d+\)\s*/,'');
   const stamp=node('span','rm-opt',no);
   opt.prepend(stamp);
 }
}
function forecast(panel){
 panel.querySelectorAll('.glass-day').forEach((day,i)=>{
   const icon=day.querySelector(':scope>span'),kind=day.querySelector('strong').textContent;
   icon.innerHTML=weatherIcon(kind,i);
   day.dataset.sky=kind;
 });
}
function report(panel){
 for(const line of panel.querySelectorAll('.report-list li')){
   const text=line.textContent;
   const icons=[/물 |수분|급수/,/병해충|비료|벌레/,/자라|새싹/,/식물원|온실/,/기계|논물|땅/,/씨앗/,/꽃|수확|익은/,/나비|무지개/,/레벨|품평회/,/기록|발견/,/경매|낙찰|유찰/,/돈|이자|팔렸|입장료/,/선물|보너스/,/여행|산책/,/탐험|이벤트/,/예보|폭풍/];
   const i=icons.findIndex(re=>re.test(text));
   trimMark(line);line.prepend(seal(i<0?9:i));
 }
}
function typeOf(dialog,q,title){
 if(q('.settings'))return 'settings';
 if(q('.modal-help'))return 'manual';
 if(q('.mboard'))return 'mission';
 if(q('.quiz-choices'))return 'quiz';
 if(q('.report-list'))return 'report';
 if(q('.happen-card'))return 'event';
 if(q('.glass-day'))return 'weather';
 if(q('.journal-list'))return 'care';
 if(q('.brook'))return 'water';
 if(q('.gw-room'))return 'glass';
 if(q('.pr-book'))return 'press';
 if(q('.bk-list'))return 'history';
 if(q('.mup-page'))return 'passport';
 if(q('.mup-guide,.mup-portrait'))return 'exhibition';
 if(q('.detail-art'))return 'detail';
 if(q('.pair-plants'))return 'compare';
 if(q('.confirm-text'))return /새 화분|화분 비우기/.test(title)?'confirm':title.includes('기증')?'exhibition':'safe';
 return 'generic';
}
export function popupRoom(root,{state,plant,animal,pot}){
 const dialog=root.querySelector('.modal-wrap');
 if(!dialog||dialog.matches('.animal18,.field18,.trade18,.pot-detail,.sowing,.observe-modal,.title-modal,.room18'))return;
 const q=sel=>dialog.querySelector(sel),header=q(':scope>.modal-top'),title=header?.querySelector('h2');
 if(!title)return;
 const name=title.textContent,kind=typeOf(dialog,q,name);
 const [no,eyebrow,atlas]=themes[kind];
 dialog.classList.add('room18','rm-'+kind);
 const body=node('div','rm-body'),label=node('span','rm-eyebrow',eyebrow);
 const titleBox=node('div','rm-heading');
 scene(header,no,atlas);
 trimMark(title); titleBox.append(label,title);header.prepend(titleBox);
 const footer=q(':scope>.modal-actions')||q(':scope>.journal-all')||q(':scope>.pair-footer');
 for(const el of Array.from(dialog.children))if(el!==header&&el!==footer)body.append(el);
 header.after(body);
 if(footer){
   footer.classList.add('rm-footer');
   if(footer.querySelector('[data-autofocus][data-action="close-modal"]'))footer.querySelector('[data-autofocus]').removeAttribute('data-autofocus');
 }
 const intro=q('.modal-sub');
 if(kind==='settings'){
   if(intro)intro.textContent='이 기기의 모든 정원에 적용됩니다.';
   settings(dialog);
 }else if(kind==='manual'){
   if(intro)intro.textContent='궁금한 항목을 눌러 펼쳐 보세요.';
   guide(dialog);
 }else if(kind==='weather')forecast(dialog);
 else if(kind==='report'){
   const day=title.textContent.match(/DAY\s*\d+/)?.[0];
   if(day){label.textContent=day;title.textContent='아침 보고서'}
   report(dialog);
 }else if(kind==='quiz'){
   const school=name.includes('견학');
   if(school)label.textContent='오늘의 사건';
   if(intro&&!school)intro.textContent='맞히면 150코인을 받아요. 틀려도 30코인을 받아요.';
   quiz(dialog);
 }else if(kind==='event'){
   const event=state()?.happen?.today;
   const [key,sheet,object]=occasions[event?.id]||[5,'rooms',9];
   scene(header,key,sheet);
   title.textContent=title.textContent.replace(/^오늘의 사건\s*·\s*/,'');
   if(intro){label.textContent+='　'+intro.textContent;intro.remove()}
   const media=q('.happen-ico');
   const art=event?.id==='stray'?animal(event.data?.species):event?.id==='merchant'?plant(event.data?.plant):'';
   if(media){if(art)media.innerHTML=art;else media.replaceChildren(seal(object))}
 }else if(kind==='care'){
   if(/물주기/.test(name))scene(header,7);
   for(const el of dialog.querySelectorAll('.journal-art:has(.garden-stroke)'))el.innerHTML=pot();
 }else if(kind==='mission'){
   if(intro)intro.textContent='미션을 모두 마치고 경험치를 채우면 다음 레벨로 올라가요. 🌱+🐾 미션에는 식물과 동물이 모두 필요해요.';
   dialog.querySelectorAll('.swap').forEach(v=>{v.textContent='바꾸기'});
   const note=q('.swap-note');if(note)trimMark(note);
 }else if(kind==='detail'||kind==='compare'||kind==='press'||kind==='water'||kind==='glass'||kind==='exhibition'){
   dialog.classList.add('rm-slim');
 }else if(kind==='history'&&!q('.bk-row')){
   q('.bk-list').append(node('p','rm-blank','아직 되살릴 기록이 없어요.'));
 }
 if(q('.confirm-text')){
   dialog.classList.add('rm-check');
   const text=q('.confirm-text');
   text.prepend(seal(/기증/.test(name)?12:/화분/.test(name)?4:9));
   if(q('button.danger')||/지우기|비우기|처음부터|가져오기/.test(name)){
     dialog.classList.add('rm-warn');
     q('[data-action=confirm-yes]')?.removeAttribute('data-autofocus');
     q('.rm-footer [data-action=close-modal]')?.setAttribute('data-autofocus','');
   }
 }
}
const places={garden:3,farm:0,field:6,breed:2,catalog:9,archive:8,shop:5,market:11,auction:10,village:13,museum:7,marble:15,help:9};
export function menuArt(){
 for(const el of document.querySelectorAll('#navigation .nav-item,#mobileNav .nav-item,#moreSheet .nav-item')){
   const name=el.dataset.route||el.dataset.action,box=el.querySelector('.nav-icon');
   if(!box||places[name]==null)continue;
   box.replaceChildren(seal(places[name]));
 }
 const more=document.getElementById('moreSheet');
 if(!more)return;
 more.inert=!more.classList.contains('on');
 more.scrollTop=0;
 const title=more.querySelector(':scope>b');
 if(title)title.textContent='더보기';
 const close=node('button','rm-close','×');
 close.type='button';close.setAttribute('aria-label','더보기 닫기');
 const dismiss=()=>{
   if(!more.classList.contains('on'))return;
   const opener=document.querySelector('#mobileNav [data-action="more-menu"]');
   opener?.click();
   document.querySelector('#mobileNav [data-action="more-menu"]')?.focus({preventScroll:true});
 };
 close.onclick=dismiss;
 more.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();dismiss()}};
 more.querySelector('[data-action=help]')?.addEventListener('click',()=>{queueMicrotask(()=>{
   if(more.classList.contains('on'))document.querySelector('#mobileNav [data-action="more-menu"]')?.click();
 })});
 more.prepend(close);
}
export function roomPages(root,route){
 if(route==='archive'){
   const items=root.querySelectorAll('.guide-card');
   for(const el of items){
     const h=el.querySelector('h3');
     if(!h)continue;
     trimMark(h);
     const type=h.textContent;
     const tile=type.includes('돌봄')?1:type.includes('저장')?5:type.includes('칭호')?2:type.includes('만든')?0:4;
     scene(h,tile);h.classList.add('rm-strip');
   }
   const list=root.querySelector('.achieve-grid');
   if(list&&list.children.length>8){
     const labels=[['all','전체'],['reward','보상 받기'],['progress','진행 중'],['done','완료']];
     const menu=node('div','rm-tabs'),entries=Array.from(list.children);
     menu.setAttribute('role','group');menu.setAttribute('aria-label','업적 보기');
     const stateOf=el=>el.classList.contains('got')?'done':el.querySelector('button:enabled')?'reward':'progress';
     for(const [key,caption] of labels){
       const count=entries.filter(v=>key==='all'||stateOf(v)===key).length;
       const btn=node('button','',caption+' '+count);btn.type='button';btn.disabled=!count;btn.dataset.filter=key;
       btn.setAttribute('aria-pressed',String(key==='all'));menu.append(btn);
     }
     menu.onclick=e=>{
       const tab=e.target.closest('button');if(!tab||tab.disabled)return;
       const k=tab.dataset.filter;
       for(const b of menu.children)b.setAttribute('aria-pressed',String(b===tab));
       for(const el of entries)el.hidden=k!=='all'&&stateOf(el)!==k;
     };
     list.before(menu);
   }
 }
}
