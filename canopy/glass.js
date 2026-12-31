// A dozen glass panes line up with the hours of a clock. Each rule is an
// involution. A hidden pane can never be on its own axis of reflection.
const windows = [
 ['복숭아꽃',5,'#f797a4','#ae3159','#124e52','#3ca887',0,1],
 ['수련',8,'#b9dffe','#4c89e8','#152f65','#3bbeba',1,1],
 ['해바라기',13,'#ffd454','#d47624','#235141','#6eb155',2,2],
 ['도라지꽃',5,'#c3a5ff','#6352bb','#302d59','#8b7cc9',0,2],
 ['동백꽃',7,'#ff8269','#c93248','#154337','#5b9f6a',1,3],
 ['달맞이꽃',4,'#fff18a','#ffaf47','#123651','#45a4a9',2,3]
];
const cues=['중심을 지나 정반대에 있는 두 칸을 맞춰요.','세로선을 거울 삼아 왼쪽과 오른쪽을 맞춰요.','가로선을 거울 삼아 위와 아래를 맞춰요.'];
const symbols = [
 ['물방울','M0-11C-3-6-9 0-8 4A8 8 0 0 0 8 4Q8 0 0-11Z'],
 ['별','M0-12L3-4L12-4L5 2L7 11L0 6L-7 11L-5 2L-12-4L-3-4Z'],
 ['꽃','M-3-4C-9-15 9-15 3-4C15-10 16 7 5 3C13 14-5 15 0 5C-7 16-16 1-5 2C-16-1-8-12-3-4Z'],
 ['하트','M0-5C-8-17-19-1 0 11C19-1 8-17 0-5Z']
];
const stamp=i=>'glass:disc:'+i;
const progress=i=>'glass:step:'+i+':';
const pin='glass:window:';
const hour=k=>k||12;
const at=(k,d=92)=>[Math.round(d*Math.sin(k*Math.PI/6)),Math.round(-d*Math.cos(k*Math.PI/6))];
const mate=(rule,k)=>[(k+6)%12,(12-k)%12,(18-k)%12][rule];
const mark=(n,c='#fff6c7')=>'<path d="'+symbols[n][1]+'" stroke-linejoin="round" stroke-width="1.8" stroke="#142c38" fill="'+c+'"/>';
const button=(key,what,style='',extra='')=>'<button type="button" data-gw-action="'+key+'" class="'+style+'" '+extra+'>'+what+'</button>';
function pattern(i,step,round=0){
 const rule=(windows[i][6]+step)%3;
 const choices=[[2,5,9,7,11,0],[8,2,11,4,10,7],[1,5,7,10,2,8]][rule];
 const n=choices[(i+step+round)%choices.length];
 const other=mate(rule,n);
 const pieces=Array.from({length:12},(_,k)=>{
  const a=Math.min(k,mate(rule,k));
  return (a+Math.floor(a/3)+i+step*3+round)%4;
 });
 return {rule,n,other,pieces,answer:pieces[n]};
}
// Each embedded illustration gets independent paint IDs for the thumbnail,
// the full size puzzle and the hanging ornament.
let seq=0;
// The flower anchors three rays. Later stages drive the inner gear with the
// outer ring. Since the inner dial is always independent every state is solvable.
const gears=[[1,-2,0],[-2,3,0],[3,2,1],[-3,4,1],[4,3,-1],[-4,-3,-1]];
const prismKey=i=>'glass:ring:'+i+':';
const best=(s,i)=>{
 const prefix=prismKey(i),n=Number(s.claimed.find(x=>typeof x==='string'&&x.startsWith(prefix))?.slice(prefix.length));
 return Number.isSafeInteger(n)&&n>0?n:0;
};
const nextRing=s=>Math.max(0,gears.findIndex((_,k)=>!best(s,k)));
const turnSize=x=>((x+6)%12+12)%12-6;
const angle=k=>30*k;
const brass=(id,tag,colors)=>'<linearGradient id="'+id+tag+'" x1=".2" y1="0" x2=".8" y2="1">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
const metal=id=>brass(id,'metal',['#733c22','#ffdb82','#ffffda','#d39642','#7e481c','#ffe299','#fff2b2','#7f4f28'])+
 brass(id,'gleam',['#fff5c0','#fece60','#cb752c','#a94d2a'])+
 brass(id,'facet',['#fff','#fffdc1','#ffe787','#ffc251'])+
 brass(id,'glass',['#eafffa','#7be6d6','#408f9a','#143745']);
