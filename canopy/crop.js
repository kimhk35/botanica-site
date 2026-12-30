// A seedling is anchored at (0,0). The map, field and care portrait use the same
// plant silhouette. The renderer accepts real progress or a historical stage.
const num = n=>Math.round(n*100)/100;
const clip=n=>Math.max(0,Math.min(1,n));
const run=(p,a,b)=>clip((p-a)/(b-a));
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const stageG=[0,.15,.45,.77,1];
const level=t=>typeof t==='object'&&t?clip((+t.progress||0)/100):stageG[t]||0;
const dot=(x,y,r,h,c,edge='none',w=.38)=>`<ellipse cx="${num(x)}" cy="${num(y)}" rx="${num(r)}" ry="${num(h)}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
const path=(d,c,edge='none',w=.45)=>`<path d="${d}" fill="${c}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/>`;
const line=(d,c,w=.58)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const at=(x,y,r,k,s)=>k<=0?'':`<g transform="translate(${num(x)} ${num(y)}) rotate(${num(r)}) scale(${num(k)})">${s}</g>`;
const mix=(a,b,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-f)+parseInt(b.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
const palette={
 rice:['#f7bf47','#b77021','#fff6a9'],sticky:['#ffefa7','#ba873e','#ffffe6'],
 black:['#684268','#311d35','#dfb3da'],jasmine:['#fff7d7','#c8904b','#fff'],
 basmati:['#eebc72','#974d2d','#fff5bd'],barley:['#f2ab3d','#984e1a','#ffed83'],
 wheat:['#ffce62','#b16b22','#fff6be'],durum:['#ec8932','#8a401b','#ffd155'],
 corn:['#ffd638','#a95b0e','#fffdb1'],bluecorn:['#6274ce','#212e60','#b2d3ff'],
 potato:['#e8a951','#884823','#ffe7a4'],sweet:['#b23c52','#612136','#ff9792'],
 beet:['#fff9d9','#a7754c','#fff']
};
const ink='#1d582f',light='#edf9a68c';
const roundLeaf='M0 0C-6-2-7-9 0-13C6-10 7-3 0 0Z';
const heartLeaf='M0 0C-3 3-7-2-4-6Q-1-9 0-13Q1-9 4-6C7-2 3 3 0 0Z';
const blade='M0 0C-3-5-1-13 6-19Q1-10 0 0Z';
function leaf(x,y,rotation,k,c,d=roundLeaf){
 if(k<.03)return '';
 return at(x,y,rotation,k,path(d,c,ink,.48)+
   path(d==blade?'M0 0Q-1-10 6-19Q1-9 0 0Z':'M0 0L0-12Q8-5 0 0Z','#133e2b39')+
   line(d==blade?'M0-1Q0-8 4-15':'M0 0V-10M0-4L-3-7M0-6L3-9',light,.53));
}
const blossom=(x,y,k,c)=>at(x,y,0,k,series(5,i=>at(0,0,i*72,1,path('M0 0Q-3-3 0-4Q3-3 0 0Z',c,'#8c5f72',.36)))+dot(0,0,1.1,1.1,'#ffbf20'));
function cereal(c,p){
 const {id}=c, rice=c.art==='rice',q=run(p,.46,.85),ripe=run(p,.66,1);
 const height={sticky:18,jasmine:25,basmati:24,barley:19,durum:21}[id]||22;
 const spread={sticky:1.14,black:.86,jasmine:.78,basmati:.95,wheat:.8,durum:.95}[id]||1;
 const h=num(5+run(p,0,.65)*height+q*4);
 const green=mix(id==='black'?'#408254':id==='jasmine'?'#77b643':'#5eac3c',rice?'#cfaa39':'#d99032',ripe);
 const dark=mix(id==='black'?'#5b374c':'#306927',id==='black'?'#733648':'#9d5a22',ripe);
 const [gold,rim,glint]=palette[id];
 const seed=mix('#95c743',gold,run(p,.63,.96)),edge=mix('#498331',rim,ripe);
 const grass=series(7,i=>{
   let k=(.4+.49*run(p,.02,.62))*run(p,.035*i,.15+.035*i);
   return leaf(0,-i*.7,(i%2?-1:1)*(12+10*i)*spread-19,k,i%2?green:mix(green,'#dde858',.22),blade);
 });
 const heads=series(3,i=>{
   const lean=([-21,24,1][i])*(.6+.4*run(p,.12,.55))*spread;
   const k=i===2?1:(i?.88:.81)*run(p,.08,.34);
   const tail=rice?(28+ripe*(id==='jasmine'?55:65))*(i===2?.84:1):5+ripe*8;
   const long=id==='basmati'?1.17:id==='jasmine'?.96:1;
   const awn=id==='barley'?6:id==='durum'?3.8:2.1;
   const pin=rice?
    line('M0 0Q0-10 6-14',edge,1)+series(9,j=>at(.085*j*j,-1-j*1.52, (j%2?28:-28)+j*4,long,
     path(id==='sticky'?'M0 1Q-3-1 0-4Q3-2 0 1Z':'M0 1Q-2.6-1 0-4Q2.6-2 0 1Z',seed,edge)+line('M-.36 0Q-.9-1.8 0-3',glint,.51))):
    line('M0 0V-13',rim,1)+series(8,j=>at(0,-.6-j*1.42,j%2?34:-34,1,
     line('M0-2l-1.8 -'+awn,rim,.44)+path('M0 1Q-3-1 0-4Q3-2 0 1Z',seed,edge)+line('M-.5 0L0-3',glint,.57)));
   return at(0,0,lean,k,line('M0 0Q-1 -'+num(.6*h)+' 0 -'+h,dark,1.7)+line('M0 0V-'+h,green,.87)+
     leaf(0,-h*.38,i%2?25:-48,run(p,.2,.56),green,blade)+
     at(0,-h,i===0&&rice?-tail:tail,q*(i===2?1:.86),i===0&&rice?'<g transform="scale(-1 1)">'+pin+'</g>':pin));
 });
 return heads+grass;
}
function corn(c,p){
 const h=num(4+run(p,0,.75)*33), grow=run(p,.05,.72);
 const stem=line('M0 0V-'+h,'#246635',3.2)+line('M-.4 0V-'+h,'#98c73e',1.65);
 const tassel=at(0,-h,0,run(p,.48,.7),series(5,i=>at(0,0,i*16-32,1,line('M0 0V-9','#a26022',1.3)+line('M-.2-2V-9','#ffe199',.56))));
 const blades=series(6,i=>{
   const c=i%2?'#488d2c':'#73bc33';
   return at(0,-h*(.12+.124*i),0,run(p,i*.06,.18+i*.072)*(.86-.02*i),
      `<g transform="scale(${i%2?1:-1} 1)">${path('M0 0Q3-21 23-14Q11-16 0 0Z',c,ink,.64)}${path('M0 0Q7-17 23-14Q9-15 0 0Z','#e3ef69')}</g>`);
 });
 const [gold,rim,glint]=palette[c.id];
 const grain=mix('#d6e87f',gold,run(p,.64,.93));
 const cob=path('M-4 1Q-8-16 0-17Q7-17 4 1Z',grain,rim,.72)+series(5,k=>series(3,j=>dot(j*2.85-2.86,-3-k*2.8,1.37,1.51,grain,rim,.34)+dot(j*2.85-3.27,-3.5-k*2.8,.59,.46,glint)))+
    path('M0 4Q-7 1-7-11Q-5-5 0-3Q3-5 6-12Q6 1 0 4Z','#7eb832',ink,.5)+line('M0 3L-4-5M1 1L4-5','#e7eb90')+line('M-1-16L-2-19M1-16L2-18','#9f5524',.8);
 return stem+tassel+blades+at(1,-h*.54,23,run(p,.59,.98)*.84,cob)+at(-1,-h*.23,-31,run(p,.54,.91),cob);
}
function lotus(p){
 const h=num(4+run(p,0,.8)*28);
 const leafScale=.26+run(p,.04,.77)*.74;
 const pads=series(3,i=>{
   let x=[1,-8.5,9.5][i],y=-h*[.61,.22,.34][i];
   return line('M0 0Q'+x+' 0 '+x+' '+num(y),'#3a6e33',.95)+at(x,y,i===1?9:-9,leafScale*(i===0?1:run(p,.04,.29)),dot(0,.6,11.5,5.3,'#225f40')+path('M0 0L-8 3.4A11.5 5.2 0 1 1-2 5Z',i===0?'#54a961':'#82bd53','#256949')+line('M0 0L9-2M0 0L7 3M0 0L-4-4M0 0L-9 1','#e5f7a2',.55)+dot(5,0,1.05,.67,'#effffe'));
 });
 const petal='M0 0Q-6-3 0-13Q6-4 0 0Z',open=run(p,.61,.97);
 const bud=series(7,i=>at(0,0,[-3,3,-2,2,-1,1,0][i]*(3+open*21),1-i*.049,path(petal,i<2?'#e97baa':i<4?'#ffadc3':'#fff1f3','#bd426d')+line('M0-2L0-11','#ffbfd9')));
 return pads+line('M0 0Q-2 -14 0 -'+h,'#4e8033',1.25)+at(0,-h,0,run(p,.49,.79),bud+dot(0,0,3.3*open,1.4*open,'#f9c53d'));
}
function broad(c,p){
 const h=num(4+run(p,0,.75)*(c.id==='sweet'?15:c.art==='potato'?21:29));
 const soy=c.id==='soy',quinoa=c.id==='quinoa',sweet=c.id==='sweet',beet=c.id==='beet';
 const color=mix('#65b633',beet?'#559e35':sweet?'#5a8c36':quinoa?'#c98131':'#b8a336',run(p,.68,1));
 const stem=quinoa||sweet?'#aa423d':beet?'#ece99d':'#407e34';
 const head=quinoa?series(7,i=>at(0,-h+i*1.5,((i%2?1:-1)*i*8),run(p,.46,.82)*(.78+i*.03),
  path('M0 0Q-5-2 0-13Q5-2 0 0Z',mix('#efc66e','#c62d46',run(p,.67,1)),'#9a3429')+line('M0-3L1-9','#ffbd83',1.35)+dot(-.8,-5,.85,.75,'#f7865a'))):'';
 const leaves=series(7,i=>{
   const a=i%2?1:-1,k=run(p,i*.048,.16+i*.06);
   const y=-h*(i===0?1:.93-i*.109),x=i===0?0:a*(.7+k*(i===3||i===4?8:5));
   return line('M0 '+num(y+3)+'L'+num(x)+' '+num(y),stem,1.2)+
      leaf(x,y,i===0?0:a*(44+7*i),k*(beet?1.23:.92),i%2?mix(color,'#123c18',.2):color,sweet?heartLeaf:roundLeaf);
 });
 const flowerScale=run(p,.49,.67)*(1-run(p,.76,.98));
 const pod=path('M0 0Q9 9 0 16Q-4 11 0 0Z','#a5bd3c','#355c24',.65)+series(3,i=>dot(1.4,3+i*4,1.6,1.8,'#dee566','#64762a'));
 return line('M0 0V-'+h,stem,2)+leaves+head+
  (quinoa||beet?'':blossom(-5,-h+3,flowerScale,soy?'#e4c7ff':'#fff')+blossom(4,-h+6,flowerScale*.86,sweet?'#ffbacb':'#d4a1eb'))+
  (soy?at(-4,-h+6,25,run(p,.65,.92),pod)+at(3,-h+10,-15,run(p,.71,.98),pod):'');
}
function tubers(c,p){
 const [fill,stroke,shine]=palette[c.id];
 const bulb=c.id==='sweet'?'M-9-2C-2 0 1-8 10 0C6-2 0 10-9-2Z':c.id==='beet'?'M-6-3Q0-5 6-3Q9 1 0 11Q-8 0-6-3Z':'M-7-1Q-6-5-1-4Q8-4 7 1Q5 5-2 4Q-8 3-7-1Z';
 const unit=path(bulb,fill,stroke,.6)+line('M-4-1Q-3-3 2-2',shine,1)+dot(3,0,.68,.5,stroke)+dot(.1,2,.48,.45,stroke);
 return c.id==='beet'?at(0,1,0,run(p,.42,.92),unit):at(-7,1,-20,run(p,.42,.94),unit)+at(7,2,24,run(p,.6,.95)*.9,unit);
}
function plant(c,p){
 if(c.id==='lotus')return lotus(p);
 if(c.id==='quinoa')return broad(c,p);
 if(c.art==='rice'||c.art==='barley')return cereal(c,p);
 if(c.art==='corn')return corn(c,p);
 return broad(c,p);
}
function rooted(c,p){
 const wet=c.land==='paddy';
 const foot=wet?dot(0,0,14,2.8,'#0c494f61')+line('M-12 0Q-11-3-4-3M0 3Q11 4 14 0','#cbffef',.69):dot(1,1,12,2.7,'#341a1094');
 const seed=p<.19?at(0,-.85,-17,1-run(p,.05,.19),dot(0,0,4.8,2.65,'#dfad54','#644221')+line('M-3-.6Q-1-2 1.5-1','#fffdb3',.88)):'';
 const shoot=p<=0?'':p<.09?at(0,0,0,p/.09,plant(c,p)):plant(c,p);
 return foot+seed+`<g class="${p>=1?'grain-sway':'grain-young'}">${shoot}</g>`;
}
export function grainArt(c,t){
 if(!c||(!t&&typeof t!=='object'))return '';
 const p=level(t);
 return rooted(c,p)+(c.art==='potato'?at(0,-.58,0,.68,tubers(c,p)):'');
}
let serial=0;
export function grainBed(points,c,t,size,random,wind,between){
 if(!c||!t)return '';
 const rows=2,cols=3;
 const id='row15'+(++serial), body=grainArt(c,t);
 const sites=[];
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const [x,y]=between(points,(i+.5+(j?.025:-.025))/cols,j?.764:.36);
    const k=size(y)*(1+j*.105)*(.97+.08*random());
    sites.push({x,y,k,lean:wind+(random()-.5)*8});
 }
 return `<defs><g id="${id}">${body}</g></defs>`+sites.sort((a,b)=>a.y-b.y).map(({x,y,k,lean},i)=>
  `<g transform="translate(${num(x)} ${num(y)}) scale(${num(k)}) rotate(${num(lean)})" style="--grain-lag:-${num((i*.39+x*.014)%3)}s"><use href="#${id}"/></g>`).join('');
}
function rootStudy(c,p){
 const wet=c.land==='paddy', color=wet?'#a0d7cf':'#f7d597';
 const threads=series(7,i=>{
    const k=run(p,.02+i*.045,.58+i*.05);
    if(k<=0)return '';
    const end=(i-3)*5, h=num(15-Math.abs(i-3)*1.6);
    return at(0,0,0,k,line('M0 0Q'+num(end*.75)+' 4 '+end+' '+h,color,.63)+line('M'+num(end*.625)+' '+num(2+h*.25)+'l3 1.2m-3-1.2l-2 2',color,.44));
 });
 const rhizome=c.id==='lotus'?series(3,i=>at(-11+i*10,9,-8,run(p,.48+i*.1,.8+i*.09),dot(0,0,5,2.8,'#ffce84','#97652b')+line('M-3-1H2','#fff7a9'))):'';
 return path('M-26 0H26V20H-26Z',wet?'#4a705f':'#684025')+path('M-26 0H26V5Q6 4-2 7Q-18 8-26 6Z',wet?'#2a817f':'#93552f')+
   series(12,i=>dot((i*17)%47-23,3+(i*7)%14,.73,.49,'#ffffff29'))+threads+rhizome+(c.art==='potato'?at(0,3,0,1,tubers(c,p)):'');
}
export function grainPortrait(c,progress){
 const p=level({progress});
 return `<svg viewBox="-25 -51 50 68" aria-hidden="true" class="fd-ico grain-portrait"><circle cx="13" cy="-38" r="8" fill="#f9dc82"/><path d="M-25-9Q-15-18 2-9Q15-17 25-11V0H-25Z" fill="#9bb75e"/>${rootStudy(c,p)}${rooted(c,p)}</svg>`;
}
