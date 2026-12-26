"use strict";
const $=id=>document.getElementById(id);
const DAY=86400000;
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const iso=d=>d.toISOString().slice(0,10);
const fmtDate=s=>new Date(s+"T00:00:00").toLocaleDateString(lang==="ar"?"ar-EG":"en-GB",{day:"numeric",month:"short",year:"numeric"});
const uid=()=>Math.random().toString(36).slice(2,9);
let lang=localStorage.getItem("ribat-lang")||"en";

const T={
en:{navDash:"Dashboard",navHorses:"Horses",navHealth:"Health",navFeed:"Feeding",navBill:"Billing",navLessons:"Lessons",navGuide:"Guide",navFaq:"FAQ",printBoard:"Print stable board",eyebrow:"THE STABLE COMMAND STUDIO",heroTitle:"Run your stable like a command post.",heroLede:"Small boarding stables and riding schools lose money and trust in the gaps: a missed vaccination, a farrier visit nobody booked, feed guessed by the scoop, boarding invoices argued over WhatsApp. Ribat closes every gap — horses, health, feeding, billing, lessons and daily rounds in one bilingual studio, entirely in your browser.",openDash:"Open the dashboard",loadSample:"Load sample stable",statModules:"working modules",statLang:"full RTL bilingual",statBackend:"backend & accounts",statLocal:"local & private",heroSub:"EST. FOR HORSEMEN",heroCard1T:"Due this week",heroCard2T:"Occupancy",adSlot:"Advertisement space — your sponsor here",dashEyebrow:"COMMAND DASHBOARD",dashTitle:"Today at the stable",dashLede:"One glance: who is here, what is overdue, what is owed, and what happens today. Everything below feeds this board.",alertsTitle:"Needs attention",todayTitle:"Today & next 7 days",stableName:"Stable name",stallsTotal:"Total stalls",currency:"Currency",exportJson:"Export backup (JSON)",importJson:"Import backup",clearAll:"Clear all data",horsesEyebrow:"HORSE REGISTRY",horsesTitle:"Every horse, one card",horsesLede:"Owner, stall, breed, weight, temperament and status — searchable in seconds when an owner calls or a vet arrives.",fName:"Horse name *",fOwner:"Owner",fBreed:"Breed",fSex:"Sex",fAge:"Age (years)",fWeight:"Weight (kg)",fStall:"Stall",fStatus:"Status",fTemp:"Temperament",fBoard:"Monthly board",addHorse:"Add horse",searchHorses:"Search name, owner, stall…",healthEyebrow:"HEALTH CALENDAR",healthTitle:"Never miss a due date again",healthLede:"Vaccinations, deworming, farrier, dental and vet visits with automatic next-due dates. Overdue items turn red on the dashboard until they are done.",fHorse:"Horse",fType:"Type",fDate:"Date done",fInterval:"Repeat every (days)",fNote:"Note",addEvent:"Record & schedule next",feedEyebrow:"FEEDING STUDIO",feedTitle:"Feed by weight, not by guess",feedLede:"A transparent ration model from body weight and workload: hay, concentrate, cost per day and month — then a whole-stable feed-room shopping list.",fWork:"Workload",hayPrice:"Hay price / kg",concPrice:"Concentrate price / kg",mealsDay:"Meals per day",feedRoomTitle:"Feed-room shopping list",feedRoomLede:"Aggregated for every horse in work, using each horse's saved workload.",copyList:"Copy list",billEyebrow:"BOARDING & BILLING",billTitle:"Invoices owners cannot argue with",billLede:"Monthly board plus extras — farrier, transport, lessons, medication — turned into a clean printable invoice with paid / unpaid tracking.",fMonth:"Month",extraLabel:"Extra (label)",extraAmount:"Extra amount",addExtra:"Add extra",makeInvoice:"Create invoice",invoicesTitle:"Invoices",lessonsEyebrow:"LESSONS & ARENA",lessonsTitle:"A timetable that protects your school horses",lessonsLede:"Book riders, instructors and horses by the hour. Ribat warns you before a school horse is worked past its daily limit.",fDay:"Day",fTime:"Time",fRider:"Rider",fInstructor:"Instructor",fDuration:"Duration (min)",maxHours:"Max horse hours / day",addLesson:"Book lesson",roundsEyebrow:"DAILY ROUNDS & CONDITION",roundsTitle:"Morning and evening, nothing forgotten",roundsLede:"A generated rounds checklist from your actual horses and due items, plus weight and body-condition tracking with a girth-tape estimator.",printRounds:"Print rounds",weightTitle:"Weight & condition",girthCm:"Heart girth (cm)",lengthCm:"Body length (cm)",bcs:"Body condition (1–9)",saveWeight:"Save measurement",guideEyebrow:"STABLE GUIDE",guideTitle:"Good stablekeeping, in nine habits",faqTitle:"Questions, answered plainly",footerNote:"Estimates in Ribat (rations, weight, due dates) are planning aids, not veterinary advice. Always confirm health, feeding and medication decisions with your veterinarian.",
kpiHorses:"Horses in stable",kpiOcc:"Stall occupancy",kpiOverdue:"Overdue health items",kpiDueWeek:"Due in 7 days",kpiOwed:"Unpaid invoices",kpiRevenue:"Collected (all time)",kpiLessons:"Lessons / week",kpiFeedCost:"Feed cost / day",stallsFree:"stalls free",items:"items",invoicesWord:"invoices",lessonsWord:"lessons",allHorses:"all horses",noAlerts:"Nothing overdue. The stable is calm.",noUpcoming:"Nothing due in the next 7 days.",overdueBy:"overdue by",days:"days",dueIn:"due in",dueToday:"due today",lastDone:"last done",nextDue:"next due",markDone:"Done today",remove:"Remove",edit:"Edit",save:"Save",all:"All",yearsOld:"yrs",kg:"kg",stall:"Stall",owner:"Owner",board:"Board",perMonth:"/ month",noHorses:"No horses yet. Add your first horse above, or load the sample stable.",noEvents:"No health records yet.",needHorse:"Add a horse first.",needName:"Give the horse a name first.",horseAdded:"Horse added.",horseUpdated:"Horse updated.",eventAdded:"Recorded — next due date scheduled.",sampleLoaded:"Sample stable loaded.",cleared:"All data cleared.",confirmClear:"Delete ALL stable data? Export a backup first if unsure.",exported:"Backup exported.",imported:"Backup imported.",badFile:"That file is not a Ribat backup.",copied:"Copied to clipboard.",invoiceMade:"Invoice created.",paid:"Paid",unpaid:"Unpaid",markPaid:"Mark paid",markUnpaid:"Mark unpaid",print:"Print",invoice:"Invoice",billedTo:"Billed to",monthlyBoard:"Monthly board",total:"Total",thankYou:"Thank you for trusting us with your horse.",noInvoices:"No invoices yet.",collected:"Collected",outstanding:"Outstanding",thisMonth:"Invoiced this month",needExtra:"Enter an extra label and amount.",lessonBooked:"Lesson booked.",needRider:"Enter the rider's name.",warnLimit:"would exceed the daily limit",warnClash:"already has a lesson at that time",weightSaved:"Measurement saved.",estWeight:"Estimated weight",bcsVerdict:["Very thin — veterinary review advised","Thin — increase forage, recheck in 2 weeks","Moderately thin — small ration increase","Moderate — ideal for most horses","Moderately fleshy — watch concentrate","Fleshy — reduce concentrate, add work","Fat — veterinary weight plan advised","Very fat — veterinary weight plan advised"],enterGirth:"Enter girth and length to estimate weight.",noWeights:"No measurements yet for this horse.",roundsDone:"rounds complete",morning:"Morning rounds",evening:"Evening rounds",hay:"Hay",concentrate:"Concentrate",perDay:"/ day",perMonthWord:"/ month",perMeal:"per meal",totalFeed:"Total feed",ofBodyWeight:"of body weight",week:"per week",month30:"per 30 days",feedRoomEmpty:"Add horses to build the shopping list.",statuses:["Boarding","School","Training","Resting","Quarantine","Away"],sexes:["Mare","Gelding","Stallion","Filly","Colt"],temps:["Calm","Forward","Sensitive","Green / young","Schoolmaster"],breeds:["Arabian","Thoroughbred","Warmblood","Quarter Horse","Andalusian / PRE","Friesian","Pony","Local / Baladi","Other"],eventTypes:["Vaccination","Deworming","Farrier","Dental","Vet check","Blood test","Other"],workloads:["Rest / maintenance","Light work","Moderate work","Heavy work","Lactating / growing"],days:["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],allStatuses:"All statuses",allTypes:"All types",upcomingOnly:"Upcoming & overdue",historyAll:"Full history"},
ar:{navDash:"لوحة القيادة",navHorses:"الخيول",navHealth:"الصحة",navFeed:"التغذية",navBill:"الفواتير",navLessons:"الدروس",navGuide:"الدليل",navFaq:"الأسئلة",printBoard:"طباعة لوحة الإسطبل",eyebrow:"استوديو قيادة الإسطبل",heroTitle:"أدر إسطبلك كأنه مركز قيادة.",heroLede:"الإسطبلات الصغيرة ومدارس الركوب تخسر المال والثقة في الفجوات: تطعيم فائت، زيارة حدّاد لم تُحجز، علف يُقدَّر بالمغرفة، وفواتير إيواء تُناقش على واتساب. رباط يغلق كل فجوة — الخيول والصحة والتغذية والفواتير والدروس والجولات اليومية في استوديو واحد ثنائي اللغة، داخل متصفحك بالكامل.",openDash:"افتح لوحة القيادة",loadSample:"حمّل إسطبلاً تجريبياً",statModules:"وحدات عاملة",statLang:"عربي/إنجليزي RTL كامل",statBackend:"خوادم وحسابات",statLocal:"محلي وخاص",heroSub:"لأهل الخيل",heroCard1T:"مستحق هذا الأسبوع",heroCard2T:"الإشغال",adSlot:"مساحة إعلانية — راعيك هنا",dashEyebrow:"لوحة القيادة",dashTitle:"اليوم في الإسطبل",dashLede:"نظرة واحدة: من هنا، وما تأخر، وما هو مستحق، وماذا يحدث اليوم. كل ما بالأسفل يغذّي هذه اللوحة.",alertsTitle:"يحتاج انتباهاً",todayTitle:"اليوم والأيام السبعة القادمة",stableName:"اسم الإسطبل",stallsTotal:"عدد البوكسات",currency:"العملة",exportJson:"تصدير نسخة احتياطية (JSON)",importJson:"استيراد نسخة",clearAll:"مسح كل البيانات",horsesEyebrow:"سجل الخيول",horsesTitle:"كل حصان، بطاقة واحدة",horsesLede:"المالك والبوكس والسلالة والوزن والمزاج والحالة — بحث في ثوانٍ عندما يتصل مالك أو يصل الطبيب البيطري.",fName:"اسم الحصان *",fOwner:"المالك",fBreed:"السلالة",fSex:"الجنس",fAge:"العمر (سنوات)",fWeight:"الوزن (كجم)",fStall:"البوكس",fStatus:"الحالة",fTemp:"المزاج",fBoard:"الإيواء الشهري",addHorse:"أضف حصاناً",searchHorses:"ابحث بالاسم أو المالك أو البوكس…",healthEyebrow:"تقويم الصحة",healthTitle:"لا تفوّت موعداً بعد اليوم",healthLede:"التطعيمات وطاردات الديدان والحدّاد والأسنان وزيارات البيطري مع حساب تلقائي للموعد القادم. المتأخر يظهر بالأحمر حتى يُنجز.",fHorse:"الحصان",fType:"النوع",fDate:"تاريخ الإنجاز",fInterval:"التكرار كل (يوم)",fNote:"ملاحظة",addEvent:"سجّل وجدول القادم",feedEyebrow:"استوديو التغذية",feedTitle:"علف بالوزن، لا بالتخمين",feedLede:"نموذج عليقة شفاف من وزن الجسم وحمل العمل: الدريس والمركّز والتكلفة اليومية والشهرية — ثم قائمة تسوّق غرفة العلف للإسطبل كاملاً.",fWork:"حمل العمل",hayPrice:"سعر الدريس / كجم",concPrice:"سعر المركّز / كجم",mealsDay:"وجبات باليوم",feedRoomTitle:"قائمة تسوّق غرفة العلف",feedRoomLede:"مجمعة لكل الخيول العاملة حسب حمل عمل كل حصان المحفوظ.",copyList:"انسخ القائمة",billEyebrow:"الإيواء والفواتير",billTitle:"فواتير لا يستطيع المالك الجدال فيها",billLede:"الإيواء الشهري مع الإضافات — حدّاد، نقل، دروس، أدوية — في فاتورة نظيفة قابلة للطباعة مع تتبع المدفوع وغير المدفوع.",fMonth:"الشهر",extraLabel:"إضافة (الوصف)",extraAmount:"مبلغ الإضافة",addExtra:"أضف إضافة",makeInvoice:"أنشئ فاتورة",invoicesTitle:"الفواتير",lessonsEyebrow:"الدروس والميدان",lessonsTitle:"جدول يحمي خيول مدرستك",lessonsLede:"احجز الفرسان والمدربين والخيول بالساعة. رباط ينبهك قبل تجاوز حد العمل اليومي لحصان المدرسة.",fDay:"اليوم",fTime:"الوقت",fRider:"الفارس",fInstructor:"المدرب",fDuration:"المدة (دقيقة)",maxHours:"أقصى ساعات للحصان / يوم",addLesson:"احجز درساً",roundsEyebrow:"الجولات اليومية والحالة",roundsTitle:"صباحاً ومساءً، لا شيء يُنسى",roundsLede:"قائمة جولات مولّدة من خيولك ومواعيدك الفعلية، مع تتبع الوزن وحالة الجسم ومقدّر شريط المحيط.",printRounds:"اطبع الجولات",weightTitle:"الوزن وحالة الجسم",girthCm:"محيط الصدر (سم)",lengthCm:"طول الجسم (سم)",bcs:"حالة الجسم (1–9)",saveWeight:"احفظ القياس",guideEyebrow:"دليل الإسطبل",guideTitle:"إدارة رشيدة في تسع عادات",faqTitle:"أسئلة وإجابات صريحة",footerNote:"تقديرات رباط (العليقة، الوزن، المواعيد) أدوات تخطيط وليست نصيحة بيطرية. أكّد دائماً قرارات الصحة والتغذية والأدوية مع طبيبك البيطري.",
kpiHorses:"خيول في الإسطبل",kpiOcc:"إشغال البوكسات",kpiOverdue:"بنود صحية متأخرة",kpiDueWeek:"مستحق خلال 7 أيام",kpiOwed:"فواتير غير مدفوعة",kpiRevenue:"المحصّل (إجمالاً)",kpiLessons:"دروس / أسبوع",kpiFeedCost:"تكلفة العلف / يوم",stallsFree:"بوكسات فارغة",items:"بند",invoicesWord:"فاتورة",lessonsWord:"درس",allHorses:"كل الخيول",noAlerts:"لا شيء متأخر. الإسطبل هادئ.",noUpcoming:"لا شيء مستحق خلال 7 أيام.",overdueBy:"متأخر منذ",days:"يوم",dueIn:"يستحق بعد",dueToday:"يستحق اليوم",lastDone:"آخر إنجاز",nextDue:"الموعد القادم",markDone:"أُنجز اليوم",remove:"حذف",edit:"تعديل",save:"حفظ",all:"الكل",yearsOld:"سنة",kg:"كجم",stall:"بوكس",owner:"المالك",board:"الإيواء",perMonth:"/ شهر",noHorses:"لا خيول بعد. أضف أول حصان بالأعلى، أو حمّل الإسطبل التجريبي.",noEvents:"لا سجلات صحية بعد.",needHorse:"أضف حصاناً أولاً.",needName:"أعطِ الحصان اسماً أولاً.",horseAdded:"أُضيف الحصان.",horseUpdated:"حُدّث الحصان.",eventAdded:"سُجّل — جُدول الموعد القادم.",sampleLoaded:"حُمّل الإسطبل التجريبي.",cleared:"مُسحت كل البيانات.",confirmClear:"حذف كل بيانات الإسطبل؟ صدّر نسخة احتياطية أولاً إن لم تكن متأكداً.",exported:"صُدّرت النسخة الاحتياطية.",imported:"استُوردت النسخة الاحتياطية.",badFile:"هذا الملف ليس نسخة رباط احتياطية.",copied:"نُسخ إلى الحافظة.",invoiceMade:"أُنشئت الفاتورة.",paid:"مدفوعة",unpaid:"غير مدفوعة",markPaid:"علّم مدفوعة",markUnpaid:"علّم غير مدفوعة",print:"طباعة",invoice:"فاتورة",billedTo:"إلى",monthlyBoard:"الإيواء الشهري",total:"المجموع",thankYou:"شكراً لثقتكم بنا في رعاية حصانكم.",noInvoices:"لا فواتير بعد.",collected:"المحصّل",outstanding:"المتبقي",thisMonth:"فواتير هذا الشهر",needExtra:"أدخل وصف الإضافة ومبلغها.",lessonBooked:"حُجز الدرس.",needRider:"أدخل اسم الفارس.",warnLimit:"سيتجاوز حد العمل اليومي",warnClash:"لديه درس في نفس الوقت",weightSaved:"حُفظ القياس.",estWeight:"الوزن المقدّر",bcsVerdict:["نحيف جداً — يُنصح بمراجعة بيطرية","نحيف — زد العلف الخشن وراجع بعد أسبوعين","نحيف معتدل — زيادة بسيطة في العليقة","معتدل — مثالي لأغلب الخيول","ممتلئ معتدل — راقب المركّز","ممتلئ — قلّل المركّز وزد العمل","سمين — يُنصح بخطة وزن بيطرية","سمين جداً — يُنصح بخطة وزن بيطرية"],enterGirth:"أدخل المحيط والطول لتقدير الوزن.",noWeights:"لا قياسات بعد لهذا الحصان.",roundsDone:"من الجولات مكتمل",morning:"جولة الصباح",evening:"جولة المساء",hay:"الدريس",concentrate:"المركّز",perDay:"/ يوم",perMonthWord:"/ شهر",perMeal:"لكل وجبة",totalFeed:"مجموع العلف",ofBodyWeight:"من وزن الجسم",week:"أسبوعياً",month30:"كل 30 يوماً",feedRoomEmpty:"أضف خيولاً لبناء قائمة التسوّق.",statuses:["إيواء","مدرسة","تدريب","راحة","حجر","خارج الإسطبل"],sexes:["فرس","مخصي","فحل","مهرة","مهر"],temps:["هادئ","نشيط","حساس","صغير / قيد التعليم","خبير مدرسة"],breeds:["عربي","ثوروبريد","وارم بلود","كوارتر هورس","أندلسي","فريزيان","بوني","محلي / بلدي","أخرى"],eventTypes:["تطعيم","طارد ديدان","حدّاد","أسنان","فحص بيطري","تحليل دم","أخرى"],workloads:["راحة / صيانة","عمل خفيف","عمل متوسط","عمل ثقيل","مرضعة / نامٍ"],days:["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"],allStatuses:"كل الحالات",allTypes:"كل الأنواع",upcomingOnly:"القادم والمتأخر",historyAll:"السجل الكامل"}};
const t=k=>T[lang][k]||k;

const DEFAULTS={stableName:"Ribat Stables",stalls:20,currency:"OMR",hayPrice:0.35,concPrice:0.55,maxHours:3,horses:[],events:[],invoices:[],lessons:[],weights:[],rounds:{}};
let S;
try{S=Object.assign({},DEFAULTS,JSON.parse(localStorage.getItem("ribat-v1")||"{}"))}catch(e){S=Object.assign({},DEFAULTS)}
const save=()=>localStorage.setItem("ribat-v1",JSON.stringify(S));
const money=n=>Number(n||0).toLocaleString(lang==="ar"?"ar-EG":"en-US",{maximumFractionDigits:2})+" "+S.currency;
const horse=id=>S.horses.find(h=>h.id===id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600)}

const WORK=[{total:1.8,hayShare:.9},{total:2.0,hayShare:.75},{total:2.2,hayShare:.65},{total:2.5,hayShare:.55},{total:2.6,hayShare:.6}];
function ration(h,workIdx){const w=WORK[workIdx??h.work??1];const total=h.weight*w.total/100;const hay=total*w.hayShare;const conc=total-hay;const cost=hay*S.hayPrice+conc*S.concPrice;return{total,hay,conc,cost,pct:w.total}}

function sampleData(){
const now=today();const d=n=>iso(new Date(now.getTime()+n*DAY));
const H=[["Sahara","Ahmed Al-Balushi",0,0,7,460,"A1",0,0,120,2],["Layl","Fatima Al-Harthy",0,1,9,480,"A2",0,4,120,1],["Barq","Khalid Al-Saadi",1,1,6,520,"A3",2,1,150,3],["Noor","Maryam Al-Riyami",8,0,5,420,"A4",0,2,110,1],["Faris","School",8,1,12,500,"B1",1,4,0,2],["Jamila","School",6,0,10,380,"B2",1,0,0,1],["Rimal","Yusuf Al-Amri",0,2,8,470,"B3",0,1,140,2],["Dana","Sara Al-Kindi",8,3,3,340,"B4",3,3,90,0]];
S.horses=H.map(a=>({id:uid(),name:a[0],owner:a[1],breed:a[2],sex:a[3],age:a[4],weight:a[5],stall:a[6],status:a[7],temp:a[8],board:a[9],work:a[10]}));
const ev=(hi,type,doneAgo,interval,note)=>({id:uid(),horseId:S.horses[hi].id,type,date:d(-doneAgo),interval,note:note||""});
S.events=[ev(0,0,340,365,"Influenza + tetanus"),ev(0,2,38,42),ev(0,1,80,90),ev(1,2,45,42),ev(1,0,200,365),ev(2,2,20,35),ev(2,4,15,180,"Sound, fit for work"),ev(3,1,95,90),ev(4,2,10,42),ev(4,3,300,365),ev(5,0,360,365),ev(6,2,30,42),ev(7,1,30,90)];
S.invoices=[{id:uid(),horseId:S.horses[0].id,month:iso(now).slice(0,7),extras:[{label:"Farrier",amount:15}],total:135,paid:true,created:d(-5)},{id:uid(),horseId:S.horses[1].id,month:iso(now).slice(0,7),extras:[],total:120,paid:false,created:d(-4)},{id:uid(),horseId:S.horses[6].id,month:iso(now).slice(0,7),extras:[{label:"Transport",amount:25}],total:165,paid:false,created:d(-2)}];
S.lessons=[{id:uid(),day:0,time:"16:00",rider:"Huda",instructor:"Coach Salim",horseId:S.horses[4].id,dur:45},{id:uid(),day:0,time:"17:00",rider:"Omar",instructor:"Coach Salim",horseId:S.horses[5].id,dur:45},{id:uid(),day:2,time:"16:30",rider:"Lina",instructor:"Coach Rana",horseId:S.horses[4].id,dur:60},{id:uid(),day:4,time:"09:00",rider:"Group A",instructor:"Coach Rana",horseId:S.horses[5].id,dur:60},{id:uid(),day:5,time:"08:00",rider:"Trail ride",instructor:"Coach Salim",horseId:S.horses[4].id,dur:90}];
S.weights=S.horses.slice(0,4).flatMap((h,i)=>[{id:uid(),horseId:h.id,date:d(-60),kg:h.weight-12,bcs:4.5},{id:uid(),horseId:h.id,date:d(-30),kg:h.weight-5,bcs:5},{id:uid(),horseId:h.id,date:d(-2),kg:h.weight,bcs:5}]);
S.rounds={};
save();
}

const GUIDE={
en:[["The 2% rule","Most horses need total feed near 1.8–2.5% of body weight daily, mostly forage. Weigh hay for a week — scoops lie, scales do not."],["Farrier every 6 weeks","Hooves grow about 1 cm a month. A fixed 35–45 day farrier cycle prevents cracks, lost shoes and lameness that costs far more."],["Deworm by test, not habit","Modern practice targets treatment using faecal egg counts. Ask your vet for a yard programme instead of blind rotation."],["Vaccinate on paper","Keep one record per horse with batch numbers and dates. Owners, buyers and show organisers will ask — Ribat keeps it one tap away."],["Water before work","A horse drinks 25–55 litres a day, more in Gulf heat. Check troughs on every round; a dry trough is an emergency, not a chore."],["School-horse limits","Cap school horses at 2–3 working hours a day with a full rest day weekly. Sound, willing schoolmasters are a riding school's real capital."],["Condition-score monthly","Score every horse 1–9 monthly and photograph from the side. Trends catch problems months before ribs or crests announce them."],["Invoice on the 1st","Board, extras and due date on one clean invoice, sent the same day every month. Predictability ends most payment arguments."],["Quarantine newcomers","Two to three weeks separate, temperature twice daily, no shared buckets. One imported strangles case can close a yard for a season."]],
ar:[["قاعدة ٢٪","أغلب الخيول تحتاج علفاً إجمالياً قرب ١٫٨–٢٫٥٪ من وزن الجسم يومياً، أغلبه علف خشن. زِن الدريس أسبوعاً — المغارف تكذب والموازين لا."],["الحدّاد كل ٦ أسابيع","الحافر ينمو نحو ١ سم شهرياً. دورة ثابتة ٣٥–٤٥ يوماً تمنع التشقق وسقوط الحدوات والعرج الأغلى بكثير."],["طارد الديدان بالفحص لا بالعادة","الممارسة الحديثة تعالج بناءً على عدّ بيوض الروث. اطلب من بيطريك برنامجاً للإسطبل بدل التناوب الأعمى."],["التطعيم على الورق","سجل واحد لكل حصان بأرقام التشغيلات والتواريخ. المالكون والمشترون ومنظمو البطولات سيطلبونه — رباط يجعله على بُعد نقرة."],["الماء قبل العمل","الحصان يشرب ٢٥–٥٥ لتراً يومياً، وأكثر في حر الخليج. افحص المشارب في كل جولة؛ المشرب الجاف طارئ لا مهمة عابرة."],["حدود خيول المدرسة","حدّد خيول المدرسة بساعتين إلى ثلاث يومياً مع يوم راحة كامل أسبوعياً. الخيول السليمة الراغبة هي رأس مال مدرسة الركوب الحقيقي."],["قيّم الحالة شهرياً","قيّم كل حصان ١–٩ شهرياً وصوّره من الجانب. الاتجاهات تلتقط المشاكل قبل أشهر من ظهور الأضلاع أو الرقبة."],["الفاتورة في أول الشهر","الإيواء والإضافات وتاريخ الاستحقاق في فاتورة واحدة نظيفة، تُرسل في اليوم نفسه كل شهر. الانتظام ينهي أغلب جدال الدفع."],["اعزل القادمين الجدد","أسبوعان إلى ثلاثة منفصلين، حرارة مرتين يومياً، دون دلاء مشتركة. حالة خناق واحدة واردة قد تغلق إسطبلاً لموسم كامل."]]};
const FAQ={
en:[["Who is Ribat for?","Small boarding stables, riding schools and private yards — roughly 3 to 60 horses — that today run on paper, memory and WhatsApp threads. If missed due dates and invoice arguments sound familiar, it was built for you."],["Where is my data stored?","Entirely in your browser (localStorage) on your device. There is no account, no server and no tracking. Export a JSON backup regularly and keep it somewhere safe."],["Are the feeding numbers veterinary advice?","No. The ration model is a transparent planning estimate from body weight and workload. Confirm rations, supplements and any health decision with your veterinarian, especially for pregnant, growing, ill or very old horses."],["Can staff use it on their phones?","Yes — it is a responsive web page. Open the same address on any phone or tablet; each device keeps its own local copy, so use Export/Import to move data between devices."],["What does the buyer of this site get?","The complete source code and full ownership under the sale exception in the LICENSE, ready to rebrand, add accounts or cloud sync, and resell or run as a subscription service."]],
ar:[["لمن صُنع رباط؟","للإسطبلات الصغيرة ومدارس الركوب والإسطبلات الخاصة — من ٣ إلى ٦٠ حصاناً تقريباً — التي تعمل اليوم بالورق والذاكرة ومحادثات واتساب. إن بدت المواعيد الفائتة وجدال الفواتير مألوفة، فقد صُنع لك."],["أين تُحفظ بياناتي؟","بالكامل في متصفحك (localStorage) على جهازك. لا حساب ولا خادم ولا تتبع. صدّر نسخة JSON احتياطية بانتظام واحفظها في مكان آمن."],["هل أرقام التغذية نصيحة بيطرية؟","لا. نموذج العليقة تقدير تخطيطي شفاف من وزن الجسم وحمل العمل. أكّد العليقة والمكملات وأي قرار صحي مع بيطريك، خاصة للحوامل والنامية والمريضة وكبيرة السن."],["هل يستخدمه الطاقم على هواتفهم؟","نعم — صفحة ويب متجاوبة. افتح العنوان نفسه على أي هاتف أو لوحي؛ كل جهاز يحتفظ بنسخته المحلية، فاستخدم التصدير/الاستيراد لنقل البيانات."],["ماذا يحصل عليه مشتري هذا الموقع؟","الكود المصدري الكامل والملكية التامة بموجب استثناء البيع في الترخيص، جاهزاً لإعادة التسمية أو إضافة حسابات أو مزامنة سحابية، وإعادة بيعه أو تشغيله كخدمة اشتراك."]]};

function fillSelect(id,items,allLabel){const el=$(id);const v=el.value;el.innerHTML=(allLabel?`<option value="">${allLabel}</option>`:"")+items.map((x,i)=>`<option value="${i}">${esc(x)}</option>`).join("");if(v!=="")el.value=v}
function fillHorses(id){const el=$(id);const v=el.value;el.innerHTML=S.horses.map(h=>`<option value="${h.id}">${esc(h.name)}</option>`).join("");if(horse(v))el.value=v}
function dueInfo(e){const next=new Date(e.date+"T00:00:00").getTime()+e.interval*DAY;const diff=Math.round((next-today().getTime())/DAY);return{next:new Date(next),diff}}
function dueBadge(diff){if(diff<0)return`<span class="badge red">${t("overdueBy")} ${-diff} ${t("days")}</span>`;if(diff===0)return`<span class="badge gold">${t("dueToday")}</span>`;if(diff<=7)return`<span class="badge gold">${t("dueIn")} ${diff} ${t("days")}</span>`;return`<span class="badge green">${t("dueIn")} ${diff} ${t("days")}</span>`}

function renderDashboard(){
const occ=S.stalls?Math.round(S.horses.length/S.stalls*100):0;
const dues=S.events.map(e=>({e,...dueInfo(e)})).sort((a,b)=>a.diff-b.diff);
const overdue=dues.filter(x=>x.diff<0),week=dues.filter(x=>x.diff>=0&&x.diff<=7);
const unpaid=S.invoices.filter(i=>!i.paid),collected=S.invoices.filter(i=>i.paid).reduce((a,i)=>a+i.total,0);
const feedDay=S.horses.reduce((a,h)=>a+ration(h).cost,0);
const kpis=[[t("kpiHorses"),S.horses.length,`${Math.max(0,S.stalls-S.horses.length)} ${t("stallsFree")}`,""],[t("kpiOcc"),occ+"%",`${S.horses.length} / ${S.stalls}`,""],[t("kpiOverdue"),overdue.length,t("items"),overdue.length?"alert":""],[t("kpiDueWeek"),week.length,t("items"),""],[t("kpiOwed"),money(unpaid.reduce((a,i)=>a+i.total,0)),`${unpaid.length} ${t("invoicesWord")}`,unpaid.length?"alert":""],[t("kpiRevenue"),money(collected),t("invoicesWord"),""],[t("kpiLessons"),S.lessons.length,t("lessonsWord"),""],[t("kpiFeedCost"),money(feedDay),t("allHorses"),""]];
$("kpiGrid").innerHTML=kpis.map(k=>`<div class="kpi ${k[3]}"><b>${k[0]}</b><strong>${k[1]}</strong><span>${k[2]}</span></div>`).join("");
$("heroDue").textContent=overdue.length+week.length;
$("heroOcc").textContent=occ+"%";
$("heroStableName").textContent=S.stableName;
const line=x=>{const h=horse(x.e.horseId);return`<div class="list-item"><div><b>${esc(h?h.name:"?")}</b> — ${esc(t("eventTypes")[x.e.type])}<div class="meta">${t("nextDue")}: ${fmtDate(iso(x.next))}${x.e.note?" · "+esc(x.e.note):""}</div></div>${dueBadge(x.diff)}</div>`};
$("alertsList").innerHTML=overdue.length?overdue.map(line).join(""):`<p class="muted">${t("noAlerts")}</p>`;
$("upcomingList").innerHTML=week.length?week.map(line).join(""):`<p class="muted">${t("noUpcoming")}</p>`;
}

let editingId=null;
function renderHorses(){
const q=($("horseSearch").value||"").toLowerCase();const f=$("horseFilter").value;
const list=S.horses.filter(h=>(f===""||h.status==f)&&(h.name+" "+h.owner+" "+h.stall).toLowerCase().includes(q));
$("horseGrid").innerHTML=list.length?list.map(h=>`<article class="horse-card"><h3>${esc(h.name)} <span class="badge gold">${esc(t("statuses")[h.status])}</span></h3><div class="meta">${esc(t("breeds")[h.breed])} · ${esc(t("sexes")[h.sex])} · ${h.age} ${t("yearsOld")} · ${h.weight} ${t("kg")}<br>${t("stall")} ${esc(h.stall||"—")} · ${t("owner")}: ${esc(h.owner||"—")}<br>${esc(t("temps")[h.temp])} · ${esc(t("workloads")[h.work])}${h.board?`<br>${t("board")}: ${money(h.board)} ${t("perMonth")}`:""}</div><div class="row-actions"><button class="btn small outline" data-edit="${h.id}" type="button">${t("edit")}</button><button class="btn small danger" data-del-horse="${h.id}" type="button">${t("remove")}</button></div></article>`).join(""):`<p class="muted">${t("noHorses")}</p>`;
document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{const h=horse(b.dataset.edit);if(!h)return;editingId=h.id;$("hName").value=h.name;$("hOwner").value=h.owner;$("hBreed").value=h.breed;$("hSex").value=h.sex;$("hAge").value=h.age;$("hWeight").value=h.weight;$("hStall").value=h.stall;$("hStatus").value=h.status;$("hTemp").value=h.temp;$("hBoard").value=h.board;$("addHorseBtn").textContent=t("save");$("horses").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll("[data-del-horse]").forEach(b=>b.onclick=()=>{S.horses=S.horses.filter(h=>h.id!==b.dataset.delHorse);save();renderAll()});
}

function renderEvents(){
const f=$("eventFilter").value;
let list=S.events.map(e=>({e,...dueInfo(e)})).sort((a,b)=>a.diff-b.diff);
if(f==="upcoming")list=list.filter(x=>x.diff<=30);
$("eventList").innerHTML=list.length?list.map(x=>{const h=horse(x.e.horseId);return`<div class="list-item"><div><b>${esc(h?h.name:"?")}</b> — ${esc(t("eventTypes")[x.e.type])}<div class="meta">${t("lastDone")}: ${fmtDate(x.e.date)} · ${t("nextDue")}: ${fmtDate(iso(x.next))}${x.e.note?" · "+esc(x.e.note):""}</div></div><div class="row-actions">${dueBadge(x.diff)}<button class="btn small gold" data-done="${x.e.id}" type="button">${t("markDone")}</button><button class="btn small danger" data-del-ev="${x.e.id}" type="button">${t("remove")}</button></div></div>`}).join(""):`<p class="muted">${t("noEvents")}</p>`;
document.querySelectorAll("[data-done]").forEach(b=>b.onclick=()=>{const e=S.events.find(x=>x.id===b.dataset.done);if(e){e.date=iso(today());save();renderAll();toast(t("eventAdded"))}});
document.querySelectorAll("[data-del-ev]").forEach(b=>b.onclick=()=>{S.events=S.events.filter(x=>x.id!==b.dataset.delEv);save();renderAll()});
}

function renderFeeding(){
const h=horse($("fdHorse").value)||S.horses[0];
if(h){if($("fdHorse").value!==h.id)$("fdHorse").value=h.id;const work=Number($("fdWork").value||h.work||0);const r=ration(h,work);const meals=Number($("mealsDay").value);
$("rationOut").innerHTML=`<div class="big-num">${r.total.toFixed(1)} ${t("kg")} ${t("perDay")}</div><div class="muted">${r.pct}% ${t("ofBodyWeight")} · ${esc(h.name)} · ${h.weight} ${t("kg")}</div><div class="meter"><i style="width:${Math.round(r.hay/r.total*100)}%"></i></div><div>${t("hay")}: <b>${r.hay.toFixed(1)} ${t("kg")}</b> · ${t("concentrate")}: <b>${r.conc.toFixed(1)} ${t("kg")}</b></div><div class="muted">${(r.total/meals).toFixed(1)} ${t("kg")} ${t("perMeal")} × ${meals}</div><div>${money(r.cost)} ${t("perDay")} · <b>${money(r.cost*30)} ${t("perMonthWord")}</b></div>`}
else $("rationOut").innerHTML=`<p class="muted">${t("needHorse")}</p>`;
const hayDay=S.horses.reduce((a,x)=>a+ration(x).hay,0),concDay=S.horses.reduce((a,x)=>a+ration(x).conc,0);
$("feedRoomOut").innerHTML=S.horses.length?[[t("hay"),hayDay],[t("concentrate"),concDay]].map(x=>`<div class="list-item"><b>${x[0]}</b><span>${x[1].toFixed(1)} ${t("kg")} ${t("perDay")} · ${(x[1]*7).toFixed(0)} ${t("kg")} ${t("week")} · ${(x[1]*30).toFixed(0)} ${t("kg")} ${t("month30")}</span></div>`).join("")+`<div class="list-item"><b>${t("totalFeed")}</b><span>${money(S.horses.reduce((a,x)=>a+ration(x).cost,0)*30)} ${t("perMonthWord")}</span></div>`:`<p class="muted">${t("feedRoomEmpty")}</p>`;
}

let extras=[];
function renderBilling(){
$("extrasList").innerHTML=extras.map((x,i)=>`<div class="list-item"><span>${esc(x.label)}</span><span>${money(x.amount)} <button class="btn small danger" data-del-extra="${i}" type="button">${t("remove")}</button></span></div>`).join("");
document.querySelectorAll("[data-del-extra]").forEach(b=>b.onclick=()=>{extras.splice(Number(b.dataset.delExtra),1);renderBilling()});
const thisMonth=iso(today()).slice(0,7);
const sums=[[t("collected"),S.invoices.filter(i=>i.paid).reduce((a,i)=>a+i.total,0)],[t("outstanding"),S.invoices.filter(i=>!i.paid).reduce((a,i)=>a+i.total,0)],[t("thisMonth"),S.invoices.filter(i=>i.month===thisMonth).reduce((a,i)=>a+i.total,0)]];
$("billingSummary").innerHTML=sums.map(x=>`<div><b>${x[0]}</b><strong>${money(x[1])}</strong></div>`).join("");
$("invoiceList").innerHTML=S.invoices.length?[...S.invoices].reverse().map(inv=>{const h=horse(inv.horseId);return`<div class="list-item"><div><b>${esc(h?h.name:"?")}</b> · ${esc(inv.month)}<div class="meta">${t("billedTo")}: ${esc(h?h.owner:"—")}</div></div><div class="row-actions"><b>${money(inv.total)}</b><span class="badge ${inv.paid?"green":"red"}">${inv.paid?t("paid"):t("unpaid")}</span><button class="btn small outline" data-toggle-inv="${inv.id}" type="button">${inv.paid?t("markUnpaid"):t("markPaid")}</button><button class="btn small outline" data-print-inv="${inv.id}" type="button">${t("print")}</button><button class="btn small danger" data-del-inv="${inv.id}" type="button">${t("remove")}</button></div></div>`}).join(""):`<p class="muted">${t("noInvoices")}</p>`;
document.querySelectorAll("[data-toggle-inv]").forEach(b=>b.onclick=()=>{const i=S.invoices.find(x=>x.id===b.dataset.toggleInv);if(i){i.paid=!i.paid;save();renderAll()}});
document.querySelectorAll("[data-del-inv]").forEach(b=>b.onclick=()=>{S.invoices=S.invoices.filter(x=>x.id!==b.dataset.delInv);save();renderAll()});
document.querySelectorAll("[data-print-inv]").forEach(b=>b.onclick=()=>{showInvoice(S.invoices.find(x=>x.id===b.dataset.printInv));setTimeout(()=>window.print(),150)});
}
function showInvoice(inv){if(!inv)return;const h=horse(inv.horseId);const rows=[[t("monthlyBoard")+" — "+esc(h?h.name:""),h?h.board:0],...inv.extras.map(x=>[esc(x.label),x.amount])];
$("invoicePreview").innerHTML=`<div class="invoice"><h3>${esc(S.stableName)}</h3><div>${t("invoice")} · ${esc(inv.month)} · ${t("billedTo")}: ${esc(h?h.owner:"—")}</div><table>${rows.map(r=>`<tr><td>${r[0]}</td><td>${money(r[1])}</td></tr>`).join("")}</table><div class="total">${t("total")}: ${money(inv.total)}</div><p>${t("thankYou")}</p></div>`}

function renderLessons(){
$("weekGrid").innerHTML=t("days").map((d,di)=>{const ls=S.lessons.filter(l=>l.day===di).sort((a,b)=>a.time.localeCompare(b.time));const mins={};ls.forEach(l=>mins[l.horseId]=(mins[l.horseId]||0)+l.dur);
return`<div class="day-col"><h4>${esc(d)}</h4>${ls.map(l=>{const h=horse(l.horseId);const over=mins[l.horseId]>S.maxHours*60;return`<div class="lesson"><button data-del-lesson="${l.id}" type="button" aria-label="x">×</button><b>${esc(l.time)}</b> ${esc(l.rider)}<br><span class="muted">${esc(h?h.name:"?")} · ${esc(l.instructor)} · ${l.dur}m</span>${over?`<br><span class="badge red">${esc(h?h.name:"")} ${mins[l.horseId]/60}h</span>`:""}</div>`}).join("")}</div>`}).join("");
document.querySelectorAll("[data-del-lesson]").forEach(b=>b.onclick=()=>{S.lessons=S.lessons.filter(l=>l.id!==b.dataset.delLesson);save();renderAll()});
}

function roundsItems(shift){
const items=[];
S.horses.forEach(h=>{items.push(shift==="morning"?`${h.name}: ${lang==="ar"?"ماء وعلف صباحي وفحص سريع":"water, morning feed, quick check"} (${t("stall")} ${h.stall||"—"})`:`${h.name}: ${lang==="ar"?"علف مسائي وماء وبطانية حسب الجو":"evening feed, water, rug if needed"} (${t("stall")} ${h.stall||"—"})`)});
if(shift==="morning"){items.push(lang==="ar"?"تنظيف البوكسات وتجديد الفرشة":"Muck out stalls, top up bedding");items.push(lang==="ar"?"فحص المشارب والميدان والأسوار":"Check troughs, arena and fencing");
S.events.map(e=>({e,...dueInfo(e)})).filter(x=>x.diff<=0).forEach(x=>{const h=horse(x.e.horseId);items.push(`${h?h.name:"?"}: ${t("eventTypes")[x.e.type]} — ${t("dueToday")}`)})}
else{items.push(lang==="ar"?"إغلاق غرفة العلف والمخزن":"Lock feed room and tack room");items.push(lang==="ar"?"جولة ليلية أخيرة وإطفاء الأنوار":"Final night check, lights out")}
return items;
}
function renderRounds(){
const shift=$("roundShift").value||"morning";const key=iso(today())+"-"+shift;const done=S.rounds[key]||{};
const items=roundsItems(shift);
$("roundsList").innerHTML=items.map((x,i)=>`<label class="check-item ${done[i]?"done":""}"><input type="checkbox" data-round="${i}" ${done[i]?"checked":""}><span>${esc(x)}</span></label>`).join("");
const n=items.filter((_,i)=>done[i]).length;
$("roundsProgress").textContent=items.length?`${n}/${items.length} ${t("roundsDone")}`:"";
document.querySelectorAll("[data-round]").forEach(c=>c.onchange=()=>{S.rounds[key]=S.rounds[key]||{};S.rounds[key][c.dataset.round]=c.checked;save();renderRounds()});
}

function renderWeights(){
const h=horse($("wHorse").value)||S.horses[0];
const girth=Number($("girthCm").value),len=Number($("lengthCm").value),bcs=Number($("bcs").value);
const est=girth>0&&len>0?Math.round(girth*girth*len/11877):0;
const verdict=t("bcsVerdict")[Math.min(7,Math.max(0,Math.round(bcs)-1))];
$("weightOut").innerHTML=est?`<div class="big-num">${est} ${t("kg")}</div><div class="muted">${t("estWeight")} · BCS ${bcs}/9 — ${esc(verdict)}</div>`:`<p class="muted">${t("enterGirth")} · BCS ${bcs}/9 — ${esc(verdict)}</p>`;
const list=h?S.weights.filter(w=>w.horseId===h.id).sort((a,b)=>a.date.localeCompare(b.date)):[];
$("weightList").innerHTML=list.length?[...list].reverse().map(w=>`<div class="list-item"><span>${fmtDate(w.date)}</span><span><b>${w.kg} ${t("kg")}</b> · BCS ${w.bcs}/9 <button class="btn small danger" data-del-w="${w.id}" type="button">${t("remove")}</button></span></div>`).join(""):`<p class="muted">${t("noWeights")}</p>`;
document.querySelectorAll("[data-del-w]").forEach(b=>b.onclick=()=>{S.weights=S.weights.filter(w=>w.id!==b.dataset.delW);save();renderAll()});
const cv=$("weightChart"),ctx=cv.getContext("2d");ctx.clearRect(0,0,cv.width,cv.height);
if(list.length>1){const kgs=list.map(w=>w.kg),min=Math.min(...kgs)-10,max=Math.max(...kgs)+10;
ctx.strokeStyle="#c9a45c";ctx.lineWidth=3;ctx.beginPath();
list.forEach((w,i)=>{const x=30+i*(cv.width-60)/(list.length-1),y=cv.height-25-(w.kg-min)/(max-min)*(cv.height-50);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
ctx.stroke();ctx.fillStyle="#e4c887";ctx.font="13px Manrope";
list.forEach((w,i)=>{const x=30+i*(cv.width-60)/(list.length-1),y=cv.height-25-(w.kg-min)/(max-min)*(cv.height-50);ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();ctx.fillText(w.kg+"",x-12,y-10)})}
}

function renderGuideFaq(){
$("guideGrid").innerHTML=GUIDE[lang].map((g,i)=>`<article class="guide-card"><div class="num">${i+1}</div><h3>${esc(g[0])}</h3><p>${esc(g[1])}</p></article>`).join("");
$("faqList").innerHTML=FAQ[lang].map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("");
}

function applyLang(){
document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(T[lang][k])el.textContent=T[lang][k]});
document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.dataset.i18nPh)});
$("langBtn").textContent=lang==="ar"?"English":"العربية";
fillSelect("hBreed",t("breeds"));fillSelect("hSex",t("sexes"));fillSelect("hStatus",t("statuses"));fillSelect("hTemp",t("temps"));
fillSelect("horseFilter",t("statuses"),t("allStatuses"));
fillSelect("eType",t("eventTypes"));fillSelect("fdWork",t("workloads"));fillSelect("lDay",t("days"));
const ef=$("eventFilter");ef.innerHTML=`<option value="upcoming">${t("upcomingOnly")}</option><option value="all">${t("historyAll")}</option>`;
const rs=$("roundShift");const rv=rs.value;rs.innerHTML=`<option value="morning">${t("morning")}</option><option value="evening">${t("evening")}</option>`;if(rv)rs.value=rv;
renderGuideFaq();
}
function renderAll(){
["eHorse","fdHorse","iHorse","lHorse","wHorse"].forEach(fillHorses);
$("stableName").value=S.stableName;$("stallsTotal").value=S.stalls;$("currency").value=S.currency;
$("hayPrice").value=S.hayPrice;$("concPrice").value=S.concPrice;$("maxHours").value=S.maxHours;
const fh=horse($("fdHorse").value);if(fh)$("fdWork").value=fh.work;
renderDashboard();renderHorses();renderEvents();renderFeeding();renderBilling();renderLessons();renderRounds();renderWeights();
}

