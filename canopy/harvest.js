// The field still owns its action buttons and state. Add the diorama after rendering.
const node=(tag,cls,text)=>{
 const n=document.createElement(tag);
 n.className=cls;
 if(text)n.textContent=text;
 return n;
};
const plain=s=>s.replace(/^\s*\p{Extended_Pictographic}\uFE0F?\s*/u,'').replaceAll(' · ',' / ');
function typeOf(el,title){
 const has=s=>el.querySelector(s);
 if(has('.pt-shop'))return ['port','항구 상점'];
 if(has('.fm-cmp')||title==='농기계 값이 내렸어요')return ['workshop','농기계 정비소'];
 if(has('.fd-kinds')||title==='땅 넓히기')return ['land','개간할 땅'];
 if(has('.lb-lab,.lb-name,:scope>.lb-card.test,:scope>.fd-pick'))return ['lab','육종 연구소'];
 if(has('.fd-modal')){
   if(has('.fd-care'))return has('[data-action="field-harvest"]')?['ripe','수확하기']:['growth','곡물 돌봄'];
   if(has('.fd-pick'))return ['seed','곡물 심기'];
   return ['soil','땅 돌보기'];
 }
}
function seedGrid(grid,{crop,variant,portrait}){
 const choices=Array.from(grid.querySelectorAll('button'));
 const available=choices.filter(b=>!b.disabled);
 if(!choices.length)return;
 for(const b of choices){
   const lab=b.dataset.action==='lab-crop';
   const sample=crop[variant(b.dataset.id)?.crop];
   const art=b.querySelector('.fd-ico');
   const pic=node('span','fh-specimen');
   pic.setAttribute('aria-hidden','true');
   if(sample&&portrait){
     // Keep the harvest still life in the foreground over the rooted mature plant.
     pic.innerHTML=portrait(sample,100).replace('fd-ico grain-portrait','fh-grown');
   }
   if(art)pic.append(art);
   const label=node('span','fh-choice');
   label.append(...b.childNodes);
   if(label.querySelector('b'))label.querySelector('b').textContent=plain(label.querySelector('b').textContent);
   for(const s of label.querySelectorAll('small'))s.textContent=plain(s.textContent);
   if(!lab&&sample)label.append(node('span','fh-days','기본 '+sample.days+'일'));
   b.append(pic,label,node('span','fh-choose',b.disabled?lab?'품종 부족':'씨앗 없음':lab?'부모 고르기':b.dataset.action==='field-plant'?'여기에 심기':'여러 칸에 심기'));
 }
 const summary=node('div','fh-count');
 summary.append(node('strong','','선택 가능 '+available.length+'종'),node('span','','전체 '+choices.length+'종'));
 if(choices.length>3&&available.length>0&&available.length<choices.length){
   const toggle=node('button','fh-filter','선택 가능만');
   toggle.type='button';
   toggle.setAttribute('aria-pressed','false');
   toggle.onclick=()=>{
     const only=toggle.getAttribute('aria-pressed')!=='true';
     toggle.textContent=only?'전체 보기':'선택 가능만';
     toggle.setAttribute('aria-pressed',String(only));
     for(const b of choices)b.hidden=only&&b.disabled;
   };
   summary.append(toggle);
 }
 grid.before(summary);
}
export function fieldPopup(root,ctx){
 const dialog=root.querySelector('.modal-wrap');
 if(!dialog||dialog.classList.contains('field18'))return;
 const top=dialog.querySelector(':scope>.modal-top'),h=top?.querySelector('h2');
 if(!h)return;
 const text=plain(h.textContent);
 const type=typeOf(dialog,text);
 if(!type)return;
 const [mode,tag]=type;
 dialog.classList.add('field18','fh-'+mode);
 const header=node('div','fh-heading');
 h.textContent=text;
 header.append(node('div','fh-label','들판　/　'+tag),h);
 const prop=node('span','fh-prop');prop.setAttribute('aria-hidden','true');
 top.prepend(header,prop);
 const body=node('div','fh-content');
 const actions=dialog.querySelector(':scope>.modal-actions');
 const sub=dialog.querySelector(':scope>.modal-sub');
 if(sub){
   if(mode==='land'&&sub.textContent.startsWith('🍃')){
     const balance=sub.textContent.match(/지금 가진 돈 .+$/)?.[0]||'';
     sub.textContent='잎이 많을수록 자연 부담과 개간 비용이 커요. 수확하거나 땅을 고르면 땅심이 올라요. '+balance;
   }else sub.textContent=plain(sub.textContent).replaceAll('·',' / ');
 }
 for(const n of Array.from(dialog.children))if(n!==top&&n!==actions)body.append(n);
 top.after(body);
 const pick=body.querySelector('.fd-pick');
 if(pick)seedGrid(pick,ctx);
 if(mode==='lab'){
   const box=body.querySelector('.lb-pick');
   if(box)for(const button of box.querySelectorAll('button')){
     button.setAttribute('aria-pressed',String(button.classList.contains('on')));
     const id=button.dataset.id,p=ctx.crop[ctx.variant(id)?.crop];
     if(p)button.insertAdjacentHTML('afterbegin',ctx.portrait(p,100).replace('fd-ico grain-portrait','fh-parent'));
   }
   const input=body.querySelector('#varName');
   if(input)input.setAttribute('aria-label','새 품종 이름');
 }
 const risk=body.querySelector('.pest-box:not(.sick) .pb-table');
 if(risk){
   const wrap=node('details','fh-risk');
   risk.before(wrap);
   wrap.append(node('summary','','발생 요인 보기'),risk);
 }
 const machine=body.querySelector('.fm-cmp');
 if(machine)machine.querySelectorAll(':scope>div').forEach((n,i)=>n.prepend(node('b','fh-step',i?(text.includes('Lv.')?'개량 후':'구입 후'):'현재')));
 const empty=body.querySelector('.fd-soilbox');
 if(empty&&mode==='soil'){
   const slab=node('div','fh-bed');
   slab.setAttribute('aria-hidden','true');
   const pond=body.querySelector('[data-action="field-till"]')?.dataset.land==='paddy';
   if(pond)slab.classList.add('fh-water');
   slab.innerHTML='<span></span><i></i>';
   empty.before(slab);
 }
}
