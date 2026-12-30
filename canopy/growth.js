// Geometry is derived entirely from the percentage passed to the illustration.
// No plant, calendar or random state belonging to the simulation is advanced.
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=(g,a,b)=>{const u=clamp((g-a)/(b-a));return u*u*(3-2*u)};
const r=x=>Math.round(x*100)/100;
const group=(x,y,angle,k,body,ky=k)=>k<=0||!body?'':`<g transform="translate(${r(x)} ${r(y)}) rotate(${r(angle)}) scale(${r(k)} ${r(ky)})">${body}</g>`;
const layer=(s,a=1)=>a<=0||!s?'':a>=1?s:`<g opacity="${r(a)}">${s}</g>`;
const path=(d,fill,stroke='none',w=.6)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${w}"/>`;
const line=(d,c,w=1)=>path(d,'none',c,w);
const dot=(x,y,s,c)=>`<circle cx="${r(x)}" cy="${r(y)}" r="${r(s)}" fill="${c}"/>`;
const radial='url(#fl-round)',petal='url(#fl-petal)',fold='url(#fl-crease)';
const bulb=t=>t.form==='bulb'||t.form==='allium';
let findSpec=()=>({});
export function phase(p,n){
 const t=findSpec(p?.baseIndex),a=p?.group,g=Number(n);
 if(g<6)return a==='ferns'?'포자':a==='aquatic'?'물속 눈':bulb(t)?'알뿌리':t.potato?'씨감자':'씨앗';
 if(g<24)return a==='cacti'?'어린 몸통':a==='ferns'?'말린 잎':a==='aquatic'?'어린잎':g<11?'싹틈':'새싹';
 if(g<49)return a==='cacti'?'가시 돋음':a==='ferns'?'잎 펼침':a==='conifers'?'어린가지':'어린잎';
 if(g<65)return a==='cacti'?'몸통 성장':t.form==='tree'?'가지 뻗음':'잎 펼침';
 if(t.fr||t.potato){
   if(t.potato)return g>=98?'알이 굵음':'알 맺힘';
   if(g<80&&t.fl)return g<70?'꽃봉오리':'꽃 핌';
   return g>=99?'결실':g>=88?'익는 중':g>=80?'열매 맺힘':'가지 성장';
 }
 if(['ball','barrel','paddle','column','rosette','lithops','aloe','star','sedum'].includes(t.form)&&g<81)return a==='cacti'?'몸통 성장':'잎 무성';
 if(t.fl||['titan','rafflesia'].includes(t.form))return g>=98?'만개':g>=81?'개화':'꽃봉오리';
 if(t.root||t.bulb)return '뿌리 성장';
 if(t.form==='head')return '잎 뭉침';
 if(a==='cacti')return '통통한 몸통';
 return g>=97?'다 자람':a==='conifers'?'가지 뻗음':'잎 무성';
}

