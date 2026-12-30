// All paint servers live inside their SVG so photographs can travel with a save.
let sequence = 0;
const ink='#59382f', ivory='#fff8de';
const blend=(c,d,t)=>'#'+[1,3,5].map(i=>Math.round((1-t)*parseInt(c.slice(i,i+2),16)+t*parseInt(d.slice(i,i+2),16)).toString(16).padStart(2,'0')).join('');
const lit=(c,t=.4)=>blend(c,'#fffceb',t);
const dim=(c,t=.4)=>blend(c,'#391e2c',t);
const txt=s=>String(s).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pen=(fill,stroke,w)=>'fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+w+'"':'');
const p=(d,fill,stroke,w=1.3)=>'<path d="'+d+'" '+pen(fill,stroke,w)+'/>';
const line=(d,c=ink,w=1.3)=>p(d,'none',c,w);
const oval=(x,y,r,h,c,s,w=1.3)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" '+pen(c,s,w)+'/>';
const dot=(x,y,r,c,s,w)=>oval(x,y,r,r,c,s,w);
const wrap=(s,props)=>'<g '+props+'>'+s+'</g>';
const at=(x,y,s,k=1,r=0)=>wrap(s,'transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')"');
const both=(s,x=60)=>s+wrap(s,'transform="translate('+(x*2)+' 0) scale(-1 1)"');
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const sparkle=(x,y,k=1,c='#fffeb5')=>at(x,y,p('M0-7Q1-1 6 0Q1 1 0 7Q-1 1-6 0Q-1-1 0-7',c),k);
const daisy=(x,y,k,c='#fffaf1')=>at(x,y,many(5,i=>at(0,0,oval(0,-4,2.7,3.6,c,dim(c,.3),.5),1,i*72))+dot(0,0,2.7,'#f7b235','#bc7025',.6),k);
const stem=(x,y,k,angle=0)=>at(x,y,p('M0 0Q-14-1-17-13Q-2-15 0 0M0-1Q0-18 17-17Q15-1 0-1','#81b641','#41773b',1.2)+line('M-11-10L0-1 11-13','#d8ed74',1.1),k,angle);
function pigments(){
  const id='cc'+(++sequence)+'_';let defs='';
  function light(c,amount=.32,dark=.4){
    const key=id+defs.length;
    defs+='<radialGradient id="'+key+'" cx="32%" cy="22%" r="84%"><stop stop-color="'+lit(c,amount)+'"/><stop offset=".52" stop-color="'+c+'"/><stop offset=".88" stop-color="'+dim(c,dark*.85)+'"/><stop offset="1" stop-color="'+dim(c,dark*.68)+'"/></radialGradient>';
    return 'url(#'+key+')';
  }
  return {light,paint:()=>'<defs>'+defs+'</defs>'};
}
const coat={
 dog:['#e5a35c','#805038','#fff1dc'],cat:['#faad58','#939eba','#444152'],cow:['#fff7df','#c47943','#4c4244'],
 sheep:['#fff8e5','#ebc694','#574d54'],rabbit:['#fff1d8','#b27655','#cbbdd7'],duck:['#ffe18b','#aa7a4b','#54a794'],
 chick:['#ffcf44','#fff3e3','#f48637'],pig:['#ffab9f','#83646a','#ffded4'],pony:['#d79158','#f9e9db','#504353'],
 hamster:['#edb46d','#fff2e2','#9998ad']
};
function features(x,y,gap,size,mood,iris='#684329',lids=false){
  const sad=mood==='sad', happy=mood==='happy';
  const eyes=[-1,1].map(sign=>{
    const eye=oval(0,0,5.7,7.6,'#fff5d9',ink,1.1)+oval(.3,.35,5,6.65,iris)+oval(.1,-1.2,4.3,5.7,'#2e2227')+dot(-1.5,-3.6,2.16,'#fff')+dot(2.4,1.4,1.05,'#fff6c8')+line('M-2.1 4.6Q0 6 2.2 4.4','#ffcf7b',.95);
    const brow=sad?'M-5-10Q0-9 5-14':happy?'M-5-11Q-1-15 4-12':'M-5-11Q-1-13 4-11';
    return at(x+sign*gap,y,wrap(eye+(lids?line('M-5-3Q-2-9 4-6Q6-5 7-7','#45282d',1.55):''),'class="a-eyes"')+wrap(line(brow,'#513436',1.65),'transform="scale('+(-sign)+' 1)"')+(sad&&sign===1?p('M4 6Q10 14 4 14Q-1 14 4 6','#8bdbfe','#548ba0',.7)+dot(4,10,1.25,'white'):''),size);
  }).join('');
  return eyes;
}
function smile(mood){
 return mood==='sad'?line('M-4 2Q0-2 4 2',ink,1.6):mood==='happy'?p('M-5 0Q-1 2 5 0Q4 7 0 7Q-4 7-5 0','#773738',ink,1.2)+p('M-3 4Q0 3 3 4Q1 8-2 6Z','#ff8981'):line('M-4 0Q0 4 4 0',ink,1.5);
}
function earArt(id,c,shade,edge,cream){
 const down=p('M39 35C23 21 13 47 19 63Q23 73 32 66Q39 60 39 35Z',shade,edge,1.6)+line('M33 35Q23 33 21 54','#fff1cf',1.2);
 const flap=p('M37 40C28 27 13 30 11 35Q17 53 36 49Z',c,edge)+p('M32 45Q25 36 16 36Q23 47 32 45','#ef957c');
 const high=p('M35 49Q21 19 32 16Q40 15 54 33Z',c,edge,1.5)+p('M36 41Q30 32 33 22Q43 27 45 35','#ed947c');
 const round=dot(34,37,13,c,edge)+dot(34,36,8.4,'#f5a686',edge,.85)+line('M27 33Q29 27 36 29','#ffd6c7',1);
 const antler=line('M46 36Q30 22 39 9M35 24L28 17 28 11M36 18L43 14','#77412d',5)+line('M46 35Q30 21 39 8M35 23L28 17 28 10M36 17L43 13','#edb875',2.9);
 switch(id){
  case 'dog': return both(down);
  case 'rabbit': return p('M35 47Q12 10 34 2Q46-1 52 40Z M67 38Q75-1 88 5Q105 14 82 48Z',c,edge,1.4)+p('M40 40Q24 11 35 9Q41 9 47 37ZM73 39Q80 8 87 12Q94 16 79 44','#efa395')+line('M36 3Q26 5 27 20M85 6Q79 8 77 14','#fff8eb',1.4);
  case 'cow':return both(flap+p('M35 35Q21 26 29 14Q32 24 45 24L47 35',cream,edge,1.6));
  case 'deer':return both(antler+flap);
  case 'sheep':return both(at(4,12,flap));
  case 'pig':return both(p('M45 37C40 18 31 18 16 31Q13 34 22 43L36 50Z',c,edge)+p('M21 34Q32 23 39 34L31 43Z','#c05d63',edge,.9));
  case 'hamster':case 'raccoon':case 'hedgehog':return both(round);
  case 'pony':return both(p('M36 39Q23 24 32 9Q48 18 48 36Z',c,edge,1.4)+p('M37 32Q31 21 34 16Q42 21 43 33Z','#f5a18e'));
  case 'duck':case 'chick':return '';
  default:return both(high);
 }
}
function accessories(id,y,size,c){
 const base={
  ribbon:p('M0 0Q-18-16-17-5L-16 7Q-13 12 0 2Q16 12 16 5L15-6Q14-12 0-2Z','#f05d73','#a63847')+line('M-11-5L0 0 10-5','#ffabb5',1.5)+dot(0,0,4.4,'#ff8a8c','#b93c54'),
  straw:oval(0,0,30,6,'#a86c30','#874628')+oval(0,-2,30,5,'#ffdb83','#b97735')+p('M-17-2L-14-15Q-1-23 14-15L17-2Q0 2-17-2','#eeb35a','#a6672a')+line('M-15-6Q0-3 15-6','#d95346',4)+daisy(14,-6,.9),
  bow:oval(0,0,21,4,'#3a2d37')+p('M-12 0L-14-16Q0-21 14-16L12 0Z','#423745',ink)+line('M-11-5H11','#fe6772',4)+line('M-11-14H-6','#9e93a3',1.8),
  crown:many(7,i=>daisy(-23+i*7.6,Math.abs(3-i)*2.7-3,.88,i%2?'#ff9392':'#fffcdd')),
  clover:many(4,i=>at(0,0,p('M0 0C-14-7-6-15 0-10C6-15 14-7 0 0','#6eb85f','#347047',.75),1,i*90))+dot(0,0,2.4,'#ffcf69'),
  leaf:stem(0,1,1.2)+dot(0,1,3,'#8bb02d',ink,1)
 };
 if(id==='scarf')return at(60,83,p('M18 4Q32 3 29 24L18 19 15 8 M-24-6Q0 7 24-6L23 4Q0 18-24 4Z','#da4454','#93323b')+line('M-20 0Q0 9 20 0M19 16L28 20','#ffa476',2));
 if(id==='bell')return at(60,84,line('M-23-3Q0 10 23-3','#387698',4)+dot(0,9,7.1,c,'#975b29')+line('M-6 9H6M0 9V16','#86562e',1.4)+dot(-2,6,1.5,ivory));
 if(id==='glasses')return at(60,y,both(dot(44-60,0,10,'#b1dcfa36','#413542',2)+line('M-24-3L-20-7','#fff',1.6),0)+line('M-6 0Q0-4 6 0M26-2L33-6M-26-2L-33-6','#42343d',1.9));
 if(!Object.hasOwn(base,id))return '';
 return at(id==='ribbon'||id==='clover'?78:60,size,base[id],1,id==='ribbon'?-14:4);
}
export function renderPet(species,fur=0,{adult=true,mood='ok',hearts=false,plain=false,acc=null,label=''}={}){
 const id=species.id, source=coat[id]?.[fur]||species.fur?.[fur]||species.fur?.[0]||'#deab6b';
 const {light,paint}=pigments();
 const f=light(source), shade=light(dim(source,id==='dog'?.38:.27),.27),edge=dim(source,.68);
 const cream=light('#fff2cf',.55,.25),gold=light('#ffb136'),pink=light('#ff9c91',.45,.26);
 const faceTint=id==='sheep'?light(fur===2?'#ab8a70':'#ffd799'):f;
 const fluffy=id==='sheep', pig=id==='pig', cow=id==='cow', tiny=id==='hamster', owl=id==='owl', horse=id==='pony';
 const bird=id==='duck'||id==='chick', sub=adult?1:.81;
 let behind='',body='',top='',mark='',snout='',paws='';
 if(bird||owl){
  behind=both(line('M48 96L47 108M38 109L47 107 52 111','#b86225',4)+line('M38 108L47 106 52 110','#ffbe40',2.2));
  if(!owl)behind+=p('M42 88Q7 87 9 60Q21 69 27 63Q14 56 18 45Q41 60 42 88',shade,edge);
  body=oval(60,82,29,24,f,edge)+oval(61,88,19,16,cream);
  const wing=p('M37 69Q19 63 19 80Q22 96 43 89Q36 82 37 69',shade,edge)+line('M25 76Q25 84 33 85',lit(source),1.45);
  body+=both(wing);
  if(owl)body+=many(3,i=>at(51+i*9,90,line('M-3 0Q0 6 3 0',edge,1.2)));
  if(id==='duck')top+=p('M48 30Q41 13 61 23Q55 8 76 26',f,edge);
  if(id==='chick')top+=adult?p('M43 33Q26 19 43 17Q40 8 53 12C60 3 69 11 68 16Q80 8 82 23L75 32Z',light('#ef6050'),'#9e3c34',1.5):p('M49 31Q39 8 61 26Q69 9 77 30',f,edge);
 }else if(cow||horse||id==='deer'||fluffy){
  behind=p('M80 79Q105 53 103 79Q102 94 115 90Q113 110 94 97L78 90',shade,edge);
  if(horse)behind+=p('M40 47Q10 51 19 85Q30 68 42 73',shade,edge);
  if(fluffy)behind+=many(16,i=>dot((60+33*Math.cos(i*Math.PI/8)).toFixed(1),(70+30*Math.sin(i*Math.PI/8)).toFixed(1),10.7,f,edge,.8));
  const leg=(x,y)=>at(x,y,p('M-6-20H7L6-3Q0 1-6-3Z',f,edge)+p('M-6-7L6-6 8-1Q5 4-7 1Z','#60413a',edge));
  behind+=leg(36,106)+leg(84,106);
  body=oval(60,78,34,22,f,edge)+oval(59,84,19,15,cream);
  paws=leg(48,111)+leg(71,111);
 }else{
  if(id==='dog')behind=p('M82 95Q110 86 101 65Q120 68 111 90Q100 106 82 102Z',f,edge)+p('M103 81L101 65Q116 66 113 80L109 76Z',cream);
  if(id==='cat'||id==='raccoon')behind=line('M83 98Q113 97 107 74Q101 55 111 56',edge,12)+line('M83 98Q113 97 107 74Q101 55 111 56',f,9)+line('M98 91L103 97M101 83L111 84M101 73L110 70M107 58L111 64',edge,3.6);
  if(id==='squirrel'||id==='fox')behind=p('M77 99Q120 116 116 66Q113 26 86 39Q69 53 101 76Q103 89 85 82Z',f,edge)+p('M88 39Q106 31 114 57L107 54 106 64 97 56 93 67Q75 54 88 39',cream);
  if(pig)behind=line('M84 93Q107 86 104 77C96 73 98 89 112 75',edge,4)+line('M84 93Q107 86 104 77C96 73 98 89 112 75','#ffa68e',2);
  if(id==='rabbit')behind=dot(87,92,12,cream,edge);
  if(id==='hedgehog')behind=p('M15 98L9 79 15 77 11 62 15 60 10 48 20 45 14 32 30 35 29 22 45 25 46 12 59 22 67 12 74 23 87 17 88 30 103 25 99 40 109 45 102 56 110 68 104 74 108 85 96 94Z',shade,edge);
  body=oval(60,86,tiny?28:25,23,f,edge)+oval(60,91,18,16,cream);
  const paw=at(41,105,oval(0,0,13,6.5,f,edge)+line('M-7 4Q-7 1-5 0M-3 5Q-3 2-2 1',edge,.8),1,-9);
  paws=both(paw)+both(at(43,87,oval(0,0,6.5,10,shade,edge),1,-26));
 }
 let ears=earArt(id,f,shade,edge,cream);
 const head=p(bird?'M28 53C27 30 43 24 61 24C82 24 94 38 92 56C100 78 79 82 60 82C37 82 21 74 28 53Z':horse?'M32 48C31 18 89 18 88 48L86 68C87 93 32 93 34 68Z':'M25 54C25 37 39 26 59 26C79 26 94 35 95 54C111 83 77 85 60 85C42 85 10 83 25 54Z',faceTint,edge,1.65);
 const y=bird?52:horse||cow?54:58;
 if(id==='fox'||id==='raccoon')mark+=both(p('M24 62Q40 65 56 68L60 84Q20 87 24 62Z',cream));
 if(id==='raccoon')mark+=both(p('M24 50Q53 37 54 61Q43 76 24 56Z','#403335'));
 if(id==='cat'||id==='squirrel')mark+=p('M44 30Q44 39 50 43L51 28M56 27Q58 45 61 44L65 27M69 27L70 40Q75 35 76 29M23 57L35 61 22 63 33 68 22 69M96 56L84 60 97 63 86 68 96 69',dim(source,.4));
 if(id==='dog'||id==='hamster'||horse)mark+=p('M54 27C58 42 52 54 48 66H72Q62 52 67 27Z',cream);
 if(id==='dog')mark+=oval(43,55,13,16,shade)+oval(40,48,5,2.2,cream);
 if(cow)mark+=p('M26 49Q30 26 52 28Q61 34 51 45C49 63 31 64 26 49M94 57Q76 60 81 81Q107 72 94 57',fur===0?'#45383b':dim(source,.5));
 if(fluffy)top+=both(oval(30,43,6,9,f))+many(6,i=>dot(33+i*10.5,32-Math.sin(i*Math.PI/5)*8,10.4,f,edge,.7))+oval(57,32,14,9,f);
 if(horse)top+=p('M27 46Q35 12 66 23Q86 18 95 43L81 37 86 45Q67 43 63 33Q60 48 36 48L44 41Z',shade,edge);
 if(id==='deer')mark+=both(dot(40,36,3,ivory)+dot(48,33,2,ivory));
 if(owl)mark+=both(dot(44,55,17.5,cream,edge,1.2));
 if(id==='cat'||tiny||id==='rabbit')snout+=both(line('M17 63L33 66M18 73L33 70','#79462d',1.2));
 if(pig||cow||horse){
  snout+=oval(60,71,pig?16:21,pig?10.5:12.2,pig||cow?pink:cream,edge)+both(oval(53,69,pig?2.8:2.3,pig?4.1:2.7,cow?'#82433d':edge))+at(60,74,smile(mood),.75);
 }else if(bird||owl){
  if(id==='chick'&&adult)snout+=both(oval(57,71,5,8,'#ea5140',ink,.7));
  const bill=id==='duck'?'M-13 0Q0-8 13 0Q13 9 0 10Q-14 9-13 0':'M-8 0Q0-10 8 0L0 9Z';
  snout+=at(60,owl?65:63,p(bill,gold,'#ad5825',1.1)+line(id==='duck'?'M-11 3Q0 7 11 3':'M-6 1Q0 5 6 1','#a64c29',1.15));
 }else{
  if(tiny)snout+=both(oval(39,72,13,9,cream));
  snout+=oval(60,71,15,11,cream)+at(60,73,smile(mood),.83)+line('M60 69V71Q56 76 53 72M60 71Q64 76 67 72',ink,1.15)+at(60,66,p('M-5 0Q-4-4 4-2Q9 1 0 5Q-6 2-5 0Z',id==='cat'||id==='rabbit'?'#cf6967':'#42242a',ink,.7)+oval(-1,-1,1.8,1,'#ffe9bf'),id==='dog'?1.25:.84);
 }
 const glitter=fur===2?sparkle(15,35,1.07)+sparkle(101,75,.83)+sparkle(90,12,.64):'';
 const surprise=mood==='happy'||hearts?at(98,23,p('M0 8Q-13 0-8-5Q-3-8 0-3Q4-9 8-5Q14 0 0 8','#f06478','#bc5261',.8)+oval(-5,-3,2,1,'#ffcfba'),.94,16):'';
 const blush=both(oval(34,y+8,6.2,3.1,'#ff8b8377')+line('M31 '+(y+9)+'l1-2m2 2 1-2','#ffac9e',1.05));
 const face=ears+head+mark+blush+features(60,y,16,owl?1.55:adult?.86:1,mood,id==='cat'?'#367d57':'#875124')+snout+top+accessories(acc,y,fluffy?22:31,gold);
 const lift=adult?'':'translate(-4 -6) scale(1.07)';
 const core=behind+body+paws+wrap(face,'transform="'+lift+'"');
 const content=wrap(core,'transform="translate(60 109) scale('+sub+') translate(-60 -109)"');
 const shadow=oval(60,108,35*sub,6.6,'#49362327')+oval(60,108,25*sub,4.4,'#3e21192c');
 return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="cc-pet" role="img" aria-label="'+txt(label||species.kind)+'" stroke-linejoin="round" stroke-linecap="round" overflow="visible">'+paint()+shadow+(plain?content:wrap(content,'class="a-breathe" style="animation-delay:-'+(id.length%4)*.54+'s"'))+surprise+glitter+'</svg>';
}


