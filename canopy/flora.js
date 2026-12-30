// Botanical plates are procedural so an individual plant keeps its exact growth,
// pigmentation and care state in the nursery, journal, auction and photographs.
let stamp=0;
const uid=()=> 'bot'+(++stamp).toString(36);
const round=x=>Math.round(x*10)/10;
const path=(d,c,more='')=>`<path d="${d}" fill="${c}" ${more}/>`;
const line=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-linecap="round" stroke-width="${w}"/>`;
const mix=(paint,add,hue=0)=>{
 const hsv=/^hsl\((-?[\d.]+) ([\d.]+)% ([\d.]+)%/.exec(paint);
 if(!hsv)return paint;
 return `hsl(${round(+hsv[1]+hue)} ${Math.min(88,+hsv[2]+10)}% ${Math.max(8,Math.min(90,round(+hsv[3]+add)))}%)`;
};
function glazedPot(info) {
 const id=uid(), rainbow=info.id==='rainbow',body=rainbow?'url(#'+id+'mix)':info.body;
 return `<defs>
 <linearGradient id="${id}v"><stop stop-color="#352020" stop-opacity=".55"/><stop offset=".23" stop-color="#612918" stop-opacity="0"/><stop offset=".52" stop-color="#fff2bd" stop-opacity=".11"/><stop offset=".76" stop-color="#fffbd5" stop-opacity=".44"/><stop offset="1" stop-color="#552a22" stop-opacity=".28"/></linearGradient>
 ${rainbow?`<linearGradient id="${id}mix"><stop stop-color="#ff99ad"/><stop offset=".26" stop-color="#fbdb77"/><stop offset=".6" stop-color="#65ddb6"/><stop offset="1" stop-color="#a898ff"/></linearGradient>`:''}</defs>
 <g class="fl-pot"><ellipse cx="78" cy="145" rx="31" ry="4" fill="#22170d" opacity=".21"/>
 <path d="M53 116L58 140Q58 145 80 146Q102 145 102 140L107 116Z" fill="${body}" stroke="#402e2580" stroke-width=".9"/>
 <path d="M53 116L58 140Q58 145 80 146Q102 145 102 140L107 116Z" fill="url(#${id}v)"/>
 <path d="M55 123Q80 133 105 123L104 128Q80 137 56 128Z" fill="#3c241a" opacity=".26"/>
 <path d="M59 140Q79 147 101 140M58 136Q79 143 102 136" stroke="#f9c885" stroke-width=".85" fill="none"/>
 <path d="M50 115L51 122Q52 127 80 128Q108 127 109 122L110 115" fill="${info.rim}" stroke="#522c2580" stroke-width=".7"/>
 <path d="M50 115L51 122Q52 127 80 128Q108 127 109 122L110 115" fill="url(#${id}v)"/>
 <ellipse cx="80" cy="115" rx="30" ry="7.7" fill="${info.rim}" stroke="#fff3c4" stroke-width="1.1"/>
 <ellipse cx="80" cy="115" rx="26.3" ry="5.6" fill="#4c281b"/>
 <ellipse cx="81" cy="116" rx="24" ry="4.5" fill="#835238"/>
 <path d="M61 115l3 -1m3 3l2-1m3 2l4-1m10 1l3-2m5 1h2m-5-4h2m-15 1h1m17 0l2-1" fill="none" stroke="#dca263" stroke-width="1.7" stroke-linecap="round"/>
 <path d="M85 125q13-1 19-4m-9 10l-2 6" stroke="#fff7dc" stroke-linecap="round" stroke-width="2.5" opacity=".57" fill="none"/>
 <circle cx="80" cy="135" r="5.3" fill="#ad642a" stroke="#fada94"/><path d="M80 138v-3q-4 0-4-3 3 0 4 3 1-4 4-4 0 4-4 5" fill="#ffe69d"/></g>`;
}
function container(kind,ordinary) {
 if(kind==='jar')return `<rect x="49" y="57" width="62" height="88" rx="12" fill="#a5f3f550" stroke="#3f8a95" stroke-width="1.8"/><path d="M50 75Q68 69 80 74T110 75V136Q104 150 50 139Z" fill="#50c5d170"/><ellipse cx="80" cy="59" rx="32" ry="6" fill="#dbfcff60" stroke="#2d979c" stroke-width="2"/><path d="M104 70v56M56 83v26M57 59q19-6 43-1" stroke="#f1ffff" stroke-width="3" opacity=".8" stroke-linecap="round" fill="none"/><g stroke="#defaff" fill="none"><circle cx="59" cy="117" r="3"/><circle cx="96" cy="101" r="2"/><circle cx="62" cy="92" r="1.8"/></g>`;
 if(kind!=='pond')return ordinary;
 return `<ellipse cx="78" cy="144" rx="36" ry="5" fill="#50382940"/><path d="M29 114Q31 145 80 146Q129 145 131 114Z" fill="#296a70" stroke="#154b4c"/><path d="M33 124Q76 148 127 124Q95 158 49 137Z" fill="#529598"/><path d="M31 120Q80 144 129 120M41 132Q80 153 119 132" stroke="#f8d797" stroke-width="1.8" fill="none"/><ellipse cx="80" cy="115" rx="51" ry="13" fill="#f5cb89" stroke="#a16441"/><ellipse cx="80" cy="115" rx="47" ry="10.5" fill="#3fadb5" stroke="#287a83"/><path d="M40 115q10 6 23 5m28-11q23 0 28 5m-31 6q10 1 21-2" fill="none" stroke="#d6fbf2" stroke-width="1.8"/>`;
}
function stem(x,y,u,v,w=2,color='#518751',bend=3){
 const mid=round((x+u)/2+bend),my=round((y+v)/2);
 const d=`M${round(x)} ${round(y)}Q${mid} ${my} ${round(u)} ${round(v)}`;
 return line(d,color,round(w))+(w>=1.75?line(d,'#f5ffc759',round(w*.32)):'');
}
function leaf(x,y,degrees,len,w,shape,paint,variant,opts={},outline,traits,shade){
 if(len<.6)return '';
 const {vein=true,k=0,pattern,stroke}=opts;
 const key=traits[variant]||{};
 const base=shade(variant)&&k%2===0?shade(variant):mix(paint,(k%3-1)*2,0);
 const h=round(len),wide=round(w);
 const d=outline(shape,h,wide);
 let form=path(d,base,`fill-rule="evenodd" stroke="${stroke||key.edge||'#143f2a70'}" stroke-width="${key.edgeW||.48}"`);
 if(shape!=='needle' && h>4 && w>=2.4){
  // Blade halves bend independently with the midrib. Preserve fenestrations.
  const extended=['heart','split','round','arrow','oval','paddle'].includes(shape);
  const q=extended?.383:shape==='strap'?.19:.25;
  let rib='',spark='';
  for(let i=1;i<=(h>=21?4:2);i++){
   const off=i/(h>=21?5.7:3.6),depth=round(h*off);
   const lw=round(w*q*Math.sin((.1+off*.91)*Math.PI)),rise=round(h*.148);
   rib+=`M0 -${depth}q${round(lw*.74)} -${round(rise*.32)} ${lw} -${rise}m-${lw} ${rise}q-${round(lw*.6)} -${round(rise*.39)} -${lw} -${rise}`;
  }
  if(w>6&&h>=9){
   form+=path(d,'url(#fl-crease)', 'fill-rule="evenodd" opacity=".78"');
   spark=`M${round(-w*q*.66)} -${round(h*.47)}Q${round(-w*q*.76)} -${round(h*.62)} ${round(-w*q*.22)} -${round(h*.83)}`;
   if(!['split','fan'].includes(shape))form+=line(spark,'#e2ff9452',round(w*.081));
  }
  if(vein)form+=line(`M0 -.3Q${round(h*.025)} -${round(h*.5)} 0 -${round(h*.94)}`,key.vein||'#f3ffd483',h>16?.87:.54);
  if(h>=10&&w>4&&vein)form+=line(rib,pattern==='stripes'?'#193f2b8a':pattern==='veins'?'#efffddad':'#eaffc15a',pattern?1.05:.48);
  if((pattern==='spots'||key.spots)&&h>=8)
   for(let n=0;n<5;n++)form+=`<ellipse cx="${round((n%2?1:-1)*w*q*.5)}" cy="${round(-h*(.22+n*.13))}" rx="${round(w*.075)}" ry="${round(h*.045)}" fill="${key.spots||'#fff6c6'}"/>`;
  if(k%4===0&&h>17&&w>10)form+=`<circle cx="1.9" cy="-${round(h*.49)}" r="1.12" fill="#e8ffee99" stroke="#12432c45" stroke-width=".5"/>`;
 }
 return `<g transform="translate(${round(x)} ${round(y)}) rotate(${round(degrees)})">${form}</g>`;
}
function flower(x,y,form,paint,r,f=1,heart='#ffd45a',original){
 if(r<.45)return '';
 f=Math.min(1,Math.max(0,f));
 const packed=['ball','umbel','spike','iris'].includes(form);
 if(packed||r<3.9||!['rose','camellia','tulip','cup','sunflower','daisy','chamomile','pansy','star','lily','narcissus','hibiscus','trumpet'].includes(form)){
   return `<g stroke-linejoin="round" stroke-width=".35" stroke="#81371647">${original(x,y,form,paint,r,f,heart)}</g>`;
 }
 const size=round(r*(.56+.49*f));
 const translate=`translate(${round(x)} ${round(y)}) scale(${Math.round(size*100)/1000})`;
 let petals='';
 if(f<.36||form==='cup'||form==='tulip'){
  petals=`<path d="M0 2C-7 1-7-7-6-11L-3-8L0-13L4-8L6-11Q8 1 0 2" fill="${paint}" stroke="#73353670"/><path d="M-5-9Q-2-1 4-1Q-5 4-5-9" fill="#7e163a64"/><path d="M6-10Q0-6 0 2Q6 2 6-10" fill="#fff1c45e"/><path d="M-1-10Q1-8 0-6M4-8L3-5" stroke="#fffcde" opacity=".72" fill="none"/><path d="M0 3l-5-4 5 2 4-2Z" fill="#537632"/>`;
 }else{
  const rays=['sunflower','daisy','chamomile'].includes(form),double=form==='rose'||form==='camellia',n=rays?(form==='sunflower'?17:12):form==='lily'||form==='narcissus'?6:5;
  const pd=rays?'M0 0C-2-3-2.2-9 0-10C2.5-9 2-3 0 0Z':double?'M0 1C-8-1-7-9-2-9Q4-12 6-6Q7-1 0 1Z':form==='lily'?'M0 0Q-6-5 0-11Q7-5 0 0Z':'M0 1C-10-5-4-11 0-9C6-12 8-3 0 1Z';
  const court=double?3:1;
  for(let l=0;l<court;l++)for(let j=0;j<n;j++){
   const theta=round(360*j/n+l*27);
   petals+=`<g transform="rotate(${theta}) scale(${1-l*.285})"><path d="${pd}" fill="${form==='narcissus'?'#fffbd7':paint}" stroke="#5d142e45" stroke-width=".45"/><path d="${pd}" fill="url(#fl-petal)"/><path d="M0-2Q-1.5-5 0-8" fill="none" stroke="#fff0c4" stroke-width=".52" opacity=".47"/></g>`;
  }
  const core=form==='sunflower'?'#783e23':double?'#9f2d37':form==='narcissus'?paint:heart;
  petals+=`<circle r="${rays?3.65:double?1.15:2.55}" fill="${core}"/><path d="M-1-1h.1M.9 1h.1M-1 1h.1M1-.9h.1M0-2h.1" stroke="#ffe494" stroke-width=".86" stroke-linecap="round"/>`;
  if(form==='hibiscus')petals+=line('M0 0Q3-2 4-8','#ffe16d',1.1)+'<circle cx="4" cy="-8" r="1.6" fill="#ffba32"/>';
 }
 return `<g transform="${translate}">${petals}</g>`;
}
const defs=`<defs><linearGradient id="fl-crease" x1="0" y1=".16" x2=".92" y2=".36">
 <stop stop-color="#002920" stop-opacity=".46"/><stop offset=".19" stop-color="#8bce4c" stop-opacity=".18"/><stop offset=".48" stop-color="#effd9f" stop-opacity=".6"/><stop offset=".51" stop-color="#0a3c24" stop-opacity=".44"/><stop offset=".78" stop-color="#0a3c24" stop-opacity=".03"/><stop offset="1" stop-color="#112b1a" stop-opacity=".5"/></linearGradient>
 <linearGradient id="fl-petal" x1="0" y1="0" x2=".34" y2="1"><stop stop-color="#fff7c1" stop-opacity=".78"/><stop offset=".54" stop-color="#fec98f" stop-opacity="0"/><stop offset=".92" stop-color="#6c123e" stop-opacity=".55"/></linearGradient></defs>`;
function plate(svg) {
 // Keep gradient references local in nested maps and exported standalone photos.
 const id=uid();
 const stone=svg.includes('url(#fl-round)')?'<radialGradient id="fl-round" cx=".32" cy=".24" r=".85"><stop stop-color="#ffffa5" stop-opacity=".45"/><stop offset=".42" stop-color="#fff376" stop-opacity=".04"/><stop offset=".82" stop-color="#112d25" stop-opacity=".37"/><stop offset="1" stop-color="#120b19" stop-opacity=".64"/></radialGradient>':'';
 return svg.replace('role="img"','class="flora-plate" role="img"').replace('>',()=> '>'+(stone?defs.replace('<defs>','<defs>'+stone):defs)).replaceAll('fl-round',id+'r').replaceAll('fl-crease',id+'l').replaceAll('fl-petal',id+'p');
}
function sprout(f,info,v,care,color,base,outline,traits,shade){
 const g=Math.min(1,Math.max(0,(f-.15)/.85)),c=color(info,v,0,care);
 const tip=base-4-g*17;
 let tree=`<ellipse cx="80" cy="${base-.4}" rx="10" ry="2.4" fill="#523119"/><path d="M74 ${base}q2-7 7-5l3 4-4 1z" fill="#ebc58a" stroke="#86522b" stroke-width=".8"/>`;
 if(g>0)tree+=stem(80,base,80,tip,2.25,'#608746',-3)+leaf(80,tip,-53,6+11*g,5+7*g,'round',c,v,{k:1},outline,traits,shade)+leaf(80,tip,53,5+13*g,5+6*g,'round',c,v,{k:2},outline,traits,shade);
 if(g>.55)tree+=leaf(80,tip,4,2+6*g,3+3*g,'heart',c,v,{k:3},outline,traits,shade);
 return tree;
}
export const flora={model,berry,bark,crown,fan,leaf,flower,stem,glazedPot,plate,sprout,container};

// Small embossed shapes share the same lighting as the leaf and pot paints.
const group=(x,y,w,h,inside,rotation=0)=>`<g transform="translate(${round(x)} ${round(y)}) rotate(${round(rotation)}) scale(${Math.round(w*100)/100} ${Math.round(h*100)/100})">${inside}</g>`;
function body(d,color,light='fl-round'){
 return path(d,color,'stroke="#173f2a6b" stroke-width=".64"')+path(d,'url(#'+light+')');
}
function berry(r,color){
 return `<circle r="${round(r)}" fill="${color}" stroke="#5d1a2166" stroke-width=".6"/><circle r="${round(r)}" fill="url(#fl-round)"/>`+
     group(0,0,r/5,r/5,path('M0-4Q1-7 5-6Q4-3 0-4','#365124'));
}
function bark(y,width){
 return group(80,117,width/8,(117-y)/70,
   path('M-9 1Q-2-2-3-15L-1-70H1L3-12Q3-2 9 1Z','#815234')+
   path('M-6 0L-3-6L-1-48L0-25L-1-7Z','#dfac70')+
   line('M3 0Q0-12 2-23M0-14Q-2-19 0-26M1-32L1-54','#472d27',1));
}
function crown(x,y,r,c,k){
 const d='M-19-2Q-22-9-15-12Q-15-18-9-17Q-4-23 2-19Q10-22 12-15Q18-15 18-8Q24-4 19 3Q22 10 15 12Q13 19 7 17Q2 23-6 18Q-14 21-16 13Q-23 11-19 4Q-23 0-19-2Z';
 return group(x,y,r/20,r/20,body(d,c)+
  path('M-12-8Q-14-16-7-15Q-7-10-12-8M-8-7Q-6-14 0-12Q-2-7-8-7M2-14Q7-19 10-12Q5-10 2-14M-14 1Q-17-4-12-5Q-9-3-14 1M4-3Q8-8 13-4Q8-2 4-3','#f2ffa94f')+
  path('M4 9Q4 2-3 2Q-2 8 4 9M5 7Q8 1 13 1Q14 8 5 7M-11 12Q-5 5-2 12Q-5 16-11 12M14 0Q9-3 11-7Q17-7 14 0','#0b392e52')+
  line('M-17-7Q-15-10-13-10M-8-16L-6-17M-2-14L0-15M-12 3L-10 1','#ffffb66b',1.4), k%2?16:-9);
}
function fan(x,y,w,h,color,k){
 const d='M-17 1L-13-2L-15-4L-10-4L-11-7L-6-5L-5-9L-1-6L3-9L6-6L11-7L10-4L16-3L13 0L17 2Q9 6 3 5L1 7L-5 5L-10 6L-9 4L-16 3L-12 1Z';
 return group(x,y,w/16,h/8,body(d,color)+line('M-12 0L-10-2M-8 1L-7-3M-3-2L-4-5M2 0L3-4M7 0L9-2M9 3L12 2','#eaffae70',.95),k%2?-6:5);
}
function fir(e,fruit){
 const t=e.spec, a=Math.min(1,(e.g-.22)/.56),H=(33+48*a)*(t.tall||1);
 let out=path('M77 117L79 '+round(117-H)+'H81L83 117Z',t.trunk||'#745032')+
   line('M79 115L80 '+round(119-H),'#dda25e',1.2);
 const count=3+Math.round(3*a);
 for(let i=0;i<count;i++){
  const y=117-H*(.21+i*.71/count),w=(t.larch?23:30)*(1-i/(count+1.4))*(.5+.5*a);
  if(t.wollemi){
   for(const side of [-1,1]){
    const x=80+side*w*.47;
    out+=stem(80,y+2,x,y-4,2,'#63452a',0)+fan(x,y-4,w*.63,8,e.lc(i+(side<0?0:1)),side<0?0:1);
   }
  }else{
   const d='M0-24L-11-13L-8-14L-20-7L-15-7L-30 1L-18 1L-21 4L-7 1L-5 4L0 2L7 4L8 1L20 4L17 1L30 2L17-6L22-5L10-13L14-12Z';
   out+=group(80,y,w/30,H*.31/24,body(d,e.lc(i))+path('M-24 0L-12-5L-16-5L-2-17L-6-9L-4-10L-8-3L-13-2L-14-4Z','#baf68c59')+
     path('M1-17L8-8L6-9L19 0L7-4L9-1L1-6Z','#09292854')+line('M-14-5L-18-3M-6-9L-8-7M0-12L-1-7M7-7L10-5','#e4fdb978',1.2));
  }
 }
 if(e.g>=.85)for(const x of [72,89])out+=fruit(x,117-H*.5,'cone','#8a5a32',3*easeCone(e.g),easeCone(e.g));
 return {back:out};
}

// Each bud is attached inside its parent. The next joint follows it as it grows
// or leans under water stress. The flower uses the same local coordinates.
function prickly(e,bloom){
 const t=e.spec;
 const phase=(lo,hi)=>Math.min(1,Math.max(0,(e.g-lo)/(hi-lo)));
 const dots=t.fuzzy?'#fff2b3':t.spine||'#f8edc1';
 function pad(x,y,angle,size,k,children){
  if(size<.025)return '';
  const d='M0 2C-7 2-14-10-12-23Q-10-34 0-34Q11-34 12-23C14-10 7 2 0 2Z';
  let l=body(d,e.lc(k))+
    path('M-10-17Q-11-28-4-30Q-9-21-7-13Z','#e2fdab54')+
    path('M-6-13l2-2 2 2-2 1ZM3-18l2-1 2 1-2 2ZM-1-25l1-2 2 2-1 2Z','#21462e47');
  for(const [u,v] of [[0,-29],[7,-25],[-6,-24],[-1,-19],[-8,-16],[7,-16],[-4,-8],[3,-7]]){
    l+=`<circle cx="${u}" cy="${v}" r="${t.fuzzy?1.7:1.1}" fill="${dots}" stroke="#7d4e3752" stroke-width=".4"/>`;
    if(!t.fuzzy)l+=line('M'+u+' '+v+'l-1.5-2m1.5 2l1-2.4',dots,.67);
  }
  return group(x,y,size,size,l+children,angle);
 }
 const drift=e.droop*.45;
 const bud=e.g>=.82?bloom(0,-35,t.fl[0],e.fc,10*phase(.82,.93),phase(.83,.995)):'';
 const top=pad(2,-30,16+drift,.8*phase(.6,.8),3,bud);
 const right=pad(7,-25,41+drift,.8*phase(.5,.72),2,'');
 const left=pad(-6,-27,-26-drift,.92*phase(.39,.63),1,top);
 return {back:pad(80,116,-2,.42+.58*phase(.24,.56),0,left+right)};
}
function model(render,spec,bloom,fruit){
 const form=spec.spec.form;
 // Show developing true leaves through the transition from the seedling
 // renderer. The reproductive phases start at the original growth threshold.
 const lift=['tree','spruce','pine','arbor','cedar'].includes(form)?.056:.185;
 const e=spec.g>=.25&&spec.g<.68?{...spec,g:spec.g+lift*(.68-spec.g)/.43}:spec;
 if(e.g>=.25&&form==='paddle')return prickly(e,bloom);
 if(e.g>=.25&&form==='spruce')return fir(e,fruit);
 if(e.g>=.25&&form==='arbor')return juniper(e);
 const view=render(e);
 if(e.g>=.25&&form==='tree'&&e.spec.canopy==='branchy')
   view.back=branchLeaves(e)+view.back;
 if(e.g>=.25&&form==='column'&&e.spec.hairy)
   view.back=view.back.replace(/<path d="[^"]+" fill="rgba\(255,255,255,.75\)"\/>/,()=>fuzzy(e));
 if(e.g>=.25&&form==='ball')
   view.back='<g transform="translate(80 117) scale(1.28) translate(-80 -117)">'+view.back+'</g>';
 if(['ball','barrel','star','column','grafted','paddle'].includes(form)){
   view.back=view.back.replace(/<(?:ellipse|path|rect) [^>]*?fill="(?!none)[^"]+" stroke="rgba\([^"]+"[^>]*\/>/g,shape=>{
     const light=form==='column'?'fl-crease':'fl-round';
     return shape+shape.replace(/fill="[^"]+" stroke="[^"]+"/,'fill="url(#'+light+')" stroke="none"');
   });
 }
 return view;
}

// Junipers grow in overlapping sprays. The fruit follows each tuft.
function juniper(e){
 const t=e.spec,H=28+44*Math.min(1,(e.g-.22)/.56);
 let out=line('M80 117L80 '+round(121-H),'#755438',3.6);
 for(let i=0;i<6;i++){
  const f=i/5,y=110-H*.78*f,x=t.twisty?80+Math.sin(i*1.6)*6:80;
  const w=(t.wide?23:15)*(1-.53*f)*(.6+.4*H/72);
  if(t.twisty)out+=stem(80,y+6,x,y,2.5,'#614536');
  const d='M-20 1L-15 0L-20-7L-13-5L-13-12L-6-10L-5-17L0-14L4-19L5-13L12-15L11-8L18-10L15-3L20-5Q16 5 6 6L0 9L-7 6Q-14 7-20 1Z';
  out+=group(x,y,w/20,H/105,body(d,e.lc(i))+
      line('M-15-6L-9-1M-11-8L-6-3M-7-10L-4-6M-3-12L0-7M7-7L3-3M11-7L8-3','#f3ff984d',1.7)+
      path('M-12 1L-6 1L-9-3L0 2L9-2L7 2L14-1Q6 8 0 6Z','#042e2459'),(i%2?1:-1)*7);
  if(t.berry&&e.g>=.85)out+=group(x+w*.34,y-2,1,1,berry(2,t.berry));
 }
 return {back:out};
}
function fuzzy(e){
 let hairs='';
 const top=117-(26+50*(1-(1-Math.min(1,(e.g-.22)/.56))**2));
 const scale=(117-top)/76;
 for(let i=0;i<13;i++){
  const x=68+i*2;
  const y=top+((6-i)**2)*.28+1;
  const length=round((26+i%4*9)*scale);
  hairs+='M'+x+' '+round(y)+'q-3 6 -1 '+round(length*.4)+'t'+(i%2?-1:2)+' '+round(length*.57);
 }
 return line(hairs,'#fffff17a',2.7)+line(hairs,'#ffffe8c2',.66);
}
function branchLeaves(e){
 const grow=1-(1-Math.min(1,(e.g-.22)/.56))**2;
 const radius=10+22*grow;
 let leaflets='';
 for(let i=0;i<5;i++){
  const a=(i-2)*.55, x=80+Math.sin(a)*radius*1.1,y=91-42*grow-Math.cos(a)*radius*.8;
  leaflets+=group(x,y,.68,.68,path('M0 1C-10 0-13-6-11-12Q-1-12 0-2Q3-12 13-10Q10-1 0 1Z',e.lc(i))+
    line('M-9-10L0-1L9-8','#edf59586',1.1),i*20-36);
 }
 return leaflets;
}

function easeCone(g){return Math.max(0,Math.min(1,(g-.85)/.15))}
