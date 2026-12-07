# -*- coding: utf-8 -*-
"""
VOW-ERA static site builder (stdlib only).
Usage:  python3 build/build.py
Inputs: build/content.py (copy), src/partials/{en,ar}/*.html (sections extracted from the legacy SPA)
Output: /en/**, /ar/**, /index.html (language chooser), /404.html, /sitemap.xml
"""
import json, os, re, html, datetime
from urllib.parse import quote
from content import SERVICES, UI, PAGES_META
from articles import ARTICLES
from extra import LANDINGS, MIN_PROJECT, MAGNET, MAGNET_COPY_URL, PRICE_HOOK

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://baashmaarketer-spec.github.io"
BASE = "/vowera.antiagency/"
GA_ID = "G-B8SKQ9HHPZ"
FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycby2pYU5eUE9GUWlG8RsRsu1LBhZG11otayMshIwJZUVw8hFNqav8k7fL9AZ1F1ajgWc/exec"          # Google Apps Script web-app URL (tools/lead-capture.gs). Empty = WhatsApp/email fallback.
# VOW-ERA OS lead intake (Supabase Edge Function `site-lead`, source in VOWERA_OS/supabase/functions/site-lead).
# Every brief / lead-magnet sign-up is also recorded as a lead in the OS CRM. Empty = Google Sheet only.
LEAD_ENDPOINT = "https://pilzllreczgddlqfekij.supabase.co/functions/v1/site-lead"
WA = "201069023767"
PHONES = [("+201069027959", "+20 10 6902 7959"), ("+201069023767", "+20 10 6902 3767")]
EMAIL = "ziaad.taarek90@gmail.com"
TODAY = datetime.date.today().isoformat()
# Dates shown to people and search engines must change only when the content changes, not on every build.
PRIVACY_UPDATED = "2026-12-07"   # bump by hand when the privacy text changes
CONTENT_UPDATED = "2026-12-07"   # bump by hand when page copy changes
import pulse as PULSE_MOD
PULSE = PULSE_MOD.load(ROOT)
LANGS = ["en", "ar"]
OTHER = {"en": "ar", "ar": "en"}
SOCIAL = [("Instagram", "https://www.instagram.com/vowera901.eg/"), ("TikTok", "https://www.tiktok.com/@vowera901.eg"), ("Facebook", "https://www.facebook.com/share/1CMZQKHsdW/")]
GCC = ["Egypt", "Saudi Arabia", "United Arab Emirates", "Kuwait", "Qatar", "Bahrain", "Oman"]

PATHS = {"home": "", "services": "services/", "work": "work/", "style-atlas": "style-atlas/", "method": "method/",
         "insights": "insights/", "pulse": "pulse/", "lab": "growth-lab/", "about": "about/", "contact": "contact/", "privacy": "privacy/"}
for s in SERVICES:
    PATHS["svc:" + s["slug"]] = f"services/{s['slug']}/"
for _l in LANDINGS:
    PATHS[_l["key"]] = _l["path"]
for _a in ARTICLES:
    PATHS["art:" + _a["slug"]] = f"insights/{_a['slug']}/"
LEGACY = {"home": "home", "work": "work", "styles": "style-atlas", "capabilities": "services", "method": "method",
          "intelligence": "insights", "pulse": "pulse", "about": "about", "start": "contact"}

def url(key, lang, absolute=False):
    p = f"{BASE}{lang}/{PATHS[key]}"
    return SITE + p if absolute else p

def a(key, lang):
    return url(key, lang)

def esc(s):
    return html.escape(s, quote=True)

def partial(lang, name):
    s = open(os.path.join(ROOT, "src/partials", lang, name + ".html"), encoding="utf-8").read()
    s = re.sub(r'href="#(en|ar)-([a-z]+)"', lambda m: f'href="{url(LEGACY.get(m.group(2), "home"), m.group(1))}"', s)
    s = s.replace('class="btn "', 'class="btn"')
    return s

WA_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.2 16 26.2zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>'

def logo_html(lang, href):
    return (f'<a class="lg" href="{href}" aria-label="VOW-ERA — {UI[lang]["breadcrumb_home"]}">'
            f'<picture><source srcset="{BASE}assets/img/logo-mark.webp" type="image/webp"><img class="s" src="{BASE}assets/img/logo-mark.png" width="59" height="34" alt=""></picture>'
            f'<picture><source srcset="{BASE}assets/img/logo-word.webp" type="image/webp"><img class="m" src="{BASE}assets/img/logo-word.png" width="130" height="13" alt="VOW-ERA"></picture></a>')

def header(lang, key):
    u = UI[lang]
    items = []
    for k, label in u["nav"]:
        cur = ' aria-current="page"' if (k == key or (k == "services" and key.startswith("svc:")) or (k == "insights" and key.startswith("art:"))) else ""
        items.append(f'<a href="{a(k, lang)}"{cur}>{esc(label)}</a>')
    o = OTHER[lang]
    items.append(f'<a class="lang" href="{url(key, o)}" hreflang="{o}" lang="{o}">{u["lang_label"]}</a>')
    items.append(f'<a class="btn" href="{a("contact", lang)}">{esc(u["cta"])}</a>')
    return (f'<a class="skip" href="#app">{esc(u["skip"])}</a><header><div class="w">{logo_html(lang, a("home", lang))}'
            f'<button id="mb" type="button" aria-label="{"القائمة" if lang=="ar" else "Menu"}" aria-expanded="false" aria-controls="nv">≡</button>'
            f'<nav id="nv" aria-label="{"التنقل الرئيسي" if lang=="ar" else "Main"}">{"".join(items)}</nav></div></header>')

def footer(lang):
    u = UI[lang]
    svc = "".join(f'<li><a href="{a("svc:"+s["slug"], lang)}">{esc(s[lang]["nav"])}</a></li>' for s in SERVICES)
    svc += "".join(f'<li><a href="{a(L["key"], lang)}">{esc(L[lang]["nav"])}</a></li>' for L in LANDINGS)
    comp_keys = ["work", "method", "style-atlas", "pulse", "lab", "insights", "about", "contact"]
    labels = dict(u["nav"]); labels["contact"] = u["cta"]
    comp = "".join(f'<li><a href="{a(k, lang)}">{esc(labels[k])}</a></li>' for k in comp_keys)
    phones = "".join(f'<li><a href="tel:{p}" data-loc="footer" dir="ltr">{d}</a></li>' for p, d in PHONES)
    return f'''<footer><div class="w"><div class="fgrid">
<div>{logo_html(lang, a("home", lang))}<p class="dim" style="font-size:14px;margin-top:18px;max-width:320px">{esc(u["foot_tag"])}</p><p class="eb" style="margin-top:10px">{"امتلك نموّك" if lang=="ar" else "Own your growth"}</p></div>
<div><h2>{esc(u["foot_services"])}</h2><ul>{svc}</ul></div>
<div><h2>{esc(u["foot_company"])}</h2><ul>{comp}</ul></div>
<div><h2>{esc(u["foot_contact"])}</h2><ul>{phones}<li><a href="https://wa.me/{WA}" data-loc="footer" rel="noopener" target="_blank">{esc(u["whatsapp"])}</a></li><li><a href="mailto:{EMAIL}" data-loc="footer" dir="ltr">{EMAIL}</a></li>{"".join(f'<li><a href="{u}" target="_blank" rel="noopener me" data-loc="footer_social">{n}</a></li>' for n, u in SOCIAL)}</ul></div>
</div>
<p class="dim" style="font-size:13px;margin-top:40px">{esc(u["areas"])}</p>
<p class="dim" style="font-size:12px;margin-top:14px;display:flex;gap:18px;flex-wrap:wrap"><span>{esc(u["rights"])}</span><a href="{a("privacy", lang)}" style="color:inherit">{esc(u["privacy"])}</a><span>{esc(u["promise"])}</span></p>
</div></footer>
<a class="wa-fab" href="https://wa.me/{WA}" target="_blank" rel="noopener" data-loc="floating" aria-label="{esc(u["whatsapp"])}">{WA_SVG}</a>'''

