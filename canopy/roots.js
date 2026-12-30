// A cutaway illustration in the care dialog. All coordinates stay local to
// the preview. The state object supplies the initial snapshot only.
const clamp=n=>Math.max(0,Math.min(1,n));
const span=(g,a,b)=>clamp((g-a)/(b-a));
const rnd=n=>Math.round(n*10)/10;
const noise=k=>{const x=Math.sin(k*78.233+0.709)*43758.5453;return x-Math.floor(x)};
const pebble=(x,y,a,b,c)=>`<ellipse cx="${rnd(x)}" cy="${rnd(y)}" rx="${rnd(a)}" ry="${rnd(b)}" fill="${c}"/>`;
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;

function earth(){
 const colors=['#ad7955','#503328','#f1c385','#391f17','#d1ad7e','#41261d'];
 let stone='',sand='';
 for(let i=0;i<260;i++){
   const x=noise(i)*240,y=1+noise(i+660)*95,r=.2+noise(i+300)*.68;
   sand+=pebble(x,y,r,r*.68,colors[i%6]);
   if(i%13===0){
     const scale=.7+noise(i+60)*1.7;
     stone+=`<g transform="translate(${rnd(x)} ${rnd(y)}) rotate(${rnd(noise(i)*87-42)}) scale(${rnd(scale)})">
       <path d="M-2 0Q-1 -2.6 2 -.5L2 1Q0 2 -2 1Z" fill="#38251f"/>
       <path d="M-2 0Q-1 -2.6 2 -.5L1 .4L-1 .6Z" fill="#c79267"/></g>`;
   }
 }
 let moss='';
 for(let i=0;i<155;i++){
   const x=noise(i+44)*240;
   moss+=pebble(x,2+noise(i+31)*4,noise(i+500)*2+.25,noise(i+310)*1.6+.25,['#764630','#d4a061','#583420','#48291d'][i%4]);
 }
 return `<svg class="rt-ground" viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true">
   <defs><linearGradient id="rt-earth" x2="0" y2="1">
   <stop stop-color="#9b6644"/><stop offset=".27" stop-color="#73412c"/><stop offset=".82" stop-color="#43281f"/><stop offset="1" stop-color="#382720"/></linearGradient></defs>
   <path d="M0 0H240V100H0Z" fill="url(#rt-earth)"/>
   <path d="M0 27Q35 20 60 27T128 26T204 32L240 24V100H0Z" fill="#452b24" opacity=".4"/>
   <path d="M0 65Q41 78 80 69T168 63T240 67V100H0Z" fill="#9c6a46" opacity=".2"/>
   <path d="M0 2H240" stroke="#4d301d" stroke-width="4"/>
   ${moss}<g opacity=".55">${sand}${stone}</g></svg>`;
}