function germinate(plant,e,stem,leaf){
 const {g,spec:t,v,lc}=e,A=plant.group;
 if(g>=.48)return '';
 const seed=bulb(t)||t.potato,fern=A==='ferns',cactus=A==='cacti',fleshy=A==='succulents',pine=A==='conifers';
 const tip=ease(g,.02,.105),a=ease(g,.05,.22),b=ease(g,.095,.3),split=ease(g,.015,.105);
 const fading=1-ease(g,.25,.435),tipY=115-tip*6-a*(fleshy||seed?4:13);
 let back='',front='';
 if(!fern&&g<.28){
  const shell=seed?'M-8 1C-13-8-3-8 0-15C2-9 12-6 8 1Q0 4-8 1Z':'M-7 1C-7-6 1-10 7-4Q5 3-7 1Z';
  front=group(80,116,0,1-.55*ease(g,.08,.27),path(shell,seed?'#dfa367':'#b76b30','#60301c',1)+path(shell,radial)+
    line(seed?'M-4-1Q-6-5-1-10M3-1Q6-6 1-10':'M-4-3Q-1-6 3-5','#ffe3a5',1.45)+
    layer(line('M0 1l1-3-2-2 2-3','#512311',1.4),split));
  front=layer(front,1-ease(g,.11,.27));
 }
 if(cactus&&tip){
  const shape='M-9 0Q-15-23 0-23Q15-23 9 0Z';
  back=group(80,116,0,tip*(.33+a*.48),path(shape,lc(1),'#30572c',1)+path(shape,radial)+line('M-5-1Q-7-19 0-22M4-1Q8-14 1-22','#fffec573',1.5)+
   layer([[-6,-7],[2,-10],[7,-15],[-4,-18],[0,-22]].map(([x,y])=>line(`M${x-2} ${y-2}l2 2 2-3m-2 3v-4`,'#fff6c2',.98)).join(''),a));
 }else if(fern){
  back=dot(80,114,3,'#d6a258')+group(80,116,-12+18*a,.08+.9*tip, line('M0 0C-1-10-9-25 2-27C14-29 14-13 5-15C-1-16 2-23 6-21',lc(0),4)+line('M-1 0C-2-12-10-25 2-28Q10-30 11-22','#d9ed82',1.45),.12+a);
  for(let i=0;i<4;i++)back+=leaf(78,111-i*4*a,(i%2?1:-1)*67,13*b,6*b,'lance',lc(i),v,{k:i});
 }else if(tip){
  const curl=1-a,tipX=80+curl*4;
  back=stem(80,116,tipX,tipY,1.45+a*1.4,'#5c8836',-6+5*a);
  if(curl>.01)back+=group(tipX,tipY,0,curl,line('M0 0Q5-1 3 4','#c3da6b',2.4));
  const N=pine?7:fleshy||seed?5:2;
  for(let i=0;i<N;i++){
   const f=ease(g,.055+(i%3)*.012,.17+.012*(i%3)),angle=(i/(N-1)-.5)*(pine?147:fleshy?145:120);
   const len=(seed?28:fleshy?17:pine?19:18)*f*(.85+.15*Math.cos(i*2));
   back+=leaf(tipX,tipY+(seed||fleshy?5:0),angle*(.27+.85*f)+e.droop*Math.sign(angle),len,len*(pine?.17:seed?.36:fleshy?.67:.61),pine||seed?'lance':fleshy?'paddle':'oval',lc(i),v,{k:i});
  }
  if(!pine&&!seed&&b){
    const h=13*b;
    back+=leaf(tipX,tipY+1,11-26*b,h,h*(.25+.41*b),t.shape==='split'?'heart':t.shape,lc(3),v,{k:3,pattern:t.pattern});
  }
 }
 return front+layer(back,fading);
}

// Fold a blade about its own midrib. The newest leaf is rolled before it
// expands. Juvenile Monstera leaves remain entire below the divided canopy.
function leaves(e,stem,leaf,bloom){
 const {g,spec:t,lc,v,droop}=e;
 let back='',front='';
 const dirs=[-51,49,-22,24,-69,67,4,-35,38,12];
 const order=[4,5,0,1,2,3,6,7,8,9];
 const count=Math.min(10,t.n+(t.shape==='split'?1:0));
 const height=ease(g,.15,.91);
 for(const i of order){
  if(i>=count)continue;
  const start=.116+i*.54/count,k=ease(g,start,start+.234),unroll=ease(g,start+.045,start+.26);
  if(!k)continue;
  const angle=dirs[i],side=Math.sign(angle),tilt=angle*(.46+.55*unroll)+side*droop*.65;
  const radians=tilt*Math.PI/180;
  const length=(19+t.tall*(i<2?16:i===6?37:27))*(.73+.27*height)*k;
  const x=80+Math.sin(radians)*length,y=116-Math.cos(radians)*length*(t.flat?.54:1)*(1-droop/65);
  const size=(i<2?26:30)*t.size*(.7+.3*height)*k;
  const shape=t.shape==='split'&&i<2?'heart':t.shape;
  const width=size*(shape==='lance'?.45:shape==='split'?.94:.78)*(.14+.86*unroll);
  const blade=leaf(x,y,tilt*(t.flat?1.15:.86)+side*droop*.9,size,width,shape,lc(i),v,{k:i,pattern:t.pattern});
  back+=stem(80,116,x,y,1.35+1.25*k,t.stemColor||'#477741',side*5*k)+blade;
  if(t.fl&&i%3===1&&g>.64)front+=bloom(x,y-size*.43,t.fl[0],e.fc,8*ease(g,.64,.83),ease(g,.67,.97));
 }
 return {back,front};
}

