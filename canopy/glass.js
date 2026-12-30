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
    '<path d="M0-52Q-43-93 0-119Q43-93 0-52" fill="'+(k===focus?'#fff1bf':deep)+'" stroke="'+(selected?'#ffda47':'#f1ce80')+'" stroke-width="'+(selected?4:1.6)+'"/>'+
    '<path d="M0-53L-17-75L-30-111L-11-83Z" fill="#fff" opacity=".2" stroke="none"/>'+
    '<path d="M0-57L-5-66L0-70L5-66Z" fill="'+light+'"/>'+
    '<path d="M-29-113L-23-118L0-123L22-118L29-113L0-134Z" fill="'+fill('p')+'"/>'+
    '<path d="M-20-57Q-6-75 0-54Q-6-60-11-45Z" fill="'+bright+'"/>'+
    '<circle cy="-127" r="3" fill="#fff6b1"/></g>';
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
 return '<svg class="gw-rose" viewBox="-143 -143 286 286" role="img" aria-label="'+spoken+'"><defs>'+paint('a',bright,deep)+paint('b',deep,bright)+paint('p',light,core)+paint('g','#ffe89f','#a5642a')+'</defs>'+
   '<g stroke="#1d3939" stroke-width="1.7" stroke-linejoin="round"><circle r="140" fill="'+fill('g')+'"/><circle r="135" fill="'+deep+'"/>'+rays+
   '<circle r="54" fill="'+deep+'" stroke="#ffdb98" stroke-width="3"/>'+blossom+
   '<circle r="14" fill="'+fill('g')+'"/><circle r="7" fill="#ffeeba"/><circle cx="-2" cy="-3" r="3" fill="white" stroke="none"/></g>'+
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
   const restore=()=>document.querySelector('#view .gw-open,#view .gw-charm')?.focus({preventScroll:true});
   show(heading('색유리 공방')+'<div class="gw-room"></div>',{className:'gw-dialog',onClose:restore});
   const host=document.querySelector('#modalRoot .gw-room');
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
       return button('disc'+j,rose(j)+'<strong>'+name+'</strong><small>'+label+'</small>',done?'gw-done':'',active?'aria-current="true"':'');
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
       button('garden','온실 보기','gw-gold')+'</div>';
   }
   function draw(focus){
     host.innerHTML=mode==='shelf'?shelf():mode==='repair'?repair():view();
     const btn=focus&&host.querySelector('[data-gw-action="'+focus+'"]:not(:disabled)');
     (btn||host.querySelector('h3'))?.focus({preventScroll:true});
   }
   host.addEventListener('click',e=>{
     if(!host.isConnected||s!==state())return;
     const btn=e.target.closest('[data-gw-action]');
     if(!btn||btn.disabled)return;
     let key=btn.dataset.gwAction;
     if(key==='shelf')mode='shelf';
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
   if(mode==='repair')start(Math.max(0,i));else mode='shelf';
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
   anchor.insertAdjacentHTML('beforebegin','<section class="gw-work"><span class="gw-cameo">'+rose(index)+'</span><div><h3>색유리 공방</h3><p>대칭 무늬를 찾아 온실 창문에 걸 꽃을 만들어요.</p></div><div class="gw-tools"><button type="button" aria-haspopup="dialog" class="gw-open">'+(next<0?'다시 맞추기':stepFor(s,index)?'이어 하기':'무늬 맞추기')+'</button><button type="button" aria-haspopup="dialog" class="gw-list">장식 모음 '+count(s)+'/6</button></div></section>');
   root.querySelector('.gw-open').addEventListener('click',()=>open(s,'repair'));
   root.querySelector('.gw-list').addEventListener('click',()=>open(s));
 };
}
