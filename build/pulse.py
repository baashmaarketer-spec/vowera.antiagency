# -*- coding: utf-8 -*-
"""Platform Pulse: read /updates.js and render the static (crawlable) page, JSON-LD and RSS.

updates.js stays the single source of truth. The browser still re-renders the page with the
interactive planner (assets/js/site.js); this module makes sure search engines and RSS readers
see the same items without running JavaScript.
"""
import datetime, html, json, os, re

AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
KINDS = [("all", "All updates", "كل التحديثات"), ("algo", "Algorithm", "الخوارزمية"), ("ads", "Ads", "الإعلانات"),
         ("feat", "New features", "مزايا جديدة"), ("policy", "Policy", "السياسات")]


def esc(s):
    return html.escape(s or "", quote=True)


def _js_object_to_json(src):
    """Turn the JS object literal in updates.js into JSON: quote bare keys, drop trailing commas.
    Walks the text character by character so colons/commas inside strings are never touched."""
    out, i, n = [], 0, len(src)
    while i < n:
        c = src[i]
        if c == '"':
            j = i + 1
            while j < n:
                if src[j] == "\\":
                    j += 2
                    continue
                if src[j] == '"':
                    break
                j += 1
            out.append(src[i:j + 1])
            i = j + 1
            continue
        if c == "/" and src.startswith("/*", i):
            i = src.index("*/", i) + 2
            continue
        if c.isalpha() or c == "_":
            m = re.match(r"[A-Za-z_][A-Za-z0-9_]*", src[i:])
            word = m.group(0)
            k = i + len(word)
            while k < n and src[k] in " \t\r\n":
                k += 1
            if k < n and src[k] == ":" and word not in ("true", "false", "null"):
                out.append(json.dumps(word))
            else:
                out.append(word)
            i += len(word)
            continue
        if c == ",":
            k = i + 1
            while k < n and src[k] in " \t\r\n":
                k += 1
            if k < n and src[k] in "]}":
                i += 1
                continue
        out.append(c)
        i += 1
    return "".join(out)


def load(root):
    src = open(os.path.join(root, "updates.js"), encoding="utf-8").read()
    start = src.index("window.PULSE=") + len("window.PULSE=")
    body = src[start:].strip()
    if body.endswith(";"):
        body = body[:-1]
    return json.loads(_js_object_to_json(body))


def dkey(d):
    return d + "-01" if len(d) == 7 else d


def fmt(d, lang):
    if not d:
        return ""
    p = [int(x) for x in d.split("-")]
    months = AR_MONTHS if lang == "ar" else EN_MONTHS
    if len(p) == 2:
        return f"{months[p[1]-1]} {p[0]}"
    return f"{p[2]} {months[p[1]-1]} {p[0]}"


def L(lang, pair):
    return pair[1] if lang == "ar" else pair[0]


def kind_name(k, lang):
    for key, en, ar in KINDS:
        if key == k:
            return ar if lang == "ar" else en
    return k


def card(u, lang):
    src = (f'<p style="margin:16px 0 0"><a class="src" href="{esc(u["s"])}" target="_blank" rel="noopener noreferrer">'
           f'{"المصدر ↗" if lang == "ar" else "Source ↗"}</a></p>') if u.get("s") else ""
    return (f'<article class="nc" data-k="{esc(u["k"])}" id="{esc(item_id(u))}"><p class="eb" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">'
            f'<time datetime="{esc(u["d"])}">{fmt(u["d"], lang)}</time><span class="tg" style="margin:0">{kind_name(u["k"], lang)}</span></p>\n'
            f'<h3>{esc(L(lang, u["t"]))}</h3><p class="dim" style="margin:0">{esc(L(lang, u["w"]))}</p>\n'
            f'<div class="imp"><p class="eb" style="margin:0 0 4px">{"ماذا يعني لعلامتك؟" if lang == "ar" else "What it means for your brand"}</p>'
            f'<p style="margin:0">{esc(L(lang, u["i"]))}</p></div>\n{src}</article>')


def item_id(u):
    slug = re.sub(r"[^a-z0-9]+", "-", u["t"][0].lower()).strip("-")[:48]
    return f"u-{u['d']}-{slug}"


def block(p, lang):
    nw = sorted(p["new"], key=lambda u: dkey(u["d"]), reverse=True)
    od = sorted(p["old"], key=lambda u: dkey(u["d"]), reverse=True)
    last = nw[0]["d"] if nw else ""
    olds = "".join(f'<li><time datetime="{esc(o["d"])}">{fmt(o["d"], lang)}</time><span>{esc(L(lang, o["t"]))}</span></li>' for o in od)
    return (f'<details class="pf rv" id="pf-{esc(p["id"])}"><summary><span class="gl" style="background:{esc(p["c"])}" aria-hidden="true">{esc(p["g"])}</span>'
            f'<div><h2>{esc(L(lang, p["name"]))}</h2><p class="dim" style="margin:2px 0 0;font-size:13px">{"آخر تحديث" if lang == "ar" else "Latest update"}: {fmt(last, lang)}</p></div>\n'
            f'<span class="meta"><span class="chev" aria-hidden="true">+</span></span></summary>\n'
            f'<div class="pbd"><p class="eb" style="margin-top:6px">{"التحديثات السابقة — باختصار" if lang == "ar" else "Earlier updates — in brief"}</p><ul class="old">{olds}</ul>\n'
            f'<p class="eb" style="margin-top:34px;color:var(--wh)">{"الجديد" if lang == "ar" else "What’s new"}</p><div class="nu">{"".join(card(u, lang) for u in nw)}</div>'
            f'<p class="nx dim" style="font-size:14px;margin:14px 0 0" hidden>{"لا توجد تحديثات من هذا النوع في هذه الفترة." if lang == "ar" else "No updates of this type in this period."}</p></div></details>')


