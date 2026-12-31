// A stream and a field notebook drawn from the current save. The garden engine still owns every action.
const modes = {task:'할 일',progress:'성장',water:'수분',nutrition:'영양',health:'건강'};
const shade = {task:'#204333',progress:'#355d29',water:'#14556c',nutrition:'#784712',health:'#883747'};
const node=(tag,cls,name)=>{
 const n=document.createElement(tag);n.className=cls;if(name)n.textContent=name;return n;
};
const button=(cls,name)=>{const n=node('button',cls,name);n.type='button';return n};
const maps=new WeakMap();
function landscape(scene,season){
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const spring=season==='spring',winter=season==='winter',autumn=season==='autumn'||season==='fall';
 const hue=winter?'#c2d7dd':autumn?'#da803b':'#739442';
 const petal=winter?'#e9fcff':spring?'#ff94ac':autumn?'#fda644':'#ffee89';
 const water='M956 174C883 208 993 244 933 278S944 333 931 376 879 430 925 492 883 553 907 610';
 const track='M90 232Q72 336 186 348Q337 349 521 359T1010 381';
 const defs=`<defs>
  <linearGradient id="l19creek" x1="0" x2=".9" y1=".05" y2=".42"><stop stop-color="#22676e"/><stop offset=".37" stop-color="#67cebd"/><stop offset=".67" stop-color="#42a9b0"/><stop offset="1" stop-color="#236a78"/></linearGradient>
  <linearGradient id="l19wood" x2="0" y2="1"><stop stop-color="#ffe09e"/><stop offset=".2" stop-color="#db9a52"/><stop offset="1" stop-color="#8d4923"/></linearGradient>
  <radialGradient id="l19shade"><stop stop-color="#49250e" stop-opacity=".76"/><stop offset="1" stop-color="#281c0b" stop-opacity="0"/></radialGradient>
  <g id="l19stem"><path d="M0 0Q-3-22 0-31M0-7Q8-20 13-16Q5-6 0-7M0-13Q-7-23-13-22Q-7-12 0-13" fill="${hue}" stroke="#38542a" stroke-width="2"/>
   ${repeat(6,i=>`<ellipse cy="-5" rx="3.6" ry="5" transform="translate(0 -31) rotate(${60*i})" fill="${i%2?petal:'#fff8d5'}"/>`)}
   <circle cy="-31" r="4" fill="#ee9d21"/></g>
  <g id="l19rock"><ellipse rx="13" ry="6" fill="#27392b63" cy="3"/><path d="M-9-2L-6-6 5-7 11-1 8 3 1 5-10 2Z" fill="#806747"/><path d="M-9-2L-5-7 5-8 10-4 3 0Z" fill="#e7d0ac"/></g>
  <g id="l19flower"><ellipse rx="32" ry="6" fill="url(#l19shade)"/><use href="#l19stem" transform="rotate(-28) scale(.86)"/><use href="#l19stem" transform="rotate(21) scale(.72)"/><use href="#l19stem" transform="rotate(3)"/></g>
 </defs>`;
 const stream=`<g pointer-events="none" stroke-linejoin="round" stroke-linecap="round" fill="none">
   <path d="${water}" stroke="#765432" stroke-width="51"/><path d="${water}" stroke="#dfb877" stroke-width="46"/><path d="${water}" stroke="#1d5659" stroke-width="37"/><path d="${water}" stroke="url(#l19creek)" stroke-width="32"/>
   <path d="${water}" stroke="#d7fff3" stroke-opacity=".6" stroke-dasharray="9 23 2 3 20 12" stroke-width="3" class="l19glints"/>
   <path d="${track}" stroke="#73553670" stroke-width="32"/><path d="${track}" stroke="#cb995d" stroke-width="27"/><path d="${track}" stroke="#edca82" stroke-width="23"/><path d="${track}" stroke="#fff6bf" stroke-width="7" stroke-dasharray="8 18 2 6" opacity=".46"/>
   ${repeat(27,i=>`<ellipse cx="${230+23*i}" cy="${348+.81*i+7*Math.sin(i*11)}" fill="${i%2?'#ab8051':'#fff5ca'}" rx="${2+i%5}" ry="2" opacity=".6"/>`)}
   <g transform="translate(930 371) rotate(4)"><rect x="-45" y="-17" width="90" height="46" rx="10" fill="#39231488"/>
    ${repeat(9,i=>`<rect x="${-45+i*10}" y="${-17+Math.abs(4-i)*2}" width="10" height="34" fill="url(#l19wood)" stroke="#713e25" stroke-width="1.5"/>`)}
    <path d="M-44 22Q0 1 44 22" stroke="#5b321d" stroke-width="6"/><path d="M-44 20Q0 -1 44 20" stroke="#f2c486" stroke-width="3"/>
    ${repeat(5,i=>`<rect x="${i*22-47}" y="${7+Math.abs(i-2)*4}" width="7" height="15" rx="2" fill="url(#l19wood)" stroke="#743e20"/>`)}
   </g>
   ${[[924,206],[914,219],[973,256],[907,286],[903,295],[966,333],[866,444],[870,467],[949,497],[933,552],[881,563]].map(([x,y])=>`<use href="#l19rock" x="${x}" y="${y}"/>`).join('')}
   ${[[170,298,.74],[109,380,.81],[888,266,.78],[972,344,.8],[961,459,1.16],[73,478,1.38],[848,560,1.22],[944,575,1.45],[123,581,1.55]].map(([x,y,k])=>`<use href="#l19flower" transform="translate(${x} ${y}) scale(${k})"/>`).join('')}
  </g>`;
 const first=scene.querySelector(':scope>defs');
 first.insertAdjacentHTML('afterend',defs+stream);
 // The wheel is anchored to the axle of the mill in meadow14.webp.
 scene.querySelector('.fld-barn').insertAdjacentHTML('beforebegin',`<g class="l19mill fd-hit" tabindex="0" role="button" aria-label="물레방아에서 물길 잇기 열기">
   <title>물길 잇기</title>
   <ellipse cx="946" cy="137" rx="53" ry="57" fill="transparent"/>
   <g transform="translate(950 130) skewY(-6) scale(.83 1)" pointer-events="none">
    <g class="l19wheel">
     <circle r="39" fill="#663f2f6a" stroke="#4a3018" stroke-width="11"/>
     ${repeat(10,i=>`<g transform="rotate(${i*36})"><path d="M0 0V-40" stroke="#4f2917" stroke-width="7"/><path d="M-1 0V-40" stroke="#d89c5a" stroke-width="4"/><rect x="-6" y="-48" width="12" height="9" rx="2" fill="url(#l19wood)" stroke="#6a3d20"/></g>`)}
     <circle r="39" fill="none" stroke="url(#l19wood)" stroke-width="6"/><circle r="10" fill="#efc791" stroke="#653d20" stroke-width="4"/><circle r="4" fill="#543623"/>
    </g>
   </g>
   <path d="M974 142Q966 185 931 187M985 150Q981 173 950 193" fill="none" stroke="#ccfffb" stroke-width="6" opacity=".8" class="l19glints" stroke-dasharray="7 3 13 2"/>
   <rect class="l19mill-label" x="897" y="184" width="94" height="34" rx="16" fill="#134654" stroke="#ffedba" stroke-width="2"/>
   <text x="944" y="208" text-anchor="middle" font-size="22" font-weight="800" fill="#fffae4">물길</text>
 </g>`);
 for(const bed of scene.querySelectorAll('.fld-bed')){
   const core=bed.querySelector('.fld-rim');
   const pt=core?.getAttribute('points').split(' ');
   if(!pt?.length)continue;
   bed.insertAdjacentHTML('afterbegin',`<polygon points="${pt.join(' ')}" transform="translate(9 19)" fill="#372818" stroke="#453211" stroke-linejoin="round" stroke-width="11" opacity=".22"/>`);
   core.insertAdjacentHTML('beforebegin',`<polyline points="${pt[3]} ${pt[0]} ${pt[1]}" fill="none" stroke="#fff2b3" stroke-width="3.5" opacity=".67" stroke-linejoin="round"/><line x1="${pt[3].split(',')[0]}" y1="${pt[3].split(',')[1]}" x2="${pt[2].split(',')[0]}" y2="${pt[2].split(',')[1]}" stroke="#694023" stroke-width="4"/>`);
 }
}
function inspect(root,s,stage){
 const f=s.field;

 const group=node('div','l19tools');
 group.setAttribute('role','group');group.setAttribute('aria-label','들판에 표시할 정보');
 const note=node('div','l19live');note.setAttribute('role','status');
 const items=Array.from(stage.querySelectorAll('[data-field-tile]')).map(bed=>{
   const key=bed.dataset.fieldTile,[land,n]=key.split(':'),tile=f[land][+n];
   const cell=root.querySelector('[data-fld-cell="'+key+'"]');
   const tag=bed.lastElementChild;
   if(!tile?.crop||!cell||!tag?.querySelector('text'))return;
   const text=tag.querySelector('text'),fill=tag.querySelector('rect:nth-of-type(2)');
   const label=cell.querySelector('b'),meter=cell.querySelector('i'),aria=bed.getAttribute('aria-label');
   return {tile,cell,bed,text,fill,label,meter,aria,origin:text.textContent,action:label.textContent};
 }).filter(Boolean);
 const choose=mode=>{
   maps.set(f,mode);
   for(const b of group.children)b.setAttribute('aria-pressed',String(mode===b.dataset.measure));
   let weakest=101,which=null;
   const normal=mode==='task';
   for(const {tile,cell,bed,text,fill,label,meter,aria,origin,action} of items){
     const n=Math.round(Math.max(0,Math.min(100,tile[normal?'progress':mode]||0)));
     const tint=mode==='water'&&n<60&&tile.progress<100?'#963d1f':shade[mode];
     const info=modes[mode]+' '+n+'%';
     text.textContent=normal?origin:n+'%';
     fill?.setAttribute('fill',tint);
     label.textContent=normal?action:info;
     cell.style.setProperty('--ink19',tint);
     meter?.style.setProperty('--level',n+'%');
     for(const el of [bed,cell])el.setAttribute('aria-label',normal?aria:aria+' '+info);
     if(n<weakest){weakest=n;which=cell}
   }
   note.hidden=normal;
   note.replaceChildren();
   if(normal)return;
   if(!which){note.textContent='땅을 갈고 곡물을 심으면 '+modes[mode]+' 상태를 볼 수 있어요.';return}
   const [land,n]=which.dataset.fldCell.split(':');
   const low=button('l19direct','최저 '+modes[mode]+' '+weakest+'%　'+(land==='paddy'?'논':'밭')+' '+(+n+1)+'번 보기 →');
   low.onclick=()=>which.click();note.append(low);
 };
 for(const [m,name] of Object.entries(modes)){
   const b=button('l19mode',name);b.dataset.measure=m;
   b.style.setProperty('--ink19',shade[m]);
   b.onclick=()=>choose(m);group.append(b);
 }
 stage.after(group,note);
 choose(maps.get(f)||'task');
}
export function land(root,s){
 const tabs=root.querySelector('.fd-tabs');
 if(!tabs||tabs.classList.contains('l19tabs'))return;
 tabs.classList.add('l19tabs');
 tabs.querySelectorAll('.tab').forEach((tab,i)=>{
   const label=Array.from(tab.childNodes).find(n=>n.nodeType===3&&n.textContent.trim());
   if(!label)return;
   const long=label.textContent,short=['들판','준비','농기계','창고','항구','연구소'][i]||long;
   tab.title=long;tab.setAttribute('aria-label',tab.textContent.trim());
   label.replaceWith(node('span','l19long',long),node('span','l19short',short));
 });
 const stage=root.querySelector('.fld-stage'),scene=stage?.querySelector('.fld-valley');
 if(!scene||!s?.field)return;
 const h=root.querySelector('.page-heading'),desc=h?.querySelector('.page-desc');
 if(desc&&h){
   h.classList.add('l19heading');
   const help=button('l19help','들판 안내');
   const intro=node('div','l19intro');
   intro.id='land19how';intro.hidden=true;intro.append(desc);
   desc.append(' 물레방아를 눌러 물길을 잇거나 아래 눈금으로 곡물의 상태를 살펴보세요.');
   help.setAttribute('aria-controls',intro.id);help.setAttribute('aria-expanded','false');
   help.onclick=()=>{intro.hidden=!intro.hidden;help.setAttribute('aria-expanded',String(!intro.hidden))};
   h.append(help);h.after(intro);
   const tiles=s.field.paddy.concat(s.field.dry);
   const count=tiles.filter(t=>t?.crop).length;
   help.before(node('span','l19count','재배 중 '+count+' / '+tiles.length+'칸'));
 }
 landscape(scene,stage.querySelector('.fld-screen').dataset.season);
 const brook=root.querySelector('.brook-entry');
 scene.querySelector('.l19mill').onclick=()=>brook?.querySelector('[data-brook]')?.click();
 tabs.after(stage);
 inspect(root,s,stage);
 const rack=root.querySelector('.fld-rack'),todos=root.querySelector('.fd-todos'),jobs=root.querySelector('.fd-jobs');
 if(todos&&rack)rack.before(todos);
 if(jobs&&brook)jobs.after(brook);
}

