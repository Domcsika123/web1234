#!/usr/bin/env python3
"""AuraCode final site: python3 build.py <out dir>. Copy lives here, style in site.css, behaviour in site.js."""
import json,os,re,sys,shutil,html
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=sys.argv[1]
PAGES="https://domcsika123.github.io/auracode_demok/"; SITE="https://auracode.hu/"
L=json.load(open(f"{HERE}/logo.json"))
NB="\u00a0"; NW='<span style="white-space:nowrap">Google-ben</span>'
S=[("weboldal-keszites","Weboldal készítés","Landing, céges oldal, webshop","Weboldal / webshop"),
   ("hirdeteskezeles","Hirdetéskezelés","Facebook, Instagram, Google Ads","Hirdetéskezelés"),
   ("automatizacio","Automatizáció","Űrlap, CRM, naptár, számlázó összekötve","Automatizáció"),
   ("egyedi-szoftver-crm","Egyedi szoftver és CRM","Belső rendszerek és ügyfélportálok","Egyedi szoftver / CRM")]
# showcased designs: brand names are invented
W=[("auto","Autókereskedés","Távlat Autó","Prémium használt autók"),
   ("epito","Építőipar","Hajlék Építő","Építőipari kivitelezés"),
   ("joga","Jógastúdió","Mályva Stúdió","Jóga és relaxáció"),
   ("butor","Bútorbolt","Derű Bútor","Kanapék és bútorok"),
   ("homlokzat","Homlokzat","Mészház","Festés és homlokzatszigetelés"),
   ("taska","Kézműves táska","Tarsoly és Társa","Egyedi bőrtáskák, színtervezővel"),
   ("otthon","Idősotthon","Esthajnal","Családias magán idősotthon"),
   ("lakoauto","Lakóautó-bérlés","Kóborló","Kisbuszok és lakóautók"),
   ("kovacs","Kovácsműhely","Vasliliom","Kovácsoltvas kapuk és kerítések")]

def svg(light=False):
    k="currentColor"; c2="var(--lc,#FF6A3D)"
    return (f'<svg viewBox="0 0 {L["w"]} 40" role="img" aria-label="AuraCode"><path d="M17 3.2 30.6 10.9a2.6 2.6 0 0 1 1.3 2.3v13.6a2.6 2.6 0 0 1-1.3 2.3L18.3 36.1a2.6 2.6 0 0 1-2.6 0L3.4 29.1a2.6 2.6 0 0 1-1.3-2.3V13.2a2.6 2.6 0 0 1 1.3-2.3L15.7 3.9a2.6 2.6 0 0 1 2.6 0z" fill="none" stroke="{k}" stroke-width="2.3" stroke-linejoin="round"/>'
      f'<path d="M12 15.6 7.6 20l4.4 4.4M22 15.6l4.4 4.4-4.4 4.4M19.3 13.4l-4.6 13.2" fill="none" stroke="{c2}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="{L["a"]}" fill="{k}"/><path d="{L["c"]}" fill="{c2}"/></svg>')

def img(b,name,sizes,alt="",eager=False,cls=""):
    if " " in name: name,cls=name.split(" ")
    ws=sorted(int(re.search(r"-(\d+)\.webp$",f).group(1)) for f in os.listdir(f"{OUT}/img/{os.path.dirname(name)}") if re.fullmatch(re.escape(os.path.basename(name))+r"-\d+\.webp",f))
    w,h=Image.open(f"{OUT}/img/{name}-{ws[-1]}.webp").size
    ss=", ".join(f"{b}img/{name}-{x}.webp {x}w" for x in ws)
    return f'<img src="{b}img/{name}-{ws[min(1,len(ws)-1)]}.webp" srcset="{ss}" sizes="{sizes}" width="{w}" height="{h}" alt="{html.escape(alt)}" '+('fetchpriority="high"' if eager else 'loading="lazy"')+f' decoding="async"{f" class={cls!r}" if cls else ""}>'

def head(b,slug,title,desc,ld):
    u=SITE+slug; og=slug or "auracode"
    return f'''<!DOCTYPE html>
<html lang="hu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{u}">
<meta property="og:type" content="website"><meta property="og:locale" content="hu_HU"><meta property="og:site_name" content="AuraCode">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{u}"><meta property="og:image" content="{SITE}images/og/{og}.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#F4F0E8">
<link rel="icon" href="{b}assets/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{b}assets/apple-touch-icon.png">
<link rel="preload" href="{b}assets/fonts/host.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="{b}assets/fonts/serif.woff2" as="font" type="font/woff2" crossorigin>
<style>{css(b)}</style>
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
</head>'''

_css=None
def css(b):
    global _css
    if _css is None:
        c=open(f"{HERE}/site.css").read(); c=re.sub(r"/\*.*?\*/","",c,flags=re.S); c=re.sub(r"\s+"," ",c)
        c=re.sub(r"\s*([{};,>])\s*",r"\1",c).replace(";}","}").replace(": ",":"); _css=c.strip()
    return _css.replace("url(fonts/",f"url({b}assets/fonts/")

def nav(b,cur,th=""):
    h=b or "./"
    dd="".join(f'<li><a href="{b}{s}/"{CUR if s==cur else ""}>{n}<span>{d}</span></a></li>' for s,n,d,_ in S)
    big="".join(f'<a href="{b}{s}/"{CUR if s==cur else ""}>{n}</a>' for s,n,_,_ in S)
    home=f'<a class="logo" href="{h}">{svg()}</a>'
    return f'''<a class="skip" href="#tartalom">Ugrás a tartalomra</a>
<header class="nav{th}"><div class="w">{home}
<nav aria-label="Főmenü"><a href="{b}#munkak">Munkák</a><div class="dd"><button type="button" aria-expanded="false"{' class="cur"' if cur else ''}>Szolgáltatások</button><ul>{dd}</ul></div><a href="{b}weboldal-keszites/#arak">Árak</a><a href="#kapcsolat">Kapcsolat</a><a class="btn" href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demó</a></nav>
<button type="button" class="mb" id="menuOpen" aria-expanded="false" aria-controls="menu">Menü</button></div></header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menü"><div class="top"><a class="logo" href="{h}">{svg(True)}</a><button type="button" class="mb" id="menuClose">Bezárás</button></div>
<div class="big">{big}</div><div class="sm"><a href="{b}#munkak">Munkák</a><a href="{b}weboldal-keszites/#arak">Árak</a><a href="#kapcsolat">Kapcsolat</a></div>
<a class="btn" href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demót kérek</a></div>'''
CUR=' aria-current="page"'

