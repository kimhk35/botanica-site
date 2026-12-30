// Each completed leaf of the book doubles as the garden's daily reward receipt.
// Only catalogue IDs are stored so a save never needs to embed a piece of artwork.
const ribbons=['솔잎','살구','꿀빛'];
const known=(table,id)=>Object.prototype.hasOwnProperty.call(table,id)?table[id]:null;
function readBook(s,plants){
  const days=new Map();
  for(const entry of s.claimed){
    if(typeof entry!=='string'||!entry.startsWith('press1:')) continue;
    const [,key,id,tape]=entry.split(':');
    const d=Number(key),p=known(plants,id);
    if(p&&Number.isInteger(d)&&d>=1&&d<=s.day&&!days.has(d)&&['0','1','2'].includes(tape))
      days.set(d,{day:d,p,tape:Number(tape)});
  }
  return [...days.values()].sort((a,b)=>a.day-b.day);
}

function drawLots(list,seed){
  const deck=[...list];
  for(let i=deck.length-1;i>0;i--){
    seed=Math.imul(seed^(seed>>>16),0x7feb352d);
    seed=Math.imul(seed^(seed>>>15),0x846ca68b)>>>0;
    const j=Math.floor((seed/4294967296)*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  return deck;
}

function study(s,all,plants,pages){
  const seed=Math.imul(s.day,2654435761)>>>0;
  const families=new Set(pages.map(x=>x.p.family));
  const fresh=p=>!families.has(p.family);
  const discovered=drawLots(s.discovered.map(id=>known(plants,id)).filter(Boolean),seed);
  const home=drawLots([...new Set([...s.plots.map(x=>x?.speciesId),...Object.keys(s.seeds).filter(id=>s.seeds[id]>0)])].map(id=>known(plants,id)).filter(Boolean),seed+1);
  const library=drawLots(all,seed+2);
  const pool=[...discovered,...home,...library];
  const recent=pages[pages.length-1]?.p;
  // Start with discoveries. Once those families are in the book the library
  // lends a specimen so even a garden with three seeds can finish its album.
  const answer=pool.find(fresh)||discovered.find(p=>p.family!==recent?.family)||pool.find(p=>p.family!==recent?.family);
  const choices=[answer];
  for(const distinct of [true,false]){
    for(const p of pool){
      if(choices.length===3)break;
      if(!choices.some(q=>q.baseIndex===p.baseIndex||q.family===p.family||(distinct&&q.group===p.group)))choices.push(p);
    }
  }
  const from=discovered.includes(answer)?'내가 발견한 식물':home.includes(answer)?'온실의 식물':'식물원 대여 표본';
  return {answer,choices:drawLots(choices,seed+3),from};
}

export function installPress({state,ui,plants,art,esc,show,heading,close,render,save,toast,log,xp,groups,base}){
  const all=base.map((_,i)=>plants['p'+(i+1)+'v0']).filter(Boolean);
  const total=new Set(all.map(p=>p.family)).size;
  const familyCount=pages=>new Set(pages.map(x=>x.p.family)).size;
  const figure=(p,cls)=>'<span class="pr-art '+cls+'" aria-hidden="true">'+art(p,100)+'</span>';
  const act=(action,label,cls='',attr='')=>'<button type="button" data-pr="'+action+'" class="'+cls+'" '+attr+'>'+label+'</button>';
  function open(){
    const s=state(),day=s.day;
    let pages=readBook(s,plants),idx=pages.length-1,n=familyCount(pages);
    let done=pages[idx]?.day===day,reading=done;
    const {answer,choices,from}=study(s,all,plants,pages);
    const eliminated=new Set();
    let hint=false,correct=false,tape=(day-1)%3,bonus='';
    const recent=()=>document.querySelector('#view .pr-open')?.focus({preventScroll:true});
    show(heading('압화 수첩')+'<div class="pr-book"></div>',{className:'pr-dialog',onClose:recent});
    const dialog=document.querySelector('#modalRoot .pr-dialog');
    const book=dialog.querySelector('.pr-book');
    const names=p=>'<strong>'+esc(p.name)+'</strong><i>'+esc(p.scientific)+'</i><span>'+esc(groups[p.group].name)+' / '+esc(p.family)+'</span>';
    function puzzle(){
      const notice=hint?'같은 과 이름을 찾아보세요':eliminated.size?'다른 표본이에요. 남은 그림을 살펴보세요':'돋보기 속 식물은 어느 화분일까요?';
      return '<div class="pr-desk"><div class="pr-glass">'+figure(answer,'pr-zoom')+'</div><div class="pr-tag"><small>DAY '+day+' / '+from+'</small><strong>'+notice+'</strong>'+
        (hint?'<b>'+esc(answer.family)+'</b>':act('hint','과 이름 힌트','pr-chip'))+'</div></div>'+
        '<div class="pr-choices">'+choices.map((p,i)=>act('pick'+i,figure(p,'')+'<strong>'+esc(p.name)+'</strong><small>'+esc(p.family)+'</small>','pr-option',eliminated.has(i)?'disabled':'')).join('')+'</div>'+
        '<p class="pr-foot">오늘의 압화 보상　◈ 10　+5 EXP</p>';
    }
    function pageView(){
      const page=reading?pages[idx]:{day,p:answer,tape};
      const p=page.p;
      const foot=reading?(bonus&&page.day===day?bonus:groups[p.group].care):'마음에 드는 테이프로 표본을 붙여 보세요';
      return '<div class="pr-leaf pr-tone'+page.tape+'"><div class="pr-number">DAY '+page.day+'　 /　 '+(reading?'No. '+String(idx+1).padStart(3,'0'):'정답이에요!')+'</div>'+
          '<div class="pr-specimen">'+figure(p,'pr-pressed')+'<span class="pr-seal">'+(reading?'수집 완료':'식물 표본')+'</span></div>'+
          '<div class="pr-names">'+names(p)+'</div><p class="pr-foot" role="status">'+esc(foot)+'</p></div>'+
          (reading?'<div class="pr-turn">'+act('prev','‹ 이전','pr-chip',idx===0?'disabled':'')+'<b>'+(idx+1)+' / '+pages.length+'</b>'+act('next','다음 ›','pr-chip',idx===pages.length-1?'disabled':'')+'</div>':
            '<div class="pr-turn">'+ribbons.map((label,i)=>act('tape'+i,label,'pr-tape pr-tone'+i,'aria-pressed="'+(tape===i)+'"')).join('')+'</div>'+act('paste','수첩에 붙이고 보상 받기','pr-paste'));
    }
    function draw(focus){
      book.innerHTML='<nav class="pr-nav">'+act('today',done?'오늘의 압화':'오늘의 관찰','','aria-pressed="'+(!reading||done&&idx===pages.length-1)+'"')+
        act('read','모은 압화 '+pages.length+'장','',(!pages.length?'disabled ':'')+'aria-pressed="'+(reading&&(!done||idx!==pages.length-1))+'"')+'</nav>'+
        (reading||correct?pageView():puzzle())+
        '<div class="pr-meter"><span>식물 과 '+n+' / '+total+'</span><progress value="'+n+'" max="'+total+'" aria-label="모은 식물 과"></progress><span>'+(n===total?'모두 수집!':done?'내일 새 표본':'3과마다 비료 +1')+'</span></div>';
      // Short rosettes and tall trees need different lens centers. The soil
      // of the renderer sits at y=117. Frame the plant above the rim.
      const svg=book.querySelector('.pr-zoom>svg,.pr-pressed>svg');
      if(svg){
        const heights=[...svg.children].filter(e=>e.tagName==='g').map(e=>e.getBBox()).filter(b=>b.height>3).map(b=>b.y);
        const top=Math.min(72,...heights);
        const lens=svg.parentNode.classList.contains('pr-zoom');
        const h=lens?Math.max(34,(109-top)*.71):Math.max(49,114-top);
        const w=lens?h:h*1.52;
        const y=lens?top+(110-top-h)*.38:110-h;
        svg.setAttribute('viewBox',[80-w/2,y,w,h].join(' '));
      }
      if(focus){
        const target=book.querySelector('[data-pr="'+focus+'"]:enabled')||book.querySelector('.pr-option:enabled,.pr-turn button:enabled,.pr-nav button:enabled');
        target?.focus({preventScroll:true});
      }
    }
    book.addEventListener('click',e=>{
      const action=e.target.closest('[data-pr]')?.dataset.pr;
      if(!action)return;
      if(state()!==s||s.day!==day){close();return;}
      if(action==='read'&&pages.length){reading=true;idx=pages.length-1;}
      else if(action==='today'){reading=done;idx=pages.length-1;}
      else if(reading){
        if(action==='prev'&&idx>0)--idx;
        if(action==='next'&&idx+1<pages.length)++idx;
      }else if(action==='hint')hint=true;
      else if(!correct&&action.startsWith('pick')){
        const i=Number(action.slice(4));
        if(choices[i]===answer)correct=true;else eliminated.add(i);
      }else if(correct&&/^tape[012]$/.test(action))tape=Number(action.slice(4));
      else if(correct&&action==='paste'&&!done){
        if(readBook(s,plants).some(x=>x.day===day)){close();return;}
        s.claimed.push(['press1',day,answer.id,tape].join(':'));
        pages=readBook(s,plants);
        idx=pages.length-1;
        const extra=familyCount(pages)>n&&(n+1)%3===0;
        n=familyCount(pages);
        bonus='획득　◈ 10　+5 EXP'+(extra?'　비료 +1':'');
        done=reading=true;
        s.coins+=10;s.stats.earned+=10;
        if(extra)s.fertilizer++;
        xp(5);log('압화 수첩에 '+answer.name+' 표본을 붙였어요. '+bonus);
        save();render();toast(bonus);
      }
      draw(action);
    });
    draw();
  }
  return function drawPress(){
    const anchor=ui.route==='garden'?'.garden-panel':ui.route==='catalog'?'.taxonomy-groups':null;
    const host=anchor&&document.querySelector('#view '+anchor);
    if(!host||document.querySelector('#view .pr-open'))return;
    const s=state(),pages=readBook(s,plants),done=pages[pages.length-1]?.day===s.day;
    host.insertAdjacentHTML('afterend','<button type="button" class="pr-open" aria-haspopup="dialog"><span class="pr-icon" aria-hidden="true"></span><span><strong>압화 수첩</strong><small>'+(done?'오늘의 표본을 붙였어요':'돋보기 속 식물 찾기')+'</small></span><b>'+(done?pages.length+'장 보기':'오늘의 관찰')+' ›</b></button>');
    const btn=host.nextElementSibling;
    btn.addEventListener('click',open);
    btn.addEventListener('keydown',e=>{if(e.code==='Space')e.stopPropagation()});
  };
}
