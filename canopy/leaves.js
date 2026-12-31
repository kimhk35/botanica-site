// Local blade coordinates are measured from the petiole along the midrib.
// Expansion follows the attachment point so stems cannot get ahead of leaves.
const round=x=>Math.round(x*100)/100;
const step=(g,a,b)=>{const f=Math.max(0,Math.min(1,(g-a)/(b-a)));return f*f*(3-2*f)};
const path=(d,fill,extra='')=>`<path d="${d}" fill="${fill}"${extra}/>`;
const line=(d,c,w=1)=>path(d,'none',` stroke="${c}" stroke-linecap="round" stroke-width="${w}"`);
const at=(x,y,a,k,body,w=k)=>k<.005||!body?'':`<g transform="translate(${round(x)} ${round(y)}) rotate(${round(a)}) scale(${round(w)} ${round(k)})">${body}</g>`;
const fade=(s,f)=>f<=0?'':f>=1?s:`<g opacity="${round(f)}">${s}</g>`;
const fold='url(#fl-crease)',shine='url(#fl-round)';
const palette=(e,i)=>e.v>=7&&i%2===0?['url(#g-aurora)','url(#g-prism)','url(#g-eden)'][e.v-7]:e.lc(i);
const rim=v=>({1:'#f6ebc4',3:'#f2a497',6:'#f2c75c'})[v]||'#183523a6';
const painted=(d,e,i,opacity=.75)=>path(d,palette(e,i),` fill-rule="evenodd" stroke="${rim(e.v)}" stroke-width="${e.v===1||e.v===6?1.5:.55}" stroke-linejoin="round"`)+path(d,fold,` opacity="${opacity}" fill-rule="evenodd"`);
const heart='M0 0C-6 10-20 6-18-11C-16-25-5-29 0-40C6-30 16-27 18-12C20 5 7 11 0 0Z';
const arrow='M0 0Q-18 16-16 3C-15-13-9-30 0-40Q9-28 16 2Q20 17 0 0Z';
const split='M0 0C-8 13-20 7-19-4Q-14-3-7-7Q-21-4-19-13Q-13-12-6-15Q-20-15-16-22Q-13-22-5-23Q-17-24-11-30L-4-30Q-10-31-9-33L0-40Q10-31 9-29L4-29Q14-28 15-23Q10-21 6-21Q18-22 18-15Q12-13 6-14Q20-12 19-6Q17-4 7-7Q14-3 19-3C20 8 8 12 0 0Z';
const mini='M0 0C-8 9-17 4-16-6L-5-10Q-17-8-16-14Q-15-21-4-21Q-18-22-8-32L0-40Q10-33 12-25L5-24Q17-23 16-13Q15-10 4-12Q18-9 16-2Q12 10 0 0Z';
const lace='M0 0C-20 2-16-26-1-40C15-29 22-4 0 0Z';
const notches='M-6-2q-4 4-6 2t6-2Zm4-10q-7 4-8 2t8-2Zm0-8q-4 3-6 2t6-2ZM6-2q4 4 6 2T6-2ZM3-11Q9-7 10-9T3-11ZM2-18Q6-15 8-17T2-18Z';
const perforations='M-3-4C-14-3-14-10-8-9Q-3-8-3-4ZM-2-11C-16-11-15-19-10-18Q-3-16-2-11ZM-2-19C-11-20-13-27-7-26Q-1-24-2-19ZM-2-27Q-9-33-2-34ZM2-4Q4-10 10-10Q13-4 2-4ZM2-12C3-16 12-21 12-16Q10-11 2-12ZM2-19Q2-25 9-25Q11-20 2-19ZM1-26Q1-33 5-31Q7-28 1-26Z';
const windows='M-4-6C-7-4-12-8-10-9Q-6-10-4-6ZM-3-14C-10-12-13-19-9-18Q-5-18-3-14ZM-3-21Q-10-23-7-26Q-3-26-3-21ZM3-7Q4-10 9-11Q12-7 3-7ZM3-14C4-17 10-20 10-17Q9-13 3-14ZM2-21Q3-26 8-25Q8-21 2-21Z';
const rib='M0 0Q1-15 0-39';
const whiteRibs='M0-5Q-6-8-14-4M0-6Q6-8 14-4M0-10Q-8-16-15-13M0-11Q8-16 15-13M0-17Q-6-23-12-21M0-18Q7-22 12-21M0-24Q-6-30-7-28M0-25Q5-29 7-28';
const fleck='M-6-1l-6-5 4-1-4-5 8 4ZM7-17l3-4 3 6-5 4 3-6ZM-3-26l-5 2 3-5ZM4-3l6-2-3 5Z';
const moisture='<circle cx="-6.4" cy="-18" r="1.8" fill="#bbeadc90" stroke="#1f413488" stroke-width=".7"/><circle cx="-7" cy="-18.6" r=".7" fill="#ffffe6"/>';

