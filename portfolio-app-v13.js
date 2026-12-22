const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang=(()=>{try{return localStorage.getItem('portfolio-language')==='ar'?'ar':'en'}catch{return 'en'}})(), filter=0, lab=0, skill=0, stage=0, axis=0, weight=50, threshold=70, exp=0;
const tr=(a,b)=>lang==='ar'?b:a;
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const button=(text,active,i,attr='data-idx')=>'<button class="chip" '+attr+'="'+i+'" aria-pressed="'+active+'">'+safe(text)+'</button>';
const projects=[
{en:'MUHAYYA',ar:'مُهيَّأ',sub:['AI-Assisted Wheelchair Accessibility Assessment','نظام ذكي لتقييم تهيئة المنشآت لمستخدمي الكراسي المتحرّكة'],kind:['Graduation project · Computer vision · AI','مشروع التخرّج · الرؤية الحاسوبية · الذكاء الاصطناعي'],desc:['A research-driven AI-assisted decision-support system for preliminary wheelchair accessibility assessment, guided by Saudi universal accessibility standards.','مشروع بحثي لتطوير نظام ذكي يدعم تقييم مدى تهيئة المنشآت لمستخدمي الكراسي المتحركة وفق معايير الوصول الشامل.'],tech:[['Computer vision and image analysis','Standards-based rule evaluation','Weighted decision support'],['الرؤية الحاسوبية وتحليل الصور','تقييم قائم على المعايير','دعم القرار بالأوزان']],url:'wheelchair-accessibility.html',cat:[1],skills:[0,2,6],experiment:1},
{en:'Urban Pulse',ar:'نبض المدن',sub:['An Interactive Atlas of Saudi Arabia','أطلس تفاعلي للمملكة العربية السعودية'],kind:['Independent project · Geospatial analytics','مشروع مستقلّ · التحليل المكاني'],desc:['A bilingual atlas connecting demographic and regional indicators to geographic context through interactive maps, charts and documented data.','أطلس ثنائي اللغة يربط المؤشرات السكانية والإقليمية بسياقها الجغرافي عبر الخرائط والرسوم والبيانات الموثقة.'],tech:[['Regional data exploration','Interactive mapping and visualization','Comparative analysis'],['استكشاف البيانات الإقليمية','الخرائط التفاعلية والتمثيل البصري','التحليل المقارن']],url:'urban-pulse.html',cat:[2],skills:[0,4],experiment:3},
{en:'Mansha',ar:'مَنشأ',sub:['Food Product Data and Origin Exploration','استكشاف بيانات المنتجات الغذائية ومنشئها'],kind:['Independent project · Data quality · OCR','مشروع مستقلّ · جودة البيانات · التعرّف الضوئي'],desc:['A bilingual platform for exploring product data, origin evidence and ingredient information, supported by a documented data-quality audit and OCR experiments.','منصة ثنائية اللغة لاستكشاف بيانات المنتجات وأدلة المنشأ والمكونات، تستند إلى تدقيق جودة البيانات وتجارب التعرّف الضوئي.'],tech:[['Data quality auditing','Product origin evidence','OCR experimentation'],['تدقيق جودة البيانات','أدلة منشأ المنتجات','تجارب التعرّف الضوئي']],url:'mansha.html',cat:[3],skills:[0,5],experiment:0},
{en:'Hospital HR System',ar:'منظومة الموارد البشرية',sub:['Human Resources Data Engineering','هندسة بيانات الموارد البشرية'],kind:['Cooperative training · Data engineering · HR analytics','التدريب التعاوني · هندسة البيانات · تحليل الموارد البشرية'],desc:['An integrated HR data management system connecting employee records, attendance, salaries and performance through relational databases, ETL and analytics.','منظومة لإدارة بيانات الموارد البشرية تربط سجلات الموظفين والحضور والرواتب والأداء عبر قواعد البيانات ومعالجة البيانات والتحليل.'],tech:[['Relational database modelling','ETL, cleaning and validation','Operational dashboards'],['نمذجة قواعد البيانات العلائقية','استخراج البيانات ومعالجتها والتحقق منها','لوحات المعلومات التشغيلية']],url:'bishiri-hr-system.html',cat:[3],skills:[1,3,4,5],experiment:0}];
const skillNames=[['Python','Python'],['SQL','SQL'],['Computer vision','الرؤية الحاسوبية'],['Data preparation','معالجة البيانات'],['Visualization','التمثيل البصري'],['Data quality','جودة البيانات'],['Machine learning','تعلّم الآلة'],['Systems design','تصميم الأنظمة'],['Data analysis','تحليل البيانات']];
const skillProjects=[...projects,
{en:'SafePath',ar:'مَأْمَن',sub:['Intelligent emergency guidance','نظام ذكي للتنبيه والإرشاد في الطوارئ'],url:'safepath.html',skills:[7]},
{en:'ReVision',ar:'أَثَر',sub:['Waste image classification','تصنيف صور النفايات'],url:'garbage-classification.html',skills:[2,6]},
{en:'Student Mental Health Analytics',ar:'اتّزان',sub:['Statistical and machine learning analysis','تحليل إحصائي وتعلّم الآلة'],url:'student-depression.html',skills:[6,8,4]},
{en:'Book a Flight',ar:'حجز الرحلات',sub:['Relational database design','تصميم قاعدة بيانات علائقية'],url:'book-a-flight.html',skills:[1,7]},
{en:'Beyond Grades',ar:'سِياق',sub:['Student habits and academic performance','تحليل عادات الطلبة والأداء الأكاديمي'],url:'student-habits-performance.html',skills:[4,8]}];
// Verified against the case descriptions, distinguishing general preparation from ETL.
// Existing language claims are retained; additional implementation languages are not inferred.
const reviewedSkills = [
 [0,2,3,5,6,7,8],     // MUHAYYA: research scope and work in progress
 [0,3,4,5,8],         // Urban Pulse: source preparation, normalization, map and time analysis
 [0,1,2,3,4,5,7,8],   // Mansha: Python/SQLite/OCR, pipeline, quality, interface and audit
 [1,3,4,5,7,8],       // HR: relational records, ETL, validation and dashboards
 [7],                 // SafePath: design and sensor workflows, not implemented analytics
 [2,3,4,5,6,8],       // ReVision: image preparation, quality, CNN, plots and evaluation
 [3,4,6,8],           // Ettizan: standardization, statistical analysis and model evaluation
 [1,7],               // Flight: relational model and SQL, not ETL
 [4,8]                // Siyaq: Tableau and analysis; no documented cleaning workflow
];
skillProjects.forEach((project,index)=>project.skills=reviewedSkills[index]);

