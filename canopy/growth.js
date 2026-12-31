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

import {blossoms} from './blossoms.js?v=218';
import {foliage} from './leaves.js?v=218';
import {orchard} from './orchard.js?v=218';
import {fruiting,palmFruit} from './fruiting.js?v=218';
import {water,fern,rosette,cactus} from './habit.js?v=218';
let findSpec=()=>({});
const profiles=new Map();
// Each base species has one stable habit. Colour variants keep its anatomy.
// Emergence, blade width, angle and stem curvature have independent phases.
function profile(id){
 if(!profiles.has(id)){
  const v=i=>.5+.5*Math.sin(id*19.719+i*12.913+Math.sin(id*i+7));
  profiles.set(id,{skew:9*v(1)-4.5,wide:.88+.21*v(2),tall:.9+.14*v(3),arc:36*v(4)-18,tilt:17*v(5)-8,timing:.04*v(6),w:.39+.37*v(7),height:11+9*v(8),pace:.045*v(9)-.021});
 }
 return profiles.get(id);
}
export function phase(p,n){
 const t=findSpec(p?.baseIndex),a=p?.group,g=Number(n),id=p.baseId;
 if(g<6)return a==='ferns'?'포자':a==='aquatic'?'물속 눈':bulb(t)?'알뿌리':t.potato?'씨감자':'씨앗';
 if(g<22)return a==='cacti'?'어린 몸통':a==='ferns'?'말린 잎':a==='aquatic'?'어린잎':g<11?'싹틈':'새싹';
 if(g<39)return a==='cacti'?'가시 돋음':a==='ferns'?'잎 펼침':a==='conifers'?'어린가지':a==='succulents'?'새잎':'어린잎';
 if(t.fr&&g>=56){
  if(g<78&&t.fl)return g<65?'꽃봉오리':g<75?'꽃 핌':'꽃이 짐';
  return g<74?'열매눈':g<82?'열매 맺힘':g<90?'열매 성장':g<98?'익는 중':'결실';
 }
 if(t.potato&&g>=55)return g<65?'꽃봉오리':g<80?'꽃 핌':'알이 굵음';
 const rosette=t.form==='rosette',late=rosette||t.form==='paddle';
 const showAt=late?66:t.form==='flower'||t.form==='bulb'||a==='aquatic'?53:t.form==='bush'||t.form==='ball'?58:70;
 if((t.fl||rosette||['titan','rafflesia'].includes(t.form))&&g>=showAt){
  if(t.form==='paddle'&&g<82)return '꽃눈';
  return g>=98?'만개':g>=(late?85:73)?'개화':'꽃봉오리';
 }
 if(g<55)return a==='cacti'?'몸통 성장':t.form==='tree'?'가지 뻗음':t.form==='gourd'||t.form==='vine'?'덩굴 뻗음':rosette?'잎 겹침':'잎 펼침';
 if(g>=97)return '다 자람';
 if(t.root||t.bulb)return '뿌리 성장';
 if(t.form==='head')return '잎 뭉침';
 if(a==='cacti')return '통통한 몸통';
 if(a==='conifers'||t.form==='tree')return '가지 뻗음';
 return g<76?'잎 펼침':'잎 무성';
}
function germinate(plant,e,stem,leaf){
 const {g,spec:t,v,lc}=e,A=plant.group,id=plant.baseId;
 if(g>=.45)return '';
 const seed=bulb(t)||t.potato,isFern=A==='ferns',pine=A==='conifers',fleshy=A==='succulents';
 const knob=A==='cacti',grass=bulb(t)||['palm','cane','sword','canna','aloe','banana','paradise'].includes(t.form);
 const cfg=profile(id),d=cfg.timing;
 const tip=ease(g,.017+d*.35,.093+d*.5),a=ease(g,.046,.197+d),b=ease(g,.08+d,.272),split=ease(g,.025,.102);
 const fading=1-ease(g,.22+d,t.form==='rosette'||t.form==='ball'?.31:.401);
 const tipY=116-tip*4-a*(fleshy||grass?4:cfg.height);
 let seedArt='',shoot='';
 if(!isFern&&g<.27){
   const kernel=seed?'M-8 1C-13-8-3-8 0-15C2-9 12-6 8 1Q0 4-8 1Z':id===34?'M-7 1Q-3-13 6-6Q10 1-7 1Z':t.form==='tree'?'M-6 1Q-9-6 1-9Q12-2 6 1Z':'M-7 1C-7-6 1-10 7-4Q5 3-7 1Z';
   const col=id===34?'#49362a':seed?'#e2ae70':t.form==='tree'?'#905437':t.form==='gourd'?'#e6d78d':'#bb7844';
   const coat=path(kernel,col,'#58331c',.8)+path(kernel,radial)+line(seed?'M-4-1Q-6-5-1-10M3-1Q6-6 1-10':id===34?'M-4 0L4-7M0 0L6-5':'M-4-3Q-1-6 3-5','#ffe3a5',1.1);
   seedArt=layer(group(80+split*3,116,cfg.arc+15*split,(1.18-.49*split)*cfg.w*1.65,coat+layer(line('M0 1l1-3-2-2 2-3','#492a14',1.24),split)),1-ease(g,.115,.27));
 }
 if(knob&&tip){
   const shape='M-9 0Q-15-23 0-23Q15-23 9 0Z';
   shoot=group(80,116,cfg.tilt,tip*(.33+a*.48)*cfg.w*1.7,path(shape,lc(1),'#30572c',1)+path(shape,radial)+line('M-5-1Q-7-19 0-22M4-1Q8-14 1-22','#fffec573',1.5)+
   layer([[-6,-7],[2,-10],[7,-15],[-4,-18],[0,-22]].map(([x,y])=>line(`M${x-2} ${y-2}l2 2 2-3m-2 3v-4`,'#fff6c2',.98)).join(''),a),tip*(.3+.44*a)*cfg.tall);
 }else if(isFern){
   shoot=dot(80,114,3,'#d6a258')+group(80,116,cfg.arc-6+18*a,.08+.83*tip,line('M0 0C-1-10-9-25 2-27C14-29 14-13 5-15C-1-16 2-23 6-21',lc(0),4)+line('M-1 0C-2-12-10-25 2-28Q10-30 11-22','#d9ed82',1.3),.12+a*cfg.tall);
 }else if(tip){
  const x=80+cfg.skew*a+3.4*(1-a);
  shoot=stem(80,116,x,tipY,1.24+a*1.5,'#5c8836',-4+cfg.skew*.3+4*a);
  if(a<1)shoot+=group(x,tipY,0,1-a,line('M0 0Q5-1 3 4','#c3da6b',2.4));
  const count=pine?5+id%4:grass?3:fleshy?5:2;
  for(let i=0;i<count;i++){
   const f=ease(g,.046+d*.38+(i%4)*.017,.161+d*.58+.017*(i%4)),angle=(i/(count-1)-.5)*(pine?147:grass?73:fleshy?144:107+cfg.arc);
   const len=(grass?29:fleshy?17:pine?21:t.form==='gourd'?24:18)*f*(.89+.12*Math.cos(i*2+id));
   shoot+=leaf(x,tipY+(grass||fleshy?5:0),angle*(.25+.87*f)+e.droop*Math.sign(angle)+cfg.tilt,len,len*(pine?.18:grass?.29:fleshy?.67:cfg.w),pine||grass?'lance':fleshy?'paddle':t.form==='gourd'?'round':'oval',lc(i),v,{k:i});
  }
  if(!pine&&!grass&&b){
    const h=14*b;
    shoot+=leaf(x,tipY+1,cfg.arc-23*b,h,h*(.25+.41*b),t.shape==='split'?'heart':t.shape,lc(3),v,{k:3,pattern:t.pattern});
  }
 }
 return seedArt+layer(shoot,fading);
}
function legacy(plant,render,e,flora,bloom,fruit){
 const {g,spec:t}=e;
 if(g<=.165)return {};
 const cfg=profile(plant.baseId);
 const palm=t.form==='palm'&&t.fr;
 const stage=clamp(g+Math.sin(g*Math.PI)*cfg.pace);
 const frame={...e,g:Math.max(.25,stage),spec:palm?{...t,fr:null}:t};
 const model=flora.model(render,frame,bloom,fruit);
 if(palm){
  const fruits=palmFruit(plant,{...e,g:stage<.68?stage+.185*(.68-stage)/.43:stage});
  model.front=(model.front||'')+fruits.front;
  model.focus=fruits.focus;
 }
 const spread=ease(stage,.185,.7);
 const fade=ease(g,.165,.334),size=.435+.46*ease(stage,.165,.5)+.105*ease(stage,.5,.98);
 const wrap=s=>s?layer(`<g transform="translate(80 117) rotate(${r(cfg.skew*(1.1-spread*.35))}) scale(${r(size*cfg.wide*(.79+.21*spread))} ${r(cfg.tall*size)}) translate(-80 -117)">${s}</g>`,fade):'';
 model.back=wrap(model.back);
 model.front=wrap(model.front);
 return model;
}
export function growthModel(plant,render,e,flora,bloom,fruit,leaf){
 const {g,spec:t}=e,form=t.form;
 let model={};
 if(plant.group==='aquatic')model=water(plant,e,render);
 else if(g>.104){
   if(['flower','bulb'].includes(form))model=blossoms(plant,e,flora,leaf,bloom);
   else if(['bush','vine','pinnate'].includes(form))model=foliage(plant,e,flora,leaf,bloom);
   else if(form==='tree')model=orchard(plant,e,flora,leaf,bloom,fruit);
   else if(['banana','veg','gourd'].includes(form))model=fruiting(plant,e,leaf,bloom);
   else if(form==='fern')model=fern(plant,e);
   else if(form==='rosette')model=rosette(plant,e);
   else if(form==='ball')model=cactus(plant,e);
   else model=legacy(plant,render,e,flora,bloom,fruit);
 }
 const aquatic=plant.group==='aquatic';
 const base=aquatic?'':`<ellipse cx="80" cy="116" rx="${r(8+g*10)}" ry="2.65" fill="#1c1709" opacity=".49"/>`;
 const young=aquatic?'':germinate(plant,e,flora.stem,leaf);
 const canopy=s=>s?`<g class="gs-canopy">${s}</g>`:'';
 const focus=model.focus&&g>.45?`<g data-bot-focus="${r(model.focus[0])} ${r(model.focus[1])}"/>`:'';
 return {...model,back:focus+base+canopy(young+(model.back||'')),front:canopy(model.front)};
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