// The change in cross section precedes the final tilt of the blade.
function broad(e,id,i,x,y,angle,size,w,u,juvenile=false){
 if(size<.5)return '';
 const sheet=id===4,holes=!juvenile&&(id===2||id===3),lobed=!juvenile&&(id===1||id===5||id===7);
 const d=holes?lace+(id===2?windows:perforations):lobed?id===1?split+notches:mini:e.spec.shape==='arrow'?arrow:heart;
 const veins=e.v===3?'#ffd0ca':sheet?'#153d32':e.spec.pattern==='veins'?'#eaffd5eb':id===1?'#b9e477ad':'#e2fcaba6';
 let art=painted(d,e,i,.63);
 if(sheet)art+=path(heart,'#c5e0d98c');
 if(!holes&&!lobed){
   if(id===6||id===11||e.v===4)art+=path(fleck,e.v===4?'#c2a8ea':id===6?'#ffee7aad':'#cae3d9b8');
   if(id===13)art+=path('M0-1L-12 2L-4-6L-11-11L-5-10L0-36L5-11L11-14L4-6L12 1Z','#fff1c682');
   art+=line(whiteRibs,veins,sheet?1.65:1);
   art+=line('M-14-12Q-12-20-7-24','#fff9ce4d',2);
 }else if(lobed){
   art+=line('M0-2Q-8 5-14 1M0-2Q9 5 14 1M0-8Q-7-10-13-9M0-8Q7-10 14-9M0-16Q-8-19-13-18M0-15Q9-19 14-17M0-23L-9-26M0-22L9-25',veins,.78);
   if(e.v===4)art+=line('M-11 2h1M-10-9h2M9-18h2M13-9h1','#d6bbea',2.5);
 }else if(e.v===4)art+=line('M-5-10h2M4-18h1M4-26h1','#d6bbea',1.55);
 art+=line(rib,veins,1.22);
 if(!lobed&&!holes&&i%3===0&&e.spec.shape!=='arrow')art+=moisture;
 // A luminous folded seam is visible during unfurling.
 if(u<1)art+=fade(path('M0 0Q-10-16 0-40Q4-14 0 0','#e6ef87d9')+line('M0 0Q3-20 0-39','#416332',1.5),1-u);
 return at(x,y,angle,size/40,art,w/36*(.105+.895*u));
}

