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

const oval=(x,y,w,h,paint)=>`<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(w)}" ry="${r(h)}" fill="${paint}"/>`;
const turn=Math.PI/180;
// The outer tepals lower first. The nearer petals mask the lower half of the
// reproductive centre until the inner whorl opens. No frame-dependent noise.
export function cup(x,y,g,color,size,petals=9,tilt=0,green='#50723e'){
 const k=ease(g,.51,.715),open=ease(g,.635,.968);
 if(k<.01)return '';
 const rows=petals<7?1:2;
 const beak='M0 1C-4 0-6-7 0-14Q8-6 0 1Z';
 let below='',above='';
 for(let j=0;j<rows;j++){
  for(let i=0;i<petals;i++){
   const a=(i+j*.44)*Math.PI*2/petals+.2,f=Math.sin(a),s=Math.cos(a);
   const spread=ease(g,.62+j*.064+.015*f,.915+j*.053+.012*s);
   const len=(1-j*.21)*(.73+.28*spread)*(.94+.06*Math.sin(a*4));
   const angle=s*(10+spread*(76-j*19))+(f>0?5:0);
   const height=1-spread*(f>0?.70:.22)*f*f;
   const d=group(s*(.28+open*2),f*2.9*open,angle,len*(.42+.64*spread),path(beak,color,'#92304565',.45)+path(beak,petal)+line('M0-2Q-2-6 0-11','#fffdec85',.53),height*len);
   if(f>.12)above=d+above;else below+=d;
  }
 }
 let heart=oval(0,-1,4.8,2.9,'#f6a820')+oval(0,-1,4.8,2.9,radial);
 for(let i=0;i<9;i++)heart+=dot(Math.cos(i*2.4)*4,-1.4+Math.sin(i*2.4)*2,.84,'#fff090');
 const cover=[1,-1].map(side=>group(0,1,side*(9+open*93),.85-open*.39,path('M0 1Q-5-1 0-12Q5-1 0 1',green)+path('M0 1Q-5-1 0-12Q5-1 0 1',fold))).join('');
 return group(x,y,tilt,size/15*k,below+layer(heart,open)+above+layer(cover,1-open*.8));
}

