// Tiny still lifes drawn in the same coordinate space for recipe and pantry.
let serial=0;
const P=(d,c,edge='none',w=1.5)=>`<path d="${d}" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`;
const L=(d,c='#fff9cc',w=1.6)=>P(d,'none',c,w);
const E=(x,y,r,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`;
const C=(x,y,r,c)=>E(x,y,r,r,c);
const G=(x,y,k,body,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${body}</g>`;
const ink='#684329',glow='#fff9d5',dark='#4d2f23',wood='#93512c';
const plate=E(48,64,45,14,'#6c9b93')+E(48,61,45,14,'#fafbe3')+E(48,61,40,11,'#91bfb5')+E(48,61,38,10,'#f5edd6')+E(49,62,33,8,'#9e614454');
const sprig=P('M0 0Q-15 1-17-10Q-4-13 0 0M0 0Q-2-13 15-14Q13-2 0 0','#33724a','#225f45')+L('M-12-7L0 0L10-10','#a5d273');
const cherry=C(0,0,7,'#a32b29')+C(-1,-2,5.4,'#ed5c43')+C(-3,-4,1.7,glow)+L('M0-5Q2-13 8-16','#4d7431',2);
const egg=(x,y,k,c,angle)=>G(x,y,k,P('M0-27C-15-27-24-3-22 9C-19 34 18 34 22 9C25-4 15-27 0-27Z',c,'#925034')+L('M-6-19Q-14-12-15-2',glow,3)+C(-12,4,1.8,glow),angle);
const truffle=P('M-23 1Q-27-6-19-11Q-18-18-9-16Q-4-23 4-18Q12-22 16-14Q26-12 22-3Q27 5 20 10Q16 20 4 17Q-3 22-9 16Q-20 17-20 8Z','#40272c','#251b1a')+
 Array.from({length:19},(_,i)=>G(15*Math.sin(i*2.4)*Math.sqrt(i/18),12*Math.cos(i*2.4)*Math.sqrt(i/18),.75+i%3*.12,P('M-4-1L-1-4L3-2L4 2L0 4L-4 2Z',i%2?'#705042':'#523737')+L('M-3-1L-1-3L2-2','#b88660',1))).join('');
const art={
 milk:()=>P('M35 15H61V29Q75 42 73 47V70Q71 80 48 80T23 70V47Q22 40 35 29Z','url(#cream)','#67887a',2)+
 P('M35 13H61V27Q49 30 35 27Z','#d6e9df')+P('M33 9Q48 4 63 9L64 17Q48 22 32 17Z','#c5503c','#824130',2)+L('M37 11H51M30 49V62',glow,3)+
 C(49,54,15,'#53957e')+C(49,54,12,'#2b7365')+G(49,56,.56,P('M0 4Q-18 3-18-12Q0-12 0 4Q0-16 17-16Q18-1 0 4',glow)+L('M0 0V11',glow,3)),
 wool:()=>L('M49 60Q85 63 82 74T64 78','#bf6141',4)+L('M18 11L63 50M75 8L46 42',ink,4)+C(17,11,5,'#9f523c')+C(75,9,5,'#a44c33')+
 C(45,46,31,ink)+C(45,46,29,'url(#coral)')+L('M20 32Q47 29 62 57M25 25Q51 24 68 53M34 19Q58 18 72 44M18 40Q40 37 56 61M19 49Q36 48 48 65','#a64436',3)+
 L('M19 32Q45 27 62 55M24 25Q47 22 67 50M34 19Q56 18 71 42M19 39Q41 36 55 59','#ffcf9b',2)+P('M17 54Q48 57 71 31L75 46Q53 73 26 69Z','#d96c51',wood)+L('M20 58Q50 61 72 36M22 63Q51 68 72 43','#ffa57e',2),
 egg:()=>egg(46,44,1.24,'url(#gold)',16)+[[-9,1],[5,7],[9,-18],[13,-6],[-3,20],[17,5]].map(([x,y])=>C(46+x,44+y,1.5,'#a65530')).join(''),
 duckEgg:()=>E(48,56,39,21,wood)+egg(32,39,.86,'url(#mint)',-16)+egg(62,37,.9,'url(#cream)',17)+egg(47,48,.75,'url(#mint)',3)+P('M7 50Q50 73 89 50Q80 84 48 79Q14 77 7 50Z','#a4592e',ink)+L('M7 49Q51 78 87 45M11 62Q43 82 85 54M17 51Q47 72 81 63M22 70Q54 81 78 66','#f1b966',3),
 truffle:()=>G(41,38,1.25,sprig,-28)+G(44,44,1.47,truffle)+G(67,61,.84,truffle,18),
 pancake:()=>plate+[55,46,37].map(y=>E(48,y+3,34,11,'#94482b')+E(48,y,34,11,'#f8c371')+E(48,y-4,33,10,'#ce7b38')+E(48,y-6,31,9,'#ffcd72')).join('')+
 P('M32 27Q58 18 75 30Q84 34 72 39Q67 41 68 52Q66 58 62 52Q62 39 53 40Q47 40 48 46Q45 51 42 45Q41 37 32 38T22 31Z','#b85023','#933814')+L('M24 32Q28 28 34 30M65 43V49','#ffce68',2)+P('M35 26L48 21L59 24L60 29L46 34L35 31Z','#ffe78a',wood)+L('M38 26L49 23',glow)+G(62,22,.9,sprig)+G(57,19,.93,cherry),
 custard:()=>plate+E(48,62,32,8,'#b7562c')+P('M28 29L68 29L77 58Q77 70 48 69Q19 70 19 58Z','url(#gold)',wood)+L('M31 36L26 57','#fff2aa',4)+P('M27 29Q29 19 48 20Q70 20 69 30L71 39Q67 48 64 40T54 39Q51 49 47 40Q43 36 36 38Q29 39 26 34Z','#993d20')+E(48,27,21,6,'#c46329')+E(48,25,12,5,glow)+C(47,21,8,'#fff5dd')+G(56,23,.8,sprig,18)+G(47,15,.86,cherry),
 doll:()=>G(48,50,1,E(0,4,18,19,'url(#gold)')+C(-17,-30,10,wood)+C(17,-30,10,wood)+C(-17,-30,6,'#ffc987')+C(17,-30,6,'#ffc987')+
 C(0,-15,23,'url(#gold)')+E(0,-8,11,8,'#ffebc5')+E(0,-11,4,3,dark)+L('M0-10V-6M-4-6Q0-2 4-6',dark)+[-1,1].map(s=>C(9*s,-17,3.1,dark)+C(9*s-1,-18,1,glow)+C(17*s,17,11,wood)+C(17*s,18,7,'#f6b87a')+C(20*s,1,8,'url(#gold)')).join('')+L('M0-36V-24M-3-31H3M-3-27H3',wood,1)+P('M0 5Q-19-7-11 10L-10 13L0 7L12 13Q19-3 0 5','#bf3c32','#823211')+C(0,6,4,'#f66149')),
 omelet:()=>plate+G(25,46,.8,sprig,-18)+G(68,46,.66,truffle)+P('M11 59Q18 36 46 33Q80 33 84 54Q60 74 11 59Z','url(#gold)','#bb6227')+
 L('M18 56Q42 68 82 54','#ffe68b',3)+L('M30 40L37 53L42 36L49 52L54 37L61 49L65 39','#c4381b',4)+L('M25 53l3 2m23 1l2 2m14-8l3 1m-26-10l3-2','#33724a',2.5)+G(32,27,.63,truffle,-14),
 cheese:()=>plate+P('M13 38L62 15Q82 18 86 36V60L16 68Z','url(#gold)','#995221',2)+P('M14 38L62 15Q82 17 86 36Z','#ffec94',wood)+[[32,50,5],[53,57,7],[68,45,4],[63,27,4],[73,55,3]].map(([x,y,r])=>E(x,y+1,r,r*.9,glow)+E(x,y,r,r*.86,'#d68b30')+E(x,y-1,r*.84,r*.62,'#b66b2c')).join('')+G(63,66,.76,sprig,36)
};
function icon(id,width){
 const k='gift'+(++serial)+'_';
 const colors={gold:['#fff4b1','#ffbc57','#b45429'],cream:['#ffffff','#fff7d7','#9bbab7'],mint:['#f4ffe1','#a4daca','#538d80'],coral:['#ffd499','#eb8869','#972f29']};
 const glyph=art[id]();
 const defs=Object.entries(colors).filter(([id])=>glyph.includes('#'+id+')')).map(([name,[a,b,c]])=>`<radialGradient id="${k+name}" cx=".3" cy=".25" r=".8"><stop stop-color="${a}"/><stop offset=".64" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`).join('');
 return `<svg aria-hidden="true" class="gift-glyph" viewBox="0 0 96 86" style="width:${width}px;max-width:100%;height:auto;display:block;justify-self:center;margin:auto" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${E(48,74,33,6,'#6b43212b')}${glyph.replaceAll('url(#','url(#'+k)}</svg>`;
}
export function paintGifts(root){
 for(const card of root.querySelectorAll('.goods-card,.cafe-card')){
   const id=card.querySelector('button[data-id]')?.dataset.id;
   if(!Object.hasOwn(art,id)||card.querySelector('.gift-glyph'))continue;
   const slot=card.querySelector('.g-emoji');
   if(slot)slot.innerHTML=icon(id,48);
   else{
     const label=card.querySelector('b');
     if(label)label.textContent=label.textContent.replace(/^\S+\s+/,'');
     card.insertAdjacentHTML('afterbegin',icon(id,88));
   }
 }
}
