/* Raised plots use the same land IDs as the farm engine. The original crop art,
   risks, protective equipment and weather are projected without changing a save. */
export function installField({state,ui,weather,season,seasonDay,esc,fieldTile,crops,stage,cropPatch,random,soilArt,weedsArt,pestArt,helperArt,rotArt,riskArt,risk,disaster,machinesArt,weatherArt,facilitiesArt}) {
  const names = {paddy:'논',dry:'밭'};
  const tasks = {farm:'씨앗을 심을 땅을 눌러 보세요. 논에는 벼를 심고 밭에는 보리와 옥수수를 심을 수 있어요.',prep:'제철 곡물은 더 빨리 자라고 한 포대를 더 거둬요.',mach:'일손을 덜어 줄 농기계를 골라 보세요.',store:'수출 주문에 필요한 곡물을 먼저 확인한 뒤 남은 포대를 팔아 보세요.',port:'들어온 배와 수출 주문을 살펴보고 창고의 곡물을 거래해 보세요.',lab:'같은 곡물의 서로 다른 품종을 섞어 새 품종을 길러 보세요.'};
  let zoom = false, position = 0, selected = '', slot = -1, lastView = null;

  const rowName = (land,n)=> names[land]+' '+(n+1);
  const fine = n => Math.round(n*10)/10;
  const palette = {
    bank:['#a1c152','#587d3a','#385a32'], loam:['#dfab6f','#be7c44','#8c542e'],
    wet:['#90d9cc','#549daa','#287282'], earth:['#be7750','#925531','#623819'],
    front:['#ab6f40','#895230','#61391d'], roof:['#fe9360','#c55832','#8b3d2d'],
    hut:['#c96134','#ac472e','#70321b'], deck:['#e8b56c','#c48142','#8f5327']
  };
  const gradients = Object.entries(palette).map(([k,v])=>`<linearGradient id="fld-${k}" x2=".2" y2="1">${v.map((c,i)=>`<stop offset="${i/2}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('');
  const defs = gradients + `<pattern id="fld-dots" width="27" height="18" patternUnits="userSpaceOnUse"><ellipse cx="3" cy="9" rx="1.7" ry="1" fill="#583118" opacity=".35"/><path d="M13 3h3m-1 11h5" stroke="#ffda95" stroke-width="1.8" stroke-linecap="round" opacity=".42"/><circle cx="25" cy="6" r="1.5" fill="#854616" opacity=".3"/></pattern>
  <path id="fld-sprig" d="M0 0q-2-6-8-8q7-1 9 5q-1-10 3-12l-1 11q3-5 8-4L2 1" fill="#658334"/>
  <g id="fld-bloom"><path d="M0 0q2-8-3-13M0-2l7-6" stroke="#5a7c30" stroke-width="2" fill="none"/><circle cx="-3" cy="-13" r="4" fill="#fffae6"/><circle cx="-3" cy="-13" r="1.9" fill="#eda039"/></g>`;
  const barn = `<g transform="translate(95 238)">
   <ellipse cy="3" rx="87" ry="14" fill="#393219" opacity=".24"/>
   <path d="M-52-55L-8-89 32-55V0L-52-4Z" fill="url(#fld-hut)"/><path d="M32-55L68-67V-16L32 0Z" fill="#793a26"/>
   <path d="M-49-3L31 1 66-14M-49-47V-5M30-48V-2M66-58V-14" fill="none" stroke="#f8dba1" stroke-width="4"/>
   <path d="M-61-51L-8-96 27-106 78-66 37-48Z" fill="url(#fld-roof)"/>
   <path d="M-8-95L38-50M3-99L50-55M14-102L61-59M25-105L72-64" stroke="#8d4123" stroke-width="3" opacity=".45"/>
   <path d="M-60-49L-8-94 39-48 77-63M-8-94L27-104" fill="none" stroke="#ffe7bc" stroke-width="6" stroke-linejoin="round"/>
   <path d="M-31-4V-41H10V-2Z" fill="#61331e" stroke="#f8d7a1" stroke-width="4"/>
   <path d="M-30-41L10-3M-31-3L9-41" stroke="#f2c98d" stroke-width="3"/>
   <rect x="-18" y="-67" width="16" height="14" rx="2" fill="#433322" stroke="#ffe1b2" stroke-width="3"/>
   <path d="M44-42L57-48V-32L44-26Z" fill="#492d21" stroke="#e7bd81" stroke-width="3"/>
  </g>`;
  function greenery() {
    const r = random(843);
    return Array.from({length:88},(_,i)=>{
      const y=198+364*r(), inset=r()*88;
      const x=i%2?1000-inset:inset;
      return `<use href="#fld-${i%4?'sprig':'bloom'}" transform="translate(${fine(x)} ${fine(y)}) scale(${fine(.5+r()*.62)})" opacity=".9"/>`;
    }).join('');
  }
  const poly = (p,fill,extra='')=>`<polygon points="${p.map(x=>x.map(fine).join(',')).join(' ')}" fill="${fill}" ${extra}/>`;
  const shift = (p,x,y)=>p.map(([a,b])=>[a+x,b+y]);
  const between = (p,x,y)=>[0,1].map(i=>fine((p[0][i]*(1-x)+p[1][i]*x)*(1-y)+(p[3][i]*(1-x)+p[2][i]*x)*y));
  const inset = (p,x,y)=>[[x,y],[1-x,y],[1-x,1-y],[x,1-y]].map(([u,v])=>between(p,u,v));
  const line=(p,x,y,x2,y2,color,width)=>`<path d="M${between(p,x,y)}L${between(p,x2,y2)}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  const badge = (x,y,s,w,h,dark=false)=>`<g transform="translate(${fine(x)} ${fine(y)})" pointer-events="none"><rect x="${-w/2}" y="${-h/2+3}" width="${w}" height="${h}" rx="${h/2}" fill="#381d12" opacity=".38"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="${dark?'#133e33':'#fff3ce'}" stroke="${dark?'#f8d187':'#d4ab61'}" stroke-width="1.5"/><text text-anchor="middle" y=".34em" font-size="${fine(h*.57)}" font-weight="800" fill="${dark?'#ffefc4':'#4c341b'}">${esc(s)}</text></g>`;
  const action = t=>stage(t)<0?'땅 갈기':!t.crop?'심기':stage(t)===4?'거두기':t.pest?'병충해':t.weeds?'풀 뽑기':t.water<60?'물 주기':Math.round(t.progress)+'%';
  function bed(land,n,pts,t,d,packed){
    const name = names[land], paddy = land==='paddy', buy=!t;
    const label = buy?name+' 넓히기':rowName(land,n)+'번 '+(t.crop?crops[t.crop].name+' ':'')+action(t);
    const id = buy?`data-field-buy="${land}"`:`data-field-tile="${land}:${n}"`;
    const active = selected===land+':'+n;
    const [a,b,c,e]=pts, height=packed?10:17, bottom=shift(pts,0,height);
    const front = [e,c,bottom[2],bottom[3]];
    
    let out = `<g class="fd-hit fld-bed${active?' fld-selected':''}" ${id} role="button" tabindex="0" aria-label="${esc(label)}"><title>${esc(label)}</title>`;
    out += poly(shift(bottom,5,4),'#312216','opacity=".24" stroke="#312216" stroke-width="7" stroke-linejoin="round"');
    out += poly(bottom,'#694120')+poly([b,c,bottom[2],bottom[1]],'#603a1f')+poly([a,e,bottom[3],bottom[0]],'#ae743d');
    out += poly(front,'url(#fld-front)')+poly(front,'url(#fld-dots)')+line(front,0,.04,1,.04,'#ffc77a',2.4);
    out += poly(pts,paddy?'url(#fld-bank)':'url(#fld-deck)','stroke="#6a4b23" stroke-width="2" stroke-linejoin="round"');
    const core=inset(pts,.045,.075);
    const moist = paddy&&t?.crop;
    out += poly(core,moist?'url(#fld-wet)':buy?'#aea95a':t.tilled?'url(#fld-earth)':'url(#fld-loam)','stroke="#604427" stroke-width="2" stroke-opacity=".45"');
    if(buy) {
      out += poly(core,'#fff4cf24','stroke="#fffbe3" stroke-width="3" stroke-dasharray="8 6"');
    } else {
      out+=poly(core,'url(#fld-dots)',moist?'opacity=".15"':'');
      const r=random(n*37+(paddy?2:100));
      if(!t.tilled&&!t.crop) {
        for(let i=0;i<23;i++){
          const [x,y]=between(core,.04+r()*.92,.1+r()*.85);
          out+=i%6===0?`<use href="#fld-sprig" transform="translate(${x} ${y}) scale(.8)"/>`:
          `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#845224" opacity=".54"/><ellipse cx="${x}" cy="${y-2}" rx="4" ry="2.3" fill="#e2b57b"/>`;
        }
      }else if(moist){
        for(let i=0;i<14;i++){
          const x=.04+r()*.72, y=.08+r()*.84;
          out+=line(core,x,y,x+.18,y,'#ddfff7a0',2);
        }
      }else for(let j=1;j<7;j++){
        out+=line(core,.04,j/7,.96,j/7,'#56281870',5)+line(core,.04,j/7-.04,.96,j/7-.04,'#f8bd7f90',2.6);
      }
      out+=soilArt(core,t.kind,t.soil,n*31+(paddy?1:7));
      if(d==='drought')out+=`<path d="M${between(core,.2,.6)}l16 -10 5 9 12 -14 M${between(core,.7,.7)}l-8 -12 7 -7" fill="none" stroke="#623b23" stroke-width="2"/>`;
      if(t.crop){
        const sz=()=>packed ? .7 : Math.min(1.45,(b[0]-a[0])/115);
        const filt=t.rot?'fd-rot':d==='drought'?'fd-dry':'';
        out+=`<g ${filt?'filter="url(#'+filt+')"':''}>${cropPatch(core,t.crop,{progress:t.progress},sz,r,d==='typhoon'?(state().field.defense?.windbreak?-8:-34):0)}</g>`;
        if(t.rot)out+=rotArt(core,sz);
        if(t.weeds)out+=weedsArt(core,t.weeds,sz);
        if(t.pest)out+=pestArt(t.pest,core,sz);
        if(t.bugs)out+=helperArt(core,sz);
        out+=riskArt(...between(core,.84,.12),risk(land,n).total,t.pest);
      }
    }
    const text = buy?'＋ 넓히기':(packed?'':(n+1)+'　')+action(t);
    const badgeHeight = packed?21:Math.min(37,Math.floor((b[0]-a[0])*.232));
    const [x,y]=between(pts,.5,t?.crop ? .9 : .52);
    out+=poly(pts,'transparent','class="fld-rim" stroke-linejoin="round"');
    out+=badge(x,y,text,Math.min(b[0]-a[0]-4,badgeHeight*4.2),badgeHeight,!buy);
    return out+'</g>';
  }
  function farm(frame,f) {
    const root=frame.querySelector('.field-svg');
    if (!root||root.classList.contains('fld-valley'))return;
    const d=disaster(), origBarn=root.querySelector('[data-field-barn]'),last=root.lastElementChild;
    const machines=machinesArt ? machinesArt(f) : Array.from(origBarn.querySelectorAll('g[transform]')).filter(el=>el.getAttribute('transform').startsWith('translate(')&&el.parentElement.closest('g')===origBarn).slice(1).map(a=>a.outerHTML).join('');
    const terrain=(u,y)=>500+(u-.5)*(600+(y-230)*1.15);
    const defenses=facilitiesArt?.(f.defense,terrain);
    const originalDefs=root.querySelector('defs').innerHTML;
    const atmosphere=weatherArt?weatherArt(d,terrain,1000,585):d&&last.getAttribute('pointer-events')==='none'?last.outerHTML:'';
    const fence=defenses?defenses.back:f.defense?.windbreak?origBarn.previousElementSibling.outerHTML:'';
    const guards=defenses?defenses.front:Array.from(root.children).filter(a=>a.tagName==='g'&&a.getAttribute('pointer-events')==='none'&&!a.isSameNode(last)&&!a.isSameNode(origBarn.previousElementSibling)&&!a.querySelector('rect')).map(a=>a.outerHTML).join('');
    let scene=`<defs>${originalDefs}${defs}</defs><g pointer-events="none">${greenery()}${fence}${guards}</g>`;
    scene+=`<g class="fd-hit fld-barn" role="button" tabindex="0" data-field-barn="1" aria-label="농기계 정비소"><title>농기계 정비소</title>${barn}${badge(95,253,'정비소',88,28,true)}${machines}</g>`;
    const dials=[];
    for(const land of ['paddy','dry']){
      const tiles=f[land], count=Math.min(tiles.length+1,12), cols=Math.min(count,6), packed=count>6;
      const wet=land==='paddy', center=wet?258:463, wide=wet?636:706;
      const rise=packed?59:118, gap=packed?20:0, y0=center-(packed?rise+gap/2:rise/2);
      const x0=wet?540:502;
      const signX=x0-wide*.5+(wet?0:-23);
      scene+=`<g pointer-events="none"><path d="M${signX} ${y0+6}v-34" stroke="#704221" stroke-width="7"/>${badge(signX,y0-28,names[land]+'　'+tiles.length,89,32,wet)}</g>`;
      for(let n=0;n<count;n++){
        const row=Math.floor(n/cols), col=n%cols;
        const y=y0+row*(rise+gap);
        const point=(u,v)=>{
          const px=(col+u)/cols-.5, py=y+rise*v;
          return [fine(x0+(wide+(.37*(py-center)))*px-.29*(py-center)),fine(py+px*19)];
        };
        const pts=[point(.04,0),point(.96,0),point(.96,1),point(.04,1)];
        scene+=bed(land,n,pts,tiles[n],d,packed);
      }
      const cells=tiles.map((t,n)=>{
        const name=t.crop?crops[t.crop].name:rowName(land,n)+'번';
        return `<button type="button" data-fld-cell="${land}:${n}" aria-label="${esc(rowName(land,n)+'번 '+(t.crop?name+' ':'')+action(t))}" class="${stage(t)===4?'ripe':''}"><span>${t.crop?(n+1)+' ':''}${esc(name)}</span><b>${esc(action(t))}</b>${t.crop?`<i style="--level:${Math.max(0,Math.min(100,t.progress))}%"></i>`:''}</button>`;
      }).join('');
      dials.push(`<div class="fld-dials ${land}"><b>${names[land]}</b><div>${cells}</div></div>`);
    }
    scene+=atmosphere;
    root.classList.add('fld-valley');
    root.setAttribute('viewBox','0 0 1000 585');
    root.setAttribute('role','group');
    root.setAttribute('aria-label','논과 밭을 골라 돌보기');
    root.innerHTML=scene;
    frame.classList.add('fld-screen');
    frame.dataset.season=season().id;
    if(weather(state().day)[0]==='비')frame.classList.add('fld-rain');
    const tools=document.createElement('div');
    tools.className='fld-tools';
    tools.innerHTML=`<div><strong>${esc(season().name)} ${seasonDay()}일째</strong>　${esc(weather(state().day)[0])}</div><button type="button" data-fld-zoom aria-pressed="${zoom}">${zoom?'− 전체 보기':'＋ 크게 보기'}</button>`;
    const wrap=document.createElement('div');
    wrap.className='fld-stage';
    frame.before(wrap);
    wrap.append(tools,frame);
    const rack=document.createElement('div');
    rack.className='fld-rack';
    rack.innerHTML=dials.join('');
    wrap.after(rack);
    frame.classList.toggle('fld-zoomed',zoom);
    if(zoom)frame.scrollLeft=position;
    frame.onscroll=()=>{if(zoom)position=frame.scrollLeft};
    tools.querySelector('button').onclick=ev=>{
      zoom=!zoom;
      const button=ev.currentTarget;
      button.setAttribute('aria-pressed',String(zoom));
      button.textContent=zoom?'− 전체 보기':'＋ 크게 보기';
      frame.classList.toggle('fld-zoomed',zoom);
      position=(frame.scrollWidth-frame.clientWidth)*.5;
      frame.scrollLeft=position;
    };
    root.addEventListener('keydown',ev=>{
      const cell=ev.target.closest('.fd-hit');
      if(!cell||ev.key!=='Enter'&&ev.key!==' ')return;
      ev.preventDefault();
      ev.stopPropagation();
      cell.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    });
    const jobs=document.querySelector('.fd-jobs');
    if(jobs)rack.after(jobs);
  }
  const filters={
    prep:[['all','모든 씨앗'],['best','제철'],['owned','보유 중']],
    mach:[['all','전체 기계'],['own','보유 중'],['new','미보유']],
    lab:[['all','전체 곡물'],['on','발견'],['new','미발견']]
  };
  let filter='all',lastTab='';
  function subviews(view,f,part) {
    const groups={prep:['.fd-seeds','.fd-seed'],mach:['.fd-machines','.fd-machine'],lab:['.fd-books','.fd-book']};
    if(part==='store'){
      view.querySelectorAll('.fd-bag').forEach(el=>{
        const amount=el.querySelector('[data-action="field-sell"]')?.dataset.id;
        const q=f.store[amount]?.q;
        if(typeof q==='number'){
          const meter=document.createElement('meter');
          meter.className='fld-meter';
          meter.min=0;meter.max=100;meter.value=q;
          meter.setAttribute('aria-label','곡물 품질');
          el.querySelector('small')?.after(meter);
        }
      });
      return;
    }
    if(!groups[part])return;
    const [sel,items]=groups[part],grid=view.querySelector(sel);
    if(!grid)return;
    const rows=Array.from(grid.querySelectorAll(items)).filter(el=>{
      if(part!=='lab')return true;
      const standard=!el.classList.contains('mine')&&el.querySelector('small')?.textContent!=='다음 품종';
      if(!standard)el.dataset.fldExtra='1';
      return standard;
    });
    const bar=document.createElement('div');
    bar.className='fld-filter';
    const matches=(el,id)=>{
      if(id==='all')return true;
      if(id==='new')return !el.classList.contains(part==='lab'?'on':'own');
      if(id==='owned'){
        const kind=el.querySelector('[data-action="field-seed"]')?.dataset.id;
        return kind?(f.seeds[kind]||f.vseeds[kind+'~n']):Array.from(el.querySelectorAll('span b')).some(b=>Number(b.textContent)>0);
      }
      return el.classList.contains(id);
    };
    bar.innerHTML=filters[part].map(([k,v])=>`<button type="button" class="fld-filter-button" data-fld-filter="${k}">${v} ${rows.filter(e=>matches(e,k)).length}</button>`).join('')+'<span role="status"></span>';
    function apply(k){
      filter=k;
      bar.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.fldFilter===k)));
      rows.forEach(el=>{el.hidden=!matches(el,k)});
      grid.querySelectorAll('[data-fld-extra]').forEach(el=>{el.hidden=k!=='all'});
      const headings=Array.from(grid.querySelectorAll('.fd-book-h'));
      for(const head of headings){
        let n=head.nextElementSibling;
        while(n&&!n.classList.contains('fd-book-h')&&n.hidden)n=n.nextElementSibling;
        head.hidden=!n||n.classList.contains('fd-book-h');
      }
      bar.lastElementChild.textContent=rows.every(e=>e.hidden)?'해당하는 항목이 없어요.':'';
    }
    bar.onclick=ev=>{const btn=ev.target.closest('[data-fld-filter]');if(btn)apply(btn.dataset.fldFilter)};
    grid.before(bar);apply(filter);
  }
  document.addEventListener('click',ev=>{
    if(ui.route!=='field')return;
    const target=ev.target.closest('[data-fld-cell],[data-field-tile]');
    if(!target)return;
    selected=target.dataset.fldCell||target.dataset.fieldTile;
    document.querySelectorAll('.fld-bed[data-field-tile]').forEach(el=>el.classList.toggle('fld-selected',el.dataset.fieldTile===selected));
    if(target.dataset.fldCell){
      const [land,n]=selected.split(':');
      fieldTile(land,Number(n));
    }
  },true);
  return function renderField(){
    if(ui.route!=='field'){lastTab='';return}
    const view=document.getElementById('view'), tabs=view?.querySelector('.fd-tabs');
    if(!tabs||tabs===lastView)return;
    lastView=tabs;
    const part=ui.fieldTab, f=state().field;
    if(slot!==ui.slot){slot=ui.slot;zoom=false;position=0;selected='';filter='all'}
    if(lastTab!==part){lastTab=part;filter='all'}
    const title=view.querySelector('.page-title');
    if(title)title.textContent='들판';
    const desc=view.querySelector('.page-desc');
    if(desc)desc.textContent=tasks[part];
    const tabsText=['들판','농사 준비','농기계','창고','항구와 수출','연구소와 도감'];
    tabs.querySelectorAll('.tab').forEach((btn,i)=>{btn.firstChild.nodeValue=tabsText[i]});
    const frame=view.querySelector('.fd-frame');
    if(frame)farm(frame,f);
    else subviews(view,f,part);
  }
}
