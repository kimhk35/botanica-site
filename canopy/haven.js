// No extra save data. Reuse the existing village roster and care actions.
const lenses=new WeakSet();
const icon=(slot)=>`<i class="hh-chip" aria-hidden="true" style="background-position:${slot%4*100/3}% ${Math.floor(slot/4)*100/3}%"></i>`;
const make=(tag,cls,txt)=>{
  const el=document.createElement(tag);el.className=cls;
  if(txt!=null)el.textContent=txt;
  return el;
};
const magnifier='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" fill="#bcebc6" stroke="currentColor" stroke-width="3"/><path d="M15 15L22 22" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M6 10Q6 6 10 6" stroke="#fff" stroke-width="2" fill="none"/></svg>';
function blossoms(world){
  // Local painted layers frame the lawn without disturbing treasure and drag coordinates.
  const pond=world.dataset.vale==='pond',forest=world.dataset.vale==='forest';
  const colors=world.classList.contains('season-winter')?['#edfdf9','#b3dbe1','#54848b','#244156']:world.classList.contains('season-autumn')?
    ['#ffdf82','#feb554','#bc6824','#803f20']:pond?['#c5efae','#9dcd71','#4b9063','#0f5247']:['#e2ee86','#9aba4b','#43782f','#164d39'];
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const flower=(x,y,k,c)=>`<g transform="translate(${x} ${y}) rotate(-13) scale(${k})">
    <path d="M0 0Q15 40 -5 92" fill="none" stroke="${colors[3]}" stroke-width="5"/>
    ${repeat(6,i=>`<ellipse transform="rotate(${i*60})" cy="-12" rx="8.3" ry="13" fill="${c}" stroke="#6b321732" stroke-width="1.2"/>`)}
    <circle cy="1" r="8" fill="#c87118"/><circle r="6.5" fill="#ffbc27"/><ellipse cx="-2" cy="-3" rx="4" ry="2" fill="#ffe698"/></g>`;
  const sprig=(s)=>`<svg class="hh-frond" aria-hidden="true" viewBox="0 0 360 214">
    <defs><linearGradient id="hhBlade${s}" x1="0" y1=".1" x2=".68" y2=".9">${colors.map((c,i)=>`<stop offset="${i/3}" stop-color="${c}"/>`).join('')}</linearGradient></defs>
    ${repeat(25,i=>{
      const x=8+(i*83+s*32)%255,h=38+((i*97+s*82)%92)*(1-x/330),a=(i*77+s*13)%115-49;
      return `<g transform="translate(${x} ${219+((i*11)%25)}) rotate(${a}) scale(${h/100})"><path d="M0 0Q-48-68 11-111C13-74 45-43 0 0" fill="url(#hhBlade${s})"/><path d="M0 0Q-7-54 10-102" fill="none" stroke="#f8f3a448" stroke-width="2"/></g>`
    })}
    ${flower(45,91+s*20,1.19,forest?'#ffe9a0':s?'#fff6e7':'#ffc4b3')}
    ${flower(94,135-s*19,.8,pond?'#ffd0ec':'#ffedba')}
    ${flower(147,159,.71,forest?'#bbabfb':'#fff9db')}
    ${flower(222,186,.57,'#ffdb87')}</svg>`;
  const edge=make('div','hh-edge');
  edge.innerHTML=sprig(0)+sprig(1);
  edge.setAttribute('aria-hidden','true');
  world.append(edge);
  if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
    world.addEventListener('pointermove',e=>{
      if(e.buttons||document.body.classList.contains('reduce-motion')||world.classList.contains('vale-moving'))return;
      const b=world.getBoundingClientRect();
      edge.style.translate=((.5-(e.clientX-b.left)/b.width)*17)+'px 0';
    });
    world.addEventListener('pointerleave',()=>edge.style.translate='0 0');
  }
}
function nearView(root,world,s){
  const card=world.closest('.v-world-card'),care=root.querySelector('.v-care');
  const pet=world.querySelector('.vanimal.sel'),picture=care?.querySelector('.v-portrait svg');
  const roster=Array.from(card.querySelectorAll('.vale-pal'));
  const current=roster.find(n=>n.getAttribute('aria-pressed')==='true');
  if(!pet||!picture||!current){lenses.delete(s);return}
  const toggle=make('button','hh-lens');
  toggle.type='button';toggle.innerHTML=magnifier+'<span>가까이</span>';
  toggle.setAttribute('aria-label','친구 가까이 보기');
  toggle.setAttribute('aria-controls','hh-focus');
  card.querySelector('.v-zones').append(toggle);
  const pane=make('section','hh-focus');
  pane.id='hh-focus';pane.setAttribute('aria-label','친구 가까이 보기');
  pane.dataset.area=world.dataset.vale;
  pane.dataset.light=Array.from(world.classList).find(v=>v.startsWith('tod-'))?.slice(4)||'day';
  world.after(pane);
  function show(on){
    if(on){
      lenses.add(s);
      if(!pane.children.length)populate();
    }else lenses.delete(s);
    toggle.setAttribute('aria-pressed',String(on));
    toggle.querySelector('span').textContent=on?'전체':'가까이';
    toggle.setAttribute('aria-label',on?'마을 전체 보기':'친구 가까이 보기');
    world.hidden=on;pane.hidden=!on;
  }
  function populate(){
    const name=current.querySelector('b').textContent;
    const header=make('div','hh-title');
    header.setAttribute('aria-live','polite');
    header.append(make('b','',name),make('small','',current.querySelector('small').textContent));
    const scene=make('div','hh-scene');
    const face=make('button','hh-pet');
    face.type='button';face.setAttribute('aria-label',name+' 쓰다듬기');face.dataset.hv='pet';
    // Keep gradients distinct from the existing portrait in the care panel.
    const art=picture.cloneNode(true),ids=new Map();
    for(const el of art.querySelectorAll('[id]')){ids.set(el.id,'hh-'+el.id);el.id='hh-'+el.id}
    if(ids.size)for(const el of art.querySelectorAll('*'))for(const a of el.attributes){
      if(!a.value.includes('#'))continue;
      const v=a.value.replace(/#([\w.-]+)/g,(m,id)=>ids.has(id)?'#'+ids.get(id):m);
      if(v!==a.value)a.value=v;
    }
    art.setAttribute('aria-hidden','true');
    face.append(art,make('span','','쓰다듬기'));
    scene.append(header,face);
    pane.append(scene);
    if(roster.length>1)for(const dir of [-1,1]){
      const button=make('button','hh-arrow',dir<0?'‹':'›');
      button.type='button';button.dataset.hv=dir<0?'prev':'next';
      button.setAttribute('aria-label',dir<0?'이전 친구':'다음 친구');
      button.onclick=()=>{
        roster[(roster.indexOf(current)+roster.length+dir)%roster.length].click();
        (root.querySelector('[data-hv='+button.dataset.hv+']')||root.querySelector('.vale-pal[aria-pressed=true]'))?.focus({preventScroll:true});
      };
      scene.append(button);
    }
    const strip=make('div','hh-acts');
    const cmds=[['feed','먹이','배부름','[data-action=v-feed-open]'],['water','물 주기','촉촉함','[data-kind=water]'],['brush','빗질','깔끔함','[data-kind=brush]'],['play','놀기','즐거움','[data-kind=play]']];
    const stats=care.querySelectorAll('.care-list .bar-num');
    const react=(kind,control)=>{
      control.click();
      const dest=root.querySelector('[data-hv='+kind+']');
      if(kind==='feed'||!dest)return;
      dest.focus({preventScroll:true});
      const show=root.querySelector('.hh-pet');
      if(!show||document.body.classList.contains('reduce-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
      const fx=make('i','hh-effect',kind==='water'?'💧':kind==='brush'?'✦':kind==='play'?'♫':'♥');
      fx.setAttribute('aria-hidden','true');show.append(fx);
      fx.onanimationend=()=>fx.remove();
    };
    face.onclick=()=>react('pet',pet);
    cmds.forEach(([id,label,stat,selector],idx)=>{
      const target=care.querySelector('.v-actions '+selector);if(!target||!stats[idx])return;
      const n=Number(stats[idx].textContent);
      const b=make('button','hh-act');
      b.type='button';b.dataset.hv=id;b.disabled=target.disabled;
      b.setAttribute('aria-label',name+' '+label+' '+stat+' '+n+'%');
      b.append(make('span','',label),make('b','',n+'%'));
      const gauge=make('i','');gauge.style.setProperty('--score',n+'%');b.append(gauge);
      b.classList.toggle('hh-need',n<40);
      b.onclick=()=>react(id,target);
      strip.append(b);
    });
    pane.append(strip);
  }
  toggle.onclick=()=>show(!lenses.has(s));
  card.addEventListener('keydown',e=>{
    if(!pane.hidden&&e.key==='Escape'){e.preventDefault();e.stopPropagation();show(false);toggle.focus({preventScroll:true})}
  });
  const placement=card.querySelector('[data-props-toggle]');
  placement?.addEventListener('click',()=>{show(false);toggle.disabled=placement.getAttribute('aria-pressed')!=='true'});
  card.querySelectorAll('[data-action=v-zone]').forEach(el=>el.addEventListener('click',()=>lenses.delete(s)));
  show(lenses.has(s));
}
export function haven(root,s){
  const tabs=root.querySelector('.tab-row[data-vale-ready]'),world=root.querySelector('.v-world');
  if(!tabs||tabs.classList.contains('hh-tabs'))return;
  tabs.classList.add('hh-tabs');
  const head=root.querySelector('.page-heading');
  head.classList.add('hh-banner');
  head.querySelector('.page-title').textContent='동물마을';
  const icons=[13,9,12,15,7,5,6];
  Array.from(tabs.querySelectorAll('[data-action=v-tab]')).forEach((tab,i)=>{
    let label=tab.textContent.replace(/^[^\p{L}\d]+/u,'').trim();
    const count=label.match(/\((\d+)\)$/);
    if(count)label=label.slice(0,-count[0].length).trim();
    tab.textContent=label;tab.insertAdjacentHTML('afterbegin',icon(icons[i]));
    if(count)tab.append(make('small','hh-count',count[1]));
    tab.addEventListener('click',()=>lenses.delete(s));
  });
  if(!world)return;
  const card=world.closest('.v-world-card');
  card.classList.add('hh-card');
  const notes=make('div','hh-notes');
  for(const el of root.querySelectorAll('.tale-bar,.contest-bar,.brook-entry'))notes.append(el);
  card.append(notes);
  head.querySelector('.page-desc').textContent='친구를 눌러 쓰다듬고 가까이에서 돌봐요.';
  const star=head.querySelector('.v-stars');
  if(star)head.firstElementChild.append(star);
  blossoms(world);
  nearView(root,world,s);
}
