// Present the existing values, controls and renderings without mutating a plot.
const paths={
  water:'M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0C19 11 14 6 12 2ZM8.5 15q0 3 3 3.5',
  leaf:'M5 17Q1 5 21 3Q19 21 7 19M3 22l12-13M10 14v-4m0 4h4',
  heart:'M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3a5.5 5.5 0 0 1 10 3c0 6-7 10-10 13ZM5 12h4l2-3 2 6 2-3h4',
  basket:'M2 10h20M3 10l2 10h14l2-10M6 10l4-7m8 7-4-7M9 14v3m6-3v3',
  album:'M3 5Q7 3 12 6Q17 3 21 5v15q-5-2-9 0-4-2-9 0ZM12 6v14M6 9h3m6 0h3M6 13h3m6 0h3',
  pot:'M3 10h18v4H3zM5 14l2 7h10l2-7M12 10Q11 2 19 2Q18 9 12 9M12 10Q11 4 5 4Q5 9 12 9',
  feed:'M6 5h12l-2 4q5 5 4 12H4q-1-7 4-12ZM8 9h8M10 14h4m-2-2v4'
};
const icon=key=>'<svg aria-hidden="true" class="pt-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>';
function box(tag,cls,txt){
  const el=document.createElement(tag);
  el.className=cls;
  if(txt)el.textContent=txt;
  return el;
}
export function potDetails(root){
  const panel=root.querySelector('.glass-pot');
  if(!panel)return;
  const q=sel=>panel.querySelector(sel);
  const stage=q('.care-modal'),area=q('.care-art[data-root-plot]');
  if(!area||!stage||panel.classList.contains('pot-detail'))return;
  panel.classList.add('pot-detail');
  const progress=q('.sel-progress'),ready=!!q('[data-action="harvest"]');
  panel.classList.toggle('pt-ready',ready);
  const header=box('header','pt-head'), body=box('div','pt-scroll');
  const top=q('.modal-top'),sub=q('.modal-sub'), meta=sub.textContent.split(' · ');
  const marker=box('div','pt-slot',meta.pop());
  marker.insertAdjacentHTML('afterbegin',icon('pot'));
  sub.textContent=meta.join(' / ').replace(/^\S+\s+/,'');
  top.prepend(marker);
  const frond='<path d="M2 0Q7-12 27-6Q21 2 2 0Z" fill="currentColor" fill-opacity=".32"/><path d="M0 1Q10-3 27-6"/>';
  header.innerHTML='<svg class="pt-spray" viewBox="0 0 118 90" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".8"><path d="M122 96Q82 76 52 43T-2 18M69 62Q62 47 66 18M97 82Q85 55 106 36M57 50Q35 44 15 52"/>'+
    [[6,19,55],[17,23,12],[29,26,-31],[41,33,-47],[63,49,-105],[65,36,-62],[65,24,-102],[27,49,141],[38,47,73],[52,49,39],[74,66,162],[80,70,49],[94,71,-99],[97,53,-35],[103,40,-99]]
       .map(([x,y,a])=>'<g transform="translate('+x+' '+y+') rotate('+a+')">'+frond+'</g>').join('')+'</svg>';
  header.append(top,sub);
  const actions=[...panel.querySelectorAll(':scope > .modal-actions')];
  const [main,other]=actions;
  main.classList.add('pt-main');
  other.classList.add('pt-minor');
  const danger=q('.pest-box'),table=q('.pb-table'),hint=q('.care-hint');
  const note=q('.glass-notice'),album=q('.album')||q('.album-empty');
  if(table){
    const details=box('details','pt-risk'),summary=box('summary','');
    summary.append(danger.querySelector('b'));
    details.append(summary,table);
    details.open=!!danger.querySelector('button');
    danger.prepend(details);
  }
  const pct=progress.firstChild.textContent.trim();
  const caption=progress.querySelector('span');
  const ring=box('b','pt-ring',pct);
  ring.style.setProperty('--growth',pct);
  const info=box('div','pt-stage',ready?'수확 가능':'현재 성장률');
  info.append(caption);
  progress.replaceChildren(ring,info);
  panel.querySelectorAll('.care-label').forEach((label,i)=>{
    label.textContent=['수분','영양','건강'][i];
    label.insertAdjacentHTML('afterbegin',icon(['water','leaf','heart'][i]));
  });
  hint.firstChild.textContent=hint.firstChild.textContent.replace('💡 ','');
  hint.insertAdjacentHTML('afterbegin',icon('leaf'));
  if(note)note.setAttribute('role','status');
  const albumLabel=album.querySelector('.album-title')||album;
  albumLabel.textContent=albumLabel.textContent.replace('📷 ','').replace(' — ','　');
  albumLabel.insertAdjacentHTML('afterbegin',icon('album'));
  const labels={water:'water',fertilize:'feed',harvest:'basket'};
  for(const button of main.querySelectorAll('button')){
    const key=labels[button.dataset.action];
    if(!key)continue;
    button.textContent=button.textContent.replace(/^\S+\s+/,'');
    button.insertAdjacentHTML('afterbegin',icon(key));
  }
  body.append(stage);
  if(note)body.append(note);
  if(danger?.querySelector('button'))body.append(danger,hint);
  else {
    body.append(hint);
    if(danger)body.append(danger);
  }
  body.append(album,other);
  panel.replaceChildren(header,body,main);
}