export function water(plant,e,render){
 const {g,spec:t,lc}=e,id=plant.baseId;
 const lotus=id===156,dwarf=t.small,victoria=t.form==='victoria';
 let back='',front='',focus;
 if(t.form==='submerged'){
   const growth=ease(g,.01,.86),width=id%4+3;
   for(let i=0;i<width;i++){
    const k=ease(g,.01+.07*i,.5+.068*i);
    const x=59+42*i/(width-1),h=k*(39+14*Math.cos(i*4.67+id));
    if(!k)continue;
    const sway=5*Math.sin(id+i),dx=sway*2;
    const d=`M${r(x)} 125q${r(dx)} ${r(-h*.67)} ${r(sway)} ${r(-h)}`;
    back+=line(d,lc(i),t.ribbon?4.3:1.8)+line(d,'#deff9c78',.74);
    if(!t.ribbon)for(let j=1;j<=7;j++){
      const q=j/8,wide=(id===171||id===172)?1.1:id===174?4:2.5;
      const u=x+4*sway*q*(1-q)+sway*q*q,v=125-h*(1.34*q-.34*q*q);
      for(const side of [-1,1])back+=group(u,v,side*(46+9*Math.cos(j*id)),ease(k,q*.58,q*.58+.38)*wide/3,path('M0 0Q-4-4 0-8Q4-4 0 0',id===173&&j>4?'#d58568':lc(i+j)),k*(.9+.2*Math.sin(j)));
    }
   }
   for(let i=0;i<7;i++){
    const v=125-((g*110+i*37)%50),k=clamp((125-v)/5)*clamp((v-75)/5);
    front+=dot(62+(i*37+id)%38,v,k*(1.1+growth),'#dbfffcb3');
   }
   return {back,front,pot:'jar'};
 }
 if(!['lily','lotus','victoria'].includes(t.form)){
   const view=render({...e,g:Math.max(t.form==='lettuce'?.25:0,g)});
   return {...view,back:group(80,116,0,.19+.81*ease(g,0,.78),`<g transform="translate(-80 -116)">${view.back}</g>`)};
 }
 back+=layer(oval(80,114,14,3,'#e9fff278')+oval(80,114,11,2.4,'#488f90')+dot(80,113,2,lc(2)),1-ease(g,.1,.38));
 const count=dwarf?8:victoria?4:6;
 for(let i=0;i<count;i++){
   const k=ease(g,.015+.065*i,.28+.071*i);
   if(k<.01)continue;
   const f=i%2?1:-1,angle=13*Math.sin(id*7+i*3.7),x=80+f*(10+((id*7+i*17)%20))*k;
   const y=109+(i*1.73%9)+(i%2)*1.4;
   const w=k*(victoria?19:dwarf?8:13)*(.88+.12*Math.sin(i*3+id));
   const disc=victoria?'M-14 0A14 12 0 1 0 14 0A14 12 0 1 0-14 0Z':'M0 0L9 9A14 11 0 1 1 13 4Z';
   const edge=victoria?'#984836':'#2f5438';
   const veins='M0 0L-10 5M0 0L-12-4M0 0L-3-9M0 0L6-8M0 0L11-3M0 0L1 10';
   back+=oval(x+1,y+2,w,w*.37,'#0c4e568c')+group(x,y,angle,w/14,path(disc,lc(i),edge,victoria?1.6:.68)+path(disc,radial)+line(veins,'#eaffb672',.8)+dot(-5,-3,1.45,'#e1ffffae'),w/(lotus?24:32));
 }
 const flowerCount=dwarf?3:(id===154||lotus?2:1);
 for(let i=0;i<flowerCount;i++){
   const p=g-i*.064,u=ease(p,.36,.687),shift=(id%5-2)*3;
   const x=80+u*(i===1?25:i===2?-25:shift),y=113-u*(lotus?(i?29:50):dwarf?10:13+id%5);
   if(!u)continue;
   if(!i)focus=[x,y-5];
   const d=`M80 114Q${r(x+u*6)} ${r((y+114)/2)} ${r(x)} ${r(y)}`;
   front+=line(d,'#466e39',2.3)+line(d,'#c6e47199',.7);
   front+=cup(x,y,p,e.fc,(i?.62:1)*(dwarf?12:lotus?24:victoria?21:18),id===160?5:8+id%4,i?9:id%2?4:-6,lc(2));
   front+=layer(oval(x,115,11,1.1,e.fc)+oval(x-2,117,6,.57,e.fc),.32*ease(p,.68,.95));
 }
 return {pot:'pond',back,front,focus};
}

