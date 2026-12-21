(() => {
 const root=document.documentElement;
 const mobile=matchMedia('(max-width:730px)');
 const lab=document.getElementById('lab'), toggle=document.getElementById('labCollapse'), panel=document.getElementById('labExperiments');
 const fill=document.querySelector('.home-reading-progress span');
 const nav=document.querySelector('.site-header .nav'), access=document.querySelector('.a11y-open');
 let pending=false;
 function updateProgress(){pending=false;const h=root.scrollHeight-window.innerHeight;fill.style.width=(h>0?Math.max(0,Math.min(100,window.scrollY/h*100)):0)+'%';}
 function schedule(){if(!pending){pending=true;requestAnimationFrame(updateProgress);}}
 function label(){const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-label',root.lang==='ar'?(open?'طيّ المختبر':'فتح المختبر'):(open?'Collapse the lab':'Open the lab'));}
 function setExpanded(open){panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open));lab.classList.toggle('lab-closed',!open);label();schedule();}
 toggle.addEventListener('click',()=>{setExpanded(panel.hidden);});
 function layout(){if(access){if(mobile.matches)nav.append(access);else document.body.append(access);}schedule();}
 if(mobile.addEventListener)mobile.addEventListener('change',layout);else mobile.addListener(layout);
 new MutationObserver(()=>{label();schedule()}).observe(root,{attributes:true,attributeFilter:['lang','dir']});
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('load',schedule);
 setExpanded(false);
 layout();
})();
