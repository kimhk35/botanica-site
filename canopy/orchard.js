// A single attachment persists from the first bud to the weight of a ripe fruit.
// All measurements are in plant plate units and all phases come from e.g.
const r=n=>Math.round(n*100)/100;
const smooth=(t,a,b)=>{const x=Math.min(1,Math.max(0,(t-a)/(b-a)));return x*x*(3-2*x)};
const path=(d,paint)=>'<path d="'+d+'" fill="'+paint+'"/>';
const stroke=(d,c,w)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+r(w)+'" stroke-linecap="round"/>';
const glaze='url(#fl-round)',fold='url(#fl-crease)',veil='url(#fl-petal)';
const move=(x,y,a,s,body,h=s)=>s<=.001||!body?'':'<g transform="translate('+r(x)+' '+r(y)+') rotate('+r(a)+') scale('+r(s)+' '+r(h)+')">'+body+'</g>';
const fade=(a,body)=>a<=.001?'':a>=.999?body:'<g opacity="'+r(a)+'">'+body+'</g>';
const disk=(x,y,b,c)=>'<circle cx="'+r(x)+'" cy="'+r(y)+'" r="'+r(b)+'" fill="'+c+'"/>';
function mix(c,d,u){
 if(!/^#[a-f\d]{6}$/i.test(d))return u>.5?d:c;
 return '#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-u)+parseInt(d.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join('');
}
const profiles={
 date:'M0 0C9 0 8 22 0 23C-8 22-9 0 0 0Z',
 papaya:'M0 0C7 0 10 16 6 22Q0 31-7 22Q-12 13-4 1Z',
 round:'M0 0C13 0 13 19 0 19C-13 19-13 0 0 0Z',
 apple:'M0 1C13-5 13 15 5 19Q3 20 0 18Q-3 20-6 18C-13 12-13-5 0 1Z',
 lemon:'M0-1C3 2 9 2 9 12Q9 19 2 22Q0 26-2 22C-12 19-11 3-2 1Z',
 peach:'M0 1C11-5 17 13 0 21C-15 14-13-4 0 1Z',
 pear:'M0 0C6 0 3 5 8 11C15 22 2 26-6 23C-12 20-11 15-7 10C-3 5-5 0 0 0Z',
 mango:'M0 0C9-1 9 8 8 15Q7 24-5 26Q-7 26-7 23C-4 17-17 8 0 0Z',
 fig:'M-2 0H2Q2 6 8 10C17 24-15 29-9 12Q-3 6-2 0Z',
 squat:'M0 0C15-2 15 16 0 16C-15 16-15-2 0 0Z',
 tomato:'M0 1C14-3 14 17 4 18Q0 20-4 18C-14 17-14-3 0 1Z',
 pepper:'M-3 1C6-3 5 5 2 16Q0 23-6 26Q-2 20-4 8Q-5 3-3 1Z',
 hot:'M0 0C9-2 10 6 7 13Q5 19 0 21L-2 18Q-8 20-8 8Q-10-1 0 0',
 long:'M0 0C6 0 4 10 7 14C13 28-8 32-6 17C-5 12-7 0 0 0Z',
 cucumber:'M0 0C6 0 6 26 1 30Q-2 32-5 28Q-2 17-4 7Q-4 0 0 0Z',
 squash:'M0 0C5 0 4 7 7 19C9 28-9 29-7 19Q-4 7-4 4Q-3 0 0 0Z',
 gourd:'M0 0C15-2 15 19 0 19C-15 19-15-2 0 0Z',
 pumpkin:'M0 1C16-3 16 19 5 18Q0 20-5 18C-16 19-16-3 0 1Z'
};
const types={133:'date',137:'date',222:'papaya',201:'lemon',203:'squat',206:'pear',207:'squat',208:'apple',211:'peach',214:'peach',217:'fig',219:'squat',220:'mango',226:'tomato',230:'hot',241:'cucumber',243:'squash',244:'pumpkin',245:'pumpkin'};
const cap='M0 1Q0-3-4-4L-3 0L-8 2L-3 2L-1 6L1 2L7 4L4 0L6-3Z';
function skin(id,kind,col,u,flame){
 const type=types[id]||kind,d=profiles[type]||profiles.round;
 const long=['long','pepper','squash','cucumber'].includes(type);
 const base=type==='long'?'#b8bb77':type==='cucumber'||type==='squash'?'#8aba45':'#96c54e';
 const green=mix('#cde774',base,smooth(u,0,.32));
 const tint=flame?null:[208,212,216,218,224,226,229,230,231].includes(id)?'#ffad47':[213,217,227].includes(id)?'#b78096':null;
 const paint=tint?u<.55?mix(green,tint,u/.55):mix(tint,col,(u-.55)/.45):mix(green,col,u);
 let detail='',top='';
 let sheen=long||type==='date'?'M-2 4Q-3 8-2 13':type==='pear'||type==='fig'?'M-4 12Q-7 15-6 18':type==='mango'?'M-5 4Q-8 8-5 13':'M-7 8Q-6 4-3 4';
 if(type==='apple'||type==='peach')detail=stroke('M0 2Q6 3 3 12','#83243d57',1.1)+stroke('M-3 1Q0 3 3 1','#70320d99',1);
 if(type==='fig'||type==='hot')detail=stroke('M0 2Q-7 13-3 20M2 2Q8 13 4 19','#f5b69591',1);
 if(id===218)detail=path('M-3 18L-4 23L-1 21L0 24L2 21L5 23L3 18Z',paint);
 if(type==='pumpkin'||type==='tomato'||type==='squat')detail=stroke('M-3 1Q-12 9-4 16M3 1Q12 9 4 16','#70271f46',1.2)+(type==='pumpkin'?stroke('M-1 1Q-6 10-1 18M1 1Q6 10 1 18','#57261059',.95):'');
 if(type==='gourd')detail=stroke('M-6 2L7 16M-10 6L1 18M-1 1L10 11M-6 16L6 2M-1 18L9 7M-10 11L0 1','#fcfbb474',1);
 if(id>=201&&id<=207||id===210||id===221||id===224)detail=stroke('M2 5h.1M4 7h.1M-1 12h.1M4 13h.1M-5 11h.1M0 8h.1M-2 15h.1','#692d0f54',1.3);
 if(type==='cucumber')detail=stroke('M1 6h.1M0 10h.1M2 15h.1M-1 20h.1M0 24h.1','#dafe99aa',1.6);
 if(id===219||type==='tomato'||type==='long')top=path(cap,type==='long'?'#574464':'#446730')+stroke('M0 0L-5 1M0 0L4 2','#aed873',1);
 else if(type==='pepper'||type==='hot'||type==='squash'||type==='cucumber')top=path('M-4 4L-2-1H2L4 4L1 3L0 5L-1 3Z','#416a2d');
 return path(d,paint)+detail+path(d,glaze)+stroke(sheen,'#fffde494',long?1.3:2.1)+top;
}
function flower(e,id,i,open,drop){
 const star=id>=226&&id<=245,c=e.fc||'#fffdea',n=id===219?4:id===218?6:5;
 const d=star?'M0 2Q-5-2 .3-10Q6-2 0 2Z':'M0 2C-8-3-5-11 0-9C5-12 7-2 0 2Z';
 const bud='M0 3Q-10-3 0-11Q9-3 0 3Z';
 const petal=path(d,c)+path(d,veil);
 let body=fade(1-smooth(open,.05,.65),path(bud,c)+path(bud,glaze)+path('M0 4L-7-3L-2 0L0-4L2 0L6-2Z','#7da038'));
 if(!open)return body;
 let rays='';
 for(let p=0;p<n;p++){
   const angle=p*360/n+23*i;
   const v=smooth(drop,p*.08,.65+.08*p);
   if(v>=1)continue;
   const b=angle*Math.PI/180;
   const spread=Math.sin(b)*v*10;
   rays+=fade(1-smooth(v,.02,.9),move(spread,v*v*14-5*Math.cos(b)*v,angle+v*96,.24+.76*open,petal,(.37+.63*open)*(1-.36*v)));
 }
 return body+fade(smooth(open,0,.52),rays)+fade(1-smooth(drop,0,.7),disk(0,0,2.8,'#d58b23')+stroke('M-1-1h.1M1.5 0h.1M0 1h.1','#ffec8b',1.7));
}
// x and y are the fixed attachment at the branch. Scale is the final radius.
// A delay of 0–.05 staggers adjacent flowers while leaving room for ripening.
export function bearing(e,x,y,scale,index,kind,color,options={}){
 const {id=0,delay=((index*7+id)%6)*.009,angle=(index%2?-1:1)*(7+index%4*3),flower:flowers=!!e.spec.fl}=options;
 const t=e.g-delay;
 if(t<=.555||scale<=.05)return '';
 const bud=smooth(t,.555,.667),open=smooth(t,.637,.728),drop=smooth(t,.735,.823);
 const set=smooth(t,.722,.79),swell=smooth(t,.754,.941),size=(.22*set+.78*swell)*scale;
 const ripe=smooth(t,.813,.953),sag=1.4*swell,twist=id===231?angle+(1-swell)*5:angle*(1.4-.65*swell);
 const sx=2*Math.sin(twist*.01745),sy=(id===231?-1:1)*(3*bud+sag);
 const pedicel=stroke('M0 0Q'+r(sx-1.1)+' 1 '+r(sx)+' '+r(sy),id<226?'#705232':'#477a39',1.45*bud);
 let body='';
 if(size>.05){
   const single=skin(id,kind,color||e.frc||'#cf4f30',ripe,e.v>=6);
   const shadow=path(profiles[types[id]||kind]||profiles.round,'#08211246');
   if(kind==='cherry'){
     const count=id===224?4:id===225?3:2;
     for(let k=0;k<count;k++){
       const dx=size*[.61,-.49,.06,.68][k],dy=size*[1.11,.66,1.83,2.46][k];
       body+=stroke('M0 0L'+r(dx)+' '+r(dy),'#80913d',.9)+move(dx,dy,k%2?8:-9,size*(count>2?.057:.067),single);
     }
   }else body=move(0,0,twist,size/10,move(1.3,1.1,0,1,shadow)+single);
 }
 if(flowers&&bud&&drop<1){
   const f=flower(e,id,index,open,drop),v=bud*(.44+.56*open)*Math.min(.92,scale*.12);
   if(id===215)body+=move(-4,-4,-8,v*.64,f)+move(2,0,twist,v*1.32,f);
   else if(id===220||id===224)body+=move(-3,1,-21,v*.58,f)+move(3,2,20,v*.53,f)+move(0,-3,2,v*.55,f);
   else body+=move(0,0,twist,v,f,v*.87);
 }
 if(!body)return '';
 return move(x,y,0,1,pedicel+move(sx,sy,0,1,body));
}

// Height, mature reach, pairs of scaffold branches, lift, trunk lean,
// lamina length, fruit radius and habit. Shapes come from the species,
// not the screen or current day, so a branch never swaps sides on replay.
const habit={
 19:[77,19,3,13,-5,27,0,'fiddle'],
 20:[80,24,3,7,3,24,0,'rubber'],
 201:[78,32,3,18,-5,17,7,'lemon'],
 202:[75,34,3,11,1,18,8,'globe'],
 203:[65,36,4,8,-4,15,6.7,'mandarin'],
 204:[71,32,4,14,6,14,6,'lime'],
 205:[78,39,3,12,5,18,10,'globe'],
 206:[75,37,3,17,-3,19,8.4,'pomelo'],
 207:[67,35,4,10,5,15,7,'yuzu'],
 208:[74,40,3,13,-5,17,8.5,'spreading'],
 209:[88,29,4,15,3,15,7,'upright'],
 210:[81,33,3,19,-4,17,8,'upright'],
 211:[68,39,3,20,4,19,8.5,'vase'],
 212:[77,38,3,12,-8,16,6.9,'weeping'],
 213:[80,34,4,13,7,14,6.8,'plum'],
 214:[72,37,3,15,-7,18,7.3,'spreading'],
 215:[76,43,3,14,5,12,5.4,'blossom'],
 216:[70,39,3,10,8,17,7.6,'plum'],
 217:[67,36,3,18,3,22,6.8,'fig'],
 218:[72,36,4,15,-6,15,7.6,'vase'],
 219:[69,33,3,14,5,22,9.6,'spreading'],
 220:[77,34,3,13,-4,20,7.9,'drooping'],
 221:[80,32,3,15,4,21,7.4,'upright'],
 223:[74,38,3,14,4,17,7.6,'spreading'],
 224:[76,36,3,10,-4,17,6.2,'drooping'],
 225:[77,35,3,15,-3,20,5.8,'drooping'],
 297:[83,35,4,10,-2,18,0,'ginkgo']
};
const blades={
 broad:'M0 0C-4-1-9-6 0-12C6-11 7-4 0 0Z',
 slim:'M0 0Q-6-6 0-14Q5-9 0 0Z',
 slimCurve:'M0 0Q-3-10 7-15Q6-5 0 0Z',
 round:'M0 0C-6-1-8-10-2-11Q5-14 5-7Q6-3 0 0Z',
 fig:'M0 0Q-7 0-7-5L-4-4Q-8-7-7-10L-2-8Q-2-12 0-14Q3-12 2-8L7-10Q8-7 5-5L7-6Q7-1 0 0Z',
 ginkgo:'M0 0L-1-4Q-6-5-8-9Q-6-13-1-13L0-10L1-13Q7-13 8-9L1-4Z',
 fiddle:'M0 0Q-8-1-5-6C1-10-12-16 0-16C12-16-1-10 5-6Q8-1 0 0Z',
 rubber:'M0 0C-7-2-6-13 0-15C7-14 7-3 0 0Z'
};
function blade(e,shape,x,y,angle,size,k,back){
 if(size<.25)return '';
 const d=blades[shape];
 const mid=shape==='slimCurve'?'M0 0Q1-7 6-14':shape==='ginkgo'?'M0 0V-9M0-4L-5-10M0-4L5-10':'M0 0L0-11';
 let body=path(d,e.lc(k))+path(d,back?'#133e3544':fold);
 if(!back)body+=stroke(mid,'#faffbb7a',.53);
 return move(x,y,angle,size/(shape==='slimCurve'||shape==='fiddle'||shape==='rubber'?15:12),body);
}
function wood(x,y,qx,qy,ex,ey,w,young){
 const d='M'+r(x)+' '+r(y)+'Q'+r(qx)+' '+r(qy)+' '+r(ex)+' '+r(ey);
 const base=stroke(d,young?'#577e3b':'#553528',w);
 return base+stroke(d,young?'#b2d56f':'#a77246',w*.57)+
   move(-w*.12,0,0,1,stroke(d,'#ffdc9075',w*.17));
}
function point(from,ctrl,to,t){
 return from*(1-t)*(1-t)+2*t*(1-t)*ctrl+to*t*t;
}
export function orchard(plant,e,flora,leaf){
 const id=+plant.baseId,{g,spec:t,droop}=e;
 const [height,reach,pairs,lift,lean,length,radius,style]=habit[id]||habit[202];
 if(g<=.17)return {back:''};
 const juvenile=smooth(g,.17,.345),maturity=smooth(g,.225,.785);
 const early=.325+.046*Math.sin(id*7.3);
 const first=juvenile*(early+(1-early)*maturity),H=height*first*(1-droop*.0035);
 const wide=style==='vase'||style==='spreading',up=style==='upright'||style==='ginkgo';
 const long=style==='drooping'||style==='weeping';
 const shape=blades[style]?style:id===211||id===218?'slim':long?'slimCurve':[203,207,210,214,219].includes(id)?'round':'broad';
 const air=style==='blossom',single=id===19||id===20;
 const root=80,ground=116,tip=root+lean*first,top=ground-H,bend=root-(lean*1.45+2*Math.sin(id))*first;
 const width=(single?2.4:3.65)*first;
 const load=smooth(g,.765,.972);
 let under='',stems='',leaves='',front='',focus;
 const branches=[],n=pairs*2;
 // A tapered curved leader.
 for(let i=0;i<4;i++){
   const f=i*.25;
   const x=point(root,bend,tip,f),end=point(root,bend,tip,f+.25),mid=point(root,bend,tip,f+.125);
   stems+=wood(x,ground-H*f,mid*2-.5*(x+end),ground-H*(f+.125),end,ground-H*(f+.25),width*(1.9-.37*i),g<.4||i===3);
 }
 stems+=move(root,ground,0,first,path('M-7 0Q-3-2-2-12L2-10Q2-3 7 0Z','#805538')+stroke('M-4-1L-2-5','#d29d64',1.1));
 for(let i=0;i<n;i++){
   const k=i>>1,side=(i+id)%2?1:-1,level=k/(pairs-1);
   const sprout=.204+.018*Math.cos(id)+i*.031+(i%2?.011:0);
   const a=smooth(g,sprout,sprout+.224),sprawl=a*(.42+.58*maturity);
   if(!a)continue;
   const noise=Math.sin(id*3.31+i*4.7);
   const h=.31+(wide?-.068:0)+level*.399+(i%2)*.065+noise*.03;
   const x=point(root,bend,tip,h),y=ground-h*H;
   const extent=reach*(.93+noise*.105-(up?.51:wide?.09:.19)*level+.17*Math.sin(level*3.14));
   const dx=side*extent*sprawl;
   const dy=sprawl*(lift+noise*3.5+(1-level)*(wide?6:2)+8*(1-maturity)-droop*.36-(long?4:2)*load);
   const ex=x+dx,ey=y-dy;
   const cx=x+dx*(.29+noise*.11),cy=y-dy*.44+(long?-14:wide?4:-5)*sprawl;
   stems+=wood(x,y,cx,cy,ex,ey,(2.8-level)*a,!radius||g<sprout+.17);
   const offset=.57+.07*noise;
   const mx=point(x,cx,ex,offset),my=point(y,cy,ey,offset);
   const forkX=mx+side*(2+noise*5)*sprawl,forkY=my-(air?10:15+noise*3)*sprawl;
   if(!single)stems+=wood(mx,my,mx-side*3*sprawl,my-6*sprawl,forkX,forkY,1.65*a,g<.55);
   // The inner fruit grows on the short spur rather than directly behind the outer one.
   const inward=pairs===3?k===1:k%2===1;
   const nodeX=inward?mx:ex,nodeY=inward?my-3*sprawl:ey;
   branches.push({x:nodeX,y:nodeY,i,side,level});
   const opened=smooth(g,sprout+.032,sprout+.3),L=length*opened*(.81+.19*maturity);
   const pitch=side*(.38+.62*opened);
   if(single){
     leaves+=blade(e,shape,ex,ey,pitch*(45+noise*19+droop),L,i,false);
     continue;
   }
   // Different ages within the same branch. Airy plum branches fill after flowering.
   const dense=air?.54+.46*smooth(g,.71,.93):1;
   const widthFactor=(long?1.24:1)*dense;
   const roll=droop+(long?28:3);
   for(let j=0;j<(air?2:3);j++){
     const shift=(j-1)*63;
     const alpha=side*(23+shift+roll+noise*13)*(.38+.62*opened);
     const size=L*(.74+.13*j)*widthFactor;
     under+=blade(e,shape,mx,my,alpha,size,i+j,true);
     under+=blade(e,shape,forkX,forkY,alpha-side*17,size*.92,i+j+1,true);
   }
   const size=L*(.88+noise*.135);
   leaves+=blade(e,shape,forkX,forkY,pitch*(12+roll+noise*17),size*dense,i+2,false);
   leaves+=blade(e,shape,forkX,forkY,pitch*(-54+roll+noise*14),size*.85*dense,i+1,false);
   leaves+=blade(e,shape,ex,ey,pitch*(64+noise*12+roll),L*dense,i+1,false);
   leaves+=blade(e,shape,ex,ey,pitch*(-9+noise*23+roll),size*dense,i+2,false);
   if(!air)leaves+=blade(e,shape,mx,my,pitch*(111+noise*22+roll),L*.96,i,false);
   if(e.v||!air)leaves+=leaf(ex,ey,pitch*(33+roll),size*.88,size*(long?.35:.56),t.shape,e.lc(i+1),e.v,{k:i});
 }
 const apex=length*(.48+.52*maturity)*juvenile;
 for(const i of [-1,1,0]){
   leaves+=blade(e,shape,tip,top,i*(52+droop)+lean,apex*(i===0?.77:1),i+2,false);
 }
 if(single)leaves+=blade(e,'slim',tip,top,-8,apex*.65,1,false);
 if(radius)for(const {x,y,i,side,level} of branches){
   const mid=i===2;
   const size=radius*(mid?1.13:1-.09*level+.055*Math.sin(i+id));
   const delay=mid?0:((i*3+id)%7)*.008;
   front+=bearing(e,x,y,size,i,t.fr[0],e.frc,{id,delay,angle:side*(11+4*Math.cos(i))});
   if(mid&&g>=.56)focus=[x,y+4+size*load];
 }
 return {back:under+stems+leaves,front,focus};
}
