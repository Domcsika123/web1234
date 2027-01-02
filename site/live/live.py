"""Builds the live auracode.hu (docs/) from the same sources as the demo: flat addresses, three languages, cookie choice, legal pages.
   python3 live/live.py <demo folder with img/> <docs folder>"""
import sys,os,re,json,html,shutil,hashlib,importlib.util
HERE=os.path.dirname(os.path.abspath(__file__)); DEMO,DOCS=map(os.path.abspath,sys.argv[1:3]); TMP="/tmp/live-build"
shutil.rmtree(TMP,ignore_errors=True); os.makedirs(TMP); os.symlink(DEMO+"/img",TMP+"/img")
os.chdir(HERE+"/.."); sys.argv=["build.py",TMP]; sp=importlib.util.spec_from_file_location("b",HERE+"/../build.py"); B=importlib.util.module_from_spec(sp); sp.loader.exec_module(B)
SITE=B.SITE; SL=[s[0] for s in B.S]
css=re.sub(r"\s*([{};,>])\s*",r"\1",re.sub(r"\s+"," ",re.sub(r"/\*.*?\*/","",open(HERE+"/live.css").read(),flags=re.S))).strip()
# ---- pages that only exist live
T=open(HERE+"/legal.txt").read(); PRIV,TERMS=T.split("\n=====\n"); UPD="2026. 12. 06."
def legal(txt):
    out=[];toc=[];p=[];li=[]
    def fl():
        if p: out.append("<p>"+"<br>".join(p)+"</p>"); p.clear()
        if li: out.append("<ul>"+"".join(f"<li>{x}</li>" for x in li)+"</ul>"); li.clear()
    for r in txt.strip().split("\n"):
        r=html.escape(r.strip(),quote=False)
        if not r: fl(); continue
        h3=re.match(r"\d+\.\d+\.\s+.*",r); h2=None if h3 else re.match(r"(\d+)\.\s+(.*)",r)
        if h2: fl(); toc.append(f'<li><a href="#pont-{h2[1]}">{r}</a></li>'); out.append(f'<h2 id="pont-{h2[1]}">{r}</h2>')
        elif h3: fl(); out.append(f"<h3>{r}</h3>")
        elif r.startswith("- "):
            if p: fl()
            li.append(r[2:])
        else:
            if li: fl()
            p.append(r)
    fl(); return "".join(toc),"".join(out)
def crumb(n,s): return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Főoldal","item":SITE},{"@type":"ListItem","position":2,"name":n,"item":SITE+s}]}
for slug,name,txt,desc in (("adatvedelem","Adatvédelmi nyilatkozat",PRIV,"Milyen személyes adatokat kezel az AuraCode, miért és milyen jogalappal, meddig, kik az adatfeldolgozók, és milyen jogaid vannak. Sütik és statisztika."),("aszf","Általános Szerződési Feltételek",TERMS,"Az AuraCode szolgáltatásainak feltételei: megrendelés, árak és fizetés, határidők, szerzői jogok, garancia, felelősség és a szerződés megszüntetése.")):
    toc,body=legal(txt)
    B.page(slug,f"{name} | AuraCode",desc,f'<section class="pg-h"><div class="w"><h1>{name}</h1><p class="g">Utolsó frissítés: {UPD}</p></div></section><section class="sec end"><div class="w lgl"><ol>{toc}</ol><article>{body}</article></div></section>',crumb(name,slug))
qs=[];groups="";tabs=""
for s,n,_,_ in B.S:
    t=open(f"{TMP}/{s}/index.html").read(); g=re.search(r'<section class="sec"><div class="w grid faq"><h2>Gyakori kérdések</h2>(.*?)</section>',t,re.S)[1]
    groups+=f'<section class="sec"><div class="w grid faq" id="{s}"><h2>{n}</h2>{g}</section>'.replace(' name="faq" open',' name="faq"').replace('name="faq"',f'name="faq-{s}"'); tabs+=f'<a href="#{s}">{n}</a>'
    for o in re.findall(r'<script type="application/ld\+json">(.*?)</script>',t): qs+=[x for y in json.loads(o)["@graph"] if y["@type"]=="FAQPage" for x in y["mainEntity"]]
