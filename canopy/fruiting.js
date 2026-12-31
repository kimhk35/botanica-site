import {bearing} from './orchard.js?v=217';
// Nodes describe a growing shoot in side view. Fruit weight changes the
// curvature of the supporting branch. The same anchor carries bud and fruit.
const r=n=>Math.round(n*100)/100;
const smooth=(x,a,b)=>{const v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)};
const path=(d,fill,stroke='none',width=.6)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const line=(d,c,w=1)=>path(d,'none',c,w);
const place=(x,y,a,k,s,h=k)=>k<=.005?'':`<g transform="translate(${r(x)} ${r(y)}) rotate(${r(a)}) scale(${r(k)} ${r(h)})">${s}</g>`;
const glass='url(#fl-round)';
const node=(x,y,u,v,dx=0,dy=0)=>t=>[x+(u-x)*t+4*dx*t*(1-t),y+(v-y)*t+4*dy*t*(1-t)];
function shoot(p,q,w=2,c='#427344'){
 const [x,y]=p(0),[a,b]=p(.5),[u,v]=p(q),[i,j]=p(1);
 const str=`M${r(x)} ${r(y)}Q${r(x+(2*a-1.5*x-.5*i)*q)} ${r(y+(2*b-1.5*y-.5*j)*q)} ${r(u)} ${r(v)}`;
 return q<.005?'':line(str,c,r(w))+line(str,'#c9e5798c',r(w*.35));
}
function branchLeaf(t,leaf,x,y,k,angle,i,l,kind,width){
 if(k<.01)return '';
 return leaf(x,y,angle,l*k,l*k*width*(.23+k*.77),kind,t.lc(i),t.v,{k:i,pattern:t.spec.pattern});
}
function garden(plant,e,leaf,bloom){
 const {g,spec:t,droop}=e,id=plant.baseId;
 const tomato=id===226,egg=id===227,potato=id===228,tabasco=id===231;
 const height=[82,65,55,76,64,87][id-226];
 const spread=[31,35,24,29,34,25][id-226];
 const buds=tomato?3:potato||egg?1:2;
 let back='',foliage='',front='',focus;
 const load=smooth(g,.73,.975);
 const elong=smooth(g,.133,.72)**.67;
 const pivot=node(80,116,80+(id%2?-4:6)*elong,116-height*elong*(1-droop*.009),-5*elong);
 back+=shoot(pivot,1,2.1+elong*1.8,egg?'#634554':'#436737');
 for(const [m,side] of [-1,1,0].entries()){
  const joint=pivot(side?.22+m*.14:1),start=.17+m*.05;
  const l=smooth(g,start,.63+.055*m)**.73;
  if(l<=0)continue;
  const x=joint[0]+side*(spread+(m?0:5))*l,y=joint[1]-(side?(tomato?35:height*.47):0)*l+side*1.8*load;
  const b=side?node(...joint,x,y,side*4*l,3*l):pivot;
  if(side)back+=shoot(b,1,1.4+1.3*l,egg?'#745254':'#4b7932');
  for(let j=0;j<(side?3:5);j++){
    const u=smooth(g,(side?start:.125)+.057*j,(side?start:.125)+.057*j+.237);
    const [a,c]=b(side?.24+j*.34:.12+j*.211),s=(j%2?1:-1)*(side||1);
    if(!u)continue;
    const angle=s*(24+u*(42-j*5)+droop*.71);
    const L=(egg?30:potato?19:tomato?21:24)*(1-.043*j);
    const kind=egg?'heart':tomato?'arrow':potato?'round':'lance';
    foliage+=branchLeaf(e,leaf,a,c,u,angle,j+m,L,kind,egg?.83:tomato?.56:potato?.68:.55);
    if(tomato||potato){
      for(const d of [-1,1])foliage+=branchLeaf(e,leaf,a+Math.sin(angle*.01745)*L*u*.36,c-Math.cos(angle*.01745)*L*u*.36,u,angle+50*d,j+3,L*.55,'oval',.54);
    }
  }
  if(g<.432)continue;
  const [bx,by]=b(1);
  for(let j=0;j<buds;j++){
   const delay=(j*2+(2-m))*.007,a=smooth(g,.443+delay,.61+delay);
   if(!a)continue;
   const z=buds===1?(side||1)*.64:(j-(buds-1)/2);
   const u=bx+z*(tomato?14:19)*a,v=by+((j%2?-5:1)+load*(egg?7:5)+5)*a;
   back+=shoot(node(bx,by,u,v,z*2*a,-7*a),1,1.75,egg?'#865262':'#436037');
   if(potato){
    for(const k of [-1,0,1]){
     const flower=smooth(g,.5+delay,.69+delay)*(1-.74*smooth(g,.8+delay,1));
     const U=u+k*8*flower,V=v-(k?3:9)*flower;
     front+=shoot(node(u,v,U,V,0,-1),1,1.1);
     front+=bloom(U,V,'star',e.fc,7*flower,smooth(g,.63,.76));
    }
   }else{
    const radius=(tomato?9.3:egg?12.2:tabasco?7.2:id===230?9.4:10.7)*(1-.11*j);
    const angle=tabasco?160-z*47:-z*19+(side||1)*4;
    front+=bearing(e,u,v,radius,m*3+j,t.fr[0],e.frc,{id,delay,angle});
   }
   if(m===2&&j===0)focus=[u,v+load*(tabasco?-10:11)];
  }
 }
 return {back:back+foliage,front,focus};
}

