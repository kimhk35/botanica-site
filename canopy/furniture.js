// Small village miniatures. Each instance carries its paints along in saved farm portraits.
let serial=0;
const fill=(d,c,s='none',w=1.6)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const line=(d,c,w=2)=>fill(d,'none',c,w);
const oval=(x,y,r,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`;
const at=(x,y,s,body,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const brown='#713c21',pine='#244c3f',ink='#392924',butter='#ffebaa',moss='#4a772e';
export function furniture(e){
 const base='fur'+(++serial)+'-';
 let defs='',counter=0;
 function gradient(a,b,c){
   const id=base+(counter++);
   defs+=`<linearGradient id="${id}" x1=".23" y1="0" x2=".61" y2="1"><stop stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
   return 'url(#'+id+')';
 }
 const wood=gradient('#ffe6a6','#c58042','#86401f');
 const herb=gradient('#c9e55a','#78ad3d','#286232');
 const gold=()=>gradient('#fff3a9','#ffbd35','#ac5b22');
 const red=()=>gradient('#ff9d64','#d54228','#922537');
 const cream=()=>gradient('#fffbd4','#f0cc8f','#bd824e');
 const aqua=()=>gradient('#238cb0','#65d5ce','#267b9e');
 const stone=()=>gradient('#fff1cb','#c5ac8f','#766356');
 const beam=(d,w=6)=>line(d,brown,w+2)+line(d,wood,w)+line(d,'#ffdc8f85',w*.21);
 const grass=(x,y,z=1)=>at(x,y,z,fill('M0 1Q-11 -14 -18 -13Q-8 -16 -3 -9L-3 -20Q2 -15 2 -7Q7 -16 16 -14Q10 -10 7 -1Z',herb,moss,1)+line('M0 -2L-8 -11M3 -3L9 -10','#d4de66',1.4));
 const bloom=(x,y,z,c)=>at(x,y,z,each(6,i=>at(0,0,1,oval(0,-6,4.3,6,c),60*i))+oval(0,0,5,5,'#b06421')+oval(-.5,-1,4,4,'#ffcb30')+oval(-1,-2,1.5,1.4,butter));
 const patch=(x,y,z=1)=>grass(x,y,z)+bloom(x-5*z,y-10*z,z*.48,'#fffade')+bloom(x+5*z,y-8*z,z*.39,'#ff9e8e');
 let art='',width=53;
 switch(e){
 case 'flowers':{
   art=fill('M12 74L33 61H96L113 76V96L94 106H28L12 95Z',wood,brown,2)+
     fill('M13 78L30 89H99L112 79V95L96 105H29L13 94Z','#98562a')+
     line('M16 87L30 96H96L111 87','#efa85f',3)+
     each(8,i=>grass(18+i*13,88-i%2*6,1.04))+
     each(9,i=>{const x=17+i*11,y=[56,42,62,30,49,26,53,40,61][i];return line('M'+x+' 80Q'+(x-5)+' 55 '+x+' '+y,moss,3)+grass(x,75,.87)+bloom(x,y,i%2?1.38:1.1,['#fd7651','#ffcd32','#fff4bd','#f79bbf'][i%4])})+
     patch(27,98,.88)+patch(98,101,.8);break;
 }
 case 'bench':{
   art=line('M23 74L16 103H25M39 61L41 94M87 73L91 105H100M101 61L106 91',pine,6)+line('M30 68V37M97 69V36',pine,7)+
     each(3,i=>at(0,12*i,1,fill('M21 32L105 27 106 38 21 43Z',wood,brown)+line('M23 34L102 29',butter,1.5)+oval(30,37,1.7,1.7,brown)+oval(96,33,1.7,1.7,brown)))+
     fill('M12 78L28 66 106 62 111 77 96 86 13 87Z',wood,brown,2)+fill('M13 78L95 77 112 69 111 76 96 85 13 87Z','#9f4f27',brown)+
     line('M18 72L102 70M97 78V85',brown,1.5)+line('M14 78L95 77 109 70',butter,2)+
     line('M15 78Q8 51 29 55M92 77Q83 54 101 52Q110 51 108 65',pine,5)+
     patch(11,105,.64)+patch(107,104,.85);break;
 }
 case 'pond':{
   const rock=stone(),water=aqua();
   art=oval(63,78,58,29,moss)+oval(62,76,54,27,water)+each(17,i=>{
     const t=i*Math.PI*2/17;
     return at((63+53*Math.cos(t)).toFixed(1),(76+25*Math.sin(t)).toFixed(1),1,oval(0,0,i%2?10:8,i%3?6:8,rock)+oval(-2,-2,4,1.3,'#fff7cead'),i*31%52-26)
   })+line('M24 78q7 -3 14 0t13 0M51 87h16M82 77h12','#c9ffeb',2)+
     each(3,i=>at(15+i*6,67,.86,line('M0 0V-36',moss,3)+line('M0 -33V-44',brown,6),i*19-17))+
     grass(22,71,.95)+grass(103,84,1)+oval(79,66,18,7,herb)+oval(91,73,9,3,herb)+
     each(5,i=>at(79,67,1,fill('M0 0Q-12 -8 0 -22Q11 -10 0 0Z','#ffcad8','#d05c79',1.3),i*31-62))+
     oval(79,62,6,3,'#ffbd45')+patch(33,103,.85);break;
 }
 case 'mushrooms':{
   const cap=red(),stalk=cream(),other=gold();
   const mushroom=(x,y,s,r,shade)=>at(x,y,s,fill('M-8 -52Q-7 -18 -15 -6Q-12 2 13 -2Q17 -6 9 -23L8 -51Z',stalk,brown)+
     oval(0,-43,30,9,'#bc7655')+oval(1,-42,22,6,stalk)+fill('M-34 -43Q-23 -82 -2 -84Q24 -84 34 -43Q6 -48 -34 -43Z',shade,'#963726',2)+
     oval(-12,-67,6,6,'#fffad7')+oval(10,-71,4,4,'#fffad7')+oval(19,-54,5,5,'#fffad7')+oval(-22,-54,4,4,'#fffad7')+oval(1,-57,3,3,'#fffad7'),r);
   art=grass(30,104,1.4)+grass(86,101,1.4)+mushroom(56,98,1.04,-12,cap)+mushroom(80,103,.77,15,other)+mushroom(28,108,.48,-5,cap)+patch(63,108,.97)+patch(96,109,.62);break;
 }
 case 'swing':{
   art=beam('M34 22L49 94M95 24L109 94',6)+beam('M15 105L35 20M83 104L95 21',7)+
     beam('M20 20L107 17',9)+line('M46 20L39 77M79 19L70 76','#76512d',4)+line('M46 20L39 77M79 19L70 76',butter,2)+
     fill('M32 76L43 70H77L75 81 32 82Z',wood,brown,2)+line('M32 76H73L77 72',butter,2)+
     line('M26 16L27 24M29 16L30 24M93 13L94 21M96 13L97 21',pine,2)+
     patch(17,105,.86)+grass(84,106,.82)+grass(109,95,.65);break;
 }
 case 'rainbow':{
   art=beam('M12 67H114M12 89H114')+['#e45140','#ed8d37','#ffd03a','#73bd57','#43a0c6','#6b72ba','#ba76b5'].map((c,i)=>at(18+15*i,100,1,
     fill('M-6 0V-51L0 -60 6 -51V0Z',c,brown)+line('M-4 -3V-49L0 -56','#fff7cdad',2)+oval(0,-32,1.8,1.8,brown)+oval(0,-12,1.8,1.8,brown),0)).join('')+
     each(5,i=>line('M'+(18+5*i)+' 55A'+(45-5*i)+' '+(36-5*i)+' 0 0 1 '+(108-5*i)+' 55',['#f98476','#ffbb53','#fae576','#79c4a7','#709eb7'][i],5))+
     patch(16,104,.83)+patch(97,104,.93)+grass(47,105,.62);break;
 }

 case 'well':{
   const rock=stone();
   art=fill('M23 69H103V95Q67 116 23 95Z',rock,brown,2)+
     line('M24 83Q62 99 102 83M37 76V87M68 78V92M90 74V87M50 91V103M81 91V102','#7c5b49',2)+
     oval(63,69,43,13,rock)+oval(63,68,35,9,'#594837')+oval(64,70,30,5,aqua())+
     beam('M32 66V30M94 67V30',6)+beam('M24 43H103',5)+
     line('M105 42V52H112',brown,4)+line('M57 39V47M61 39V47M65 39V47M63 46V58',butter,3)+
     fill('M52 56H74L71 72H55Z',wood,brown,1.8)+oval(63,56,11,3,pine)+line('M54 63L72 64',pine,2)+
     fill('M12 35L59 6 81 11 113 34 91 39Z',red(),brown,2)+fill('M26 32L59 12 87 34Z',wood,brown)+line('M16 34L59 8 92 37 111 33',butter,3)+
     patch(22,101,.87)+grass(102,99,.81);break;
 }
 case 'hay':{
   const straw=gold();
   const bale=(x,y,r)=>at(x,y,1,fill('M-24 -11L-7 -21 28 -16 26 8 13 17 -24 13Z',straw,brown)+fill('M-23 -10L13 -6 28 -16 13 -19 -7 -21Z','#ffe988')+
     fill('M13 -6L28 -16 26 8 13 17Z','#ba6f20')+each(6,i=>line('M-24 '+(-8+i*4)+'l17 2m2 0l17 2',i%2?'#fce080':'#cf7c20',1.5))+
     line('M-14 13V-11L3 -19M5 15V-8L21 -17','#825533',3),r);
   art=grass(21,101,1.25)+grass(106,98,1.1)+bale(31,86,-8)+bale(85,87,7)+bale(57,55,2)+
     beam('M94 83L83 24',3)+line('M74 13L76 26Q84 32 90 23L88 11M82 24L81 12',pine,3)+patch(54,105,.84);break;
 }
 case 'windmill':{
   art=fill('M35 103L47 41H78L93 102Q62 111 35 103Z',cream(),brown,2)+
     fill('M71 47H79L92 102 76 105Z','#98532975')+fill('M41 42Q47 24 63 16Q79 20 87 42Z',red(),brown,2)+
     fill('M54 105V90A9 9 0 0 1 72 90V105Z',wood,brown,2)+line('M62 86V104M49 70H77',brown)+
     fill('M56 55H70V69H56Z',pine,butter,2)+line('M63 55V68M56 62H70',butter)+
     '<g class="v-spin" style="transform-origin:63px 40px">'+each(4,i=>at(63,40,1,
      fill('M0 -8V-37L13 -36 7 -9Z','#fff7cc',brown,1.7)+line('M0 0V-38',brown,3)+line('M1 -16H8M1 -23H10M1 -30H11','#a0693a',1.4),i*90+26))+
     oval(63,40,7,7,brown)+oval(63,39,5,5,gold())+'</g>'+patch(36,105,.88)+grass(92,106,.82);break;
 }
 case 'lantern':{
   width=39;
   const glow=gold();
   art=oval(70,45,43,43,'#ffe76038')+oval(70,45,32,32,'#ffd4515e')+
     line('M40 101V33Q43 4 69 16Q77 19 72 30M40 53Q48 22 60 23',pine,6)+line('M39 95V39Q39 12 60 14','#bf9753',1.8)+
     fill('M27 103L32 95H48L54 103Z',wood,pine,2)+fill('M51 34L72 21 94 35 89 40H54Z',glow,pine,3)+
     fill('M55 39H90L85 68H60Z',glow,pine,3)+oval(72,54,9,12,'#fffac0')+oval(68,53,4,9,'#fff')+
     line('M62 39L65 68M83 39L81 68M58 68H87M68 73H78',pine,4)+
     [[18,54],[24,74],[106,63],[92,84],[101,26],[69,88]].map(([x,y])=>oval(x,y,7,7,'#f7cf4670')+oval(x,y,3,3,'#ffffae')).join('')+
     patch(32,105,.9)+grass(52,107,.86);break;
 }
 case 'tree':{
   const apple=red();
   art=fill('M43 105Q64 91 50 53L72 48Q63 94 83 104Z',wood,brown,2)+beam('M59 79L30 47M63 85L96 55',6)+
     [[38,49,27],[86,51,27],[63,30,26],[25,62,17],[63,60,22],[97,61,17],[44,31,17],[82,33,15]].map(([x,y,r])=>
       oval(x,y,r,r*.87,herb)+each(4,i=>oval(x-8+i*4,y-8+i%2*4,4,2,'#e1f78988'))).join('')+
     [[30,45],[63,21],[78,55],[55,65],[45,30],[99,54],[84,37],[25,65]].map(([x,y])=>at(x,y,1,
        line('M0 -4L2 -10',brown,2)+fill('M0 -7Q-3 -15 -11 -10Q-9 -5 0 -7',pine)+oval(0,0,7.5,8,apple)+oval(-2.4,-3,2,2.4,'#ffe1a6'))).join('')+
     patch(42,105,.87)+grass(82,105,.9)+oval(91,103,6,6,apple);break;
 }
 case 'house':{
   art=fill('M20 98V54L55 23 102 52V89L89 102Z',wood,brown,2)+fill('M89 53L107 44V90L89 102Z','#86462b',brown)+
     each(5,i=>line('M22 '+(59+i*9)+'H88','#8b4928',1.5))+line('M21 59V96L89 101V59','#ffe1a3',4)+
     fill('M7 58L53 14 78 10 119 48 96 64 54 26 15 65Z',red(),brown,2.5)+
     line('M62 14L105 57M71 12L113 51','#92332a',2)+line('M13 61L54 21 96 61 116 48',butter,3)+
     fill('M38 101V78Q54 53 71 78V101Z','#3e2a22','#ffe7a6',4)+oval(54,98,16,3,'#d56342')+
     oval(54,49,11,11,pine)+oval(54,52,5,4,butter)+oval(49,46,2,2.5,butter)+oval(54,44,2,2.5,butter)+oval(59,46,2,2.5,butter)+
     patch(22,101,.89)+patch(96,103,1.04);break;
 }
 }
 return `<svg viewBox="0 0 126 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${defs}</defs><g stroke-linejoin="round" stroke-linecap="round">${art?oval(63,102,width,8,'#39281354')+art:''}</g></svg>`;
}