B.page("gyik","GYIK – gyakori kérdések | AuraCode","Gyakori kérdések a weboldal készítésről, árakról, határidőkről és a támogatásról. Ha nem találod a választ, írj nekünk, 24 órán belül válaszolunk.",
 f'<section class="pg-h"><div class="w"><h1>Gyakori kérdések</h1><p class="t3 g">Melyik szolgáltatásról van kérdésed?</p><div class="fq-t">{tabs}</div></div></section>{groups}'+B.contact("Nem találod <em>a választ?</em>","Írd meg a kérdésed, és 24 órán belül válaszolunk.","","Például: fodrászszalonom van Győrben, és szeretnék online foglalást.","Szia! Lenne egy kérdésem. "),
 {"@context":"https://schema.org","@graph":[{"@type":"FAQPage","mainEntity":qs},{k:v for k,v in crumb("GYIK","gyik").items() if k!="@context"}]})
ct=B.contact("Beszéljünk <em>a vállalkozásodról.</em>","Írd meg, miben segíthetünk, és 24 órán belül válaszolunk. Az első konzultáció ingyenes.","","Például: fodrászszalonom van Győrben, és szeretnék online foglalást.","Szia! Szeretnék ajánlatot kérni. ").replace("<h2>Beszéljünk","<h1 style=\"font-size:var(--t1s)\">Beszéljünk").replace("vállalkozásodról.</em></h2>","vállalkozásodról.</em></h1>").replace('class="sec top end"','class="sec pg-h end"')
B.page("kapcsolat","Kapcsolat és ajánlatkérés | AuraCode","Kérj ingyenes konzultációt vagy ajánlatot weboldal készítésre, hirdetéskezelésre, automatizációra vagy egyedi szoftverre. 24 órán belül válaszolunk.",ct,crumb("Kapcsolat","kapcsolat"))
B.page("404","Az oldal nem található | AuraCode","A keresett oldal nem található.",'<section class="pg-h sec end"><div class="w"><h1>Ez az oldal <em>nem található.</em></h1><p class="t3 g">Lehet, hogy elírás van a címben, vagy az oldal megszűnt.</p><p style="margin-top:32px"><a class="btn" href="../">Vissza a főoldalra</a></p></div></section>',{})
PAGES=["",*SL,"gyik","kapcsolat","adatvedelem","aszf","404"]; HUONLY={"adatvedelem","aszf","404"}
# ---- shared changes: flat addresses, language switch, cookie choice
CK=json.load(open(HERE+"/consent.json")); 
os.makedirs(DOCS+"/assets",exist_ok=True); shutil.copytree(TMP+"/assets",DOCS+"/assets",dirs_exist_ok=True); shutil.copy(HERE+"/consent.js",DOCS+"/assets/consent.js"); shutil.copy(HERE+"/posthog.js",DOCS+"/assets/posthog.js")
[shutil.copy(f"{HERE}/{f}-de.woff2",DOCS+"/assets/fonts/") for f in("host","serif")]
os.path.realpath(DEMO)==os.path.realpath(DOCS) or shutil.copytree(DEMO+"/img",DOCS+"/img",dirs_exist_ok=True)
os.path.isdir(HERE+"/og") and shutil.copytree(HERE+"/og",DOCS+"/assets/og",dirs_exist_ok=True)
ver=lambda f:hashlib.md5(open(f"{DOCS}/assets/{f}","rb").read()).hexdigest()[:8]
def path(lang,slug): return ("/" if lang=="hu" else f"/{lang}/")+slug
def conv(slug,lang):
    t=open(f"{TMP}/{slug}/index.html" if slug else TMP+"/index.html").read(); r="../" if slug else ""
    t=t.replace('href="./"','href="/"').replace('href="../"','href="/"')
    t=re.sub(r'(src|href|data-img)="(?:\.\./)?(assets|img)/',r'\1="/\2/',t); t=re.sub(r'(srcset=")([^"]*)',lambda m:m[1]+re.sub(r'(?:\.\./)?img/','/img/',m[2]),t); t=re.sub(r'url\((?:\.\./)?(assets|img)/',r'url(/\1/',t)
    for s in SL: t=t.replace(f'href="{r}{s}/"',f'href="/{s}"').replace(f'href="{r}{s}/#',f'href="/{s}#')
    t=t.replace(f'href="{r}#munkak"','href="/#munkak"' if slug else 'href="#munkak"')
    t=re.sub(rf'(<a )href="{SITE}(adatvedelem|aszf)"',r'\1href="/\2"',t)
    if slug not in SL: t=t.replace('aria-expanded="false" class="cur"','aria-expanded="false"')
    if 'id="kapcsolat"' not in t: t=t.replace('href="#kapcsolat"','href="/kapcsolat"')
    t=t.replace("</style>",css+"</style>",1)
    lg='<div class="lg" role="group" aria-label="Nyelv">'+"".join(f'<a href="{path(l,"" if slug in HUONLY and l!="hu" else slug if slug!="404" else "")}" lang="{l}" hreflang="{l}" data-lang="{l}"{" aria-current=true" if l==lang else ""}>{l.upper()}</a>' for l in ("hu","en","de"))+"</div>"
    t=t.replace('<a class="btn" href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demó</a></nav>',lg+'<a class="btn" href="#kapcsolat" data-want="Ingyenes demó">Ingyenes demó</a></nav>').replace('<a class="btn" href="/kapcsolat" data-want="Ingyenes demó">Ingyenes demó</a></nav>',lg+'<a class="btn" href="/kapcsolat">Ingyenes demó</a></nav>')
    t=re.sub(r'(<div class="sm">.*?)(</div>)',lambda m:m[1]+'<a href="/gyik">GYIK</a>'+m[2]+lg,t,count=1,flags=re.S)
    t=t.replace('<a href="/adatvedelem">Adatvédelem</a><a href="/aszf">ÁSZF</a>','<a href="/gyik">GYIK</a><a href="/kapcsolat">Kapcsolat</a><a href="/adatvedelem">Adatvédelem</a><a href="/aszf">ÁSZF</a><button type="button" data-ck>Süti-beállítások</button>')
    assert t.count('class="lg"')==2 and "data-ck" in t,slug
    t=re.sub(r'src="/assets/(\w+\.js)"',lambda m:f'src="/assets/{m[1]}?v={ver(m[1])}"',t)
    t=t.replace(f'{SITE}images/og/{slug or "auracode"}.jpg',f'{SITE}assets/og/{slug if slug in SL else "auracode"}.jpg')
    t=t.replace('<meta name="twitter:card"','<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card"')
    return t
