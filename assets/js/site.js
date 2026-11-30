/* VOW-ERA site runtime: brief wizard, Style Atlas, Platform Pulse (data in /updates.js) and tracking. */

const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang="en",page="home";const L=(e,a)=>lang==="ar"?a:e;
const BASE="/vowera.antiagency/";
const PMAP={home:"",start:"contact/",contact:"contact/",styles:"style-atlas/","style-atlas":"style-atlas/",capabilities:"services/",services:"services/",intelligence:"insights/",insights:"insights/",work:"work/",method:"method/",about:"about/",privacy:"privacy/",pulse:"pulse/"};
const href=(p,l=lang)=>`${BASE}${l}/${PMAP[p]??(p+"/")}`;
const WA="201069023767",EMAIL="ziaad.taarek90@gmail.com";
const CFG=window.VOW_CFG||{};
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
if(st==4)b=chips("styles",1)+ee("styles")+`<p class="dim" style="margin:14px 0 0;font-size:14px">${L("Want to see more directions? ","تريد رؤية أساليب أكثر؟ ")}<a href="${href("styles")}" style="color:var(--gd)">${L("Browse the Style Atlas","تصفّح أطلس الأساليب")}</a></p>`+f("refs",L("References or inspiration (optional)","مراجع أو مصادر إلهام (اختياري)"),{ta:3});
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
function summary(){const j=(k)=>d[k].map(i=>en(k,i)).join(", ");return`NEW PROJECT BRIEF — VOW-ERA (${lang.toUpperCase()})\n\nName: ${d.name}\nEmail: ${d.email}\nBrand: ${d.brand} (${d.industry})\nLinks: ${d.links||"-"}\nAbout: ${d.about}\n\nGoals: ${j("goals")}${d.goalsOther?" — "+d.goalsOther:""}\nCapabilities: ${j("services")}\n\nAudience: ${en("age",d.age)} · ${d.loc} · ${d.interests}\n${d.aud}\n\nVisual direction: ${j("styles")}\nReferences: ${d.refs||"-"}\nBudget: ${en("budget",d.budget)}\nTimeline: ${en("time",d.time)}\nNotes: ${d.notes||"-"}`}
function done(){$("#pb").style.width="100%";const s=summary(),wa=`https://wa.me/${WA}?text=${encodeURIComponent(s)}`,ml=`mailto:${EMAIL}?subject=${encodeURIComponent("New project brief — "+d.brand)}&body=${encodeURIComponent(s)}`;
const box=(h,p)=>`<div role="status" style="text-align:center;padding:20px 0"><p class="d" style="font-size:40px;color:var(--gd)">${h}</p><p class="dim">${p}</p><p style="margin-top:22px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap"><a class="btn" href="${wa}" target="_blank" rel="noopener">${L("Send via WhatsApp","أرسل عبر واتساب")}</a><a class="btn o" href="${ml}">${L("Send by email","أرسل بالبريد")}</a><button class="btn o" id="cp" type="button">${L("Copy my brief","انسخ طلبي")}</button></p></div>`;
const bindCp=()=>{const c=$("#cp");if(c)c.onclick=async()=>{try{await navigator.clipboard.writeText(s);c.textContent=L("Copied ✓","تم النسخ ✓")}catch(_){c.textContent=L("Copy failed","تعذّر النسخ")}}};
const ok=()=>{$("#ws").innerHTML=box(L("Brief received.","وصلنا طلبك."),L("Thank you — a strategist will reply within one working day. Want a faster answer? Send it on WhatsApp too.","شكرًا لك — سيردّ عليك أحد المخطِّطين خلال يوم عمل. تريد ردًا أسرع؟ أرسله على واتساب أيضًا."));bindCp();track("generate_lead",{method:"brief_form",budget:en("budget",d.budget)})};
const manual=()=>{$("#ws").innerHTML=box(L("Your brief is ready.","طلبك جاهز."),L("Send it to us on WhatsApp or by email — it’s already written for you.","أرسله إلينا عبر واتساب أو البريد — الطلب مكتوب وجاهز."));bindCp();track("brief_ready",{budget:en("budget",d.budget)})};
if(!CFG.formEndpoint){manual();return}
$("#ws").innerHTML=`<p class="dim" role="status" style="text-align:center;padding:30px 0">${L("Sending…","جارٍ الإرسال…")}</p>`;
const payload=Object.assign({},d,{lang,summary:s,page:location.href,goals:d.goals.map(i=>en("goals",i)).join(", "),services:d.services.map(i=>en("services",i)).join(", "),styles:d.styles.map(i=>en("styles",i)).join(", "),age:en("age",d.age),budget:en("budget",d.budget),time:en("time",d.time)});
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
function applyF(){document.querySelectorAll(".sc[data-c]").forEach(c=>c.hidden=sf!=="all"&&c.dataset.c!==sf);document.querySelectorAll("[data-sf]").forEach(c=>c.setAttribute("aria-pressed",c.dataset.sf===sf))}
function openS(i){const s=STY[i],dl=$("#sd");if(!dl)return;
$("#sdb").innerHTML=`<div class="sdg">${swatch(s[0])}<div class="sdt"><p class="eb">${L(s[3][0],s[3][1])}</p><h2 class="d" id="sdh" style="font-size:clamp(28px,3.4vw,42px);margin:10px 0 12px">${L(s[2][0],s[2][1])}</h2><p class="dim" style="margin:0 0 22px">${L(s[4][0],s[4][1])}</p>
<div class="sdr"><p class="eb">${L("Palette","لوحة الألوان")}</p><div class="pal">${s[8].map(c=>`<i style="background:${c}" title="${c}"></i>`).join("")}</div></div>
<div class="sdr"><p class="eb">${L("Typography & craft","الخطوط والحِرفة")}</p><p>${L(s[5][0],s[5][1])}</p></div>
<div class="sdr"><p class="eb">${L("Mood","الإحساس")}</p><p>${L(s[6][0],s[6][1])}</p></div>
<div class="sdr" style="border-bottom:1px solid var(--ln)"><p class="eb">${L("Best for","الأنسب لـ")}</p><p>${L(s[7][0],s[7][1])}</p></div>
<p style="margin-top:26px"><button type="button" class="btn" data-sty="${i}">${L("Start a project in this direction","ابدأ مشروعك بهذا الأسلوب")}</button></p></div></div>`;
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
<section class="sec w" style="padding-top:50px"><div class="chips" role="group" aria-label="${L("Filter by type","تصفية حسب النوع")}">${PK.map(k=>`<button type="button" class="chip" data-pk="${k[0]}" aria-pressed="${k[0]===pk}">${L(k[1],k[2])}</button>`).join("")}</div>
<div style="margin-top:26px">${P.platforms.map(pBlock).join("")}</div>
<p class="dim" style="font-size:13px;margin-top:22px;max-width:680px">${L("Rollouts vary by country and account. Items marked as tests may change before a wide launch.","يختلف توقيت الطرح حسب الدولة والحساب، والمزايا التجريبية قد تتغير قبل إطلاقها للجميع.")}</p></section>
<section class="sec w" style="text-align:center"><div class="hair" style="margin-inline:auto"></div><h2 class="hd" style="margin-inline:auto">${L("Turn platform changes into your advantage.","حوّل تغييرات المنصات إلى ميزة لك.")}</h2><p style="margin-top:34px">${cta("start",L("Start a project","ابدأ مشروعك"))}</p></section>`};
document.addEventListener("click",ev=>{const t=ev.target.closest("button[data-pk]");if(t){pk=t.dataset.pk;applyK();document.querySelectorAll(".pf").forEach(d=>{if(pk!=="all"&&d.querySelector(`.nc[data-k="${pk}"]`))d.open=true})}});


// ---- Static-site init (replaces the old hash router) ----
lang=document.documentElement.lang==="ar"?"ar":"en";page=document.body.dataset.page||"home";
try{const r=sessionStorage.getItem("vow_refs");if(r&&!d.refs){d.refs=r}}catch(_){}
if(page==="pulse"&&$("#pulse-root")&&window.PULSE){$("#pulse-root").innerHTML=PAGES.pulse().replace("padding-top:150px","padding-top:20px")}
if($("#pulse-teaser")&&window.PULSE){const t=pulseTeaser();if(t){const w=document.createElement("div");w.innerHTML=t;const n=w.firstElementChild;n.id="pulse-teaser";$("#pulse-teaser").replaceWith(n)}}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll(".rv").forEach(x=>io.observe(x));
if($("#ws"))draw();
document.addEventListener("click",ev=>{const a=ev.target.closest("a");if(!a)return;const h=a.getAttribute("href")||"";
if(h.startsWith("https://wa.me"))track("whatsapp_click",{link_location:a.dataset.loc||"body"});
else if(h.startsWith("tel:"))track("phone_click",{link_location:a.dataset.loc||"body"});
else if(h.startsWith("mailto:"))track("email_click",{link_location:a.dataset.loc||"body"});
else if(a.classList.contains("lang")){track("lang_switch",{to:a.getAttribute("hreflang")});try{localStorage.setItem("vow_lang",a.getAttribute("hreflang"))}catch(_){}}});
try{localStorage.setItem("vow_lang",lang)}catch(_){}
