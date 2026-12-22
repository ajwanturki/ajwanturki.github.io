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
  const card=(title,...children)=>{const c=el("section","v40-card");c.append(el("h3","ms-subtitle",title),...children);return c;};
  const grid2=(...children)=>{const d=el("div","v40-grid");d.append(...children);return d;};
  const action=(label,fn)=>{const b=button(label,fn);b.classList.add("v40-action");return b;};
  function picture(path,alt){const img=el("img","v40-evidence");img.src="../assets/projects/"+path;img.alt=alt;img.loading="lazy";return img;}
  function columns(rows,max,format,change,baseline){const d=el("div","v40-columns");rows.forEach((r,i)=>{const b=change?button("",()=>change(i)):el("div");b.classList.add("v40-column");const area=el("span","v40-column-area"),fill=el("span","v40-column-fill");fill.style.height=Math.max(1,r[1]/max*100)+"%";area.append(fill);if(baseline){const ref=el("span","v40-baseline");ref.style.bottom=baseline/max*100+"%";area.append(ref);}b.append(el("strong","",format(r[1])),area,el("span","v40-column-name",r[0]));d.append(b);});return d;}
  function safePath40(t,body){
    const phone=el("div","v40-phone"), header=el("div","v40-phone-head"), mark=picture("safepath/identity.png","SafePath"), state=el("div","v40-phone-state"), log=el("div","v40-log"), channel=el("div","v40-channels"), controlsWrap=el("div","v40-controls"), read=el("p","ms-readout");read.setAttribute("aria-live","polite");
    header.append(mark,el("strong","",t("SafePath","مَأْمَن")));phone.append(header,state,channel,el("h3","ms-subtitle",t("Activity","النشاط")),log);
    let online=true,alert=false;const enabled=[true,true,true],names=[t("Visual","مرئي"),t("Audio","صوتي"),t("Vibration","اهتزاز")];
    const send=action(t("Simulate sensor event","محاكاة حدث مستشعر"),()=>{alert=true;update();}),reset=button(t("Reset demo","إعادة المحاكاة"),()=>{alert=false;online=true;update();});
    const connection=el("label","ms-switch"), check=el("input");check.type="checkbox";check.checked=true;check.addEventListener("change",()=>{online=check.checked;update();});connection.append(check,el("span","",t("Simulated connection","اتصال افتراضي")));
    controlsWrap.append(connection);
    names.forEach((name,i)=>{const l=el("label","ms-switch"),c=el("input");c.type="checkbox";c.checked=true;c.addEventListener("change",()=>{enabled[i]=c.checked;update();});l.append(c,el("span","",name));controlsWrap.append(l);});
    function update(){check.checked=online;state.dataset.alert=String(alert&&online);state.replaceChildren(el("span","v40-state-dot"),el("strong","",!online?t("Connection unavailable","الاتصال غير متاح"):alert?t("Example notification","إشعار تجريبي"):t("Monitoring","المراقبة")),el("p","",!online?t("Offline requirement illustrated","تمثيل لمتطلب العمل دون اتصال"):alert?t("Sensor event received by demo","استقبل النموذج حدث المستشعر"):t("Waiting for a simulated event","بانتظار حدث افتراضي")));
      channel.replaceChildren(...names.map((name,i)=>{const l=el("div","v40-channel");l.append(el("span","",name),el("strong","",!enabled[i]?t("Off","متوقف"):alert&&online?t("Simulated","محاكاة"):t("Ready","جاهز")));return l;}));
      log.replaceChildren(...[t("App initialized","تهيئة التطبيق"),...(alert?[t("Example sensor event generated","توليد حدث مستشعر افتراضي"),online?t("Selected channels activated in demo","تفعيل القنوات المحددة في المحاكاة"):t("Connection unavailable in demo","الاتصال غير متاح في المحاكاة")]:[])].map(x=>el("div","v40-log-item",x)));
      read.textContent=alert&&online?t("This illustrates how the requirements connect a sensor event to accessible notifications.","يوضّح هذا كيف تربط المتطلبات حدث المستشعر بإشعارات تراعي إمكانية الوصول."):t("Change preferences or simulate an event to explore the workflow.","غيّر التفضيلات أو حاكِ حدثًا لاستكشاف سير العمل.");
    }
    body.append(grid2(phone,card(t("Simulation controls","التحكم بالمحاكاة"),controlsWrap,send,reset,read)),smallText(t("Concept demonstration from the UML design; no real sensors, emergency alerts, audio, vibration or offline functionality are used.","محاكاة تصميم UML؛ لا تستخدم مستشعرات أو تنبيهات طوارئ أو صوتًا أو اهتزازًا أو خاصية عمل دون اتصال فعلية.")));update();
  }
  function flight40(t,body){
    const cities=["JED","RUH","DMM"],cityNames=[t("Jeddah · JED","جدة · JED"),t("Riyadh · RUH","الرياض · RUH"),t("Dammam · DMM","الدمام · DMM")],inventory=[["F-101","JED","RUH","09:20","11:05",340],["F-102","JED","RUH","14:15","16:00",420],["F-103","RUH","JED","08:40","10:25",360],["F-104","JED","DMM","12:10","14:15",490],["F-105","DMM","RUH","17:00","18:10",230],["F-106","RUH","DMM","10:15","11:25",260]];
    let from=0,to=1,seats=1;const records=[],list=el("div","v40-flight-results"),count=el("p","ms-note"),bookings=el("div","v40-records"),sql=el("div"),status=el("p","ms-readout");
    status.setAttribute("aria-live","polite");
    const form=el("div","v40-flight-form");form.append(selectField(t("From","من"),cityNames,0,i=>{from=i;show();}),selectField(t("To","إلى"),cityNames,1,i=>{to=i;show();}),selectField(t("Travellers","المقاعد"),["1","2","3","4"],0,i=>{seats=i+1;show();}));
    function displayRecords(){bookings.replaceChildren(...(records.length?records.map(r=>{const d=el("div","v40-record");d.append(el("strong","",r.id),el("span","",r.flight+" · "+r.seats+" "+t("seats","مقاعد")),el("strong","",n(r.price)+" SAR"));return d;}):[smallText(t("No demo bookings yet.","لا توجد حجوزات تجريبية بعد."))]));}
    function show(){const matches=inventory.filter(r=>r[1]===cities[from]&&r[2]===cities[to]);count.textContent=matches.length+" "+t("demo flights found","رحلات تجريبية مطابقة");list.replaceChildren(...matches.map(r=>{const d=el("div","v40-flight"),route=el("div","v40-route"),a=el("div"),b=el("div"),line=el("span","v40-route-line");a.append(el("strong","",r[3]),el("span","",r[1]));b.append(el("strong","",r[4]),el("span","",r[2]));route.dir="ltr";route.append(a,line,b);const footer=el("div","v40-flight-footer");footer.append(el("strong","",n(r[5]*seats)+" SAR"),action(t("Demo booking","حجز تجريبي"),()=>{records.push({id:"B-"+String(records.length+1).padStart(3,"0"),flight:r[0],seats,price:r[5]*seats});displayRecords();status.textContent=t("Created a demo BOOKING record linked to FLIGHT ","أُنشئ سجل BOOKING تجريبي مرتبط بالرحلة ")+r[0];}));d.append(el("span","v40-flight-id",r[0]),route,footer);return d;}));if(!matches.length)list.append(smallText(t("Choose another route to explore the sample inventory.","اختر مسارًا آخر لاستكشاف الرحلات التجريبية.")));
      sql.replaceChildren(safeCode("SELECT FlightID, DepartureCity, ArrivalCity, Price\nFROM FLIGHT\nWHERE DepartureCity = '"+cities[from]+"'\n  AND ArrivalCity = '"+cities[to]+"';"));
    }
    const top=el("div","v40-flight-hero");top.append(el("h3","",t("Find a flight","ابحث عن رحلة")),form);
    const detail=el("details","v40-detail");detail.append(el("summary","",t("How the database works","كيف تعمل قاعدة البيانات")),picture("book-a-flight/flight-relational-schema.png",t("Original relational schema","المخطط العلائقي الأصلي")),el("h3","ms-subtitle",t("Search query","استعلام البحث")),sql,smallText(t("BOOKING.FID references FLIGHT.FlightID. The original schema also relates airlines, employees, customers and reservations.","يشير BOOKING.FID إلى FLIGHT.FlightID، ويربط المخطط الأصلي أيضًا شركات الطيران والموظفين والعملاء والحجوزات.")));
    status.textContent=t("Choose a demo flight to create a linked record.","اختر رحلة تجريبية لإنشاء سجل مرتبط.");body.append(top,count,list,card(t("Booking records","سجلات الحجز"),bookings,status),detail,smallText(t("All flights, times and prices are synthetic examples. No real bookings, payments or passenger data.","جميع الرحلات والأوقات والأسعار أمثلة اصطناعية. لا حجز فعلي أو دفع أو بيانات مسافرين.")));show();displayRecords();
  }
  function garbage40(t,body){
    const names=classes.map(x=>t(...x)),totals=matrix.map(r=>r.reduce((a,b)=>a+b,0)),total=totals.reduce((a,b)=>a+b,0),correct=matrix.reduce((a,r,i)=>a+r[i],0);
    const plot=el("div","v40-matrix"),detail=el("div","v40-class-detail"),cells=[];let selected=4;
    plot.dir="ltr";plot.append(el("span","v40-matrix-key",""));names.forEach((_,i)=>plot.append(el("span","v40-matrix-key",String(i+1))));
    matrix.forEach((row,y)=>{plot.append(el("span","v40-matrix-key",String(y+1)));row.forEach((v,x)=>{const ratio=v/totals[y],b=button(v?String(v):"·",()=>show(y,x));b.classList.add("v40-matrix-cell");b.style.setProperty("--intensity",String(Math.sqrt(ratio)));b.dataset.diagonal=String(x===y);b.setAttribute("aria-label",names[y]+" → "+names[x]+": "+v);cells.push(b);plot.append(b);});});
    const selector=selectField(t("Actual class","الفئة الفعلية"),names,selected,i=>show(i,i));
    function show(y,x){selected=y;cells.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===y*12+x)));let count=matrix[y][x],r=matrix[y][y]/totals[y],errors=totals[y]-matrix[y][y];const split=el("div","v40-split");const right=el("span","v40-split-correct");right.style.width=r*100+"%";split.append(right,el("span","v40-split-error"));
      detail.replaceChildren(el("h3","ms-subtitle",names[y]+" → "+names[x]),metricStrip([[t("Selected cell","الخلية المختارة"),String(count)],[t("Correct in class","الصحيح ضمن الفئة"),n(r*100,1)+"%"]]),split,el("p","ms-note",matrix[y][y]+" "+t("correct","صحيح")+" · "+errors+" "+t("other predictions","تصنيفات أخرى")),el("h3","ms-subtitle",t("Most frequent confusions","أكثر التصنيفات الخاطئة")), ...matrix[y].map((v,j)=>[names[j],v,j]).filter(a=>a[2]!==y&&a[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(a=>{const d=el("div","v40-record");d.append(el("span","",a[0]),el("strong","",String(a[1])));return d;}));
    }
    const key=el("div","v40-class-key");names.forEach((name,i)=>key.append(button((i+1)+". "+name,()=>show(i,i))));
    body.append(metricStrip([[t("Dataset images","صور مجموعة البيانات"),"15,561"],[t("Classes","الفئات"),"12"],[t("Reported validation accuracy","دقة التحقق المبلّغ عنها"),"93.4%"]]),card(t("CNN confusion matrix","مصفوفة الالتباس لنموذج CNN"),smallText(t("Rows: actual class · columns: predicted class","الصفوف: الفئة الفعلية · الأعمدة: الفئة المتوقعة")),plot,key,selector,detail),card(t("Matrix sample distribution","توزيع عينات المصفوفة"),metricStrip([[t("Samples in matrix","عينات المصفوفة"),n(total)],[t("Correct in matrix","الصحيح في المصفوفة"),n(correct/total*100,1)+"%"]]),columns(totals.map((v,i)=>[String(i+1),v]),Math.max(...totals),v=>n(v),i=>show(i,i))),smallText(t("Counts are from the original CNN confusion matrix. Its accuracy is distinct from the reported validation accuracy.","الأعداد من مصفوفة الالتباس الأصلية. دقتها منفصلة عن دقة التحقق المبلّغ عنها.")));show(4,4);
  }
  function depression40(t,body){
    const names=[t("Logistic regression","الانحدار اللوجستي"),t("Decision tree","شجرة القرار"),t("Random forest","الغابة العشوائية")],mats=[[110,1960,96,3409],[90,1980,91,3414],[110,1960,96,3409]],auc=[.58,.55,.55];
    const view=el("div","ms-inner");body.append(controls([t("Classification","التصنيف"),t("Regression","الانحدار"),t("Clustering","التجميع")],show),view);
    function show(i){view.replaceChildren();if(i===0){const selected=el("div","v40-class-detail");function model(j){const [tn,fp,fn,tp]=mats[j],hm=el("div","v40-binary");[tn,fp,fn,tp].forEach((v,k)=>{const d=el("div","v40-binary-cell");d.dataset.correct=String(k===0||k===3);d.append(el("span","",[t("Actual no / predicted no","فعلي لا / متوقع لا"),t("Actual no / predicted yes","فعلي لا / متوقع نعم"),t("Actual yes / predicted no","فعلي نعم / متوقع لا"),t("Actual yes / predicted yes","فعلي نعم / متوقع نعم")][k]),el("strong","",n(v)));hm.append(d);});selected.replaceChildren(el("h3","ms-subtitle",names[j]),hm,metricStrip([[t("True-negative rate","نسبة السلبيات الصحيحة"),n(tn/(tn+fp)*100,1)+"%"],[t("True-positive rate","نسبة الإيجابيات الصحيحة"),n(tp/(tp+fn)*100,1)+"%"]]),smallText(t("The matrix illustrates many false positives. These results are not suitable for individual assessment.","توضح المصفوفة كثرة الإيجابيات الخاطئة. هذه النتائج غير مناسبة لتقييم الأفراد.")));}
      view.append(grid2(card(t("Model comparison · AUC","مقارنة النماذج · AUC"),columns(names.map((name,j)=>[name,auc[j]]),1,v=>n(v,2),model,.5),smallText(t("Dashed line: chance reference (0.50).","الخط المتقطع: المرجع العشوائي (0.50).")),picture("student-depression/ettizan-roc-curve.png",t("Original ROC plot","رسم ROC الأصلي"))),card(t("Confusion matrix","مصفوفة الالتباس"),selectField(t("Model","النموذج"),names,0,model),selected)));model(0);
    }else if(i===1){view.append(card(t("Explained variation","التباين المُفسَّر"),metricStrip([["R²","0.0179"],[t("Adjusted R²","معامل التحديد المعدّل"),"0.0172"]]),columns([["R²",1.79],[t("Unexplained","غير مفسّر"),98.21]],100,v=>n(v,2)+"%",null),smallText(t("The documented regression explained only 1.79% of variation; association is not causation.","فسّر الانحدار الموثّق 1.79% فقط من التباين؛ الارتباط لا يعني السببية."))));}else{view.append(metricStrip([[t("Selected clusters","المجموعات المختارة"),"2"],[t("Silhouette score","معامل التماسك"),"≈ 0.18"]]),grid2(card(t("Cluster separation · PCA","فصل المجموعات · PCA"),picture("student-depression/ettizan-kmeans-pca.png",t("Original PCA plot","رسم PCA الأصلي"))),card(t("Elbow method","طريقة الكوع"),picture("student-depression/ettizan-elbow-method.png",t("Original elbow plot","رسم الكوع الأصلي")))),smallText(t("Weak separation; the clusters are not clinical categories.","الفصل محدود؛ لا تمثل المجموعات فئات تشخيصية.")));}}show(0);
  }

  function habits40(t,body){
    const rows=[[t("Quiet room","غرفة هادئة"),91.259],[t("Co-learning","دراسة جماعية"),90.176],[t("Library","مكتبة"),90.071],[t("Cafe","مقهى"),88.611],[t("Dorm","السكن"),85.628]],read=el("p","ms-readout"),heatmap=el("div","ms-heat"),heatRead=el("p","ms-readout");read.setAttribute("aria-live","polite");heatRead.setAttribute("aria-live","polite");function choose(i){read.textContent=rows[i][0]+" · "+n(rows[i][1],3)+" "+t("average exam score","متوسط درجة الاختبار");}
    const hours=[4,6,8,10,12],times=[0,3,6,9],cells=[];heatmap.append(el("span","ms-heat-label",""));hours.forEach(h=>heatmap.append(el("span","ms-heat-label",String(h))));heat.forEach((row,y)=>{heatmap.append(el("span","ms-heat-label",String(times[y])));row.forEach((v,x)=>{const b=button(n(v,1),()=>select(y,x));b.classList.add("ms-heat-cell");b.style.setProperty("--tone",String((v-87)/7));cells.push(b);heatmap.append(b);});});
    function select(y,x){cells.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===y*5+x)));heatRead.textContent=t("Sleep bin","فئة النوم")+" "+hours[x]+" · "+t("Time management bin","فئة إدارة الوقت")+" "+times[y]+" · "+n(heat[y][x],3);}
    const detail=el("details","v40-detail");detail.append(el("summary","",t("More Tableau analysis","المزيد من تحليلات Tableau")),grid2(card(t("Diet and exercise","الغذاء والنشاط"),picture("student-habits-performance/diet-exercise.png",t("Original Tableau chart","رسم Tableau الأصلي"))),card(t("Motivation","الدافعية"),picture("student-habits-performance/motivation.png",t("Original Tableau chart","رسم Tableau الأصلي")))));
    body.append(grid2(card(t("Exam scores by study environment","درجات الاختبار حسب بيئة الدراسة"),columns(rows,100,v=>n(v,1),choose),read),card(t("Sleep and time management","النوم وإدارة الوقت"),smallText(t("Columns: sleep bins · rows: time management bins","الأعمدة: فئات النوم · الصفوف: فئات إدارة الوقت")),heatmap,heatRead)),detail,smallText(t("Observed group averages from the original Tableau dashboard, not causal effects.","متوسطات مرصودة من لوحة Tableau الأصلية، وليست آثارًا سببية.")));choose(0);select(0,0);
  }
  function urban40(t,body){
    const rows=[[t("Riyadh","الرياض"),1409],[t("Makkah","مكة المكرمة"),1017],[t("Other regions","بقية المناطق"),3212]],read=el("p","ms-readout");function choose(i){read.textContent=rows[i][0]+" · "+n(rows[i][1])+" · "+n(rows[i][1]/5638*100,1)+"%";}
    const edu=card(t("Kindergarten schools · 2025","مدارس رياض الأطفال · 2025"),metricStrip([[t("National total","الإجمالي الوطني"),"5,638"]]),columns(rows,5638,v=>n(v),choose),read,picture("urban/education.webp",t("Original education dashboard","لوحة التعليم الأصلية")));choose(0);
    const pop=card(t("Population change","التغير السكاني"),metricStrip([[t("2015 · approx.","2015 · تقريبًا"),"29.8M"],[t("2025 · approx.","2025 · تقريبًا"),"37M"]]),columns([["2015",29.8],["2025",37]],40,v=>n(v,1)+"M",null),smallText(t("Approx. +24% between reported endpoints.","زيادة تقارب 24% بين طرفي الفترة.")),picture("urban/population.webp",t("Original population dashboard","لوحة السكان الأصلية")));
    body.append(grid2(edu,pop),smallText(t("Counts describe distribution, not service adequacy. Population endpoints do not constitute an annual series.","تصف الأعداد التوزيع لا كفاية الخدمات. طرفا الفترة لا يمثلان سلسلة سنوية.")));
  }

  function mansha40(t,body){
    const r=[[t("Manufacturing place","بلد التصنيع"),.71],[t("Ingredients","المكونات"),8.24],[t("Images","الصور"),84.91]],read=el("p","ms-readout");function choose(i){read.textContent=r[i][0]+" · "+n(r[i][1],2)+"% "+t("field coverage, not accuracy","تغطية الحقل، وليست دقة");}
    const quality=card(t("Catalogue completeness","اكتمال الدليل"),columns(r,100,v=>n(v,2)+"%",choose),read);choose(0);
    const state=el("p","ms-readout");function select(i){state.textContent=i?t("“Made in Italy” is unverified textual evidence from the documented example; check the package.","Made in Italy دليل نصي غير محقّق من المثال الموثّق؛ تحقّق من العبوة."):t("The barcode prefix identifies the assigning organization, not the manufacturing country.","بادئة الباركود تحدد جهة تخصيص الرقم، ولا تثبت بلد التصنيع.");}select(0);
    body.append(metricStrip([[t("Saudi-tagged records","سجلات موسومة بالسعودية"),"17,849"],[t("OCR label runs","قراءات OCR"),"800"]]),grid2(quality,card(t("Origin evidence","أدلة المنشأ"),picture("mansha/mansha-result.webp",t("Actual Mansha interface","واجهة منشأ الفعلية")),controls([t("Barcode prefix","بادئة الباركود"),t("Label text","نص الملصق")],select),state)),smallText(t("Original catalogue audit. OCR used 100 labels; extracted results were not merged as confirmed facts.","تدقيق الدليل الأصلي. استُخدم 100 ملصق في OCR؛ لم تُدمج النتائج المستخرجة كحقائق مؤكدة.")));
  }
  const configs={
    safepath:["SafePath","مَأْمَن","System design prototype","نموذج تصوّري لتصميم النظام",safePath40],
    flight:["Book a Flight","حجز الرحلات","Relational database explorer","استكشاف قاعدة البيانات العلائقية",flight40],
    garbage:["ReVision","أَثَر","Model evaluation explorer","استكشاف تقييم النموذج",garbage40],
    depression:["Student Mental Health Analytics","اتّزان","Research results explorer","استكشاف نتائج الدراسة",depression40],
    habits:["Beyond Grades","سِياق","Interactive analytical dashboard","لوحة تحليلية تفاعلية",habits40],
    urban:["Urban Pulse","نبض المدن","Regional indicators explorer","استكشاف المؤشرات الإقليمية",urban40],
    mansha:["Mansha","مَنشأ","Catalogue and evidence explorer","استكشاف الدليل والأدلة",mansha40]
  };
  window.renderPortfolioMiniSystem=function(page,primary,body,lang){
    const cfg=configs[page];if(!cfg)return;const t=(en,ar)=>lang==="ar"?ar:en;
    const figures=[...primary.querySelectorAll("figure"),...body.querySelectorAll(".case-visuals figure")];const groups=[...new Set(figures.map(f=>f.parentElement))];
    const original=el("details","ms-originals");original.append(el("summary","",t("View original project evidence","عرض الأدلة الأصلية للمشروع")));const grid=el("div","case-visuals ms-original-grid");figures.forEach(f=>grid.append(f));original.append(grid);groups.forEach(g=>{if(g!==primary&&!g.children.length)g.remove();});
    const panel=el("section","ms-panel");const heading=el("div","ms-header");heading.append(el("p","ms-project-name",t(cfg[0],cfg[1])),el("h2","",t(cfg[2],cfg[3])));const demo=el("div","ms-content");panel.append(heading,demo);cfg[4](t,demo);
    primary.hidden=false;primary.classList.add("ms-primary");primary.replaceChildren(panel);if(figures.length)primary.append(original);
  };
})();