CH=[("Ingyenes demó","Ingyenes demó",""),("Weboldal / webshop","Weboldal / webshop","weboldal-keszites"),("Hirdetéskezelés","Hirdetéskezelés","hirdeteskezeles"),("Automatizáció","Automatizáció","automatizacio"),("Egyedi szoftver / CRM","Szoftver / CRM","egyedi-szoftver-crm"),("Még nem tudom","Még nem tudom","nem-tudom")]
def contact(h2,p,pre,ph,sms):
    ch="".join(f'<label><input type="checkbox" name="szolg" value="{v}" data-k="{k}"><span>{l}</span></label>' for v,l,k in CH)
    return f'''<section class="sec top end" id="kapcsolat"><div class="w grid ct">
<div class="l"><h2>{h2}</h2><p class="t3 g" style="margin-top:22px;max-width:30ch">{p}</p></div>
<form id="form" action="https://formspree.io/f/xojednlb" method="post" novalidate data-pre="{pre}">
<div class="two"><label class="f"><span>Név</span><input name="name" required autocomplete="name" enterkeyhint="next"><span class="er">Írd be a neved.</span></label>
<label class="f"><span>E-mail</span><input name="email" type="email" required inputmode="email" autocomplete="email" enterkeyhint="next"><span class="er">Írj be egy érvényes e-mail-címet.</span></label></div>
<label class="f"><span>Telefon (nem kötelező)</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next"></label>
<fieldset><legend>Mi érdekel?</legend><div class="ch">{ch}</div></fieldset>
<label class="f"><span>Mivel foglalkozol, és mit szeretnél elérni?</span><textarea name="message" required placeholder="{ph}"></textarea><span class="er">Pár szót írj arról, miben segíthetünk.</span></label>
<div class="ok"><label><input type="checkbox" name="privacy" required><span>Elfogadom az <a href="{SITE}adatvedelem" target="_blank" rel="noopener">adatvédelmi nyilatkozatot</a> és az <a href="{SITE}aszf" target="_blank" rel="noopener">ÁSZF-et</a>.</span></label><span class="er">A küldéshez ezt el kell fogadnod.</span></div>
<input class="hp" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn" type="submit">Küldés</button><p class="msg" role="status"></p></form>
<dl><div><dt>Telefon</dt><dd><a class="lnk" href="tel:+36306489678">+36 30 648 9678</a></dd><dd><small><a id="sms" href="sms:+36306489678" data-b="{sms}">SMS küldése</a></small></dd></div>
<div><dt>E-mail</dt><dd><a class="lnk" href="mailto:info@auracode.hu">info@auracode.hu</a></dd><dd><small><button type="button" id="copy" aria-live="polite">Cím másolása</button></small></dd></div></dl>
<div class="done" id="done" tabindex="-1" hidden><h2>Megkaptuk, köszönjük.</h2><p class="t3">24 órán belül jelentkezünk a megadott címen. Ha sürgős, hívj minket: <a class="lnk" href="tel:+36306489678">+36 30 648 9678</a></p></div>
</div></section>'''

def foot(b):
    sv="".join(f'<li><a href="{b}{s}/">{n}</a></li>' for s,n,_,_ in S)
    return f'''<footer class="ink ft"><div class="w"><div class="grid"><a class="logo" href="{b or "./"}">{svg(True)}</a><ul>{sv}</ul><ul><li><a href="tel:+36306489678">+36 30 648 9678</a></li><li><a href="mailto:info@auracode.hu">info@auracode.hu</a></li><li><span>Budapest</span></li></ul></div>
<div class="b"><span>© 2027 AuraCode</span><div><a href="{SITE}adatvedelem">Adatvédelem</a><a href="{SITE}aszf">ÁSZF</a></div></div></div></footer>
<div class="bar"><a href="tel:+36306489678">Hívás</a><a href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demó</a></div>'''

def page(slug,title,desc,main,ld,th="",js=""):
    b="../" if slug else ""
    d=f"{OUT}/{slug}" if slug else OUT; os.makedirs(d,exist_ok=True)
    t=head(b,slug,title,desc,ld)+f'\n<body>\n{nav(b,slug,th)}\n<main id="tartalom">\n{main}\n</main>\n{foot(b)}\n<script src="{b}assets/site.js" defer></script>{js and f"""<script src="{b}assets/{js}" defer></script>"""}\n</body>\n</html>\n'
    def nb(x):
        x=re.sub(r"(?<=\d) (?=\d{3}(?!\d))",NB,x); return re.sub(r"(\d) (Ft|nap|óra|órán|hét|hetes)\b",lambda m:m.group(1)+NB+m.group(2),x)
    parts=re.split(r"(<script.*?</script>|<style.*?</style>|<[^>]+>)",t,flags=re.S)
    t="".join(x if x.startswith("<") else nb(x) for x in parts)
    open(f"{d}/index.html","w").write(t)

