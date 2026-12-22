/* Self-contained, bilingual case-study demonstrations based on the documented portfolio evidence. */
(() => {
  "use strict";
  const classes = [["Battery","بطاريات"],["Biological","عضوي"],["Brown glass","زجاج بني"],["Cardboard","كرتون"],["Clothes","ملابس"],["Green glass","زجاج أخضر"],["Metal","معدن"],["Paper","ورق"],["Plastic","بلاستيك"],["Shoes","أحذية"],["Trash","نفايات"],["White glass","زجاج أبيض"]];
  const matrix = [
    [95,3,0,1,9,0,10,3,4,18,3,1],[0,143,7,0,4,1,0,5,1,5,0,0],[0,4,65,2,2,0,1,0,0,9,0,0],
    [0,5,1,94,4,0,1,3,3,9,0,0],[0,10,2,8,780,0,0,2,4,12,0,0],[0,8,1,0,4,87,0,1,0,1,0,0],
    [1,2,7,0,15,1,48,4,4,17,2,3],[0,3,5,3,23,0,1,101,2,12,1,1],[1,3,0,1,12,1,7,8,79,7,10,8],
    [1,16,3,5,36,1,3,4,0,212,2,2],[1,1,0,0,3,1,5,0,8,4,76,2],[1,1,0,5,4,0,10,7,18,6,6,62]
  ];
  const heat = [[87.404,89.156,90.293,90.989,88.375],[87.788,89.100,90.306,91.805,93.615],[87.969,89.099,90.341,91.835,90.900],[88.152,88.888,90.468,91.432,92.600]];
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
  const n=(v,d=0)=>Number(v).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
  const button=(label,on,active=false)=>{const b=el("button","ms-choice",label);b.type="button";b.setAttribute("aria-pressed",String(active));b.addEventListener("click",on);return b;};
  const labelPair=(label,value)=>{const d=el("div","ms-metric");const v=el("strong","",value);v.dir="auto";d.append(v,el("span","",label));return d;};
  const smallText=(text)=>el("p","ms-note",text);
  const safeCode=(text)=>{const p=el("pre","ms-code");p.dir="ltr";p.append(el("code","",text));return p;};
  const metricStrip=(entries)=>{const s=el("div","ms-metrics");entries.forEach(([label,value])=>s.append(labelPair(label,value)));return s;};
  function controls(labels,select,initial=0){const root=el("div","evidence-tabs ms-tabs"),bs=[];root.setAttribute("role","group");labels.forEach((label,i)=>{const b=button(label,()=>{bs.forEach((x,j)=>x.setAttribute("aria-pressed",String(j===i)));select(i);},initial===i);bs.push(b);root.append(b);});return root;}
  function barExplorer(rows,max,format,describe,initial=0){
    const wrap=el("div","ms-bar-explorer"),status=el("p","ms-readout");status.setAttribute("aria-live","polite");
    const buttons=[];
    rows.forEach((r,i)=>{const b=button("",()=>choose(i),i===initial);b.classList.add("ms-bar-row");
      const head=el("span","ms-bar-label");head.append(el("span","",r[0]),el("strong","",format(r[1])));
      const track=el("span","ms-track"),fill=el("span","ms-fill");fill.style.width=Math.max(0,Math.min(100,r[1]/max*100))+"%";track.append(fill);b.append(head,track);buttons.push(b);wrap.append(b);
    });
    function choose(i){buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));status.textContent=describe(rows[i],i);}
    choose(initial);wrap.append(status);return wrap;
  }
  function selectField(label,options,initial,change){
    const field=el("label","ms-select-field");field.append(el("span","",label));const select=el("select","");options.forEach((option,i)=>{const o=el("option","",option);o.value=i;select.append(o);});select.value=initial;select.addEventListener("change",()=>change(Number(select.value)));field.append(select);return field;
  }
  function facts(t,body,title,rows){body.replaceChildren(el("h3","ms-subtitle",title),...rows.map(([a,b])=>{const d=el("div","ms-fact");d.append(el("strong","",a),el("p","",b));return d;}));}
  function safePath(t,body){
    const layout=el("div","ms-safe-layout"), phone=el("div","ms-phone"), side=el("div","ms-side");
    const top=el("div","ms-phone-top");top.append(el("strong","","SafePath"),el("span","",t("Prototype","نموذج تصوّري")));
    const state=el("div","ms-phone-state"), status=el("p","ms-phone-status");status.setAttribute("aria-live","polite");
    const message=el("p","ms-phone-message"), channels=el("div","ms-phone-channels");
    phone.append(top,state,status,message,channels);
    const controlsLabel=el("h3","ms-subtitle",t("Simulate a system state","حاكِ حالة النظام"));
    const options=[t("Normal","عادي"),t("Example alert","تنبيه تجريبي"),t("Offline","غير متصل")];
    let scenario=0;const enabled=[true,true,true], channelNames=[t("Visual message","رسالة مرئية"),t("Audio alert","تنبيه صوتي"),t("Vibration","اهتزاز")];
    const switches=el("div","ms-switches");channelNames.forEach((name,i)=>{const l=el("label","ms-switch"),c=el("input");c.type="checkbox";c.checked=true;c.addEventListener("change",()=>{enabled[i]=c.checked;update();});l.append(c,el("span","",name));switches.append(l);});
    function update(){
      const states=[t("Monitoring","المراقبة"),t("Sample notification","إشعار تجريبي"),t("Connection unavailable","الاتصال غير متاح")];
      const messages=[t("The proposed sensor-to-app workflow is ready in this illustration.","مسار المستشعر إلى التطبيق جاهز في هذا التصوّر."),t("A simulated sensor event triggers the selected accessibility notification channels. No real alert has been sent.","حدث افتراضي من المستشعر يفعّل قنوات التنبيه المختارة. لم يُرسل أي تنبيه حقيقي."),t("This illustrates the proposed offline requirement, not verified offline functionality.","يوضّح هذا متطلب العمل دون اتصال، ولا يثبت عمله فعليًا.")];
      state.dataset.state=String(scenario);state.textContent=states[scenario];
      status.textContent=states[scenario];message.textContent=messages[scenario];channels.replaceChildren(...channelNames.map((name,i)=>{const item=el("div","ms-channel");item.append(el("span","",name),el("strong","",enabled[i]?t("Enabled","مفعّل"):t("Disabled","غير مفعّل")));return item;}));
    }
    side.append(controlsLabel,controls(options,i=>{scenario=i;update();}),el("h3","ms-subtitle",t("Accessibility preferences","تفضيلات إمكانية الوصول")),switches,smallText(t("A portfolio simulation of the original UML requirements. It does not use real sensors, send alerts, play sounds, or vibrate the device.","محاكاة لمتطلبات UML الأصلية لأغراض العرض؛ لا تستخدم مستشعرات فعلية ولا ترسل تنبيهات أو أصواتًا أو اهتزازًا.")));
    layout.append(phone,side);body.append(layout);
    const flow=el("div","ms-process");[t("Sensor event","بيانات المستشعر"),t("Bluetooth / communication","البلوتوث والاتصال"),t("Mobile interface","واجهة التطبيق")].forEach((x,i)=>{const d=el("div","ms-process-step");d.append(el("span","",String(i+1)),el("strong","",x));flow.append(d);});body.append(flow);update();
  }
  function flight(t,body){
    const tables=[
      ["FLIGHT",["FlightID (PK)","DepartureCity","ArrivalCity","DepartureTime","ArrivalTime","Price","AID (FK)","EID (FK)"],t("Connects a flight to its airline and employee.","يربط الرحلة بشركة الطيران والموظف.")],
      ["AIRLINES",["AirLineID (PK)","AirLineName","HeadQuarters","NumberOfPlanes"],t("Airline information referenced by flights.","بيانات شركات الطيران المرتبطة بالرحلات.")],
      ["CUSTOMERS",["CustomerID (PK)","Name","PassportNumber","Nationality","SpecialNeedsOrPreferences"],t("Customer records referenced by bookings and reservations.","سجلات العملاء المرتبطة بالحجوزات.")],
      ["BOOKING",["BookingID (PK)","BookingDate","NumberOfSeats","TotalPrice","CustID (FK)","FID (FK)"],t("Links customers to flights and stores booking details.","يربط العملاء بالرحلات ويحفظ تفاصيل الحجز.")],
      ["RESERVATION",["CustID (PK/FK)","BokID (PK/FK)"],t("The linking table identifies customer and booking.","جدول الربط يحدد العميل والحجز.")],
      ["EMPLOYEE",["EmployeesID (PK)","Name","jobTitle","WorkLocation","EmploymentStartDate","FID"],t("Employee entity shown in the original schema.","كيان الموظف الموضّح في المخطط الأصلي.")]
    ];
    const view=el("div","ms-inner"), tabs=controls([t("Explore schema","استكشف المخطط"),t("Query example","مثال استعلام")],i=>render(i));body.append(tabs,view);
    function render(i){
      view.replaceChildren();
      if(i===0){
        const detail=el("div","ms-schema-detail"),grid=el("div","ms-schema-grid"),bs=[];
        tables.forEach((row,j)=>{const b=button(row[0],()=>choose(j),j===0);b.dir="ltr";bs.push(b);grid.append(b);});
        function choose(j){bs.forEach((b,k)=>b.setAttribute("aria-pressed",String(j===k)));const row=tables[j];detail.replaceChildren(el("h3","ms-subtitle",row[0]),el("p","",row[2]));const list=el("div","ms-fields");row[1].forEach(field=>{const v=el("code","",field);v.dir="ltr";list.append(v);});detail.append(list);}
        view.append(grid,detail);choose(0);
      }else{
        const results=[{id:"B-001",flight:"F-101",from:"JED",to:"RUH",seats:2},{id:"B-002",flight:"F-102",from:"RUH",to:"JED",seats:1},{id:"B-003",flight:"F-101",from:"JED",to:"RUH",seats:1}];
        const list=el("div","ms-query-results"),code=el("div"),summary=el("p","ms-readout");summary.setAttribute("aria-live","polite");
        function show(i){const f=["All","JED","RUH"][i];code.replaceChildren(safeCode("SELECT b.BookingID, f.FlightID, f.DepartureCity,\n       f.ArrivalCity, b.NumberOfSeats\nFROM BOOKING b JOIN FLIGHT f\n  ON b.FID = f.FlightID"+(i?"\nWHERE f.DepartureCity = '"+f+"'":"")+";"));const rows=results.filter(r=>!i||r.from===f);list.replaceChildren(...rows.map(r=>{const card=el("div","ms-booking");card.append(el("strong","",r.id),el("span","",r.from+" → "+r.to),el("span","",r.seats+" "+t("seats","مقاعد")));return card;}));summary.textContent=rows.length+" "+t("matching demo records","سجلات تجريبية مطابقة");}
        view.append(selectField(t("Departure city","مدينة المغادرة"),[t("All","الكل"),"JED","RUH"],0,show),code,list,summary,smallText(t("Synthetic rows and illustrative SQL, not a live booking system or personal data.","صفوف اصطناعية واستعلام توضيحي؛ ليست بيانات شخصية أو نظام حجز فعلي.")));show(0);
      }
    }render(0);
  }
  function garbage(t,body){
    body.append(metricStrip([[t("Dataset images","صور البيانات"),"15,561"],[t("Classes","الفئات"),"12"],[t("Reported validation accuracy","دقة التحقق المبلّغ عنها"),"93.4%"]]));
    const result=el("div","ms-inner"), names=classes.map(x=>t(...x));body.append(el("h3","ms-subtitle",t("Explore a classification result","استكشف نتائج التصنيف")),selectField(t("Actual class","الفئة الفعلية"),names,4,show),result);
    function show(i){const row=matrix[i],total=row.reduce((a,b)=>a+b,0),correct=row[i],errors=total-correct;
      const sorted=row.map((v,j)=>[names[j],v,j]).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]);
      result.replaceChildren(metricStrip([[t("Correct predictions","تنبؤات صحيحة"),String(correct)],[t("Other predictions","تنبؤات أخرى"),String(errors)]]),barExplorer(sorted,total,v=>String(v),r=>t("Predicted as ","صُنّفت كـ ")+r[0]+" · "+n(r[1]/total*100,1)+"% "+t("of this actual class","من هذه الفئة الفعلية")+ (r[2]===i?t(" · correct"," · صحيح"):t(" · misclassified"," · تصنيف خاطئ"))),smallText(t("Counts transcribed from the original CNN confusion matrix. The separately reported validation accuracy is not derived from this matrix.","الأعداد من مصفوفة الالتباس الأصلية لنموذج CNN. دقة التحقق المذكورة أعلاه نتيجة منفصلة وليست محسوبة من هذه المصفوفة.")));
    }show(4);
  }
  function depression(t,body){
    const view=el("div","ms-inner");
    body.append(controls([t("Classification","التصنيف"),t("Regression","الانحدار"),t("Clustering","التجميع")],show),view);
    function show(i){view.replaceChildren();
      if(i===0){const rows=[[t("Logistic regression","الانحدار اللوجستي"),.58],[t("Decision tree","شجرة القرار"),.55],[t("Random forest","الغابة العشوائية"),.55]];
        view.append(el("h3","ms-subtitle",t("Model comparison · AUC","مقارنة النماذج · AUC")),barExplorer(rows,1,v=>n(v,2),r=>r[0]+" · "+n(r[1],2)+" — "+t("limited discrimination; 0.50 is the chance reference.","تمييز محدود؛ 0.50 يمثل المرجع العشوائي.")),smallText(t("AUC scale: 0–1. These are aggregate study results, not individual screening scores.","مقياس AUC من 0 إلى 1. هذه نتائج إجمالية للدراسة وليست تقييمات للأفراد.")));
      }else if(i===1){view.append(metricStrip([["R²","0.0179"],["Adjusted R²","0.0172"]]),smallText(t("The documented multiple regression explains little of the variation. It does not establish causation.","يفسر الانحدار المتعدد الموثّق جزءًا محدودًا من التباين، ولا يثبت السببية.")));}
      else{view.append(metricStrip([[t("Selected clusters","المجموعات المختارة"),"2"],[t("Silhouette score","معامل التماسك"),"≈ 0.18"]]),smallText(t("Separation between groups was limited; the clusters are not clinical categories.","الفصل بين المجموعات محدود؛ ولا تمثّل المجموعات فئات تشخيصية.")));}
    }show(0);
  }
  function habits(t,body){
    const view=el("div","ms-inner");body.append(controls([t("Study environment","بيئة الدراسة"),t("Sleep & time","النوم والوقت")],show),view);
    function show(i){view.replaceChildren();
      if(!i){const rows=[[t("Quiet room","غرفة هادئة"),91.259],[t("Co-learning group","مجموعة دراسة"),90.176],[t("Library","مكتبة"),90.071],[t("Cafe","مقهى"),88.611],[t("Dorm","السكن"),85.628]];
        view.append(el("h3","ms-subtitle",t("Average exam score","متوسط درجة الاختبار")),barExplorer(rows,100,v=>n(v,3),r=>r[0]+" · "+n(r[1],3)+" — "+t("displayed group average","متوسط المجموعة المعروض")),smallText(t("Values from the Tableau chart, not a causal effect of the environment.","القيم من رسم Tableau، ولا تثبت أثرًا سببيًا لبيئة الدراسة.")));
      }else{const grid=el("div","ms-heat"),status=el("p","ms-readout");status.setAttribute("aria-live","polite");const hours=[4,6,8,10,12],times=[0,3,6,9];grid.append(el("span","ms-heat-label",t("Time / Sleep","الوقت / النوم")));hours.forEach(h=>grid.append(el("span","ms-heat-label",String(h))));
        const cells=[];heat.forEach((row,y)=>{grid.append(el("span","ms-heat-label",String(times[y])));row.forEach((v,x)=>{const b=button(n(v,1),()=>choose(y,x));b.classList.add("ms-heat-cell");b.style.setProperty("--tone",String((v-87)/7));b.setAttribute("aria-label",t("Sleep bin ","فئة النوم ")+hours[x]+", "+t("time-management bin ","فئة إدارة الوقت ")+times[y]+", "+n(v,3));cells.push(b);grid.append(b);});});
        function choose(y,x){cells.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===y*5+x)));status.textContent=t("Sleep bin ","فئة النوم ")+hours[x]+" · "+t("Time-management bin ","فئة إدارة الوقت ")+times[y]+" · "+t("Average score ","متوسط الدرجة ")+n(heat[y][x],3);}
        view.append(el("h3","ms-subtitle",t("Average exam scores by two study variables","متوسط درجات الاختبار حسب متغيرين")),grid,status,smallText(t("Select a cell for the original three-decimal value. Observed associations, not recommendations or causal effects.","اختر خلية لعرض القيمة الأصلية بثلاث منازل عشرية. ارتباطات مرصودة وليست توصيات أو آثارًا سببية.")));choose(0,0);
      }
    }show(0);
  }
  function urban(t,body){
    const view=el("div","ms-inner");body.append(controls([t("Education","التعليم"),t("Population","السكان")],show),view);
    function show(i){view.replaceChildren();
      if(!i){const rows=[[t("Riyadh","الرياض"),1409],[t("Makkah","مكة المكرمة"),1017],[t("Other regions combined","بقية المناطق مجتمعة"),3212]];view.append(metricStrip([[t("Kindergarten schools · 2025","مدارس رياض الأطفال · 2025"),"5,638"]]),barExplorer(rows,5638,v=>n(v),r=>r[0]+" · "+n(r[1]/5638*100,1)+"% "+t("of the national count","من الإجمالي الوطني")),smallText(t("Counts show distribution, not service adequacy.","الأعداد تعرض التوزيع لا كفاية الخدمات.")));}
      else view.append(metricStrip([[t("Approx. 2015 population","السكان تقريبًا · 2015"),"29.8M"],[t("Approx. 2025 population","السكان تقريبًا · 2025"),"37M"]]),barExplorer([[t("2015","2015"),29.8],[t("2025","2025"),37]],40,v=>n(v,1)+"M",r=>r[0]+" · "+t("approximate population in millions","عدد السكان التقريبي بالملايين")+" "+n(r[1],1)),smallText(t("Approximate increase: 24%. These are reported endpoints, not an interpolated annual series.","الزيادة التقريبية 24%. القيم تمثل طرفي الفترة ولا تفترض بيانات سنوية بينهما.")));
    }show(0);
  }
  function mansha(t,body){
    const view=el("div","ms-inner");body.append(controls([t("Catalogue quality","جودة الدليل"),t("Origin evidence","أدلة المنشأ")],show),view);
    function show(i){view.replaceChildren();
      if(!i){view.append(metricStrip([[t("Saudi-tagged records","سجلات موسومة بالسعودية"),"17,849"],[t("Label OCR runs","قراءات OCR"),"800"]]),barExplorer([[t("Manufacturing place","بلد التصنيع"),.71],[t("Ingredients","المكونات"),8.24],[t("Images","الصور"),84.91]],100,v=>n(v,2)+"%",r=>r[0]+" · "+n(r[1],2)+"% "+t("field coverage, not accuracy","تغطية الحقل وليست دقة")),smallText(t("Published audit of completeness. OCR used 100 labels; extraction outputs were not merged as verified facts.","تدقيق اكتمال البيانات المنشور. استُخدم 100 ملصق في OCR، ولم تُدمج النتائج كحقائق مؤكدة.")));}
      else{const card=el("div","ms-product"),status=el("p","ms-readout");status.setAttribute("aria-live","polite");card.append(el("span","ms-product-eyebrow","Kinder Bueno"),el("h3","ms-subtitle",t("Review the available origin evidence","راجع أدلة المنشأ المتاحة")));const modes=[t("Barcode prefix","بادئة الباركود"),t("Label text","نص الملصق")];card.append(controls(modes,j=>update(j)),status);function update(j){status.textContent=j?t('“Made in Italy” — unverified textual evidence in the documented example. Check the package.','“Made in Italy” — دليل نصّي غير محقّق في المثال الموثّق. تحقّق من العبوة.'):t("A barcode prefix identifies an assigning organization, not a manufacturing country.","تشير بادئة الباركود إلى جهة تخصيص الرقم، ولا تثبت بلد التصنيع.");}update(0);view.append(card,smallText(t("Illustration of evidence interpretation from the project, not a live product lookup.","توضيح لطريقة تفسير الأدلة في المشروع، وليس بحثًا مباشرًا عن منتج.")));}
    }show(0);
  }
  const configs={
    safepath:["SafePath","مَأْمَن","System design prototype","نموذج تصوّري لتصميم النظام",safePath],
    flight:["Book a Flight","حجز الرحلات","Relational database explorer","استكشاف قاعدة البيانات العلائقية",flight],
    garbage:["ReVision","أَثَر","Model evaluation explorer","استكشاف تقييم النموذج",garbage],
    depression:["Student Mental Health Analytics","اتّزان","Research results explorer","استكشاف نتائج الدراسة",depression],
    habits:["Beyond Grades","سِياق","Interactive analytical dashboard","لوحة تحليلية تفاعلية",habits],
    urban:["Urban Pulse","نبض المدن","Regional indicators explorer","استكشاف المؤشرات الإقليمية",urban],
    mansha:["Mansha","مَنشأ","Catalogue and evidence explorer","استكشاف الدليل والأدلة",mansha]
  };
  window.renderPortfolioMiniSystem=function(page,primary,body,lang){
    const cfg=configs[page];if(!cfg)return;const t=(en,ar)=>lang==="ar"?ar:en;
    const figures=[...primary.querySelectorAll("figure"),...body.querySelectorAll(".case-visuals figure")];const groups=[...new Set(figures.map(f=>f.parentElement))];
    const original=el("details","ms-originals");original.append(el("summary","",t("View original project evidence","عرض الأدلة الأصلية للمشروع")));const grid=el("div","case-visuals ms-original-grid");figures.forEach(f=>grid.append(f));original.append(grid);groups.forEach(g=>{if(g!==primary&&!g.children.length)g.remove();});
    const panel=el("section","ms-panel");const heading=el("div","ms-header");heading.append(el("p","ms-project-name",t(cfg[0],cfg[1])),el("h2","",t(cfg[2],cfg[3])));const demo=el("div","ms-content");panel.append(heading,demo);cfg[4](t,demo);
    primary.hidden=false;primary.classList.add("ms-primary");primary.replaceChildren(panel);if(figures.length)primary.append(original);
  };
})();
