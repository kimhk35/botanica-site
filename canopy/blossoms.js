// Floral architecture. Each entry lists habit and racemes in order of development.
// Raceme coordinates are lateral reach, stem rise, corolla radius and lateral lean.
const habits={
 26:['rose',[-7,82,21,-6],[-36,57,16,1],[31,66,18,9],[9,40,13,4]],
 27:['rugosa',[8,69,23,9],[-34,60,19,-8],[42,44,17,6]],
 28:['gallica',[1,88,18,7],[31,66,22,11],[-30,56,23,-14]],
 29:['hibiscus',[-4,78,28,3],[39,55,17,8],[-41,44,15,-7]],
 30:['mallow',[13,86,20,12],[-24,68,20,-10],[31,43,18,11],[-33,33,13,-10]],
 31:['camellia',[-16,72,22,-8],[28,57,23,6],[3,34,14,-3]],
 32:['sasanqua',[8,83,18,7],[40,58,14,9],[-26,64,19,-14],[-44,40,13,-5],[-3,40,15,3]],
 33:['mum',[-9,84,19,1],[27,71,17,5],[-40,55,15,-2],[5,46,16,0]],
 34:['sun',[9,78,31,-12]],
 35:['dahlia',[-7,79,26,-11],[33,62,20,6],[-39,46,17,-8]],
 36:['marigold',[14,83,19,9],[-21,65,20,-12],[37,50,16,10]],
 37:['calendula',[-17,71,15,-7],[13,85,16,4],[39,57,14,11],[-41,46,14,-9],[2,42,15,3]],
 38:['zinnia',[4,87,20,4],[-35,66,18,-8],[30,46,21,10]],
 39:['daisy',[2,72,14,10],[-25,53,13,-8],[31,58,14,12],[-44,36,11,-6],[14,35,12,6]],
 40:['petunia',[-10,72,21,-12],[31,63,18,12],[-41,40,19,-10],[11,37,20,6]],
 41:['trumpet',[10,64,21,12],[-27,57,18,-12],[43,39,16,9],[-5,33,17,-1],[-44,28,14,-6]],
 42:['pansy',[-11,65,22,-6],[26,57,19,8],[-40,37,15,-6],[4,34,17,2]],
 43:['violet',[12,62,17,9],[-21,54,15,-6],[38,41,12,8],[-40,35,12,-7]],
 44:['tulip',[-4,79,20,-9],[30,61,16,12],[-32,47,14,-15]],
 45:['lily',[12,85,20,-4],[-26,71,23,-9],[35,51,20,10]],
 46:['narcissus',[-20,76,19,-15],[22,63,19,13],[1,41,14,-3]],
 47:['hyacinth',[1,56,21,3],[-28,41,15,-7]],
 48:['iris',[9,80,19,6],[-28,55,17,-7],[33,40,14,8]],
 49:['gerbera',[-15,83,24,-12],[30,62,22,13]],
 50:['hydrangea',[-6,77,26,-3],[-41,43,20,-7],[33,54,24,12]],
 73:['kalanchoe',[4,66,20,2],[-28,46,16,-10],[33,42,16,7]],
 125:['chamomile',[-2,89,10,5],[-29,76,10,-9],[31,70,10,9],[-45,49,9,-7],[11,53,10,-4],[43,43,8,8]]
};
const round=x=>Math.round(x*100)/100;
const step=(n,a,b)=>{const x=Math.min(1,Math.max((n-a)/(b-a),0));return x*x*(3-2*x)};
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const line=(d,c,z)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${z}" stroke-linecap="round"/>`;
const dot=(x,y,r,c)=>`<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="${c}"/>`;
const place=(x,y,angle,z,body,h=z)=>!body||z<.009?'':`<g transform="translate(${round(x)} ${round(y)}) rotate(${round(angle)}) scale(${round(z)} ${round(h)})">${body}</g>`;
const fade=(k,s)=>k<.01?'':k>.99?s:`<g opacity="${round(k)}">${s}</g>`;
const shine='url(#fl-round)';
const solar='M0-1C-2-4-2-7 0-10Q3-7 0-1';
const lance='M0 0Q-5-6 0-10Q5-7 0 0';
const lip='M0 1Q-7-2-5-8Q-3-11 .5-9Q5-11 6-6Q7-3 0 1';
const ruffle='M0 0Q-5-3-4-8Q-4-10-2-9.5Q0-11 2-9Q4-10 4-7Q4-2 0 0';
const spoon='M0-1C-2-4-3-10 0-10C3-10 1-3 0-1';
let serial=0;
function colors(e,id){
 const outer=id===46&&!e.v?'#fffaee':e.fc;
 // Paint the tips and folded undersides along each petal's own axis.
 const make=(name,u,v,w)=>`<linearGradient id="${name}" x1=".22" y1="0" x2=".50" y2="1"><stop stop-color="${u}"/><stop offset=".22" stop-color="${v}"/><stop offset=".61" stop-color="${v}"/><stop offset="1" stop-color="${w}"/></linearGradient>`;
 const prefix='br'+(++serial).toString(36);
 return {defs:'<defs>'+make(prefix+'a','#fff6d4',outer,'#882139')+make(prefix+'b','#fff3cc',outer,'#392979')+'</defs>',lit:'url(#'+prefix+'a)',soft:'url(#'+prefix+'b)',raw:outer};
}