# ---------- shared blocks ----------
def hd(h2,p=""): return f'<div class="head"><h2>{h2}</h2>{f"<p class=t3>{p}</p>" if p else ""}</div>'
def rows(items): return '<ul class="rows">'+"".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a,b in items)+"</ul>"
def defs(items,c=""): return f'<ul class="defs {c}">'+"".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a,b in items)+"</ul>"
def steps(items): return '<ol class="steps">'+"".join(f"<li><h3>{a}</h3><p>{b}</p></li>" for a,b in items)+"</ol>"
def faq(h2,items): return f'<section class="sec"><div class="w grid faq"><h2>{h2}</h2><div>'+"".join(f'<details name="faq"{" open" if i==0 else ""}><summary><span>{q.replace('Google-ben',NW)}</span></summary><p>{a}</p></details>' for i,(q,a) in enumerate(items))+"</div></div></section>"
def others(cur): return '<section class="sand pan"><div class="w oth">'+"".join(f'<a href="../{s}/"><b>{n}</b><span>{d}</span></a>' for s,n,d,_ in S if s!=cur)+"</div></section>"
ORG={"@type":"ProfessionalService","@id":SITE+"#organization","name":"AuraCode","url":SITE,"logo":SITE+"brand/icon-512.png","image":SITE+"images/og/auracode.jpg","email":"info@auracode.hu","telephone":"+36306489678","address":{"@type":"PostalAddress","addressLocality":"Budapest","addressCountry":"HU"},"areaServed":{"@type":"Country","name":"Magyarország"}}
def ld(slug,name,desc,q,low=None):
    sv={"@type":"Service","name":name,"description":desc,"url":SITE+slug,"provider":{"@id":SITE+"#organization"}}
    if low: sv["offers"]={"@type":"AggregateOffer","priceCurrency":"HUF","lowPrice":low}
    return {"@context":"https://schema.org","@graph":[ORG,sv,{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":a,"acceptedAnswer":{"@type":"Answer","text":c}} for a,c in q]},
      {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Főoldal","item":SITE},{"@type":"ListItem","position":2,"name":name,"item":SITE+slug}]}]}
def phones(ids,b="../"):
    return '<div class="phones sw">'+"".join(f'<div>{img(b,f"w/{d}-m","(max-width:820px) 62vw, 22vw",f"Weboldalterv telefonon: {t}",eager=False)}<p>{n}<br><span>{t}</span></p></div>' for i,(d,_,n,t) in enumerate(w for w in W if w[0] in ids))+"</div>"
HH="<script>{const r=document.documentElement;let w=0;const set=()=>{if(innerWidth===w)return;w=innerWidth;r.style.setProperty('--hero-h',innerHeight+'px');r.classList.toggle('sh',w<821&&innerHeight<650)};set();addEventListener('resize',set)}</script>"
PZ='<button type="button" class="stp" aria-pressed="false" aria-label="Mozgás megállítása"></button>'
PROMO='''<div class="promo"><div class="p1"><b class="big">−20%</b><p class="t3">Most minden weboldalra és webshopra.</p></div>
<div class="p2"><div><h3>Ajándék foglalási rendszer</h3><p>Minden oldalhoz jár, ha kéred. Az ügyfeleid online foglalnak időpontot.</p></div><p class="pz"><s>39 990 Ft</s><b class="big">0 Ft</b></p></div></div>'''

# ---------- HOME ----------
def home():
    li="".join(f'<li><button type="button" aria-pressed="{"true" if i==0 else "false"}"{" class=on" if i==0 else ""}>{t}<i>{n}</i></button></li>' for i,(d,t,n,_) in enumerate(W))
    st="".join(f'''<div class="wk-it{" on" if i==0 else ""}"><div class="wk-im">{img("",f"w/{d}-d","(max-width:1100px) 74vw, 47vw",f"{n} weboldalterve")}{img("",f"w/{d}-m","(max-width:1100px) 21vw, 14vw","")}</div><div class="wk-cap"><p>{n}</p><p class="g">{x}</p></div></div>''' for i,(d,t,n,x) in enumerate(W))
    mb="".join(f'<div>{img("",f"w/{d}-m","(max-width:820px) 68vw, 1px",f"{n} weboldalterve telefonon",eager=False)}<p>{n}<span>{x}</span></p></div>' for d,t,n,x in W)
    tl=[("weboldal-keszites","Nem találnak meg az ügyfelek?","Gyors, mobilbarát oldal, ahol egyértelmű, hogyan kérjenek ajánlatot.","Weboldal készítés","p/iroda"),
        ("hirdeteskezeles","Hirdetsz, de nincs eredménye?","Meta- és Google-kampányok, amiknél látod, mennyibe kerül egy ügyfél.","Hirdetéskezelés","p/telefon"),
        ("automatizacio","Elúszol az adminisztrációban?","Visszaigazolás, emlékeztető, foglalás és számla kézi munka nélkül.","Automatizáció","p/hajvagas"),
        ("egyedi-szoftver-crm","Elvesznek az érdeklődők?","Átlátható értékesítési tábla, a ti működésetekre szabva.","Egyedi szoftver és CRM","p/muhely")]
    ts="".join(f'<a class="tile" href="{s}/"><div class="im">{img("",p,"(max-width:820px) 110px, (max-width:1100px) 48vw, 24vw")}</div><h3>{q}</h3><p>{a}</p><span class="lnk">{n}</span></a>' for s,q,a,n,p in tl)
    pr=[("Landing oldal","1 termék vagy szolgáltatás bemutatására","149 990 Ft","119 990 Ft-tól"),("Céges weboldal","Bemutatkozó oldal 4–6 aloldallal","199 990 Ft","159 990 Ft-tól"),("Webshop","Online értékesítés, korlátlan termékkel","249 990 Ft","199 990 Ft-tól")]
    prs="".join(f'<a href="weboldal-keszites/#arak"><h3>{n}</h3><p>{f}</p><span class="amt"><s>{o}</s>{p}</span></a>' for n,f,o,p in pr)
    m=f'''{HH}<section class="hv ink" data-img="img/w/" data-d="taska-d,joga-d,butor-d,otthon-d,epito-d" data-g="auto,lakoauto,kovacs,homlokzat" data-m="taska,auto,butor,joga,lakoauto,otthon,epito,kovacs,homlokzat"><canvas aria-hidden="true"></canvas><div class="hv-in"><h1>Előbb megmutatjuk. <br><em>Utána döntesz.</em></h1><div class="gap"></div>
<div class="und"><p class="t3">Elkészítjük a céged új weboldalának demóját 24 órán belül, ingyen. Ha tetszik, befejezzük. Ha nem, nem tartozol semmivel.</p><div class="cta"><a class="btn" href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demót kérek</a><a class="lnk" href="#munkak">Munkáink</a></div></div></div>{PZ}</section>
<div class="w"><ul class="facts"><li><b>24 óra</b><span>a demó oldalig</span></li><li><b>1–4 hét</b><span>a kész weboldalig</span></li><li class="hot"><b>−20%</b><span>most minden weboldalra</span></li></ul></div>
<section class="sec" id="szolgaltatasok"><div class="w">{hd("Hol akad el most a vállalkozásod?","A válasz határozza meg, mit és hogyan építünk.")}<div class="tiles lst">{ts}</div></div></section>
<section class="sec" id="munkak"><div class="w"><h2 class="vh">Munkák</h2><div class="grid wk"><ul class="wk-list">{li}</ul><div class="wk-stage">{st}</div></div><div class="wk-m">{mb}</div><p class="g wk-n">Válogatás a saját weboldalterveinkből.</p></div></section>
<section class="sec end"><div class="w">{hd("Tudod az árat, mielőtt elkezdjük.")}{PROMO}<div class="rows pr">{prs}</div><div class="after g"><p>A hirdetéskezelés, az automatizáció és az egyedi szoftver ára a feladattól függ, ezekre ingyenes felmérés után adunk ajánlatot.</p></div></div></section>
<section class="coral pan"><div class="w"><div class="say"><div><h2>A demó ingyenes, <em>és nem kötelez semmire.</em></h2><a class="btn dk" href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demót kérek</a></div><div class="two-ph">{img("","w/joga-m","(max-width:820px) 42vw, 17vw","Jógastúdió weboldalterve telefonon")}{img("","w/epito-m","(max-width:820px) 42vw, 17vw","Építőipari cég weboldalterve telefonon")}</div></div>
<ul class="prom"><li><b>Fix ár</b><p>Nincs rejtett költség. Annyit fizetsz, amennyi az ajánlatban áll.</p></li><li class="dk"><b>30 nap</b><p>Ennyi ideig garanciát vállalunk az átadás után.</p></li><li><b>24 óra</b><p>Ennyi időn belül válaszolunk minden megkeresésre.</p></li></ul></div></section>
{contact("Írd meg, <em>mivel foglalkozol.</em>","24 órán belül válaszolunk. Az első konzultáció is ingyenes.","","Például: fodrászszalonom van Győrben, és szeretnék online foglalást.","Szia! Érdekelne egy ingyenes demó oldal a cégemnek. ")}'''
    desc="Weboldal készítés, hirdetéskezelés, üzleti automatizáció és egyedi CRM kkv-knak. Ingyenes demó oldal 24 órán belül, fix ár, 30 nap garancia."
    page("","AuraCode | Weboldal, hirdetés és automatizáció vállalkozásoknak",desc,m,{"@context":"https://schema.org","@graph":[ORG,{"@type":"WebSite","url":SITE,"name":"AuraCode","inLanguage":"hu"}]}," on dk","wall.js")

# ---------- WEB ----------
# hero of the web page: one sentence set for five different businesses
WD=[("joga","Jógastúdió","elegáns."),("butor","Bútorbolt","letisztult."),("taska","Kézműves táska","színes."),("auto","Autókereskedés","merész."),("lakoauto","Lakóautó-bérlés","modern.")]
def worlds():
    o=""
    for i,(k,n,t) in enumerate(WD):
        f=f"../img/w/{k}"
        lz="fetchpriority=high" if i==0 else "loading=lazy"
        o+=f'<div class="wd {k}{" on" if i==0 else ""}" aria-hidden="true"><p class="hl"><span><b>{t}</b></span></p><picture class="pg"><source media="(max-width:820px)" srcset="{f}-m-560.webp 560w, {f}-m-780.webp 780w" sizes="48vw" width="780" height="1688"><img src="{f}-d-800.webp" srcset="{f}-d-800.webp 800w, {f}-d-1600.webp 1600w" sizes="62vw" width="1600" height="1000" alt="" {lz} decoding="async"></picture></div>'
    return o
def web():
    s=S[0]
    q=[("Mennyi idő alatt készül el a weboldal?","A demó oldalt 24 órán belül megmutatjuk. A teljes weboldal a terjedelemtől függően 1–4 hét alatt készül el."),
       ("Mennyibe kerül egy weboldal?","Landing oldal 119 990 Ft-tól, többoldalas céges weboldal 159 990 Ft-tól, webshop 199 990 Ft-tól."),
       ("Mi az az ingyenes demó oldal?","Az igényfelmérés után 24 órán belül elkészítünk egy demó oldalt, amin látod a tervezett megjelenést és felépítést. Ingyenes, és nem kötelez semmire."),
       ("Kell saját domain és tárhely?","Kell, de nem kell vele foglalkoznod: segítünk kiválasztani, és mindkettőt beállítjuk. Ha már van domained, azt használjuk."),
       ("Megtalálnak majd a Google-ben?","Minden oldalt technikai SEO-alapokkal adunk át: gyors betöltés, helyes címstruktúra, meta adatok, strukturált adatok és sitemap. A helyezés a versenytől és a tartalomtól is függ, ezért konkrét helyezést nem ígérünk."),
       ("Mi történik az átadás után?","30 napig garanciát vállalunk. Utána igény szerint karbantartást, tartalomfrissítést és továbbfejlesztést is vállalunk.")]
    def plan(n,f,o,p,inc,ex,dk=False):
        return f'<div class="plan{" mid" if dk else ""}"><h3>{n}</h3><p class="for">{f}</p><p class="old"><s>{o} Ft</s><b>−20%</b></p><p class="amt">{p}<small>Ft-tól</small></p><ul>{"".join(f"<li>{x}</li>" for x in inc)}<li>Foglalási rendszer, ha kéred <b>0 Ft</b></li></ul><p class="ex">Külön felár: {ex}.</p><a class="btn{"" if dk else " dk"}" href="#kapcsolat" data-want="Weboldal / webshop" data-note="Érdekel a {n} csomag.">{n} kérése</a></div>'
    plans=plan("Landing oldal","1 termék vagy szolgáltatás bemutatására","149 990","119 990",["1 oldal","Kapcsolatűrlap"],"tartalomírás, fotózás")+plan("Céges weboldal","Bemutatkozó oldal több aloldallal","199 990","159 990",["4–6 aloldal","Kapcsolatűrlap"],"tartalomírás, fotózás",True)+plan("Webshop","Online értékesítés, korlátlan termékkel","249 990","199 990",["Korlátlan termékszám","Kosár és fizetési integráció"],"termékfotózás, termékleírások, egyedi szállítási integráció")
    who=[("Szépségipar","Fodrászok, kozmetikusok és szalonok online foglalással.","p/szalon"),("Vendéglátás","Éttermek és kávézók menüvel és asztalfoglalással.","p/konyha"),("Edzőtermek és trénerek","Bérletek, órarend és jelentkezés egy helyen.","p/edzes"),("Szakiparosok","Villanyszerelők, burkolók, kivitelezők ajánlatkérő űrlappal.","p/muhely"),("Webshopok","Induló és bővülő webáruházak online fizetéssel.","p/csomag"),("Szolgáltató irodák","Ügyvédek, könyvelők és tanácsadók bizalomépítő megjelenéssel.","p/iroda low")]
    tl="".join(f'<div class="tile"><div class="im">{img("../",p,"(max-width:820px) 74vw, 32vw")}</div><h3>{a}</h3><p>{t}</p></div>' for a,t,p in who)
    desc="Weboldal és webshop készítés kkv-knak: ingyenes demó oldal 24 órán belül, 1–4 hét átfutás, fix ár és 30 nap garancia."
    m=f'''{HH}<section class="wb">{worlds()}<div class="wb-in"><div><h1>Weboldal készítés</h1><p class="t3">Elavult, lassú, vagy nem hoz megkeresést a mostani oldalad? Gyors, mobilra tervezett weboldalt és webshopot készítünk, fix áron.</p></div><div class="cta"><a class="btn" href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demót kérek</a><a class="lnk" href="#arak">Árak</a></div></div>
<div class="wb-nv"><p aria-hidden="true">{WD[0][1]}</p><div role="group" aria-label="Öt stílus öt különböző vállalkozásnak">{"".join(f'<button type="button" aria-label="{w[1]}" aria-pressed="{"true" if i==0 else "false"}"><i></i></button>' for i,w in enumerate(WD))}</div>{PZ}</div></section>
<section class="sand pan"><div class="w">{phones(["joga","butor","otthon","taska"])}<p class="ph-n">Válogatás a saját weboldalterveinkből.</p></div></section>
<section class="sec">{'<div class="w">'}{hd("Ismerős helyzetek?","A legtöbb kkv weboldala nem a vállalkozás miatt nem hoz ügyfelet, hanem mert az oldal nem ügyfélszerzésre épült.")}{rows([("Az oldalad elavult, és mobilon nehezen használható.","Mobilra tervezett, modern felületet építünk, ami minden képernyőn gyors és átlátható."),("Nem találnak meg a Google-ben.","Technikai SEO-alapokkal adjuk át az oldalt: gyors betöltés, helyes címstruktúra, meta adatok és sitemap."),("Jönnek látogatók, de nem kérnek ajánlatot.","Minden szekcióból egyértelmű út vezet az egyszerű ajánlatkérő űrlapig."),("Nem tudod, mennyibe kerül és meddig tart.","Fix árat és 1–4 hetes ütemtervet adunk, a demó oldalt pedig 24 órán belül megmutatjuk.")])}</div></section>
<section class="sec" id="arak"><div class="w">{hd("Fix árak, rejtett költség nélkül.")}{PROMO}<div class="plans">{plans}</div><div class="grid incl"><h3>Mindhárom csomagban benne van</h3><p>Reszponzív dizájn, alap SEO beállítás, domain és tárhely beüzemelése, 30 nap garancia.</p></div><div class="after"><p><a class="lnk" style="padding:0" href="#kapcsolat" data-want="Weboldal / webshop" data-note="Egyedi igényem van:">Egyedi igényed van? Kérj személyre szabott ajánlatot.</a></p></div></div></section>
<section class="coral pan"><div class="w">{hd("A demótól az élesítésig.")}{steps([("Igényfelmérés","Átbeszéljük a céljaidat, a célközönséget és a versenytársakat."),("Ingyenes demó","24 órán belül elkészítjük a demó oldalt, hogy lásd az irányt."),("Fejlesztés","A visszajelzéseid alapján elkészítjük a teljes oldalt."),("Átadás és élesítés","Beállítjuk a domaint, a tárhelyet és a mérést, majd élesítünk."),("Támogatás","30 nap garancia, utána igény szerint karbantartás és fejlesztés.")])}</div></section>
<section class="sec top"><div class="w">{hd("Ahol a látogatóból ügyfél lesz.")}<div class="tiles three sw">{tl}</div></div></section>
{faq("Gyakori kérdések",q)}
{others(s[0])}
{contact("Nézd meg <em>a saját demó oldalad.</em>","Írd meg, mivel foglalkozik a vállalkozásod, és 24 órán belül megmutatjuk, hogyan nézhetne ki az új weboldalad.","Weboldal / webshop","Például: fodrászszalonom van Győrben, és szeretnék online foglalást.","Szia! Érdekelne egy ingyenes demó oldal a cégemnek. ")}'''
    page(s[0],"Weboldal készítés kkv-knak 119 990 Ft-tól | AuraCode",desc,m,ld(s[0],s[1],desc,q,119990)," on im","fx.js")

# ---------- ADS ----------
def ads():
    s=S[1]
    q=[("Mekkora hirdetési kerettel érdemes indulni?","Ez a céljaidtól, az iparágtól és a célterülettől függ. A konzultáción javaslunk egy reális induló keretet, amit később az eredmények alapján lehet növelni."),
       ("Mikor látszanak az első eredmények?","Az első adatok a kampány indulása után néhány nappal megjelennek. A stabil, optimalizált működéshez általában néhány hét tesztelés kell."),
       ("Kell saját hirdetési fiók?","Igen, a fiókok a te tulajdonodban maradnak. Ha még nincs, segítünk létrehozni, és hozzáférést kérünk a kezeléshez."),
       ("Készítetek kreatívokat is?","Igen, a hirdetési képeket, rövid videókat és szövegeket is elkészítjük. Ha vannak saját fotóid, azokat is felhasználjuk."),
       ("Milyen riportot kapok?","Havonta érthető összefoglalót küldünk: mennyit költöttünk, mennyi megkeresés vagy vásárlás jött, és mit változtatunk a következő hónapban."),
       ("Facebook vagy Google: melyik kell nekem?","A Google Ads akkor erős, ha az ügyfeleid aktívan keresnek rád. A Meta (Facebook, Instagram) akkor, ha igényt kell teremteni, vagy a termék vizuálisan jól bemutatható. Sokszor a kettő együtt működik a legjobban.")]
    desc="Facebook-, Instagram- és Google Ads-kampányok kkv-knak: stratégia, kreatívok, célzás, A/B tesztelés és érthető havi riport."
    def tr(n,a,b,c): return f'<tr><th scope="row">{n}</th><td data-l="Költés">{a}</td><td data-l="Megkeresés">{b}</td><td data-l="Egy megkeresés ára">{c}</td></tr>'
    m=f'''{HH}<section class="coral hx ad"><canvas class="dots" aria-hidden="true"></canvas><div class="w"><h1>Hirdetés, aminek látod <em>az eredményét.</em></h1><div class="grid row"><p class="t3">Elmegy a hirdetési keret, de nem tudod, mi hozott ügyfelet? Meta- és Google Ads-kampányokat tervezünk, futtatunk és optimalizálunk.</p><div class="cta"><a class="btn dk" href="#kapcsolat" data-want="Hirdetéskezelés">Ingyenes konzultáció</a></div></div>
<ul class="num"><li class="on"><b>273 000 Ft</b><span>ennyi ment hirdetésre</span></li><li><b>146</b><span>ennyi megkeresés jött belőle</span></li><li><b>1 870 Ft</b><span>ennyibe került egy megkeresés</span></li></ul><p class="nt">Szemléltető példa</p></div>{PZ}</section>
<section class="sec top"><div class="w">{hd("Havonta egy ilyen táblázatot kapsz.","Mennyit költöttünk, mennyi megkeresés jött, és mennyibe került egy-egy. Mellé leírjuk, mit változtatunk a következő hónapban.")}
<div class="tbs"><table class="tb"><thead><tr><td></td><th scope="col">Költés</th><th scope="col">Megkeresés</th><th scope="col">Egy megkeresés ára</th></tr></thead><tbody>{tr("Facebook és Instagram","180 000 Ft","96","1 875 Ft")}{tr("Google Ads","93 000 Ft","50","1 860 Ft")}{tr("Összesen","273 000 Ft","146","1 870 Ft")}</tbody></table></div><div class="after g s"><p>Szemléltető minta, nem valós ügyféladat.</p></div></div></section>
<section class="sec"><div class="w">{hd("Ahol a hirdetési keret elfolyik.","A legtöbb kkv nem a kevés költés miatt nem lát eredményt, hanem mert a kampányok mögött nincs stratégia és mérés.")}{rows([("Bekapcsolt „Kiemelés” gomb, stratégia nélkül.","Célhoz illő kampánystruktúrát építünk: ismertség, forgalom, megkeresés vagy vásárlás."),("Nem tudod, melyik hirdetés hozott ügyfelet.","Beállítjuk a konverziómérést (Meta Pixel, Conversions API, Google Ads konverziók), így látszik, mi működik."),("Nincs időd képeket és szövegeket készíteni.","Elkészítjük a hirdetési képeket, rövid videókat és szövegeket a márkádhoz igazítva."),("Drága a kattintás, kevés az eredmény.","Rendszeres A/B teszteléssel és célzásfinomítással folyamatosan optimalizálunk.")])}</div></section>
<section class="ink pan"><div class="w">{hd("A stratégiától a havi riportig.","Mindent intézünk, neked csak jóvá kell hagynod.")}{defs([("Kampánystratégia és beállítás","Fiókstruktúra, kampánycélok, költségkeret és ütemezés a céljaidhoz igazítva."),("Kreatívok és hirdetésszövegek","Képek, rövid videók és szövegváltozatok Facebookra, Instagramra és Google-re."),("Célzás és közönségépítés","Érdeklődés, helyszín, remarketing és hasonmás közönségek."),("Konverziómérés","Pixel, Conversions API és Google Ads konverziók, hogy követhető legyen a költés."),("A/B tesztelés","Kreatívok, szövegek és célzások folyamatos tesztelése."),("Havi riport","Érthető összefoglaló a költésről, az eredményekről és a következő lépésekről.")])}</div></section>
<section class="sec top"><div class="w">{hd("Így indulnak a kampányaid.")}{steps([("Felmérés","Megnézzük a vállalkozásodat, a céljaidat és a korábbi kampányokat, ha voltak."),("Stratégia és terv","Kampánystruktúra, célzás, költségkeret és kreatív irány."),("Beállítás és indítás","Mérés beállítása, kreatívok elkészítése, kampányok indítása."),("Optimalizálás","A/B tesztek, célzás- és költségkeret-finomítás az adatok alapján."),("Riport és egyeztetés","Havi riport, és átbeszéljük a következő hónap teendőit.")])}</div></section>
<section class="sec"><div class="w grid split"><div class="ph tall">{img("../","p/szekek","(max-width:820px) 92vw, 40vw","Fodrászszalon üres székekkel")}</div><div class="tx">{hd("Mennyibe kerül?","A kezelési díj a feladat méretétől függ. A konzultáció után pontos ajánlatot adunk.")}<ul class="rows one"><li><h3 style="grid-column:1/-1;max-width:none">Hány platformon futnak a kampányok</h3></li><li><h3 style="grid-column:1/-1;max-width:none">A kampányok és hirdetéscsoportok száma</h3></li><li><h3 style="grid-column:1/-1;max-width:none">Mennyi kép és videó készül</h3></li><li><h3 style="grid-column:1/-1;max-width:none">A havi hirdetési keret és a riportolás gyakorisága</h3></li></ul><div class="after g"><p>A hirdetési keret, amit közvetlenül a platformoknak fizetsz, és a mi kezelési díjunk két külön tétel.</p></div></div></div></section>
{faq("Gyakori kérdések",q)}
{others(s[0])}
{contact("Nézzük át együtt <em>a hirdetéseidet.</em>","Egy ingyenes konzultáción átnézzük, hol tart most a hirdetési fiókod, és mit érdemes változtatni.","Hirdetéskezelés","Például: szépségszalonom van, most is hirdetek, de több foglalást szeretnék.","Szia! Érdekelne a hirdetéskezelés a cégemnek. ")}'''
    page(s[0],"Hirdetéskezelés: Facebook, Instagram, Google Ads | AuraCode",desc,m,ld(s[0],s[1],desc,q)," on co","fx.js")

# ---------- AUTOMATION ----------
def auto():
    s=S[2]
    q=[("Milyen programokat tudtok összekötni?","A legtöbb elterjedt eszközt: Google Naptár, Gmail és Outlook, online foglalási rendszerek, CRM-ek, számlázó programok és webes űrlapok. Ha egy rendszernek van API-ja vagy integrációs lehetősége, nagy eséllyel összeköthető."),
       ("Le kell cserélnem a mostani rendszereimet?","Általában nem. Először a meglévő eszközeidet kötjük össze, és csak akkor javaslunk újat, ha az valóban egyszerűbb vagy olcsóbb."),
       ("Hogyan működik az AI telefonos asszisztens?","Fogadja a bejövő hívásokat, a cégedre szabott forgatókönyv alapján válaszol a gyakori kérdésekre, és szabad időpontot foglal a naptáradba. Ha kell, visszahívást kér vagy továbbítja a hívást."),
       ("Magyarul beszél az AI asszisztens?","Igen, magyar nyelvű beszélgetésre állítjuk be, a te szolgáltatásaiddal és szabályaiddal."),
       ("Mi a helyzet az adatvédelemmel?","A folyamatokat GDPR-szempontból is átnézzük: csak a szükséges adatokat kezeljük, és a szolgáltatók kiválasztásánál figyelünk az uniós adatkezelési előírásokra."),
       ("Mennyi idő alatt készül el?","A felmérés után pontos ütemtervet adunk. Egy-egy egyszerűbb folyamat jellemzően gyorsabban élesíthető, mint egy több rendszert összekötő megoldás.")]
    desc="Üzleti automatizáció kkv-knak: ajánlatkérés CRM-be, automatikus e-mailek, időpontfoglalás, számlázás összekötése és AI telefonos asszisztens."
    fl="".join(f'<li class="ok"><div class="st"><time>{a}</time><h3>{b}</h3></div><div class="ui {k}">{u}</div></li>' for a,b,k,u in [
      ("09:41","Megjön az ajánlatkérés","bub","Jó napot! Szeretnék ajánlatot kérni egy új weboldalra."),
      ("09:41","Bekerül a CRM-be","crm","<b>Minta Anna</b><span>Új érdeklődő</span>"),
      ("09:41","Az érdeklődő választ kap","eml","<span>Címzett: Minta Anna</span><b>Megkaptuk, köszönjük!</b>"),
      ("09:42","A csapat értesül róla","ntf","<b>Új megkeresés</b><span>Minta Anna, weboldal</span>"),
      ("15:00","Időpontot foglal","cal","<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>"),
      ("Utána","Elkészül a számla","inv","<span>Weboldal</span><b>Kiállítva</b>")])
    m=f'''{HH}<section class="ink hx au"><div class="w"><h1>Ami ismétlődik, <em>fusson magától.</em></h1><div class="grid row"><p class="t3">Többször is beírod ugyanazt az adatot, elvesznek a megkeresések, és munka közben is csörög a telefon? Összekötjük a rendszereidet.</p><div class="cta"><a class="btn" href="#kapcsolat" data-want="Automatizáció">Ingyenes konzultáció</a></div></div></div>
<div class="flow"><h2 class="vh">Egy ajánlatkérés útja, miközben te dolgozol</h2><svg aria-hidden="true"><path/><path/><circle r="7"/></svg><ol>{fl}</ol></div><p class="nt">Szemléltető példa</p>{PZ}</section>
<section class="duo"><div class="im">{img("../","p/hajmosas","(max-width:820px) 96vw, 50vw","Fodrász hajmosás közben, mindkét keze foglalt")}</div><div class="sand tx"><p class="state">Munka közben nem tudod felvenni a telefont. Az AI asszisztens igen.</p><p class="t3 g">Magyarul válaszol a gyakori kérdésekre, és szabad időpontot foglal a naptáradba. Ha kell, visszahívást kér vagy továbbítja a hívást.</p></div></section>
<section class="sec top"><div class="w">{hd("Amit be tudunk kötni.","A meglévő eszközeidre építünk, és csak ott vezetünk be újat, ahol valóban egyszerűsít.")}{defs([("Ajánlatkérés, CRM, e-mail","Az űrlapról érkező megkeresés bekerül a CRM-be, és személyre szabott választ kap."),("Online időpontfoglalás","Foglalási rendszer naptárszinkronnal, visszaigazolással és emlékeztetőkkel."),("Számlázás","A foglalásból vagy rendelésből automatikusan elkészül a számla a számlázó programodban."),("AI telefonos asszisztens","Fogadja a hívásokat, válaszol a gyakori kérdésekre, és időpontot foglal a naptárba."),("Értesítések és feladatok","Automatikus értesítés a csapatnak, ha új megkeresés vagy foglalás érkezik."),("Dokumentáció és betanítás","Leírjuk, mi hogyan működik, és megmutatjuk a csapatodnak.")],"sheet")}</div></section>
<section class="sec"><div class="w">{hd("Először megértjük, hogyan dolgozol.","Csak utána automatizálunk.")}{steps([("Folyamatfelmérés","Végigmegyünk, mi történik nálad a megkereséstől a számláig."),("Automatizációs terv","Megmutatjuk, mit érdemes automatizálni, és mi marad kézben."),("Megvalósítás","Összekötjük a rendszereket, beállítjuk a folyamatokat és az AI asszisztenst."),("Tesztelés és átadás","Valós helyzetekkel teszteljük, majd betanítjuk a csapatot."),("Támogatás","Figyeljük a működést, és igény szerint bővítjük a folyamatokat.")])}</div></section>
<section class="sec"><div class="w grid faq"><h2>Mennyibe kerül?</h2><div class="t3"><p>Minden vállalkozás folyamata más, ezért a felmérés után egyedi ajánlatot adunk. Az ár attól függ, hány rendszert kell összekötni, hány folyamatot automatizálunk, és hogy egyszeri beállításra vagy folyamatos üzemeltetésre van-e szükséged.</p><p class="g" style="margin-top:20px">Az AI asszisztens és egyes külső szolgáltatások havidíja a használattól függ. Ezt az ajánlatban külön feltüntetjük.</p></div></div></section>
{faq("Gyakori kérdések",q)}
{others(s[0])}
{contact("Nézzük meg, mit lehet <em>nálad automatizálni.</em>","Egy ingyenes konzultáción végigmegyünk a folyamataidon, és megmutatjuk, hol spórolhatod meg a legtöbb időt.","Automatizáció","Például: kézzel írom be az ajánlatkéréseket egy táblázatba, és mindenkinek egyenként válaszolok.","Szia! Érdekelne az automatizáció a cégemnek. ")}'''
    page(s[0],"Üzleti automatizáció és AI asszisztens | AuraCode",desc,m,ld(s[0],s[1],desc,q)," on dk","fx.js")

# ---------- CRM ----------
def crm():
    s=S[3]
    q=[("Miért jobb egy egyedi CRM egy dobozos megoldásnál?","A dobozos CRM-hez a cégnek kell alkalmazkodnia, és sokszor olyan funkciókért is fizetsz, amiket nem használsz. Egyedi rendszernél csak az készül el, amire szükséged van, a te folyamataid szerint."),
       ("Mennyi ideig tart a fejlesztés?","A terjedelemtől függ. Szakaszokban dolgozunk, így az első használható verzió hamarabb elkészül, és utána bővítjük. A pontos ütemtervet a specifikáció után adjuk meg."),
       ("Kié lesz a szoftver és az adatok?","Az adatok a te tulajdonodban vannak. A forráskód és a felhasználási jogok részleteit a szerződésben rögzítjük."),
       ("Át tudjátok hozni az adatokat Excelből vagy a régi rendszerből?","Igen, az adatátvitelt a bevezetés részeként megtervezzük és elvégezzük."),
       ("Hol fut a rendszer, és mennyire biztonságos?","Megbízható felhőszolgáltatónál üzemeltetjük, titkosított kapcsolattal, jogosultságkezeléssel és rendszeres biztonsági mentéssel."),
       ("Mi van, ha később új funkció kell?","A rendszert bővíthetőre tervezzük, így később is hozzá tudunk adni új modulokat vagy integrációkat.")]
    desc="Egyedi CRM- és szoftverfejlesztés kkv-knak: belső rendszerek, admin felületek és ügyfélportálok a működésedre szabva."
    m=f'''{HH}<section class="sand pv"><canvas aria-hidden="true"></canvas><div class="w"><h1>Egy rendszer, ami úgy működik, <em>mint a céged.</em></h1><div class="pv-t"><p class="t3">Táblázatokból, üzenetekből és több, félig megfelelő programból viszed a céget? Olyan belső rendszert építünk, ami a te folyamataidhoz igazodik.</p><div class="cta"><a class="btn" href="#kapcsolat" data-want="Egyedi szoftver / CRM">Ingyenes konzultáció</a></div></div></div>{PZ}</section>
<section class="sec"><div class="w">{hd("Amikor a cég kinövi a táblázatokat.","Egy ponton túl az Excel, a jegyzetek és a dobozos programok több időt visznek el, mint amennyit megspórolnak.")}{rows([("Táblázatok és jegyzetek között vész el az információ.","Egy központi rendszerben látod az ügyfeleket, ajánlatokat, feladatokat és határidőket."),("A dobozos CRM túl bonyolult, vagy épp azt nem tudja, ami kell.","Csak azt építjük meg, amire szükséged van, a saját folyamataid és elnevezéseid szerint."),("Az ügyfelek e-mailben kérdezik, hol tart a munkájuk.","Ügyfélportált készítünk, ahol bejelentkezve látják az állapotot, a dokumentumokat és a számlákat."),("A programjaid nem beszélnek egymással.","Összekötjük a rendszert a weboldaladdal, a számlázóval, a naptárral és a többi eszközöddel.")])}</div></section>
<section class="sec"><div class="w grid split r"><div class="ph tall">{img("../","p/muhely","(max-width:820px) 92vw, 40vw","Autószerelő munka közben a műhelyben")}</div><div class="tx">{hd("Kicsiben indul, és veled együtt bővül.")}{defs([("Egyedi céges CRM","Ügyfelek, érdeklődők, ajánlatok és értékesítés egy helyen."),("Admin felületek","Kezelőfelület tartalmakhoz, rendelésekhez, foglalásokhoz vagy készlethez."),("Ügyfélportál","Az ügyfeleid a saját adataikat, dokumentumaikat és státuszukat látják."),("Integrációk","Kapcsolat a weboldaladdal, számlázóval, naptárral API-n keresztül."),("Jogosultságok","Szerepkörök, naplózás és biztonsági mentés, hogy mindenki csak azt lássa, amit kell."),("Továbbfejlesztés","Új funkciók, javítások és támogatás, ahogy a céged nő.")],"two")}</div></div></section>
<section class="coral pan"><div class="w">{hd("Szakaszokban fejlesztünk, hogy menet közben kipróbálhasd.")}{steps([("Igényfelmérés","Feltérképezzük a folyamataidat, és hogy ki mit csinál a rendszerben."),("Specifikáció és prototípus","Leírjuk a funkciókat, és kattintható prototípuson mutatjuk meg a működést."),("Fejlesztés","Rövid ciklusokban haladunk, így menet közben is visszajelezhetsz."),("Bevezetés és betanítás","Adatátvitel a régi rendszerekből, élesítés és a csapat betanítása."),("Támogatás","Hibajavítás, karbantartás és új funkciók igény szerint.")])}</div></section>
<section class="sec top"><div class="w grid faq"><h2>Mennyibe kerül?</h2><div class="t3"><p>Egyedi szoftvernél az ár a funkcióktól, a felhasználók és jogosultságok számától, az integrációktól és az adatátviteltől függ.</p><p class="g" style="margin-top:20px">Az igényfelmérés után részletes, szakaszolt ajánlatot adunk. Minden szakasz ára előre ismert.</p></div></div></section>
{faq("Gyakori kérdések",q)}
{others(s[0])}
{contact("Beszéljük át, <em>milyen rendszer kell neked.</em>","Egy ingyenes konzultáción átnézzük a mostani működésedet, és javaslatot teszünk, mit érdemes egyedi rendszerre bízni.","Egyedi szoftver / CRM","Például: Excelben követjük az ügyfeleket, hárman dolgozunk benne, és elvesznek a határidők.","Szia! Érdekelne egy egyedi CRM a cégemnek. ")}'''
    page(s[0],"Egyedi CRM és szoftverfejlesztés kkv-knak | AuraCode",desc,m,ld(s[0],s[1],desc,q)," on sa","papers.js")

os.makedirs(f"{OUT}/assets/fonts",exist_ok=True)
for f in ("host.woff2","host-hu.woff2","serif.woff2","serif-hu.woff2",*[f"h-{x}.woff2" for x in ("joga","taska","kanape","tetko","ut")]): shutil.copy(f"{HERE}/fonts/{f}",f"{OUT}/assets/fonts/{f}")
[shutil.copy(f"{HERE}/{f}",f"{OUT}/assets/{f}") for f in ("site.js","wall.js","fx.js","papers.js")]; shutil.copy(f"{HERE}/apple-touch-icon.png",f"{OUT}/assets/apple-touch-icon.png")
open(f"{OUT}/assets/favicon.svg","w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 40"><path d="M17 1 33 10v20L17 39 1 30V10z" fill="#141615"/><path d="M12 15.6 7.6 20l4.4 4.4M22 15.6l4.4 4.4-4.4 4.4M19.3 13.4l-4.6 13.2" fill="none" stroke="#FF6A3D" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg>')
home();web();ads();auto();crm();print("built")