function head(e,type,radius,open,bloom){
 const color=e.fc,sun=type==='sunflower',rose=['rose','camellia'].includes(type);
 let body='';
 if(sun||rose||type==='daisy'||type==='chamomile'){
  const count=sun?16:rose?5:11;
  const blade=rose?'M0 1C-6-1-9-8-4-9Q-1-10 2-9Q8-10 5-4Q4-1 0 1Z':sun?'M0-2C-1-4-3-7 .15-10Q2.9-7 0-2Z':'M0-1C-1-3-2.7-10 0-10Q3-10 0-1Z';
  for(let j=0;j<(rose?3:sun?2:1);j++){
   const k=ease(open,.1*j,.82+.085*j);
   for(let i=0;i<count;i++){
    const size=(.49+k*.51)*(1-j*(rose?.26:.13));
    const angle=(i+j*.5)*360/count+4*Math.sin(i*7+j*.5);
    body+=group(0,0,angle,size*(.62+.38*k),path(blade,color,'#7b361451',.3)+path(blade,petal),size*(.9+.1*Math.cos(i*5)));
   }
  }
  const core=sun?3.95:rose?1.5:2.58;
  body+=dot(0,0,core,sun?'#703517':rose?'#ad3545':'#ffa917')+dot(0,0,core,radial);
  for(let i=0;i<(sun?32:rose?3:9);i++){
   const a=i*2.4,b=core*.84*Math.sqrt(i/(sun?32:rose?3:9));
   body+=dot(Math.sin(a)*b,Math.cos(a)*b,sun?.27:.38,i%3===0?'#ffe793':'#efa548');
  }
 }else if(type==='tulip'){
  for(let i of [-1,1,0]){
   let d='M0 3C-5 1-4-6 0-12Q5-4 3 0Q2 3 0 3Z';
   body+=group(i*1.4,0,i*(10+22*open),1,path(d,color,'#63223770')+path(d,petal)+line('M-2-5Q-2-1 0 1','#ffcfb872',.8));
  }
 }else body=bloom(0,0,type,color,10,.4+.6*open);
 const bud='M0 4Q-8 0-4-6L0-11Q10 0 0 4Z';
 const closed=path(bud,e.lc(2),'#42632d')+path(bud,radial)+layer(path('M0 1Q-6-4 0-10Q5-5 0 1',color)+path('M0 1Q-6-4 0-10Q5-5 0 1',petal),ease(open,.01,.27));
 const a=ease(open,.16,.365);
 return group(0,0,0,radius/10,layer(closed,1-a)+layer(group(0,0,0,.34+.66*open,body,.65+.35*open),a));
}

