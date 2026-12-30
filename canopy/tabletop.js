// The board keeps its original nine-track coordinate system and tap targets.
// All 32 landmarks are decorative. Player and ownership data belong to Marble.
const hill = '<path d="M3 44Q28 17 59 34Q84 20 97 40V51H3Z" fill="#7aa357"/>';
const pine = '<path d="M20 11L9 32H14L4 47H36L26 32H31Z" fill="#1a694d"/><path d="M20 12L9 32H14L4 47H18Z" fill="#55935f"/>';
const shrub = '<circle cx="18" cy="42" r="9" fill="#4e8f45"/><circle cx="11" cy="46" r="7" fill="#8eb045"/>';
const cactus = '<path d="M25 49V17M25 37Q11 37 11 29V24M25 30Q38 30 38 20V16" fill="none" stroke-linecap="round" stroke="#217454" stroke-width="8"/><path d="M24 46V19" stroke="#98bc57" stroke-width="3"/><circle cx="24" cy="13" r="4" fill="#e25458"/>';
const pagoda = '<path d="M14 22H39V48H14Z" fill="#cc4630"/><path d="M19 43V29H32V43" fill="#ffe4a0"/><path d="M5 19Q17 22 26 8Q35 22 47 19L42 26H10ZM4 32Q16 36 26 23Q36 36 48 32L42 39H10Z" fill="#283e4e"/><path d="M26 10V4" stroke="#bf7826" stroke-width="3"/>';
const windmill = '<path d="M13 50L20 23H38L44 50" fill="#fff3cc"/><path d="M14 23L29 9L43 23Z" fill="#ad4527"/><path d="M25 50V41Q29 36 33 41V50Z" fill="#614a3a"/><path d="M10 9L46 37M43 5L15 41" stroke="#6c4730" stroke-width="6"/><circle cx="29" cy="23" r="4" fill="#ffc35d"/>';
const palm = '<path d="M25 47Q29 24 22 14" stroke="#815332" stroke-width="6" fill="none"/><path d="M22 15Q5 -3 3 17Q14 13 22 15Q-1 14 5 35Q11 23 22 15Q19 -3 42 6Q30 7 22 15Q46 5 44 29Q34 18 22 15Q38 20 31 35L22 15" fill="#277351"/>';
const lilies = '<path d="M12 42Q3 13 10 8L16 33Q17 8 29 5L20 43Z" fill="#33724c"/><ellipse cx="31" cy="45" rx="18" ry="5" fill="#709940"/><path d="M30 41Q14 36 16 24L26 30Q25 21 31 16Q37 21 36 30L45 24Q44 39 30 41Z" fill="#f75e82" stroke="#fffbd6" stroke-width="1.5"/>';
const scenes = {
 rain:['#bdebdc','#71ac4d',hill+palm],
 desert:['#fff0bb','#db843f','<path d="M0 39L17 31L36 37L65 16L100 39V56H0Z" fill="#edaf59"/>'+cactus],
 med:['#bfeafa','#6fa6bf','<path d="M10 46V27H43V46" fill="#fffcdf"/><path d="M9 27C9 3 44 3 44 27H9Z" fill="#3777c5"/><path d="M21 46V38Q26 30 31 38V46" fill="#234e83"/>'+shrub],
 east:['#f5d4cc','#a98153',hill+pagoda],
 wet:['#c9f0e1','#4995ae',lilies],
 alpine:['#dddff2','#78a7a6','<path d="M0 51L32 2L70 51Z" fill="#737d9b"/><path d="M17 25L32 2L49 24L34 20L30 27L25 21Z" fill="white"/><g transform="translate(-1 12) scale(.8)">'+pine+'</g>'],
 garden:['#fff2cd','#8cab44',windmill]
};
const bank = '<path d="M19 50V27H81V50Z" fill="#46776b"/><path stroke="#ffefc4" stroke-width="6" d="M25 49V26M42 49V26M58 49V26M75 49V26"/><path d="M12 26L50 5L88 26Z" fill="#c26833" stroke="#ffca67" stroke-width="3"/><path d="M12 49H88V55H12Z" fill="#b36730"/><circle cx="50" cy="18" r="7" fill="#ffdc73"/>';
const house = '<path d="M11 53V30H89V53Z" fill="#68b69f"/><path d="M23 30C23 -2 77 -2 77 30Z" fill="#438c87" stroke="#ffe9a3" stroke-width="3"/><path d="M36 30C36 -2 64 -2 64 30M50 29V3M12 31H88M22 34V53M33 34V53M67 34V53M78 34V53" stroke="#fff8db" stroke-width="3" fill="none"/><path d="M42 53V40Q50 29 58 40V53Z" fill="#124e48"/><circle cx="50" cy="5" r="3" fill="#f4b53e"/>';
const card = '<g transform="rotate(12 50 30)"><rect x="35" y="5" width="33" height="50" rx="5" fill="#b16021" stroke="#ffe793" stroke-width="2"/></g><g transform="rotate(-12 50 30)"><rect x="28" y="5" width="35" height="50" rx="5" fill="#d57a15" stroke="#ffdf78" stroke-width="3"/><path d="M46 13L51 24L59 29L51 34L46 46L41 34L32 29L41 24Z" fill="#fff3ac"/><circle cx="46" cy="29" r="5" fill="#fab930"/></g>';
const gift = '<path d="M27 29H74V52H27Z" fill="#be3f42"/><path d="M50 25Q14 17 30 7Q42 1 50 25Q58 1 70 7Q86 17 50 25" fill="#f3ae31" stroke="#ae551c" stroke-width="2"/><path d="M23 21H77V32H23Z" fill="#f46752"/><path d="M45 21H55V52H45Z" fill="#ffd465"/>';
const balloon = '<path d="M42 45L38 34M58 45L62 34M43 45H57L55 54H45Z" fill="#d58035" stroke="#764126" stroke-width="2.5"/><path d="M43 40C9 20 30 4 50 4S91 20 57 40Z" fill="#ce3b39"/><path d="M46 40C27 20 40 4 50 4S73 20 54 40Z" fill="#ffca4c"/><path d="M50 4V40" stroke="#fff3c4" stroke-width="6"/>';
const ice = '<path d="M9 51L29 14L38 26L51 4L88 51Z" fill="#719ac4"/><path d="M35 29L51 4L68 25L53 21L46 30L42 23Z" fill="white"/><path d="M30 51V29H68V51" fill="#274966" stroke="#fffde6" stroke-width="3"/><path d="M38 35H60M38 42H60" stroke="#85d3ec" stroke-width="4"/>';
const bug = '<path d="M50 16L39 4M50 16L61 4M34 34L25 27M34 41L23 48M66 34L75 27M66 41L77 48" stroke="#342c2c" stroke-width="3"/><ellipse cx="50" cy="17" rx="11" ry="10" fill="#342c2c"/><ellipse cx="50" cy="35" rx="19" ry="18" fill="#da4031"/><path d="M50 19V53" stroke="#342c2c" stroke-width="3"/><circle cx="40" cy="30" r="4"/><circle cx="60" cy="30" r="4"/><circle cx="59" cy="42" r="3"/><circle cx="41" cy="42" r="3"/>';
const sites = {
 start:['#f8e4a1','#c28d57',bank],card:['#fff2ba','#d09849',card],
 fund:['#ffd7c4','#af6b38',gift],balloon:['#c2ebf8','#75a5a1',balloon],
 drought:['#ffdc94','#c27a3d','<path d="M26 50L35 18H64L72 50Z" fill="#be6530"/><path d="M30 19H70" stroke="#844124" stroke-width="6"/>'+cactus],
 tax:['#ffceae','#ae9846',bug],special:['#bde4eb','#6ea053',house],vault:['#deeffb','#88b6d2',ice]
};
// Each region shares a climate and a different local landmark.
const landmarkOverrides={
 1:'<ellipse cx="27" cy="38" rx="23" ry="11" fill="#3a959c"/>'+lilies,
 4:'<path d="M25 51V16M11 19L26 34L40 15" stroke="#7c4823" stroke-width="6"/><ellipse cx="25" cy="15" rx="24" ry="11" fill="#236647"/><ellipse cx="14" cy="12" rx="11" ry="8" fill="#53994e"/>',
 5:'<ellipse cx="36" cy="44" rx="23" ry="8" fill="#499da7"/>'+palm,
 7:'<path d="M0 47L22 18L29 24L45 9L74 47Z" fill="#d67634"/><path d="M7 47L45 9L36 47Z" fill="#ffcb75"/>',
 11:'<path d="M5 43L26 21L47 43" fill="#618749"/><path d="M15 47L10 18M26 47V9M36 47L42 17" stroke="#654baa" stroke-width="7" stroke-linecap="round"/>',
 12:'<path d="M22 47V11" stroke="#9e5931" stroke-width="10"/>'+pine,
 14:'<path d="M0 45L15 25L29 26L42 46Z" fill="#50646c"/><path d="M5 22L10 13L16 13L16 8L29 8L30 12L37 13L41 22Z" fill="#36494e"/><path d="M8 18L4 28L15 39L31 39L39 28L36 18Z" fill="#6b7774"/><path d="M16 31H28M22 26V18M12 23H16M28 23H32" stroke="#2c3e3d" stroke-width="3"/>',
 17:hill+'<path d="M14 46L23 19L35 46Z" fill="#854521"/><circle cx="13" cy="22" r="13" fill="#ee797d"/><circle cx="35" cy="22" r="12" fill="#d16069"/><circle cx="23" cy="13" r="12" fill="#f6958b"/>',
 18:'<path d="M20 44L7 12Q32 21 27 44L44 10L34 44Z" fill="#33865b"/><path d="M12 14L9 6M43 10L45 4" stroke="#804228" stroke-width="7" stroke-linecap="round"/>'+shrub,
 20:'<path d="M4 35Q32 43 54 33L42 48H14Z" fill="#92532d"/><path d="M25 32V4L46 30Z" fill="#f78544" stroke="#fcda95" stroke-width="2"/>',
 25:'<path d="M1 48L17 20L29 29L41 10L72 47Z" fill="#9b5d36"/><path d="M5 42H40M12 35H45M28 28H50" stroke="#ce9b50" stroke-width="4"/>',
 26:'<path d="M1 46L32 6L59 43Z" fill="#7a97ac"/><path d="M16 26L32 6L49 29L28 23Z" fill="white"/><path d="M5 47V34H34V47Z" fill="#804628"/><path d="M1 35L20 21L39 35" stroke="#cc4428" stroke-width="4" fill="white"/>',
 30:hill+pine+'<g transform="translate(20 16) scale(.63)">'+pine+'</g>',
 31:'<path d="M10 50Q20 37 16 8H32Q25 35 39 50Z" fill="#98552c"/><ellipse cx="23" cy="10" rx="23" ry="8" fill="#346142"/><ellipse cx="23" cy="8" rx="18" ry="6" fill="#72a345"/>'
};
function diorama(tile,index){
 const [,ground,landmark]=scenes[tile.climate]||sites[index===13?'vault':tile.kind];
 const landscape=landmarkOverrides[index]||landmark;
 return ['<svg class="board-piece" viewBox="0 0 100 64" aria-hidden="true">',
 '<ellipse cx="50" cy="56" rx="44" ry="7" fill="#3d2d221e"/>',
 '<ellipse cx="50" cy="49" rx="45" ry="11" fill="#97592d"/>',
 '<ellipse cx="50" cy="46" rx="45" ry="11" fill="',ground,'" stroke="#fff5ca" stroke-width="2"/>',
 landscape,'</svg>'].join('');
}
const buildings=['<path d="M35 55V8H74L64 21L74 34H37" fill="#d84331" stroke="#f9eac4" stroke-width="5"/>','<path d="M48 50V21" stroke="#39823b" stroke-width="7"/><path d="M47 35Q20 31 26 9L40 13L48 5L56 13L71 9Q77 33 47 35Z" fill="#fc6d67" stroke="#ffe8aa" stroke-width="3"/><path d="M22 43H74L69 57H28Z" fill="#d79952"/>',house,bank];
export function installTabletop({tiles,climates,game}){
 const prepared=tiles.map(diorama);
 return function drawTabletop(){
   const board=document.querySelector('#view .mb-board');
   const round=game();
   if(!round||!board)return;
   const cells=board.querySelectorAll('.mb-cell');
   if(!board.classList.contains('tabletop')){
     board.classList.add('tabletop');
     const panel=board.parentElement.querySelector('.mb-side');
     const map=board.querySelector('#mbMap');
     // Keep a live, unobscured route map in the logbook.
     panel.querySelector('.mb-log').before(map);
     const title=board.querySelector('.mb-title');
     title.firstChild.textContent='보태니카 마블 ';
     cells.forEach((cell,i)=>{
       const tile=tiles[i],region=climates[tile.climate];
       const [sky]=scenes[tile.climate]||sites[i===13?'vault':tile.kind];
       cell.style.removeProperty('background-image');
       cell.style.setProperty('--zone',sky);
       cell.title=(region?region.name+' / ':'')+tile.name+(tile.price?' / '+tile.price:'');
       cell.setAttribute('aria-label',cell.title);
       const slot=cell.querySelector('.art,.ic');
       slot.classList.add('board-art');
       if(!region)slot.innerHTML='';
       else for(const plant of slot.children)plant.classList.add('board-plant');
       slot.insertAdjacentHTML('afterbegin',prepared[i]);
       if(!i)cell.querySelector('b').textContent='출발';
     });
   }
   cells.forEach((cell,i)=>{
     const own=round.own[i];
     const icon=cell.querySelector('.own i');
     if(!own||!icon)return;
     icon.innerHTML='<svg viewBox="0 0 100 64" aria-hidden="true">'+(buildings[own.lv]||buildings[0])+'</svg>';
     icon.title=['빈 땅','화단','온실','식물원'][own.lv];
   });
 };
}