// Project the radial and tangent axes of each petal on a tilted flower face.
// The leading row folds toward the viewer last. Back petals are occluded first.
function whorl(p,count,shape,radius,width,turn,open,tilt,detail=false){
 const list=[];
 for(let i=0;i<count;i++){
  const t=(i/count+turn)*Math.PI*2,x=Math.sin(t),y=Math.cos(t);
  const f=step(open,.055*(1-y),.9+.04*Math.sin(i*11));
  const w=(.23+.77*f)*width*radius,h=radius*(.79+.21*f)*(.98+.04*Math.sin(i*5));
  const m=[w*y,w*x*tilt,-x*h*(.24+.76*f),h*(f*y*tilt+.78*(1-f)),0,.48*radius*y].map(round);
  const ribs=detail?line('M0-2Q-1-6 .1-8.7','#fffcd790',.24)+path('M0-1Q1-5 0-8Q2-5 0-1','#66143829'):'';
  list.push([y,`<g transform="matrix(${m.join(' ')})">${path(shape,p)}${ribs}</g>`]);
 }
 return `<g stroke="#7122395c" stroke-width=".23" stroke-linejoin="round">${list.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('')}</g>`;
}

function center(radius,count,shade,open,depth){
 let pollen='';
 for(let i=0;i<count;i++){
   const a=i*2.4,t=radius*.9*Math.sqrt(i/count);
   pollen+=dot(t*Math.cos(a),t*Math.sin(a),radius*(count>18?.078:.14),i%3?'#ffde6d':'#a35b12');
 }
 const f=step(open,.27,.94);
 return place(0,-.65*(1-open),0,f,dot(0,0,radius,shade)+dot(0,0,radius,shine)+pollen,f*depth);
}

// Several smaller florets sharing a single stem. The lower bells on a hyacinth
// unwind while upper ones are still closed. A hydrangea opens at its rim.
function cluster(kind,c,op){
 const spike=kind==='hyacinth',small=kind==='kalanchoe',n=spike?19:small?11:17;
 const parts=[];
 for(let j=0;j<n;j++){
  const t=j*2.4,d=Math.sqrt(j/n),y=spike?-j*.97:d*Math.sin(t)*7.2,x=spike?(1-j*.026)*4.3*Math.cos(t):d*Math.cos(t)*8.25;
  const f=step(op,spike?j*.021:(1-d)*.34,.67+.3*(spike?j/n:1-d)),s=(spike?2.85:small?3.2:3.1)*(.38+.62*f);
  const D=spike?'M0 1Q-4-1-3-4L-1-3L0-5L2-3L4-4Q4-1 0 1':'M0 0Q-5-1-3-3Q-1-5 0 0Q1-5 3-3Q5-1 0 0Q5 1 3 3Q1 5 0 0Q-1 5-3 3Q-5 1 0 0';
  const floret=`<g stroke="#54253e66" stroke-width=".23">${path(D,j%4===0?c.raw:c.lit)}</g>`+dot(0,0,.8,'#fceba9');
  parts.push([y,place(x,y,spike?155+x*13:18*j,s/3.4,floret,s/3.8)]);
 }
 return (spike?line('M0 1V-18','#50712c',1.5):dot(0,0,7,c.raw)+dot(0,0,7,shine))+parts.sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('');
}