JS=["Mozgás megállítása","Mozgás indítása","Küldés…","Küldés","Kimásolva","Cím másolása","Ajánlatkérés","Név","Telefon","Érdekel","Most nem sikerült elküldeni. <a>Küldd el e-mailben</a>, a szöveget már beírtuk, vagy hívj:"]
CRM=["Számla","Tel.","Ár","Visszahívni!","csütörtök","10 előtt","Ajánlat","3. verzió, javított","árajánlat kérdés","Határidők","Munkalap","Weboldal és hirdetés","elfogadva","március 12.","kiállítva","Folyamatban","Online foglalás","elküldve","április 2.","később","Ajánlat kint","Ügyfélportál","február 20.","fizetve","Kész","Asztalfoglalás","március 28.","készül","április 15.","Új érdeklődő","Határidő","Felelős"]
SKIP=re.compile(r"^[\s\d.,%+–−|·:/()&;©-]*$"); ATT=("alt","aria-label","placeholder","title","data-b","data-note")
norm=lambda s:html.unescape(s).replace("\u00a0"," ").strip()
need={}
def tr(t,lang,slug):
    D=json.load(open(f"{HERE}/{lang}.json")) if os.path.exists(f"{HERE}/{lang}.json") else {}
    def one(s):
        k=norm(s)
        if not k or SKIP.match(k) or k in KEEP: return s
        need.setdefault(k,slug)
        if k not in D: miss.add((lang,k)); return s
        a=s[:len(s)-len(s.lstrip())]; z=s[len(s.rstrip()):]; return a+html.escape(D[k],quote=False)+z
    def tag(m):
        x=m
        if x.startswith("<meta"):
            if re.search(r'(name="description"|og:title|og:description)',x): x=re.sub(r'content="([^"]*)"',lambda q:'content="'+one(q[1]).replace('"',"&quot;")+'"',x)
            return x
        for a in ATT: x=re.sub(rf'(\s{a}=")([^"]+)(")',lambda q:q[1]+one(q[2]).replace('"',"&quot;")+q[3],x)
        return x
    out=[]
    for p in re.split(r"(<script.*?</script>|<style.*?</style>|<[^>]+>)",t,flags=re.S):
        if p.startswith("<script type=\"application/ld+json\""):
            o=json.loads(re.sub(r"^<script[^>]*>|</script>$","",p))
            def w(v,k=""):
                if isinstance(v,dict): return {a:w(b,a) for a,b in v.items()}
                if isinstance(v,list): return [w(b,k) for b in v]
                if k in("url","item") and isinstance(v,str) and v.startswith(SITE): return SITE+lang+"/"+v[len(SITE):]
                if k in("name","description","text") and isinstance(v,str): return html.unescape(one(v))
                return v
            p=f'<script type="application/ld+json">{json.dumps(w(o),ensure_ascii=False)}</script>'
        elif p.startswith(("<script","<style")): pass
        elif p.startswith("<"): p=tag(p)
        else: p=one(p)
        out.append(p)
    t="".join(out).replace('<html lang="hu">',f'<html lang="{lang}">').replace('content="hu_HU"',f'content="{dict(en="en_GB",de="de_DE")[lang]}"')
    keep=r'(?!adatvedelem|aszf|assets|img|brand)'
    t=re.sub(r'<a ([^>]*?)href="/'+keep+r'([^"]*)"([^>]*)>',lambda m:m[0] if "data-lang" in m[0] else f'<a {m[1]}href="/{lang}/{m[2]}"{m[3]}>',t)
    t=t.replace(f'href="{SITE}{slug}"',f'href="{SITE}{lang}/{slug}"').replace(f'og:url" content="{SITE}{slug}"',f'og:url" content="{SITE}{lang}/{slug}"')
    for k in JS+(CRM if slug=="egyedi-szoftver-crm" else []):
        need.setdefault(k,"js")
        if k not in D: miss.add((lang,k))
    d={k:D[k] for k in JS+(CRM if slug=="egyedi-szoftver-crm" else []) if k in D}
    return t.replace("</head>",f"<script>window.AC_T={json.dumps(d,ensure_ascii=False)}</script>\n</head>",1)