function bouquet(e,stem,leaf,bloom){
 const {g,spec:t,v,lc}=e,type=t.fl[0],sun=type==='sunflower',tuber=bulb(t);
 const n=sun?1:tuber?3:t.n;
 const spread=n===1?[0]:n===2?[-.48,.49]:n===3?[0,-.93,.95]:n===4?[-.29,.36,-1,1]:[-.27,.32,-.82,.89,-.57,.6];
 let stems='',green='',tops='';
 const growth=ease(g,.15,.77),d=e.droop,base=116;
 for(let i=0;i<spread.length;i++){
  const s=spread[i],start=.112+i*.031,k=ease(g,start,.72+.023*i)**.69;
  if(!k)continue;
  const h=(sun?82:tuber?77:i<2?86:i<4?67:44)-(i%2)*10;
  const x=80+s*(tuber?31:45)*k+(sun?-4:0)*k;
  const y=base-h*k*(1-d/100);
  const bend=(s||-1)*6*k;
  stems+=stem(80,base,x,y,(sun?4.6:2.6)*(.54+.46*k),'#477734',bend);
  if(!tuber)for(let j=0;j<(sun?6:3);j++){
    const u=.17+j*(sun?.124:.22),side=(j+i)%2?-1:1;
    const m=ease(g,start+j*.054,start+.23+j*.061),h=(sun?35:22)*m*(1-.06*j);
    const dx=80+(x-80)*u+2*(1-u)*u*bend,dy=base+(y-base)*u;
    const opening=ease(g,start+j*.054+.085,start+j*.054+.3);
    const angle=side*(22+(sun?54:42)*opening+d);
    green+=leaf(dx,dy,angle,h,h*(sun?.74:.61)*(.22+.78*opening),sun?'heart':'oval',lc(i+j),v,{k:i+j});
  }
  const set=ease(g,.5+i*.021,.715+i*.018),f=ease(g,.635+i*.021,.948+i*.01);
  if(set){
   const radius=(sun?28:tuber?14:11.75*(t.flSize||1))*(.41*set+.59*f);
   tops+=group(x,y,s*14+(sun?-6:0),1,group(0,1,0,set,path('M0 3L-7-4L-1-2L0-6L2-2L7-4Z',lc(1)))+head(e,type,radius,f,bloom));
  }
 }
 if(tuber)for(let j=0;j<7;j++){
   const k=ease(g,.065+j*.04,.53+j*.046);
   green+=leaf(80+(j%2?3:-3),base,(j%2?1:-1)*(15+j*6+d),k*(61-3*j),(7+6*growth)*k,'lance',lc(j),v,{k:j});
 }
 return {back:stems+green,front:tops};
}