function inflorescence(kind,c,f,i){
 const tilt=[.79,.9,.76,.67,.81,.68][i];
 const ring=(count,d,r,w,rot=0,u=f,depth=tilt,highlights=false,paint=c.lit)=>whorl(paint,count,d,r,w,rot,u,depth,highlights);
 const gold=(radius=2.2,n=9,col='#ffbe30')=>center(radius,n,col,f,tilt);
 const full=step(f,.15,1),late=step(f,.29,1);
 switch(kind){
  case 'sun':
   return ring(20,solar,1,.82,.012,f,.84,true)+ring(18,solar,.83,.94,.045,full,.88,true)+gold(4.48,55,'#64331c');
  case 'rose': case 'gallica': case 'rugosa': case 'camellia': case 'sasanqua':{
   const rose=kind==='rose'||kind==='gallica',single=kind==='rugosa'||kind==='sasanqua';
   let s=ring(single?5:7,lip,1,single?1.33:.94,.13,f,tilt,true);
   if(!single)s+=ring(6,lip,.74,1,.041,full,tilt,true);
   if(rose){
    s+=ring(5,lip,.53,1.16,.12,late,tilt)+ring(4,lip,.3,1.15,.04,late,tilt);
    s+=fade(full,line('M-1 0C1-2 3 1 0 1Q-3 1-2-2','#8c26487d',.65));
   }else s+=gold(single?3.4:2.65,15);
   return s;
  }
  case 'tulip':{
   let body='';
   const d='M0 1C-6 0-5-7-2-11Q0-12 2-11C6-8 5 0 0 1';
   for(const j of [-1,1,0,-.76,.93]){
    body+=place(j*(.52+1.25*f),0,j*(5+22*f),.66+.27*f,`<g stroke="#64263a77" stroke-width=".21">${path(d,c.lit)}</g>`+line('M-2-2Q-3-6-1-10','#fff5cb96',.32),1-Math.abs(j)*.085);
   }
   return body;
  }
  case 'lily':{
   const d='M0 0Q-6-6-1-9Q0-9 1-11Q4-6 0 0';
   let s=ring(3,d,1.1,1.2,0,f,.81,true)+ring(3,d,1,1.3,.166,full,.89,true);
   for(let i=-2;i<=2;i++)s+=place(0,0,22*i,full,line('M0 0L0-5.6','#c7a23f',.25)+line('M-.5-5.6L.6-6.2','#aa4810',.56));
   return s;
  }
  case 'iris':{
   let s='';
   for(const j of [-1,1,0])s+=place(0,0,j*(9+40*f),.73+.3*f,path(ruffle,c.soft)+line('M0-1Q-1-6 0-9','#fff8ccaa',.52));
   for(const j of [-1,1,0])s+=place(0,0,j*(153-52*f)+(!j?180:0),full,path(lip,c.lit)+path('M0 0Q-2-4 0-6Q2-4 0 0','#f4bc38'),full*(j?1:.76));
   return s;
  }
  case 'narcissus':
   return ring(6,lance,1.08,1.45,0,f,.87,true)+place(0,0,0,full,path('M-3-1Q3-8 6-3L5 1Q1 4-3 2','#efa92d')+dot(3,-1,3.6,'#ffce48')+dot(3,-1,2.6,'#b65e14')+dot(2,-1,.85,'#fff9b0'));
  case 'hibiscus':case 'mallow':
   return ring(5,lip,1,1.39,.025,f,.89,true)+place(0,0,0,full,ring(5,lip,.39,1.14,.012,1,.9,false,'#961637ae')+line('M0 1Q1-3 5-5','#fff4b7',.65)+line('M3-4L5-5','#ecaa29',1.6)+dot(6,-6,.75,'#ae3643')+dot(4.8,-6.3,.66,'#cf6948'));
  case 'trumpet':case 'petunia':
   return ring(5,lip,1,1.43,.085,f,.84,true)+ring(5,lance,.67,.46,.085,full,.84,false,'#70155866')+gold(1.7,4,'#5b1642');
  case 'pansy':case 'violet':
   return ring(5,lip,.94,1.21,.087,f,.95,true)+fade(full,path('M0 0Q-11-6-4 1L-1 1Q-6 8 0 6Q6 8 1 1L4 1Q11-6 0 0','#42224ac2'))+gold(1.45,4);
  case 'hyacinth':case 'kalanchoe':case 'hydrangea':
   return cluster(kind,c,f);
  case 'mum':return ring(14,spoon,1,1)+ring(12,spoon,.73,1.3,.04,full)+gold(2.9,10,'#c17514');
  case 'dahlia':return ring(11,lance,1,.86)+ring(9,lance,.76,1.05,.04,full)+ring(7,lance,.51,1.23,.13,late)+gold(1.55,5);
  case 'marigold':return ring(9,ruffle,1,.93)+ring(8,ruffle,.73,1,.06,full)+ring(5,ruffle,.45,1.3,0,late)+gold(1.55);
  case 'calendula':return ring(14,spoon,1,1.25)+gold(3.2,10,'#94371a');
  case 'zinnia':return ring(10,ruffle,1,.9)+ring(8,ruffle,.69,1.12,.061,full)+gold(3.4,13,'#803825');
  case 'gerbera':return ring(17,spoon,1,1)+ring(14,spoon,.8,1,.03,full)+gold(3.95,20,'#862923');
  case 'chamomile':return ring(10,spoon,1,1.3)+gold(3.64,6);
  default:return ring(13,spoon,1,1.23)+gold(2.75);
 }
}