const profiles={
  1:[7,53,46,1.03,65],  5:[6,35,35,.86,72], 9:[6,43,37,.77,65], 10:[5,48,46,1.04,46],
  12:[9,49,41,.53,48],13:[6,47,41,.82,50],14:[7,45,46,.68,53],15:[5,38,44,.77,58],
  16:[5,46,42,.74,67],17:[6,42,37,.91,47],21:[8,47,37,.71,33],25:[9,48,44,.47,60],
  139:[8,52,50,.38,51],140:[7,42,36,.75,38]
};
function spread(e,id,flora,leaf,bloom){
 const {g,droop:d,spec:t,v}=e;
 const [n,arc,len,width,height]=profiles[id];
 const big=easeHeight(g);
 let stems='',back='',front='',focus,best=0;
 for(let i=0;i<n;i++){
   const pair=i>>1,sign=i%2?1:-1,azimuth=sign*(1-2*pair/(n-1)),base=g-.145-.566*(i/n)**1.24;
   const k=step(base,0,.274)**.66,open=step(base,.085,.34);
   if(k<.01)continue;
   const edge=Math.abs(azimuth),a=(1-.6*edge),arch=(i%3-1)*4;
   const x=80+azimuth*(arc-12)*k*big+Math.sin(id+i*4)*4*k;
   const y=116-(height*a+arch)*k*big*(1-d*.01);
   const lid=(21===id?99:id===139?58:id===16?74:id===9?48:id===1?72:80);
   const angle=azimuth*(lid+d*.53)*(.23+.77*open)+sign*(6+6*Math.cos(id+i*2));
   const length=len*(.65+.35*a)*k*big*(1+.045*Math.sin(id*i));
   const score=length*open;
   if(score>best){
     best=score;
     focus=[x+Math.sin(angle*Math.PI/180)*length*.47,y-Math.cos(angle*Math.PI/180)*length*.47];
   }
   const stem=t.stemColor||(id===9?'#924039':id===13?'#a45658':'#47773d');
   const st=flora.stem(80,116,x,y,(id===16?4:2.65)*k,stem,sign*k*7);
   stems+=st;
   if(id===16)stems+=line(`M80 116Q${round((80+x)/2+sign*k*7)} ${round((116+y)/2)} ${round(x)} ${round(y)}`,'#4b3c2e',3*k).replace('/>',' stroke-dasharray="2 5"/>');
   if(id===12||id===14||id===21||id===25||id===139||id===140){
     const color=id===25&&v===0&&i%3&&!e.st.wilted?'#b54532':e.lc(i);
     const shape=id===139?'lance':t.shape;
     back+=leaf(x,y,angle,length,length*width*(.12+.88*open),shape,color,v,{k:i,pattern:t.pattern});
     if(id===139||id===21){
       const detail=id===21?'M-2-5Q-14-5-13-10Q-5-11-2-5M-1-11Q-14-12-14-17Q-6-16-1-11M-1-17Q-13-20-12-23Q-5-24-1-17M-1-24L-9-28L-2-28Z':'M-1-5Q-7-6-6-12Q-1-11-1-5M-1-12Q-9-14-7-19Q-1-19-1-12M-1-20Q-7-23-5-27Q-1-26-1-20M-1-26L-5-32L-1-30Z';
       back+=at(x,y,angle,length/40,path(detail,'#142c28a3')+`<g transform="scale(-1 1)">${path(detail,'#142c28a3')}</g>`,(.12+.88*open)*(id===139?.61:.74));
     }
   }else back+=broad(e,id,i,x,y,angle,length,length*width,open,id===1&&i<2);
 }
 if(t.fl)for(let i=0;i<3;i++){
    const q=g-.586-.04*i,m=step(q,0,.21),x=80+(i-1)*20*m,y=116-(i===1?69:57)*m;
    if(!m)continue;
    stems+=flora.stem(80,116,x,y,1.6,'#73a24e',0);
    if(i===1&&m>.55)focus=[x,y];
    front+=bloom(x,y,t.fl[0],e.fc,m*10,step(q,.07,.34));
 }
 return {back:stems+back,front,focus};
}
const easeHeight=g=>.7+.30*step(g,.16,.994);


function trail(e,id,flora){
 const {g,droop}=e;
 const pole=id===4,climb=id<6;
 let back='',front='',focus;
 if(pole){
   const q=step(g,.17,.775);
   back+=at(80,116,0,q,path('M-9 0V-90Q0-96 9-90V0','#94633d')+path('M-9 0V-90Q0-96 9-90V0',shine)+
     line('M-6-5v-11m3-5v-18m1-2v-25m7-10v-12M6-12v-28M4-48v-14M-5-69v-17','#e0ba6b99',2.2),.94);
 }
 const directions=climb?(pole?[0]:[1,-1]):id===6?[-1,1,0]:id===7?[1,0]:id===8?[1,-1]:[-1,0,1];
 let best=0;
 directions.forEach((side,j)=>{
   const n=pole?8:climb?j?5:7:side===0?4:6;
   const upright=climb&&!(id===3&&j===1);
   const full=g-.139-j*.114;
   if(full<=0)return;
   const h=step(full,0,.805-j*.10)**.69;
   const get=t=>{
     const s=t;
     if(pole)return [80+1.8*Math.sin(11*s),116-77*s];
     if(upright){
       return [80+side*(6*Math.sin(s*8)+(j?37:21)*s),116-s*((j?46:78)-(id===3?11:0))*(1-droop*.011)];
     }
     if(!side)return [80+Math.sin(t*7)*6,116-t*(id===7?61:54)*(1-droop*.01)];
     return [80+side*(44*Math.sin(s*1.82)),116-(id===8?56:id===6?45:38)*Math.sin(s*2.8)*(1-droop*.01)+s*s*(id===6?21:10)];
   };
   let branch='M80 116',blades='';
   for(let i=1;i<=14;i++){
     const [x,y]=get(h*i/14);
     branch+='L'+round(x)+' '+round(y);
   }
   const stem=line(branch,'#305735',2.6)+line(branch,'#d1e98b88',1.05);
   back+=stem;
   
   for(let i=0;i<n;i++){
     const position=.14+.81*i/(n-1),q=h-position+.153,k=step(q,0,.153),u=step(q,.04,.19);
     if(!k)continue;
     const [x,y]=get(Math.min(position,h)),dir=(i%2?1:-1)*(side||1);
     const a=upright?(pole?dir*56:dir*(38+i*3)+side*8):side?side*(20+133*i/(n-1))+dir*30:dir*55;
     const ang=(a+Math.sign(a)*droop)*(.22+.78*u),length=k*(.75+.25*h)*(pole?25:upright?id===2?31:36:id===7?29:id===11?21:23);
     const dx=x+dir*(pole?0:3)*k,dy=y-3*k;
     blades+=flora.stem(x,y,dx,dy,1.7*k,'#58904a',0);
     blades+=broad(e,id,j*n+i,dx,dy,ang,length,length*(id===2?.66:id===3?.86:pole?.93:id===7?.7:.86),u,(climb&&!pole||id===7)&&i===0);
     const score=length*u*(1+i/n);
     if(score>best){
       best=score;
       focus=[dx+Math.sin(ang*Math.PI/180)*length*.47,dy-Math.cos(ang*Math.PI/180)*length*.47];
     }
   }
   if(upright||!side)back+=blades;
   else front+=blades;
 });
 return {back,front,focus};
}