$("langBtn").onclick=()=>{lang=lang==="ar"?"en":"ar";localStorage.setItem("ribat-lang",lang);applyLang();renderAll()};
$("sampleBtn").onclick=()=>{sampleData();renderAll();toast(t("sampleLoaded"))};
$("printBoardBtn").onclick=()=>window.print();
$("printRoundsBtn").onclick=()=>window.print();
$("stableName").onchange=e=>{S.stableName=e.target.value||"Ribat Stables";save();renderDashboard()};
$("stallsTotal").onchange=e=>{S.stalls=Math.max(1,Number(e.target.value)||20);save();renderDashboard()};
$("currency").onchange=e=>{S.currency=e.target.value||"OMR";save();renderAll()};
$("hayPrice").onchange=e=>{S.hayPrice=Number(e.target.value)||0;save();renderAll()};
$("concPrice").onchange=e=>{S.concPrice=Number(e.target.value)||0;save();renderAll()};
$("maxHours").onchange=e=>{S.maxHours=Number(e.target.value)||3;save();renderLessons()};
$("clearBtn").onclick=()=>{if(confirm(t("confirmClear"))){S=Object.assign({},DEFAULTS,{seeded:true});extras=[];save();renderAll();toast(t("cleared"))}};
$("exportBtn").onclick=()=>{const blob=new Blob([JSON.stringify(S,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ribat-backup.json";a.click();toast(t("exported"))};
$("importFile").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{try{const data=JSON.parse(txt);if(!Array.isArray(data.horses))throw 0;S=Object.assign({},DEFAULTS,data);save();renderAll();toast(t("imported"))}catch(err){toast(t("badFile"))}})};

$("addHorseBtn").onclick=()=>{
const name=$("hName").value.trim();if(!name)return toast(t("needName"));
const data={name,owner:$("hOwner").value.trim(),breed:Number($("hBreed").value),sex:Number($("hSex").value),age:Number($("hAge").value)||0,weight:Number($("hWeight").value)||450,stall:$("hStall").value.trim(),status:Number($("hStatus").value),temp:Number($("hTemp").value),board:Number($("hBoard").value)||0};
if(editingId){Object.assign(horse(editingId),data);editingId=null;$("addHorseBtn").textContent=t("addHorse");toast(t("horseUpdated"))}
else{S.horses.push({id:uid(),work:1,...data});toast(t("horseAdded"))}
$("hName").value="";save();renderAll()};
$("horseSearch").oninput=renderHorses;
$("horseFilter").onchange=renderHorses;

const INTERVALS=[365,90,42,365,180,180,90];
$("eType").onchange=()=>{$("eInterval").value=INTERVALS[Number($("eType").value)]};
$("addEventBtn").onclick=()=>{
if(!S.horses.length)return toast(t("needHorse"));
S.events.push({id:uid(),horseId:$("eHorse").value,type:Number($("eType").value),date:$("eDate").value||iso(today()),interval:Math.max(1,Number($("eInterval").value)||42),note:$("eNote").value.trim()});
$("eNote").value="";save();renderAll();toast(t("eventAdded"))};
$("eventFilter").onchange=renderEvents;

$("fdHorse").onchange=()=>{const h=horse($("fdHorse").value);if(h)$("fdWork").value=h.work;renderFeeding()};
$("fdWork").onchange=()=>{const h=horse($("fdHorse").value);if(h){h.work=Number($("fdWork").value);save()}renderFeeding();renderDashboard()};
$("mealsDay").onchange=renderFeeding;
$("copyFeedBtn").onclick=()=>{const hay=S.horses.reduce((a,h)=>a+ration(h).hay,0),conc=S.horses.reduce((a,h)=>a+ration(h).conc,0);
navigator.clipboard&&navigator.clipboard.writeText(`${S.stableName} — ${t("feedRoomTitle")}\n${t("hay")}: ${(hay*30).toFixed(0)} kg ${t("month30")}\n${t("concentrate")}: ${(conc*30).toFixed(0)} kg ${t("month30")}`);toast(t("copied"))};

$("addExtraBtn").onclick=()=>{const label=$("iExtraLabel").value.trim(),amount=Number($("iExtraAmount").value);
if(!label||!amount)return toast(t("needExtra"));extras.push({label,amount});$("iExtraLabel").value="";$("iExtraAmount").value="";renderBilling()};
$("makeInvoiceBtn").onclick=()=>{
const h=horse($("iHorse").value);if(!h)return toast(t("needHorse"));
const inv={id:uid(),horseId:h.id,month:$("iMonth").value||iso(today()).slice(0,7),extras:[...extras],total:(h.board||0)+extras.reduce((a,x)=>a+x.amount,0),paid:false,created:iso(today())};
S.invoices.push(inv);extras=[];save();renderAll();showInvoice(inv);toast(t("invoiceMade"))};

$("addLessonBtn").onclick=()=>{
const h=horse($("lHorse").value);if(!h)return toast(t("needHorse"));
const rider=$("lRider").value.trim();if(!rider)return toast(t("needRider"));
const day=Number($("lDay").value),time=$("lTime").value||"16:00",dur=Number($("lDuration").value);
const sameDay=S.lessons.filter(l=>l.day===day&&l.horseId===h.id);
const mins=sameDay.reduce((a,l)=>a+l.dur,0)+dur;
let warn="";
if(sameDay.some(l=>l.time===time))warn=`${h.name} ${t("warnClash")}. `;
if(mins>S.maxHours*60)warn+=`${h.name} ${t("warnLimit")} (${(mins/60).toFixed(1)}h > ${S.maxHours}h).`;
$("lessonWarn").textContent=warn;
S.lessons.push({id:uid(),day,time,rider,instructor:$("lInstructor").value.trim(),horseId:h.id,dur});
$("lRider").value="";save();renderAll();toast(t("lessonBooked"))};

$("roundShift").onchange=renderRounds;
["girthCm","lengthCm","bcs"].forEach(id=>$(id).oninput=renderWeights);
$("wHorse").onchange=renderWeights;
$("saveWeightBtn").onclick=()=>{
const h=horse($("wHorse").value);if(!h)return toast(t("needHorse"));
const girth=Number($("girthCm").value),len=Number($("lengthCm").value);
const kg=girth>0&&len>0?Math.round(girth*girth*len/11877):h.weight;
S.weights.push({id:uid(),horseId:h.id,date:iso(today()),kg,bcs:Number($("bcs").value)});
h.weight=kg;save();renderAll();toast(t("weightSaved"))};

$("eDate").value=iso(today());
$("eInterval").value=365;
$("iMonth").value=iso(today()).slice(0,7);
if(!S.horses.length&&!S.seeded){sampleData();S.seeded=true;save()}
applyLang();
renderAll();
