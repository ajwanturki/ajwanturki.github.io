(() => {
'use strict';
const root=document.documentElement, key='portfolio-accessibility-v1';
const defaults={scale:1,contrast:false,spacing:false,motion:false,links:false,focus:false,readable:false};
let prefs={...defaults}; try {const saved=JSON.parse(localStorage.getItem(key)||'{}'); for(const k of Object.keys(defaults)) if(typeof saved[k]===typeof defaults[k]) prefs[k]=saved[k];}catch{} prefs.scale=[1,1.2,1.5,1.75,2].includes(prefs.scale)?prefs.scale:1;
const words={en:['Accessibility','Back to top','Close','Text size','Decrease text size','Increase text size','High contrast','Text spacing','Reduce motion','Underline links','Reset settings','Focus indicators','Readable font'],ar:['إمكانيّة الوصول','العودة إلى الأعلى','إغلاق','حجم النصّ','تصغير النصّ','تكبير النصّ','تباين مرتفع','تباعد النصوص','تقليل الحركة','إبراز الروابط','إعادة ضبط الإعدادات','إبراز التركيز','خط أوضح للقراءة']};
const el=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n;};
const button=(cls)=>{const n=el('button',cls);n.type='button';return n;};
const toggle=button('a11y-fab a11y-open'), top=button('a11y-fab a11y-top');
toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="4" r="2"/><path d="M4 8l8 2 8-2M12 10v5m0 0-5 6m5-6 5 6"/></svg>';top.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>';top.hidden=true;
const panel=el('dialog','a11y-panel');panel.id='a11y-panel';panel.setAttribute('aria-labelledby','a11y-title');toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-haspopup','dialog');toggle.setAttribute('aria-expanded','false');
const head=el('div','a11y-head'), heading=el('h2');heading.id='a11y-title';const close=button('a11y-close');close.textContent='×';head.append(heading,close);panel.append(head);
const size=el('div','a11y-size'), sizeLabel=el('span'), minus=button(), plus=button(), output=el('output');minus.textContent='−';plus.textContent='+';output.setAttribute('aria-live','polite');size.append(sizeLabel,minus,output,plus);panel.append(size);
const scales=el('div','a11y-scale-grid');
const scaleButtons=[1,1.2,1.5,1.75,2].map(v=>{const b=button('a11y-scale-button');b.textContent=Math.round(v*100)+'%';b.addEventListener('click',()=>{prefs.scale=v;apply();});scales.append(b);return b;});
size.after(scales);const a11yIntro=el('p','a11y-intro');head.after(a11yIntro);
const checks={};for(const k of ['contrast','spacing','motion','links','focus','readable']){const label=el('label','a11y-option'), text=el('span'), input=el('input');input.type='checkbox';label.append(text,input);panel.append(label);checks[k]={text,input};input.addEventListener('change',()=>{prefs[k]=input.checked;apply();});}
const reset=button('a11y-reset');panel.append(reset);document.body.append(toggle,top,panel);
let sized=[];function resizeText(){for(const [n,v] of sized)n.style.fontSize=v;sized=[];if(prefs.scale===1)return;const nodes=[...document.querySelectorAll('body, body *')].filter(n=>n instanceof HTMLElement&&!n.closest('.a11y-panel,.a11y-fab')&&([...n.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())||n.matches('input,select,textarea,button')));const sizes=nodes.map(n=>parseFloat(getComputedStyle(n).fontSize));nodes.forEach((n,i)=>{if(Number.isFinite(sizes[i])){sized.push([n,n.style.fontSize]);n.style.fontSize=`${sizes[i]*prefs.scale}px`;}});}
function translate(){const w=words[root.lang==='ar'?'ar':'en'];[toggle,top,close,minus,plus].forEach((n,i)=>{const t=w[[0,1,2,4,5][i]];n.setAttribute('aria-label',t);n.title=t;});heading.textContent=w[0];a11yIntro.textContent=root.lang==='ar'?'تجربة قراءة تناسب احتياجاتك':'Reading preferences that work for you';sizeLabel.textContent=w[3];Object.keys(checks).forEach((k,i)=>checks[k].text.textContent=(i<4?w[6+i]:w[i===4?11:12]));reset.textContent=w[10];updateSizeLabel();}
function updateSizeLabel(){output.textContent=new Intl.NumberFormat(root.lang==='ar'?'ar-SA-u-nu-arab':'en-US-u-nu-latn',{style:'percent',maximumFractionDigits:0}).format(prefs.scale);}
function apply(){for(const k of Object.keys(checks)){root.classList.toggle('a11y-'+k,prefs[k]);checks[k].input.checked=prefs[k];}root.classList.toggle('a11y-enlarged',prefs.scale>1);scaleButtons.forEach((b,i)=>{const active=[1,1.2,1.5,1.75,2][i]===prefs.scale;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});updateSizeLabel();minus.disabled=prefs.scale<=1;plus.disabled=prefs.scale>=2;resizeText();try{localStorage.setItem(key,JSON.stringify(prefs));}catch{}}
minus.onclick=()=>{prefs.scale=[1,1.2,1.5,1.75,2][Math.max(0,[1,1.2,1.5,1.75,2].indexOf(prefs.scale)-1)];apply();};plus.onclick=()=>{prefs.scale=[1,1.2,1.5,1.75,2][Math.min(4,[1,1.2,1.5,1.75,2].indexOf(prefs.scale)+1)];apply();};reset.onclick=()=>{prefs={...defaults};apply();};
toggle.onclick=()=>{panel.show();toggle.setAttribute('aria-expanded','true');close.focus();};close.onclick=()=>panel.close();panel.addEventListener('click',e=>{if(e.target===panel)panel.close();});document.addEventListener('pointerdown',e=>{if(!panel.open)return;if(!panel.contains(e.target))panel.close();},{capture:true});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.open)panel.close();});panel.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus();});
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
