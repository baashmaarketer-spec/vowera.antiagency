# -*- coding: utf-8 -*-
"""Local (Mansoura) and industry landing pages, EN/AR."""

MAGNET_SHEET = "1nRAwnzQBl0CxKPumxD9suY9wRnfOihe2CP1RcSyEqp8"
MAGNET_COPY_URL = f"https://docs.google.com/spreadsheets/d/{MAGNET_SHEET}/copy"

LANDINGS = [
 {
  "key": "mansoura", "path": "mansoura/", "type": "local",
  "services": ["paid-advertising", "social-media-management", "content-video-production", "website-development"],
  "en": {
   "nav": "Mansoura",
   "title": "Marketing Agency in Mansoura: Ads, Social Media & Websites | VOW-ERA",
   "desc": "VOW-ERA is a marketing agency with a team in Mansoura: paid ads, social media management, ad video shoots and website design for businesses in Mansoura and Dakahlia.",
   "eb": "Mansoura · Dakahlia",
   "h1": "A marketing agency in Mansoura — with a Cairo-level standard.",
   "intro": "Part of the VOW-ERA team works from Mansoura, so businesses in Mansoura and across Dakahlia get the same strategy, production and ads we deliver for brands in Cairo and the Gulf — with briefings and shoots on your doorstep.",
   "why_h": "Why work with a team that’s actually here",
   "why": [
    ["Briefings in person", "Meet the people planning your marketing, see the plan on paper, and agree on the numbers face to face."],
    ["Shoots on location", "Product, restaurant, showroom and clinic shoots in Mansoura and Dakahlia without travel costs from Cairo."],
    ["Content that sounds local", "Scripts and captions written for how your customers in Mansoura actually talk and buy."],
    ["Bigger-market playbook", "The same method we use for clients in Cairo and the Gulf, applied to a market where most competitors still post without a plan."]],
   "svc_h": "What we do for businesses in Mansoura",
   "faq": [
    ["Do you run paid ads for businesses in Mansoura?", "Yes. We plan and manage Facebook, Instagram, TikTok and Google ads targeted to Mansoura, Dakahlia or wider Egypt, depending on where your customers are."],
    ["Can you shoot ad videos in Mansoura?", "Yes. Part of our team is based in Mansoura, so we shoot on location in Mansoura and across Dakahlia."],
    ["Do you design websites for companies in Mansoura?", "Yes. We design and code fast, bilingual websites and online stores for companies in Mansoura and anywhere in Egypt."],
    ["What’s the minimum project size?", "Marketing projects and company websites start from EGP 28,000. Not sure yet? Start with a trial shoot from EGP 5,000. You’ll get an exact scope and price after a short brief."]]
  },
  "ar": {
   "nav": "المنصورة",
   "title": "شركة تسويق الكتروني في المنصورة: إعلانات ممولة وسوشيال ميديا ومواقع | VOW-ERA",
   "desc": "VOW-ERA شركة تسويق إلكتروني بفريق في المنصورة: إعلانات ممولة، إدارة صفحات السوشيال ميديا، تصوير إعلانات، وتصميم مواقع للشركات في المنصورة والدقهلية.",
   "eb": "المنصورة · الدقهلية",
   "h1": "شركة تسويق إلكتروني في المنصورة… بمعيار القاهرة والخليج",
   "intro": "جزء من فريق VOW-ERA يعمل من المنصورة، لذلك تحصل الشركات في المنصورة والدقهلية على نفس مستوى الاستراتيجية والإنتاج والإعلانات الذي نقدّمه لعلامات في القاهرة والخليج، مع إحاطات وتصوير بالقرب منك.",
   "why_h": "لماذا تعمل مع فريق موجود هنا فعلًا",
   "why": [
    ["إحاطة وجهًا لوجه", "قابِل الفريق الذي يخطّط تسويقك، وشاهد الخطة على الورق، واتفقوا على الأرقام مباشرة."],
    ["تصوير في موقعك", "تصوير منتجات ومطاعم وصالات عرض وعيادات في المنصورة والدقهلية دون تكاليف انتقال من القاهرة."],
    ["محتوى بلغة جمهورك", "سيناريوهات ونصوص مكتوبة بالطريقة التي يتكلم ويشتري بها عملاؤك في المنصورة."],
    ["منهج أسواق أكبر", "نفس المنهج الذي نعمل به مع عملاء في القاهرة والخليج، في سوق ما زال أغلب المنافسين فيه ينشرون بلا خطة."]],
   "svc_h": "خدماتنا للشركات في المنصورة",
   "faq": [
    ["هل تديرون إعلانات ممولة لشركات في المنصورة؟", "نعم. نخطّط وندير إعلانات فيسبوك وإنستجرام وتيك توك وجوجل موجّهة للمنصورة أو الدقهلية أو مصر كلها، حسب مكان عملائك."],
    ["هل تصوّرون إعلانات فيديو في المنصورة؟", "نعم. جزء من فريقنا مقيم في المنصورة، فنصوّر في موقعك داخل المنصورة وفي محافظة الدقهلية."],
    ["هل تصممون مواقع لشركات في المنصورة؟", "نعم. نصمّم ونبرمج مواقع ومتاجر إلكترونية سريعة بالعربية والإنجليزية للشركات في المنصورة وفي أي مكان في مصر."],
    ["ما أقل قيمة لمشروع؟", "مشاريع التسويق والمواقع التعريفية تبدأ من 28,000 جنيه مصري، ولو حابب تجرّب شغلنا الأول ابدأ بجلسة تصوير تجريبية من 5,000 جنيه. ويصلك نطاق العمل والسعر بالتفصيل بعد إحاطة قصيرة."]]
  }
 },
 {
  "key": "ind:food-beverage", "path": "industries/food-beverage/", "type": "industry",
  "services": ["content-video-production", "social-media-management", "paid-advertising"],
  "en": {
   "nav": "Food & Beverage",
   "title": "Marketing for Food, Dairy & Restaurant Brands | VOW-ERA",
   "desc": "Marketing for food, dairy and restaurant brands in Egypt and the Gulf: product and restaurant ad shoots, recipe content, social media and paid campaigns.",
   "eb": "Industries · Food & Beverage",
   "h1": "Marketing for food, dairy and restaurant brands.",
   "intro": "Food is bought with the eyes first. We’ve produced product films, recipe content and launch campaigns for dairy and packaged-food brands, and we bring the same craft to restaurants and cafés: shots that make people hungry, and campaigns that turn that into orders.",
   "why_h": "What works in food marketing",
   "why": [
    ["Product as the hero", "Lighting, texture and motion that make the product look as good as it tastes — the single biggest driver of food ad performance."],
    ["Recipe & usage content", "Showing the product inside real dishes builds habits, not just one-off purchases."],
    ["Distributor & B2B angle", "Content for supermarkets, chefs and wholesalers, not only for end consumers."],
    ["Seasonal calendar", "Ramadan, Eid, back-to-school and summer planned months ahead, not the week before."]],
   "svc_h": "Services for food brands",
   "faq": [
    ["Do you shoot restaurant and food product ads?", "Yes. Product shoots, restaurant dishes and recipe videos are a core part of our production work."],
    ["Have you worked with food brands before?", "Yes — including a dairy and ghee brand and packaged-food brands, with product films, recipe content and launch campaigns. Selected work is on our Work page."],
    ["Can you run delivery-app or order-focused campaigns?", "We plan paid campaigns around the action that matters — orders, calls, WhatsApp messages or distributor inquiries — and track it."],
    ["What’s the minimum project size?", "Marketing projects start from EGP 28,000, or start with a trial shoot from EGP 5,000."]]
  },
  "ar": {
   "nav": "الأغذية والمطاعم",
   "title": "تسويق المطاعم وشركات الأغذية وتصوير إعلانات المنتجات | VOW-ERA",
   "desc": "تسويق شركات الأغذية والألبان والمطاعم في مصر والخليج: تصوير إعلانات منتجات ومطاعم، محتوى وصفات، إدارة سوشيال ميديا وحملات ممولة.",
   "eb": "القطاعات · الأغذية والمطاعم",
   "h1": "تسويق شركات الأغذية والمطاعم… من الصورة حتى الطلب",
   "intro": "الأكل يُشترى بالعين أولًا. أنتجنا أفلام منتجات ومحتوى وصفات وحملات إطلاق لعلامات ألبان وسمن وأغذية معبّأة، ونقدّم نفس الحِرفة للمطاعم والكافيهات: لقطات تفتح الشهية، وحملات تحوّلها إلى طلبات.",
   "why_h": "ما الذي ينجح في تسويق الأغذية",
   "why": [
    ["المنتج هو البطل", "إضاءة وملمس وحركة تجعل المنتج يبدو بنفس جودة طعمه، وهذا أكبر عامل في أداء إعلانات الأكل."],
    ["محتوى الوصفات والاستخدام", "عرض المنتج داخل أطباق حقيقية يبني عادة شراء، لا عملية شراء واحدة."],
    ["زاوية الموزعين والشركات", "محتوى للسوبر ماركت والشيفات وتجار الجملة، لا للمستهلك النهائي فقط."],
    ["تقويم المواسم", "رمضان والعيد والمدارس والصيف تُخطَّط قبلها بشهور، لا قبلها بأسبوع."]],
   "svc_h": "خدماتنا لشركات الأغذية",
   "faq": [
    ["هل تصوّرون إعلانات مطاعم ومنتجات غذائية؟", "نعم. تصوير المنتجات وأطباق المطاعم وفيديوهات الوصفات جزء أساسي من إنتاجنا."],
    ["هل عملتم مع شركات أغذية من قبل؟", "نعم، منها علامة ألبان وسمن وعلامات أغذية معبّأة، بأفلام منتجات ومحتوى وصفات وحملات إطلاق. نماذج مختارة في صفحة أعمالنا."],
    ["هل تديرون حملات موجّهة للطلبات؟", "نخطّط الحملات حول الإجراء المهم لك — طلبات أو مكالمات أو رسائل واتساب أو استفسارات موزعين — ونتتبّعه."],
    ["ما أقل قيمة لمشروع؟", "مشاريع التسويق تبدأ من 28,000 جنيه مصري، أو ابدأ بجلسة تصوير تجريبية من 5,000 جنيه."]]
  }
 },
 {
  "key": "ind:home-furniture", "path": "industries/home-furniture/", "type": "industry",
  "services": ["content-video-production", "paid-advertising", "social-media-management"],
  "en": {
   "nav": "Home & Furniture Retail",
   "title": "Marketing for Furniture & Home Retailers | VOW-ERA",
   "desc": "Marketing for furniture, home furnishing and showroom retailers in Egypt and the Gulf: offer-led reels, showroom content and paid campaigns that bring visits and inquiries.",
   "eb": "Industries · Home & Furniture",
   "h1": "Marketing for furniture and home retailers.",
   "intro": "Furniture is a considered purchase: people compare, ask about installments and visit more than one showroom. We’ve produced offer-led reels and showroom content for home furnishing retailers that answer those questions before the customer walks in.",
   "why_h": "What moves furniture buyers",
   "why": [
    ["Offers made clear", "Installments, bundles and price anchors explained in seconds, not hidden in captions."],
    ["The showroom on screen", "Walkthroughs that make people want to visit — and tell them exactly where and when."],
    ["Quality you can see", "Close-ups of fabric, finishing and materials that justify the price."],
    ["Inquiry-first campaigns", "Ads optimised for WhatsApp messages and showroom visits, not just views."]],
   "svc_h": "Services for home retailers",
   "faq": [
    ["Have you worked with furniture retailers?", "Yes. We’ve produced offer-led reels and showroom content for home furnishing retailers in Egypt. Selected work is shared on request."],
    ["Can you shoot in our showroom?", "Yes. Showroom and product shoots are planned around your opening hours."],
    ["Do you run ads that bring showroom visits?", "We plan campaigns around messages, calls and visits, and track them so you can see what each pound brings."],
    ["What’s the minimum project size?", "Marketing projects start from EGP 28,000, or start with a trial shoot from EGP 5,000."]]
  },
  "ar": {
   "nav": "المفروشات والأثاث",
   "title": "تسويق محلات المفروشات والأثاث وصالات العرض | VOW-ERA",
   "desc": "تسويق محلات المفروشات والأثاث وصالات العرض في مصر والخليج: ريلز للعروض والتقسيط، محتوى صالات العرض، وحملات ممولة تجيب زيارات ورسائل.",
   "eb": "القطاعات · المفروشات والأثاث",
   "h1": "تسويق محلات المفروشات والأثاث… من الريل إلى زيارة المعرض",
   "intro": "شراء الأثاث قرار مدروس: العميل يقارن، ويسأل عن التقسيط، ويزور أكثر من معرض. أنتجنا ريلز مبنية على العروض ومحتوى صالات عرض لمحلات مفروشات، تجيب عن هذه الأسئلة قبل أن يدخل العميل المعرض.",
   "why_h": "ما الذي يحرّك مشتري الأثاث",
   "why": [
    ["عروض واضحة", "التقسيط والباقات والأسعار المرجعية تُشرح في ثوانٍ، لا تُخبّأ في الوصف."],
    ["المعرض على الشاشة", "جولات تجعل الناس يريدون الزيارة، وتخبرهم بالضبط أين ومتى."],
    ["جودة تُرى", "لقطات قريبة للقماش والتشطيب والخامات تبرّر السعر."],
    ["حملات تبدأ بالاستفسار", "إعلانات محسّنة لرسائل واتساب وزيارات المعرض، لا للمشاهدات فقط."]],
   "svc_h": "خدماتنا لمحلات المفروشات",
   "faq": [
    ["هل عملتم مع محلات مفروشات؟", "نعم. أنتجنا ريلز للعروض ومحتوى صالات عرض لمحلات مفروشات في مصر، ونشارك النماذج عند الطلب."],
    ["هل تصوّرون داخل المعرض؟", "نعم. نخطّط التصوير داخل المعرض وللمنتجات حسب مواعيد العمل."],
    ["هل تديرون إعلانات تجيب زيارات للمعرض؟", "نخطّط الحملات حول الرسائل والمكالمات والزيارات ونتتبّعها، لتعرف ماذا يجيب كل جنيه."],
    ["ما أقل قيمة لمشروع؟", "مشاريع التسويق تبدأ من 28,000 جنيه مصري، أو ابدأ بجلسة تصوير تجريبية من 5,000 جنيه."]]
  }
 },
]