// Use the same point on a curved root both for the taper and for its laterals.
// Progressive truncation keeps an older side root attached when the tip moves.
function rootsFor(plant,s,g){
 if(g<=0)return '';
 const dry=['cacti','succulents'].includes(plant.group);
 const tree=['tree','cedar','pine','spruce','arbor'].includes(s.form);
 const bulb=s.bulb || (s.form==='bulb' && plant.baseIndex!==47);
 const seed=plant.baseIndex*17+3;
 const rootCrop=s.form==='root';
 const round=rootCrop && s.redstem;
 const flush=span(g,.18,1);
 const base=bulb?(s.bulb?15:22)*flush:0;
 let lines='',fine='',organs='';
 const shoot=(n,x,y,dx,dy,bend,w,start,end,branches)=>{
   const done=span(g,start,end);
   if(done<=0)return;
   const curve=t=>[x+dx*t+bend*Math.sin(t*Math.PI)+.85*Math.sin(t*Math.PI*3+seed)*Math.sin(t*Math.PI),
     y+dy*t+Math.sin(t*Math.PI*2)*Math.min(dy*.07,1.9)];
   const a=[],b=[];
   const steps=Math.ceil(23*done);
   for(let i=0;i<=steps;i++){
     const t=done*i/steps;
     const [u,v]=curve(t),[u1,v1]=curve(t+.001);
     const r=w*(.3+.7*Math.sqrt(done))*(1-.95*i/steps)/(Math.hypot(v1-v,u1-u)||1);
     const h=(v1-v)*r,l=(u1-u)*r;
     a.push(rnd(u+h)+' '+rnd(v-l));b.push(rnd(u-h)+' '+rnd(v+l));
   }
   const shape=path('M'+a.join('L')+'L'+b.reverse().join('L')+'Z',branches?'#ffe2a1':'#ffeabb');
   if(branches)lines+=shape;else fine+=shape;
   for(let i=0;i<branches;i++){
     const k=n*19+i+12;
     const t=.18+(.71/branches)*(i+noise(k)*.6);
     const emerge=start+(end-start)*t+.025;
     if(g<=emerge)break;
     const [u,v]=curve(t);
     const side=i%2?1:-1;
     const reach=(6+noise(k+18)*8)*(dry?1.14:1);
     shoot(k,u,v,side*reach,Math.min(74-v,4+noise(k+110)*14),-side*2,.56,emerge,Math.min(1,emerge+.24),0);
   }
 };
 const count=dry||bulb?4:3;
 for(let i=-count;i<=count;i++){
   const sign=Math.sign(i),z=Math.abs(i)/count,k=i+seed;
   const wide=bulb?35:dry?69:tree?61:51;
   const begin=!i?0:z*.39+noise(k)*.11;
   const length=bulb?58:dry?41:69;
   const attach=rootCrop&&i?(round?34:49)*flush*(1-.81*z):base;
   const depth=length*(1-.57*z*z)-attach*.75-noise(k)*6;
   const tip=i?sign*(z*wide+noise(k+1)*7)*(rootCrop?.73:1):noise(k+1)*7-3;
   const bend=i?sign*(4+noise(k+20)*5):2.3;
   shoot(k,0,attach,tip,depth,bend,tree?2.7:rootCrop?.78:bulb?1:!i?1.95:1.25,begin,.69+z*.26,5);
 }
 if(rootCrop){
   const broad=round?1.15:s.feathery?.7:1;
   const height=round?.58:.97;
   const paint=s.root;
   organs=`<g transform="scale(${rnd(flush*broad*10)/10} ${rnd(flush*height*10)/10})">
    ${path(round?'M-8 0C-21 6 -13 36 -6 43Q0 48 0 55Q1 49 6 43C17 30 20 4 8 0Z':'M-11 0Q-14 6 -11 20Q-7 46 1 55Q7 46 12 19Q14 5 11 0Z',paint)}
    <path d="M-7 4Q-13 13 -5 32" stroke="#fffbed" stroke-width="3" stroke-linecap="round" opacity=".35" fill="none"/>
    <path d="M5 4Q14 20 1 49Q12 34 11 11Z" fill="#521718" opacity=".29"/>
    <path d="M-10 13l6 1m9 6l5 -1M-7 25l6 1m4 10h4m-12 2l4 1" stroke="#612e19" stroke-width="1.2" stroke-linecap="round" opacity=".5"/></g>`;
 }
 if(bulb){
   const color=s.bulb||'#f3d092';
   const shape=s.bulb?'M-10 0Q-13 12 0 15Q13 12 10 0Z':'M-2 0Q-3 4 -9 7C-19 15 -9 23 0 23S19 15 9 7Q3 4 2 0Z';
   organs=`<g transform="scale(${rnd(flush*10)/10})">
    ${path(shape,color)}<g transform="translate(0 ${s.bulb?-7:0})">
    <path d="M-2 4C-8 7 -11 15 -6 19M0 5Q-4 16 0 21" fill="none" stroke="#fffaea" stroke-width="2" opacity=".63"/>
    <path d="M3 4Q15 16 3 22Q20 15 8 7Z" fill="#512913" opacity=".28"/></g></g>`;
 }
 if(s.potato)for(let i=0;i<4;i++){
   const size=span(g,.41+i*.08,.78+i*.07);
   if(size<=0)continue;
   const x=[-26,28,12,-12][i],y=[23,20,36,41][i];
   organs+=`<path d="M0 4Q${x*.8} 7 ${x} ${y}" stroke="#ecbd76" stroke-width="1.8" fill="none"/>
     <g transform="translate(${x} ${y}) scale(${rnd(size*10)/10}) rotate(${x})">
     ${pebble(0,0,10,6.6,'#b57634')}${pebble(-.6,-.8,9,5.9,'#e7b65f')}${pebble(-3,-3,3,1,'#ffdd95')}${pebble(2,2,.85,.6,'#86582e')}${pebble(6,0,.7,.6,'#86582e')}</g>`;
 }
 return fine+lines+organs;
}

