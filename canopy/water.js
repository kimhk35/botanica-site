// A solvable path is generated first. Direction bits go clockwise from north.
const shift = m => ((m<<1)&15)|(m>>3);
const dirs = ['위','오른쪽','아래','왼쪽'];
const paths = ['M50 50V-2','M50 50H102','M50 50V102','M50 50H-2'];
const shown = (m,i)=> m & (1<<i);
function puzzle(day) {
 const n = day%5===1 || day%5===2 ? 3 : 4;
 let seed = (day * 12707 + 723) >>> 0;
 const rand = k => { seed=(Math.imul(1664525,seed)+1013904223)>>>0; return Math.floor(k*seed/4294967296) };
 const adj = (i,d) => {
   if((d===1 && i%n===n-1)||(d===3 && i%n===0))return -1;
   return i+[-n,1,n,-1][d];
 };
 const road=[0],goal=n*n-1;
 function grow(i){
   if(i===goal)return road.length>=2*n+1;
   const ds=[0,1,2,3];while(ds.length){
    const d=ds.splice(rand(ds.length),1)[0],j=adj(i,d);
    if(j<0||j>goal||road.includes(j))continue;
    road.push(j);if(grow(j))return true;road.pop();
   }
   return false;
 }
 if(!grow(0))throw new Error('No route');
 const port=(i,j)=>1<<[-n,1,n,-1].indexOf(j-i);
 const answer=Array.from({length:n*n},()=>[5,10,3,6,12,9][rand(6)]);
 road.forEach((x,k)=>{answer[x]=(k===0?8:port(x,road[k-1]))|(x===goal?2:port(x,road[k+1]))});
 const start=answer.map(m=>{for(let k=rand(4);k-->0;)m=shift(m);return m});
 for(const pos of [0,road[Math.floor(road.length/2)],goal])if(start[pos]===answer[pos])start[pos]=shift(start[pos]);
 function trace(board){
   const wet=new Set();
   if(shown(board[0],3))wet.add(0);
   for(const i of wet)for(let d=0;d<4;d++){
    const j=adj(i,d);if(shown(board[i],d)&&shown(board[j],(d+2)%4))wet.add(j);
   }
   return {wet,win:wet.has(goal)&&!!shown(board[goal],1)};
 }
 return {n,start,trace,answer,road};
}
export function creekSave(data,day) {
 const safe=n=>Number.isSafeInteger(n)&&n>=0&&n<1e7?n:0;
 const last=Math.min(safe(data?.last),day);
 const result={last,wins:Math.min(safe(data?.wins),last),turns:0,grid:'',day};
 if(data?.day===day && typeof data.grid==='string' && /^[3569ac]{9,16}$/.test(data.grid)){
   const {start}=puzzle(day);
   if(data.grid.length===start.length && start.every((m,i)=>[m,shift(m),shift(shift(m)),shift(shift(shift(m)))].includes(parseInt(data.grid[i],16)))){
    result.grid=data.grid;result.turns=safe(data.turns);
   }
 }
 return result;
}
export function installWater({state,ui,show,heading,render,save,xp,log}){
 const root=document.querySelector('#view');
 const droplet='<svg width="19" height="22" viewBox="0 0 24 28" aria-hidden="true"><path fill="#4daebb" stroke="#166676" stroke-width="1.4" d="M12 2C10 8 3 12 3 18a9 9 0 0 0 18 0C21 12 14 8 12 2Z"/><path d="M7 17q0 4 4 5" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>';
 function launch(){
  const s=state(),day=s.day,{start,answer,trace,n,road}=puzzle(day);
  let record=s.creek=creekSave(s.creek,day);
  let board=record.grid?[...record.grid].map(x=>parseInt(x,16)):start.slice(),turns=record.turns;
  let help=-1,summary='',done=false;
  show(heading('물길 잇기')+'<section class="brook"><div class="brook-stat"><span>정원 '+day+'일째</span><strong></strong><span>성공 '+record.wins+'일</span></div><p>돌판을 눌러 시계 방향으로 돌려 보세요. 왼쪽 위 샘에서 오른쪽 아래 논까지 물이 닿으면 성공이에요.</p><div class="brook-map" style="--count:'+n+'"><b>샘 →</b><div class="brook-grid"></div><b>→ 논</b></div><div class="brook-result" role="status"></div><div class="brook-actions"><button class="outlined-btn" data-brook-reset>처음부터</button><button class="outlined-btn" data-brook-hint>힌트</button><button class="primary-btn" data-action="close-modal">돌아가기</button></div></section>',{onClose:()=>{if(state()===s){render();root.querySelector('[data-brook]')?.focus({preventScroll:true})}}});
  const panel=document.querySelector('#modalRoot .brook'), grid=panel.querySelector('.brook-grid');
  function persist(){record.grid=board.map(x=>x.toString(16)).join('');record.turns=turns;save()}
  function paint(focus){
    const {wet,win}=trace(board);done=win;
    if(win&&record.last<day&&s===state()&&s.day===day){
      record.last=day;record.wins++;
      let beds=0,friends=0;
      for(const k of ['paddy','dry'])for(const b of s.field?.[k]||[])if(b?.crop&&b.water<85){b.water=Math.min(85,b.water+15);beds++}
      for(const a of s.animals||[])if(a.water<100){a.water=Math.min(100,a.water+15);friends++}
      summary='물길을 이었어요! 경험치 +5'+(beds?'　논밭 '+beds+'칸에 물을 댔어요.':'')+(friends?'　친구 '+friends+'마리가 물을 마셨어요.':'');
      log('물길 잇기 성공 / '+turns+'번 회전 / 경험치 +5');xp(5);persist();
    }
    grid.innerHTML=board.map((m,i)=>{
      const line=paths.filter((v,d)=>shown(m,d)).join('');
      return '<button type="button" data-pipe="'+i+'" '+(done?'disabled':'')+' aria-label="'+(1+Math.floor(i/n))+'행 '+(i%n+1)+'열 '+dirs.filter((x,d)=>shown(m,d)).join('과 ')+' 연결'+(wet.has(i)?' 물이 흐름':'')+'" class="'+(wet.has(i)?'flow ':'')+(help===i?'hint':'')+'"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="'+line+'" stroke="#8b6d46" stroke-width="36"/><path d="'+line+'" stroke="currentColor" stroke-width="29"/><path d="'+line+'" stroke="#ffffff72" stroke-width="4" stroke-dasharray="10 14"/></svg></button>';
    }).join('');
    panel.querySelector('.brook-stat strong').textContent='회전 '+turns+'번';
    panel.querySelector('.brook-stat span:last-child').textContent='성공 '+record.wins+'일';
    panel.querySelector('[data-brook-hint]').disabled=done;
    panel.querySelector('.brook-result').textContent=done?(summary||'오늘의 물길을 완성했어요. 다음 날 새 물길이 열려요.'):help>=0?'금빛 돌판을 돌려 '+dirs.filter((x,d)=>shown(answer[help],d)).join('과 ')+' 방향을 이으세요.':record.last===day?'연습 중이에요. 오늘 보상은 이미 받았어요.':'하루 한 번 경험치 5를 받고 목마른 작물과 동물에게 물을 줘요.';
    if(done)panel.querySelector('[data-action=close-modal]').focus({preventScroll:true});
    else if(focus>=0)grid.children[focus].focus({preventScroll:true});
  }
  grid.onclick=e=>{
    const tile=e.target.closest('[data-pipe]');if(!tile||done||s!==state()||day!==s.day)return;
    const i=Number(tile.dataset.pipe);board[i]=shift(board[i]);turns++;if(board[help]===answer[help])help=-1;
    paint(i);if(!done||!summary)persist();
  };
  panel.querySelector('[data-brook-reset]').onclick=()=>{board=start.slice();turns=0;help=-1;summary='';persist();paint(0)};
  panel.querySelector('[data-brook-hint]').onclick=()=>{help=road.find(i=>board[i]!==answer[i]);paint(help)};
  paint();
 }
 return ()=>{
   if(!['field','village'].includes(ui.route))return;
   const target=root.querySelector('.fd-frame,#vworld');
   if(!target||root.querySelector('[data-brook]'))return;
   const tabs=root.querySelector('.fd-tabs,.tab-row');
   if(!tabs)return;
   const done=state().creek?.last===state().day;
   tabs.insertAdjacentHTML('afterend','<div class="brook-entry"><button type="button" data-brook>'+droplet+' 물길 잇기 <span>'+(done?'완료 ✓':'도전')+'</span></button>'+(root.querySelector('[data-trail-book]')?'<button type="button" data-basket>소풍 편지 <span>열기</span></button>':'')+'</div>');
   root.querySelector('[data-brook]').onclick=launch;
   const jump=root.querySelector('[data-basket]');if(jump)jump.onclick=()=>root.querySelector('[data-trail-book]').click();
 };
}