function gourds(plant,e,leaf){
 const {g,spec:t}=e,id=plant.baseId;
 const climbing=id===241||id===242, squash=id===243;
 const rise=smooth(g,.14,.75)**.6,load=smooth(g,.735,.974);
 let trunk='',canopy='',front='',focus;
 const H=(climbing?82:squash?40:52)*rise;
 const rails=climbing?smooth(g,.22,.45):0;
 if(rails){
  for(const side of [-1,1])trunk+=shoot(node(80+side*15,116,80+side*26,18),rails,2.7,'#9a723d');
  for(let j=0;j<3;j++){
    const k=smooth(g,.23+j*.05,.34+j*.05);
    if(k>0)trunk+=line(`M${80-(20+j*4)*k} ${95-28*j}h${(40+j*8)*k}`,'#c18e51',2.5);
  }
 }
 for(let m=0;m<3;m++){
  const side=m===0?0:m===1?-1:1;
  const progress=smooth(g,.12+m*.054,.615+m*.08)**.69;
  const reach=side*(climbing?30:squash?35:47);
  const b=node(80,116,80+reach,116-H*(side?(m===1?.76:.58):1),side*8+4*Math.cos(id),side?-11*rise:0);
  trunk+=shoot(b,progress,2.5);
  for(let i=0;i<4;i++){
    const u=.15+i*.265,leafGrow=smooth(progress,u-.05,u+.19);
    if(!leafGrow)continue;
    const [x,y]=b(u),d=(side||1)*(i%2?-1:1);
    const a=d*(12+leafGrow*(31+(i%2)*28)+e.droop);
    const len=(climbing?24:30)*leafGrow;
    canopy+=leaf(x,y,a,len,len*(id===241?.8:1.06),squash?'arrow':'heart',e.lc(m+i),e.v,{k:i+m,pattern:'veins'});
    if(i===2||i===3)canopy+=place(x,y,a*.33,leafGrow,line('M0 0Q-2-8 3-14C10-24 13-13 8-13C4-13 5-17 8-17','#679240',1.3));
  }
  const delay=.022*m,n=smooth(g,.44+delay,.6+delay);
  if(n>0){
    const [x,y]=b(progress*(side?.82:.94)),angle=side*(climbing?-18:9);
    const radius=climbing?id===241?10:12:squash?12:side?12:16;
    const u=x+(side||-1)*5*n,v=y+(side?2:-1)*n+load*4;
    trunk+=shoot(node(x,y,u,v,4,-3*n),1,2);
    front+=bearing(e,u,v,radius,m,t.fr[0],e.frc,{id,delay,angle});
    if(!m)focus=[u,v+load*13];
  }
 }
 return {back:trunk+canopy,front,focus};
}