MIN_PROJECT = {"en": "Marketing projects and company websites start from EGP 28,000.", "ar": "مشاريع التسويق والمواقع التعريفية تبدأ من 28,000 جنيه مصري."}

# Price hook (owner, 2026-12-07): use the entry price + trial shoot to pull inquiries.
# Trial shoot: from EGP 5,000, from 2 videos, credited against the first month if the client continues within 10 days (owner decision 2026-12-06).
PRICE_HOOK = {
 "en": {"eb": "Where to start", "h": "Try our work before you commit.",
        "p": "Marketing projects and company websites start from EGP 28,000. Not ready for that yet? Book a trial shoot from EGP 5,000 — at least two videos, shot at your place. If you continue with us within 10 days, its value is credited to your first month.",
        "btn": "Ask about the trial shoot", "wa": "Hi VOW-ERA, I’d like details about the EGP 5,000 trial shoot."},
 "ar": {"eb": "منين تبدأ", "h": "جرّب شغلنا قبل ما تلتزم.",
        "p": "مشاريع التسويق والمواقع التعريفية تبدأ من 28,000 جنيه. مش جاهز للخطوة دي لسه؟ احجز جلسة تصوير تجريبية من 5,000 جنيه — فيديوهين على الأقل، بنصوّرهم عندك. ولو كمّلت معانا خلال 10 أيام، قيمتها بتتخصم من أول شهر.",
        "btn": "اسأل عن الجلسة التجريبية", "wa": "أهلًا VOW-ERA، عايز أعرف تفاصيل جلسة التصوير التجريبية بـ5,000 جنيه."},
}

MAGNET = {
 "en": {"h": "Free template: the one-page marketing plan", "p": "The eight steps from this article as a ready Google Sheet, with examples. Leave your email and make your own copy.",
        "name": "Your name", "email": "Work email", "btn": "Get the template", "ok": "Done — open your copy:", "open": "Open the template (Make a copy)", "err": "Please enter a valid email."},
 "ar": {"h": "نموذج مجاني: الخطة التسويقية في صفحة واحدة", "p": "الخطوات الثماني في هذا المقال كملف Google Sheet جاهز مع أمثلة. اترك بريدك واحصل على نسختك.",
        "name": "اسمك", "email": "بريدك الإلكتروني", "btn": "احصل على النموذج", "ok": "تم — افتح نسختك:", "open": "افتح النموذج (اعمل نسخة)", "err": "من فضلك اكتب بريدًا إلكترونيًا صحيحًا."},
}