export function rosette(plant,e){
 const id=plant.baseId,{g,spec:t,lc}=e;
 const bead=[67,69].includes(id),thin=id===68||id===52,flat=t.flat||id===66;
 const count=thin?15:bead?17:19+id%6;
 const rise=ease(g,.14,.8),baseY=116-rise*(flat?7:bead?14:17);
 let back='',front='',focus;
 const parts=[];
 for(let i=0;i<count;i++){
  const u=i/count,k=ease(g,.12+u*.615,.378+u*.605);
  if(!k)continue;
  const a=i*2.39996+id*1.56,s=Math.sin(a),c=Math.cos(a);
  const size=k*(1-u*.5)*(.64+.36*rise);
  const reach=thin?37:bead?24:32+id%3*2;
  const dx=size*c*reach*(1-.62*u),dy=size*(s*reach*.49*(flat?1.12:1)-(flat?3:thin?19:11)-u*25);
  const len=Math.hypot(dx,dy);
  const angle=Math.atan2(dx,-dy)/turn;
  const d=bead?'M0 0C-14-7-10-29 0-28C12-28 12-8 0 0Z':thin?'M0 0Q-10-3 0-30Q10-4 0 0Z':id===54?'M0 0Q-14-12-9-22L-1-20L4-30Q15-10 0 0Z':'M0 0Q-12-4-10-20Q-8-25-3-26L0-30L4-26Q19-20 0 0Z';
  const tip=t.tip||(['52','54','66'].includes(String(id))?'#db7765':'#ecffd099');
  let l=path(d,lc(i),tip,1.0)+path(d,radial)+path('M0-1Q-4-8-1-22Q2-10 0-1Z','#ffffff30');
  if(id===68)l+=line('M-3-14q3-2 6 0M-3-10q3-2 6 0M-2-18h4M-2-22h3','#f7f8d3c9',1.5);
  if(t.window)l+=path('M-8-20Q-3-31 7-22Q0-11-8-20','#c5fff86b')+line('M-3-18L-2-25M0-19V-26M3-17L4-24','#30645974',.95);
  if(id===55)l+=line('M-8-20L-10-23M-4-23L-4-27M4-22L5-26M9-19L11-22','#fffbdcbd',1.2);
  const w=size*(bead?.91:thin?.97:.9)*(.94+s*.1);
  parts.push({order:i*.27+s,markup:group(80+c*rise*2,baseY+s*rise*3,angle,w,l,Math.max(.23*w,len/30))});
 }
 parts.sort((a,b)=>a.order-b.order);
 const onset=ease(g,.54,.817),target=80+(id%2?-1:1)*(14+id%4*4)*onset;
 const h=(t.flat?63:47+id%4*6)*onset;
 if(onset){
   const x=target,y=baseY-h;
   back+=line(`M80 ${r(baseY)}Q${r(80+(target-80)*.15)} ${r(y-8*onset)} ${r(x)} ${r(y)}`,'#749054',1.85);
   const bells=t.fl?1:3;
   for(let i=0;i<bells;i++){
    const k=ease(g,.62+i*.04,.82+i*.04);
    const u=x+8*i*k*(id%2?1:-1),v=y-i*2*k;
    if(i)back+=line(`M${r(x)} ${r(y)}L${r(u)} ${r(v)}`,'#9d7053',1.1);
    back+=cup(u,v,g-.117-i*.016,t.fl||e.v?e.fc:id===68?'#fffae0':'#ffa374',t.fl?13:6.7,5,t.fl?0:124-i*37,lc(1));
   }
   if(g>.72)focus=[x,y];
 }
 front+=parts.map(p=>p.markup).join('');
 return {back,front,focus};
}

export function fern(plant,e){
 const id=plant.baseId,{g,spec:t,lc}=e;
 const arch=[176,177,187,190,191,199].includes(id),fan=[178,179,180].includes(id);
 const n=t.small?4:5+id%3;
 let back='';
 const blades=t.fine?8:fan?5:t.wide?7:9;
 for(let j=0;j<n;j++){
   const k=ease(g,.125+.067*j,.58+.063*j)**.7;
   if(!k)continue;
   const side=j%2?1:-1;
   const a=side*(Math.floor((j+1)/2)/(n/2))*(arch?86:67)+Math.sin(j+id)*8;
   const rad=a*turn,L=(t.small?47:57+id%6*3)*(1-.14*Math.abs(a)/90);
   const dx=L*Math.sin(rad),dy=-L*Math.cos(rad)*.94+(e.droop*.55+(arch?6:1))*Math.abs(a)/85;
   const at=u=>[80+u*dx+u*(1-u)*a*.14,116+dy*u-u*(1-u)*(arch?88:45)];
   const [x,y]=at(k),[u,v]=at(k/2),C=t.stemColor||lc(j);
   back+=line(`M80 116Q${r(2*u-(80+x)/2)} ${r(2*v-(116+y)/2)} ${r(x)} ${r(y)}`,C,1.75);
   const rolled=1-ease(k,.6,1);
   if(rolled>.01)back+=group(x,y,a,rolled*ease(k,0,.13),line('M0 0C-9-8 6-14 8-5C9 2 1 1 2-4Q3-7 5-4',lc(1),2.9));
   let leaves='';
   for(let i=0;i<blades;i++){
    const f=.19+i*.77/(blades-1),m=ease(k,f-.13,f+.04);
    if(!m)continue;
    const [x,y]=at(f),[bx,by]=at(f+.01),rot=Math.atan2(bx-x,y-by)/turn;
    const size=(1-.56*f)*m*(fan?1.68:t.wide?1.45:1.16);
    for(const d of [-1,1]){
      const form=t.fine||fan?'M0 0L-4-5L-1-8L0-6L3-9L5-6Z':'M0 0Q-5-4 0-11Q5-3 0 0';
      leaves+=group(x,y,rot+d*(40+21*m),size,path(form,lc(i+j))+path(form,fold));
    }
   }
   back+=leaves;
 }
 if(t.feet)back+=line('M76 113Q59 106 54 126M84 111Q98 106 104 121','#9f896a',4);
 return {back};
}


