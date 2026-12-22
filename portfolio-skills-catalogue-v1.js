/* Groups read the existing project-to-skill taxonomy rather than a second project list.
   Project evidence and full skills list remain available in the catalogue. */
(() => {
  "use strict";
  const catalogue=document.getElementById("aj-skill-catalogue");
  if(!catalogue || typeof skillProjects==="undefined" || typeof skillNames==="undefined")return;
  const groupData=[
    {key:"ai",name:["AI & machine learning","الذكاء الاصطناعي وتعلّم الآلة"],hint:["Computer vision · ML · Model evaluation","الرؤية الحاسوبية · تعلّم الآلة · تقييم النماذج"],ids:[2,6],tags:[["Computer vision","الرؤية الحاسوبية"],["Machine learning","تعلّم الآلة"],["Deep learning","التعلّم العميق"],["Model evaluation","تقييم النماذج"]],prefer:["wheelchair-accessibility.html","garbage-classification.html"],icon:'<path d="M9 3a3 3 0 0 0-3 3 4 4 0 0 0-2 7 4 4 0 0 0 3 6 3 3 0 0 0 5 1V4a3 3 0 0 0-3-1Z"/><path d="M15 3a3 3 0 0 1 3 3 4 4 0 0 1 2 7 4 4 0 0 1-3 6 3 3 0 0 1-5 1V4a3 3 0 0 1 3-1Z"/><path d="M7 9h2v4m8-4h-2v4M7 16h2m8 0h-2"/>'},
    {key:"engineering",name:["Data engineering","هندسة البيانات"],hint:["Python · SQL · ETL · Data quality","Python · SQL · ETL · جودة البيانات"],ids:[0,1,3,5],tags:[["Python","Python"],["SQL","SQL"],["ETL workflows","مسارات ETL"],["Data preparation","معالجة البيانات"],["Data quality","جودة البيانات"]],prefer:["mansha.html","bishiri-hr-system.html"],icon:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>'},
    {key:"analytics",name:["Analytics & visualization","تحليل البيانات والتصور البصري"],hint:["Statistics · Tableau · Interactive dashboards","الإحصاء · Tableau · لوحات تفاعلية"],ids:[4,8],tags:[["Statistical analysis","التحليل الإحصائي"],["Data visualization","التصور البصري"],["Tableau","Tableau"],["Power BI","Power BI"],["Reporting","إعداد التقارير"]],prefer:["urban-pulse.html","student-depression.html"],icon:'<path d="M4 19V5m0 14h16M8 15l4-5 4 2 4-6"/><circle cx="8" cy="15" r=".7"/><circle cx="12" cy="10" r=".7"/><circle cx="16" cy="12" r=".7"/><circle cx="20" cy="6" r=".7"/>'},
    {key:"systems",name:["Systems & database design","تصميم الأنظمة وقواعد البيانات"],hint:["Data modelling · Relational design · UML","نمذجة البيانات · التصميم العلائقي · UML"],ids:[1,7],tags:[["Relational schemas","المخططات العلائقية"],["SQL","SQL"],["Database design","تصميم قواعد البيانات"],["UML","UML"],["System design","تصميم الأنظمة"]],prefer:["book-a-flight.html","safepath.html"],icon:'<rect x="8" y="3" width="8" height="5" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M12 8v4m-5.5 4v-4h11v4"/>'}
  ];
  const locale=()=>document.documentElement.lang==="ar"?1:0;
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
  const select=(pair)=>pair?.[locale()]||"";
  function caseLink(p,g){
    const index=typeof reviewIndexFor==="function"?reviewIndexFor(p):skillProjects.indexOf(p), a=el("a","aj-skill-case");
    a.href="projects/"+p.url+"?v=13";
    a.append(el("strong","",locale()?p.ar:p.en));
    const matched=g.ids.filter(i=>p.skills?.includes(i));
    const evidence=typeof skillApplied43!=="undefined" && skillApplied43[index]
      ? matched.map(i=>skillApplied43[index][i]).find(Boolean):null;
    const desc=select(evidence)||select(p.sub);
    if(desc)a.append(el("small","",desc));
    return a;
  }
  function render(){
    const open=new Set([...catalogue.querySelectorAll(".aj-skill-group[open]")].map(n=>n.dataset.group));
    const more=new Set([...catalogue.querySelectorAll(".aj-skill-more[open]")].map(n=>n.dataset.group));
    catalogue.replaceChildren();
    for(const g of groupData){
      const group=el("details","aj-skill-group");group.dataset.group=g.key;group.open=open.has(g.key);
      const summary=el("summary","aj-skill-summary");
      const icon=el("span","aj-skill-icon");icon.setAttribute("aria-hidden","true");icon.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+g.icon+'</svg>';
      const title=el("span","aj-skill-summary-text");title.append(el("strong","",select(g.name)),el("small","",select(g.hint)));
      const chevron=el("span","aj-skill-chevron");chevron.setAttribute("aria-hidden","true");
      summary.append(icon,title,chevron);
      const panel=el("div","aj-skill-content"), tags=el("ul","aj-skill-tags");
      g.tags.forEach(t=>tags.append(el("li","",select(t))));panel.append(tags);
      const relevant=skillProjects.filter(p=>p.url&&g.ids.some(i=>p.skills?.includes(i)));
      const rank=p=>g.prefer.includes(p.url)?g.prefer.indexOf(p.url):g.prefer.length;
      relevant.sort((a,b)=>rank(a)-rank(b));
      if(relevant.length){
        panel.append(el("h3","",locale()?"من أعمالي":"Selected work"));
        const featured=el("div","aj-skill-evidence");relevant.slice(0,2).forEach(p=>featured.append(caseLink(p,g)));panel.append(featured);
      }
      if(relevant.length>2){
        const rest=el("details","aj-skill-more");rest.dataset.group=g.key;rest.open=more.has(g.key);
        const label=locale()?"عرض بقية الأعمال المرتبطة":"View more related work";
        rest.append(el("summary","",label+" ("+(relevant.length-2)+")"));
        const list=el("div","aj-skill-evidence");relevant.slice(2).forEach(p=>list.append(caseLink(p,g)));rest.append(list);panel.append(rest);
      }
      group.append(summary,panel);catalogue.append(group);
    }
  }
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