// Flowers and maturing fruit share a stalk. A cluster sets from the bottom up.
function branching(e,stem,leaf,bloom,fruit,herb){
 const {g,spec:t,lc,v}=e;
 const shape=t.fr?.[0],tomato=shape==='round'&&!t.small;
 let back='',front='';
 for(let j=0;j<3;j++){
   const off=j===0?-1:j===1?1:0,start=.1+(2-j)*.058;
   const k=ease(g,start,.71+.048*j)**.66,H=k*(off?(j?59:53):79)*(herb?.87:1)*(1-e.droop*.009),w=off*k*28;
   if(!k)continue;
   back+=stem(80,116,80+w,116-H,2.65*k,'#497b32',0);
   for(let i=0;i<4;i++){
     const f=.22+i*.23,x=80+w*f,y=116-H*f,s=ease(g,start+.067*i,start+.3+.07*i);
     for(const side of [-1,1]){
       const len=(herb?29*t.size:22)*(1.24-i*.11)*s;
       back+=leaf(x,y,side*(28+s*41+e.droop-i*6)+off*15,len,len*.65,herb?t.shape:'oval',lc(i+j),v,{k:i+j,pattern:t.pattern});
       if(tomato&&i<3)back+=leaf(x+side*len*.29,y-len*.14,side*29,len*.57,len*.31,'oval',lc(i),v,{k:i});
     }
   }
   if(!t.fl)continue;
   if(herb){
     const spike=ease(g,.64+j*.036,.96);
     if(spike)front+=stem(80+w,116-H,80+w,116-H-17*spike,1.7,'#72974f',0)+Array.from({length:7},(_,i)=>{
       const u=clamp((spike-i*.06)*1.75);
       return bloom(80+w+(i%2?2.6:-2.6),116-H-2.5*i*spike,'star',e.fc,4*u,u);
     }).join('');
     continue;
   }
   for(let i=0;i<2;i++){
     const delay=j*.024+i*.055,side=i?-1:1,begin=ease(g,.505+delay,.655+delay),set=t.fr?ease(g,.702+delay,.91+delay):0;
     if(!begin)continue;
     const x=80+w+side*11*begin,y=116-H+(6+17*i)*begin;
     const stalk=`M${r(80+w)} ${r(116-H)}Q${r(x)} ${r(116-H-6)} ${r(x)} ${r(y)}`;
     front+=line(stalk,'#567d39',1.65*begin);
     const flower=ease(g,.58+delay,.715+delay);
     if(set<.7)front+=layer(bloom(x,y,t.fl[0],e.fc,8*begin,flower),1-ease(set,0,.7));
     if(set){
       const size=(shape==='round'?(t.small?6.3:10.1):t.small?9.3:12.8)*Math.sqrt(set);
       const ripe=ease(g,.795+delay,.965+.3*delay);
       front+=fruit(x,y+size*(shape==='round'?.92:.24),shape,e.frc,size,ripe)
         +group(x,y,0,size*.12,path('M0 0L-6 2L-2-1L-4-4L0-2L4-4L3-1L7 3L1 1L0 4Z','#436832'));
     }
   }
 }
 return {back,front};
}
function pool(e,render,bloom){
 const {g,spec:t}=e;
 if(t.form==='submerged')return render(e);
 let back=layer('<ellipse cx="81" cy="115" rx="16" ry="4.5" stroke="#adfbec" fill="none"/><ellipse cx="81" cy="115" rx="9" ry="2" stroke="#ceffef" fill="none"/>',1-ease(g,.13,.45));
 if(g<.25)back+=layer(dot(80,114,2+g*17,e.lc(1))+dot(80,114,2+g*17,radial),1-ease(g,.15,.25));
 if(['lily','lotus','victoria'].includes(t.form)){
  for(const [i,x] of [-23,23,-10,7,-31,30].entries()){
   const p=ease(g,.025+i*.082,.34+i*.086),size=p*(t.small?9:14);
   const d='M0 0L7 8A13 10 0 1 1 12 4Z';
   back+=group(80+x*(.49+.51*p),114+(i%3-1)*3.7,0,size/13,path(d,e.lc(i),'#224839',.9)+path(d,radial)+line('M0 0L-9 3M0 0L-8-6M0 0L3-8M0 0L10-2','#d9eb947a',.8),size/22);
  }
  const u=ease(g,.42,.76);
  const h=u*(t.form==='lotus'?41:14),open=ease(g,.64,.995);
  if(u){
   back+=line(`M80 114Q76 ${r(114-h*.54)} 80 ${r(114-h)}`,'#406f3a',2);
   for(let z=0;z<2;z++)for(let i=-3;i<=3;i++){
    const d='M0 0Q-8-8 0-20Q8-10 0 0';
    back+=group(80,114-h+z*2,i*(4+21*open)*(z?.84:1),u*(.47+open*.59),path(d,e.fc,'#83355870')+path(d,petal),u*(.57+open*.58)*(z?.67:1));
   }
   back+=group(80,115-h,0,open,dot(0,0,4.4,'#ffbf39')+dot(0,0,4.4,radial),open*.6);
  }
 }else if(t.form!=='lettuce'||g>=.25)back+=render(e).back;
 return {pot:'pond',back};
}
export function growthModel(plant,render,e,flora,bloom,fruit,leaf){
 const {g,spec:t}=e,{stem}=flora;
 const aquatic=plant.group==='aquatic',herb=plant.group==='herbs'&&t.form==='bush';
 let model={};
 if(aquatic)model=pool(e,render,bloom);
 else if(t.form==='flower'||t.form==='bulb')model=bouquet(e,stem,leaf,bloom);
 else if(herb||t.form==='veg')model=branching(e,stem,leaf,bloom,fruit,herb);
 else if(t.form==='bush')model=leaves(e,stem,leaf,bloom);
 else if(g>.185){
   const frame={...e,g:Math.max(.25,g)};
   model=flora.model(render,frame,bloom,fruit);
   const fade=ease(g,.185,.33),size=.41+.5*ease(g,.185,.49)+.09*ease(g,.49,.98);
   const wrap=s=>s?layer(`<g transform="translate(80 117) scale(${r(size)}) translate(-80 -117)">${s}</g>`,fade):'';
   model.back=wrap(model.back);
   model.front=wrap(model.front);
 }
 const base=aquatic?'':`<ellipse cx="80" cy="116" rx="${r(8+g*10)}" ry="2.65" fill="#1c1709" opacity=".49"/>`;
 const young=aquatic?'':germinate(plant,e,stem,leaf);
 const canopy=s=>s?`<g class="gs-canopy">${s}</g>`:'';
 return {...model,back:base+canopy(young+(model.back||'')),front:canopy(model.front)};
}

