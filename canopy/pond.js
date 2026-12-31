// A short visual memory game. Rewards use the garden's existing save and XP rules.
const variants=['#ff96ae','#ffcb65','#be9eff','#ffac76','#fff1a2','#ff91ce'];
const each=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('');
export function pondBloom(i){
 const color=variants[i%6],key='pond'+i;
 // Three staggered whorls of petals. Draw far petals first and foreshorten near ones.
 const petals=(count,rx,ry,h,tilt)=>each(count,n=>{
   const azimuth=(n+tilt)*Math.PI*2/count;
   const x=rx*Math.sin(azimuth),y=ry*Math.cos(azimuth)-h;
   const width=8-Math.cos(azimuth)*2;
   return `<path d="M0 1Q${x*.7-width} ${y*.62-2} ${x} ${y}Q${x*.68+width} ${y*.46+2} 0 1" fill="url(#${key}p)" stroke="#fff7e0" stroke-opacity=".76" stroke-width=".55"/>`;
 });
 return `<svg aria-hidden="true" viewBox="0 0 104 96">
  <defs><radialGradient id="${key}l" cx=".35" cy=".18" r=".85"><stop stop-color="#b1d363"/><stop offset=".48" stop-color="#5b9d45"/><stop offset="1" stop-color="#165b42"/></radialGradient>
   <linearGradient id="${key}p" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="#fffaf2"/><stop offset=".48" stop-color="${color}"/><stop offset="1" stop-color="#d94e73"/></linearGradient>
   <radialGradient id="${key}g"><stop stop-color="#fffef0"/><stop offset=".38" stop-color="#fff279"/><stop offset="1" stop-color="#ffd34e" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse class="ripples19" cx="52" cy="61" rx="48" ry="32" fill="none" stroke="#c0fcff" stroke-width="1.2" stroke-opacity=".56"/>
  <ellipse cx="52" cy="64" rx="43" ry="24" fill="#011613" opacity=".6"/>
  <g transform="translate(52 56) rotate(${[9,-3,6,-7,7,-12][i%6]})">
    <path d="M-23 21C-56 12-52-13-24-22Q-5-29 12-24C58-20 57 18 13 23Q1 26-14 23L0 1Z" stroke="#103e2a" stroke-width="2" fill="#153e2d" transform="translate(0 4)"/>
    <path d="M-23 21C-56 12-52-13-24-22Q-5-29 12-24C58-20 57 18 13 23Q1 26-14 23L0 1Z" stroke="#b2d572" stroke-width="1.2" fill="url(#${key}l)"/>
    ${each(13,n=>`<path d="M0 0Q-7-9 0-22" fill="none" stroke="#e4ef86" opacity=".3" transform="scale(1.76 1) rotate(${n*26+32})"/>`)}
    <path d="M-41-6Q-36-19-13-23" fill="none" stroke="#f9fca8" stroke-linecap="round" stroke-width="2"/>
    <ellipse cx="24" cy="-9" rx="4" ry="3" fill="#fff" stroke="#a1cd77"/><circle cx="31" cy="-6" r="1.5" fill="#f3ffff"/>
    <g class="pond19-flower">
      <ellipse rx="33" ry="8" fill="#123c29" opacity=".55"/>
      ${petals(14,37,15,10,0)}${petals(12,28,17,18,.5)}${petals(8,18,12,24,0)}
      <ellipse rx="12" ry="6" cy="-5" fill="#bb5a24"/>
      ${each(12,n=>`<circle cx="${9*Math.sin(n*.524)}" cy="${-7+4*Math.cos(n*.524)}" r="2.6" fill="${n%2?'#ffec86':'#ffb72e'}"/>`)}
      <ellipse rx="7" ry="4" cy="-7" fill="#fff17c"/>
    </g>
    <g class="fire19"><circle cy="-14" r="33" fill="url(#${key}g)"/><path d="M0-18Q-18-40-16-26Q-13-19 0-18Q17-22 16-30Q13-39 0-18" fill="#fff8bc"/><circle cy="-17" r="6" fill="#ffffeb"/></g>
  </g></svg>`;
}
export const doneToday=s=>s.claimed.includes('pond:day:'+s.day);
export function visitPond({state,show,save,log,xp,render,play}){
 const garden=state(), day=garden.day;
 const earned=()=>doneToday(garden);
 let total=3,mode='idle',turn=0,timer,route=[],slow=false,paid=false;
 const dispose=()=>{clearTimeout(timer);if(paid&&garden===state())render()};
 show(`<div class="pond19-top"><div><small>정원 ${day}일째</small><h2 id="pond19-title">수련 연못</h2></div><button class="modal-close" aria-label="닫기" data-action="close-modal">×</button></div>
  <div class="pond19-panel">
    <div class="pond19-levels" role="group" aria-label="기억할 잎 수">${[3,4,6].map((size,i)=>`<button type="button" data-depth="${size}" aria-pressed="${!i}">${['쉬움','보통','도전'][i]} <b>${size}장</b></button>`).join('')}</div>
    <p class="pond19-instructions">반딧불이가 앉은 순서대로 잎을 눌러 꽃을 피워 보세요.</p>
    <div class="pond19-pool">${each(6,i=>`<button type="button" data-lily="${i}" aria-label="${i+1}번 잎" aria-disabled="true">${pondBloom(i)}<b>${i+1}</b></button>`)}</div>
    <div class="pond19-dots" aria-hidden="true"></div>
    <div class="pond19-hint" aria-live="polite" aria-atomic="true"></div>
    <div class="pond19-tools"><label><input type="checkbox"> 천천히 보기</label><button type="button" class="pond19-start">순서 보기</button></div>
  </div>`,{className:'pond19',onClose:dispose});
 const root=document.querySelector('#modalRoot .pond19');
 root.setAttribute('aria-labelledby','pond19-title');
 const q=t=>root.querySelector(t),tiles=[...root.querySelectorAll('[data-lily]')],levels=[...root.querySelectorAll('[data-depth]')];
 const hint=q('.pond19-hint'),dots=q('.pond19-dots'),start=q('.pond19-start');
 const valid=()=>root.isConnected&&garden===state()&&day===garden.day;
 function idle(){
   clearTimeout(timer);turn=0;mode='idle';route=[];
   hint.textContent=earned()?'오늘의 보상을 받았어요. 계속 연습할 수 있어요.':'오늘 처음 성공하면 경험치 5를 받아요.';
   start.textContent='순서 보기';start.disabled=false;
   for(const el of tiles){el.classList.remove('lit','open','miss');el.setAttribute('aria-disabled','true')}
   for(const el of levels)el.setAttribute('aria-pressed',String(+el.dataset.depth===total));
   dots.innerHTML=each(total,()=>'<i></i>');
 }
 function replay(fresh){
   if(!valid())return;
   const copy=route.slice();idle();
   if(fresh||!copy.length){
     const ids=[0,1,2,3,4,5];
     for(let i=0;i<total;i++)route.push(ids.splice(Math.floor(Math.random()*ids.length),1)[0]);
   }else route=copy;
   mode='watch';start.textContent='다시 보기';
   let n=0;
   const light=()=>{
     if(!valid())return;
     if(n===total){
       mode='input';hint.textContent='이제 기억한 순서대로 잎을 눌러 보세요.';
       for(const t of tiles)t.setAttribute('aria-disabled','false');
       return;
     }
     const idx=route[n++],t=tiles[idx];t.classList.add('lit');
     hint.textContent=n+'번째 빛은 '+(idx+1)+'번 잎에 앉았어요.';
     timer=setTimeout(()=>{t.classList.remove('lit');timer=setTimeout(light,slow?470:230)},slow?1280:730);
   };
   hint.textContent='첫 번째 빛을 찾아보세요.';timer=setTimeout(light,460);
 }
 function choose(i){
   if(!valid()||mode!=='input'||tiles[i].classList.contains('open'))return;
   if(i!==route[turn]){
     mode='retry';tiles[i].classList.add('miss');
     hint.textContent='아쉬워요. '+(turn+1)+'번째는 '+(route[turn]+1)+'번 잎이에요. 다시 볼까요?';
     for(const t of tiles)t.setAttribute('aria-disabled','true');
     return;
   }
   play('click');tiles[i].classList.add('open');tiles[i].setAttribute('aria-disabled','true');
   dots.children[turn++].classList.add('ok');
   if(turn<total){hint.textContent='꽃이 피었어요! 남은 잎은 '+(total-turn)+'장이에요.';return}
   mode='won';start.textContent='한 번 더';play('achievement');
   for(const t of tiles)t.setAttribute('aria-disabled','true');
   hint.textContent='수련 '+total+'송이가 모두 피었어요!';
   if(!earned()){
     garden.claimed=garden.claimed.filter(v=>!v.startsWith('pond:day:'));
     garden.claimed.push('pond:day:'+day);
     log('수련 연못에서 꽃 '+total+'송이를 피웠어요. 경험치 +5');
     xp(5);save();paid=true;hint.textContent+=' 경험치 +5';
   }
 }
 q('input').onchange=e=>{slow=e.target.checked};
 start.onclick=()=>replay(mode==='won'||mode==='idle');
 levels.forEach(t=>t.onclick=()=>{total=Number(t.dataset.depth);idle()});
 tiles.forEach((t,i)=>t.onclick=()=>choose(i));
 root.addEventListener('keydown',e=>{
   if(e.code==='Space')e.stopPropagation();
   if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&/^[1-6]$/.test(e.key)&&!e.repeat){e.stopPropagation();e.preventDefault();choose(+e.key-1)}
 });
 idle();
}