function prism(i){
 const [name,,light,core,deep,bright]=windows[i],id='gwCut'+(++seq);
 const fill=k=>'url(#'+id+k+')';
 const ring=(r,tag,stroke,w)=>'<circle r="'+r+'" fill="'+fill(tag)+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
 const positions=[0,4,8].map(k=>(k+i)%12);
 const jewels=['#fff17e','#77fff4','#ff9ebd'];
 const disk=(d,r)=>{
   let shapes='';
   for(let k=0;k<12;k++){
     const j=positions.indexOf(k),key=j>=0;
     const turn=angle(k);
     shapes+='<g transform="rotate('+turn+') translate(0 -'+r+')">'+
      '<path d="M0-16L-15-7L-13 9L0 16L13 9L15-7Z" fill="'+fill(key?'metal':'dark')+'" stroke="#092635" stroke-width="1.1"/>'+
      '<path d="M-14-7L0-16L14-7L0-11Z" fill="#fffadc" opacity=".57"/>'+
      (key?'<circle cy="1" r="13" fill="#674723"/><circle r="12.7" fill="#102539"/><g transform="rotate(-'+turn+')"><g class="gw-upright">'+mark((j+i)%4,jewels[j])+'</g></g>':
       '<path d="M-10-6L0-11L10-6L0 10Z" fill="'+fill('gem')+'" opacity=".77"/><path d="M-10-6L0-11V10Z" fill="#fffeed" opacity=".37"/>')+'</g>';
   }
   return '<g class="gw-orbit" data-orbit="'+d+'">'+shapes+'</g>';
 };
 let flower='',beams='',ticks='';
 for(let k=0;k<12;k++){
   const turn=angle(k);
   ticks+='<g transform="rotate('+turn+')"><path d="M0-145L-6-138L0-130L6-138Z" fill="'+fill('gem')+'" stroke="#543714"/><circle cy="-140" r="2" fill="#fff4bc"/></g>';
   flower+='<g transform="rotate('+turn+')"><path d="M0-7Q-20-37 0-59Q20-37 0-7" fill="'+fill('bud')+'" stroke="#301d2199"/><path d="M0-12L-7-40L0-55L5-37Z" fill="#fff5c6" opacity=".56"/></g>';
   const j=positions.indexOf(k);
   if(j>=0){
      flower+='<g transform="rotate('+turn+') translate(0 -44)"><circle r="15.5" fill="#1a2630" stroke="'+fill('metal')+'" stroke-width="3"/><g transform="rotate(-'+turn+')">'+mark((j+i)%4,jewels[j])+'</g></g>';
      beams+='<g transform="rotate('+turn+')" fill="'+jewels[j]+'"><path d="M0-137L23-31L0-8L-23-31Z" opacity=".32"/><rect x="-3" width="6" y="-140" height="129" rx="3"/><path d="M-5-130L0-144L5-130Z" fill="white"/></g>';
   }
 }
 return '<svg class="gw-prism" viewBox="-150 -150 300 300" role="img" aria-label="'+name+' 빛 고리"><defs>'+metal(id)+
 brass(id,'dark',[bright,deep,'#092637'])+brass(id,'gem',[light,bright,deep])+brass(id,'bud',[light,core,'#7d302c'])+'</defs>'+
 ring(148,'metal','#372727',2)+ring(134,'dark','#694822',3)+ring(98,'dark',fill('metal'),4)+ring(62,'dark',fill('metal'),4)+
 ticks+'<g class="gw-light">'+beams+'</g>'+disk(0,116)+disk(1,80)+flower+
 ring(15,'metal','#562915',1.5)+ring(10,'gleam','#562915',1)+'<circle cx="-2" cy="-4" r="4" fill="white" opacity=".9"/></svg>';
}