function head(kind,c,e,index,radius,set,f){
 const lipRise=kind==='tulip'||kind==='hyacinth'?0:2.3*f;
 const cupped=kind==='tulip'||kind==='iris';
 const under='M-4 1Q-6-4 0-10Q7-4 4 1Q0 5-4 1';
 const inner=path(under,e.lc(2))+path(under,shine);
 const painted=path('M-3 0Q-4-5 0-10Q5-4 3 0Z',c.lit);
 const staged=kind==='hyacinth'||kind==='kalanchoe'||kind==='hydrangea';
 const bud=fade(1-step(f,.21,.58),inner+fade(step(set,.5,.94),painted+
    line('M-2-1Q-4-5 0-8.8','#fffbd780',.45)+path('M-2 0Q1-2 3-7Q5-2 0 2','#50163f3d')));
 const open=f>0?inflorescence(kind,c,f,index):'';
 const spread=step(f,0,.39);
 const sepal=[-1,1].map(dir=>place(0,.8,dir*(26+67*step(f,0,.55)),1,path('M0 1Q-3-1 0-8Q3-1 0 1',e.lc(index))+path('M0 1Q3-1 0-8','#22412699'))).join('');
 return place(0,0,0,radius/10,place(0,0,0,set*(cupped?.91:.72),bud)+
   place(0,0,0,.73*set,sepal)+
   place(0,-lipRise,0,(staged?.29:.55)+f*(staged?.71:.45),fade(spread,open),staged?.36+.64*f:.61+.39*f));
}