KEEP={"AuraCode","E-mail","info@auracode.hu","Budapest","HU","EN","DE","AI","Anna","elegáns."}-{"elegáns."}|{n for _,_,n,_ in B.W}|{"Minta Anna"}
miss=set(); n=0
for slug in PAGES:
    for lang in ("hu","en","de"):
        if lang!="hu" and slug in HUONLY: continue
        t=conv(slug,lang)
        alt="" if slug in HUONLY else "".join(f'<link rel="alternate" hreflang="{l}" href="{SITE}{"" if l=="hu" else l+"/"}{slug}">' for l in("hu","en","de"))+f'<link rel="alternate" hreflang="x-default" href="{SITE}{slug}">'
        if slug=="404": t=re.sub(r'<link rel="canonical"[^>]*>','<meta name="robots" content="noindex">',t); t=re.sub(r'<script type="application/ld\+json">.*?</script>',"",t)
        if lang!="hu": t=tr(t,lang,slug)
        else: t=t.replace("<head>","<head>"+("" if slug in HUONLY else f"<script>try{{const l=localStorage.getItem('auracode-lang');if(l==='en'||l==='de')location.replace('/'+l+'/{slug}'+location.search+location.hash)}}catch(e){{}}</script>"),1)
        t=t.replace("</head>",alt+"</head>",1).replace("</body>",f'<script type="application/json" id="ck-t">{json.dumps(CK[lang],ensure_ascii=False)}</script><script src="/assets/consent.js?v={ver("consent.js")}" data-ph="/assets/posthog.js" defer></script>\n</body>',1)
        f=f"{DOCS}/{'' if lang=='hu' else lang+'/'}{slug or 'index'}.html"; os.makedirs(os.path.dirname(f),exist_ok=True); open(f,"w").write(t); n+=1
ix=[("","1.0"),*[(s,"0.9") for s in SL],("kapcsolat","0.7"),("gyik","0.6"),("adatvedelem","0.3"),("aszf","0.3")]; import datetime
day=datetime.date.today().isoformat(); sm='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
for s,p in ix:
    for l in ("hu","en","de"):
        if l!="hu" and s in HUONLY: continue
        sm+=f"  <url><loc>{SITE}{'' if l=='hu' else l+'/'}{s}</loc><lastmod>{day}</lastmod><priority>{p}</priority></url>\n"
open(DOCS+"/sitemap.xml","w").write(sm+"</urlset>\n")
json.dump(need,open("/tmp/need.json","w"),ensure_ascii=False,indent=0)
print(n,"pages; untranslated:",len(miss))