def org_graph(lang):
    home = url("home", "en", True)
    return {
        "@type": ["Organization", "ProfessionalService"], "@id": SITE + BASE + "#org", "name": "VOW-ERA",
        "url": SITE + BASE, "logo": SITE + BASE + "assets/img/icon-512.png", "image": SITE + BASE + f"assets/img/og-{lang}.png",
        "slogan": "Own your growth", "email": EMAIL, "telephone": PHONES[0][0],
        "address": [{"@type": "PostalAddress", "addressLocality": "New Cairo", "addressRegion": "Cairo", "addressCountry": "EG"},
                    {"@type": "PostalAddress", "addressLocality": "Mansoura", "addressRegion": "Dakahlia", "addressCountry": "EG"}],
        "areaServed": [{"@type": "Country", "name": c} for c in GCC],
        "contactPoint": [{"@type": "ContactPoint", "telephone": PHONES[1][0], "contactType": "sales", "availableLanguage": ["Arabic", "English"], "areaServed": ["EG", "SA", "AE", "KW", "QA", "BH", "OM"]}],
        "knowsLanguage": ["ar", "en"], "foundingDate": "2020",
        "numberOfEmployees": {"@type": "QuantitativeValue", "value": 8},
        "sameAs": [u for _, u in SOCIAL],
    }

