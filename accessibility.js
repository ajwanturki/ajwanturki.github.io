(() => {
'use strict';
const root=document.documentElement, key='portfolio-accessibility-v1';
const defaults={scale:1,contrast:false,spacing:false,motion:false,links:false,focus:false,readable:false};
let prefs={...defaults}; try {const saved=JSON.parse(localStorage.getItem(key)||'{}'); for(const k of Object.keys(defaults)) if(typeof saved[k]===typeof defaults[k]) prefs[k]=saved[k];}catch{} prefs.scale=[1,1.2,1.5,1.75,2].includes(prefs.scale)?prefs.scale:1;
const words={en:['Accessibility','Back to top','Close','Text size','Decrease text size','Increase text size','High contrast','Text spacing','Reduce motion','Underline links','Reset settings','Focus indicators','Readable font'],ar:['إمكانيّة الوصول','العودة إلى الأعلى','إغلاق','حجم النصّ','تصغير النصّ','تكبير النصّ','تباين مرتفع','تباعد النصوص','تقليل الحركة','إبراز الروابط','إعادة ضبط الإعدادات','إبراز التركيز','خط أوضح للقراءة']};
const el=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
const button=(cls)=>{const n=el('button',cls);n.type='button';return n;};
const toggle=button('a11y-fab a11y-open'), top=button('a11y-fab a11y-top');
toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" style="color:#9D2436" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="3.15" fill="currentColor" stroke="none"/><path d="M4 8l8 2 8-2M12 10v5m0 0-5 6m5-6 5 6"/></svg>';top.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>';top.hidden=true;
const panel=el('dialog','a11y-panel');panel.id='a11y-panel';panel.setAttribute('aria-labelledby','a11y-title');toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-haspopup','dialog');toggle.setAttribute('aria-expanded','false');
const head=el('header','a11y-head'), titleCopy=el('div','a11y-title-copy'), heading=el('h2');heading.id='a11y-title';
const a11yIntro=el('p','a11y-intro');a11yIntro.id='a11y-description';panel.setAttribute('aria-describedby',a11yIntro.id);
const close=button('a11y-close');close.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
titleCopy.append(heading,a11yIntro);head.append(titleCopy,close);
const content=el('div','a11y-content');
const sizeGroup=el('section','a11y-group'), sizeCard=el('div','a11y-group-card a11y-size-card');
const size=el('div','a11y-size'), sizeLabel=el('span'), sizeControls=el('div','a11y-size-controls'), minus=button(), plus=button(), output=el('output');
sizeLabel.id='a11y-size-label';sizeGroup.setAttribute('aria-labelledby',sizeLabel.id);minus.textContent='−';plus.textContent='+';output.setAttribute('aria-live','polite');
sizeControls.append(minus,output,plus);size.append(sizeLabel,sizeControls);sizeCard.append(size);
const scales=el('div','a11y-scale-grid');scales.setAttribute('role','group');scales.setAttribute('aria-labelledby',sizeLabel.id);
const scaleValues=[1,1.2,1.5,1.75,2];
const scaleButtons=scaleValues.map(v=>{const b=button('a11y-scale-button');b.addEventListener('click',()=>{prefs.scale=v;apply();});scales.append(b);return b;});
sizeCard.append(scales);sizeGroup.append(sizeCard);content.append(sizeGroup);
const checks={}, groups={};
const optionIndex={contrast:6,spacing:7,motion:8,links:9,focus:11,readable:12};
for(const [group,keys] of [['reading',['contrast','spacing','readable']],['navigation',['motion','links','focus']]]){
    const section=el('section','a11y-group'), label=el('h3','a11y-group-title'), card=el('div','a11y-group-card');label.id='a11y-group-'+group;
    section.setAttribute('aria-labelledby',label.id);groups[group]=label;section.append(label,card);
    for(const k of keys){
        const row=el('label','a11y-option'), copy=el('span','a11y-option-copy'), text=el('span'), input=el('input'), track=el('span','a11y-switch-track');
        input.type='checkbox';input.setAttribute('role','switch');track.setAttribute('aria-hidden','true');copy.append(text);
        let detail=null;if(k==='focus'){detail=el('small');detail.id='a11y-focus-help';input.setAttribute('aria-describedby',detail.id);copy.append(detail);}
        text.id='a11y-option-'+k;input.setAttribute('aria-labelledby',text.id);
        row.append(copy,input,track);card.append(row);checks[k]={text,input,detail};input.addEventListener('change',()=>{prefs[k]=input.checked;apply();});
    }
    content.append(section);
}
const footer=el('div','a11y-footer'), reset=button('a11y-reset');footer.append(reset);panel.append(head,content,footer);document.body.append(toggle,top,panel);
let sized=[];function resizeText(){for(const [n,v] of sized)n.style.fontSize=v;sized=[];if(prefs.scale===1)return;const nodes=[...document.querySelectorAll('body, body *')].filter(n=>n instanceof HTMLElement&&!n.closest('.a11y-panel,.a11y-fab')&&([...n.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())||n.matches('input,select,textarea,button')));const sizes=nodes.map(n=>parseFloat(getComputedStyle(n).fontSize));nodes.forEach((n,i)=>{if(Number.isFinite(sizes[i])){sized.push([n,n.style.fontSize]);n.style.fontSize=`${sizes[i]*prefs.scale}px`;}});}
function formatScale(value){return new Intl.NumberFormat(root.lang==='ar'?'ar-SA-u-nu-arab':'en-US-u-nu-latn',{style:'percent',maximumFractionDigits:0}).format(value);}
function translate(){
    const ar=root.lang==='ar',w=words[ar?'ar':'en'];
    [toggle,top,close,minus,plus].forEach((n,i)=>{const t=w[[0,1,2,4,5][i]];n.setAttribute('aria-label',t);n.title=t;});
    heading.textContent=w[0];a11yIntro.textContent=ar?'تخصيص طريقة العرض والقراءة':'Adjust how you view and read the site';sizeLabel.textContent=w[3];
    groups.reading.textContent=ar?'القراءة والعرض':'Reading & display';groups.navigation.textContent=ar?'التنقل والحركة':'Navigation & motion';
    Object.keys(checks).forEach(k=>checks[k].text.textContent=w[optionIndex[k]]);
    checks.focus.detail.textContent=ar?'تمييز العنصر أثناء التنقل بلوحة المفاتيح':'Highlight the focused item during keyboard navigation';
    reset.textContent=w[10];scaleButtons.forEach((b,i)=>b.textContent=formatScale(scaleValues[i]));updateSizeLabel();
}
function updateSizeLabel(){output.textContent=formatScale(prefs.scale);}
function apply(){for(const k of Object.keys(checks)){root.classList.toggle('a11y-'+k,prefs[k]);checks[k].input.checked=prefs[k];}root.classList.toggle('a11y-enlarged',prefs.scale>1);scaleButtons.forEach((b,i)=>{const active=[1,1.2,1.5,1.75,2][i]===prefs.scale;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});updateSizeLabel();minus.disabled=prefs.scale<=1;plus.disabled=prefs.scale>=2;resizeText();try{localStorage.setItem(key,JSON.stringify(prefs));}catch{}}
minus.onclick=()=>{prefs.scale=[1,1.2,1.5,1.75,2][Math.max(0,[1,1.2,1.5,1.75,2].indexOf(prefs.scale)-1)];apply();};plus.onclick=()=>{prefs.scale=[1,1.2,1.5,1.75,2][Math.min(4,[1,1.2,1.5,1.75,2].indexOf(prefs.scale)+1)];apply();};reset.onclick=()=>{prefs={...defaults};apply();};
// Native modal dialog keeps the controls above every sticky header and traps keyboard focus.
toggle.onclick=()=>{if(panel.open)return;panel.showModal();toggle.setAttribute('aria-expanded','true');close.focus({preventScroll:true});};
close.onclick=()=>panel.close();
panel.addEventListener('click',e=>{if(e.target!==panel)return;const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();});
panel.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus({preventScroll:true});});
const updateFooterClearance=()=>{const footer=document.querySelector('body > footer');if(!footer)return;const rect=footer.getBoundingClientRect();const overlap=Math.max(0,window.innerHeight-rect.top);const clearance=overlap>0?Math.min(window.innerHeight*.55,overlap+14):0;root.style.setProperty('--floating-footer-clearance',clearance+'px');};
const updateTop=()=>{top.hidden=window.scrollY<Math.min(500,window.innerHeight*.65);updateFooterClearance();};window.addEventListener('scroll',updateTop,{passive:true});top.onclick=()=>{const target=document.querySelector('main h1')||document.querySelector('main');if(target){if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}window.scrollTo({top:0,behavior:prefs.motion||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
let frame;const refresh=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{translate();resizeText();updateTop();});};window.addEventListener('resize',refresh);new MutationObserver(refresh).observe(root,{attributes:true,attributeFilter:['lang','dir']});translate();apply();updateTop();
})();

// Use the actual header height (including any device safe-area and enlarged text).
(() => {
 const header=document.querySelector('body > .site-header');
 if(!header)return;
 const measure=()=>document.documentElement.style.setProperty('--site-header-height',Math.ceil(header.getBoundingClientRect().height)+'px');
 measure();
 if('ResizeObserver' in window)new ResizeObserver(measure).observe(header);
 window.addEventListener('resize',measure,{passive:true});
 document.fonts?.ready.then(measure);
})();

/* AJWAN-MOBILE-CV-FINAL-2026: hide floating controls while project links are on screen. */
(() => {
  const nav = document.querySelector('.project-navigation');
  if (!nav) return;
  const root = document.documentElement;
  const update = () => {
    const r = nav.getBoundingClientRect();
    root.classList.toggle('ajwan-project-nav-visible', r.bottom > 0 && r.top < window.innerHeight);
  };
  window.addEventListener('scroll', update, { passive:true });
  window.addEventListener('resize', update, { passive:true });
  update();
})();