const title=p=>tr(p.en,p.ar);
const names=[['All work','جميع الأعمال'],['AI & ML','الذكاء الاصطناعي'],['Analytics','التحليل'],['Data engineering','هندسة البيانات']];
const labs=[{name:['Data transformation','تحويل البيانات'],sub:['Cleaning & ETL','التنظيف والمعالجة']},{name:['Decision models','نماذج القرار'],sub:['Weighted criteria','المعايير الموزونة']},{name:['Model confidence','ثقة النموذج'],sub:['Thresholds','حدود الثقة']},{name:['Visual integrity','نزاهة التمثيل البصري'],sub:['Chart interpretation','تفسير الرسوم']},{name:['Portfolio query','استعلام الأعمال'],sub:['Relational thinking','التفكير العلائقي']}];
function renderScatter(){
 const n=Number($('#noise').value);
 const pts=Array.from({length:34},(_,i)=>{const x=42+i*9.2,y=145-i*3.45+(Math.sin(i*2.73)*22+Math.cos(i*1.37)*14)*n/48;return '<circle cx="'+x+'" cy="'+Math.max(14,Math.min(155,y))+'" r="3.05" fill="#263245" opacity=".76"/>'}).join('');
 $('#scatter').innerHTML='<svg viewBox="0 0 370 195" role="img" aria-label="'+tr('Illustrative scatterplot of study hours and scores','رسم يوضّح العلاقة الافتراضية بين ساعات المذاكرة والدرجات')+'">'+[15,85,155].map((y,i)=>'<path d="M40 '+y+'H352" stroke="#e7e9ec"/><text x="32" y="'+(y+3)+'" text-anchor="end" fill="#68717e" font-size="10">'+[100,50,0][i]+'</text>').join('')+'<path d="M40 15V155H352" fill="none" stroke="#acb0b7"/><path d="M42 145L346 31" fill="none" stroke="#9d2436" stroke-width="1.6" stroke-dasharray="5 4"/>'+pts+[0,5,10].map((v,i)=>'<text x="'+(42+i*152)+'" y="169" text-anchor="middle" fill="#68717e" font-size="10">'+v+'</text>').join('')+'<text x="195" y="188" text-anchor="middle" fill="#5f6672" font-size="12">'+tr('Study hours','ساعات المذاكرة')+'</text></svg>';
 $('#noiseOut').textContent=n+'%';
 $('#signalInsight').textContent=n>65?tr('The dots are widely scattered, so the overall pattern is harder to see.','النقاط متباعدة؛ لذلك يصعب ملاحظة العلاقة العامة.'):n>30?tr('The dots vary, but the dashed line reveals the overall upward pattern.','رغم تفاوت الدرجات، يوضّح الخط المتقطّع اتجاهها العام نحو الارتفاع.'):tr('With less variation, the upward pattern becomes clearer. A relationship is not proof of causation.','مع انخفاض التفاوت، يظهر الاتجاه الصاعد بوضوح. وجود علاقة لا يعني بالضرورة وجود سبب مباشر.');
}
function projectVisual(i){
const navy='#1e2939',red='#9d2436',line='#cdd2d9',muted='#606a77';
const t=(en,ar)=>safe(tr(en,ar));
let inner='',label='';
if(i===0){
 label=t('Assessment workflow · conceptual','مسار التقييم · توضيحي');
 const nodes=[[8,t('Image','الصورة')],[113,t('AI analysis','التحليل الذكي')],[218,t('Assessment','التقييم')]];
 inner='<path class="flow-track" d="M100 51H113M205 51H218" stroke="'+line+'" stroke-width="2" fill="none"/><path class="flow-segment flow-segment--1" d="M100 51H113" stroke="'+red+'" stroke-width="2.8" fill="none"/><path class="flow-segment flow-segment--2" d="M205 51H218" stroke="'+red+'" stroke-width="2.8" fill="none"/>'+nodes.map(([x,text],j)=>'<g class="visual-node" style="--delay:'+j*140+'ms"><rect x="'+x+'" y="31" width="92" height="40" rx="2" fill="'+(j===2?navy:'#fff')+'" stroke="'+(j===2?navy:line)+'"/><text x="'+(x+46)+'" y="55" text-anchor="middle" font-size="11.5" font-weight="500" fill="'+(j===2?'white':navy)+'">'+text+'</text></g>').join('')+'<path class="flow-dotted-return" d="M159 31V15H264V31" stroke="'+line+'" fill="none" stroke-dasharray="3 3"/><path class="flow-dotted-tracer" pathLength="100" d="M159 31V15H264V31" stroke="'+red+'" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 14"/>';
}else if(i===1){
 label=t('Regional comparison · illustrative','مقارنة إقليمية · توضيحية');
 inner=[21,45,69,92].map(y=>'<path d="M12 '+y+'H308" stroke="#dfe3e8"/>').join('')+[38,57,45,72,62,79,54,67].map((v,j)=>'<rect class="data-bar" style="--delay:'+j*75+'ms" x="'+(22+j*36)+'" y="'+(92-v)+'" height="'+v+'" width="18" rx="1" fill="'+(j===5?red:navy)+'" opacity="'+(j===5?1:.72)+'"/>').join('');
}else if(i===2){
 label=t('Quality audit · illustrative','تدقيق جودة البيانات · توضيحي');
 const rows=[[t('Origin','المنشأ'),t('Valid','صالح'),true],[t('Ingredients','المكونات'),t('Missing','ناقص'),false],[t('Barcode','الباركود'),t('Valid','صالح'),true]];
 inner=rows.map((r,j)=>'<g class="visual-node" style="--delay:'+j*120+'ms"><rect x="6" y="'+(7+j*30)+'" width="308" height="25" fill="'+(r[2]?'#fff':'#f8ecee')+'" stroke="'+(r[2]?'#e1e4e8':'#e9cdd2')+'"/><text x="16" y="'+(24+j*30)+'" font-size="11" fill="'+navy+'">'+r[0]+'</text><rect x="140" y="'+(16+j*30)+'" width="'+(r[2]?92:42)+'" height="6" fill="'+(r[2]?'#a6aebb':red)+'"/><text x="301" y="'+(24+j*30)+'" text-anchor="end" font-size="11" fill="'+(r[2]?muted:red)+'">'+r[1]+'</text></g>').join('');
}else{
 label=t('Data relationships · conceptual','علاقات البيانات · توضيحية');
 inner='<path class="flow-track" d="M112 50H157V19H191 M157 50H191 M157 50V81H191" stroke="'+line+'" stroke-width="1.5" fill="none"/><path class="flow-branch flow-branch--1" d="M112 50H157V19H191" stroke="'+red+'" stroke-width="2.2" fill="none"/><path class="flow-branch flow-branch--2" d="M112 50H191" stroke="'+red+'" stroke-width="2.2" fill="none"/><path class="flow-branch flow-branch--3" d="M112 50H157V81H191" stroke="'+red+'" stroke-width="2.2" fill="none"/><path class="hr-flow-glint hr-flow-glint--1" pathLength="100" d="M112 50H157V19H191" fill="none"/><path class="hr-flow-glint hr-flow-glint--2" pathLength="100" d="M112 50H191" fill="none"/><path class="hr-flow-glint hr-flow-glint--3" pathLength="100" d="M112 50H157V81H191" fill="none"/><rect x="8" y="32" width="104" height="36" rx="2" fill="'+navy+'"/><text x="60" y="54" fill="white" font-size="11" text-anchor="middle">'+t('Employees','الموظفون')+'</text>'+[[t('Attendance','الحضور'),6],[t('Salaries','الرواتب'),37],[t('Performance','الأداء'),68]].map(([n,y],j)=>'<g class="visual-node" style="--delay:'+j*120+'ms"><rect x="191" y="'+y+'" width="121" height="25" rx="2" fill="white" stroke="'+line+'"/><text x="251" y="'+(y+16)+'" font-size="11" fill="'+navy+'" text-anchor="middle">'+n+'</text></g>').join('');
}
return '<figure class="project-visual project-visual--'+i+'"><svg viewBox="0 0 320 100" role="img" aria-label="'+label+'">'+inner+'</svg><figcaption>'+label+'</figcaption></figure>';
}
function renderWork(){
const short=[['A research-driven AI-assisted system for preliminary wheelchair accessibility assessment in Saudi public facilities.','نظام ذكي يدعم التقييم المبدئي لتهيئة المنشآت العامة في المملكة لمستخدمي الكراسي المتحرّكة.'],['An interactive bilingual atlas of regional data and geographic insights.','أطلس ثنائي اللغة لاستكشاف البيانات والمؤشرات الإقليمية.'],['Product data, origin evidence, and data quality exploration.','استكشاف بيانات المنتجات وأدلة المنشأ وجودة البيانات.'],['Relational databases, ETL workflows and HR analytics.','قواعد بيانات علائقية ومسارات معالجة بيانات وتحليل الموارد البشرية.']];
$('#projects').innerHTML=projects.map((p,i)=>'<article class="project'+(i===0?' project-highlight':'')+'"><div class="project-copy">'+(i===0?'<span class="project-highlight-label">'+tr('Graduation project','مشروع التخرّج')+'</span>':'')+'<span class="meta">'+(i===0?tr('Computer vision · Artificial intelligence','الرؤية الحاسوبية · الذكاء الاصطناعي'):tr(...p.kind))+'</span><h3>'+title(p)+'</h3><p>'+tr(...short[i])+'</p></div>'+projectVisual(i)+'<div class="project-actions"><a class="under" href="projects/'+p.url+'?v=13">'+tr('Explore project','تفاصيل المشروع')+'</a></div></article>').join('');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visual-visible');obs.unobserve(e.target)}}),{threshold:.2});$$('.project').forEach(p=>obs.observe(p))}
}
function bars(data){return '<div class="barrows">'+data.map((r,i)=>'<div class="barrow"><span>'+safe(r[0])+'</span><div class="bartrack"><div class="barfill '+(r[2]?'winner':'')+'" style="width:'+Math.max(0,Math.min(r[1],100))+'%"></div></div><strong>'+r[1].toFixed(1).replace(/\.0$/,'')+'</strong></div>').join('')+'</div>'}
// AJWAN-LAB-REALISTIC-V1
let labPriority='balanced', anomalySensitivity='moderate';
const L=(en,ar)=>tr(en,ar);
function labTable(headers,rows){return '<div class="lab-table-wrap"><table class="data-table"><thead><tr>'+headers.map(x=>'<th>'+safe(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+safe(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function labPick(key,items,current){return '<div class="lab-choices" role="group">'+items.map(([id,en,ar])=>'<button type="button" class="chip'+(id===current?' lab-choice-selected':'')+'" data-labchoice="'+key+'" data-value="'+id+'" aria-pressed="'+(id===current)+'">'+(id===current?'✓ ':'')+safe(L(en,ar))+'</button>').join('')+'</div>'}
function labContext(titleEn,titleAr,storyEn,storyAr,taskEn,taskAr){return '<div class="lab-scenario"><strong>'+L('The situation','الموقف')+'</strong><h3>'+L(titleEn,titleAr)+'</h3><p>'+L(storyEn,storyAr)+'</p><strong>'+L('Your task','مهمتك')+'</strong><p>'+L(taskEn,taskAr)+'</p></div>'}
function labOutcome(en,ar){return '<div class="result" role="status" aria-live="polite">'+(ar===undefined?en:L(en,ar))+'</div>'}
function labDecision(){const providers=[{name:L('Provider 1','المزوّد الأول'),price:3000,quality:70},{name:L('Provider 2','المزوّد الثاني'),price:4500,quality:95},{name:L('Provider 3','المزوّد الثالث'),price:3700,quality:85}];const costWeight=labPriority==='cost'?.75:labPriority==='quality'?.25:.5;const ranked=providers.map(p=>({...p,score:100*(costWeight*(5000-p.price)/2000+(1-costWeight)*p.quality/100)})).sort((a,b)=>b.score-a.score);return labContext('Which service provider should the company choose?','أي مزوّد خدمة تختار الشركة؟','A small business needs monthly technical support. All three providers meet its basic requirements, but their prices and service quality ratings differ.','تحتاج شركة صغيرة إلى خدمة دعم فني شهرية. تستوفي العروض الثلاثة متطلباتها الأساسية، لكنها تختلف في التكلفة وتقييم جودة الخدمة.','Choose the company’s priority and see how the ranking changes.','اختر ما يهم الشركة أكثر، ثم لاحظ كيف يتغير ترتيب العروض.')+labTable([L('Provider','المزوّد'),L('Monthly cost (SAR)','التكلفة الشهرية (ر.س)'),L('Quality / 100','الجودة من 100')],providers.map(p=>[p.name,p.price.toLocaleString('en-US'),p.quality]))+'<h4>'+L('What matters most?','ما الأولوية لدى الشركة؟')+'</h4>'+labPick('priority',[['cost','Keep costs low','خفض التكاليف'],['balanced','Balance cost and quality','الموازنة بين التكلفة والجودة'],['quality','Prioritize service quality','إعطاء الأولوية لجودة الخدمة']],labPriority)+'<h4>'+L('Ranking based on your choice','ترتيب العروض بحسب اختيارك')+'</h4>'+bars(ranked.map((p,i)=>[p.name,p.score,i===0]))+labOutcome('The highest-ranked option is '+ranked[0].name+'. This ranking uses a simplified scoring method, not a purchasing recommendation.','يتصدر الترتيب '+ranked[0].name+' وفق الأولوية المختارة. هذه مقارنة تعليمية مبسّطة، وليست توصية شراء.')+'<p class="note">'+L('Illustrative scores: the cost score is scaled between SAR 3,000 and SAR 5,000, then combined with the quality score.','طريقة الحساب: تُحوَّل التكلفة إلى درجة بين 3,000 و5,000 ريال، ثم تُدمج مع درجة الجودة وفق الأولوية المختارة.')+'</p>'}
function labCleaning(){const rows=[['101','120'],['102','85'],['102','85'],['103',L('Missing','غير متوفر')]];let body='';if(stage===0)body=labTable([L('Order ID','رقم الطلب'),L('Amount (SAR)','المبلغ (ر.س)')],rows)+labOutcome('Four rows are present, but one order is duplicated and another has no amount.','تظهر أربعة سجلات، لكن أحد الطلبات مكرر، وطلب آخر لا يتضمن مبلغًا.');else if(stage===1)body=labTable([L('Order ID','رقم الطلب'),L('Issue','الملاحظة')],[['101',L('No issue','لا توجد مشكلة')],['102',L('Appears twice','مكرر')],['103',L('Amount missing — verify source','المبلغ ناقص — يلزم الرجوع إلى المصدر')]])+labOutcome('Do not count the duplicate twice or invent a value for the missing amount.','لا يُحتسب الطلب المكرر مرتين، ولا يجوز افتراض مبلغ للطلب الناقص.');else body=labTable([L('Order ID','رقم الطلب'),L('Amount (SAR)','المبلغ (ر.س)')],[['101','120'],['102','85'],['103',L('Awaiting verification','بانتظار التحقق')]])+labOutcome('Confirmed amounts total SAR 205. This is not the full sales total: order 103 still needs verification.','مجموع المبالغ المؤكدة 205 ريالات، وليس إجمالي المبيعات؛ إذ لا يزال مبلغ الطلب 103 بحاجة إلى التحقق.');return labContext('Can this sales report be trusted?','هل يمكن الوثوق بتقرير المبيعات؟','An online store is preparing a weekly sales report. Its order list contains a duplicate record and an order with no recorded amount.','يستعد متجر إلكتروني لإعداد تقرير عن مبيعات الأسبوع، لكن قائمة الطلبات تتضمن سجلًا مكررًا وطلبًا لم يُسجَّل مبلغه.','Review the original records, identify the problems, then see what can be reported reliably.','راجع السجلات الأصلية، وحدد الأخطاء، ثم اكتشف ما يمكن إدراجه في التقرير بثقة.')+labPick('clean',[['0','Original records','السجلات الأصلية'],['1','Review issues','مراجعة الأخطاء'],['2','After review','بعد المراجعة']],String(stage))+body}
function labConfidence(){const messages=[['Where is my order?','أين طلبي؟',L('Order enquiry','استفسار عن طلب'),94],['I want to return this item.','أرغب في إرجاع المنتج.',L('Return request','طلب إرجاع'),87],['The package arrived damaged.','وصلت الشحنة تالفة.',L('Complaint','شكوى'),81],['Can I change my address?','هل يمكن تغيير عنوان التوصيل؟',L('Order enquiry','استفسار عن طلب'),75],['I was charged twice.','خُصم المبلغ مرتين.',L('Complaint','شكوى'),69],['It is not what I expected.','المنتج ليس كما توقعت.',L('Return request','طلب إرجاع'),58]];const approved=messages.filter(m=>m[3]>=threshold).length;return labContext('Which messages need a human review?','أي الرسائل تحتاج إلى مراجعة موظف؟','An online store uses an AI system to sort customer messages into enquiries, returns, and complaints. The system is less certain about some messages.','يستخدم متجر إلكتروني نظامًا ذكيًا لتصنيف رسائل العملاء إلى استفسارات وطلبات إرجاع وشكاوى. بعض التصنيفات أقل وضوحًا من غيرها.','Set the minimum confidence for automatic routing. Messages below it will be sent to an employee.','حدد الحد الأدنى للثقة المطلوب لتوجيه الرسالة تلقائيًا. تُرسل الرسائل التي تقل عنه إلى موظف لمراجعتها.')+'<label for="labConfidenceRange">'+L('Minimum confidence for automatic routing','الحد الأدنى للثقة في التصنيف التلقائي')+': <strong>'+threshold+'%</strong></label><input id="labConfidenceRange" type="range" min="50" max="95" step="5" value="'+threshold+'" style="width:100%"><div class="lab-confidence-track" aria-hidden="true"><span class="lab-confidence-fill" style="width:'+threshold+'%"></span></div>'+labTable([L('Customer message','رسالة العميل'),L('AI category','تصنيف النظام'),L('Confidence','الثقة'),L('Action','الإجراء')],messages.map(m=>[L(m[0],m[1]),m[2],m[3]+'%',m[3]>=threshold?L('Route automatically','توجيه تلقائي'):L('Human review','مراجعة موظف')]))+labOutcome(approved+' '+L('messages routed automatically; ','رسائل تُوجَّه تلقائيًا، و')+(messages.length-approved)+' '+L('sent for review.','رسائل تُرسل للمراجعة.'))+'<p class="note">'+L('Confidence is not proof of correctness. Real deployment requires testing against verified examples.','الثقة لا تثبت صحة التصنيف. يتطلب الاستخدام الفعلي اختبار النتائج بمقارنتها بأمثلة مؤكدة الصحة.')+'</p>'}
function labChart(){const vals=[85,89,92,96],min=axis===0?0:80;return '<svg viewBox="0 0 460 225" role="img" aria-label="'+L('Sales satisfaction scores over four years','تقييم رضا العملاء خلال أربع سنوات')+'">'+[0,1,2,3,4].map(i=>'<line x1="38" y1="'+(190-i*42)+'" x2="448" y2="'+(190-i*42)+'" stroke="#e4e6e8"/><text x="32" y="'+(194-i*42)+'" text-anchor="end" font-size="10" fill="#69727b">'+(min+i*(100-min)/4)+'</text>').join('')+vals.map((v,i)=>{let h=(v-min)/(100-min)*168;return '<rect x="'+(65+i*100)+'" y="'+(190-h)+'" width="55" height="'+h+'" fill="'+(i===3?'#9d2436':'#1e2939')+'"/><text x="'+(92+i*100)+'" y="'+(184-h)+'" text-anchor="middle" font-size="12" fill="#1e2939">'+v+'</text><text x="'+(92+i*100)+'" y="210" text-anchor="middle" font-size="11" fill="#69727b">'+(2023+i)+'</text>'}).join('')+'</svg>'}
function labVisual(){return labContext('Can a chart exaggerate a change?','هل يمكن أن يبالغ الرسم البياني في إظهار التغيّر؟','A customer satisfaction report shows scores rising from 85 to 96 out of 100 over four years. The values stay the same, but the chart can look very different.','يوضح تقرير ارتفاع رضا العملاء من 85 إلى 96 نقطة من أصل 100 خلال أربع سنوات. الأرقام ثابتة، لكن شكل الرسم قد يغيّر الانطباع عنها.','Switch the starting point of the vertical axis and compare the impression.','غيّر نقطة بداية المحور الرأسي، ثم قارن الانطباع الذي يتركه كل رسم.')+labPick('axis',[['0','Start at zero','بدء المحور من الصفر'],['1','Start at 80','بدء المحور من 80']],String(axis))+'<div class="chart-area">'+labChart()+'</div>'+labOutcome(axis===0?'Starting at zero shows the increase in the context of the full 0–100 scale.':'Starting at 80 makes the same increase appear much steeper.',''+(axis===0?'يُظهر البدء من الصفر الزيادة ضمن المقياس الكامل من 0 إلى 100.':'يجعل البدء من 80 الزيادة نفسها تبدو أكبر بصريًا.'))}
// AJWAN-LAB-COMPACT-V3
function labAnomaly(){
 const values=[92,108,98,113,85,104,95,310,117,88,121,97,105,110];
 const limit=anomalySensitivity==='sensitive'?120:150;
 const flagged=values.map((v,i)=>({v,day:i+1})).filter(x=>x.v>limit);
 const barsHtml=values.map((v,i)=>{
  const height=v/340*170,x=25+i*43,y=196-height;
  return '<g class="lab-anomaly-item" style="--i:'+i+'"><rect class="lab-anomaly-bar '+(v>limit?'lab-alert':'')+'" x="'+x+'" y="'+y+'" width="29" height="'+height+'" rx="2"><title>'+L('Day ','اليوم ')+(i+1)+': '+v+'</title></rect><text x="'+(x+14.5)+'" y="216" text-anchor="middle" class="lab-tick">'+(i+1)+'</text>'+(v>limit?'<text x="'+(x+14.5)+'" y="'+Math.max(15,y-6)+'" text-anchor="middle" class="lab-value">'+v+'</text>':'')+'</g>';
 }).join('');
 const lineY=196-limit/340*170;
 const chart='<div class="lab-anomaly-chart"><svg viewBox="0 0 640 235" role="img" aria-label="'+L('Daily orders for fourteen days','عدد الطلبات خلال أربعة عشر يومًا')+'"><line x1="20" y1="196" x2="625" y2="196" stroke="#ddd"/>'+barsHtml+'<line x1="20" y1="'+lineY+'" x2="625" y2="'+lineY+'" stroke="#9d2436" stroke-dasharray="5 4"/><text x="625" y="'+(lineY-7)+'" text-anchor="end" class="lab-value">'+L('Alert above ','تنبيه بعد ')+limit+'</text></svg></div>';
 return labContext('Which days need a closer look?','أي الأيام تستحق المراجعة؟','An online store usually receives 80–120 orders a day, but one day recorded 310. Is it a promotion, a recording error, or an actual rise in demand?','يستقبل متجر إلكتروني عادةً ما بين 80 و120 طلبًا يوميًا، لكنه سجّل 310 طلبات في أحد الأيام. هل تعود الزيادة إلى حملة ترويجية أم خطأ في التسجيل أم ارتفاع فعلي في الطلب؟','Choose when the store should receive an alert, then see which days stand out in the chart.','اختر الحد الذي يستدعي إرسال تنبيه، ولاحظ الأيام التي تتجاوزه في الرسم.')
 +'<h4>'+L('When should the store receive an alert?','متى يُرسل المتجر تنبيهًا؟')+'</h4>'
 +labPick('anomaly',[['sensitive','Above 120 orders','عند تجاوز 120 طلبًا'],['moderate','Above 150 orders','عند تجاوز 150 طلبًا']],anomalySensitivity)
 +chart+labOutcome('Days to review: '+(flagged.map(x=>x.day).join(', ')||'None')+'.','الأيام التي تستحق المراجعة: '+(flagged.map(x=>x.day).join('، ')||'لا يوجد')+'.')
 +'<p class="note">'+L('An alert suggests something to investigate; it does not prove an error. The limits are illustrative.','يشير التنبيه إلى حالة تستحق التحقق، ولا يثبت وجود خطأ. حدود التنبيه في هذه التجربة افتراضية.')+'</p>';
}
function renderLab(){const labels=[['Data quality','جودة البيانات'],['Choosing a provider','اختيار مزوّد خدمة'],['AI message sorting','تصنيف الرسائل بالذكاء الاصطناعي'],['Reading charts','قراءة الرسوم البيانية'],['Unusual activity','النشاط غير المعتاد']];$('#labMenu').innerHTML=labels.map((x,i)=>'<button class="'+(lab===i?'active':'')+'" data-labselect="'+i+'" aria-pressed="'+(lab===i)+'">'+L(...x)+'</button>').join('');$('#labPanel').innerHTML=[labCleaning,labDecision,labConfidence,labVisual,labAnomaly][lab]();const panel=$('#labPanel');panel.dataset.labScene=String(lab);panel.classList.remove('lab-motion-on');void panel.offsetWidth;panel.classList.add('lab-motion-on');if(lab===2){panel.querySelectorAll('.lab-table-wrap tbody tr').forEach((row,i)=>row.classList.toggle('lab-needs-review',[94,87,81,75,69,58][i]<threshold));}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-labchoice]');if(!b)return;const k=b.dataset.labchoice,v=b.dataset.value;if(k==='clean')stage=Number(v);else if(k==='priority')labPriority=v;else if(k==='axis')axis=Number(v);else if(k==='anomaly')anomalySensitivity=v;renderLab();const p=document.getElementById('labPanel');p?.classList.remove('lab-choice-enter');void p?.offsetWidth;p?.classList.add('lab-choice-enter');});
// AJWAN-LAB-SMOOTH-V2: update confidence in place, without interrupting dragging.
document.addEventListener('input',e=>{
 if(e.target.id!=='labConfidenceRange')return;
 threshold=Number(e.target.value);
 const panel=document.getElementById('labPanel');
 const label=panel.querySelector('label[for="labConfidenceRange"] strong');
 if(label)label.textContent=threshold+'%';
 const scores=[94,87,81,75,69,58];
 panel.querySelectorAll('.lab-table-wrap tbody tr').forEach((row,i)=>{
  if(i>=scores.length)return;
  const accepted=scores[i]>=threshold;
  row.lastElementChild.textContent=tr(accepted?'Route automatically':'Human review',accepted?'توجيه تلقائي':'مراجعة موظف');
  row.classList.toggle('lab-needs-review',!accepted);
 });
 const accepted=scores.filter(v=>v>=threshold).length;
 const result=panel.querySelector('.result[role="status"]');
 if(result)result.textContent=accepted+' '+tr('messages routed automatically; ','رسائل تُوجَّه تلقائيًا، و')+(scores.length-accepted)+' '+tr('sent for review.','رسائل تُرسل للمراجعة.');
 const fill=panel.querySelector('.lab-confidence-fill');if(fill)fill.style.width=threshold+'%';
});
let selectedSkillProject=null;
const skillEvidence=[
 ["Image analysis, accessibility criteria and a preliminary assessment workflow.","تحليل الصور ومعايير إمكانية الوصول ومسار للتقييم المبدئي."],
 ["Regional indicator preparation, map comparisons and an interactive atlas.","تهيئة المؤشرات الإقليمية والمقارنات المكانية والأطلس التفاعلي."],
 ["SQLite, OCR with Tesseract and OpenCV, completeness audit and product-data pipeline.","قاعدة SQLite وتجارب OCR باستخدام Tesseract وOpenCV وتدقيق اكتمال البيانات ومسار المنتجات."],
 ["Relational records, ETL validation and attendance and performance dashboards.","سجلات مترابطة والتحقق ضمن ETL ولوحات الحضور والأداء."],
 ["UML models, sensor workflows and accessible mobile alert requirements.","مخططات UML ومسارات المستشعرات ومتطلبات التنبيهات الميسّرة."],
 ["Image preparation, CNNs, ResNet18 and validation performance.","تهيئة الصور والشبكات الالتفافية وResNet18 وتقييم أداء التحقق."],
 ["Regression, clustering, classification and exploratory model evaluation.","الانحدار والتجميع والتصنيف والتقييم الاستكشافي للنماذج."],
 ["Relational schema, keys, constraints and SQL retrieval queries.","المخطط العلائقي والمفاتيح والقيود واستعلامات SQL."],
 ["Tableau charts comparing sleep, motivation and study environment.","رسوم Tableau لمقارنة النوم والدافعية وبيئة الدراسة."]
];
// Specific evidence from each case, shown without changing the graph or its animation.
const skillApplied43=[
 {0:['Image-processing experiments','تجارب معالجة الصور'],2:['Detect accessible elements in images','اكتشاف عناصر الوصول في الصور'],3:['Prepare images for assessment','تهيئة الصور للتقييم'],5:['Check reliability of visual evidence','التحقق من موثوقية الأدلة البصرية'],6:['Object detection experiments','تجارب نماذج اكتشاف العناصر'],7:['Combine detection and criteria into an assessment workflow','ربط الاكتشاف والمعايير بمسار التقييم'],8:['Interpret model outputs and criteria','تفسير مخرجات النماذج والمعايير']},
 {0:['Prepare regional indicators','تهيئة المؤشرات الإقليمية'],3:['Normalize regional data for comparison','توحيد البيانات الإقليمية للمقارنة'],4:['Build interactive maps and charts','بناء الخرائط والرسوم التفاعلية'],5:['Document sources and comparable indicators','توثيق المصادر والمؤشرات القابلة للمقارنة'],8:['Compare regional indicators and trends','مقارنة المؤشرات والاتجاهات الإقليمية']},
 {0:['Product-data and OCR workflow','مسار بيانات المنتجات والتعرّف الضوئي'],1:['Organize records in SQLite','تنظيم السجلات في SQLite'],2:['Extract text with OCR and OpenCV','استخراج النصوص بالتعرّف الضوئي وOpenCV'],3:['Prepare product and ingredient records','تهيئة سجلات المنتجات والمكونات'],4:['Display completeness and origin evidence','عرض اكتمال البيانات وأدلة المنشأ'],5:['Audit missing and incomplete fields','تدقيق الحقول الناقصة وغير المكتملة'],7:['Design the product exploration workflow','تصميم مسار استكشاف المنتجات'],8:['Interpret data completeness and origin evidence','تفسير اكتمال البيانات وأدلة المنشأ']},
 {1:['Connect employee, attendance and salary tables','ربط جداول الموظفين والحضور والرواتب'],3:['Transform operational records through ETL','تحويل السجلات التشغيلية ضمن ETL'],4:['Present attendance and performance indicators','عرض مؤشرات الحضور والأداء'],5:['Validate consistency of operational records','التحقق من اتساق السجلات التشغيلية'],7:['Model linked HR records','نمذجة سجلات الموارد البشرية المترابطة'],8:['Explore attendance and performance patterns','استكشاف أنماط الحضور والأداء']},
 {7:['Model emergency guidance and sensor workflows with UML','نمذجة الإرشاد للطوارئ ومسارات المستشعرات باستخدام UML']},
 {2:['Classify waste images','تصنيف صور النفايات'],3:['Prepare images for model training','تهيئة الصور لتدريب النماذج'],4:['Visualize model evaluation results','تمثيل نتائج تقييم النماذج بصريًا'],5:['Check image preparation and validation results','التحقق من تهيئة الصور ونتائج التحقق'],6:['Compare CNN and ResNet18 models','مقارنة نماذج CNN وResNet18'],8:['Interpret model performance','تفسير أداء النماذج']},
 {3:['Standardize data for analysis','توحيد البيانات للتحليل'],4:['Visualize exploratory model results','تمثيل نتائج التحليل الاستكشافي بصريًا'],6:['Explore regression, clustering and classification','استكشاف الانحدار والتجميع والتصنيف'],8:['Analyze associations and model results','تحليل العلاقات ونتائج النماذج']},
 {1:['Define linked tables, constraints and retrieval queries','تعريف الجداول المترابطة والقيود واستعلامات الاسترجاع'],7:['Design relational models for flight reservations','تصميم النماذج العلائقية لحجوزات الرحلات']},
 {4:['Build Tableau views of study habits','إنشاء عروض Tableau لعادات الدراسة'],8:['Compare sleep, motivation and study environment with grades','مقارنة النوم والدافعية وبيئة الدراسة بالدرجات']}
];
function renderSkills(){
 const focused=document.activeElement?.matches('.graph-skill')?document.activeElement.dataset.skill:null;
 const focusedProject=document.activeElement?.matches('.graph-project[data-skillproject]')?document.activeElement.dataset.skillproject:null;
 const shown=skillProjects.filter(p=>p.skills.includes(skill));
 const graphNames=[['MUHAYYA','مُهيَّأ'],['Urban Pulse','نبض المدن'],['Mansha','مَنشأ'],['HR System','الموارد البشرية'],['SafePath','مَأْمَن'],['ReVision','أَثَر'],['Student Mental Health','اتّزان'],['Book a Flight','حجز الرحلات'],['Beyond Grades','سِياق']];
 const linkedSkills=selectedSkillProject===null?[skill]:skillProjects[selectedSkillProject].skills;
 const paths=skillProjects.flatMap((p,j)=>linkedSkills.filter(i=>p.skills.includes(i)&&(selectedSkillProject===null||j===selectedSkillProject)).map(i=>{
  const from=25+i*50,to=25+j*50;
  return '<path class="graph-line graph-line-active" pathLength="1" d="M0 '+from+' C110 '+from+' 190 '+to+' 300 '+to+'" vector-effect="non-scaling-stroke"/>';
 }));
 const skills='<div class="graph-column graph-left">'+skillNames.map((n,i)=>'<button type="button" data-skill="'+i+'" aria-pressed="'+(linkedSkills.includes(i))+'" class="graph-skill '+(linkedSkills.includes(i)?'graph-active':'')+'"><span dir="auto">'+safe(tr(...n))+'</span><i aria-hidden="true"></i></button>').join('')+'</div>';
 const lines='<svg class="graph-connections" viewBox="0 0 300 450" preserveAspectRatio="none" aria-hidden="true" focusable="false">'+paths.join('')+'</svg>';
 const works='<div class="graph-column graph-right">'+skillProjects.map((p,i)=>'<button type="button" data-skillproject="'+i+'" aria-pressed="'+(selectedSkillProject===i)+'" class="graph-project '+((selectedSkillProject===null?p.skills.includes(skill):selectedSkillProject===i)?'graph-active':'')+'"><i aria-hidden="true"></i><span dir="auto">'+safe(tr(...graphNames[i]))+'</span></button>').join('')+'</div>';
 $('#network').innerHTML='<div class="skill-graph" aria-label="'+tr('Connections between skills and nine projects','خريطة العلاقات بين المهارات والمشاريع التسعة')+'">'+skills+lines+works+'</div>';
 $('#skillMatches').textContent=selectedSkillProject===null?tr('Related projects: ','المشاريع المرتبطة: ')+shown.length:title(skillProjects[selectedSkillProject])+': '+linkedSkills.map(i=>tr(...skillNames[i])).join('، ');
 const detail=$('#skillEvidence38');
 if(detail){
   if(selectedSkillProject!==null){
     const p=skillProjects[selectedSkillProject];
     detail.innerHTML='<h3>'+safe(title(p))+'</h3><p>'+safe(tr(...skillEvidence[selectedSkillProject]))+'</p><p class="skill-tags">'+p.skills.map(i=>'<span>'+safe(tr(...skillNames[i]))+'</span>').join('')+'</p><a class="text-link" href="projects/'+p.url+'?v=13">'+tr('View case study','عرض دراسة الحالة')+'</a>';
   }else{
     detail.innerHTML='<h3>'+safe(tr(...skillNames[skill]))+'</h3><div class="skill-linked-projects v43-skill-evidence">'+shown.map(p=>'<button type="button" data-skillproject="'+skillProjects.indexOf(p)+'"><span>'+safe(title(p))+'</span><small>'+safe(tr(...(skillApplied43[skillProjects.indexOf(p)][skill]||skillEvidence[skillProjects.indexOf(p)])))+'</small></button>').join('')+'</div>';
   }
 }
 if(focusedProject!==null)$('#network [data-skillproject="'+focusedProject+'"]')?.focus({preventScroll:true});
 if(focused!==null)$('#network [data-skill="'+focused+'"]')?.focus({preventScroll:true});
 $('#fullSkills').innerHTML=[['Data Engineering','هندسة البيانات','Python · SQL · Relational Database Design · ETL · Data Cleaning','Python · SQL · تصميم قواعد البيانات العلائقية · ETL · تنظيف البيانات'],['ML & Research','تعلّم الآلة والبحث','Machine Learning · Deep Learning · Transfer Learning · Statistical Analysis · Model Evaluation','تعلّم الآلة · التعلّم العميق · التعلّم بالنقل · التحليل الإحصائي · تقييم النماذج'],['Analytics & Visualization','التحليل والتمثيل البصري','Tableau · Power BI · Microsoft Excel · Google Sheets','Tableau · Power BI · Microsoft Excel · Google Sheets'],['Professional skills','المهارات المهنية','Technical Writing · Problem Framing · Data Storytelling · Collaborative Work','الكتابة التقنية · صياغة المشكلات · سرد القصص بالبيانات · العمل الجماعي']].map(s=>'<div><h4>'+tr(s[0],s[1])+'</h4><p>'+tr(s[2],s[3])+'</p></div>').join('')}
const steps=[['Database design','تصميم قواعد البيانات','Designed relational structures for employee, department, attendance, salary, and performance records.','تصميم الهياكل العلائقية لسجلات الموظفين والأقسام والحضور والرواتب والأداء.'],['ETL workflows','مسارات المعالجة','Contributed to extracting, cleaning, transforming, validating, and integrating data.','المساهمة في استخراج البيانات وتنظيفها وتحويلها والتحقق منها ودمجها.'],['Data quality','جودة البيانات','Improved consistency and integrity of operational data.','تحسين اتّساق البيانات التشغيلية وسلامتها.'],['Dashboards','لوحات المعلومات','Contributed to dashboards, performance indicators, and analytical reports.','المساهمة في تطوير لوحات المعلومات ومؤشرات الأداء والتقارير التحليلية.']];
function renderExp(){$('#expSteps').innerHTML=steps.map((s,i)=>button(tr(s[0],s[1]),exp===i,i,'data-exp')).join('');$('#expDetail').textContent=tr(steps[exp][2],steps[exp][3])}
function renderAll(){try{localStorage.setItem('portfolio-language',lang)}catch{};document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';$$('[data-en]').forEach(e=>e.textContent=lang==='ar'?e.dataset.ar:e.dataset.en);$('#lang').textContent=lang==='ar'?'English':'العربية';renderScatter();renderWork();renderLab();renderSkills();renderExp()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;let d=b.dataset;if(b.id==='lang'){lang=lang==='en'?'ar':'en';renderAll();refreshProjectObservers()}else if(b.id==='top')window.scrollTo({top:0,behavior:'smooth'});else if(d.filter!==undefined){filter=Number(d.filter);renderWork()}else if(d.project!==undefined){let i=Number(d.project),v=Number(d.view),p=projects[i];$$('[data-project="'+i+'"]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));$('#pane-'+i).innerHTML=v?'<ul>'+tr(...p.tech).map(x=>'<li>'+safe(x)+'</li>').join('')+'</ul>':'<p>'+tr(...p.desc)+'</p>'}else if(d.lab!==undefined){lab=Number(d.lab);renderLab();$('#lab').scrollIntoView({behavior:'smooth'})}else if(d.labselect!==undefined){lab=Number(d.labselect);renderLab()}else if(d.stage!==undefined){stage=Number(d.stage);renderLab()}else if(d.axis!==undefined){axis=Number(d.axis);renderLab()}else if(d.skillproject!==undefined){selectedSkillProject=Number(d.skillproject);stopAuto('skills');renderSkills();if(!b.closest('#network'))$('#network [data-skillproject="'+selectedSkillProject+'"]')?.focus({preventScroll:true});}else if(d.skill!==undefined){selectedSkillProject=null;skill=Number(d.skill);stopAuto('skills');renderSkills()}else if(d.exp!==undefined){exp=Number(d.exp);renderExp()}});
document.addEventListener('input',e=>{let id=e.target.id;if(id==='noise')renderScatter();});
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}}),{rootMargin:'-20% 0px -55% 0px'});$$('main section[id]').forEach(s=>io.observe(s));renderAll();

// V31: restore the original GitHub one-time demonstrations.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const auto={hero:{done:false,stop:false,visible:false},lab:{done:false,stop:false,visible:false},skills:{done:false,stop:false,visible:false}};
const stopAuto=key=>{auto[key].stop=true};
const motionAllowed=()=>!reduced.matches&&!document.hidden&&!document.documentElement.classList.contains('a11y-motion');
document.addEventListener('pointerdown',e=>{if(e.target.closest('#noise'))stopAuto('hero');if(e.target.closest('#labPanel,#labMenu'))stopAuto('lab');if(e.target.closest('#network'))stopAuto('skills')},{passive:true});
document.addEventListener('keydown',e=>{if(e.target.closest('#noise'))stopAuto('hero');if(e.target.closest('#labPanel,#labMenu'))stopAuto('lab');if(e.target.closest('#network'))stopAuto('skills')});
document.addEventListener('input',e=>{if(e.target.id==='noise')stopAuto('hero')});
document.addEventListener('focusin',e=>{if(e.target.closest('#network'))stopAuto('skills')});
function animateHero(){
 const state=auto.hero;if(state.done||state.stop||!motionAllowed())return;
 state.done=true;let start=null;
 $('#noise').value=78;renderScatter();
 const tick=t=>{
  if(state.stop||!state.visible||!motionAllowed())return;
  if(start===null)start=t;
  const x=Math.min(1,(t-start)/1400),ease=x*x*(3-2*x);
  $('#noise').value=Math.round(78-56*ease);renderScatter();
  if(x<1)requestAnimationFrame(tick);
 };
 requestAnimationFrame(tick);
}
function animateLab(){
 const state=auto.lab;if(state.done||state.stop||lab!==0||!motionAllowed())return;
 state.done=true;
 [1,2].forEach((v,i)=>setTimeout(()=>{
  if(state.stop||!state.visible||lab!==0||!motionAllowed())return;
  stage=v;renderLab();
 },(i+1)*2800));
}
function animateSkills(){
 const state=auto.skills;if(state.done||state.stop||!motionAllowed())return;
 state.done=true;$('#network').classList.add('skill-revealed');
 [2,3,4].forEach((v,i)=>setTimeout(()=>{
  if(state.stop||!state.visible||!motionAllowed())return;
  skill=v;renderSkills();
 },(i+1)*3300));
}
const watch=new IntersectionObserver(entries=>entries.forEach(e=>{
 const k=e.target.dataset.auto;auto[k].visible=e.isIntersecting;
 if(e.isIntersecting&&motionAllowed()){
  e.target.classList.add('in-view');
  if(k==='hero')animateHero();else if(k==='lab')animateLab();else animateSkills();
 }
}),{threshold:.35});
[['.hero-demo','hero'],['.lab-shell','lab'],['#network','skills']].forEach(([selector,key])=>{
 const el=$(selector);if(el){el.dataset.auto=key;watch.observe(el)}
});
const visuals=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');visuals.unobserve(e.target)}}),{threshold:.16});
$$('.section-head,.project,.contact-image,.experience-grid,.credentials').forEach(e=>{e.classList.add('scroll-reveal');visuals.observe(e)});
const projectMotion=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('smart-motion-visible',e.isIntersecting)),{threshold:.18});
$$('.project').forEach(e=>projectMotion.observe(e));
function refreshProjectObservers(){
  $$('.project').forEach(e=>{
    projectMotion.observe(e);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      e.classList.add('scroll-reveal');
      visuals.observe(e);
    }
  });
}
document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('v21-tab-hidden',document.hidden));


async function copyPortfolioEmail(){const email='ajwan1alturki@gmail.com';if(navigator.clipboard?.writeText&&isSecureContext){try{await navigator.clipboard.writeText(email);return}catch{}}const el=document.createElement('textarea');el.value=email;el.setAttribute('readonly','');el.style.position='fixed';el.style.opacity='0';document.body.appendChild(el);el.select();let ok=false;try{ok=document.execCommand('copy')}finally{el.remove()}if(!ok)throw Error('Copy failed')}
$('#copyEmail').addEventListener('click',async()=>{const status=$('#copyStatus');try{await copyPortfolioEmail();status.textContent=tr('Copied!','تم النسخ!')}catch{status.textContent=tr('Please select and copy the address.','حدّد البريد وانسخه يدويًا.')}});

// AJWAN-MOBILE-LAB-V4