def latest(P, n=None):
    items = [(p, u) for p in P["platforms"] for u in p["new"]]
    items.sort(key=lambda x: dkey(x[1]["d"]), reverse=True)
    return items[:n] if n else items


def page_html(P, lang, contact_href):
    ar = lang == "ar"
    top = "".join(
        f'<li><a href="#{esc(item_id(u))}">{esc(L(lang, p["name"]))} · {fmt(u["d"], lang)} — {esc(L(lang, u["t"]))}</a></li>'
        for p, u in latest(P, 5))
    chips = "".join(f'<button type="button" class="chip" data-pk="{k}" aria-pressed="{"true" if k == "all" else "false"}">{ar_ if ar else en}</button>' for k, en, ar_ in KINDS)
    return f'''<section class="sec w" style="padding-top:20px"><p class="eb">{"نبض المنصات" if ar else "Platform Pulse"}</p><h1 class="hd">{"ما الذي تغيّر على السوشيال ميديا، وماذا يعني لعلامتك." if ar else "What changed on social — and what it means for your brand."}</h1>
<p class="dim" style="max-width:660px;margin-top:18px;font-size:17px">{"فيسبوك وإنستجرام وتيك توك ولينكد إن ويوتيوب وثريدز وX. نجمعها كل أسبوع من الإعلانات الرسمية والمصادر المتخصصة الموثوقة، مع قراءة استراتيجية لكل تغيير." if ar else "Facebook, Instagram, TikTok, LinkedIn, YouTube, Threads and X. Curated every week from official announcements and trusted industry sources, with a strategist’s read on each change."}</p>
<p class="eb" style="margin-top:22px;color:var(--sv)">{"آخر تحديث" if ar else "Last updated"}: <time datetime="{esc(P["updated"])}">{fmt(P["updated"], lang)}</time></p>
<p class="eb" style="margin-top:34px">{"أحدث التغييرات" if ar else "Latest changes"}</p><ul class="pulse-latest">{top}</ul></section>
<section class="sec w" style="padding-top:70px"><p class="eb">{"كل التحديثات حسب المنصة" if ar else "All updates by platform"}</p><div class="chips" style="margin-top:14px" role="group" aria-label="{"تصفية حسب النوع" if ar else "Filter by type"}">{chips}</div>
<div style="margin-top:26px">{"".join(block(p, lang) for p in P["platforms"])}</div>
<p class="dim" style="font-size:13px;margin-top:22px;max-width:680px">{"يختلف توقيت الطرح حسب الدولة والحساب، والمزايا التجريبية قد تتغير قبل إطلاقها للجميع." if ar else "Rollouts vary by country and account. Items marked as tests may change before a wide launch."}</p></section>
<section class="sec w" style="text-align:center"><div class="hair" style="margin-inline:auto"></div><h2 class="hd" style="margin-inline:auto">{"حوّل تغييرات المنصات إلى ميزة لك." if ar else "Turn platform changes into your advantage."}</h2><p style="margin-top:34px"><a class="btn" href="{contact_href}">{"ابدأ مشروعك" if ar else "Start a project"}</a></p></section>'''


def item_list_ld(P, lang, page_url):
    els = []
    for i, (p, u) in enumerate(latest(P, 20)):
        els.append({"@type": "ListItem", "position": i + 1, "url": f"{page_url}#{item_id(u)}",
                    "name": f'{L(lang, p["name"])}: {L(lang, u["t"])}'})
    return {"@type": "ItemList", "name": "نبض المنصات" if lang == "ar" else "Platform Pulse", "itemListOrder": "https://schema.org/ItemListOrderDescending", "itemListElement": els}


def _rfc822(d):
    p = [int(x) for x in dkey(d).split("-")]
    return datetime.datetime(p[0], p[1], p[2], 9, 0, tzinfo=datetime.timezone(datetime.timedelta(hours=2))).strftime("%a, %d %b %Y %H:%M:%S +0200")


def rss(P, lang, page_url, feed_url):
    ar = lang == "ar"
    items = []
    for p, u in latest(P, 30):
        title = f'{L(lang, p["name"])}: {L(lang, u["t"])}'
        desc = f'{L(lang, u["w"])}\n\n{"ماذا يعني لعلامتك؟" if ar else "What it means for your brand:"} {L(lang, u["i"])}'
        if u.get("s"):
            desc += f'\n\n{"المصدر" if ar else "Source"}: {u["s"]}'
        link = f"{page_url}#{item_id(u)}"
        items.append(f"<item><title>{esc(title)}</title><link>{esc(link)}</link><guid isPermaLink=\"false\">{esc(item_id(u))}-{lang}</guid>"
                     f"<pubDate>{_rfc822(u['d'])}</pubDate><category>{esc(kind_name(u['k'], lang))}</category><description>{esc(desc)}</description></item>")
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>'
            f'<title>{"نبض المنصات — VOW-ERA" if ar else "Platform Pulse — VOW-ERA"}</title><link>{esc(page_url)}</link>'
            f'<atom:link href="{esc(feed_url)}" rel="self" type="application/rss+xml"/>'
            f'<description>{"آخر تحديثات فيسبوك وإنستجرام وتيك توك ولينكد إن ويوتيوب وثريدز وX، وماذا تعني لعلامتك." if ar else "The latest Facebook, Instagram, TikTok, LinkedIn, YouTube, Threads and X updates, and what they mean for your brand."}</description>'
            f'<language>{"ar" if ar else "en"}</language><lastBuildDate>{_rfc822(P["updated"])}</lastBuildDate>'
            + "".join(items) + "</channel></rss>\n")