export function blossoms(plant,e,flora,leaf,bloom){
 const {g,v,spec:t,lc,droop}=e;
 if(g<.105)return {back:'',front:''};
 const id=+plant.baseId;
 const [kind,...axes]=habits[id]||habits[39];
 const bulb=t.form==='bulb',basal=(bulb&&id!==45)||[39,42,43,49].includes(id);
 const woody=id<33||id===50,feathery=id===125||id===36,broad=[34,50,73].includes(id);
 const blades=basal?6+id%4:0;
 const offsetAngle=8*Math.sin(id*5),rate=.016*Math.cos(id*3),node=.12+.025*(id%4);
 const shape=bulb?'lance':id===34||id===42||id===43?'heart':id===73?'round':feathery||id===33||id===37?'lance':'oval';
 const c=colors(e,id);
 let stems='',leaves='',front='',focus,root;
 for(let j=0;j<blades;j++){
   const side=j%2?1:-1,f=step(g,.104+rate+j*.033,.47+rate+j*.043);
   const len=f*(bulb?((id===48?84:id===46?72:id===47?54:66)-j*4.5):(id===49?43:id===43?32:37)-1.2*j)*(1-droop/88);
   const angle=offsetAngle+side*(9+f*(bulb?4.8*j+3:7*j+21)+droop*.75);
   leaves+=leaf(80+side*f*j,116,angle,len,len*(bulb?(id===46?.13:id===44?.36:.26):.73)*(.35+.65*f),shape,lc(j),v,{k:j});
 }
 for(const [i,[side,height,radius,lean]] of axes.entries()){
   const start=rate+(basal?.245:.12)+(.043+i*.004)*i;
   const k=step(g,start,.72+i*.029)**.71;
   if(!k)continue;
   const born=(woody||feathery||id===45||id===73)&&i>0;
   const branch=born?root(.26+.19*(i%2)): [80,116];
   const endX=80+(side+Math.sin(id*19+i*7)*1.8)*k;
   const endY=116-height*(1-droop*.009)*k;
   const bend=lean*k-(endX-branch[0])*(born?-.17:.14);
   const x=born?branch[0]+(endX-branch[0])*k:endX;
   const y=born?branch[1]+(endY-branch[1])*k:endY;
   const point=u=>[branch[0]+(x-branch[0])*u+2*bend*u*(1-u),branch[1]+(y-branch[1])*u];
   if(!i)root=point;
   const weight=id===34?5:woody&&!i?4.8:feathery?1.48:bulb?3.1:2.55;
   stems+=flora.stem(...branch,x,y,weight*(.34+.66*k),woody?'#6a6938':'#477c42',bend);
   const count=basal?0:i?(feathery?2:3):id===34?6:5;
   for(let j=0;j<count;j++){
     const side=(id+i+j)%2?-1:1,u=node+.60*j/(count-1),[X,Y]=point(u);
     const when=start+j*.059,m=step(g,when,when+.21),opening=step(g,when+.04,when+.26);
     const len=m*(id===34?34:id===50?30:id===73?28:bulb?28:feathery?17:21)*(i?.9:1)*(1-.065*j);
     const angle=side*(24+opening*(37+j%2*12)+droop)+lean+offsetAngle;
     const width=len*(bulb?.23:broad?.73:feathery?.29:.56)*(.24+.76*opening);
     leaves+=leaf(X,Y,angle,len,width,shape,lc(i*3+j),v,{k:i+j});
     if(feathery||id===26||id===27)for(const s of [-1,1]){
       const a=angle*Math.PI/180;
       leaves+=leaf(X+len*.32*Math.sin(a),Y-len*.32*Math.cos(a),angle+s*39,len*.55,width*.59,shape,lc(i+j),v,{k:i+j+1,vein:false});
     }
   }
   const offset=.023*i;
   const set=step(g,.505+offset,.68+offset);
   const f=step(g,.635+offset,.952+i*.009);
   const angle=lean*.94+droop*.96*Math.sign(side);
   if(!i&&g>=.5)focus=[x,y-radius*(kind==='hyacinth'?.85:kind==='tulip'?.58:.32)*set];
   // The terminal pair of leaves slowly cups the bud before the sepals open.
   const newTip=step(k,.04,.44)*(1-step(set,.03,.83));
   if(newTip){
      const length=(bulb?10:7)*newTip;
      for(const side of [-1,1])leaves+=leaf(x,y,angle+side*(11+17*k),length,length*.42,
         'lance',lc(i+1),v,{k:i,vein:false});
   }
   if(set)front+=place(x,y,angle,1,head(kind,c,e,i,radius,set,f));
 }
 return {back:(front?c.defs:'')+stems+leaves,front,focus};
}

