/* VOW-ERA site runtime: brief wizard, Style Atlas, Platform Pulse (data in /updates.js) and tracking. */

const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang="en",page="home";const L=(e,a)=>lang==="ar"?a:e;
const BASE="/vowera.antiagency/";
const PMAP={home:"",start:"contact/",contact:"contact/",styles:"style-atlas/","style-atlas":"style-atlas/",capabilities:"services/",services:"services/",intelligence:"insights/",insights:"insights/",work:"work/",method:"method/",about:"about/",privacy:"privacy/",pulse:"pulse/",lab:"growth-lab/","growth-lab":"growth-lab/"};
const href=(p,l=lang)=>`${BASE}${l}/${PMAP[p]??(p+"/")}`;
const WA="201069023767",EMAIL="ziaad.taarek90@gmail.com";
const CFG=window.VOW_CFG||{};
// 2026-12-07: website ↔ VOW-ERA OS. Keep the first-touch UTM for this visit and copy every lead to the OS CRM (Supabase Edge Function `site-lead`).
const UTM=(()=>{try{const q=new URLSearchParams(location.search),u={};["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(k=>{if(q.get(k))u[k]=q.get(k).slice(0,100)});if(Object.keys(u).length){u.landing=location.pathname;u.referrer=document.referrer.slice(0,200);sessionStorage.setItem("vow_utm",JSON.stringify(u))}return JSON.parse(sessionStorage.getItem("vow_utm")||"null")}catch(_){return null}})();
function sendLead(p,kind){if(!CFG.leadEndpoint)return Promise.resolve();return fetch(CFG.leadEndpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(Object.assign({},p,{kind,utm:UTM}))}).catch(()=>{})}
const track=(n,p={})=>{try{window.gtag&&gtag("event",n,Object.assign({page_language:lang,page_type:page},p))}catch(_){}};

const cta=(p,t,c="")=>`<a class="btn ${c}" href="${href(p)}">${t}</a>`;
const PAGES={};
const ARS=[["Cinematic Narrative Extraction","استخلاص السرد السينمائي","We don’t “shoot videos”. We extract the most prestigious version of your brand and frame it in 4K disruption.","لا نكتفي بتصوير الفيديوهات. نستخرج أرقى نسخة من علامتك ونقدّمها بجودة 4K جريئة."],
["Premium Branding Development","تطوير الهوية الفاخرة","We craft premium visual identities that command authority, prestige and high-ticket prices.","نصمّم هويات بصرية فاخرة تمنح علامتك السلطة والمكانة وتبرّر الأسعار المرتفعة."],
["Organic Retention Strategy","استراتيجية الاحتفاظ العضوي","Algorithm-aware retention without ad spend, turning cold viewers into high-paying clients through psychological hooks.","احتفاظٌ بالجمهور يفهم منطق الخوارزميات دون إنفاق إعلاني، ويحوّل المشاهدين الباردين إلى عملاء بمحفّزات نفسية مدروسة."],
["Omni-Channel Growth & Ecosystem Support","دعم النموّ متعدد القنوات","Total, uncompromised support. We become the central command for your business, uniting digital marketing, branding and real-world operations.","دعمٌ كامل بلا تنازلات. نصبح مركز القيادة لعملك فنجمع التسويق الرقمي والهوية والعمليات الواقعية في منظومة واحدة."]];
// ---- Brief wizard ----
const O={goals:[["Increase sales","زيادة المبيعات"],["Build brand authority","بناء سلطة العلامة"],["Grow organic reach","توسيع الوصول العضوي"],["Generate leads","جذب عملاء محتملين"],["Launch a new product","إطلاق منتج جديد"],["Something else","هدف آخر"]],
services:[...ARS.map(a=>[a[0],a[1]]),["Full-scale growth system","منظومة نموّ متكاملة"],["Not sure yet","لست متأكدًا بعد"]],
styles:[["Cinematic & dark","سينمائي وداكن"],["Luxury & refined","فاخر وراقٍ"],["Editorial & typographic","تحريري وطباعي"],["Minimal & clean","بسيط ونظيف"],["Bold & disruptive","جريء ومُغيّر"]],
age:[["13–17","13–17"],["18–24","18–24"],["25–34","25–34"],["35–44","35–44"],["45–54","45–54"],["55+","55+"],["All ages","كل الأعمار"]],
budget:[["Under $1k","أقل من 1000$"],["$1k – $3k","1000$ – 3000$"],["$3k – $8k","3000$ – 8000$"],["$8k – $20k","8000$ – 20000$"],["$20k+","+20000$"],["Not sure yet","لست متأكدًا بعد"]],
time:[["As soon as possible","في أسرع وقت"],["Within a month","خلال شهر"],["In 1–3 months","خلال 1–3 أشهر"],["Flexible","مرن"]]};
const SEL=new Set(["age","budget","time"]);
let st=0,d,er={};
const reset=()=>{st=0;er={};d={name:"",email:"",brand:"",industry:"",links:"",about:"",goals:[],goalsOther:"",services:[],age:-1,loc:"",interests:"",aud:"",styles:[],refs:"",budget:-1,time:-1,notes:""}};reset();
const TS=[["First, who are you?","من أنت؟","A quick introduction to you and your business.","تعريف سريع بك وبنشاطك."],["What do you want to achieve?","ما الذي تريد تحقيقه؟","Pick everything that applies.","اختر كل ما ينطبق."],["How can we help?","كيف نساعدك؟","Select every capability you need.","اختر كل ما تحتاجه."],["Who are you speaking to?","من جمهورك؟","Describe the people you want to reach.","صِف الأشخاص الذين تريد الوصول إليهم."],["How should it feel?","كيف يجب أن يبدو؟","Choose the visual directions that resonate.","اختر الاتجاهات البصرية التي تعبّر عنك."],["Budget & timing","الميزانية والتوقيت","A rough range is perfect.","نطاق تقريبي يكفي."]];
const chips=(k,multi)=>`<div class="chips" style="margin-top:16px">${O[k].map((x,i)=>`<button type="button" class="chip" data-k="${k}" data-v="${i}" aria-pressed="${multi?d[k].includes(i):d[k]===i}">${esc(L(x[0],x[1]))}</button>`).join("")}</div>`;
const ee=k=>er[k]?`<p class="er" role="alert">${er[k]}</p>`:"";
const f=(k,l,o={})=>`<label>${l}${o.ta?`<textarea rows="${o.ta}" data-i="${k}">${esc(d[k])}</textarea>`:`<input data-i="${k}" type="${o.t||"text"}" value="${esc(d[k])}"${o.ltr?' dir="ltr"':""}>`}${ee(k)}</label>`;
const sub=t=>`<p style="margin:18px 0 0;font-size:14px">${t}</p>`;
function draw(){const w=$("#ws");if(!w)return;$("#pb").style.width=st/6*100+"%";let b="";
if(st==0)b=f("name",L("Your name","اسمك"))+f("email",L("Email","البريد الإلكتروني"),{t:"email",ltr:1})+f("brand",L("Business or brand name","اسم النشاط أو العلامة"))+f("industry",L("Industry","المجال"))+f("links",L("Website or social links (optional)","الموقع أو روابط التواصل (اختياري)"),{ta:2})+f("about",L("Tell us about the business","حدّثنا عن نشاطك"),{ta:4});
if(st==1)b=chips("goals",1)+ee("goals")+(d.goals.includes(5)?f("goalsOther",L("Tell us more","أخبرنا أكثر"),{ta:3}):"");
if(st==2)b=chips("services",1)+ee("services");
if(st==3)b=sub(L("Audience age range","الفئة العمرية للجمهور"))+chips("age")+ee("age")+f("loc",L("Geographic location","الموقع الجغرافي"))+f("interests",L("Interests","الاهتمامات"))+f("aud",L("Describe your ideal customer","صِف عميلك المثالي"),{ta:4});
if(st==4)b=chips("styles",1)+ee("styles")+mbNote()+`<p class="dim" style="margin:14px 0 0;font-size:14px">${L("Want to see more directions? ","تريد رؤية أساليب أكثر؟ ")}<a href="${href("styles")}" style="color:var(--gd)">${L("Browse the Style Atlas","تصفّح أطلس الأساليب")}</a></p>`+f("refs",L("References or inspiration (optional)","مراجع أو مصادر إلهام (اختياري)"),{ta:3});
if(st==5)b=sub(L("Budget range","نطاق الميزانية"))+chips("budget")+ee("budget")+sub(L("Timeline","الجدول الزمني"))+chips("time")+ee("time")+f("notes",L("Anything else? (optional)","هل من شيء آخر؟ (اختياري)"),{ta:3});
w.innerHTML=`<div class="sin"><p class="eb">0${st+1} / 06</p><h3 tabindex="-1" id="wh">${L(TS[st][0],TS[st][1])}</h3><p class="dim" style="margin:0">${L(TS[st][2],TS[st][3])}</p>${b}<div class="nv"><button type="button" class="btn o" id="bk" ${st?"":'style="visibility:hidden"'}>${L("← Back","السابق →")}</button><button type="button" class="btn" id="nx">${st==5?L("Send my brief","أرسل طلبي"):L("Continue →","← متابعة")}</button></div></div>`}
function chk(){er={};const m=(k,c,e,a)=>{if(!c)er[k]=L(e,a)};
if(st==0){m("name",d.name.trim().length>1,"Enter your name","أدخل اسمك");m("email",/^\S+@\S+\.\S+$/.test(d.email.trim()),"Enter a valid email","أدخل بريدًا صحيحًا");m("brand",d.brand.trim(),"Brand name is required","اسم العلامة مطلوب");m("industry",d.industry.trim().length>1,"Industry is required","المجال مطلوب");m("about",d.about.trim().length>=20,"Please write at least 20 characters","اكتب 20 حرفًا على الأقل")}
if(st==1){m("goals",d.goals.length,"Pick at least one goal","اختر هدفًا واحدًا على الأقل");if(d.goals.includes(5))m("goalsOther",d.goalsOther.trim(),"Tell us a little about your goal","أخبرنا قليلًا عن هدفك")}
if(st==2)m("services",d.services.length,"Pick at least one option","اختر خيارًا واحدًا على الأقل");
if(st==3){m("age",d.age>=0,"Choose an age range","اختر فئة عمرية");m("loc",d.loc.trim(),"Location is required","الموقع مطلوب");m("interests",d.interests.trim(),"Interests are required","الاهتمامات مطلوبة");m("aud",d.aud.trim().length>=10,"Please describe your audience","صِف جمهورك")}
if(st==4)m("styles",d.styles.length,"Pick at least one direction","اختر اتجاهًا واحدًا على الأقل");
if(st==5){m("budget",d.budget>=0,"Choose a budget range","اختر نطاق ميزانية");m("time",d.time>=0,"Choose a timeline","اختر جدولًا زمنيًا")}
return!Object.keys(er).length}
const en=(k,v)=>O[k][v][0];
function summary(){const j=(k)=>d[k].map(i=>en(k,i)).join(", ");return`NEW PROJECT BRIEF — VOW-ERA (${lang.toUpperCase()})\n\nName: ${d.name}\nEmail: ${d.email}\nBrand: ${d.brand} (${d.industry})\nLinks: ${d.links||"-"}\nAbout: ${d.about}\n\nGoals: ${j("goals")}${d.goalsOther?" — "+d.goalsOther:""}\nCapabilities: ${j("services")}\n\nAudience: ${en("age",d.age)} · ${d.loc} · ${d.interests}\n${d.aud}\n\nVisual direction: ${j("styles")}\n${MB.length?"Moodboard: "+MB.map(i=>STY[i][2][0]).join(", ")+"\n":""}References: ${d.refs||"-"}\nBudget: ${en("budget",d.budget)}\nTimeline: ${en("time",d.time)}\nNotes: ${d.notes||"-"}`}
function done(){$("#pb").style.width="100%";const s=summary(),wa=`https://wa.me/${WA}?text=${encodeURIComponent(s)}`,ml=`mailto:${EMAIL}?subject=${encodeURIComponent("New project brief — "+d.brand)}&body=${encodeURIComponent(s)}`;
const box=(h,p)=>`<div role="status" class="sin">${proposal()}<div style="text-align:center;padding:30px 0 10px;margin-top:30px;border-top:1px solid var(--ln)"><p class="d" style="font-size:40px;color:var(--gd)">${h}</p><p class="dim">${p}</p><p style="margin-top:22px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn" href="${wa}" target="_blank" rel="noopener">${L("Send via WhatsApp","أرسل عبر واتساب")}</a><a class="btn o" href="${ml}">${L("Send by email","أرسل بالبريد")}</a><button class="btn o" id="cp" type="button">${L("Copy my brief","انسخ طلبي")}</button></p></div></div>`;
const bindCp=()=>{const c=$("#cp");if(c)c.onclick=async()=>{try{await navigator.clipboard.writeText(s);c.textContent=L("Copied ✓","تم النسخ ✓")}catch(_){c.textContent=L("Copy failed","تعذّر النسخ")}}};
const ok=()=>{$("#ws").innerHTML=box(L("Brief received.","وصلنا طلبك."),L("Thank you — a strategist will reply within one working day. Want a faster answer? Send it on WhatsApp too.","شكرًا لك — سيردّ عليك أحد المخطِّطين خلال يوم عمل. تريد ردًا أسرع؟ أرسله على واتساب أيضًا."));bindCp();track("generate_lead",{method:"brief_form",budget:en("budget",d.budget)})};
const manual=()=>{$("#ws").innerHTML=box(L("Your brief is ready.","طلبك جاهز."),L("Send it to us on WhatsApp or by email — it’s already written for you.","أرسله إلينا عبر واتساب أو البريد — الطلب مكتوب وجاهز."));bindCp();track("brief_ready",{budget:en("budget",d.budget)})};
if(!CFG.formEndpoint){manual();return}
$("#ws").innerHTML=`<p class="dim" role="status" style="text-align:center;padding:30px 0">${L("Sending…","جارٍ الإرسال…")}</p>`;
const payload=Object.assign({},d,{lang,summary:s,page:location.href,goals:d.goals.map(i=>en("goals",i)).join(", "),services:d.services.map(i=>en("services",i)).join(", "),styles:d.styles.map(i=>en("styles",i)).join(", "),age:en("age",d.age),budget:en("budget",d.budget),time:en("time",d.time)});
sendLead(payload,"brief");
fetch(CFG.formEndpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)}).then(ok).catch(manual)}
document.addEventListener("input",ev=>{const k=ev.target.dataset&&ev.target.dataset.i;if(k)d[k]=ev.target.value});
document.addEventListener("click",ev=>{const t=ev.target.closest("button");if(!t)return;
if(t.id=="mb"){const o=$("#nv").classList.toggle("open");t.setAttribute("aria-expanded",o);return}
if(!$("#ws"))return;
if(t.dataset.k){const k=t.dataset.k,v=+t.dataset.v;if(SEL.has(k))d[k]=v;else d[k]=d[k].includes(v)?d[k].filter(x=>x!==v):[...d[k],v];delete er[k];const y=scrollY;draw();scrollTo(0,y)}
else if(t.id=="bk"){er={};st--;draw();$("#wh").focus()}
else if(t.id=="nx"){if(!chk()){draw();return}track("brief_step",{step:st+1});if(st<5){st++;draw();$("#wh").focus()}else done()}});


// ---- Style Atlas ----
const SW={
noir:`<i class="cap"></i><i class="bt"></i><b class="t">Noir</b><i class="l"></i>`,
swiss:`<i class="a"></i><i class="l"></i><b class="t">Neue<br>Grid.</b><span class="n">No. 07 — 1957</span>`,
cine:`<i class="sun"></i><i class="h"></i><i class="b1"></i><i class="b2"></i><span class="tc"><i></i>REC 00:12:04:18 · 2.39:1</span><span class="sb">— we were never meant to stay.</span>`,
arab:`<i class="p"></i><b class="k">ض</b><span class="t" dir="rtl">لغة الضاد</span>`,
brut:`<i class="c"></i><b class="t">NO<br>FLUFF.</b><i class="o"></i><span class="p">CLICK →</span>`,
deco:`<i class="f"></i><i class="bx"></i><i class="bx2"></i><b class="t">ÉLÉGANCE</b>`,
kine:`<b class="k1">STOP</b><b class="k2">THE</b><b class="k3">SCROLL.</b>`,
jap:`<i class="c"></i><span class="v">SILENCE · SPACE</span><i class="l"></i><span class="k">間</span>`,
y2k:`<i class="s s1"></i><i class="s s2"></i><i class="s s3"></i><b class="t">Y2K</b>`,
edit:`<span class="m">THE QUARTERLY</span><b class="h">The art of saying less.</b><i class="c"></i><i class="i"></i>`,
ugc:`<i class="ph"></i><i class="hd2"></i><i class="bd"></i><span class="lk">♥<br>48K</span><span class="cap">this changed<br><mark>everything</mark></span><span class="pb"><i></i></span>`,
bau:`<i class="c"></i><i class="r"></i><i class="tr"></i><i class="k"></i><span class="t">FORM · FUNCTION</span>`,
glass:`<i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="c"></i><span class="t">GROWTH</span><b class="n">+248%</b>`,
grun:`<i class="p1"></i><i class="p2"></i><i class="tp"></i><b class="t">RAW<br>CUT</b><span class="r">zine_04</span>`,
macro:`<i class="dr"></i><i class="st"></i><span class="t">120 FPS · MACRO</span>`,
quiet:`<b class="t">Maison</b><i class="u"></i><span class="s">PARIS · MMXXVI</span>`,
memp:`<i class="d"></i><i class="c"></i><i class="rg"></i><i class="tr"></i><i class="b"></i><svg class="z" viewBox="0 0 120 30"><path d="M3 15Q13 2 23 15T43 15T63 15T83 15T103 15T117 15" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/></svg>`,
retro:`<i class="a"></i><b class="t">Groovy</b>`,
cyber:`<i class="g"></i><b class="t">NEON 2099</b>`,
vhs:`<i class="b"></i><b class="t">▶ PLAY</b><span class="d">JAN 01 1994 · 11:42 PM</span><i class="sl"></i>`,
clay:`<i class="a"></i><i class="b"></i><i class="c"></i>`};
const SCAT=[["all","All directions","كل الأساليب"],["b","Brand & Print","الهوية والمطبوعات"],["d","Digital & Social","الرقمي والسوشيال"],["v","Film & Motion","الفيديو والموشن"]];
// [key, cat, name, origin, short, type, mood, best, palette]
const STY=[
["noir","b",["Noir Luxury","الفخامة الداكنة"],["Global · Contemporary","عالمي · معاصر"],["Deep blacks, warm gold light and cinematic shadow.","أسود عميق وضوء ذهبي دافئ وظلال سينمائية."],["Classic serif capitals, hairline rules, low-key lighting","سيريف كلاسيكي بأحرف كبيرة، خطوط رفيعة، إضاءة خافتة"],["Mysterious, premium, magnetic","غامض، فاخر، جذّاب"],["Fragrance, watches, automotive, premium dining","العطور، الساعات، السيارات، المطاعم الفاخرة"],["#090a0b","#3b2f22","#b69a65","#f1f0ed"]],
["swiss","b",["Swiss International","الأسلوب السويسري"],["Switzerland · 1950s","سويسرا · الخمسينيات"],["Strict grids, bold sans-serif and asymmetric order. Clarity as a luxury.","شبكات صارمة وخطوط عريضة وتوازن غير متماثل. الوضوح كرفاهية."],["Neo-grotesque sans, flush-left text, tight leading","خطوط غروتيسك حديثة، محاذاة جانبية، تباعد أسطر محكم"],["Rational, confident, timeless","عقلاني، واثق، خالد"],["Corporate identity, annual reports, architecture, tech","هويات الشركات، التقارير السنوية، العمارة، التقنية"],["#efede6","#e1251b","#111111"]],
["cine","v",["Cinematic Film Look","المظهر السينمائي"],["Film · Hollywood grade","سينما · بمستوى هوليوود"],["Anamorphic framing, teal-and-orange grading and story-first light.","تأطير عريض وتلوين تركوازي برتقالي وإضاءة في خدمة القصة."],["2.39:1 letterbox, film grain, serif subtitles","إطار 2.39:1، حبيبات الفيلم، ترجمة بخط سيريف"],["Epic, emotional, prestigious","ملحمي، عاطفي، مرموق"],["Brand films, launches, real estate, tourism","أفلام العلامات، الإطلاقات، العقارات، السياحة"],["#0e3a44","#1f6a6c","#e08a4a","#120a08"]],
["arab","b",["Arabic Modernism","الحداثة العربية"],["Arab world · Contemporary","العالم العربي · معاصر"],["Monumental Arabic letterforms meet geometric heritage patterns.","حروف عربية ضخمة تلتقي بالزخارف الهندسية التراثية."],["Modern Kufi, geometric Arabic, bilingual type systems","كوفي حديث وخطوط عربية هندسية وأنظمة ثنائية اللغة"],["Rooted, proud, contemporary","متجذّر، معتزّ، معاصر"],["Regional brands, culture, government, Ramadan campaigns","العلامات الإقليمية، الثقافة، الجهات الحكومية، حملات رمضان"],["#0f2321","#d8b46a","#efe6d2"]],
["brut","d",["Neo-Brutalism","البروتالية الجديدة"],["Web culture · 2020s","ثقافة الويب · العشرينيات"],["Thick outlines, hard shadows and loud colour. Honest and unforgettable.","حدود سميكة وظلال حادّة وألوان صاخبة. صريح ولا يُنسى."],["Heavy grotesk, chunky UI, offset shadows","خطوط ثقيلة، عناصر واجهة ضخمة، ظلال مزاحة"],["Bold, direct, playful","جريء، مباشر، مرح"],["Startups, apps, Gen-Z brands, landing pages","الشركات الناشئة، التطبيقات، علامات الجيل Z، صفحات الهبوط"],["#ffde4a","#ff5fa2","#4d7cff","#111111"]],
["deco","b",["Art Deco","آرت ديكو"],["USA & France · 1920s","أمريكا وفرنسا · العشرينيات"],["Gold sunbursts, symmetry and the glamour of the jazz age.","إشعاعات ذهبية وتناظر وبريق عصر الجاز."],["High-contrast display type, wide tracking, symmetry","خطوط عرض عالية التباين، تباعد واسع، تناظر"],["Opulent, celebratory, theatrical","فخم، احتفالي، مسرحي"],["Hospitality, events, fragrance, fine jewellery","الضيافة، الفعاليات، العطور، المجوهرات الراقية"],["#0c0b09","#c9a45c","#e3c98f"]],
["kine","v",["Kinetic Typography","الطباعة الحركية"],["Motion · Title design","موشن · تصميم العناوين"],["Words that move with the rhythm of the message.","كلمات تتحرّك على إيقاع الرسالة."],["Heavy display type, outlines, beat-synced cuts","خطوط عرض ثقيلة، حروف مفرّغة، قطع متزامن مع الإيقاع"],["Punchy, rhythmic, memorable","قوي، إيقاعي، لا يُنسى"],["Reel hooks, ads, launches, event openers","خطافات الريلز، الإعلانات، الإطلاقات، افتتاحيات الفعاليات"],["#0d0d0d","#f1f0ed","#b69a65"]],
["jap","b",["Japanese Minimalism","البساطة اليابانية"],["Japan · Wabi-sabi & Ma","اليابان · وابي سابي و«ما»"],["Negative space, a single accent and quiet balance.","فراغ مقصود ولون واحد بارز وتوازن هادئ."],["Vertical text, fine serifs, asymmetry","نص عمودي، سيريف رفيع، لا تماثل"],["Serene, mindful, precise","سكينة، وعي، دقّة"],["Wellness, tea & coffee, ceramics, hospitality","العافية، الشاي والقهوة، الخزف، الضيافة"],["#f3efe6","#c8102e","#222222"]],
["y2k","d",["Y2K Chrome","كروم Y2K"],["Global · Millennium revival","عالمي · إحياء الألفية"],["Liquid chrome, sparkles and iridescent pastels. Millennium optimism.","كروم سائل ولمعان وألوان باستيل قزحية. تفاؤل الألفية."],["Inflated italics, metallic gradients, sparkles","خطوط مائلة منتفخة، تدرّجات معدنية، لمعان"],["Nostalgic, futuristic, fun","حنين ومستقبلية ومرح"],["Beauty, fashion drops, music, social campaigns","التجميل، إصدارات الأزياء، الموسيقى، حملات السوشيال"],["#b9c9ff","#f3c6ff","#d6fff6","#9aa3b5"]],
["edit","b",["Editorial Magazine","الأسلوب التحريري"],["UK & USA · Print tradition","بريطانيا وأمريكا · تقليد الصحافة"],["Mastheads, columns and headline-led storytelling.","ترويسات وأعمدة وسرد تقوده العناوين."],["Didone and old-style serifs, multi-column grids","خطوط ديدون وسيريف كلاسيكي، شبكات متعددة الأعمدة"],["Intelligent, authoritative, curated","ذكي، مرجعي، منتقى"],["Thought leadership, publishers, consultancies, lookbooks","القيادة الفكرية، دور النشر، الاستشارات، كتالوجات الأزياء"],["#f6f3ec","#c9bfae","#141414"]],
["ugc","v",["Creator-Native UGC","محتوى بأسلوب صنّاع المحتوى"],["Social · Vertical first","سوشيال · عمودي أولًا"],["Handheld, captioned and vertical. Feels like a friend, performs like an ad.","عمودي ومحمول باليد ومُترجَم. يبدو كصديق ويؤدّي كإعلان."],["Bold burned-in captions, jump cuts, 9:16","ترجمة عريضة على الشاشة، قطع سريع، 9:16"],["Authentic, relatable, fast","أصيل، قريب، سريع"],["TikTok & Reels ads, product reviews, testimonials","إعلانات تيك توك والريلز، مراجعات المنتجات، آراء العملاء"],["#d9d4cc","#2c3439","#ffd400"]],
["bau","b",["Bauhaus","باوهاوس"],["Germany · 1919","ألمانيا · 1919"],["Primary colours and pure geometry. Form follows function.","ألوان أساسية وهندسة صافية. الشكل يتبع الوظيفة."],["Geometric sans, modular layouts","خطوط هندسية وتخطيطات معيارية"],["Playful, constructive, iconic","مرح، بنّاء، أيقوني"],["Cultural brands, education, furniture, posters","العلامات الثقافية، التعليم، الأثاث، الملصقات"],["#ebe4d2","#f2b705","#d7262b","#1f4fa3"]],
["glass","d",["Glass & Aurora","الزجاج والشفق"],["Digital · 2020s","رقمي · العشرينيات"],["Frosted layers floating over glowing gradients.","طبقات زجاجية معتمة تطفو فوق تدرّجات متوهّجة."],["Clean sans, translucent cards, soft depth","خطوط نظيفة، بطاقات شفافة، عمق ناعم"],["Modern, premium-tech, fluid","حديث، تقني فاخر، انسيابي"],["SaaS, fintech, apps, product launches","منصّات البرمجيات، التقنية المالية، التطبيقات، إطلاق المنتجات"],["#0c0c20","#7b5cff","#00d4b0","#ff7a59"]],
["grun","b",["Grunge Collage","الكولاج الخشن"],["UK & USA · 1990s zine culture","بريطانيا وأمريكا · ثقافة المجلات المستقلة"],["Torn paper, tape and photocopied type. Handmade rebellion.","ورق ممزّق وشريط لاصق وخطوط مصوّرة. تمرّد مصنوع يدويًا."],["Condensed impact type, typewriter, cut-outs","خطوط مضغوطة عريضة، آلة كاتبة، قصاصات"],["Raw, rebellious, authentic","خام، متمرّد، أصيل"],["Streetwear, music, youth campaigns, festivals","أزياء الشارع، الموسيقى، حملات الشباب، المهرجانات"],["#bfa983","#efe9dc","#1b1b1b","#ff5a46"]],
["macro","v",["Luxury Product Macro","ماكرو المنتجات الفاخرة"],["Commercial · Tabletop","إعلاني · تصوير المنتجات"],["Extreme close-ups, light sweeps and slow motion that make products feel precious.","لقطات قريبة جدًا وومضات ضوء وحركة بطيئة تجعل المنتج ثمينًا."],["Dark sets, rim light, 120 fps slow motion","خلفيات داكنة، إضاءة حافّة، تصوير بطيء 120 إطارًا"],["Sensual, precise, high-end","حسّي، دقيق، راقٍ"],["Cosmetics, beverages, tech, jewellery","مستحضرات التجميل، المشروبات، التقنية، المجوهرات"],["#05080a","#1d2a33","#cfe9ff"]],
["quiet","b",["Quiet Luxury","الفخامة الهادئة"],["Europe · Contemporary","أوروبا · معاصر"],["Whitespace, soft neutrals and whispered serifs. Wealth that doesn’t shout.","مساحات بيضاء وألوان محايدة وسيريف هامس. ثراء لا يصرخ."],["Light serif italics, micro capitals, generous margins","سيريف مائل رفيع، أحرف صغيرة متباعدة، هوامش سخية"],["Calm, refined, exclusive","هادئ، راقٍ، حصري"],["Fashion, real estate, skincare, private clinics","الأزياء، العقارات، العناية بالبشرة، العيادات الخاصة"],["#ebe5da","#c9bba5","#3b342c"]],
["memp","d",["Memphis","ممفيس"],["Italy · 1980s","إيطاليا · الثمانينيات"],["Squiggles, dots and clashing shapes. Joy without rules.","خطوط متعرّجة ونقاط وأشكال متصادمة. بهجة بلا قواعد."],["Rounded geometric sans, pattern-heavy layouts","خطوط هندسية مستديرة وأنماط كثيفة"],["Energetic, irreverent, cheerful","نشيط، جريء، مبهج"],["Kids & family, food & drink, events, social content","الأطفال والعائلة، الأطعمة والمشروبات، الفعاليات، محتوى السوشيال"],["#fdf3e4","#ff6b9d","#ffbf00","#3a86ff","#2ec4b6"]],
["retro","b",["Retro 70s","ريترو السبعينيات"],["USA · 1970s","أمريكا · السبعينيات"],["Warm sunset stripes, rounded type and analogue warmth.","خطوط غروب دافئة وحروف مستديرة ودفء تناظري."],["Soft serifs, bubble type, rainbow arches","سيريف ناعم، خطوط منتفخة، أقواس ملوّنة"],["Warm, nostalgic, laid-back","دافئ، حنين، مسترخٍ"],["Cafés, food & drink, lifestyle, merch","المقاهي، الأطعمة والمشروبات، أسلوب الحياة، المنتجات الترويجية"],["#f2e2c0","#5b3420","#d9541e","#f08a24","#f5b841"]],
["cyber","d",["Cyber Neon","النيون السيبراني"],["Sci-fi · Futurism","خيال علمي · مستقبلية"],["Glowing neon, synth grids and night-city energy.","نيون متوهّج وشبكات رقمية وطاقة مدن الليل."],["Wide techno sans, glow, scanlines","خطوط تقنية عريضة، توهّج، خطوط مسح"],["Electric, edgy, futuristic","كهربائي، حادّ، مستقبلي"],["Gaming, tech launches, nightlife, esports","الألعاب، إطلاق التقنيات، الحياة الليلية، الرياضات الإلكترونية"],["#07060f","#ff2bd6","#00e5ff"]],
["vhs","v",["Retro VHS","فيديو VHS الكلاسيكي"],["Analogue · 1980s–90s","تناظري · الثمانينيات والتسعينيات"],["Scanlines, colour bleed and timestamp nostalgia.","خطوط مسح ونزيف ألوان وحنين إلى طابع التاريخ."],["Monospace on-screen text, RGB split, tape noise","نص شاشة أحادي المسافة، انفصال RGB، تشويش الشريط"],["Nostalgic, gritty, intimate","حنين، خشونة، حميمية"],["Music videos, throwback campaigns, fashion","الفيديو كليب، حملات الحنين، الأزياء"],["#2b1a4a","#0e2a3a","#ff2a6d","#05d9e8"]],
["clay","d",["Claymorphism 3D","التصميم الطيني ثلاثي الأبعاد"],["3D · 2020s","ثلاثي الأبعاد · العشرينيات"],["Soft, puffy 3D forms that feel touchable.","أشكال ثلاثية الأبعاد ناعمة ومنتفخة تكاد تُلمس."],["Rounded sans, pastel 3D objects, soft shadows","خطوط مستديرة، أجسام ثلاثية الأبعاد بألوان باستيل، ظلال ناعمة"],["Friendly, approachable, tactile","ودود، قريب، ملموس"],["Apps, edtech, onboarding, explainer content","التطبيقات، تقنيات التعليم، شاشات الترحيب، المحتوى الشارح"],["#d7e6ff","#ff9fb7","#ffd36b","#8fe3c8"]]];
let sf="all";
const swatch=k=>`<div class="swb"><div class="sw s-${k}" dir="ltr" aria-hidden="true">${SW[k]}</div></div>`;
const catName=c=>{const x=SCAT.find(s=>s[0]===c);return L(x[1],x[2])};
const sCard=(s,i)=>`<button type="button" class="sc" data-sx="${i}" data-c="${s[1]}"${sf!=="all"&&s[1]!==sf?" hidden":""}>${swatch(s[0])}<div class="tx"><p class="eb" style="color:var(--dim)">${L(s[3][0],s[3][1])}</p><h3>${L(s[2][0],s[2][1])}</h3><p>${L(s[4][0],s[4][1])}</p><span class="tg">${catName(s[1])}</span></div></button>`;
function applyF(){document.querySelectorAll(".scw[data-c],.sc[data-c]").forEach(c=>c.hidden=sf!=="all"&&c.dataset.c!==sf);document.querySelectorAll("[data-sf]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.sf===sf))}
function openS(i){const s=STY[i],dl=$("#sd");if(!dl)return;
$("#sdb").innerHTML=`<div class="sdg">${swatch(s[0])}<div class="sdt"><p class="eb">${L(s[3][0],s[3][1])}</p><h2 class="d" id="sdh" style="font-size:clamp(28px,3.4vw,42px);margin:10px 0 12px">${L(s[2][0],s[2][1])}</h2><p class="dim" style="margin:0 0 22px">${L(s[4][0],s[4][1])}</p>
<div class="sdr"><p class="eb">${L("Palette","لوحة الألوان")}</p><div class="pal">${s[8].map(c=>`<i style="background:${c}" title="${c}"></i>`).join("")}</div></div>
<div class="sdr"><p class="eb">${L("Typography & craft","الخطوط والحِرفة")}</p><p>${L(s[5][0],s[5][1])}</p></div>
<div class="sdr"><p class="eb">${L("Mood","الإحساس")}</p><p>${L(s[6][0],s[6][1])}</p></div>
<div class="sdr" style="border-bottom:1px solid var(--ln)"><p class="eb">${L("Best for","الأنسب لـ")}</p><p>${L(s[7][0],s[7][1])}</p></div>
<p style="margin-top:26px;display:flex;gap:12px;flex-wrap:wrap"><button type="button" class="btn" data-sty="${i}">${L("Start a project in this direction","ابدأ مشروعك بهذا الأسلوب")}</button><button type="button" class="btn o" data-mb="${i}" aria-pressed="${MB.includes(i)}">${MB.includes(i)?L("✓ In your moodboard","✓ في لوحة الإلهام"):L("+ Add to moodboard","+ أضف إلى لوحة الإلهام")}</button></p></div></div>`;
$("#sdx").setAttribute("aria-label",L("Close","إغلاق"));dl.showModal();$("#sdx").focus()}
document.addEventListener("click",ev=>{const t=ev.target.closest("button");
if(ev.target.id==="sd"){ev.target.close();return}
if(!t)return;
if(t.dataset.sf){sf=t.dataset.sf;applyF();return}
if(t.dataset.sx){openS(+t.dataset.sx);return}
if(t.id==="sdx"){$("#sd").close();return}
if(t.dataset.sty){const s=STY[+t.dataset.sty],tag=`Style Atlas: ${s[2][0]}`;if(!d.refs.includes(tag))d.refs=d.refs?`${tag}\n${d.refs}`:tag;track("style_selected",{style:s[2][0]});try{sessionStorage.setItem("vow_refs",d.refs)}catch(_){}$("#sd").close();location.href=href("start")}});


// ---- Platform Pulse ----
const PK=[["all","All updates","كل التحديثات"],["algo","Algorithm","الخوارزمية"],["ads","Ads","الإعلانات"],["feat","New features","مزايا جديدة"],["policy","Policy","السياسات"]];
let pk="all";
const PU=()=>window.PULSE&&window.PULSE.platforms?window.PULSE:{updated:"",platforms:[]};
const dKey=d=>d.length===7?d+"-01":d;
function fmtD(d){if(!d)return"";const p=d.split("-").map(Number),dt=new Date(Date.UTC(p[0],p[1]-1,p[2]||1));const o=d.length===7?{month:"long",year:"numeric",timeZone:"UTC"}:{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"};try{return new Intl.DateTimeFormat(lang==="ar"?"ar-EG-u-nu-latn":"en-GB",o).format(dt)}catch(_){return d}}
const isNew=d=>d.length===10&&(Date.now()-Date.parse(d+"T00:00:00Z"))<15*864e5&&Date.parse(d+"T00:00:00Z")<=Date.now()+864e5;
const kName=k=>{const x=PK.find(p=>p[0]===k);return x?L(x[1],x[2]):k};
const glyph=p=>`<span class="gl" style="background:${p.c}" aria-hidden="true">${esc(p.g)}</span>`;
const byDate=(a,b)=>dKey(b.d).localeCompare(dKey(a.d));
function pCard(u){return `<article class="nc" data-k="${u.k}"${pk!=="all"&&u.k!==pk?" hidden":""}><p class="eb" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><time datetime="${u.d}">${fmtD(u.d)}</time><span class="tg" style="margin:0">${kName(u.k)}</span>${isNew(u.d)?`<span class="nb">${L("New","جديد")}</span>`:""}</p>
<h3>${esc(L(u.t[0],u.t[1]))}</h3><p class="dim" style="margin:0">${esc(L(u.w[0],u.w[1]))}</p>
<div class="imp"><p class="eb" style="margin:0 0 4px">${L("What it means for your brand","ماذا يعني لعلامتك؟")}</p><p style="margin:0">${esc(L(u.i[0],u.i[1]))}</p></div>
${u.s?`<p style="margin:16px 0 0"><a class="src" href="${esc(u.s)}" target="_blank" rel="noopener noreferrer">${L("Source ↗","المصدر ↗")}</a></p>`:""}</article>`}
function pBlock(p){const nw=[...p.new].sort(byDate),od=[...p.old].sort(byDate),fresh=nw.filter(u=>isNew(u.d)).length,last=nw[0]?nw[0].d:"";
return `<details class="pf rv" id="pf-${p.id}"><summary>${glyph(p)}<div><h2>${esc(L(p.name[0],p.name[1]))}</h2><p class="dim" style="margin:2px 0 0;font-size:13px">${L("Latest update","آخر تحديث")}: ${fmtD(last)}</p></div>
<span class="meta">${fresh?`<span class="nb">${fresh} ${L("new","جديد")}</span>`:""}<span class="chev" aria-hidden="true">+</span></span></summary>
<div class="pbd"><p class="eb" style="margin-top:6px">${L("Earlier updates — in brief","التحديثات السابقة — باختصار")}</p><ul class="old">${od.map(o=>`<li><time datetime="${o.d}">${fmtD(o.d)}</time><span>${esc(L(o.t[0],o.t[1]))}</span></li>`).join("")}</ul>
<p class="eb" style="margin-top:34px;color:var(--wh)">${L("What’s new","الجديد")}</p><div class="nu">${nw.map(pCard).join("")}</div><p class="nx dim" style="font-size:14px;margin:14px 0 0"${pk==="all"||nw.some(u=>u.k===pk)?" hidden":""}>${L("No updates of this type in this period.","لا توجد تحديثات من هذا النوع في هذه الفترة.")}</p></div></details>`}
function applyK(){document.querySelectorAll(".nc[data-k]").forEach(c=>c.hidden=pk!=="all"&&c.dataset.k!==pk);document.querySelectorAll(".pf").forEach(d=>{const e=d.querySelector(".nx");if(e)e.hidden=!!d.querySelector(".nc:not([hidden])")});document.querySelectorAll("[data-pk]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.pk===pk))}
function pulseTeaser(){const P=PU(),all=[];P.platforms.forEach(p=>p.new.forEach(u=>all.push([p,u])));all.sort((a,b)=>byDate(a[1],b[1]));const top=all.slice(0,3);if(!top.length)return"";
return `<section class="sec w"><p class="eb rv">${L("Platform Pulse","نبض المنصات")}</p><h2 class="hd rv">${L("Know the change before your competitors do.","اعرف التغيير قبل منافسيك.")}</h2>
<div class="grid g3 rv" style="margin-top:44px">${top.map(([p,u])=>`<a class="cell" href="${href("pulse")}" style="text-decoration:none;display:block"><p class="eb" style="display:flex;gap:10px;align-items:center">${glyph(p).replace('class="gl"','class="gl sm"')}${esc(L(p.name[0],p.name[1]))} · ${fmtD(u.d)}</p><h3 style="font-size:20px">${esc(L(u.t[0],u.t[1]))}</h3><p>${esc(L(u.i[0],u.i[1]))}</p></a>`).join("")}</div>
<p style="margin-top:34px" class="rv">${cta("pulse",L("See every platform update","شاهد كل تحديثات المنصات"),"o")}</p></section>`}
PAGES.pulse=()=>{const P=PU();return `<section class="sec w" style="padding-top:150px"><p class="eb">${L("Platform Pulse","نبض المنصات")}</p><h1 class="hd">${L("What changed on social — and what it means for your brand.","ما الذي تغيّر على السوشيال ميديا، وماذا يعني لعلامتك.")}</h1>
<p class="dim" style="max-width:660px;margin-top:18px;font-size:17px">${L("Facebook, Instagram, TikTok, LinkedIn, YouTube, Threads and X. Curated every week from official announcements and trusted industry sources, with a strategist’s read on each change.","فيسبوك وإنستجرام وتيك توك ولينكد إن ويوتيوب وثريدز وX. نجمعها كل أسبوع من الإعلانات الرسمية والمصادر المتخصصة الموثوقة، مع قراءة استراتيجية لكل تغيير.")}</p>
${P.updated?`<p class="eb" style="margin-top:22px;color:var(--sv)">${L("Last updated","آخر تحديث")}: ${fmtD(P.updated)}</p>`:""}</section>
<section class="sec w" style="padding-top:50px">${planUI()}</section>
<section class="sec w" style="padding-top:70px"><p class="eb">${L("All updates by platform","كل التحديثات حسب المنصة")}</p><div class="chips" style="margin-top:14px" role="group" aria-label="${L("Filter by type","تصفية حسب النوع")}">${PK.map(k=>`<button type="button" class="chip" data-pk="${k[0]}" aria-pressed="${k[0]===pk}">${L(k[1],k[2])}</button>`).join("")}</div>
<div style="margin-top:26px">${P.platforms.map(pBlock).join("")}</div>
<p class="dim" style="font-size:13px;margin-top:22px;max-width:680px">${L("Rollouts vary by country and account. Items marked as tests may change before a wide launch.","يختلف توقيت الطرح حسب الدولة والحساب، والمزايا التجريبية قد تتغير قبل إطلاقها للجميع.")}</p></section>
<section class="sec w" style="text-align:center"><div class="hair" style="margin-inline:auto"></div><h2 class="hd" style="margin-inline:auto">${L("Turn platform changes into your advantage.","حوّل تغييرات المنصات إلى ميزة لك.")}</h2><p style="margin-top:34px">${cta("start",L("Start a project","ابدأ مشروعك"))}</p></section>`};
document.addEventListener("click",ev=>{const t=ev.target.closest("button[data-pk]");if(t){pk=t.dataset.pk;applyK();document.querySelectorAll(".pf").forEach(d=>{if(pk!=="all"&&d.querySelector(`.nc[data-k="${pk}"]`))d.open=true})}});


const ST=[["Business Intelligence & Briefing","ذكاء الأعمال والإحاطة","A deep-dive briefing with a strategist to dissect your numbers and your audience’s buying psychology.","جلسة معمّقة مع استراتيجي لتشريح أرقامك وفهم سيكولوجية الشراء لدى جمهورك."],
["Content Direction & Blueprinting","التوجيه والمخطط الإبداعي","Mapping the creative direction so every post positions you as a market leader.","رسم الاتجاه الإبداعي ليضعك كل منشور في موقع الريادة."],
["Strategic Brainstorming","العصف الذهني الاستراتيجي","A war room to engineer pattern-breaking concepts that stop the scroll.","غرفة عمليات نصمّم فيها أفكارًا كاسرة للمألوف توقف التمرير."],
["Milestone Storyboarding","لوحات القصة المرحلية","Concepts become a structured storyboard, so you approve the exact path.","نحوّل الأفكار إلى ستوري بورد منظّم لتعتمد المسار بدقة."],
["SOP Design & Layouts","تصميم الإجراءات والتخطيط","An operational playbook, a signature feed layout and response templates that convert traffic into sales.","دليل تشغيل وتصميم مميّز للصفحة وقوالب ردود تحوّل الزيارات إلى مبيعات."],
["Positioning Strategy","استراتيجية التموضع","A premium positioning framework that lets you dictate pricing with zero resistance.","إطار تموضع فاخر يمنحك سلطة التسعير دون مقاومة."],
["Content Architecture & Calendar","هندسة المحتوى والتقويم","A strict calendar for continuous presence in front of your competitor’s audience.","تقويم صارم لحضور مستمر أمام جمهور منافسيك."],
["Narrative Extraction & Smart Scripting","استخلاص السرد والكتابة الذكية","Psychology-driven scripts with hooks designed to freeze the viewer’s attention.","نصوص قائمة على علم النفس بخطافات تجمّد انتباه المشاهد."],
["Cinematic Production","الإنتاج السينمائي","Cinema-grade cameras and lighting for a luxury look that outclasses the feed.","كاميرات وإضاءة بمستوى السينما لمظهر فاخر يتفوّق على كل ما حوله."],
["Engineered Editing","المونتاج المُهندَس","Post-production built for retention, holding focus to the final second.","مونتاج مصمّم للاحتفاظ بالمشاهد حتى الثانية الأخيرة."],
["Market & Feed Domination","السيطرة على السوق والخلاصات","Launching content systematically to trigger the algorithms and own your audience’s feeds.","إطلاق المحتوى بنظام يحرّك الخوارزميات ويتصدّر خلاصات جمهورك."],
["Ad Operations & Optimization","إدارة الإعلانات وتحسينها","Optimized paid campaigns that scale budgets and lock in market dominance.","حملات مدفوعة محسّنة توسّع الميزانيات وترسّخ الهيمنة."]];

// ---- Growth Lab, moodboard, proposal, weekly planner ----
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const LS={get(k,v){try{const x=localStorage.getItem(k);return x?JSON.parse(x):v}catch(_){return v}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};
const copyBtn=async(b,txt)=>{try{await navigator.clipboard.writeText(txt);b.textContent=L("Copied ✓","تم النسخ ✓")}catch(_){b.textContent=L("Copy failed","تعذّر النسخ")}};

// Brand X-Ray
const XQ=[
["c",["How often do you publish?","كم مرة تنشر؟"],[["Rarely","نادرًا"],["A few times a month","عدة مرات في الشهر"],["Weekly","أسبوعيًا"],["3+ times a week","3 مرات أسبوعيًا أو أكثر"]]],
["c",["Does all your content share one recognisable look?","هل يجمع محتواك كله شكل بصري واحد مميّز؟"],[["No","لا"],["Somewhat","إلى حدٍّ ما"],["Mostly","غالبًا"],["Yes, with brand guidelines","نعم، بدليل هوية واضح"]]],
["r",["How do most of your videos open?","كيف تبدأ معظم فيديوهاتك؟"],[["Logo or intro","بالشعار أو مقدمة"],["A slow introduction","بتمهيد بطيء"],["Context, then the point","بسياق ثم الفكرة"],["A hook in the first 3 seconds","بخطّاف في أول 3 ثوانٍ"]]],
["r",["How much of your videos do people watch?","كم يشاهد الناس من فيديوهاتك؟"],[["I don’t know","لا أعرف"],["Under 25%","أقل من 25%"],["25–50%","من 25% إلى 50%"],["Over 50%","أكثر من 50%"]]],
["a",["Do you show proof: results, numbers, testimonials?","هل تعرض دليلًا: نتائج أو أرقامًا أو آراء عملاء؟"],[["Never","أبدًا"],["Rarely","نادرًا"],["Sometimes","أحيانًا"],["In most content","في معظم المحتوى"]]],
["a",["Does the founder or team appear on camera with a clear point of view?","هل يظهر المؤسس أو الفريق أمام الكاميرا برأي واضح؟"],[["Never","أبدًا"],["Rarely","نادرًا"],["Sometimes","أحيانًا"],["Regularly","بانتظام"]]],
["p",["What do clients mostly compare you on?","على أي أساس يقارنك العملاء غالبًا؟"],[["Price only","السعر فقط"],["Price and speed","السعر والسرعة"],["Quality","الجودة"],["They ask for you by name","يطلبونك بالاسم"]]],
["p",["Does your content explain why you’re worth more?","هل يشرح محتواك لماذا تستحق سعرًا أعلى؟"],[["No","لا"],["Vaguely","بشكل مبهم"],["Partly","جزئيًا"],["Clearly","بوضوح"]]]];
const XP={a:["Authority","السلطة"],r:["Retention","الاحتفاظ بالمشاهد"],c:["Consistency","الاتساق"],p:["Pricing power","قوة التسعير"]};
const XR={a:["Put proof on screen: one result, one number or one client voice in every second post, and let the founder speak with a clear opinion.","اعرض الدليل على الشاشة: نتيجة أو رقم أو رأي عميل في منشور من كل اثنين، ودع المؤسس يتحدث برأي واضح."],
r:["Rebuild your openings: the first three seconds must state the payoff or create tension. Cut logos and slow intros.","أعد بناء البدايات: الثواني الثلاث الأولى يجب أن تعلن الفائدة أو تخلق التوتر. احذف الشعارات والمقدمات البطيئة."],
c:["Set a publishing rhythm you can keep, and lock a visual system (fonts, colours, framing) so every post is recognisable without the logo.","حدّد إيقاع نشر تستطيع الالتزام به، وثبّت نظامًا بصريًا (خطوط وألوان وتأطير) حتى يُعرف كل منشور دون الشعار."],
p:["Stop competing on price: show your process, standards and outcomes so the comparison shifts from cost to value.","توقف عن المنافسة بالسعر: اعرض طريقة عملك ومعاييرك ونتائجك لتتحول المقارنة من التكلفة إلى القيمة."]};
let xa=[];
function xScore(){const s={a:0,r:0,c:0,p:0};XQ.forEach((q,i)=>s[q[0]]+=xa[i]||0);const pct={};for(const k in s)pct[k]=Math.round(s[k]/6*100);return{pct,total:Math.round(XQ.reduce((t,q,i)=>t+(xa[i]||0),0)/24*100)}}
function radar(p){const ks=["a","r","c","p"],cx=120,cy=120,R=88,pt=(i,v)=>{const g=-Math.PI/2+i*Math.PI/2;return[(cx+Math.cos(g)*R*v).toFixed(1),(cy+Math.sin(g)*R*v).toFixed(1)]};
const grid=[.25,.5,.75,1].map(f=>`<polygon points="${ks.map((_,i)=>pt(i,f).join(",")).join(" ")}" fill="none" stroke="rgba(197,199,201,.18)"/>`).join("");
const poly=ks.map((k,i)=>pt(i,Math.max(.05,p[k]/100)).join(",")).join(" ");
const lab=ks.map((k,i)=>{const q=pt(i,1.25);return `<text x="${q[0]}" y="${q[1]}" text-anchor="middle" dominant-baseline="middle" fill="#C5C7C9" font-size="11">${esc(L(XP[k][0],XP[k][1]))}</text>`}).join("");
return `<svg viewBox="-40 -14 320 268" width="100%" style="max-width:380px;display:block;margin-inline:auto" role="img" aria-label="${L("Brand score chart","مخطط نتيجة العلامة")}">${grid}<polygon points="${poly}" fill="rgba(182,154,101,.28)" stroke="#B69A65" stroke-width="2"/>${lab}</svg>`}
function xText(){const {pct,total}=xScore();return `${L("VOW-ERA Brand X-Ray","تشخيص العلامة — VOW-ERA")}\n${L("Score","النتيجة")}: ${total}/100\n`+Object.keys(XP).map(k=>`${L(XP[k][0],XP[k][1])}: ${pct[k]}%`).join("\n")+`\n\n${L("I’d like to discuss my report.","أريد مناقشة تقريري.")}`}
function xResult(){const {pct,total}=xScore(),lv=total<40?["Invisible","غير مرئية"]:total<70?["Noticed","ملحوظة"]:total<90?["Respected","محترمة"]:["Dominant","مهيمنة"],low=Object.keys(pct).sort((a,b)=>pct[a]-pct[b]).slice(0,2);
return `<div class="xr"><div><p class="eb">${L("Your score","نتيجتك")}</p><div class="big" style="font-size:clamp(84px,10vw,130px)">${total}</div><p style="margin:0">${L("Brand status","حالة العلامة")}: <b style="color:var(--gd)">${L(lv[0],lv[1])}</b></p>
<ul class="old" style="margin-top:16px">${Object.keys(XP).map(k=>`<li><time>${esc(L(XP[k][0],XP[k][1]))}</time><span><span class="meter"><i style="width:${pct[k]}%"></i></span>${pct[k]}%</span></li>`).join("")}</ul></div><div>${radar(pct)}</div></div>
<p class="eb" style="margin-top:28px">${L("Fix these first","ابدأ بإصلاح هذه")}</p>${low.map(k=>`<div class="imp" style="margin-top:12px"><p class="eb" style="margin:0 0 4px">${esc(L(XP[k][0],XP[k][1]))}</p><p style="margin:0">${esc(L(XR[k][0],XR[k][1]))}</p></div>`).join("")}
<p style="margin-top:28px;display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="${waLink(xText())}" target="_blank" rel="noopener">${L("Discuss my report on WhatsApp","ناقش تقريري على واتساب")}</a>${cta("start",L("Start a project","ابدأ مشروعك"),"o")}</p>`}
const xCount=()=>xa.filter(x=>x!==undefined).length;
const xWait=()=>`<p class="dim" style="margin-top:24px">${L("Answer all eight to see your report.","أجب عن الأسئلة الثمانية لترى تقريرك.")} (${xCount()}/8)</p>`;
function xrayUI(){return `<p class="eb">${L("8 questions · 2 minutes","8 أسئلة · دقيقتان")}</p><h2 class="d" style="font-size:clamp(26px,3vw,38px);margin:8px 0 6px">${L("How strong is your brand on social, really?","ما مدى قوة علامتك على السوشيال فعلًا؟")}</h2>
<div>${XQ.map((q,i)=>`<div class="xqi"><p style="margin:0 0 12px"><span class="num" style="font-size:20px;margin-inline-end:10px">${String(i+1).padStart(2,"0")}</span>${esc(L(q[1][0],q[1][1]))}</p><div class="chips">${q[2].map((o,v)=>`<button type="button" class="chip" data-xq="${i}" data-xv="${v}" aria-pressed="${xa[i]===v}">${esc(L(o[0],o[1]))}</button>`).join("")}</div></div>`).join("")}</div>
<div id="xres" aria-live="polite">${xCount()===8?xResult():xWait()}</div>`}

// Hook Lab
const hk={what:"",who:"",result:"",pain:""};
const HKF=[["what",["Product or topic","المنتج أو الموضوع"],["e.g. Instagram ads","مثال: إعلانات إنستجرام"]],["who",["Audience","الجمهور"],["e.g. restaurant owners","مثال: أصحاب المطاعم"]],["result",["The result they want","النتيجة التي يريدونها"],["e.g. a full house every weekend","مثال: مطعم ممتلئ كل ويكند"]],["pain",["Their mistake or pain","الخطأ أو المشكلة"],["e.g. posting without results","مثال: النشر بلا نتائج"]]];
const HF=[[["The pattern break","كسر النمط"],"Stop {pain}. Here’s what {who} should do instead.","توقّف عن {pain}. هذا ما يجب أن يفعله {who} بدلًا من ذلك.",["Open on a hard cut or a sudden sound.","ابدأ بقطع مفاجئ أو صوت حاد."]],
[["The uncomfortable question","السؤال المزعج"],"Why do most {who} never get {result}?","لماذا لا يصل معظم {who} إلى {result}؟",["Look straight into the lens, with no music for the first second.","انظر مباشرة إلى العدسة، وبلا موسيقى في الثانية الأولى."]],
[["The number","الرقم"],"3 things about {what} nobody tells {who}.","3 أشياء عن {what} لا يخبر بها أحدٌ {who}.",["Put the number on screen in large type.","اكتب الرقم على الشاشة بخط كبير."]],
[["Before / after","قبل وبعد"],"From {pain} to {result}. Here’s exactly how.","من {pain} إلى {result}. وهذه الطريقة بالضبط.",["Show the ‘before’ frame first, then cut to the ‘after’.","اعرض لقطة «قبل» أولًا ثم اقطع إلى «بعد»."]],
[["The call-out","النداء المباشر"],"If you’re one of the {who} still {pain}, watch this.","لو كنت من {who} وتعاني من {pain}، هذا الفيديو لك.",["Name the audience in the first word on screen.","اذكر الجمهور في أول كلمة على الشاشة."]],
[["The costly mistake","الخطأ المكلف"],"The {what} mistake that keeps {who} from {result}.","الخطأ في {what} الذي يحرم {who} من {result}.",["Start mid-sentence, as if the viewer walked in on a secret.","ابدأ من منتصف الجملة كأن المشاهد دخل على سر."]]];
const hFill=t=>t.replace(/\{(\w+)\}/g,(_,k)=>hk[k].trim());
const hReady=()=>HKF.every(f=>hk[f[0]].trim());
const hookOut=()=>hReady()?`<div class="grid g2" style="margin-top:28px">${HF.map((h,i)=>`<div class="cell"><p class="eb">${String(i+1).padStart(2,"0")} · ${esc(L(h[0][0],h[0][1]))}</p><p class="d hk">${esc(hFill(L(h[1],h[2])))}</p><p>${esc(L(h[3][0],h[3][1]))}</p><button type="button" class="btn o" data-hc="${i}" style="margin-top:16px;padding:10px 18px">${L("Copy","انسخ")}</button></div>`).join("")}</div>`:"";
function hookUI(){return `<p class="eb">${L("6 formulas · instant","6 صيغ · فورًا")}</p><h2 class="d" style="font-size:clamp(26px,3vw,38px);margin:8px 0 6px">${L("Write the first three seconds.","اكتب الثواني الثلاث الأولى.")}</h2><p class="dim" style="margin:0">${L("Six proven hook formulas, filled in for your brand. Pick one, then shoot it.","ست صيغ خطّافات مجرّبة، مكتوبة لعلامتك. اختر واحدة وصوّرها.")}</p>
<div class="g2f">${HKF.map(f=>`<label>${L(f[1][0],f[1][1])}<input data-hk="${f[0]}" value="${esc(hk[f[0]])}" placeholder="${esc(L(f[2][0],f[2][1]))}"></label>`).join("")}</div>
<p class="er" id="hke" role="alert" hidden>${L("Fill in all four fields.","املأ الحقول الأربعة.")}</p><p style="margin-top:22px"><button type="button" class="btn" id="hkg">${L("Write my hooks","اكتب الخطّافات")}</button></p><div id="hko">${hookOut()}</div>`}

// Cost of cheap content
const cc={sp:20000,cpm:60,cur:25,tgt:45,c:"EGP"},CUR=["EGP","USD","SAR","AED"];
function costOut(){const sp=Math.max(0,+cc.sp||0),cpm=Math.max(.01,+cc.cpm||1),cur=Math.min(100,Math.max(1,+cc.cur||1)),tgt=Math.min(100,Math.max(1,+cc.tgt||1));
const imp=sp/cpm*1000,hn=imp*cur/100,ht=imp*tgt/100,lost=sp*(1-cur/100),cn=hn?sp/hn:0,ct=ht?sp/ht:0,need=sp*tgt/cur-sp;
const n=(v,dg=0)=>new Intl.NumberFormat(lang==="ar"?"ar-EG-u-nu-latn":"en-US",{maximumFractionDigits:dg}).format(v),m=v=>`${n(v,Math.abs(v)<10?2:0)} ${cc.c}`;
const T=(a,b,c)=>`<div class="cell"><p class="eb">${a}</p><p class="d" style="font-size:clamp(26px,3vw,38px);color:var(--wh);margin:10px 0 6px" dir="ltr">${b}</p><p>${c}</p></div>`;
return `<div class="grid g2" style="margin-top:28px">${T(L("Paid for viewers who scrolled past","دفعته على مشاهدين تجاوزوا الإعلان"),m(lost),L(`${100-cur}% of your audience left in the first 3 seconds.`,`${100-cur}% من جمهورك غادر في أول 3 ثوانٍ.`))}
${T(L("Cost per engaged view","تكلفة المشاهدة الفعلية"),`${m(cn)} → <span style="color:var(--gd)">${m(ct)}</span>`,L(`Now, and at a ${tgt}% hold rate.`,`الآن، وعند نسبة بقاء ${tgt}%.`))}
${T(L("Extra engaged views a month","مشاهدات فعلية إضافية شهريًا"),(ht>=hn?"+":"")+n(ht-hn),L("Same budget, stronger first three seconds.","بالميزانية نفسها، مع ثوانٍ أولى أقوى."))}
${T(L("Budget you’d need today to match it","الميزانية الإضافية التي تحتاجها اليوم لنفس النتيجة"),need>0?"+"+m(need):m(0),L("What weak creative quietly adds to your spend.","ما يضيفه المحتوى الضعيف لإنفاقك بصمت."))}</div>`}
function costUI(){return `<p class="eb">${L("Calculator","حاسبة")}</p><h2 class="d" style="font-size:clamp(26px,3vw,38px);margin:8px 0 6px">${L("What is weak content really costing you?","كم يكلّفك المحتوى الضعيف فعلًا؟")}</h2><p class="dim" style="margin:0">${L("Every viewer who scrolls past in the first three seconds is budget you paid for and lost.","كل مشاهد يتجاوز إعلانك في أول ثلاث ثوانٍ هو ميزانية دفعتها وخسرتها.")}</p>
<div class="g4f"><label>${L("Monthly ad spend","الإنفاق الإعلاني الشهري")}<input type="number" min="0" step="100" data-cc="sp" value="${cc.sp}" dir="ltr"></label><label>${L("Currency","العملة")}<select data-cc="c">${CUR.map(c=>`<option${c===cc.c?" selected":""}>${c}</option>`).join("")}</select></label><label>${L("Average CPM","متوسط تكلفة الألف ظهور")}<input type="number" min="1" step="1" data-cc="cpm" value="${cc.cpm}" dir="ltr"></label><label>${L("3-second hold rate now (%)","نسبة البقاء بعد 3 ثوانٍ الآن (%)")}<input type="number" min="1" max="100" data-cc="cur" value="${cc.cur}" dir="ltr"></label></div>
<label style="margin-top:22px">${L("Target hold rate with stronger creative","نسبة البقاء المستهدفة بمحتوى أقوى")}: <b id="tgv" style="color:var(--gd)">${cc.tgt}%</b><input type="range" min="1" max="100" data-cc="tgt" value="${cc.tgt}" class="rng"></label>
<div id="cco" aria-live="polite">${costOut()}</div><p class="dim" style="font-size:13px;margin-top:16px">${L("Engaged view = a viewer still watching after the first 3 seconds. A simple model built on your inputs, with the same budget and CPM; real results vary by platform, audience and creative.","المشاهدة الفعلية = مشاهد ما زال يشاهد بعد أول 3 ثوانٍ. نموذج مبسّط يعتمد على أرقامك بنفس الميزانية وتكلفة الألف ظهور، والنتائج الفعلية تختلف حسب المنصة والجمهور والمحتوى.")}</p>`}

// Growth Lab page
let lt="xray";
const LT=[["xray","Brand X-Ray","تشخيص العلامة"],["hook","Hook Lab","معمل الخطّافات"],["cost","Cost of Cheap Content","تكلفة المحتوى الرخيص"]];
const LTD=[["Eight questions. A scored report on your authority, retention, consistency and pricing power.","ثمانية أسئلة، وتقرير بالدرجات عن سلطتك واحتفاظك بالمشاهد واتساقك وقوة تسعيرك."],["Six proven formulas that write the first three seconds of your next video.","ست صيغ مجرّبة تكتب الثواني الثلاث الأولى من فيديوك القادم."],["See how much of your ad budget disappears in the first three seconds.","اعرف كم من ميزانيتك الإعلانية يختفي في أول ثلاث ثوانٍ."]];
const LTOOL={xray:xrayUI,hook:hookUI,cost:costUI};
function labUI(){return `<div class="tabs" role="tablist">${LT.map(t=>`<button type="button" role="tab" class="tab" data-lt="${t[0]}" aria-selected="${t[0]===lt}">${L(t[1],t[2])}</button>`).join("")}</div><div id="lt" class="card" role="tabpanel" style="padding:clamp(22px,4vw,40px);margin-top:0">${LTOOL[lt]()}</div>`}
// Proposal + WhatsApp at the end of the brief
const SVC_ST=[[1,2,3,7,8,9],[0,5,4],[6,7,9,10],[0,1,2,3,4,5,6,7,8,9,10,11],[0,1,2,3,4,5,6,7,8,9,10,11],[0,5,1]];
const PH=[[["Discovery & briefing","الاكتشاف والإحاطة"],["Week 1","الأسبوع 1"]],[["Direction & blueprint","التوجيه والمخطط"],["Weeks 2–3","الأسبوعان 2–3"]],[["Production","الإنتاج"],["Weeks 3–6","الأسابيع 3–6"]],[["Launch & optimisation","الإطلاق والتحسين"],["Ongoing","مستمر"]]];
const KICK=[["Kick-off within a week","البدء خلال أسبوع"],["Kick-off within the month","البدء خلال الشهر"],["Kick-off in 1–3 months","البدء خلال 1–3 أشهر"],["Kick-off on your schedule","البدء حسب جدولك"]];
function scope(){const s=new Set([0]);d.services.forEach(i=>(SVC_ST[i]||[]).forEach(x=>s.add(x)));return[...s].sort((a,b)=>a-b)}

// Moodboard
let MB=LS.get("vw_mb",[]).filter(i=>i>=0&&i<STY.length);
const styName=i=>L(STY[i][2][0],STY[i][2][1]);
const mbCount=n=>lang==="ar"?(n===1?"أسلوب واحد":n===2?"أسلوبان":`${n} أساليب`):`${n} style${n>1?"s":""}`;
const mbBtn=i=>`<button type="button" class="mbt" data-mb="${i}" aria-pressed="${MB.includes(i)}">${MB.includes(i)?"✓":"+"} ${L("Moodboard","لوحة الإلهام")}</button>`;
const mbNote=()=>MB.length?`<div class="card" style="margin-top:18px;padding:16px 18px"><p class="eb" style="margin:0 0 10px">${L("Moodboard attached","لوحة الإلهام مرفقة")}</p><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${MB.map(i=>`<span class="mbs s-${STY[i][0]}"></span><span style="font-size:14px;margin-inline-end:10px">${esc(styName(i))}</span>`).join("")}</div></div>`:"";
function togMB(i){MB=MB.includes(i)?MB.filter(x=>x!==i):[...MB,i].slice(-6);LS.set("vw_mb",MB);updMB()}
function updMB(){document.querySelectorAll("[data-mb]").forEach(b=>{const on=MB.includes(+b.dataset.mb);b.setAttribute("aria-pressed",on);b.textContent=b.classList.contains("mbt")?(on?"✓ ":"+ ")+L("Moodboard","لوحة الإلهام"):(on?L("✓ In your moodboard","✓ في لوحة الإلهام"):L("+ Add to moodboard","+ أضف إلى لوحة الإلهام"))});
const bar=$("#mbar");if(!bar)return;const show=MB.length>0&&(page==="style-atlas"||page==="contact");bar.hidden=!show;document.body.classList.toggle("mbon",show);
if(show)bar.innerHTML=`<div class="w" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;justify-content:space-between"><div style="display:flex;align-items:center;gap:8px">${MB.map(i=>`<span class="mbs s-${STY[i][0]}"></span>`).join("")}<span style="margin-inline-start:6px;font-size:14px">${L("Moodboard","لوحة الإلهام")} · ${mbCount(MB.length)}</span></div><div style="display:flex;gap:10px"><button type="button" class="btn o" data-mbview="1" style="padding:10px 18px">${L("View","عرض")}</button>${page!=="contact"?`<button type="button" class="btn" data-mbuse="1" style="padding:10px 18px">${L("Use in my brief","استخدمها في طلبي")}</button>`:""}</div></div>`}
function openMB(){const dl=$("#sd");if(!dl)return;const pal=[...new Set(MB.flatMap(i=>STY[i][8]))].slice(0,10);
$("#sdb").innerHTML=`<div class="sdt"><p class="eb">${L("Your moodboard","لوحة الإلهام")}</p><h2 class="d" id="sdh" style="font-size:clamp(26px,3vw,38px);margin:10px 0 18px">${L("The look you’re after","الشكل الذي تبحث عنه")}</h2>${MB.length?`<div class="mbg">${MB.map(i=>`<div>${swatch(STY[i][0])}<p style="margin:8px 0 0;font-size:14px">${esc(styName(i))}</p></div>`).join("")}</div>
<div class="sdr" style="margin-top:18px"><p class="eb">${L("Combined palette","لوحة الألوان المجمّعة")}</p><div class="pal">${pal.map(c=>`<i style="background:${c}" title="${c}"></i>`).join("")}</div></div>
<p style="margin-top:22px;display:flex;gap:12px;flex-wrap:wrap"><button type="button" class="btn" data-mbuse="1">${L("Use in my brief","استخدمها في طلبي")}</button><button type="button" class="btn o" data-mbclr="1">${L("Clear moodboard","امسح اللوحة")}</button></p>`:`<p class="dim">${L("Your moodboard is empty. Add styles from the Style Atlas.","لوحة الإلهام فارغة. أضف أساليب من أطلس الأساليب.")}</p>`}</div>`;
$("#sdx").setAttribute("aria-label",L("Close","إغلاق"));if(!dl.open)dl.showModal();$("#sdx").focus()}

// Weekly planner (Platform Pulse)
const IND=[["food","Food & cafés","مطاعم ومقاهٍ"],["realestate","Real estate","عقارات"],["beauty","Beauty & fashion","تجميل وأزياء"],["ecom","E-commerce","تجارة إلكترونية"],["b2b","B2B & services","خدمات وشركات"],["creator","Personal brand","علامة شخصية"]];
let pi=LS.get("vw_pi","food"),pp=LS.get("vw_pp",null);const doneMap=LS.get("vw_done",{});
const pKey=(p,u)=>p.id+"|"+u.d+"|"+u.t[0].slice(0,40);
function planOut(){const P=PU(),rows=[];P.platforms.filter(p=>pp.includes(p.id)).forEach(p=>p.new.forEach(u=>{if(!u.ind||u.ind.includes("all")||u.ind.includes(pi))rows.push([p,u])}));rows.sort((a,b)=>byDate(a[1],b[1]));
if(!rows.length)return `<p class="dim" style="margin-top:20px">${L("Pick at least one platform.","اختر منصة واحدة على الأقل.")}</p>`;const dn=rows.filter(([p,u])=>doneMap[pKey(p,u)]).length;
return `<p class="eb" style="margin-top:26px">${L("Your action list","قائمة مهامك")} · ${dn}/${rows.length}</p><ul class="todo">${rows.map(([p,u])=>{const k=pKey(p,u);return `<li><label><input type="checkbox" data-pc="${esc(k)}"${doneMap[k]?" checked":""}>${glyph(p).replace('class="gl"','class="gl sm"')}<span><b>${esc(L(u.i[0],u.i[1]))}</b><small class="dim">${esc(L(p.name[0],p.name[1]))} · ${esc(L(u.t[0],u.t[1]))} · ${fmtD(u.d)}</small></span></label></li>`}).join("")}</ul>`}
function planUI(){const P=PU();if(!pp)pp=P.platforms.map(p=>p.id);return `<div class="card" id="plan" style="padding:clamp(22px,4vw,36px)"><p class="eb">${L("Your week on social","أسبوعك على السوشيال")}</p><h2 class="d" style="font-size:clamp(24px,2.8vw,36px);margin:8px 0 6px">${L("Turn the latest changes into your to-do list.","حوّل آخر التغييرات إلى قائمة مهامك.")}</h2><p class="dim" style="margin:0">${L("Choose your industry and the platforms you use. Your ticks are saved on this device.","اختر مجالك والمنصات التي تستخدمها. علاماتك تُحفظ على هذا الجهاز.")}</p>
<p class="eb" style="margin-top:22px;color:var(--sv)">${L("Industry","المجال")}</p><div class="chips" style="margin-top:8px">${IND.map(x=>`<button type="button" class="chip" data-pi="${x[0]}" aria-pressed="${x[0]===pi}">${L(x[1],x[2])}</button>`).join("")}</div>
<p class="eb" style="margin-top:18px;color:var(--sv)">${L("Platforms","المنصات")}</p><div class="chips" style="margin-top:8px">${P.platforms.map(p=>`<button type="button" class="chip" data-pp="${p.id}" aria-pressed="${pp.includes(p.id)}">${esc(L(p.name[0],p.name[1]))}</button>`).join("")}</div>
<div id="ppo" aria-live="polite">${planOut()}</div></div>`}

// Events
document.addEventListener("click",ev=>{const g=ev.target.closest("[data-go]");if(g)lt=g.dataset.go;
const t=ev.target.closest("button");if(!t)return;const ds=t.dataset;
if(ds.xq!==undefined){const i=+ds.xq,v=+ds.xv;xa[i]=v;t.parentElement.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b===t));const r=$("#xres");const was=r.querySelector(".xr");r.innerHTML=xCount()===8?xResult():xWait();if(!was&&xCount()===8)track("xray_complete",{score:xScore().total});if(!was&&xCount()===8)r.scrollIntoView({behavior:"smooth",block:"start"});return}
if(ds.lt){lt=ds.lt;track("lab_tool",{tool:lt});try{history.replaceState(null,"","#"+lt)}catch(_){}document.querySelectorAll("[data-lt]").forEach(b=>b.setAttribute("aria-selected",b===t));$("#lt").innerHTML=LTOOL[lt]();return}
if(t.id==="hkg"){const ok=hReady();if(ok)track("hooks_generated");$("#hke").hidden=ok;$("#hko").innerHTML=hookOut();return}
if(ds.hc!==undefined){const h=HF[+ds.hc];copyBtn(t,hFill(L(h[1],h[2])));return}
if(ds.mb!==undefined){togMB(+ds.mb);return}
if(ds.mbview){openMB();return}
if(ds.mbclr){MB=[];LS.set("vw_mb",MB);updMB();openMB();return}
if(ds.mbuse){const dl=$("#sd");if(dl&&dl.open)dl.close();track("moodboard_to_brief",{count:MB.length});location.href=href("contact");return}
if(ds.pi){pi=ds.pi;LS.set("vw_pi",pi);document.querySelectorAll("[data-pi]").forEach(b=>b.setAttribute("aria-pressed",b===t));$("#ppo").innerHTML=planOut();return}
if(ds.pp){pp=pp.includes(ds.pp)?pp.filter(x=>x!==ds.pp):[...pp,ds.pp];LS.set("vw_pp",pp);t.setAttribute("aria-pressed",pp.includes(ds.pp));$("#ppo").innerHTML=planOut();return}});
document.addEventListener("input",ev=>{const e=ev.target,ds=e.dataset||{};
if(ds.hk){hk[ds.hk]=e.value;return}
if(ds.cc){cc[ds.cc]=e.value;if(ds.cc==="tgt")$("#tgv").textContent=e.value+"%";$("#cco").innerHTML=costOut();return}
if(ds.ba){e.closest(".ba").style.setProperty("--p",e.value+"%")}});
document.addEventListener("change",ev=>{const k=ev.target.dataset&&ev.target.dataset.pc;if(k===undefined)return;if(ev.target.checked)doneMap[k]=1;else delete doneMap[k];LS.set("vw_done",doneMap);const p=$("#ppo").querySelector(".eb");if(p){const all=$("#ppo").querySelectorAll("[data-pc]"),c=[...all].filter(x=>x.checked).length;p.textContent=`${L("Your action list","قائمة مهامك")} · ${c}/${all.length}`}});

function proposal(){const sc=scope();return `<p class="eb">${L("Your preliminary proposal","العرض المبدئي")}</p><h3 tabindex="-1" id="wh">${esc(L("A growth plan for ","خطة نموّ لـ ")+d.brand)}</h3><p class="dim" style="margin:0">${L("Indicative only. We confirm scope, timing and investment after a short briefing call.","مبدئي فقط. نؤكد النطاق والتوقيت والاستثمار بعد مكالمة إحاطة قصيرة.")}</p>
<p class="eb" style="margin-top:26px">${L("Recommended stages","المراحل المقترحة")}</p><div class="chips" style="margin-top:10px">${sc.map(i=>`<span class="chip" style="cursor:default">${String(i+1).padStart(2,"0")} · ${esc(L(ST[i][0],ST[i][1]))}</span>`).join("")}</div>
<p class="eb" style="margin-top:26px">${L("Indicative roadmap","خارطة طريق مبدئية")} · ${esc(L(...(KICK[d.time]||KICK[3])))}</p><div class="grid g4 m12" style="margin-top:10px">${PH.map((p,i)=>`<div class="cell" style="padding:18px"><span class="num" style="font-size:28px">0${i+1}</span><h3 style="font-size:16px;margin:6px 0 4px">${esc(L(p[0][0],p[0][1]))}</h3><p>${esc(L(p[1][0],p[1][1]))}</p></div>`).join("")}</div>
${MB.length?`<p class="eb" style="margin-top:26px">${L("Your moodboard","لوحة الإلهام")}</p><p style="margin:6px 0 0">${esc(MB.map(styName).join(" · "))}</p>`:""}`}


// ---- Static-site init (replaces the old hash router) ----
lang=document.documentElement.lang==="ar"?"ar":"en";page=document.body.dataset.page||"home";
try{const r=sessionStorage.getItem("vow_refs");if(r&&!d.refs){d.refs=r}}catch(_){}
if(page==="pulse"&&$("#pulse-root")&&window.PULSE){$("#pulse-root").innerHTML=PAGES.pulse().replace("padding-top:150px","padding-top:20px")}
if($("#pulse-teaser")&&window.PULSE){const t=pulseTeaser();if(t){const w=document.createElement("div");w.innerHTML=t;const n=w.firstElementChild;n.id="pulse-teaser";$("#pulse-teaser").replaceWith(n)}}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll(".rv").forEach(x=>io.observe(x));
if($("#lab-root")){const h=location.hash.slice(1);if(LTOOL[h])lt=h;$("#lab-root").innerHTML=labUI()}
if(page==="style-atlas"){document.querySelectorAll(".sa>.sc[data-sx]").forEach(b=>{const w=document.createElement("div");w.className="scw";w.dataset.c=b.dataset.c;if(b.hidden)w.hidden=true;b.removeAttribute("data-c");b.hidden=false;b.replaceWith(w);w.appendChild(b);w.insertAdjacentHTML("beforeend",mbBtn(+b.dataset.sx))})}
if(page==="style-atlas"||page==="contact"){const b=document.createElement("div");b.id="mbar";b.hidden=true;document.body.appendChild(b)}
if($("#ws"))draw();
updMB();
document.addEventListener("click",ev=>{const a=ev.target.closest("a");if(!a)return;const h=a.getAttribute("href")||"";
if(h.startsWith("https://wa.me"))track("whatsapp_click",{link_location:a.dataset.loc||"body"});
else if(h.startsWith("tel:"))track("phone_click",{link_location:a.dataset.loc||"body"});
else if(h.startsWith("mailto:"))track("email_click",{link_location:a.dataset.loc||"body"});
else if(a.classList.contains("lang")){track("lang_switch",{to:a.getAttribute("hreflang")});try{localStorage.setItem("vow_lang",a.getAttribute("hreflang"))}catch(_){}}});
try{localStorage.setItem("vow_lang",lang)}catch(_){}

// ---- 2026-12-03: page-aware WhatsApp text, lead-magnet form, showreel tracking ----
(function(){
  const h1=(document.querySelector("main h1")||{}).innerText||document.title;
  const ctx=h1.replace(/\s+/g," ").trim().slice(0,90);
  const pre=lang==="ar"?"مرحبًا VOW-ERA، وصلت لكم من صفحة: ":"Hi VOW-ERA, I found you on the page: ";
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{
    if(a.href.includes("text="))return;
    a.href=a.href.replace(/\/?$/,"")+"?text="+encodeURIComponent(pre+ctx);
  });
  document.querySelectorAll(".magnet").forEach(box=>{
    const f=box.querySelector("form"),msg=box.querySelector(".mg-msg");
    f.addEventListener("submit",ev=>{
      ev.preventDefault();
      const email=(f.email.value||"").trim(),name=(f.name.value||"").trim();
      if(!/^\S+@\S+\.\S+$/.test(email)){msg.textContent=box.dataset.err;return}
      const payload={lang,name,email,brand:"(lead magnet)",about:"Lead magnet: one-page marketing plan",summary:`Lead magnet download — one-page marketing plan\nName: ${name}\nEmail: ${email}\nPage: ${location.href}`,page:location.href};
      sendLead(payload,"lead_magnet");
      if(CFG.formEndpoint){fetch(CFG.formEndpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(payload)}).catch(()=>{})}
      track("generate_lead",{method:"lead_magnet"});
      f.hidden=true;msg.innerHTML="";const p=document.createElement("span");p.textContent=box.dataset.ok+" ";
      const l=document.createElement("a");l.href=box.dataset.copy;l.target="_blank";l.rel="noopener";l.className="btn";l.textContent=box.dataset.open;
      msg.append(p,l);
    });
  });
  document.querySelectorAll("video[data-track]").forEach(v=>v.addEventListener("play",()=>track("video_play",{video:v.getAttribute("aria-label")}),{once:true}));
})();
