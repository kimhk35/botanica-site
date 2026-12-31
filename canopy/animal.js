// Keep the game's original buttons and IDs. The same layer also works with
// the modal that refreshes when a sticker or accessory is selected.
const views=[
  ['.walk-list','walk','산책길',13],
  ['.walk-got','gift','작은 선물',12],
  ['.acc-list','look','꾸미기 방',7],
  ['.rename-row','name','친구 수첩',9],
  ['.fam-row','family','동물의 집',12],
  ['.contest-result','podium','대회 결과',8],
  ['.contest-list [data-action="v-race-go"]','runner','달리기 경주',8],
  ['.contest-list','contest','귀여움 대회',8],
  ['.race-track','race','초원 경기장',8],
  ['.bath','bath','숲속 목욕탕',0],
  ['.ph-wrap','photo','마을 사진관',7],
  ['.trail-path','picnic','마을 이야기',6],
  ['.letter-paper','letter','편지함',12]
];
const paw='<svg aria-hidden="true" viewBox="0 0 26 22" width="19" height="16" fill="currentColor"><path d="M7 12Q13 3 19 12C25 20 19 23 14 20Q13 19 12 20C7 23 1 20 7 12Z"/><ellipse cx="3" cy="9" rx="2.4" ry="3.6"/><ellipse cx="9" cy="4" rx="2.7" ry="3.8"/><ellipse cx="17" cy="4" rx="2.7" ry="3.8"/><ellipse cx="23" cy="9" rx="2.4" ry="3.6"/></svg>';
function print(el,text){const node=document.createElement('span');node.textContent=text;el.prepend(node);return node}
function badge(el,index){
  el.classList.add('av-stamp');
  el.style.backgroundPosition=(index%4)*100/3+'% '+Math.floor(index/4)*100/3+'%';
  el.setAttribute('aria-hidden','true');
}
export function animalPopup(root,pet,wild){
 const box=root.querySelector('.modal-wrap');
 if(!box||box.classList.contains('animal18'))return;
 const q=s=>box.querySelector(s),top=q('.modal-top'),title=top?.querySelector('h2');
 const txt=title?.textContent||'';
 const forest=txt.startsWith('🌲')&&!!q('.detail-art,.feed-list,.empty-state');
 const match=forest?['','wild','숲속 손님',6]:
   txt.startsWith('🥕')&&q('.feed-list,.empty-state')?['','meal','먹이 바구니',6]:
   views.find(([selector])=>q(selector));
 if(!match)return;
 const [,view,caption,item]=match;
 box.classList.add('animal18');
 box.dataset.av=view;
 if(view==='letter'){
   box.setAttribute('aria-label','동물 친구의 편지');
   q('.letter-paper button').textContent='답장 대신 꼭 안아 주기';
   return;
 }
 if(!title)return;
 const revised={
   contest:'어떤 친구가 나갈까요?',
   runner:'누가 달릴까요?',
   gift:txt.includes('돌아왔어요')?txt.slice(3).replace('이(가) 돌아왔어요!','의 산책 선물'):txt.slice(3).replace('이(가) 고마워해요!','의 답례'),
   race:'동물 달리기 경주'
 };
 title.textContent=revised[view]||txt.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u,'');
 box.setAttribute('aria-label',caption+' '+title.textContent);
 const label=print(top,caption);
 label.className='av-eyebrow';
 label.insertAdjacentHTML('afterbegin',paw);
 const icon=print(top,'');
 icon.className='av-object';
 icon.setAttribute('aria-hidden','true');
 const art=(view==='meal'||view==='walk'||view==='look')?pet?.():view==='wild'&&!q('.detail-art')?wild?.():null;
 if(art)icon.innerHTML=art;
 else badge(icon,item);
 if(view==='contest')q('.modal-sub').textContent='꾸미기와 기분과 우정이 점수에 반영돼요. 소원을 들어주면 10점을 더 받아요.';
 if(view==='family')q('.modal-sub').textContent='같은 종의 우정 5단계 친구와 아기를 맞이해요. 아기는 부모의 털색을 닮거나 가끔 더 귀한 털색으로 태어나요.';
 if(view==='meal'||view==='wild'){
   const empty=q('.empty-state>span');
   if(empty){empty.textContent='';badge(empty,6)}
   for(const row of box.querySelectorAll('.feed-item')){
     const tag=document.createElement('strong');
     tag.className='av-give';tag.textContent='먹이 주기';
     row.append(tag);
     const description=row.querySelector('small');
     if(description)description.textContent=description.textContent.replace(' · ',' / ');
   }
 }
 if(view==='walk'){
   const list=q('.walk-list');
   for(const option of list.children){
     const cue=document.createElement('span');
     cue.className='av-path';cue.textContent='선택하기';
     option.append(cue);
   }
 }
 if(view==='gift'){
   for(const li of box.querySelectorAll('.walk-got li')){
     li.textContent=li.textContent.replace(/^🎁\s*/u,'');
     badge(print(li,''),li.textContent.includes('◈')?11:li.textContent.includes('씨앗')?5:12);
   }
 }
 if(view==='race'){
   q('.race-msg').setAttribute('aria-live','polite');
   q('.race-track').querySelectorAll('.race-flag').forEach(el=>{el.textContent='';el.setAttribute('aria-hidden','true')});
 }
 if(view==='bath'){
   q('#bathHint').setAttribute('aria-live','polite');
   q('.modal-sub').textContent='거품을 내고 헹궈 주세요. 목욕으로 우정은 하루에 한 번 올라요.';
 }
 if(view==='photo'){
   q('.modal-sub').textContent='스티커를 붙이고 사진 위에서 끌어 옮겨 보세요.';
   for(const button of box.querySelectorAll('[data-action="ph-frame"]'))button.setAttribute('aria-pressed',button.classList.contains('on'));
 }
 if(view==='name')q('#renameInput').setAttribute('aria-label','친구의 새 이름');
}
