import {paintGifts} from './gifts.js?v=218';
// Paint the existing screens in-place so their buttons, focus and game rules stay intact.
const scenes={breed:1,catalog:2,archive:3,shop:4,market:5,auction:6,marble:7};
const tiles=[1,50,99];
function mural(el,index,nature=false){
  if(!el)return;
  el.style.setProperty('--gx',tiles[index%3]+'%');
  el.style.setProperty('--gy',tiles[Math.floor(index/3)]+'%');
  if(nature)el.classList.add('ga-nature');
}
function token(el,i){
  if(!el||el.classList.contains('ga-token'))return;
  el.classList.add('ga-token');
  el.setAttribute('aria-hidden','true');
  el.style.setProperty('--ix',i%4*100/3+'%');
  el.style.setProperty('--iy',Math.floor(i/4)*100/3+'%');
  el.textContent='';
}
function iconFor(text,otherwise=8){
  const i=[/물주|물 주|수분/,/비료|영양/,/설치|장비/,/온실|정원/,/화분|심기|심어/,/씨앗|품종/,/수확|작물|농사/,/곤충|식물원|나비/,/레벨|업적/,/도감|기록|수집|과목/,/경매|입찰|낙찰/,/판매|수익|시장|벌기/,/선물|손님|친구/,/산책|소풍|동물/,/탐사|탐험|발견/,/마블|주사위/].findIndex(r=>r.test(text));
  return i<0?otherwise:i;
}
function illustrate(el,index){
 if(!el||el.classList.contains('ga-mural'))return;
 el.classList.add('ga-mural');
 mural(el,index);
 const title=el.querySelector('.page-title');
 if(title)title.textContent=title.textContent.replace(/^(?:🧬|🎲)\s*/u,'');
}
export function installGallery({state,ui,base,art,plants,groups}){
 const view=document.querySelector('#view');
 const modals=document.querySelector('#modalRoot');
 function story(){
   const scene=modals.querySelector('.scene-box');
   if(scene&&!scene.querySelector('.ga-chapter')){
     const words=scene.innerText;
     const tile=/축제|별빛|마지막|엔딩|밤하늘/.test(words)?8:/장터|시장|가게/.test(words)?5:/교배|연구|실험/.test(words)?1:/책|도감|사서/.test(words)?2:/강아지|동물|소풍|마을/.test(words)?8:0;
     const pic=document.createElement('div');pic.className='ga-chapter';pic.setAttribute('aria-hidden','true');
     mural(pic,tile,/축제|별빛|마지막|엔딩|밤하늘/.test(words));scene.prepend(pic);
   }
   modals.querySelectorAll('.mission .ic:not(.ga-token)').forEach(el=>token(el,iconFor(el.parentNode.innerText)));
   modals.querySelectorAll('.walk-place:not(.ga-walk)').forEach(el=>{
     mural(el,({forest:0,beach:2,meadow:6})[el.dataset.place]??0,true);el.classList.add('ga-walk');
   });
   modals.querySelectorAll('.modal-help h3:not(.ga-instruction)').forEach((h,i)=>{
     h.classList.add('ga-instruction');
     const mark=document.createElement('i');h.prepend(mark);token(mark,[5,0,3,6,1,13,7,14,9,7,2][i]??9);
   });
 }
 new MutationObserver(story).observe(modals,{childList:true,subtree:true});
 function room(){
   if(!view||!state())return;
   const route=ui.route;view.dataset.atlas=route;
   const q=x=>view.querySelector(x);
   const all=(selector,fn)=>view.querySelectorAll(selector).forEach(fn);
   if(Object.hasOwn(scenes,route)){
     illustrate(q('.market-banner,.auction-header')||q('.page-heading'),scenes[route]);
   }
   if(route==='garden'){
      const n=['classic','sunset','sakura','tropic','night'].indexOf(state().decor?.theme);
      const sky=q('.tr-depth');
      if(sky&&n>0)sky.dataset.filter=String(n);
   }
   all('.story-ico',el=>token(el,el.parentNode.matches('.done')?8:9));
   all('.order-icon',el=>token(el,route==='shop'?1:12));
   all('.equip-emoji',(el,i)=>token(el,i));
   all('.upgrade-art',el=>token(el,route==='breed'?2:4));
   all('.achievement-emoji,.set-emoji',el=>token(el,iconFor(el.parentNode.innerText,8)));
   all('.archive-stat:not(.ga-stat)',(el,i)=>{
     el.classList.add('ga-stat');let badge=document.createElement('i');el.prepend(badge);token(badge,[6,11,9][i]??8);
   });
   all('.empty-state>span:first-child',el=>{
      if(!el.childElementCount&&el.textContent.length<=4)token(el,({breed:5,market:6,shop:4,auction:10,marble:15,catalog:14})[route]??13);
   });
   if(route==='village'){
     const t=ui.villageTab;
     if(t==='goods')paintGifts(view);
     const box=q('.mailbox');
     if(box){
       const card=document.createElement('div');card.className='ga-post';mural(card,3);
       const stamp=document.createElement('i');token(stamp,12);card.append(stamp);box.prepend(card);
     }
     if(t==='play'){
       const lead=q('.section-lead');
       if(lead) {illustrate(lead,8);lead.classList.add('ga-play')}
     }
   }
   if(route==='archive'){
     all('.guide-icon',(el,i)=>{
        const label=el.parentNode.querySelector('h4')?.textContent;
        const plant=plants['p'+(base.findIndex(b=>groups[b.group]?.name===label)+1)+'v0'];
        if(plant){el.innerHTML=art(plant,100);el.classList.add('ga-plate')}
        else token(el,[3,4,0,7,1,6,5,13,12,14,2,9][i%12]);
     });
   }
   if(route==='shop')all('.decor-preview:not(.pot)',(el,i)=>{
     el.classList.add('ga-theme');mural(el,[6,7,3,0,8][i]??6,true);
   });
   if(route==='breed'){
     all('.parent.empty:not(.ga-flask)',(el,i)=>{
       el.classList.add('ga-flask');const badge=document.createElement('i');el.prepend(badge);token(badge,i===0?4:5);
     });
     token(q('.result.empty .big-q'),2);
   }
 }
 new MutationObserver(()=>{
   if(ui.route==='marble')illustrate(view.querySelector('.page-heading'),7);
 }).observe(view,{childList:true,subtree:true});
 return room;
}
