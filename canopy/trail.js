// Each garden already saves a set of claimed rewards. Each stamp records the
// game day and one optional value (feeding baseline or donated crop ID).
const stamps = ['care', 'sow', 'snack', 'picnic'];
const places = ['동물마을', '들판', '동물마을', '들판'];
const title = '할머니와 들판 소풍';
const chapters = [
  {name:'발자국이 찍힌 편지', task:'동물 친구 한 번 돌보기', who:'할머니',
    line:'소풍 초대장에 작은 발자국이 찍혔구나. 누가 먼저 가고 싶은지 친구들과 놀아 볼래?',
    reward:'보리 씨앗 2개', xp:5},
  {name:'돗자리 옆 작은 밭', task:'논이나 밭 한 칸에 곡물 심기', who:'새싹이',
    line:'돗자리 옆에 빈 밭이 있어요. 땅을 갈고 보리를 심어 봐요. 먼저 심은 곡물도 좋아요!',
    reward:'비료 2개', xp:8},
  {name:'기다리는 동안', task:'동물 친구에게 온실 수확물 한 번 주기', who:'할머니',
    line:'곡식이 익기 전에 친구들 배에서 꼬르륵 소리가 나는구나. 온실 바구니에서 간식을 꺼내 줄래?',
    reward:'80잎', leaves:80, xp:10},
  {name:'함께 차린 소풍상', task:'창고에서 곡물 한 포대 나누기', who:'새싹이',
    line:'친구들이 접시를 들고 모였어요. 들판에서 거둔 곡물로 어떤 음식을 만들까요?',
    reward:'200잎과 기념사진', leaves:200, xp:15}
];
const basket = `<svg viewBox="0 0 92 78" aria-hidden="true" class="trail-basket">
  <ellipse cx="47" cy="68" rx="37" ry="6" fill="#65481e" opacity=".19"/>
  <path d="M21 43Q25-14 65 16Q75 26 74 43" stroke="#824520" fill="none" stroke-width="7"/>
  <path d="M21 42Q25-14 65 16Q75 26 74 42" stroke="#e2a84e" fill="none" stroke-width="3"/>
  <path fill="#387846" d="M28 39Q8 39 4 19Q22 19 28 33Q26 14 39 9Q43 25 31 39Z"/>
  <path fill="#a14228" d="M48 37Q40 18 59 20Q75 15 72 33L68 41Z"/>
  <path d="M58 22Q58 9 73 12Q68 23 58 22" fill="#5e8a39"/>
  <path fill="#ffcf76" d="M35 43Q32 25 46 22Q58 24 52 42"/>
  <path d="M15 37L22 64Q42 74 72 64L79 37" fill="#ac5d25"/>
  <path d="M19 41L25 61Q46 68 67 60L73 42" fill="#e3a553"/>
  <path d="M21 49Q50 55 73 48M23 57Q52 62 71 56M28 43L32 65M43 44L43 66M58 44L55 65M69 42L63 64" stroke="#ac642b" fill="none" stroke-width="2.6"/>
  <rect x="11" y="35" width="72" height="10" rx="4" fill="#7e4421"/><rect x="11" y="34" width="72" height="8" rx="4" fill="#efb354"/>
  <path d="M30 31L39 31L51 47L39 58L25 42Z" fill="#fffbdb"/>
  <path d="M31 34L45 50M28 40L40 54M29 45L41 34M34 50L46 40" stroke="#cc6343" opacity=".84" stroke-width="3.4"/>
</svg>`;
export function installTrail({state,ui,esc,show,heading,close,render,save,toast,log,xp,navigate,animals,animalArt,fieldTab,crops,cropArt,season,remember,cast}) {
  const view = document.getElementById('view');
  const modal = document.getElementById('modalRoot');
  const prefix = i => 'picnic:' + stamps[i] + ':';
  const receipts = s => stamps.map((id,i) => s.claimed.find(k=>k.startsWith(prefix(i)))?.split(':'));
  const bags = s => Object.keys(crops).filter(id=>s.field.store[id]?.n>0);
  const tiles = s => [...s.field.dry,...s.field.paddy];
  function status(s) {
    const records=receipts(s);
    const step=records.findIndex(r=>!r);
    const ready=[
      s.stats.cared>0,
      tiles(s).some(t=>t.crop) || bags(s).length>0,
      s.stats.fed>Number(records[1]?.[3] || 0),
      bags(s).length>0
    ][step];
    return {step,records,ready};
  }
  function destination(s,step) {
    if(step===0) return {text:'친구 돌보기',route:'village',selector:'[data-action="v-care"][data-kind="play"]',
      tip:'동물마을에서 친구를 골라 놀기나 빗질을 눌러 주세요.'};
    if(step===2) {
      if(!s.inventory.length) return {text:'온실로 가기',route:'garden',selector:'.plot.ready, .plot[data-plot], .plot-empty',
        tip:'온실에서 식물을 수확하고 바구니에 한 개를 남겨 주세요. 들판의 곡물과는 달라요.'};
      const index=s.animals.findIndex(a=>(a.today?.feed||0)<3);
      if(index===-1) return {text:'마을로 가기',route:'village',selector:'.v-care',tip:'모두 오늘 먹을 양을 다 먹었어요. 하루를 보내고 다시 와 주세요.'};
      return {text:'먹이 주러 가기',route:'village',selector:'[data-action="v-feed-open"]',index,
        tip:'동물마을의 먹이 주기에서 수확물 하나를 골라 주세요.'};
    }
    const filled=tiles(s).filter(t=>t.crop).sort((a,b)=>b.progress-a.progress);
    const ripe=filled[0]?.progress>=100;
    const land=filled.length ? (s.field.dry.includes(filled[0])?'dry':'paddy') :
      (s.field.seeds.barley || !s.field.seeds.rice?'dry':'paddy');
    const ix=filled.length?s.field[land].indexOf(filled[0]):0;
    const cell=land+':'+ix;
    return {text:filled.length?(ripe?'거둘 칸 보기':'자라는 칸 보기'):'심을 곳 보기',route:'field',
      selector:`[data-fld-cell="${cell}"], [data-field-tile="${cell}"]`,
      tip:filled.length?(ripe?'익은 칸에서 거두기를 누르면 창고에 곡물이 쌓여요.':
        esc(crops[filled[0].crop].name)+' 성장률 '+Math.floor(filled[0].progress)+'%예요. 물과 잡초를 살피며 하루를 보내세요.'):
        '밭을 갈고 보리를 심거나 논을 갈고 벼를 심어 주세요. 씨앗은 농사 준비에서 살 수 있어요.'};
  }
  function guide(s,step) {
    const {route,selector,index}=destination(s,step);
    close();
    if(route==='village') {
      ui.villageTab='town';
      if(index!=null)ui.selAnimal=s.animals[index].id;
    }
    if(route==='field')fieldTab('farm');
    else if(ui.route===route)render();
    else navigate(route);
    requestAnimationFrame(()=>{
      if(s!==state()||modal.classList.contains('open'))return;
      const target=view.querySelector(selector);
      if(!target)return;
      target.scrollIntoView({behavior:'instant',block:'center'});
      target.focus({preventScroll:true});
    });
  }
  function award(s,step,id) {
    if(state()!==s)return;
    const now=status(s);
    if(now.step!==step||!now.ready||step<0||step===3&&!bags(s).includes(id))return;
    const c=chapters[step];
    // Check before changing inventory. A detached or double-clicked button cannot pay twice.
    s.claimed.push(prefix(step)+s.day+':'+(step===1?s.stats.fed:step===3?id:''));
    if(step===0)s.field.seeds.barley=(s.field.seeds.barley||0)+2;
    if(step===1)s.fertilizer+=2;
    if(step===3){
      s.field.store[id].n--;
      remember({kind:'picnic',icon:'🧺',text:title+' / '+crops[id].name,cast:cast(s.animals),frame:'flower'});
    }
    if(c.leaves) {s.coins+=c.leaves;s.stats.earned+=c.leaves}
    log('🧺 '+title+' / '+c.name+' 완료'+(step===3?' / '+crops[id].name+' 한 포대 나눔':'')+' / '+c.reward);
    xp(c.xp);
    save();
    close();
    render();
    toast('소풍 준비 '+(step+1)+'/4 완료　'+c.reward+' 획득');
    if(step===3&&!modal.classList.contains('open'))book(s);
    else view.querySelector('[data-trail-book]')?.focus({preventScroll:true});
  }
  function memory(s,record) {
    const id=record[3], day=Number(record[2])||1;
    const photo=s.village.album.find(a=>a.kind==='picnic')?.cast || cast(s.animals);
    const people=photo.filter(p=>animals[p.species]).slice(0,4).map(a=>
      animalArt(animals[a.species],a.fur,{adult:a.adult,acc:a.acc,mood:'happy'})).join('');
    const harvest=crops[id];
    return `<div class="trail-keepsake"><div class="trail-meadow" aria-hidden="true"><span>DAY ${day}　${season(day).name}</span>
      <div>${people}</div>${basket}</div>
      <b>${esc(s.name)}의 소풍날</b><p>${harvest?esc(harvest.name)+' 한 포대를 나누고 ':''}친구들과 둥글게 모였어요.</p></div>
      <p class="trail-line"><b>할머니</b>돗자리에 남은 이 작은 발자국 좀 보렴. 초대장에 찍힌 것과 똑같지?</p>`;
  }
  function book(s){
    const {step,records,ready}=status(s);
    const done=step<0, c=chapters[step], sharing=step===3&&ready;
    const path=chapters.map((ch,i)=>`<li class="${records[i]?'stamped':step===i?'current':''}">
      <span>${records[i]?'✓':i+1}</span><b>${ch.name}</b><small>${records[i]?'DAY '+(Number(records[i][2])||1):places[i]}</small></li>`).join('');
    const details=done?memory(s,records[3]):`<p class="trail-line"><b>${c.who}</b>${c.line}</p><div class="trail-brief"><b>${c.task}</b>
      <small>${sharing?'아래에서 나눌 곡물을 하나만 골라 주세요.':ready?'준비를 마쳤어요. 보상을 받아 다음 이야기를 열어 보세요.':destination(s,step).tip}</small></div>`;
    const pick=sharing?`<fieldset class="trail-stock"><legend>창고에서 한 포대 사용</legend>${bags(s).map(id=>
       `<label><input type="radio" name="picnic-grain" value="${esc(id)}">${cropArt(id)}<b>${esc(crops[id].name)}</b><span>${s.field.store[id].n}포대</span></label>`).join('')}</fieldset>`:'';
    const action=done?'사진첩 열기':sharing?'한 포대 나누기':ready?'보상 받기':destination(s,step).text;
    show(heading(title)+details+pick+`<ol class="trail-path" aria-label="소풍 이야기 진행">${path}</ol>
      ${done?'':`<p class="trail-gift">이번 보상　<b>${c.reward}</b>　경험치 +${c.xp}</p>`}
      <div class="trail-buttons"><button type="button" class="outlined-btn" data-action="close-modal">닫기</button>
      <button type="button" class="primary-btn" data-trail-go ${sharing?'disabled':''}>${action}</button></div>`,{className:'trail-dialog',onClose:()=>view.querySelector('[data-trail-book]')?.focus({preventScroll:true})});
    const go=modal.querySelector('[data-trail-go]');
    const stock=modal.querySelector('.trail-stock');
    if(stock)stock.onchange=()=>{
      const id=stock.querySelector('input:checked').value;
      go.disabled=false;
      go.textContent=crops[id].name+' 한 포대 나누기';
    };
    go.onclick=()=>{
      if(s!==state()||status(s).step!==step)return;
      if(done){close();ui.villageTab='album';navigate('village');return}
      if(ready)award(s,step,stock?.querySelector('input:checked')?.value);
      else guide(s,step);
    };
  }
  return function paintTrail(){
    if(ui.route!=='village'&&ui.route!=='field')return;
    const anchor=ui.route==='village'?view.querySelector('.v-layout'):view.querySelector('.fd-frame') &&
      (view.querySelector('.fld-rack')?view.querySelector('.fd-jobs'):view.querySelector('.fd-frame'));
    if(!anchor||view.querySelector('.trail-row'))return;
    const s=state(),{step,ready}=status(s),done=step<0;
    const access=done?'소풍 사진 보기':ready?(step===3?'곡물 고르기':'보상 보기'):'편지 읽기';
    const task=done?'친구들과 나눈 소풍의 추억':chapters[step].task;
    const chapter=done?'완결':(step+1)+'/4';
    anchor.insertAdjacentHTML('afterend',`<section class="trail-row${ready?' ready':''}" aria-label="${title}"><div class="trail-emblem" aria-hidden="true">${basket}</div>
      <div><small>마을 이야기　${chapter}</small><h3>${title}</h3><p>${task}</p></div>
      <button type="button" data-trail-book>${access} <span aria-hidden="true">›</span></button></section>`);
    view.querySelector('[data-trail-book]').onclick=()=>book(s);
  };
}