// Compact blades keep densely branched herbs lightweight in the specimen grid.
const small={
 basil:'M0 0C-10-3-7-15 0-20C9-13 8-4 0 0Z',
 sage:'M0 0C-5-2-6-9-4-16Q0-24 4-16C6-9 5-2 0 0Z',
 zz:'M0 0C-8-4-6-16 0-20C8-18 8-3 0 0Z',
 velvet:'M0 0Q-5-1-5-11Q-5-21 0-20Q6-21 5-11Q5-1 0 0Z',
 mint:'M0 0Q-8-1-7-7L-5-6L-7-11L-5-10L-6-14L-4-13L0-20L4-13L6-14L5-10L7-11L5-6L7-7Q8-2 0 0Z',
 round:'M0 0Q-9-2-8-11Q-8-20 0-20Q8-20 8-11Q9-2 0 0Z',
 heart:'M0 0C-4 5-12-5-7-10L-8-11L-4-13L-5-14L0-20L4-14L3-13L8-11L7-10C12-4 4 5 0 0Z'
};
function budleaf(e,i,x,y,a,l,u,kind,fat=1){
 if(l<.4)return '';
 const d=small[kind],s=kind==='zz',v=kind==='velvet',sage=kind==='sage';
 let art=painted(d,e,i,.62);
 const details=s||v?'M-3-7Q-5-11-1-16':sage?'M0-5l-3-3m3-1l3-3m-3-2l-3-2':'M0-5l-5-4m5 3l5-4M0-10l-4-3m4 2l4-3';
 art+=line('M0 0Q.6-7 0-18',e.v===3?'#ffbbb1':'#daef967e',.85)+line(details,s||v?'#f2ffd895':'#fffec860',s||v?1.5:.54);
 if(v)art+=line('M-4-15L-3-18M0-19h.6M3-18L4-16','#7a3e2b',1.7);
 if(e.v===4)art+=line('M-2-10h.2M2-7h.2M1-14h.1','#d3baff',1.7);
 return at(x,y,a,l/20,art,l/20*fat*(.18+.82*u));
}
function fronds(e,id){
 let back='',focus;
 const zz=id===18;
 const dirs=zz?[-18,28,-39,3,46]:[4,-24,33],H=zz?[79,68,53,89,48]:[62,47,43];
 dirs.forEach((a,j)=>{
   const q=e.g-.144-j*(zz?.098:.16),k=step(q,0,.52)**.73;
   if(!k)return;
   const len=H[j]*k,ang=a*(.38+.62*k)+e.droop*Math.sign(a)*.62;
   const d='M0 0Q0 '+round(-len*.61)+' 0 '+round(-len);
   let twig=line(d,zz?'#376635':'#ab8063',zz?4.2:3.3)+line(d,'#d2ec927a',1.5);
   for(let i=0;i<4;i++)for(let s of [-1,1]){
     const u=step(q,.046*i+(.022*s),.25+.06*i);
     twig+=budleaf(e,i+j,0,-len*(.28+.196*i+s*.026),s*(19+(46-i*4)*u),(zz?20:23)*u*(1-i*.084),u,zz?'zz':'velvet');
   }
   twig+=budleaf(e,j,0,-len,0,k*(zz?16:21),k,zz?'zz':'velvet');
   back+=at(80+(j-1)*2*k,116,ang,1,twig);
   if(!j)focus=[80+Math.sin(ang*Math.PI/180)*len*.73,116-Math.cos(ang*Math.PI/180)*len*.73];
 });
 return {back,focus};
}