// A snapshot only lives until the next day. Each frame is drawn from the
// previous and current save values without storing interpolated values.
let change=null;
export function rememberGrowth(state,previous){
 change={state,day:state.day,previous,plots:state.plots.slice(),automatic:true};
}
export function installGrowth({state,plants,spec,art,pests}){
 findSpec=spec;
 const reduce=()=>document.body.classList.contains('reduce-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const modal=document.querySelector('#modalRoot');
 let cancel=()=>{};
 return ()=>{
   cancel();
   const s=state(),box=document.querySelector('#view .tr-stage');
   if(!box||!s)return;
   const valid=change&&change.state===s&&change.day===s.day;
   const animated=[];
   for(const card of box.querySelectorAll('.plot[data-plot]')){
     const index=+card.dataset.plot,p=s.plots[index];
     if(!p)continue;
     const plant=plants[p.speciesId],status=card.querySelector('.plot-status'),bar=card.querySelector('.growth-track i'),img=card.querySelector('.plant-art');
     const value=p.progress;
     if(!plant||!img||!status||!bar)continue;
     const label=u=>p.health<20&&u<100?'돌봄 필요':u>=100?'수확하기':phase(plant,u)+' '+Math.min(99,Math.round(u))+'%';
     status.textContent=label(value);
     card.dataset.milestone=phase(plant,value);
     card.setAttribute('aria-label',card.getAttribute('aria-label')+' '+phase(plant,value));
     const flag=card.querySelector('.grow-bubble');
     if(flag&&value<100)flag.textContent=phase(plant,value);
     const start=valid&&change.plots[index]===p?change.previous[index]:null;
     if(start!=null&&value>start){
       const real=img.innerHTML;
       animated.push({card,draw:u=>{
        img.innerHTML=u>=1?real:art(plant,start+(value-start)*u,{plot:p}).replace(/<\/svg>$/,()=>pests(p.pest)+'</svg>');
        const current=start+(value-start)*u;
        bar.style.width=current+'%';
        status.textContent=label(current);
       }});
     }
   }
   if(!animated.length||reduce())return;
   let id=0,active=[],started=0,last=-1;
   const stop=()=>{cancelAnimationFrame(id);for(const item of active){item.draw(1);item.card.classList.remove('gs-playing')}active=[]};
   const tick=now=>{
     if(!box.isConnected||reduce()||modal.classList.contains('open')){stop();return}
     started||=now;
     const elapsed=now-started;
     if(elapsed>=1480){stop();return}
     if(elapsed-last>=67||last<0){
       const u=ease(elapsed,0,1480);last=elapsed;
       for(const item of active)item.draw(u);
     }
     id=requestAnimationFrame(tick);
   };
   function start(){
     stop();started=0;last=-1;
     if(!box.isConnected||reduce())return;
     active=animated.filter(({card})=>{const b=card.getBoundingClientRect();return b.top<innerHeight&&b.bottom>0}).slice(0,6);
     for(const {card} of active)card.classList.add('gs-playing');
     if(active.length)id=requestAnimationFrame(tick);
   }
   const btn=document.createElement('button');
   btn.type='button';btn.className='gs-replay';btn.textContent='성장 다시 보기';
   btn.addEventListener('click',start);
   box.querySelector('.tr-capacity')?.append(btn);
   const watcher=new MutationObserver(playOnce);
   function playOnce(){
     if(!change?.automatic||!box.isConnected||modal.classList.contains('open'))return;
     watcher.disconnect();change.automatic=false;
     start();
   }
   const ready=requestAnimationFrame(()=>{if(change?.automatic){watcher.observe(modal,{attributes:true,attributeFilter:['class']});playOnce()}});
   cancel=()=>{cancelAnimationFrame(ready);watcher.disconnect();stop()};
 };
}