export function cactus(plant,e){
 const id=plant.baseId,{g,spec:t,lc}=e;
 const crown=t.cluster||id===87,single=t.fl?.[0]==='trumpet';
 let back='',front='',focus;
 const arms=t.cluster?[4,2,3,5][id-80]||2:0;
 for(let j=0;j<=arms;j++){
  const k=ease(g,j?.24+j*.078:.105,j?.61+j*.08:.78)**.58;
  if(!k)continue;
  const side=j%2?1:-1;
  const cx=j?80+side*(j>2?28:17)*k:80,foot=115+(j?1:0);
  const h=(id===80?63:id===82?55:t.big?57:id===83?39:id===89?32:44)*k*(j?.58+.08*Math.cos(id+j):1);
  const w=(id===80?12:id===82?15:t.big?29:21)*k*(j?.65:1);
  let skin=oval(0,-h*.5,w,h*.53,lc(j))+oval(0,-h*.5,w,h*.53,radial);
  let seams='',spots='';
  const ribs=t.ribs?9:6;
  for(let m=0;m<ribs;m++){
    const a=(m/(ribs-1)-.5)*2;
    seams+=`M0 ${r(-h)}Q${r(a*w*1.85)} ${r(-h*.51)} 0 0`;
    for(let z=0;z<6;z++){
     const f=.07+z*.15+.035*(m%2),x=a*3.75*w*f*(1-f),y=-h*(1-f),b=k*(id===81?3.5:id===87?2.8:1.8);
     spots+=`M${r(x-b)} ${r(y-b)}l${r(b)} ${r(b)} ${r(b)} ${r(-b)}m${r(-b)} ${r(b)}v${r(-b*1.43)}`;
    }
  }
  skin+=line(seams,'#143b2880',1.6*k)+line(seams,'#e5f58077',.83*k)+line(spots,t.spine||'#fff6b5',Math.max(.1,r(.92*k)));
  back+=group(cx,foot,j?side*(10+j*2)*k:0,1,skin);
  if(!j&&t.fl){
   const count=single?1:crown?5:2;
   for(let i=0;i<count;i++){
    const aa=i*2.4-.85,delay=i*.015,k=ease(g,.54,.79);
    const x=80+(single?(id===89?-21:12)*k:w*.55*Math.sin(aa)),y=foot-h+(single?-20*k:4+.17*h*Math.cos(aa));
    if(!i)focus=[x,y-6];
    if(single&&k)front+=line(`M80 ${r(foot-h+4)}Q${r(x)} ${r(y+8)} ${r(x)} ${r(y)}`,'#849347',4*k);
    front+=cup(x,y,g-delay-.033,e.fc,single?20:crown?8:10,7+id%3,(x-80)*1.35,lc(2));
   }
  }
 }
 return {back,front,focus};
}

