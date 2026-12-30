// Illustrations are composed locally from the actual machine tier and crop id.
// Existing buttons, filter classes and progress readouts are left in place.
const path=(d,fill,stroke='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const line=(d,c,w=2)=>path(d,'none',c,w);
const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const group=(t,s,cls='')=>`<g transform="${t}" class="${cls}">${s}</g>`;
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const svg=(cls,vb,body)=>`<svg aria-hidden="true" class="${cls}" viewBox="${vb}" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
let serial=0;
function paints(cols){
 const id=++serial;
 const defs=cols.map((colors,i)=>`<linearGradient id="shed-${id}-${i}" x1="0" y1="0" x2=".38" y2="1">${colors.map((v,n)=>`<stop offset="${n/(colors.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`).join('');
 return ['<defs>'+defs+'</defs>',...cols.map((_,i)=>'url(#shed-'+id+'-'+i+')')];
}
const steel='#35424a',rich='#683c21',leaf='#3a6a35';
const chassis={
 tiller:['#ffb06d','#e4592b','#872819'],cutter:['#ffed97','#ffac29','#c95d1e'],
 tractor:['#a9dc91','#298560','#0f573f'],planter:['#ffb671','#dc5241','#8e2834'],
 combine:['#fff3c1','#e89923','#a94518'],sprinkler:['#cef4ff','#4895b6','#23526d'],
 dryer:['#ffdc94','#bc6040','#7a392d'],drone:['#e6fffa','#61aba5','#276368']
};
const golden=['#ffffce','#ffcb48','#b76404'];
const titanium=['#ffffff','#c5d6d5','#67848a'];
function vehicle(id,level,broken=false){
 const [defs,paint,metal,window,tire]=paints([level>=5?golden:chassis[id],titanium,['#f0ffff','#8ac4c4','#32516b'],['#596979','#263242','#162331']]);
 const wheel=(x,y,r)=>group('translate('+x+' '+y+') scale('+r/24+')',
   oval(4,-1,23.5,23.5,'#1d2830')+oval(0,0,23,23,tire)+list(14,i=>group('rotate('+i*360/14+')',line('M-4 -23L1 -21','#33444e',5)))+
   oval(0,0,15,15,metal)+oval(0,0,11,11,paint)+oval(0,0,5,5,steel)+oval(-1,-2,2.8,2.8,'#f6f9e8')+
   list(6,i=>group('rotate('+i*60+')',oval(0,-9,1.4,1.4,'#fff8cb'))));
 const cab=group('translate(0 0)',path('M70 83L73 27 115 25 130 80Z',window,steel,4)+
   path('M76 31H95L76 59ZM106 30L112 32 77 80H73Z','#ffffff88')+line('M112 27L117 78M74 75H125',steel,4)+
   path('M62 20H118L127 30H62Z',paint,steel,2)+line('M67 22H114','#fff8ca',2)+
   path('M81 80V66H93V53H84V65',steel)+path('M71 20V14Q79 9 86 14V20Z','#ffaf24',rich,1.5));
 const grille=(x,y)=>group('translate('+x+' '+y+')',list(4,i=>line('M'+(4*i)+' 0v10',steel,2.5)));
 const arm=line('M46 114H161L184 95',steel,10);
 const frame=path('M57 81H124L131 62 181 61 193 74 191 101H58Z',paint,steel,3)+
   path('M181 62L192 73V99H180Z',metal,steel,2)+line('M128 68H180','#fff2b4',3)+
   line('M150 62V35L155 31',steel,6)+grille(153,76)+oval(186,78,4,6,'#ffffbf')+path('M174 98H201V105H174Z',metal,steel,2);
 const tools={
   tractor:()=>arm+cab+frame+path('M25 113L48 89 68 90V106H50L40 118Z',metal,steel,3)+
      path('M40 99Q65 43 115 84L111 94Q68 63 48 103Z',paint,steel,2)+wheel(75,110,34)+wheel(161,121,22),
   planter:()=>arm+frame+line('M102 81V60L95 50M83 63h22',steel,5)+path('M65 45H75L81 68H93V78H67Z',tire)+
      path('M30 35H51L77 113H46Z',metal,steel,3)+list(7,i=>group('translate('+(21+i*3.8)+' '+(46+i*10)+')',
      path('M8 4Q-7 -10 -4 -20L11 -5L10 -20L16 4Z',leaf)+line('M0 -8L9 3','#a4c541',3)+line('M3 4H28',steel,4)))+
      wheel(86,114,30)+wheel(162,121,23),
   combine:()=>arm+path('M25 36H120V96H39L25 62Z',paint,steel,3)+line('M33 45H116','#fffadd',5)+grille(41,56)+
      group('translate(49 0)',cab)+path('M32 81L91 76H179V111H53Z',paint,steel,3)+line('M49 44V18H16V25',metal,8)+
      wheel(60,122,20)+wheel(131,112,32)+path('M163 115L194 102 217 139H173Z',paint,steel,3)+
      group('translate(192 101)',oval(0,0,23,23,tire)+oval(0,0,18,18,paint)+list(6,i=>group('rotate('+i*60+')',line('M0 0V-23',steel,3)))+oval(0,0,6,6,metal)),
   tiller:()=>line('M102 89L64 65L29 43M92 92L50 83L17 63',steel,6)+line('M18 62L10 57M30 43L16 35','#18232a',10)+line('M57 82L71 71',metal,6)+
      path('M64 110H180V80H104Z',metal,steel,3)+line('M157 63V32H168',steel,7)+
      path('M101 92V53Q104 46 115 45H176L191 55V94Z',paint,steel,3)+line('M106 55H176','#fff2b7',3)+
      path('M177 46L191 56V93H177Z',tire,steel,2)+grille(141,67)+oval(117,73,13,13,metal)+oval(117,73,8,8,tire)+
      list(4,i=>line('M'+(52+i*10)+' 104q12 8 2 27',steel,6))+path('M28 107Q58 73 105 99L100 109Z',paint,steel,3)+wheel(137,111,34),
   cutter:()=>line('M69 69L156 118L191 124',steel,12)+line('M69 66L158 114L192 121',metal,6)+line('M110 92L117 62L139 52M110 90L96 103L76 99',steel,6)+
      line('M133 55L145 49M79 99L69 96',tire,11)+path('M22 41L43 24H81L87 63 63 83 20 68Z',paint,steel,3)+
      path('M26 41L44 27H73L62 41Z',metal)+grille(27,49)+oval(62,60,17,17,tire)+oval(62,60,11,11,metal)+
      oval(181,132,38,7,steel)+oval(181,127,36,7,metal)+path('M139 128Q150 90 201 114L207 123Z',paint,steel,2)+line('M172 121L186 128',steel,6),
   sprinkler:()=>line('M76 130L101 99H136L166 130M115 101V131',steel,9)+path('M98 111L102 80H134L139 111Z',paint,steel,3)+
      line('M118 85V56',metal,15)+path('M77 48H165V61H77Z',paint,steel,3)+line('M71 44L82 54M171 44L160 54',steel,11)+
      group('',list(2,i=>group(i?'translate(240 0) scale(-1 1)':'',list(3,j=>line('M66 42Q'+(30-j*5)+' '+(-10+j*18)+' '+(14+j*11)+' '+(72+j*15),j===1?'#fff':'#55add7',3))+list(8,k=>oval(12+5*k,86+k%3*10,2,4,'#8be5f5')))),'ts-spray'),
   dryer:()=>path('M53 122L48 61 61 30 115 9 168 33 168 114 141 140H76Z',metal,steel,3)+
      path('M47 56L49 32 114 8 175 33V56L111 33Z',paint,steel,3)+path('M111 33L175 56V115L112 128Z','#62767e')+
      list(6,i=>line('M51 '+(59+i*10)+'L111 '+(40+i*11)+'L174 '+(60+i*10),'#405258',2))+
      path('M72 86H139V139H72Z',paint,steel,3)+oval(104,113,22,22,tire)+
      list(5,i=>group('translate(104 113) rotate('+72*i+')',path('M0 0Q-15 -19 -2 -18Q6 -18 0 0',metal)))+
      oval(104,112,5,5,paint)+path('M151 100H192V138H151Z',metal,steel,2)+grille(161,113)+oval(182,116,3,3,'#86ce4b'),
   drone:()=>line('M41 40L110 71 194 38M54 76L131 54 185 77',steel,9)+line('M94 84L71 119H91M146 84L165 119H144',steel,6)+
      [[40,31],[195,31],[47,67],[189,67]].map(([x,y])=>group('translate('+x+' '+y+')',path('M-8 0H8V13H-8Z',paint,steel,2)+oval(0,0,36,5,tire)+oval(0,-2,7,4,metal))).join('')+
      path('M84 65H156L147 92 116 103 89 92Z',metal,steel,3)+path('M80 65L98 40H137L161 62 145 76H97Z',paint,steel,3)+
      path('M99 57L108 49H132L142 57Z',window)+oval(119,76,13,13,tire)+oval(119,77,8,8,window)+oval(115,74,3,3,'#fff')
 };
 const tier=list(level,i=>oval(98+i*11,154,3,3,'#fff4b6'));
 const body=defs+oval(117,141,90,8,'#392b2350')+group('',tools[id](),'ts-rig')+tier+
    (broken?path('M185 11L171 34 185 31 177 50 201 23 188 26 197 11Z','#ffd239','#972d1c',3):'');
 return svg('ts-vehicle ts-'+id,'0 0 232 162',body);
}
const grainPalette={
 rice:['#fff6bf','#ebb141','#af6128'],sticky:['#fffef5','#efe0b2','#be8845'],black:['#a798af','#594268','#2d1e3d'],
 jasmine:['#fffbde','#d0d493','#9c6e33'],basmati:['#fff8da','#dda878','#9e5a3c'],quinoa:['#ffb49a','#bc3b35','#792446'],
 wheat:['#fff6c4','#e8aa52','#a4552b'],barley:['#f6f5b1','#c19c48','#895720'],durum:['#ffe8ba','#e59341','#9f4c26'],
 corn:['#fffeac','#ffca2b','#be7022'],bluecorn:['#b0c6fd','#5462b0','#29396a'],soy:['#edee9d','#a2c14a','#5a802b'],
 lotus:['#fff6d7','#e3aa6d','#8e4c2b'],potato:['#ffdf92','#d9984c','#a66235'],sweet:['#f99c87','#be4a45','#733148'],beet:['#fffcf3','#eddfcb','#ba8771']
};
function produce(crop,sack=false){
 const id=crop.id,c=grainPalette[id],edge=c[2];
 const [defs,paint,green,cloth]=paints([c,['#cfdf64','#7da933','#3e7334'],['#fff2be','#cf9a54','#956036']]);
 const sprig=path('M62 110Q41 53 10 51Q17 80 62 110Z',green,leaf,1.5)+path('M58 106Q68 62 108 39Q112 78 58 106Z',green,leaf,1.5)+line('M21 60L57 99L99 51','#e1e783',1.8);
 const spike=(r,n)=>group('translate(60 102) rotate('+r+') scale('+n+')',
    line('M0 0Q-7 -46 1 -88','#966131',3.5)+line('M-1 0Q-8 -46 0 -88','#ffdc7b',1.5)+
    list(12,i=>group('translate('+(-3+i*.3)+' '+(-38-i*4)+') scale('+(i%2?1:-1)+' 1)',
    (crop.art==='barley'?line('M10 -11L14 -29',edge,1.4):'')+
    path('M0 2Q-6 -12 12 -15Q12 0 0 2Z',paint,edge,1.6)+line('M1 -4L6 -10','#fff9dc',1.3)))+oval(1,-88,4,7,paint));
 const cobs=()=>group('translate(62 55) rotate(19)',path('M-26 35Q-37 -48 0 -51Q32 -49 26 35Z',paint,edge,2.5)+
   list(8,i=>list(i<1?3:5,j=>group('translate('+((j-(i===0?1:2))*9)+' '+(-41+i*10)+')',
   path('M-4 -3Q0 -7 5 -3V3Q0 7 -4 3Z',paint,edge,1.2)+oval(-1,-2,2,1,'#fff8d9'))))+
   path('M-17 56Q-36 27 -42 -30Q-16 -11 -1 49Q0 -3 37 -24Q37 25 11 56Z',green,leaf,2)+line('M-8 48L-35 -18M7 50L31 -10','#d4ea72',2));
 const tuber=(x,y,r,n)=>group('translate('+x+' '+y+') rotate('+r+') scale('+n+')',
    path(id==='sweet'?'M-43 -7Q-17 7 -6 -11Q23 -25 40 0Q22 -7 12 10Q-19 33 -43 -7Z':'M-34 -2C-34 -28 22 -29 31 -7S18 23 -4 21Q-33 19 -34 -2Z',paint,edge,2)+
    line('M0 -13Q11 -16 20 -10','#fff5b89c',2.7)+list(6,i=>oval(i*9-22,i%2*8-4,2,1.4,edge)));
 const pod=(x,y,r)=>group('translate('+x+' '+y+') rotate('+r+')',path('M-40 4Q-23 -22 32 -11L45 -19Q41 18 -10 13Q-30 14 -40 4Z',green,leaf,2)+list(3,i=>oval(-18+i*20,0,8,9,paint))+line('M-33 7Q13 18 33 -7','#f7ef90',2));
 let body;
 switch(crop.art){
 case 'rice':case 'barley':
   body=sprig+spike(-31,.84)+spike(27,.88)+spike(-3,1)+path('M46 83L72 82 69 94 50 95Z','#cc5542',rich,1.6)+line('M47 87L71 85','#ffcc8e',2);break;
 case 'corn':body=cobs();break;
 case 'potato':body=id==='beet'?group('translate(0 -34)',sprig)+path('M40 52Q95 41 88 74L58 112 31 77Q24 59 40 52Z',paint,edge,2.5)+line('M33 68L52 71M79 80L65 82',edge):group('translate(6 -24)',sprig)+tuber(43,53,29,.95)+tuber(77,59,-48,1)+tuber(56,87,-12,1.03);break;
 case 'soy':body=pod(51,38,-36)+pod(71,63,-62)+pod(48,85,12);break;
 case 'lotus':body=oval(59,62,53,39,green)+list(7,i=>group('translate(52 53) rotate('+(i-3)*22+')',path('M0 0Q-19 -21 0 -43Q15 -17 0 0Z','#ffe1e8','#c75673',1.6)))+group('translate(62 76) rotate(-14)',oval(0,3,41,26,edge)+oval(0,-4,40,26,paint)+oval(0,-6,37,23,'#fff1d0')+list(9,i=>oval(26*Math.cos(i*.698),-6+15*Math.sin(i*.698),5,4,rich))+oval(0,-6,6,5,rich));break;
 }
 if(sack)body=group('translate(18 -4) scale(.72)',body)+path('M23 44Q60 57 97 44L87 59Q132 117 59 113Q-10 119 33 59Z',cloth,rich,2.5)+line('M30 56Q55 62 89 56',rich,4)+line('M36 63Q18 79 22 98','#ffe9ae',3)+oval(61,85,22,21,'#ffeacc')+group('translate(40 65) scale(.35)',body);
 return svg('fd-ico ts-produce ts-'+crop.art,'0 0 120 120',defs+oval(60,107,45,7,'#5e401e35')+body);
}
function stamp(id,cls='ts-stamp'){
 const [defs,water,brass,wood,green]=paints([['#d4f8ff','#78bec8','#146183'],golden,['#ffc369','#a05235','#713624'],['#add358','#5d9556','#206345']]);
 const petals=path('M54 85Q3 62 12 23Q48 26 54 85M58 68Q52 12 103 9Q97 59 58 68Z',green,leaf,3)+line('M23 39Q53 60 59 100Q54 59 86 31','#e4f6a5',4);
 const shield=path('M56 6Q78 23 101 22Q105 86 56 105Q10 89 11 22Q35 22 56 6Z',brass,rich,3)+path('M56 14Q76 28 94 28Q94 78 56 96Q19 78 19 28Q37 29 56 14Z',green)+line('M33 56L49 73 79 38','#fff9db',8);
 const images={
  seeds:petals,
  farm:path('M6 76L49 43 106 61 62 99Z',wood,rich,3)+group('translate(13 -2) scale(.8)',petals),
  barn:path('M13 90V42L55 13 97 42V90Z',wood,rich,3)+path('M5 45L56 7 108 45 98 54 56 23 14 54Z',brass,rich,3)+path('M32 52H79V91H32Z','#723821','#ffefb8',4)+line('M32 52L79 91M79 52L32 91','#ffefb8',4),
  ship:path('M5 65H106L87 94H21Z',wood,rich,3)+line('M50 66V8',rich,4)+path('M55 7L98 58H54ZM43 16L15 57H43Z','#ffefbc',rich,3)+line('M17 74H96','#ffe18b',5)+path('M45 8L15 13 45 21Z','#bd4931'),
  lab:path('M41 9H73V44L99 86Q103 101 88 102H24Q9 101 14 88L41 44Z',water,'#285a60',3)+path('M37 57Q52 54 76 62L93 91 89 95H21L20 91Z',green)+line('M37 10H77','#276260',8)+line('M50 22V46L31 78','#fff7de',4)+oval(56,76,6,6,'#ffefae')+oval(74,86,4,4,'#f8f5da'),
  book:path('M11 21Q34 13 56 26Q80 13 103 21V94Q80 87 56 104Q34 87 11 94Z',wood,rich,4)+path('M18 13Q39 7 56 21Q78 8 96 13V86Q74 81 56 95Q41 82 18 86Z','#fff1c9',rich,3)+line('M56 22V90',rich,3)+group('translate(12 35) scale(.37)',petals)+line('M67 39H87M67 49H87M67 59H81M67 69H87',rich,3),
  insurance:shield,
  cash:list(5,i=>oval(45,87-i*12,33,11,rich)+oval(45,84-i*12,33,11,brass))+oval(78,71,25,26,brass)+group('translate(57 50) scale(.37)',petals),
  windbreak:path('M11 22L100 10V72L11 97Z',green,leaf,3)+list(5,i=>line('M14 '+(28+i*14)+'L98 '+(19+i*12),'#c7ebb07a',3))+list(3,i=>line('M'+(13+i*43)+' '+(18-i*6)+'v79',rich,6))+line('M10 56H56q17 0 10 -14M27 64H72q18 0 12 15','#f7ffff',4),
  drain:path('M1 93L39 16H83L112 94Z',wood,rich,3)+path('M16 93L46 17H74L91 94Z',water)+line('M20 95L47 17M94 95L74 17','#bbbca8',7)+line('M42 62H65M59 40H72M31 84H52','#dffbfe',4),
  reservoir:oval(55,73,54,26,green)+oval(55,72,46,17,water)+path('M57 8Q5 69 57 76Q108 75 57 8Z',water,'#166986',3)+line('M53 28Q37 50 48 58','#f9ffff',5)
 };
 return svg(cls,'0 0 112 112',defs+oval(56,98,50,8,'#4f341632')+images[id]);
}
function dock(){
 const [defs,board]=paints([['#ffe5ac','#cc8a50','#854320']]);
 const post=(x,y)=>group('translate('+x+' '+y+')',path('M-10 -11H10V44Q0 50 -10 44Z',board,rich,2)+oval(0,-11,10,4,rich)+oval(0,-12,8,3,'#ebcd9d')+list(3,i=>line('M-11 '+(14+i*5)+'q11 4 22 0','#fff4ce',4)));
 const deck=list(25,i=>path('M'+(i*25)+' 333h24l-65 62h-24Z',board,'#763b20',2));
 const crate=(x,y)=>group('translate('+x+' '+y+')',path('M0 0L27 -14H83L58 0V56H0Z',board,rich,3)+path('M58 0L83 -14V37L58 56Z','#914e2f',rich,3)+line('M0 0L58 56M0 56L58 0M0 0H58','#ffd897',6));
 return svg('ts-dock','0 0 1000 514',defs+
   path('M-40 407L555 409 716 478 -40 502Z','#06243a46')+list(10,i=>line('M'+((i*221)%924)+' '+(426+i*17%84)+'q36 -7 58 0t34 0','#d5ffffa6',4))+
   post(599,319)+post(340,319)+path('M-10 395H560L626 333V357L562 418H-10Z','#773e23',rich,3)+deck+line('M0 395H559L622 334','#ffe5b8',4)+
   post(541,401)+post(329,401)+post(41,401)+crate(141,283)+crate(201,311)+crate(184,247)+
   line('M540 398Q653 381 592 326M540 394Q438 463 330 399','#77613b',5));
}
function removeEmoji(el){
 const n=el?.firstChild;
 if(n?.nodeType===Node.TEXT_NODE)n.nodeValue=n.nodeValue.replace(/^\s*\p{Extended_Pictographic}\uFE0F?\s*/u,'');
}
export function installToolshed({state,ui,crops}){
 const home=document.getElementById('view'),modal=document.getElementById('modalRoot');
 const all=Object.values(crops).sort((a,b)=>b.name.length-a.name.length);
 let last,previewId;
 home.addEventListener('click',event=>{
   const selected=event.target.closest('[data-action="field-machine-open"]');
   if(selected)previewId=selected.dataset.id;
 },true);
 const identify=el=>{
   const key=el.dataset.id?.split('~')[0]||el.querySelector('[data-id]')?.dataset.id;
   return crops[key]||all.find(c=>el.textContent.includes(c.name));
 };
 const replaceProduce=scope=>{
   scope.querySelectorAll('.fd-seed,.fd-bag,.fd-book.on,.lb-card header,.fd-pick button,.pt-card,.ex-t td').forEach(el=>{
     const old=el.querySelector('svg.fd-ico:not(.ts-produce)');
     if(!old)return;
     const crop=identify(el);
     if(!crop||!grainPalette[crop.id])return;
     old.outerHTML=produce(crop,el.classList.contains('fd-bag'));
     if(el.matches('.fd-seed'))removeEmoji(el.querySelector('b'));
   });
 };
 new MutationObserver(()=>{
   if(ui.route!=='field')return;
   const cmp=modal.querySelector('.fm-cmp');
   if(cmp&&!cmp.querySelector('.ts-vehicle')){
      const id=modal.querySelector('[data-action="field-machine-buy"]')?.dataset.id||previewId;
      const n=state().field.machines[id]||0;
      const drawings=cmp.querySelectorAll('svg');
      if(chassis[id])drawings.forEach((e,i)=>e.outerHTML=vehicle(id,i+1===drawings.length?n+1:n));
   }
   if(modal.querySelector('.fd-ico:not(.ts-produce)'))replaceProduce(modal);
 }).observe(modal,{childList:true,subtree:true});
 return function drawToolshed(){
   if(ui.route!=='field')return;
   const tabs=home.querySelector('.fd-tabs');
   if(!tabs||tabs===last)return;
   last=tabs;
   const f=state().field;
   tabs.querySelectorAll('.tab').forEach((tab,i)=>{
      tab.insertAdjacentHTML('afterbegin',i===2?vehicle('tractor',0):stamp(['farm','seeds','','barn','ship','lab'][i]));
   });
   for(const [id,kind] of Object.entries({'fd-seeds':'seeds','fd-machines':'tractor','fd-store':'barn','fd-port':'ship','fd-lab':'lab','fd-book':'book','dz-defense':'insurance'})){
      const h=home.querySelector('#'+id+' h2');if(!h)continue;
      removeEmoji(h);
      h.insertAdjacentHTML('afterbegin',kind==='tractor'?vehicle(kind,0):stamp(kind));
   }
   replaceProduce(home);
   home.querySelectorAll('.fd-machine').forEach((el,i)=>{
     const key=el.querySelector('button[data-id]')?.dataset.id||['tiller','cutter','planter','tractor','combine','drone','sprinkler','dryer'][i];
     if(!chassis[key])return;
     const old=el.querySelector(':scope>svg');
     if(old)old.outerHTML=vehicle(key,f.machines[key]||0,el.classList.contains('broken'));
     removeEmoji(el.querySelector('b'));
   });
   home.querySelectorAll('.dz-card').forEach((card,i)=>{
     const k=['windbreak','drain','reservoir','insurance'][i];if(!k)return;
     const title=card.querySelector('b');removeEmoji(title);
     title.insertAdjacentHTML('beforebegin',stamp(k,'ts-guard'));
   });
   home.querySelectorAll('.fd-book:not(.on) span').forEach(e=>{
      e.insertAdjacentHTML('afterbegin',stamp('seeds','ts-secret'));
   });
   home.querySelectorAll('.fd-sum>div').forEach((d,i)=>{
      const k=['barn','cash','ship'][i];if(!k)return;
      removeEmoji(d.querySelector('b'));
      d.insertAdjacentHTML('afterbegin',stamp(k,'ts-stat'));
   });
   const scene=home.querySelector('#fd-port .pt-scene');
   if(scene){
     scene.querySelector(':scope>.pt-bg,:scope>svg')?.remove();
     scene.classList.add('ts-port');
     scene.insertAdjacentHTML('afterbegin',dock());
   }
 }
}