const icon='<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 11Q5 10 5 4Q12 4 12 11M12 10Q12 3 19 2Q19 9 12 10M2 12h20M12 10v12M12 13l-6 5m6-4 6 5M8 16v4m7-3v4"/></svg>';
export function installRoots({state,plants,spec,art}){
 const root=document.getElementById('modalRoot');
 function install(){
   const panel=root.querySelector('.care-art[data-root-plot]');
   if(!panel||panel.closest('.rt-card'))return;
   const plot=state()?.plots[Number(panel.dataset.rootPlot)];
   const plant=plants[plot?.speciesId];
   if(!plant||['aquatic','rare'].includes(plant.group))return;
   const model=spec(plant.baseIndex);
   const care=panel.closest('.care-modal');
   const current=Math.round(plot.progress);
   const card=document.createElement('div');
   card.className='rt-card';
   panel.replaceWith(card);
   card.append(panel);
   card.insertAdjacentHTML('beforeend',`
     <button class="rt-toggle" type="button" aria-expanded="false" aria-controls="rt-section">${icon}<span>흙 속 보기</span></button>
     <div id="rt-section" hidden>
       <div class="rt-land" role="img">
         <div class="rt-shoot" aria-hidden="true"></div>
         <svg class="rt-roots" viewBox="-88 0 176 78" preserveAspectRatio="xMidYMin meet" aria-hidden="true"></svg>
       </div>
       <div class="rt-rail">
         <output aria-live="off"></output>
         <input type="range" min="0" max="100" step="1" aria-label="뿌리 성장 미리보기">
         <button type="button" class="rt-now">현재로</button>
       </div>
     </div>`);
   const q=sel=>card.querySelector(sel);
   const slider=q('input'),toggle=q('.rt-toggle'),section=q('#rt-section'),scene=q('.rt-land'),now=q('.rt-now');
   const draw=n=>{
     const actual=n===current;
     const status=(actual?'현재 ':'미리보기 ')+n+'%';
     slider.setAttribute('aria-valuetext',status);
     now.disabled=actual;
     scene.setAttribute('aria-label',plant.name+' 흙 속 단면 '+status);
     q('output').textContent=status;
     q('.rt-shoot').innerHTML=art(plant,actual?plot.progress:n,actual?{plot}:{});
     q('.rt-roots').innerHTML=rootsFor(plant,model,(actual?plot.progress:n)/100);
   };
   const reset=()=>{slider.value=String(current);draw(current)};
   slider.addEventListener('input',()=>draw(+slider.value));
   slider.addEventListener('keydown',e=>{if(/^Arrow/.test(e.key))e.stopPropagation()});
   now.addEventListener('click',()=>{reset();slider.focus({preventScroll:true})});
   toggle.addEventListener('click',()=>{
     const open=section.hidden;
     if(open){
       if(!q('.rt-ground'))scene.insertAdjacentHTML('afterbegin',earth());
       reset();
     }
     care.classList.toggle('rt-open',open);
     section.hidden=!open;
     toggle.setAttribute('aria-expanded',String(open));
     q('.rt-toggle span').textContent=open?'화분 보기':'흙 속 보기';
   });
 }
 new MutationObserver(install).observe(root,{childList:true});
 install();
}