// The hands of a banana bunch face upward as the developing fingers fill.
function banana(plant,e,leaf){
 const {g,spec:t}=e,id=plant.baseId;
 const rise=smooth(g,.16,.74)**.68,h=(id===127?62:id===126?57:46)*rise;
 const x=80+rise*(id===127?7:-6),y=116-h;
 let back=shoot(node(80,116,x,y,-rise*3),1,2+rise*8,'#75863a'),front='';
 for(let j=0;j<6;j++){
  const a=smooth(g,.146+.069*j,.43+.059*j);
  if(!a)continue;
  const side=j%2?-1:1,tilt=side*(7+(76-j*12)*a+e.droop*.8);
  const len=(56-j*1.7)*a;
  back+=place(x,y,tilt,len/47,path('M0 0Q-10-5-11-18L-6-20L-11-20Q-14-36-1-47Q11-43 12-32L4-29L12-29Q11-15 8-11L4-12L8-9Q4-3 0 0Z',e.lc(j),'#32502e')+path('M0 0Q-10-5-11-18L-6-20L-11-20Q-14-36-1-47Q11-43 12-32L4-29L12-29Q11-15 8-11L4-12L8-9Q4-3 0 0Z','url(#fl-crease)')+line('M0 0Q3-26-1-46M1-12L-8-20M1-22L9-28M1-28L-7-35M1-36L7-40','#eeed9985',1),len/47);
 }
 const k=smooth(g,.46,.69),load=smooth(g,.73,.98);
 if(k){
  const fx=x+18*k,fy=y+(20+17*load)*k;
  front+=shoot(node(x,y,fx,fy,7*k,-12*k),1,3,'#68733b');
  for(let j=0;j<3;j++){
    const f=smooth(g,.52+.043*j,.731+.042*j);
    if(!f)continue;
    const d='M0-5Q14-3 0 13Q-12 1 0-5Z',bract=t.fr?'#a23956':e.fc;
    front+=place(fx,fy+(j-2)*6*f,0,f*(1-.38*load),path(d,bract)+path(d,glass)+line('M-3-1Q0 7 1 8','#ffb890',.8));
  }
  if(t.fr)for(let j=0;j<3;j++)for(let i=0;i<5;i++){
    const delay=i*.004+j*.021,m=smooth(g,.687+delay,.928+delay);
    if(!m)continue;
    const ripe=smooth(g,.815+delay,.965+delay*.63),d='M1 0C-4-1-8-6-6-13Q-2-6 3-5Q7-2 1 0';
    front+=place(fx+(i-2)*3.4*m,fy-(3-j)*8*m,(i-2)*27+22,m,path(d,'#68903a')+`<g opacity="${r(ripe)}">${path(d,e.frc)}</g>`+path(d,glass)+line('M-6-13l.1-.5','#523522',1.8));
  }
  return {back,front,focus:[fx,fy-9]};
 }
 return {back,front};
}
export function fruiting(plant,e,leaf,bloom){
 if(e.spec.form==='banana')return banana(plant,e,leaf);
 if(e.spec.form==='gourd')return gourds(plant,e,leaf);
 return garden(plant,e,leaf,bloom);
}
export function palmFruit(plant,e){
 const t=e.spec,id=plant.baseId;
 const H=(18+40*(1-(1-Math.min(1,Math.max(0,(e.g-.22)/.56)))**2))*(t.tall||1),y=116-H;
 let front='';
 const count=id===133?9:id===137?7:id===222?5:3;
 for(let i=0;i<count;i++){
    const angle=i*2.399,x=80+Math.sin(angle)*(id===133?14:11);
    const dy=y+9+Math.cos(angle)*6+i*1.19;
    const k=smooth(e.g,.51,.66);
    if(!k)continue;
    const fx=80+(x-80)*k,fy=y+(dy-y)*k;
    front+=shoot(node(80,y,fx,fy,(fx-80)*.19,-3),1,1.25,'#706d35');
    front+=bearing(e,fx,fy,id===222?8.6:id===133?3.6:id===137?4.5:7.6,i,t.fr[0],e.frc,{id,angle:-Math.sin(angle)*22,delay:i*.006});
 }
 return {front,focus:[80,y+13]};
}