// Costume profiles keep the village cast and the board-game cast individually recognisable.
const profiles={
 sprout:['#78b445','#7fb835','#fff2ca','leaf','wand'],
 grandma:['#9275a7','#ebe0cf','#ffcca0','bun','bouquet'],
 florist:['#d8778f','#f1e2de','#ffcfae','curls','bouquet'],
 cafe:['#319978','#4c3024','#cf8451','band','cup'],
 doctor:['#6988bf','#5e392c','#ffd1a8','wave','flask'],
 kid:['#f4ab2b','#b26035','#ffce9c','acorn','nuts'],
 hotel:['#258587','#e4a148','#ffd6b0','bun','badge'],
 gardener:['#8d6741','#eaebda','#ca895b','cap','sprig'],
 rivaldoctor:['#588567','#dedbd1','#fac79b','wave','flask'],
 tycoon:['#d59a31','#4c3431','#e8a972','hat','coin'],
 rivalkid:['#db5440','#764130','#ffa974','cap','ball'],
 explorer:['#94a242','#733d25','#c88251','safari','compass'],
 grandpa:['#5d9559','#f9eacd','#eeb485','straw','sprig'],
 rivalflorist:['#dc6287','#87422c','#ffd5ad','curls','bouquet'],
 painter:['#9263be','#6f3f37','#f2bf97','beret','palette'],
 chef:['#f58248','#674136','#cd825a','toque','pan'],
 photographer:['#3995a9','#302936','#f3ba88','wave','camera'],
 robot:['#4a8ac4','#f0f6fa','#9fc6e8','antenna','gear'],
 queen:['#ae4167','#f2b443','#ffe4bd','crown','tulip'],
 beekeeper:['#d6991a','#985b3a','#f4bc8a','bee','honey'],
 th:['#2b8255','#36202b','#da9464','bob','rice'],
 in:['#4775a2','#2c2430','#b46c40','wave','grain'],
 it:['#637444','#653525','#e6aa81','curls','wheat'],
 nl:['#d67430','#e59744','#f1b88d','wave','beet'],
 mx:['#c24542','#312433','#d27d53','braids','corn'],
 pe:['#ab4948','#302432','#c9825b','crop','quinoa']
};
function prop(code,c,gold,leaf,silk){
 const bowl=p('M-28-5Q-26 22-1 22Q21 22 28-5Z',c,ink,2)+oval(0,-5,28,8,'#e2a666',ink,2);
 const lens=dot(0,0,21,gold,ink,2)+dot(0,0,16,silk,ink,1.5);
 const kernel=code==='quinoa'?'#dd5665':'#eeb24d';
 switch(code){
 case 'wand':return line('M-3 30L0-10','#844931',5)+dot(0,-12,14,gold,'#af6728',2)+sparkle(0,-13,1.6);
 case 'tulip':return line('M-1 28V-10','#518545',5)+stem(0,23,1.5)+p('M-16-26L-7-19L0-29L7-19L16-26Q19-2 0 3Q-18-1-16-26','#ff5470',ink,1.8);
 case 'bouquet':return stem(0,11,2)+p('M-17 2H18L8 28H-3Z',gold,ink,1.2)+daisy(0,-14,2.15,'#ffe099')+daisy(-13,-3,1.8,'#fff1eb')+daisy(15,-5,1.95,'#ff9f9f');
 case 'cup':return dot(19,6,10,ivory,ink,2)+p('M-24-7L-18 18Q0 28 16 18L21-7Z',silk,ink,2)+oval(-1,-7,22,6,'#8b5031',ivory,3)+line('M-8-15Q-14-21-4-28M2-18Q-1-22 5-25','#fff9ee',2.8);
 case 'flask':return p('M-8-23V-7L-22 16Q-25 26-17 26H17Q25 26 22 16L8-7V-23Z','#e1f3fc',ink,2)+p('M-10 2H11L20 20H-19Z','#63c6b3')+dot(-4,13,4,ivory)+dot(5,5,2,'#fff')+line('M-10-24H10',c,6);
 case 'nuts':return at(0,0,oval(0,0,15,22,'#bc6334',ink,2)+p('M-19-6Q-17-30 0-22Q16-25 19-6Z','#623e26',ink,2)+stem(0,-19,1),1,20);
 case 'coin':return lens+sparkle(0,0,2.1,'#ce7e39');
 case 'ball':return dot(0,0,20,'#efa844',ink,2)+line('M-20-2Q0-14 20-2M-17 10Q0 0 17 10M-11-16Q-1 5 17 7','#f6e7b3',4);
 case 'compass':return lens+p('M-8 12L-1-1 8-12 4 2Z','#ce4851',ink,1)+dot(0,0,3,'#45646a');
 case 'camera':return p('M-29-14H-12L-9-20H8L12-14H27V20H-29Z','#40515b',ink,2)+dot(0,3,15,'#7fbdce','#ece8d8',3)+dot(0,4,11,'#22475b')+dot(-4,-1,4,ivory)+dot(19,-8,3,'#ffb058');
 case 'palette':return oval(0,0,27,20,'#dda660',ink,2)+many(5,i=>dot(-18+9*i,-8+Math.pow(i-2,2)*3,5,['#609aba','#db5753','#eeb246','#489b68','#775ab5'][i]))+line('M-9 25L29-20','#fce1a0',4)+line('M29-20L34-26','#cd445d',6);
 case 'pan':return bowl+line('M12 2L33-24',ink,7)+dot(-6,-5,11,ivory)+dot(-6,-5,6,gold);
 case 'honey':return p('M-16-16Q-31 22-14 23H15Q31 20 16-16Z',gold,ink,2)+line('M-19-16H19','#9c533c',8)+daisy(0,6,1.75);
 case 'rice':case 'grain':return bowl+oval(0,-9,23,7,'#ffdeb0')+many(21,i=>at(-16+((i*11)%33),-10-(i%4)*1.9,oval(0,0,4,2,ivory,'#d9b17b',.65),1,(i%7-3)*11));
 case 'quinoa':case 'wheat':return many(3,i=>at(0,20,line('M0 6V-53','#a77836',2.6)+many(10,k=>at(k%2?-5:5,-22-k*3.5,oval(0,0,3.2,7.5,k%3?kernel:lit(kernel),dim(kernel),.7),1,k%2?-37:37)),.82+i*.06,(i-1)*24));
 case 'corn':return oval(0,-5,13,28,'#344877',ink,2)+many(3,i=>many(6,j=>oval(-7+i*7,-24+j*7,2.9,3.2,'#6074aa')))+p('M0 27Q-21 12-19-12L0 17Q4 0 22-9Q19 23 0 27',leaf,ink,1.4);
 case 'beet':return stem(0,-6,1.8)+p('M-17 5Q-18-13 0-8Q16-14 18 3Q19 15 0 28Q-18 16-17 5',silk,ink,2);
 case 'sprig':return line('M-3 30L0-12','#75412a',3.2)+stem(0,14,1.3)+stem(0,-7,1,12);
 default:return '';
 }
}
function hat(type,h,hue,gold,cream,edge,c){
 const band=p('M39 66Q95 37 161 65V79Q106 54 39 80Z',c,edge,2);
 switch(type){
 case 'leaf':return line('M100 49Q93 27 104 19','#36613b',6)+stem(102,32,1.95,7)+daisy(69,55,1.45)+daisy(53,66,1.05,'#ffad6d');
 case 'acorn':return p('M39 68Q38 22 100 21Q164 23 161 68Q90 48 39 68Z','#954d2d',edge,2)+line('M100 20L104 10','#71331e',7)+many(8,i=>line('M'+(53+13*i)+' 58l'+(i<4?10:-10)+'-20','#ca754a',3))+line('M40 67Q100 48 160 67','#723922',9);
 case 'band':return band+line('M148 61L168 43M146 64L170 70','#7bdac2',9);
 case 'hat':return p('M60 56L51 11Q103-1 149 10L139 57Z','#332d3b',ink,2)+line('M58 42Q109 52 142 42',c,11)+oval(100,56,70,9,'#44313b',edge,1.5);
 case 'bow':return '';
 case 'straw':case 'safari':case 'bee':return oval(100,61,83,15,type==='bee'?cream:gold,edge,1.9)+p('M48 61Q49 12 98 13Q152 13 152 61Z',type==='bee'?cream:gold,edge,2)+line('M51 50Q100 59 148 50',type==='safari'?'#76403b':hue,7)+line('M25 62Q97 83 174 61','#fff3af',2.5)+(type==='bee'?p('M37 67V136L50 149 54 71M164 67V135L150 151 148 72','#f8f4e588','#5c4845',1):stem(145,58,1,44));
 case 'cap':return p('M42 66C27 15 153-6 159 58L162 71Q99 50 42 66',c,edge,2)+p('M44 60Q98 54 128 63Q87 93 28 73Z',dim(hue,.24),edge,1.9)+dot(92,22,4.5,lit(hue),edge,1);
 case 'beret':return at(101,41,oval(-7,0,70,25,c,edge,2)+line('M-12-19L-15-27',edge,7)+line('M-54 4Q0 25 53 13',dim(hue,.3),9),1,-9);
 case 'toque':return p('M53 63C18 59 15 21 55 25C56-5 92 3 102 16C117-3 150 5 150 25C189 20 179 65 148 61V74H52Z',cream,edge,2)+line('M70 42L73 62M101 25V62M128 39L123 62','#cfbb9d',2.3)+line('M53 60H147',hue,6);
 case 'crown':return p('M57 55L48 19L80 39 100 8 120 39 152 19 145 55Z',gold,'#994529',2)+dot(100,37,9,c,ivory,2)+dot(50,18,4,gold)+dot(152,18,4,gold);
 case 'bob':return daisy(144,57,2.35,'#d967be')+dot(143,56,3,ivory);
 case 'braids':return daisy(49,55,2.1,'#ed6558')+daisy(66,47,1.4);
 default:return '';
 }
}
export function renderFace(who,mood='ok',board=false){
 const id=board&&['doctor','florist','kid'].includes(who)?'rival'+who:who;
 const [hue,hair,skin,style,item]=profiles[id]||profiles.sprout;
 const {light,paint}=pigments();
 const cloth=light(hue),locks=light(hair,.24),tone=light(skin,.39,.33),cream=light('#fff4e0'),gold=light('#f4b540'),leaf=light('#67aa58');
 const edge=dim(hair,.67),elder=['gardener','grandma','grandpa','rivaldoctor','florist'].includes(id);
 const small=['kid','rivalkid','sprout'].includes(id), glasses=['doctor','rivaldoctor','grandma','grandpa','in','photographer','florist'].includes(id);
 const long=['crown','bob','braids','curls'].includes(style);
 const base=light(lit(hue,.65),.58,.29);
 const aura=dot(100,110,97,base,lit(hue,.42),2)+wrap(many(9,i=>at(100,110,at(0,-86,p('M0 0Q-15-5-20-15Q-5-15 0 0M0 0Q14-3 16-13Q4-13 0 0','#fff'),.68,0),1,i*40)),'opacity=".55"');
 const dress=p('M14 224Q16 153 79 155L121 155Q182 155 186 224Z',['doctor','rivaldoctor','beekeeper','chef','mx'].includes(id)?cream:cloth,dim(hue,.6),2)+p('M68 160L100 205L132 160Q101 143 68 160',cream,dim(hue,.3),1)+p('M80 139L80 159Q101 182 120 159V140',tone,dim(skin,.55),1.2);
 let outfit=line('M38 221Q37 201 46 193M161 222Q162 205 155 198',dim(hue,.34),2);
 if(['grandma','florist','grandpa','cafe','gardener','rivalflorist'].includes(id))outfit+=p('M54 166L65 220H139L148 166L134 157 129 184H75L68 158Z',lit(hue,.57),dim(hue,.38),1.5)+both(dot(68,181,4,gold,ink,1),100)+daisy(102,202,1.45);
 else if(['hotel','tycoon','chef','doctor','rivaldoctor','photographer','explorer','beekeeper'].includes(id))outfit+=p('M78 168Q91 167 101 178Q116 165 126 169L125 192 101 181 77 191Z',id==='hotel'?leaf:cloth,dim(hue,.4),1.6)+dot(100,179,7,gold,ink,1.1)+dot(100,204,3.8,ink);
 else if(['th','pe','mx'].includes(id))outfit+=p('M40 177L126 220H161L72 157Z',id==='th'?'#e47869':cloth,edge,1.5)+line('M46 175L127 215M64 166L150 217','#ebbf5f',2.6)+many(6,i=>at(62+i*12,178+i*6,p('M-4 0L0-5 4 0 0 5Z',i%2?'#eff2b8':'#508b8f'),1,24));
 else if(id==='queen')outfit+=many(11,i=>dot(65+i*7,171+Math.sin(i/10*Math.PI)*20,4,ivory,edge,.7))+at(100,197,dot(0,0,7,gold,edge)+dot(0,0,4,'#cb476d'));
 else if(id==='sprout')outfit+=p('M65 165Q98 165 100 200Q66 199 65 165M100 200Q100 163 135 164Q131 198 100 200',leaf,edge,1.6)+line('M74 173L100 199 127 174','#d9f390',2)+daisy(100,201,1.6,'#ffe898');
 else outfit+=both(line('M62 163L66 220',dim(hue,.42),11)+dot(65,189,4,gold,edge,1),100);
 let back=oval(100,86,60,62,locks,edge,1.5),front='';
 if(long)back+=p('M44 70Q52 124 27 149Q93 185 170 145Q147 98 155 61Z',locks,edge,2);
 if(style==='bun')back+=oval(130,41,27,24,locks,edge,2)+line('M116 28Q132 19 145 34',lit(hair,.5),3);
 if(style==='curls')back+=both(many(5,i=>dot(51-Math.sin(i*.8)*11,54+i*19,17,locks,edge,1.2)),100);
 if(style==='braids')front+=both(many(5,i=>at(42+i*3,122+i*16,oval(0,0,10-i*.6,14,locks,edge,1),1,i%2?-25:25))+daisy(57,189,1.36,'#ec6676'),100);
 const ears=both(oval(48,106,11,16,tone,edge,1.6)+line('M43 107Q42 96 50 104',dim(skin,.43),2),100);
 const chin=small?'M47 94Q46 48 100 48Q153 48 153 94C172 178 26 177 47 94Z':'M48 89Q49 45 100 45Q151 45 152 89L149 122Q144 152 100 160Q56 152 51 122Z';
 const face=p(chin,tone,dim(skin,.65),1.85);
 const hairdo=style==='curls'?
   many(6,i=>dot(51+i*19,59-Math.sin(i*.63)*18,16.5,locks,edge,.8))+both(dot(45,81,10,locks),100):
   id==='sprout'?p('M42 103Q30 29 97 35Q167 32 156 96Q132 77 126 57Q119 83 83 82L95 66Q72 84 61 75L53 99Z',locks,edge,2)+line('M52 72Q65 46 91 49M134 50Q149 57 149 72','#d7f482',4):
   (['hotel','grandma','mx','queen','th','rivaldoctor'].includes(id)?
    p('M44 98Q27 10 99 31Q166 14 156 100Q115 88 97 54Q78 83 44 98Z',locks,edge,1.7)+line('M50 77Q74 68 83 48M109 42Q119 62 140 68',lit(hair,.43),3):
    p('M47 104Q25 48 63 45Q75 9 116 27Q164 16 159 68L152 101Q137 85 139 67Q99 85 69 66Q52 77 53 101Z',locks,edge,1.7)+line('M68 51Q95 65 125 51M77 38Q102 53 140 43',lit(hair,.31),3));
 const eyes=features(100,104,23,small?1.75:1.52,mood,id==='sprout'?'#408c57':id==='hotel'?'#398889':'#734123',long||style==='bun');
 const specs=glasses?both(dot(77,105,17.9,'#9ccbd231','#593b36',3)+line('M65 99Q68 94 73 93','#fffdf2',2),100)+line('M95 102Q100 99 105 102M59 103L49 95M141 103L149 95','#573b37',3):'';
 const cheeks=both(oval(66,122,10,5.3,'#e9595e55'),100);
 const nose=line('M98 110L96 117Q99 121 104 119',dim(skin,.36),2.4);
 const mouth=at(100,132,smile(mood),2.15);
 const moustache=['in','tycoon','grandpa','gardener','chef','rivaldoctor'].includes(id)?both(p('M100 124Q93 116 77 130Q70 135 67 129Q79 146 100 130Z',locks,edge,1.1),100):'';
 const beard=['nl','explorer','cafe'].includes(id)?p('M52 108Q65 143 89 142Q101 153 113 142Q135 142 149 108Q147 151 100 161Q52 155 52 108Z',locks,edge,1):'';
 const details=elder?both(line('M55 119L61 117M57 124L63 121M71 134L74 130',dim(skin,.35),1.6),100):small||id==='it'?both(dot(62,120,1.8,'#b76e42')+dot(69,124,1.9,'#b76e42')+dot(73,119,1.85,'#b76e42'),100):'';
 let props=prop(item,cloth,gold,leaf,cream);
 if(props)props=at(145,192,props+oval(11,17,10,7.7,tone,edge,1.4),1.08,8);
 const wings=id==='sprout'?both(p('M61 186Q0 169 13 89Q40 93 58 158Q20 140 12 164Q23 189 61 186Z','#f3ffffd9','#7fb9b5',2)+line('M23 115Q33 144 49 155','#99caca',2),100):'';
 const jewels=long||id==='hotel'||id==='grandma'?both(dot(44,120,4.3,gold,ink,.8),100):'';
 const art=id==='robot'?robot(mood,cloth,cream,gold):wings+back+dress+outfit+ears+face+hairdo+beard+cheeks+details+eyes+nose+mouth+specs+moustache+jewels+front+hat(style,hair,hue,gold,cream,edge,cloth)+props;
 const bright=mood==='happy'?sparkle(24,81,1.7)+sparkle(169,133,1.35)+sparkle(155,31,.9):'';
 return '<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="cc-face" stroke-linecap="round" stroke-linejoin="round">'+paint()+aura+art+bright+'</svg>';
}
function robot(mood,metal,cream,gold){
 return p('M42 220Q45 156 71 143H130Q157 166 158 220Z',metal,ink,2)+oval(100,191,25,18,cream,ink,2)+stem(100,201,1.26)+line('M100 59V30',ink,6)+stem(100,36,1.75)+both(oval(29,108,15,23,gold,ink,3),100)+p('M31 73Q32 50 61 49H141Q166 50 168 77V136Q168 156 143 157H56Q32 157 31 134Z',cream,ink,2.6)+p('M46 94Q46 76 64 76H136Q154 76 154 94V119Q154 138 136 138H64Q46 138 46 119Z','#214558',ink,2)+both(oval(74,104,8,mood==='happy'?5:12,'#88ffe9'),100)+line(mood==='sad'?'M90 123Q100 109 110 123':'M90 119Q100 131 110 119','#b1f6ca',4);
}
export function renderPawn(color){
 const c=/^#[0-9a-f]{6}$/i.test(color)?color:'#859398';
 const {light,paint}=pigments(),metal=light(c,.55,.48),gold=light('#ffce6b');
 return '<svg viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+paint()+oval(20,45,16,3.6,'#2928362a')+oval(20,41,15,5,metal,dim(c,.5))+p('M8 26L11 41Q20 46 29 41L32 26Z',metal,dim(c,.64),1.3)+oval(20,27,14,4.6,gold,dim(c))+oval(20,26,11.5,3,'#553d34')+stem(20,13,.75)+dot(20,18,10,metal,dim(c,.49),1.2)+oval(16,14,3,2,'#fff9cfb0')+sparkle(20,37,.75)+'</svg>';
}
export function renderMerchant(code,mood){
 return renderFace(code,mood).replace('class="cc-face"','class="cc-face pt-face"').replace('viewBox="0 0 200 220"','viewBox="0 10 200 200"');
}