function rose(i,puzzle,help=false){
 const [name,n,light,core,deep,bright]=windows[i];
 const id='gwLead'+(++seq);
 const paint=(tag,a,b)=>'<linearGradient id="'+id+tag+'" x1="0" y1="0" x2=".72" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
 const fill=k=>'url(#'+id+k+')';
 const {pieces,rule}=puzzle||pattern(i,n%windows[i][7]);
 const focus=puzzle?.n;
 const highlight=help?puzzle?.other:null;
 const spoken=puzzle?name+' 창문. '+pieces.map((x,k)=>hour(k)+'시 '+(k===focus?'물음표':symbols[x][0])).join(' / '):name+' 색유리';
 let rays='',blossom='',icons='',axis='';
 for(let k=0;k<12;k++){
   const turn=k*30, selected=k===focus||k===highlight;
   const [x,y]=at(k),[u,v]=at(k,126);
   rays+='<g transform="rotate('+turn+')">'+
    '<path d="M0-37L-18-56L-29-112L0-123L29-112L18-56Z" fill="'+fill(k%2?'a':'b')+'"/>'+
    '<path d="M0-52Q-43-93 0-119Q43-93 0-52" fill="'+(k===focus?fill('facet'):fill('enamel'))+'" stroke="'+(selected?'#ffda47':'#f1ce80')+'" stroke-width="'+(selected?4:1.6)+'"/>'+
    '<path d="M0-53L-17-75L-30-111L-11-83Z" fill="#fff" opacity=".2" stroke="none"/>'+
    '<path d="M-18-77Q-16-105 0-116L8-106L-6-100Z" fill="#fffbe6" opacity=".21" stroke="none"/>'+
    '<path d="M8-107L13-99L-11-75L-15-82Z" fill="#ebffff" opacity=".16" stroke="none"/>'+
    '<path d="M0-57L-5-66L0-70L5-66Z" fill="'+light+'"/>'+
    '<path d="M-29-113L-23-118L0-123L22-118L29-113L0-134Z" fill="'+fill('p')+'"/>'+
    '<path d="M-20-57Q-6-75 0-54Q-6-60-11-45Z" fill="'+bright+'"/>'+
    '<circle cy="-127" r="3.6" fill="'+fill('metal')+'"/><path d="M-30-108L-27-118L-33-126L-38-117Z" fill="'+fill('glass')+'" stroke="'+fill('metal')+'" stroke-width="1.4"/></g>';
   icons+='<g transform="translate('+x+' '+y+')">'+
     (k===focus?'<text y="10" font-size="29" font-weight="900" fill="#392315">?</text>':mark(pieces[k],k===highlight?'#ffdc4e':'#fffae2'))+'</g>';
   if(puzzle)icons+='<circle cx="'+u+'" cy="'+v+'" r="9.2" fill="#132c32" stroke="#f8dda2" stroke-width="1"/><text x="'+u+'" y="'+(v+4)+'" font-size="11" font-weight="800" fill="#fffce2">'+hour(k)+'</text>';
 }
 for(let k=0;k<n;k++){
   const wide=Math.min(25,119/n);
   blossom+='<g transform="rotate('+(k*360/n)+')"><path d="M0 0Q-'+wide+' -27 -'+wide+' -37Q-'+wide+' -48 0 -52Q'+wide+' -48 '+wide+' -37Q'+wide+' -27 0 0" fill="'+fill('p')+'"/><path d="M0-15L-'+(wide*.7)+'-36L0-50Z" fill="#fffcde" opacity=".42" stroke="none"/></g>';
 }
 if(puzzle){
   const line=(a,b)=>'<path d="M'+a.join(' ')+'L'+b.join(' ')+'" stroke="#102b31" stroke-width="4"/><path d="M'+a.join(' ')+'L'+b.join(' ')+'" stroke="#ffde6e" stroke-width="2.6" stroke-dasharray="5 4"/>';
   if(rule===1)axis=line([0,-74],[0,74]);
   if(rule===2)axis=line([-74,0],[74,0]);
   if(help||rule===0)axis+=line(at(focus,73),at(puzzle.other,73));
   if(help&&rule!==0)axis+=line(at(focus),at(puzzle.other));
 }
 return '<svg class="gw-rose" viewBox="-143 -143 286 286" role="img" aria-label="'+spoken+'"><defs>'+metal(id)+brass(id,'enamel',[bright,deep,'#061e26',deep])+paint('a',bright,deep)+paint('b',deep,bright)+paint('p',light,core)+paint('g','#ffe89f','#a5642a')+'</defs>'+
   '<g stroke="#1d3939" stroke-width="1.7" stroke-linejoin="round"><circle r="141" fill="'+fill('metal')+'"/><circle r="137" fill="'+fill('gleam')+'" stroke-width=".7"/><circle r="135" fill="'+deep+'"/>'+rays+
   '<circle r="54" fill="'+deep+'" stroke="#ffdb98" stroke-width="3"/>'+blossom+
   '<circle r="14" fill="'+fill('metal')+'"/><circle r="9" fill="'+fill('gleam')+'"/><circle cx="-2" cy="-3" r="3" fill="white" stroke="none"/></g>'+
   axis+'<g text-anchor="middle">'+icons+'</g></svg>';
}
export function installGlass({state,ui,show,heading,close,render,save,log,xp,navigate}){
 const has=(s,i)=>s.claimed.includes(stamp(i));
 const pinned=s=>windows.findIndex((_,i)=>has(s,i)&&s.claimed.includes(pin+i));
 const count=s=>windows.filter((_,i)=>has(s,i)).length;
 const finished=s=>windows.findIndex((_,i)=>!has(s,i));
 function stepFor(s,i){
    if(has(s,i))return 0;
    const val=s.claimed.find(k=>typeof k==='string'&&k.startsWith(progress(i)));
    const step=Number(val?.slice(progress(i).length));
    return Number.isInteger(step)&&step>0&&step<windows[i][7]?step:0;
 }
 function replace(s,prefix,next){
    s.claimed=s.claimed.filter(k=>typeof k!=='string'||!k.startsWith(prefix));
    if(next)s.claimed.push(prefix+next);
 }
 function open(s,mode='shelf'){
   let i=finished(s),step=0,run=0,help=false,notice='',puzzle,missed=new Set();
   const opener=document.activeElement?.closest('.gw-open,.gw-launch,.gw-list,.gw-charm')?.classList[0]||'gw-open';
   const restore=()=>document.querySelector('#view .'+opener+',#view .gw-charm')?.focus({preventScroll:true});
   show(heading('색유리 공방')+'<div class="gw-room"></div>',{className:'gw-dialog',onClose:restore});
   const host=document.querySelector('#modalRoot .gw-room');
   let dial,turns,coupling,solved,pointer;
   const accessible=()=>['바깥','안쪽'].map((name,k)=>{
     const shift=turnSize(dial[k]);
     return name+' '+(shift?Math.abs(shift)+'칸 '+(shift>0?'오른쪽':'왼쪽'):'일치');
   }).join(' / ');
   function setup(j){
     i=j;mode='ring';dial=gears[i].slice(0,2);coupling=gears[i][2];turns=0;solved=help=false;pointer=null;
   }
   function ringPage(){
     const top=best(s,i),rule=coupling===0?'같은 무늬 세 개가 일직선에 오도록 돌려요.':coupling>0?'바깥을 돌리면 안쪽도 함께 돌아요.':'바깥을 돌리면 안쪽은 반대로 돌아요.';
     return '<h3 tabindex="-1">'+windows[i][0]+' 빛 고리　'+(i+1)+' / 6</h3><p>'+rule+'</p><div class="gw-wheel gw-ring">'+prism(i)+'</div>'+
      '<p class="gw-hint" role="status"></p><div class="gw-gear-keys">'+['바깥','안쪽'].map((name,k)=>'<div>'+button('left'+k,'↶','','aria-label="'+name+' 왼쪽으로 한 칸"')+'<strong>'+name+'</strong>'+button('right'+k,'↷','','aria-label="'+name+' 오른쪽으로 한 칸"')+'</div>').join('')+'</div>'+
      '<div class="gw-actions">'+button('shelf','장식 모음')+button('way','길잡이','','aria-pressed="false"')+'</div>'+
      '<small class="gw-record">'+(top?'최고 기록 '+top+'칸':'첫 성공 경험치 +2')+'　고리를 직접 밀어도 돼요.</small>';
   }
   function spin(gear,n){
     if(solved||!n)return;
     dial[gear]+=n;
     if(!gear)dial[1]+=n*coupling;
     turns+=Math.abs(n);
     solved=dial.every(v=>v%12===0);
     if(solved){
       const old=best(s,i),fresh=!old||turns<old;
       if(fresh){
         replace(s,prismKey(i),String(turns));
         if(!old){
           xp(2);log(windows[i][0]+' 빛 고리를 이었어요. 경험치 +2');
         }
         save();render();
       }
       const record=!old?'첫 성공　경험치 +2':fresh?'새 기록이에요!':'최고 기록 '+old+'칸';
       host.querySelector('.gw-record').textContent=record;
       host.querySelector('.gw-gear-keys').remove();
       host.querySelector('.gw-actions').innerHTML=button('shelf','장식 모음')+button('repeat','다시 하기')+button('next','다음 고리','gw-gold');
       host.querySelector('[data-gw-action=next]').focus({preventScroll:true});
     }
     updateRing();
   }
   function updateRing(){
     const wheel=host.querySelector('.gw-ring'),all=wheel.querySelectorAll('.gw-orbit');
     for(const [k,g] of all.entries()){
       g.style.transform='rotate('+angle(dial[k])+'deg)';
       for(const badge of g.querySelectorAll('.gw-upright'))badge.style.transform='rotate('+(-angle(dial[k]))+'deg)';
       g.classList.toggle('gw-aligned',dial[k]%12===0);
     }
     wheel.classList.toggle('gw-complete',solved);
     wheel.querySelector('svg').setAttribute('aria-label',windows[i][0]+' 빛 고리　'+accessible());
     const k=dial[0]%12===0?1:0,step=turnSize(dial[k]);
     const goal=(k?'안쪽':'바깥')+'을 '+(step<0?'오른쪽':'왼쪽')+'으로 '+Math.abs(step)+'칸 돌려요.';
     const status=solved?'빛을 모두 이었어요!':help?goal:!step?'':k?'이제 안쪽 무늬를 맞춰요.':'중심의 무늬에 바깥부터 맞춰요.';
     host.querySelector('.gw-hint').textContent=turns+'칸　'+status;
   }
   const dialPoint=(ev,node)=>{
      const rect=node.getBoundingClientRect(),x=ev.clientX-rect.left-rect.width/2,y=ev.clientY-rect.top-rect.height/2;
      return {r:300*Math.hypot(y,x)/rect.width,a:Math.atan2(y,x)*6/Math.PI};
   };
   host.addEventListener('pointerdown',e=>{
     const face=e.target.closest('.gw-prism');
     if(!face||pointer||solved||mode!=='ring'||e.button!==0||!e.isPrimary)return;
     const {r,a}=dialPoint(e,face);
     if(r<59||r>148)return;
     face.setPointerCapture(e.pointerId);pointer={id:e.pointerId,ring:r<98?1:0,a};
   });
   host.addEventListener('pointermove',e=>{
     if(pointer?.id!==e.pointerId||mode!=='ring'||solved||s!==state())return;
     const face=host.querySelector('.gw-prism');
     const {a,r}=dialPoint(e,face);if(r<25)return;
     const delta=turnSize(a-pointer.a);
     if(Math.abs(delta)<.66)return;
     const n=Math.round(delta);pointer.a+=n;spin(pointer.ring,n);
   });
   for(const type of ['lostpointercapture','pointerup','pointercancel'])host.addEventListener(type,e=>{
     if(e.pointerId===pointer?.id)pointer=null;
   });
   function start(idx){
     i=idx;
     step=stepFor(s,i);
     if(has(s,i))run++;
     prepare();
   }
   function prepare(){
     mode='repair';help=false;missed.clear();
     puzzle=pattern(i,step,run);
     notice=hour(puzzle.n)+'시의 물음표에 들어갈 무늬를 골라요.';
   }
   function shelf(){
     return '<h3 tabindex="-1">내 창문 장식　'+count(s)+' / 6</h3><p>유리 조각을 짝지어 꽃을 완성해요. 처음 완성할 때마다 경험치 4를 받아요.</p><div class="gw-shelf">'+
     windows.map(([name,,,,,,,total],j)=>{
       const done=has(s,j),active=pinned(s)===j;
       const label=active?'온실에 걸림':done?'완성':stepFor(s,j)?'이어 하기':total+'조각 맞추기';
       const rec=best(s,j);
       return '<div>'+button('disc'+j,rose(j)+'<strong>'+name+'</strong><small>'+label+'</small>',done?'gw-done':'',active?'aria-current="true"':'')+button('ring'+j,rec?'빛 고리 '+rec+'칸':'빛 고리','gw-play-ring','aria-label="'+name+' 빛 고리"')+'</div>';
     }).join('')+'</div>';
   }
   function repair(){
     const [name,,,,,,,total]=windows[i];
     const hint=help?hour(puzzle.other)+'시의 '+symbols[puzzle.answer][0]+' 무늬를 찾아보세요.':notice;
     return '<h3 tabindex="-1">'+name+'　'+(step+1)+' / '+total+'</h3><p>'+cues[puzzle.rule]+'</p><div class="gw-wheel">'+rose(i,puzzle,help)+'</div>'+
       '<p role="status" class="gw-hint">'+hint+'</p><div class="gw-options">'+symbols.map(([label],n)=>button('piece'+n,'<svg aria-hidden="true" viewBox="-17 -17 34 34">'+mark(n,'#ffd566')+'</svg>'+label,'',missed.has(n)?'disabled':'')).join('')+'</div>'+
       '<div class="gw-actions">'+button('shelf','장식 모음')+button('help',help?'도움 끄기':'짝 보기','','aria-pressed="'+help+'"')+'</div>';
   }
   function view(){
     const here=pinned(s)===i;
     return '<h3 tabindex="-1">'+windows[i][0]+'</h3><div class="gw-wheel">'+rose(i)+'</div><p role="status">'+(notice||(here?'온실 창가에 걸어 두었어요.':'완성한 장식을 온실 창가에 걸어 보세요.'))+'</p>'+
       '<div class="gw-actions">'+button('shelf','장식 모음')+button('again','다시 맞추기')+'</div><div class="gw-actions">'+button(here?'off':'on',here?'장식 내리기':'온실에 걸기')+
       button('garden','온실 보기','gw-gold')+'</div><div class="gw-actions">'+button('ring'+i,'빛 고리 돌리기','gw-play-ring')+'</div>';
   }
   function draw(focus){
     host.innerHTML=mode==='shelf'?shelf():mode==='ring'?ringPage():mode==='repair'?repair():view();
     if(mode==='ring')updateRing();
     if(!focus)host.closest('.rm-body')?.scrollTo(0,0);
     const btn=focus&&host.querySelector('[data-gw-action="'+focus+'"]:not(:disabled)');
     (btn||host.querySelector('h3'))?.focus({preventScroll:true});
   }
   host.addEventListener('click',e=>{
     if(!host.isConnected||s!==state())return;
     const btn=e.target.closest('[data-gw-action]');
     if(!btn||btn.disabled)return;
     let key=btn.dataset.gwAction;
     if(key==='shelf')mode='shelf';
     else if(/^ring[0-5]$/.test(key))setup(+key.at(-1));
     else if(mode==='ring'&&key==='way'&&!solved){help=!help;btn.setAttribute('aria-pressed',help);return updateRing()}
     else if(mode==='ring'&&/^(left|right)[01]$/.test(key))return spin(+key.at(-1),key.startsWith('left')?-1:1);
     else if(mode==='ring'&&solved&&(key==='repeat'||key==='next'))setup(key==='next'?(i+1)%6:i);
     else if(mode==='shelf'&&/^disc[0-5]$/.test(key)){
       i=+key.at(-1);notice='';
       if(has(s,i))mode='view';else start(i);
     }else if(mode==='view'&&key==='again')start(i);
     else if(mode==='view'&&key==='garden'){close();navigate('garden');return}
     else if(mode==='view'&&(key==='on'||key==='off')&&has(s,i)){
       replace(s,pin,key==='on'?String(i):null);
       save();render();notice=key==='on'?'온실 창가에 걸었어요.':'장식 모음에 보관했어요.';
       key=key==='on'?'off':'on';
     }else if(mode==='repair'&&key==='help')help=!help;
     else if(mode==='repair'&&/^piece[0-3]$/.test(key)){
       const choice=+key.at(-1),was=has(s,i);
       if(choice!==puzzle.answer){
          missed.add(choice);help=missed.size>=2;
          notice='다른 무늬예요. 짝 보기를 눌러 확인해 보세요.';
          return draw('piece'+symbols.findIndex((_,n)=>!missed.has(n)));
       }
       step++;
       const done=step===windows[i][7];
       if(!was){
          replace(s,progress(i),done?null:String(step));
          if(done){
            s.claimed.push(stamp(i));replace(s,pin,String(i));xp(4);
            log(windows[i][0]+' 색유리를 완성했어요. 경험치 +4');
          }
          save();render();
       }
       if(done){mode='view';notice=was?'다시 맞췄어요!':'경험치 +4　온실 창가에 새 장식을 걸었어요.'}
       else prepare();
       return draw();
     }else return;
     draw(key);
   });
   if(mode==='ring')setup(nextRing(s));else if(mode==='repair')start(Math.max(0,i));else mode='shelf';
   draw();
 }
 return function drawGlass(){
   if(!['breed','garden'].includes(ui.route))return;
   const s=state(),root=document.querySelector('#view');
   if(!s||root.querySelector('.gw-open,.gw-charm'))return;
   if(ui.route==='garden'){
     const i=pinned(s),frame=root.querySelector('.tr-stage');
     if(i<0||!frame)return;
     frame.insertAdjacentHTML('beforeend','<button type="button" class="gw-charm" aria-haspopup="dialog" aria-label="'+windows[i][0]+' 색유리 장식 모음">'+rose(i)+'</button>');
     frame.querySelector('.gw-charm').addEventListener('click',()=>open(s));
     return;
   }
   const anchor=root.querySelector('.lab-top,.upgrade-panel');
   if(!anchor)return;
   const next=finished(s),index=next<0?Math.max(0,pinned(s)):next;
   anchor.insertAdjacentHTML('beforebegin','<section class="gw-work"><span class="gw-cameo">'+rose(index)+'</span><div><h3>색유리 공방</h3><p>대칭 무늬를 찾아 온실 창문에 걸 꽃을 만들어요.</p></div><div class="gw-tools"><button type="button" aria-haspopup="dialog" class="gw-open">'+(next<0?'다시 맞추기':stepFor(s,index)?'이어 하기':'무늬 맞추기')+'</button><button type="button" aria-haspopup="dialog" class="gw-launch">빛 고리</button><button type="button" aria-haspopup="dialog" class="gw-list">모음 '+count(s)+'/6</button></div></section>');
   root.querySelector('.gw-open').addEventListener('click',()=>open(s,'repair'));
   root.querySelector('.gw-launch').addEventListener('click',()=>open(s,'ring'));
   root.querySelector('.gw-list').addEventListener('click',()=>open(s));
 };
}
