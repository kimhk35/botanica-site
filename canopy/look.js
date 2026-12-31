import {phase} from './growth.js?v=219';
const samples=[0,18,44,74,100];
const icons={
 play:'M7 4v16l13-8z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',again:'M4 11a8 8 0 1 1 2 6M4 11V4M4 11h7',
 zoom:'M15 15l6 6M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M6 10h8M10 6v8',
 wide:'M15 15l6 6M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M6 10h8',
 back:'M4 10l6-6m-6 6l6 6M5 10h9a5 5 0 0 1 0 10h-2'
};
const glyph=id=>`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="${['play','pause'].includes(id)?'currentColor':'none'}" d="${icons[id]}"/></svg>`;
const arc=`<svg class="ob-arc" viewBox="-115 -115 230 230" aria-hidden="true">
 <circle r="100" stroke="#ffecb590" stroke-width=".6" fill="#fffade19"/>
 <path d="M-79 66a103 103 0 1 1 158 0" stroke="#fff3bd77" stroke-width="3" fill="none"/>
 <path class="ob-trace" pathLength="100" d="M-79 66a103 103 0 1 1 158 0" stroke="#ffe19c" stroke-width="2.5" stroke-linecap="round" fill="none" stroke-dasharray="100" stroke-dashoffset="100"/>
 ${Array.from({length:41},(_,i)=>`<path d="M0 -106v${i%5===0?-6:-2}" stroke="#fff7ce" stroke-width="${i%5===0?1.6:.85}" transform="rotate(${(i-20)*6.5})"/>`).join('')}
 <g class="ob-pin"><path d="M0-109l4.5 6-4.5 6-4.5-6z" fill="#fff8e0" stroke="#ba8136" stroke-width="1.1"/></g>
</svg>`;
export function installViewer({state,plants,art,esc,show,openPot}){
 const root=document.getElementById('modalRoot');
 const collection=()=>state().plots.map((p,i)=>({p,i})).filter(x=>x.p);
 let selected=0, dispose=()=>{};
 function display(step=0,initial=false){
   const pots=collection();
   if(!pots.length)return;
   dispose();
   selected=initial?0:(selected+step+pots.length)%pots.length;
   if(initial)show('<div class="observation"></div>',{className:'observe-modal',onClose:()=>dispose()});
   const panel=root.querySelector('.observation');
   if(!panel)return;
   const {p,i}=pots[selected],plant=plants[p.speciesId];
   const marks=(p.album||[]).filter(f=>Number.isFinite(f.progress)&&f.day<state().day).concat({day:state().day,progress:p.progress});
   const now=marks.length-1,many=pots.length>1;
   const label=n=>phase(plant,n);
   const fruit=['열매 성장','익는 중','열매 맺힘'].includes(label(86));
   const bloom=label(100)==='만개';
   const clip=fruit?'꽃과 열매':bloom?'꽃 피기':plant.group==='cacti'?'몸통 성장':plant.group==='ferns'?'잎 펼침':'새잎 보기';
   const startAt=fruit?55:bloom?52:22;
   panel.className='observation';
   panel.parentElement.setAttribute('aria-label','온실 관찰하기');
   panel.innerHTML=`<div class="observatory">
     <div class="observe-title"><span>온실 관찰하기　${selected+1} / ${pots.length}</span><div>
       <button type="button" class="ob-zoom" aria-label="식물 확대" aria-pressed="false">${glyph('zoom')}</button>
       <button type="button" class="modal-close" aria-label="닫기" data-action="close-modal">×</button></div>
     </div>
     <div class="ob-mode"></div>
     <div class="ob-halo">${arc}</div>
     <div class="observe-plant"></div>
     ${many?'<button type="button" data-turn="-1" aria-label="이전 화분">‹</button><button type="button" data-turn="1" aria-label="다음 화분">›</button>':''}
   </div>
   <div class="observe-body">
     <div class="observe-header"><div aria-live="polite"><small>${i+1}번 화분</small><h2>${esc(plant.name)}</h2><i>${esc(plant.scientific||'')}</i></div>
      <button class="primary-btn" type="button" data-inspect="${i}">${p.progress>=100?'수확 전 확인':'돌보기'}</button>
      <button class="ob-return" type="button">${glyph('back')}오늘로</button></div>
     <div class="observe-today"><div class="observe-stats" aria-label="현재 상태">${[['수분',p.water],['영양',p.nutrition],['건강',p.health]].map(([k,n])=>`<div>${k}<b>${Math.round(n)}%</b><i><em style="width:${n}%"></em></i></div>`).join('')}</div><div class="observe-then"></div></div>
     <section class="ob-record">
       <div class="observe-age"><b>내 성장 기록</b><output></output></div>
       ${now?`<input class="ob-days" type="range" min="0" max="${now}" step="1" value="${now}" aria-label="기록 날짜 선택"><div class="observe-dates"><span>DAY ${marks[0].day}</span><span>오늘</span></div>`:'<p>하루를 보내면 이곳에서 지난 모습을 볼 수 있어요.</p>'}
     </section>
     <section class="ob-film" aria-label="성장 미리보기">
       <div class="ob-controls"><div><strong>성장 미리보기</strong><span class="ob-value"></span></div>
        <div class="ob-buttons"><button type="button" data-ob-closeup aria-label="${clip} 확대 재생">${glyph('zoom')}${clip}</button><button type="button" data-ob-play></button></div></div>
       <input class="ob-progress" type="range" min="0" max="100" step="1" value="0" aria-label="미리 볼 성장률" />
       <div class="ob-frames">${samples.map(n=>`<button type="button" data-ob-frame="${n}" aria-label="${n}% ${esc(label(n))} 미리보기" aria-pressed="false"><span aria-hidden="true">${art(plant,n)}</span><b>${n}%</b></button>`).join('')}</div>
     </section>
   </div>`;
   const q=sel=>panel.querySelector(sel);
   const frame=q('.observe-plant'),clock=q('.ob-progress'),days=q('.ob-days'),button=q('[data-ob-play]'),zoom=q('.ob-zoom'),inspector=q('[data-inspect]'),back=q('.ob-return');
   const cells=Array.from(panel.querySelectorAll('[data-ob-frame]'));
   let raf=0,pos=0,preview=false,expanded=false,previous=now,viewProgress=0,detail=false;
   const enlarge=q('[data-ob-closeup]');
   const reduced=()=>document.body.classList.contains('reduce-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
   // Reframe a single specimen in plant coordinates. The artwork must stay
   // vector-sharp even when a flower is followed far away from the pot.
   function reframe(){
     const svg=frame.firstElementChild;
     if(!svg)return;
     if(!expanded){svg.setAttribute('viewBox','0 0 160 151');return}
     const point=svg.querySelector('[data-bot-focus]')?.dataset.botFocus.split(' ').map(Number);
     const t=viewProgress/100,stiff=plant.group==='aquatic'||plant.group==='succulents';
     const y0=113-(stiff?19:51)*Math.min(1,1.25*t);
     const k=point?Math.max(0,Math.min(1,(t-.56)/.112)):0;
     const x=point?80+(point[0]-80)*k:80;
     const y=point?y0+(point[1]-y0)*k:y0;
     const w=detail&&fruit?62:expanded&&t<.22?65+65*t:80;
     const h=w*151/160;
     svg.setAttribute('viewBox',[x-w/2,y-h/2,w,h].map(n=>n.toFixed(2)).join(' '));
   }
   function playbackLabel(){
     button.innerHTML=raf?glyph('pause')+'멈춤':pos===100?glyph('again')+'다시 보기':glyph('play')+(pos?'계속 보기':'재생');
   }
   function stop(){
     if(raf)cancelAnimationFrame(raf);
     raf=0;
     playbackLabel();
   }
   function pauseHidden(){if(document.hidden)stop()}
   function setZoom(on){
     expanded=on;
     if(!on)detail=false;
     reframe();
     panel.classList.toggle('ob-expanded',on);
     zoom.setAttribute('aria-pressed',String(on));
     zoom.setAttribute('aria-label',on?'전체 모습':'식물 확대');
     zoom.innerHTML=glyph(on?'wide':'zoom');
   }
   function notes(){
     const note=q('.tr-note:not(.tr-note-grown)');
     if(note)note.textContent=preview?'성장 예시':'선택한 날';
   }
   function paint(n,source){
     frame.innerHTML=source;
     const progress=Math.max(0,Math.min(100,n));
     viewProgress=progress;reframe();
     q('.ob-trace').setAttribute('stroke-dashoffset',100-progress);
     q('.ob-pin').setAttribute('transform','rotate('+(progress*2.60-130)+')');
     q('.ob-mode').textContent=(preview?'예시':previous===now?'오늘':'기록')+'　'+label(n)+' '+(n>=100?100:Math.min(99,Math.round(n)))+'%';
     notes();
   }
   function nav(mode){
     panel.classList.toggle('ob-preview',preview);
     panel.classList.toggle('past',mode==='past');
     inspector.disabled=mode!=='today';
     q('.observe-stats').setAttribute('aria-hidden',String(inspector.disabled));
     const then=q('.observe-then');
     if(preview)then.textContent='오늘은 '+Math.round(p.progress)+'% 자랐어요. 미리보기에서는 시간이 흐르지 않아요.';
     else if(mode==='past'){
       const delta=Math.round(p.progress)-Math.round(marks[previous].progress);
       then.textContent=delta>0?'이날부터 오늘까지 '+delta+'%p 자랐어요.':delta===0?'오늘과 성장률이 같아요.':'오늘 성장률은 '+Math.round(p.progress)+'%예요.';
     }
   }
   function scrub(n){
     pos=n;clock.value=n>=100?100:Math.min(99,Math.round(n));
     clock.style.setProperty('--played',n+'%');
     clock.setAttribute('aria-valuetext',label(n)+' '+clock.value+'%');
     q('.ob-value').textContent=preview?label(n)+' '+clock.value+'%':label(0)+'부터 다 자랄 때까지';
     const nearest=samples.reduce((a,b)=>Math.abs(a-n)<=Math.abs(b-n)?a:b);
     cells.forEach(el=>el.setAttribute('aria-pressed',String(preview&&+el.dataset.obFrame===nearest)));
   }
   function record(k){
     stop();previous=k;preview=false;
     if(detail)setZoom(false);
     nav(k===now?'today':'past');
     const mark=marks[k];
     if(days)days.value=k;
     paint(mark.progress,art(plant,mark.progress,k===now?{plot:p}:{}));
     const labelText='DAY '+mark.day+'　'+label(mark.progress)+' '+Math.round(mark.progress)+'%';
     q('.observe-age output').textContent=labelText;
     days?.setAttribute('aria-valuetext',labelText);
     scrub(0);playbackLabel();
   }
   function simulate(n){
     if(!preview){preview=true;nav('preview')}
     scrub(n);paint(n,art(plant,n));
     if(!raf)playbackLabel();
   }
   function play(){
     if(raf)return stop();
     if(pos===100||!preview)simulate(detail?startAt:0);
     const base=pos,startTime=performance.now();
     const step=detail?42:45;
     let last=-step;
     const duration=p=>Math.min(p,55)*64+Math.max(p-55,0)*(detail?141:98);
     const percent=ms=>ms<55*64?ms/64:55+(ms-55*64)/(detail?141:98);
     const tick=t=>{
       if(!frame.isConnected||document.hidden)return stop();
       const elapsed=Math.max(0,t-startTime);
       const n=Math.min(100,percent(duration(base)+elapsed));
       if(n===100||elapsed-last>=(reduced()?360:step)){
         last=elapsed;
         simulate(n);
       }
       if(n===100)return stop();
       raf=requestAnimationFrame(tick);
     };
     raf=requestAnimationFrame(tick);playbackLabel();
   }
   dispose=()=>{
     cancelAnimationFrame(raf);raf=0;
     document.removeEventListener('visibilitychange',pauseHidden);
     dispose=()=>{};
   };
   document.addEventListener('visibilitychange',pauseHidden);
   zoom.onclick=()=>{
     if(q('.tr-compare'))q('[data-tr-compare]').click();
     setZoom(!expanded);
   };
   q('.observatory').addEventListener('click',e=>{
     if(!e.target.closest('[data-tr-compare]'))return;
     if(expanded)setZoom(false);
     notes();
   });
   days?.addEventListener('input',()=>record(+days.value));
   days?.addEventListener('pointerdown',()=>{if(preview)record(+days.value)});
   clock.addEventListener('input',()=>{stop();simulate(+clock.value)});
   clock.addEventListener('pointerdown',()=>{
     if(raf)stop();
     if(!preview)simulate(+clock.value);
   });
   cells.forEach(el=>el.onclick=()=>{stop();simulate(+el.dataset.obFrame)});
   enlarge.onclick=()=>{
     stop();
     if(q('.tr-compare'))q('[data-tr-compare]').click();
     detail=true;
     setZoom(true);
     simulate(startAt);
     play();
   };
   button.onclick=play;
   back.onclick=()=>{record(now);inspector.focus({preventScroll:true})};
   record(now);
   (step?q('[data-turn="'+step+'"]'):q('.modal-close'))?.focus({preventScroll:true});
 }
  document.getElementById('view').addEventListener('click',e=>{if(e.target.closest('[data-observe]'))display(0,true)});
  root.addEventListener('click',e=>{
    const el=e.target.closest('[data-turn],[data-inspect]');
    if(!el)return;
    if(el.dataset.turn)display(+el.dataset.turn);
    else {dispose();openPot(+el.dataset.inspect)}
  });
  root.addEventListener('keydown',e=>{
    if(!e.target.closest('.observation')||e.target.type==='range'||collection().length<2)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      display(e.key==='ArrowLeft'?-1:1);
    }
  });
  let start;
  root.addEventListener('touchstart',e=>{
    start=e.touches.length===1&&e.target.closest('.observe-plant')?e.touches[0]:null;
  },{passive:true});
  root.addEventListener('touchend',e=>{
    if(!start||!e.target.closest('.observe-plant')||!root.querySelector('.observation')||collection().length<2)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))display(dx<0?1:-1);
    start=null;
  },{passive:true});
}