const aromatic={
  // internode count / shoot length / outward arch / leaf / width / raceme length
  101:[4,70,27,'basil',1.11,26], 102:[4,78,24,'mint',.84,24],
  103:[4,71,30,'mint',.84,0],104:[3,54,34,'round',.95,0],105:[5,79,25,'mint',1.05,0],
  107:[4,62,35,'sage',.93,0],108:[3,67,33,'sage',1.23,29],109:[3,65,25,'mint',1.15,32],
  114:[3,59,30,'mint',1.3,0],115:[4,67,36,'heart',.93,26]
};
function herbs(e,id,flora){
 const [n,h,w,kind,fat,spike]=aromatic[id];
 const stems=id===103||id===107||id===104?[0,1,-1,-.5,.54]:id===102||id===114?[0,-1,.9,.51]:[0,-1,1];
 let back='',front='',focus;
 const tint=id===102?'#864159':id===105?'#743a4f':id===109?'#9a7aa6':'#41703c';
 stems.forEach((side,j)=>{
   const q=e.g-.142-.086*j,k=step(q,0,.569-j*.052)**.74;
   if(!k)return;
   const x0=80+side*3,y0=116;
   const dx=w*side*k,dy=h*k*(1-.27*Math.abs(side)-.036*j)*(1-e.droop*.01);
   const bend=(Math.cos(id+j*4)*6-side*6)*k;
   const node=t=>[x0+dx*t+2*bend*t*(1-t),y0-dy*t];
   const [x,y]=node(1);
   back+=flora.stem(x0,y0,x,y,2.4*k,tint,bend);
   for(let i=0;i<n;i++){
     const t=.226+.74*i/(n-1),[px,py]=node(t);
     for(let dir of [-1,1]){
       const delay=i*.203/n+dir*.015;
       const m=step(q,delay,.26+delay),u=step(q,delay+.072,delay+.35);
       const angle=dir*(18+(68-29*t)*u+e.droop+4*Math.sin(j+i))+side*20;
       const length=(id===109?27:id===103?22:23)*m*(1.24-t*.52)*(.9+.1*k);
       back+=budleaf(e,i+j+(dir===1?1:0),px,py,angle,length,u,kind,fat);
     }
   }
   if(!j)focus=[x,y+3];
   if(!spike)return;
   const time=e.g-.555-j*.044;
   const p=step(time,0,.23);
   if(p<=0)return;
   let spray=line('M0 0V'+round(-spike*p),tint,1.54);
   const lip=id===108?'M0 1Q-3-1-2-7L-5-10Q0-13 3-8Q0-7 1 0Z':'M0 1Q-7-1-3-4Q-4-8 0-7Q4-9 4-4Q7-1 0 1Z';
   for(let i=0;i<7;i++){
     const off=i*.018,s=step(time,off,.151+off),a=step(time,.134+off,.303+off),direction=i%2?1:-1;
     if(!s)continue;
     const cy=-spike*p*(.19+.119*i);
     const bud=path('M0 0L-3-3L-1-4L0-6L3-4L2-1Z',e.lc(i))+path('M0 0L-3-3L-1-4L0-6L3-4L2-1Z',shine);
     const corolla=path(lip,e.fc,' stroke="#5e1a3955" stroke-width=".65"')+path(lip,'url(#fl-petal)')+line('M0-3l.35-1','#fffaa7',1.3);
     spray+=at(0,cy,direction*(20+a*(52-5*i)),s,bud+at(0,-2,0,.12+.88*a,corolla,.16+.87*a));
   }
   front+=at(x,y,side*18,1,spray);
   if(!j)focus=[x,y-spike*p*.68];
 });
 return {back,front,focus};
}

export function foliage(plant,e,flora,leaf,bloom){
 const id=plant.baseId;
 if(e.g<.14)return {};
 if(e.spec.form==='vine'||id===2||id===3||id===4)return trail(e,id,flora);
 if(id===18||id===72)return fronds(e,id);
 if(aromatic[id])return herbs(e,id,flora);
 if(profiles[id])return spread(e,id,flora,leaf,bloom);
 return {back:leaf(80,115,0,62*e.g,42*e.g,e.spec.shape,e.lc(1),e.v)};
}