def jsonld(lang, key, title, desc, crumbs, extra=None):
    page_url = url(key, lang, True)
    graph = [
        {"@type": "WebSite", "@id": SITE + BASE + "#website", "url": SITE + BASE, "name": "VOW-ERA", "inLanguage": ["ar", "en"], "publisher": {"@id": SITE + BASE + "#org"}},
        org_graph(lang),
        {"@type": "WebPage", "@id": page_url + "#webpage", "url": page_url, "name": title, "description": desc, "inLanguage": lang,
         "isPartOf": {"@id": SITE + BASE + "#website"}, "about": {"@id": SITE + BASE + "#org"}},
    ]
    if crumbs:
        graph.append({"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate(crumbs)]})
    if extra:
        graph.extend(extra)
    return '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + "</script>"

def breadcrumbs_html(crumbs, lang):
    if not crumbs or len(crumbs) < 2:
        return ""
    lis = []
    for i, (n, u) in enumerate(crumbs):
        if i == len(crumbs) - 1:
            lis.append(f'<li aria-current="page">{esc(n)}</li>')
        else:
            lis.append(f'<li><a href="{u}">{esc(n)}</a></li>')
    return f'<nav aria-label="{"مسار التنقل" if lang=="ar" else "Breadcrumb"}"><ol class="bc">{"".join(lis)}</ol></nav>'

def page(lang, key, title, desc, body, crumbs=None, extra_ld=None, robots="index, follow", dialog=False):
    upd = f'<script defer src="{BASE}updates.js"></script>\n' if key in ("home", "pulse") else ""
    if key == "pulse":
        upd = f'<link rel="alternate" type="application/rss+xml" title="{"نبض المنصات" if lang=="ar" else "Platform Pulse"}" href="{pulse_feed_url(lang)}">\n' + upd
    o = OTHER[lang]
    canon = url(key, lang, True)
    og_locale = "ar_EG" if lang == "ar" else "en_US"
    og_alt = "en_US" if lang == "ar" else "ar_EG"
    head = f'''<!DOCTYPE html>
<html lang="{lang}" dir="{"rtl" if lang=="ar" else "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="robots" content="{robots}">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="{lang}" href="{canon}">
<link rel="alternate" hreflang="{o}" href="{url(key, o, True)}">
<link rel="alternate" hreflang="x-default" href="{SITE+BASE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="VOW-ERA">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="{SITE+BASE}assets/img/og-{lang}.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="{og_locale}"><meta property="og:locale:alternate" content="{og_alt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#090A0B">
<link rel="icon" href="{BASE}favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="48x48" href="{BASE}assets/img/favicon-48.png">
<link rel="apple-touch-icon" href="{BASE}assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Sans+Arabic:wght@300;400;500&family=Manrope:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{BASE}assets/css/site.css">
{jsonld(lang, key, title, desc, crumbs, extra_ld)}
<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag("js",new Date());gtag("config","{GA_ID}");window.VOW_CFG={{formEndpoint:{json.dumps(FORM_ENDPOINT)},leadEndpoint:{json.dumps(LEAD_ENDPOINT)}}};</script>
{upd}<script defer src="{BASE}assets/js/site.js"></script>
</head>
<body data-page="{key.replace("svc:","svc-").replace("art:","art-").replace("ind:","ind-")}">
{header(lang, key)}
<main id="app" tabindex="-1" style="outline:0">
{body}
</main>
{footer(lang)}
{'<dialog id="sd" aria-labelledby="sdh"><button id="sdx" type="button" aria-label="Close">✕</button><div id="sdb"></div></dialog>' if dialog else ''}
</body>
</html>
'''
    return head

def crumbs_for(lang, key, name):
    c = [(UI[lang]["breadcrumb_home"], url("home", lang))]
    if key.startswith("svc:"):
        c.append((UI[lang]["services"], url("services", lang)))
    if key.startswith("art:"):
        c.append((dict(UI[lang]["nav"])["insights"], url("insights", lang)))
    if key.startswith("ind:"):
        c.append((UI[lang]["services"], url("services", lang)))
    if key != "home":
        c.append((name, url(key, lang)))
    return c

def price_hook(lang):
    h = PRICE_HOOK[lang]
    wa = f"https://wa.me/{WA}?text={quote(h['wa'])}"
    return (f'<section class="sec w price-hook"><div class="split rv"><div><p class="eb">{esc(h["eb"])}</p>'
            f'<h2 class="hd" style="font-size:clamp(24px,3vw,38px)">{esc(h["h"])}</h2></div>'
            f'<div><div class="hair"></div><p class="dim">{esc(h["p"])}</p>'
            f'<p style="margin-top:22px"><a class="btn o" href="{wa}" target="_blank" rel="noopener" data-loc="price_hook">{esc(h["btn"])}</a></p></div></div></section>')

def cta_band(lang):
    u = UI[lang]
    return price_hook(lang) + f'''<section class="sec w"><div class="band rv"><h2 class="hd" style="font-size:clamp(26px,3.4vw,42px);margin-inline:auto">{esc(u["cta_band_h"])}</h2>
<p class="dim" style="max-width:560px;margin:16px auto 0">{esc(u["cta_band_p"])}</p>
<p style="margin-top:30px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap"><a class="btn" href="{a("contact", lang)}">{esc(u["start_project"])}</a><a class="btn o" href="https://wa.me/{WA}" target="_blank" rel="noopener" data-loc="cta_band">{esc(u["whatsapp"])}</a></p></div></section>'''

def services_grid(lang, exclude=None):
    cells = []
    for s in SERVICES:
        if s["slug"] == exclude:
            continue
        t = s[lang]
        cells.append(f'<a class="cell svc-link" href="{a("svc:"+s["slug"], lang)}"><span class="num">{s["num"]}</span><h3>{esc(t["nav"])}</h3><p>{esc(t["desc"])}</p><span class="go">{"اعرف المزيد ←" if lang=="ar" else "Learn more →"}</span></a>')
    cls = "g3" if len(cells) % 3 == 0 else "g2" if len(cells) % 2 == 0 else "g3"
    return f'<div class="grid {cls} rv" style="margin-top:44px">{"".join(cells)}</div>'

# ---------------- page builders ----------------
def build_home(lang):
    s = partial(lang, "home")
    if lang == "en":
        s = s.replace('<p class="eb">Elite Cinematic Growth Unit</p>\n<h1><span>The Anti-Agency.</span><span>Media Disrupters.</span></h1>',
                      '<h1 class="eb">Digital marketing agency in Egypt &amp; the Gulf</h1>\n<p class="hx"><span>The Anti-Agency.</span><span>Media Disrupters.</span></p>')
        s = s.replace(">Organic proof<", ">Proof of reach<").replace("3 million organic views.", "3M+ views across client content.")
        svc_h = ('Services', 'Six services. One growth system.', 'Strategy, social media, paid ads, video production, websites and e-commerce — planned together so every piece pushes the same number.')
    else:
        s = s.replace('<p class="eb">وحدة نموّ سينمائية نخبوية</p>\n<h1><span>نقيض الوكالات التقليدية.</span><span>مُغيّرو قواعد الإعلام.</span></h1>',
                      '<h1 class="eb">شركة تسويق إلكتروني في مصر والخليج</h1>\n<p class="hx"><span>نقيض الوكالات التقليدية.</span><span>مُغيّرو قواعد الإعلام.</span></p>')
        s = s.replace(">دليل عضوي<", ">دليل الوصول<").replace("3 ملايين مشاهدة عضوية.", "أكثر من 3 ملايين مشاهدة على محتوى عملائنا.")
        svc_h = ('خدماتنا', 'ست خدمات. منظومة نموّ واحدة.', 'استراتيجية تسويق، إدارة السوشيال ميديا، إعلانات ممولة، تصوير إعلانات وإنتاج فيديو، تصميم مواقع ومتاجر إلكترونية — نخطّطها معًا ليدفع كل جزء الرقم نفسه.')
    assert 'class="hx"' in s, "home hero replace failed"
    tk = '<section class="sec w"><p class="eb rv">' + ("Platform Pulse" if lang == "en" else "نبض المنصات")
    if tk in s:
        s = s.replace(tk, tk.replace('<section class="sec w">', '<section class="sec w" id="pulse-teaser">'), 1)
    big = s.find('class="big"'); end = s.find("</section>", big) + len("</section>")
    s = s[:end] + "\n" + grade_slider(lang) + s[end:]
    pt = s.find('<section class="sec w" id="pulse-teaser">')
    s = (s[:pt] + lab_teaser(lang) + "\n" + s[pt:]) if pt >= 0 else s + lab_teaser(lang)
    svc_sec = f'<section class="sec w"><p class="eb rv">{svc_h[0]}</p><h2 class="hd rv">{svc_h[1]}</h2><p class="dim rv lead">{svc_h[2]}</p>{services_grid(lang)}</section>'
    # insert services after the manifesto section (2nd </section>)
    idx = [m.end() for m in re.finditer("</section>", s)]
    s = s[:idx[1]] + "\n" + svc_sec + s[idx[1]:]
    t, d = PAGES_META["home"][lang]
    return page(lang, "home", t, d, s + cta_band(lang), crumbs=None)

def build_services_hub(lang):
    cap = partial(lang, "capabilities")
    secs = re.findall(r"<section.*?</section>", cap, re.S)
    arsenal = secs[1]
    arsenal = re.sub(r'<p style="margin-top:44px">.*?</p>', "", arsenal, flags=re.S)
    if lang == "en":
        top = ("Services", "Marketing services, connected into one growth system.", "Each service stands on its own, but they’re designed to work together: strategy decides the direction, content earns attention, ads scale it and your website converts it.")
        ars_h = ("The Arsenal", "How we think about every engagement.")
    else:
        top = ("خدماتنا", "خدمات تسويق مترابطة في منظومة نموّ واحدة.", "كل خدمة قائمة بذاتها، لكنها مصمّمة لتعمل معًا: الاستراتيجية تحدّد الاتجاه، والمحتوى يكسب الانتباه، والإعلانات توسّعه، وموقعك يحوّله إلى عملاء.")
        ars_h = ("الترسانة", "كيف نفكّر في كل مشروع.")
    t, d = PAGES_META["services"][lang]
    crumbs = crumbs_for(lang, "services", UI[lang]["services"])
    body = f'''<section class="sec w" style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}<p class="eb">{top[0]}</p><h1 class="hd">{esc(top[1])}</h1><p class="dim lead">{esc(top[2])}</p>{services_grid(lang)}<p class="dim" style="font-size:14px;margin-top:22px">{esc(MIN_PROJECT[lang])}</p></section>
{landing_links(lang)}
<section class="sec w"><p class="eb rv">{ars_h[0]}</p><h2 class="hd rv">{ars_h[1]}</h2></section>
{arsenal.replace('<section class="sec w">', '<section class="sec w" style="padding-top:40px">', 1)}
{cta_band(lang)}'''
    items = [{"@type": "ListItem", "position": i + 1, "url": url("svc:" + s["slug"], lang, True), "name": s[lang]["nav"]} for i, s in enumerate(SERVICES)]
    return page(lang, "services", t, d, body, crumbs, [{"@type": "ItemList", "itemListElement": items}])

def build_service(lang, s):
    t = s[lang]; key = "svc:" + s["slug"]
    crumbs = crumbs_for(lang, key, t["nav"])
    inc = "".join(f'<div class="cell"><h3 style="font-size:22px">{esc(x)}</h3><p>{esc(y)}</p></div>' for x, y in t["inc"])
    how = "".join(f'<div class="cell"><span class="num">{i+1:02d}</span><h3 style="font-size:21px">{esc(x)}</h3><p>{esc(y)}</p></div>' for i, (x, y) in enumerate(t["how"]))
    rel = [ar for ar in ARTICLES if ar["service"] == s["slug"]]
    rel_art = (f'<section class="sec w"><p class="eb rv">{"اقرأ أيضًا" if lang=="ar" else "Read next"}</p><p class="rv" style="font-size:20px;margin-top:10px">' + "".join(f'<a href="{a("art:"+ar["slug"], lang)}" style="color:var(--gd)">{esc(ar[lang]["h1"])}</a><br>' for ar in rel) + "</p></section>") if rel else ""
    faq = "".join(f'<details><summary>{esc(q)}</summary><p>{esc(ans)}</p></details>' for q, ans in t["faq"])
    body = f'''<section class="sec w" style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}<p class="eb">{esc(t["eb"])}</p><h1 class="hd">{esc(t["h1"])}</h1><p class="dim lead">{esc(t["intro"])}</p>
<p style="margin-top:34px;display:flex;gap:14px;flex-wrap:wrap"><a class="btn" href="{a("contact", lang)}">{esc(UI[lang]["start_project"])}</a><a class="btn o" href="https://wa.me/{WA}" target="_blank" rel="noopener" data-loc="service_hero">{esc(UI[lang]["whatsapp"])}</a></p></section>
<section class="sec w"><h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px)">{esc(t["inc_h"])}</h2><div class="grid g3 rv" style="margin-top:36px">{inc}</div></section>
<section class="sec w"><h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px)">{esc(t["how_h"])}</h2><div class="grid g4 m12 rv" style="margin-top:36px">{how}</div></section>
<section class="sec w"><div class="split rv"><div><h2 class="hd" style="font-size:clamp(24px,3vw,36px)">{esc(t["fit_h"])}</h2><div class="hair"></div><p class="dim">{esc(t["fit"])}</p></div>
<div><h2 class="hd" style="font-size:clamp(24px,3vw,36px)">{esc(t["price_h"])}</h2><div class="hair"></div><p class="dim">{esc(t["price"])}</p></div></div></section>
<section class="sec w faq"><h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px);margin-bottom:28px">{esc(UI[lang]["faq"])}</h2>{faq}</section>
{rel_art}<section class="sec w"><p class="eb rv">{esc(UI[lang]["related"])}</p>{services_grid(lang, exclude=s["slug"])}</section>
{cta_band(lang)}'''
    extra = [
        {"@type": "Service", "@id": url(key, lang, True) + "#service", "name": t["nav"], "serviceType": SERVICES[[x["slug"] for x in SERVICES].index(s["slug"])]["en"]["nav"],
         "description": t["desc"], "provider": {"@id": SITE + BASE + "#org"}, "areaServed": [{"@type": "Country", "name": c} for c in GCC],
         "url": url(key, lang, True), "inLanguage": lang},
        {"@type": "FAQPage", "@id": url(key, lang, True) + "#faq", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": ans}} for q, ans in t["faq"]]},
    ]
    return page(lang, key, t["title"], t["desc"], body, crumbs, extra)

def simple_legacy(lang, key, legacy_name, edits=None, extra_html="", dialog=False):
    s = partial(lang, legacy_name)
    for old, new in (edits or {}).get(lang, []):
        assert old in s, f"edit not found in {legacy_name}/{lang}: {old[:40]}"
        s = s.replace(old, new)
    t, d = PAGES_META[key][lang]
    name = dict(UI[lang]["nav"]).get(key, t.split("|")[0].strip())
    crumbs = crumbs_for(lang, key, name)
    s = s.replace('style="padding-top:150px">', f'style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}', 1)
    return page(lang, key, t, d, s + extra_html + cta_band(lang), crumbs, dialog=dialog)

ABOUT_EDITS = {
 "en": [("Do not contact us if…", "We’re probably not the right fit if…"),
        ("You fear the spotlight and visibility", "You’d rather stay out of the spotlight"),
        ("We take sniper shots to finish the game; we don’t throw random content out and pray for a result.", "We focus every effort on what moves your numbers — not on posting volume.")],
 "ar": [("لا تتواصل معنا إذا…", "قد لا نكون الشريك المناسب إذا…"),
        ("كنت تخشى الأضواء والظهور", "كنت تفضّل البقاء بعيدًا عن الأضواء"),
        ("نصيب الهدف بدقة القنّاص؛ لا نرمي محتوى عشوائيًا وننتظر نتيجة.", "نركّز كل مجهود على ما يحرّك أرقامك، لا على عدد المنشورات.")],
}
WORK_EDITS = {"en": [("Organic Vows (VERA)", "Vows (VERA)")], "ar": [("المشاهدات العضوية (VERA)", "المشاهدات (VERA)")]}
INSIGHTS_EDITS = {"en": [('<details class="art rv">', '<details class="art rv" open>')], "ar": [('<details class="art rv">', '<details class="art rv" open>')]}

def about_extra(lang):
    if lang == "en":
        h, p = "Where we work", "We’re based in New Cairo and Mansoura, Egypt, and work with brands across Egypt and the Gulf — Saudi Arabia, the UAE, Kuwait, Qatar, Bahrain and Oman. Briefings and reviews happen in person or online, in Arabic or English."
    else:
        h, p = "أين نعمل", "مقرّنا القاهرة الجديدة والمنصورة في مصر، ونعمل مع علامات في مصر ودول الخليج — السعودية والإمارات والكويت وقطر والبحرين وعُمان. الإحاطات والمراجعات حضوريًا أو أونلاين، بالعربية أو الإنجليزية."
    return f'<section class="sec w"><div class="split rv"><div><h2 class="hd" style="font-size:clamp(24px,3vw,36px)">{h}</h2></div><div><div class="hair"></div><p class="dim">{p}</p></div></div></section>'

def work_extra(lang):
    if lang == "en":
        h = "Sectors we’ve produced for"
        items = [("Food & dairy", "Product films, recipe content and launch campaigns."), ("Home furnishing & retail", "Offer-led reels and showroom content."),
                 ("Travel & visas", "Performance creatives and designs for bookings and visa services."), ("Industrial tools & equipment", "Problem-solution reels for trade buyers and craftsmen."),
                 ("Education", "Webinar promos and enrolment content."), ("Nutrition & health", "Educational short-form content for clinics.")]
        note = "Client names are kept confidential. Full reels and case details are shared on request."
    else:
        h = "قطاعات أنتجنا لها"
        items = [("الأغذية والألبان", "أفلام منتجات ومحتوى وصفات وحملات إطلاق."), ("المفروشات والتجزئة", "ريلز مبنية على العروض ومحتوى من صالات العرض."),
                 ("السفر والتأشيرات", "تصاميم ومحتوى إعلاني لحجوزات الطيران وخدمات التأشيرات."), ("العِدد والمعدات الصناعية", "ريلز «مشكلة وحل» للحِرفيين والمشترين التجاريين."),
                 ("التعليم", "محتوى ترويجي للندوات والتسجيل."), ("التغذية والصحة", "محتوى قصير توعوي للعيادات.")]
        note = "نحافظ على سرية أسماء العملاء. نشارك الأعمال الكاملة وتفاصيل المشاريع عند الطلب."
    cells = "".join(f'<div class="cell"><h3 style="font-size:21px">{esc(x)}</h3><p>{esc(y)}</p></div>' for x, y in items)
    return f'<section class="sec w"><h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px)">{h}</h2><div class="grid g3 rv" style="margin-top:36px">{cells}</div><p class="dim rv" style="margin-top:22px;font-size:14px">{note}</p></section>'


def article_cards(lang, exclude=None):
    cells = []
    for ar in ARTICLES:
        if ar["slug"] == exclude:
            continue
        t = ar[lang]
        cells.append(f'<a class="cell svc-link" href="{a("art:"+ar["slug"], lang)}"><p class="eb" style="margin:0 0 10px">{esc(t["eb"])}</p><h3 style="font-size:22px">{esc(t["h1"])}</h3><p>{esc(t["desc"])}</p><span class="go">{"اقرأ المقال ←" if lang=="ar" else "Read the article →"}</span></a>')
    if not cells:
        return ""
    return f'<div class="grid g2 rv" style="margin-top:36px">{"".join(cells)}</div>'

def render_blocks(lang, blocks):
    out = []
    for kind, val in blocks:
        if kind == "h2": out.append(f"<h2>{esc(val)}</h2>")
        elif kind == "p": out.append(f"<p>{esc(val)}</p>")
        elif kind in ("ul", "ol"): out.append(f"<{kind}>" + "".join(f"<li>{esc(x)}</li>" for x in val) + f"</{kind}>")
        elif kind == "cta":
            s = next(x for x in SERVICES if x["slug"] == val)
            out.append(f'<div class="band" style="text-align:start;margin-top:44px"><p class="eb" style="margin:0 0 10px">{esc(UI[lang]["related"])}</p><h3 style="font-size:26px;margin:0 0 10px"><a href="{a("svc:"+val, lang)}" style="text-decoration:none">{esc(s[lang]["nav"])}</a></h3><p class="dim" style="margin:0 0 22px">{esc(s[lang]["desc"])}</p><p style="display:flex;gap:12px;flex-wrap:wrap;margin:0"><a class="btn" href="{a("contact", lang)}">{esc(UI[lang]["start_project"])}</a><a class="btn o" href="https://wa.me/{WA}" target="_blank" rel="noopener" data-loc="article_cta">{esc(UI[lang]["whatsapp"])}</a></p></div>')
    return "".join(out)


# Selected client work, shown by sector only. Owner decision (2026-12-07): any usable work may be shown, never client names.
# Every image here was checked by eye for logos, brand names and identifiable faces before it was added.
WORK_SHOTS = [
    ("food-1.jpg", 900, 1349, ("Desserts · product photography", "حلويات · تصوير منتجات")),
    ("auto-1.jpg", 900, 2051, ("Car care · on-site shoot", "عناية بالسيارات · تصوير في الموقع")),
    ("food-3.jpg", 900, 1349, ("Desserts · product photography", "حلويات · تصوير منتجات")),
    ("food-2.jpg", 900, 601, ("Desserts · menu & delivery-app shots", "حلويات · صور منيو وتطبيقات توصيل")),
    ("auto-2.jpg", 900, 506, ("Car care · process close-ups", "عناية بالسيارات · لقطات قريبة للخدمة")),
    ("food-4.jpg", 900, 601, ("Desserts · styled close-up", "حلويات · لقطة قريبة بتنسيق")),
]

def work_gallery(lang, only=None):
    ar = lang == "ar"
    shots = [s for s in WORK_SHOTS if not only or s[0].startswith(only)]
    figs = "".join(
        f'<figure class="cell" style="margin:0;padding:10px"><img src="{BASE}assets/img/work/{f}" width="{w}" height="{h}" loading="lazy" decoding="async" '
        f'alt="{esc(cap[1] if ar else cap[0])}" style="width:100%;height:auto;display:block;aspect-ratio:{w}/{h};object-fit:cover;max-height:560px">'
        f'<figcaption class="dim" style="font-size:13px;margin-top:10px">{esc(cap[1] if ar else cap[0])}</figcaption></figure>'
        for f, w, h, cap in shots)
    hook = PRICE_HOOK[lang]
    wa = f"https://wa.me/{WA}?text={quote(hook['wa'])}"
    return (f'<section class="sec w"><p class="eb rv">{"من شغلنا" if ar else "Selected work"}</p>'
            f'<h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px)">{"لقطات من جلسات تصوير حقيقية." if ar else "Frames from real client shoots."}</h2>'
            f'<div class="grid g3 rv" style="margin-top:30px;align-items:start">{figs}</div>'
            f'<p class="dim rv" style="font-size:13px;margin-top:14px">{"أسماء العملاء محفوظة بسرية." if ar else "Client names are kept confidential."}</p>'
            f'<p class="rv" style="margin-top:22px"><a class="btn o" href="{wa}" target="_blank" rel="noopener" data-loc="work_gallery">{"عايز لقطات زي دي لمنتجك؟ اسأل عن الجلسة التجريبية" if ar else "Want shots like these? Ask about the trial shoot"}</a></p></section>')

def showreel(lang):
    h = "Showreel" if lang == "en" else "نماذج فيديو"
    cap = ("Food & dairy · product ad" if lang == "en" else "أغذية وألبان · إعلان منتج")
    note = ("More work is shared on request." if lang == "en" else "نشارك المزيد من الأعمال عند الطلب.")
    return (f'<section class="sec w"><p class="eb rv">{h}</p><div class="grid g3 rv" style="margin-top:30px">'
            f'<figure class="cell" style="margin:0;padding:12px"><video controls playsinline preload="none" poster="{BASE}assets/video/food-product-ad.jpg" '
            f'style="width:100%;aspect-ratio:9/16;object-fit:cover;background:#000;display:block" aria-label="{esc(cap)}" data-track="showreel">'
            f'<source src="{BASE}assets/video/food-product-ad.mp4" type="video/mp4"></video><figcaption class="dim" style="font-size:13px;margin-top:10px">{esc(cap)}</figcaption></figure>'
            f'</div><p class="dim rv" style="font-size:13px;margin-top:14px">{note}</p></section>')

def landing_links(lang):
    items = "".join(f'<a class="cell svc-link" href="{a(L["key"], lang)}"><h3 style="font-size:21px">{esc(L[lang]["nav"])}</h3><p>{esc(L[lang]["desc"])}</p><span class="go">{"اعرف المزيد ←" if lang=="ar" else "Learn more →"}</span></a>' for L in LANDINGS)
    h = "قطاعات ومدن" if lang == "ar" else "Industries & locations"
    return f'<section class="sec w"><p class="eb rv">{h}</p><div class="grid g3 rv" style="margin-top:30px">{items}</div></section>'

def build_landing(lang, L):
    t = L[lang]; key = L["key"]
    crumbs = crumbs_for(lang, key, t["nav"])
    why = "".join(f'<div class="cell"><h3 style="font-size:21px">{esc(x)}</h3><p>{esc(y)}</p></div>' for x, y in t["why"])
    svc = "".join(f'<a class="cell svc-link" href="{a("svc:"+s["slug"], lang)}"><span class="num">{s["num"]}</span><h3>{esc(s[lang]["nav"])}</h3><p>{esc(s[lang]["desc"])}</p></a>' for s in SERVICES if s["slug"] in L["services"])
    faq = "".join(f'<details><summary>{esc(q)}</summary><p>{esc(ans)}</p></details>' for q, ans in t["faq"])
    reel = (showreel(lang) + work_gallery(lang, only="food")) if key == "ind:food-beverage" else (work_gallery(lang) if key == "mansoura" else "")
    wa_txt = ("مرحبًا VOW-ERA، مهتم بـ: " if lang == "ar" else "Hi VOW-ERA, I’m interested in: ") + t["nav"]
    body = f'''<section class="sec w" style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}<p class="eb">{esc(t["eb"])}</p><h1 class="hd">{esc(t["h1"])}</h1><p class="dim lead">{esc(t["intro"])}</p>
<p style="margin-top:34px;display:flex;gap:14px;flex-wrap:wrap"><a class="btn" href="{a("contact", lang)}">{esc(UI[lang]["start_project"])}</a><a class="btn o" href="https://wa.me/{WA}?text={quote(wa_txt)}" target="_blank" rel="noopener" data-loc="landing_hero">{esc(UI[lang]["whatsapp"])}</a></p>
<p class="dim" style="font-size:13px;margin-top:14px">{esc(MIN_PROJECT[lang])}</p></section>
<section class="sec w"><h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px)">{esc(t["why_h"])}</h2><div class="grid g2 rv" style="margin-top:36px">{why}</div></section>
{reel}
<section class="sec w"><h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px)">{esc(t["svc_h"])}</h2><div class="grid g3 rv" style="margin-top:36px">{svc}</div></section>
<section class="sec w faq"><h2 class="hd rv" style="font-size:clamp(26px,3.4vw,42px);margin-bottom:28px">{esc(UI[lang]["faq"])}</h2>{faq}</section>
{cta_band(lang)}'''
    area = ([{"@type": "City", "name": "Mansoura"}, {"@type": "AdministrativeArea", "name": "Dakahlia"}] if L["type"] == "local"
            else [{"@type": "Country", "name": c} for c in GCC])
    extra = [{"@type": "Service", "@id": url(key, lang, True) + "#service", "name": t["nav"], "description": t["desc"], "provider": {"@id": SITE + BASE + "#org"},
              "areaServed": area, "url": url(key, lang, True), "inLanguage": lang},
             {"@type": "FAQPage", "@id": url(key, lang, True) + "#faq", "mainEntity": [
                 {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": ans}} for q, ans in t["faq"]]}]
    return page(lang, key, t["title"], t["desc"], body, crumbs, extra)

def magnet_block(lang):
    m = MAGNET[lang]
    return (f'<div class="band magnet" style="text-align:start;margin-top:44px" data-copy="{MAGNET_COPY_URL}" data-ok="{esc(m["ok"])}" data-open="{esc(m["open"])}" data-err="{esc(m["err"])}">'
            f'<p class="eb" style="margin:0 0 10px">{"مجاني" if lang=="ar" else "Free"}</p><h3 style="font-size:26px;margin:0 0 10px">{esc(m["h"])}</h3><p class="dim" style="margin:0 0 20px">{esc(m["p"])}</p>'
            f'<form class="mg-form" style="display:flex;gap:10px;flex-wrap:wrap" novalidate><input name="name" autocomplete="name" placeholder="{esc(m["name"])}" aria-label="{esc(m["name"])}" style="flex:1 1 180px">'
            f'<input name="email" type="email" autocomplete="email" required placeholder="{esc(m["email"])}" aria-label="{esc(m["email"])}" style="flex:1 1 220px">'
            f'<button class="btn" type="submit">{esc(m["btn"])}</button></form><p class="mg-msg dim" role="status" style="margin:14px 0 0;font-size:14px"></p>'
            f'<p class="dim" style="font-size:12px;margin:10px 0 0"><a href="{a("privacy", lang)}" style="color:inherit">{esc(UI[lang]["privacy"])}</a></p></div>')

def build_article(lang, ar):
    t = ar[lang]; key = "art:" + ar["slug"]
    crumbs = crumbs_for(lang, key, t["h1"])
    text = " ".join(v if isinstance(v, str) else " ".join(v) for k, v in t["body"] if k != "cta")
    mins = max(1, round(len(text.split()) / 200))
    ar_m = {1: "دقيقة واحدة", 2: "دقيقتان"}.get(mins, f"{mins} دقائق" if mins <= 10 else f"{mins} دقيقة")
    meta = (f'نُشر في {ar["date"]} · {ar_m} قراءة · فريق VOW-ERA' if lang == "ar" else f'Published {ar["date"]} · {mins} min read · VOW-ERA team')
    more = article_cards(lang, exclude=ar["slug"])
    more_sec = f'<section class="sec w"><p class="eb rv">{"مقالات أخرى" if lang=="ar" else "More insights"}</p>{more}</section>' if more else ""
    body = f'''<article class="sec w" style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}<p class="eb">{esc(t["eb"])}</p><h1 class="hd" style="font-size:clamp(30px,4.2vw,54px)">{esc(t["h1"])}</h1>
<p class="dim" style="font-size:13px;margin-top:16px"><time datetime="{ar["date"]}">{meta}</time></p>
<div class="prose" style="margin-top:26px"><p style="font-size:19px;color:var(--wh)">{esc(t["lead"])}</p>{render_blocks(lang, t["body"])}{magnet_block(lang) if ar["slug"]=="new-product-marketing-plan" else ""}</div></article>
{more_sec}'''
    extra = [{"@type": "BlogPosting", "@id": url(key, lang, True) + "#article", "headline": t["h1"], "description": t["desc"], "inLanguage": lang,
              "datePublished": ar["date"], "dateModified": ar["date"], "mainEntityOfPage": {"@id": url(key, lang, True) + "#webpage"},
              "author": {"@id": SITE + BASE + "#org"}, "publisher": {"@id": SITE + BASE + "#org"},
              "image": SITE + BASE + f"assets/img/og-{lang}.png", "about": {"@id": url("svc:" + ar["service"], lang, True) + "#service"}}]
    return page(lang, key, t["title"], t["desc"], body + cta_band(lang), crumbs, extra)

def build_insights(lang):
    s = partial(lang, "intelligence").replace('<details class="art rv">', '<details class="art rv" open>')
    t, d = PAGES_META["insights"][lang]
    crumbs = crumbs_for(lang, "insights", dict(UI[lang]["nav"])["insights"])
    s = s.replace('style="padding-top:150px">', f'style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}', 1)
    h = ("المقالات" if lang == "ar" else "Articles"); h2 = ("أفكار قصيرة" if lang == "ar" else "Short takes")
    i = s.find("</section>") + len("</section>")
    s = s[:i] + f'<section class="sec w" style="padding-top:70px"><p class="eb rv">{h}</p>{article_cards(lang)}</section><section class="sec w" style="padding-top:80px"><p class="eb rv" style="margin-bottom:0">{h2}</p></section>' + s[i:]
    items = [{"@type": "ListItem", "position": n + 1, "url": url("art:" + ar["slug"], lang, True), "name": ar[lang]["h1"]} for n, ar in enumerate(ARTICLES)]
    return page(lang, "insights", t, d, s + cta_band(lang), crumbs, [{"@type": "ItemList", "itemListElement": items}])

LAB_TOOLS = {
 "en": [("xray", "Brand X-Ray", "Eight questions, two minutes. Get a scored report on your authority, retention, consistency and pricing power, with the two fixes to make first."),
        ("hook", "Hook Lab", "Enter your product, audience, result and pain. Get six proven hook formulas written for your brand, with a shooting tip for each."),
        ("cost", "Cost of Cheap Content", "Enter your ad spend, CPM and 3-second hold rate to see how much budget disappears when viewers scroll past — and what stronger creative recovers.")],
 "ar": [("xray", "تشخيص العلامة", "ثمانية أسئلة في دقيقتين، وتقرير بالدرجات عن سلطتك واحتفاظك بالمشاهد واتساقك وقوة تسعيرك، مع أول إصلاحين يجب أن تبدأ بهما."),
        ("hook", "معمل الخطّافات", "اكتب منتجك وجمهورك والنتيجة والمشكلة، واحصل على ست صيغ خطّافات مجرّبة مكتوبة لعلامتك مع نصيحة تصوير لكل واحدة."),
        ("cost", "تكلفة المحتوى الرخيص", "أدخل إنفاقك الإعلاني وتكلفة الألف ظهور ونسبة البقاء بعد 3 ثوانٍ لتعرف كم يضيع من ميزانيتك حين يتجاوز المشاهدون إعلانك، وكم يستعيده محتوى أقوى.")],
}

def lab_teaser(lang):
    h = ("Growth Lab", "Free tools. Strategist-grade answers.", "Try it →") if lang == "en" else ("مختبر النمو", "أدوات مجانية. إجابات بعقل استراتيجي.", "جرّبها ←")
    cells = "".join(f'<a class="cell" href="{a("lab", lang)}#{k}" style="text-decoration:none;display:block"><span class="num">0{i+1}</span><h3>{esc(n)}</h3><p>{esc(dsc)}</p><p class="eb" style="margin-top:18px">{h[2]}</p></a>' for i, (k, n, dsc) in enumerate(LAB_TOOLS[lang]))
    return f'<section class="sec w"><p class="eb rv">{h[0]}</p><h2 class="hd rv">{h[1]}</h2><div class="grid g3 rv" style="margin-top:44px">{cells}</div></section>'

def grade_slider(lang):
    if lang == "en":
        eb, h, alt, raw, gr, aria, note = "The grade", "Same frame. Different league.", "Graded studio frame", "Raw / log", "VOW-ERA grade", "Compare before and after", "Illustrative grade on a studio still. Drag to compare."
    else:
        eb, h, alt, raw, gr, aria, note = "التلوين", "اللقطة نفسها. مستوى مختلف.", "لقطة استوديو بعد التلوين", "خام", "تلوين VOW-ERA", "قارن قبل وبعد", "تلوين توضيحي على لقطة استوديو. اسحب للمقارنة."
    img = f"{BASE}assets/img/grade-noir.jpg"
    return (f'<section class="sec w"><p class="eb rv">{eb}</p><h2 class="hd rv">{h}</h2>'
            f'<div class="ba rv" style="--p:50%"><img src="{img}" alt="{alt}" width="1400" height="1055" loading="lazy" decoding="async"><img class="raw" src="{img}" alt="" aria-hidden="true" width="1400" height="1055" loading="lazy" decoding="async">'
            f'<span class="bl l">{raw}</span><span class="bl r">{gr}</span><i class="bh"></i><input type="range" min="0" max="100" value="50" data-ba="1" aria-label="{aria}"></div>'
            f'<p class="dim rv" style="font-size:13px;margin-top:12px">{note}</p></section>')

def build_lab(lang):
    t, d = PAGES_META["lab"][lang]
    name = dict(UI[lang]["nav"])["lab"]
    crumbs = crumbs_for(lang, "lab", name)
    if lang == "en":
        h1, lead = "Free tools. Strategist-grade answers.", "Diagnose your brand, write scroll-stopping hooks and see what weak content really costs you. Minutes, not meetings. No sign-up."
    else:
        h1, lead = "أدوات مجانية. إجابات بعقل استراتيجي.", "شخّص علامتك، واكتب خطّافات توقف التمرير، واعرف ما يكلّفك المحتوى الضعيف فعلًا. في دقائق، بلا اجتماعات، وبلا تسجيل."
    fallback = "".join(f'<div class="cell" id="{k}"><h2 style="font-size:24px">{esc(n)}</h2><p>{esc(dsc)}</p></div>' for k, n, dsc in LAB_TOOLS[lang])
    body = (f'<section class="sec w" style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}<p class="eb">{name}</p><h1 class="hd">{esc(h1)}</h1><p class="dim lead">{esc(lead)} {esc(MIN_PROJECT[lang])}</p></section>\n'
            f'<section class="sec w" style="padding-top:50px"><div id="lab-root"><div class="grid g3">{fallback}</div></div></section>\n{cta_band(lang)}')
    extra = [{"@type": "WebApplication", "name": n, "applicationCategory": "BusinessApplication", "operatingSystem": "Any", "inLanguage": lang,
              "url": url("lab", lang, True) + "#" + k, "description": dsc, "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"},
              "provider": {"@id": SITE + BASE + "#org"}} for k, n, dsc in LAB_TOOLS[lang]]
    return page(lang, "lab", t, d, body, crumbs, extra)

def build_pulse(lang):
    # Rendered from /updates.js at build time so crawlers see the current week (the browser re-renders it with the planner).
    s = PULSE_MOD.page_html(PULSE, lang, a("contact", lang))
    t, d = PAGES_META["pulse"][lang]
    name = dict(UI[lang]["nav"])["pulse"]
    crumbs = crumbs_for(lang, "pulse", name)
    body = f'<div class="w" style="padding-top:110px">{breadcrumbs_html(crumbs, lang)}</div><div id="pulse-root">{s}</div>' + price_hook(lang)
    return page(lang, "pulse", t, d, body, crumbs, [PULSE_MOD.item_list_ld(PULSE, lang, url("pulse", lang, True))])

def pulse_feed_url(lang):
    return url("pulse", lang, True) + "feed.xml"

def build_contact(lang):
    t, d = PAGES_META["contact"][lang]
    crumbs = crumbs_for(lang, "contact", UI[lang]["cta"])
    if lang == "en":
        eb, h1, lead = "Start a project", "Ready to break the loop and grow?", "Six short steps. Clear scope, transparent pricing, no long lock-in contracts."
        side_h, side_p = "Prefer to talk?", "Message us on WhatsApp or call during working hours (Sunday–Thursday). We reply in Arabic or English."
        wa_l, privacy_note = "WhatsApp", f'By sending your brief you agree to our <a href="{a("privacy", lang)}" style="color:var(--gd)">privacy policy</a>.'
    else:
        eb, h1, lead = "ابدأ مشروعك", "مستعد لكسر الحلقة والنموّ؟", "ست خطوات قصيرة. نطاق عمل واضح، تسعير شفاف، وبلا عقود طويلة مُلزِمة."
        side_h, side_p = "تفضّل الحديث مباشرة؟", "راسلنا على واتساب أو اتصل بنا في أوقات العمل (الأحد – الخميس). نردّ بالعربية أو الإنجليزية."
        wa_l, privacy_note = "واتساب", f'بإرسال طلبك فأنت توافق على <a href="{a("privacy", lang)}" style="color:var(--gd)">سياسة الخصوصية</a>.'
    phones = "".join(f'<li><a href="tel:{p}" data-loc="contact" dir="ltr">{dd}</a></li>' for p, dd in PHONES)
    body = f'''<section class="sec w" style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}<p class="eb">{eb}</p><h1 class="hd">{esc(h1)}</h1><p class="dim lead">{esc(lead)}</p>
<div class="split" style="margin-top:40px;align-items:start"><div class="card" id="wiz" style="margin-top:0"><div class="bar"><i id="pb" style="width:0"></i></div><div id="ws"><noscript><p>{esc(side_p)}</p></noscript></div></div>
<aside><h2 class="hd" style="font-size:clamp(24px,3vw,34px)">{esc(side_h)}</h2><div class="hair"></div><p class="dim">{esc(side_p)}</p>
<ul class="contact-list" style="margin-top:22px"><li><a href="https://wa.me/{WA}" target="_blank" rel="noopener" data-loc="contact">{wa_l}: <span dir="ltr">+20 10 6902 3767</span></a></li>{phones}<li><a href="mailto:{EMAIL}" data-loc="contact" dir="ltr">{EMAIL}</a></li></ul>
<p class="dim" style="font-size:13px;margin-top:22px">{privacy_note}</p><p class="dim" style="font-size:13px">{esc(UI[lang]["areas"])}</p></aside></div></section>'''
    extra = [{"@type": "ContactPage", "@id": url("contact", lang, True) + "#contact", "url": url("contact", lang, True), "about": {"@id": SITE + BASE + "#org"}}]
    return page(lang, "contact", t, d, body, crumbs, extra)

def build_privacy(lang):
    t, d = PAGES_META["privacy"][lang]
    crumbs = crumbs_for(lang, "privacy", UI[lang]["privacy"])
    if lang == "en":
        h1 = "Privacy policy"
        secs = [
            ("Who we are", f"VOW-ERA is a marketing and digital growth studio based in New Cairo and Mansoura, Egypt. For any privacy question, contact {EMAIL}."),
            ("What we collect", "When you send a project brief we collect the details you enter: name, email, business name, industry, links, goals, audience description, visual preferences, budget range, timeline and notes. If you contact us on WhatsApp, phone or email, we receive the information you choose to share."),
            ("Analytics", "We use Google Analytics 4 to understand how visitors use the site (pages viewed, approximate location, device, and actions such as clicking WhatsApp or sending a brief). Google Analytics uses cookies. You can block cookies in your browser or install Google’s opt-out add-on."),
            ("How we use your information", "Only to reply to your inquiry, prepare a proposal, deliver agreed work and improve this website. We don’t sell your data and we don’t add you to marketing lists without your consent."),
            ("Where it’s stored", "Briefs are delivered to our business email and a private Google Sheet. Messaging and analytics data are processed by the providers you choose to use (for example WhatsApp and Google)."),
            ("How long we keep it", "Inquiries are kept for up to 24 months, or longer if we work together and the information is needed for the contract."),
            ("Your rights", "You can ask us to access, correct or delete your personal data at any time by emailing us. We follow Egypt’s Personal Data Protection Law (No. 151 of 2020) and respect equivalent rights for visitors from the Gulf."),
            ("Changes", f"We may update this policy. Last updated: {PRIVACY_UPDATED}."),
        ]
    else:
        h1 = "سياسة الخصوصية"
        secs = [
            ("من نحن", f"VOW-ERA استوديو للتسويق والنموّ الرقمي مقرّه القاهرة الجديدة والمنصورة في مصر. لأي سؤال يخص الخصوصية تواصل معنا على {EMAIL}."),
            ("ما الذي نجمعه", "عند إرسال طلب مشروع نجمع البيانات التي تكتبها: الاسم والبريد الإلكتروني واسم النشاط والمجال والروابط والأهداف ووصف الجمهور والتفضيلات البصرية ونطاق الميزانية والجدول الزمني والملاحظات. وإذا تواصلت معنا عبر واتساب أو الهاتف أو البريد فإننا نستلم المعلومات التي تختار مشاركتها."),
            ("التحليلات", "نستخدم Google Analytics 4 لفهم طريقة استخدام الموقع (الصفحات التي تمت زيارتها، والموقع التقريبي، ونوع الجهاز، والإجراءات مثل الضغط على واتساب أو إرسال طلب). تستخدم Google Analytics ملفات تعريف الارتباط، ويمكنك حظرها من متصفحك أو تثبيت إضافة إلغاء الاشتراك من جوجل."),
            ("كيف نستخدم بياناتك", "فقط للرد على استفسارك وإعداد عرض والعمل المتفق عليه وتحسين هذا الموقع. لا نبيع بياناتك ولا نضيفك إلى قوائم تسويقية بدون موافقتك."),
            ("أين تُحفظ", "تصل الطلبات إلى بريدنا الإلكتروني الخاص بالعمل وإلى ملف Google Sheet خاص. وتُعالج بيانات المراسلة والتحليلات لدى مزوّدي الخدمة الذين تختار استخدامهم (مثل واتساب وجوجل)."),
            ("مدة الاحتفاظ", "نحتفظ بالاستفسارات حتى 24 شهرًا، أو لمدة أطول إذا عملنا معًا وكانت البيانات لازمة للتعاقد."),
            ("حقوقك", "يمكنك في أي وقت طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها عبر البريد الإلكتروني. نلتزم بقانون حماية البيانات الشخصية المصري رقم 151 لسنة 2020، ونحترم الحقوق المماثلة لزوار دول الخليج."),
            ("التعديلات", f"قد نحدّث هذه السياسة. آخر تحديث: {PRIVACY_UPDATED}."),
        ]
    inner = "".join(f"<h2>{esc(h)}</h2><p>{esc(p)}</p>" for h, p in secs)
    body = f'<section class="sec w" style="padding-top:120px">{breadcrumbs_html(crumbs, lang)}<h1 class="hd">{h1}</h1><div class="prose" style="margin-top:20px">{inner}</div></section>'
    return page(lang, "privacy", t, d, body, crumbs)

def build_root():
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{url("home", l, True)}">' for l in LANGS)
    legacy = json.dumps({k: v for k, v in LEGACY.items()})
    paths = json.dumps(PATHS)
    return f'''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>VOW-ERA — شركة تسويق الكتروني في مصر والخليج | Digital Marketing Agency</title>
<meta name="description" content="VOW-ERA: استراتيجية تسويق، سوشيال ميديا، إعلانات، فيديو ومواقع في مصر والخليج. Marketing strategy, social media, ads, video and web in Egypt & the Gulf.">
<link rel="canonical" href="{SITE+BASE}">{alts}<link rel="alternate" hreflang="x-default" href="{SITE+BASE}">
<meta property="og:image" content="{SITE+BASE}assets/img/og-ar.png"><meta name="theme-color" content="#090A0B">
<link rel="icon" href="{BASE}favicon.ico" sizes="any"><link rel="apple-touch-icon" href="{BASE}assets/img/apple-touch-icon.png">
<link rel="stylesheet" href="{BASE}assets/css/site.css">
<script>(function(){{var L={legacy},P={paths},m=/^#(en|ar)-([a-z]+)$/.exec(location.hash);
if(m){{location.replace("{BASE}"+m[1]+"/"+(P[L[m[2]]||"home"]||""));return}}
try{{var s=localStorage.getItem("vow_lang");if(s==="ar"||s==="en"){{location.replace("{BASE}"+s+"/")}}}}catch(e){{}}}})();</script>
<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag("js",new Date());gtag("config","{GA_ID}");</script>
</head><body>
<main class="chooser"><div>{logo_html("ar", BASE)}
<h1 class="hd" style="margin-top:40px;font-size:clamp(28px,4vw,48px)">VOW-ERA — Own your growth</h1>
<p class="dim" style="max-width:560px;margin:18px auto 0">شركة تسويق إلكتروني في مصر والخليج · Digital marketing agency in Egypt &amp; the Gulf</p>
<p style="margin-top:36px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap"><a class="btn" href="{url("home","ar")}" hreflang="ar" lang="ar" onclick="try{{localStorage.setItem('vow_lang','ar')}}catch(e){{}}">العربية</a><a class="btn o" href="{url("home","en")}" hreflang="en" lang="en" dir="ltr" onclick="try{{localStorage.setItem('vow_lang','en')}}catch(e){{}}">English</a></p></div></main>
</body></html>
'''

def build_404():
    return f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>404 — VOW-ERA</title><meta name="robots" content="noindex"><link rel="stylesheet" href="{BASE}assets/css/site.css"><link rel="icon" href="{BASE}favicon.ico" sizes="any"></head>
<body><main class="chooser"><div>{logo_html("ar", BASE)}<p class="big" style="margin-top:30px">404</p>
<p class="dim">الصفحة غير موجودة · Page not found</p>
<p style="margin-top:30px;display:flex;gap:14px;justify-content:center;flex-wrap:wrap"><a class="btn" href="{url("home","ar")}">الرئيسية</a><a class="btn o" href="{url("home","en")}" dir="ltr">Home</a><a class="btn o" href="{url("contact","ar")}">ابدأ مشروعك</a></p></div></main></body></html>
'''

def build_sitemap(keys):
    out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for k in keys:
        for l in LANGS:
            alts = "".join(f'<xhtml:link rel="alternate" hreflang="{x}" href="{url(k, x, True)}"/>' for x in LANGS) + f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE+BASE}"/>'
            lm = PULSE["updated"] if k in ("pulse", "home") else (PRIVACY_UPDATED if k == "privacy" else CONTENT_UPDATED)
            out.append(f"<url><loc>{url(k, l, True)}</loc><lastmod>{lm}</lastmod>{alts}</url>")
    out.append("</urlset>")
    return "\n".join(out) + "\n"

def write(rel, content):
    p = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(content)

def main():
    keys = []
    for lang in LANGS:
        out = {
            "home": build_home(lang),
            "services": build_services_hub(lang),
            "work": simple_legacy(lang, "work", "work", WORK_EDITS, showreel(lang) + work_gallery(lang) + grade_slider(lang) + work_extra(lang)),
            "style-atlas": simple_legacy(lang, "style-atlas", "styles", dialog=True),
            "method": simple_legacy(lang, "method", "method"),
            "insights": build_insights(lang),
            "pulse": build_pulse(lang),
            "lab": build_lab(lang),
            "about": simple_legacy(lang, "about", "about", ABOUT_EDITS, about_extra(lang)),
            "contact": build_contact(lang),
            "privacy": build_privacy(lang),
        }
        for s in SERVICES:
            out["svc:" + s["slug"]] = build_service(lang, s)
        for ar in ARTICLES:
            out["art:" + ar["slug"]] = build_article(lang, ar)
        for L in LANDINGS:
            out[L["key"]] = build_landing(lang, L)
        for k, h in out.items():
            write(f"{lang}/{PATHS[k]}index.html", h)
        keys = list(out.keys())
    for lang in LANGS:
        write(f"{lang}/{PATHS['pulse']}feed.xml", PULSE_MOD.rss(PULSE, lang, url("pulse", lang, True), pulse_feed_url(lang)))
    write("index.html", build_root())
    write("404.html", build_404())
    write("sitemap.xml", build_sitemap(keys))
    write("googlecb0284bd1b43179e.html", "google-site-verification: googlecb0284bd1b43179e.html")
    write(".nojekyll", "")
    print(f"Built {len(keys)*2} pages + root, 404, sitemap.")

if __name__ == "__main__":
    main()
