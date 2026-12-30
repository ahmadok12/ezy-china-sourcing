#!/usr/bin/env python3
"""Builds dist/ from src/. Run: python3 build.py   (no dependencies)"""
import json,re,html,shutil,pathlib,datetime,hashlib,sys
sys.path.insert(0,str(pathlib.Path(__file__).parent)); from markets import MARKETS,CHECKED,HUB; import arabic as AR; from arabic_products import PRODUCTS as ARPROJ; from arabic_categories import CATEGORIES as ARCAT; from arabic_products2 import PRODUCT as ARPD, PROJECT; ARPROJ={**ARPROJ,**PROJECT}; from arabic_guides import GUIDES as ARG, TABLE as ART, ORDER as ARO; from arabic_categories2 import MORE; ARCAT={**ARCAT,**MORE}; ARPR={**ARPROJ,**ARCAT,**ARPD}
BRAND="Ezy China Sourcing"; SHORT="Ezy China"          # working name: change here
DOMAIN="https://www.ezychinasourcing.online"    # the address visitors end on (the bare domain forwards to www). Change it here if the site moves, then rebuild
PHONE="+92 303 9447337"; WA="923039447337"; EMAIL="ezychinasourcing@gmail.com"
OFFICES=[("CN","Guangzhou office","Room 101, No. 288 Hedong Road, Liwan District, Guangzhou","Guangzhou","Guangdong"),
("CN","Yiwu office","Yijia Shandong Street, Choucheng Street, Yiwu City, Jinhua City, Zhejiang Province","Yiwu","Zhejiang"),
("PK","Lahore office","Office No. LG 08, Big City Plaza, Main Boulevard Gulberg III, Lahore","Lahore","Punjab")]
ROOT=pathlib.Path(__file__).parent; SRC=ROOT/'src'; D=ROOT.parent if ROOT.name=='source' else ROOT/'dist'; D.mkdir(exist_ok=True)   # in the repo the site is written to the root
NAV=[("For wholesalers",[("wholesalers","All wholesale categories"),("wholesale-household-goods","Household goods"),("wholesale-bags-luggage","Bags and luggage"),("wholesale-stationery","Stationery"),("wholesale-fashion-jewelry","Fashion jewelry"),("wholesale-led-lighting","LED lighting"),("wholesale-hardware-tools","Hardware and tools"),("wholesale-clothing-textiles","Clothing and textiles"),("wholesale-seasonal-decor","Seasonal decor")]),
("For ecommerce sellers",[("ecommerce-sellers","All ecommerce categories"),("ecommerce-smart-gadgets","Smart gadgets"),("ecommerce-beauty-products","Beauty products"),("ecommerce-drinkware","Drinkware"),("ecommerce-fitness-wellness","Fitness and wellness"),("ecommerce-home-living","Home and living"),("ecommerce-pet-supplies","Pet supplies"),("ecommerce-baby-products","Baby products"),("ecommerce-outdoor-camping","Outdoor and camping")]),
("Complete projects",[("gym-equipment","Complete gym equipment"),("commercial-kitchen-equipment","Complete kitchen equipment"),("medical-supplies","Complete medical supplies"),("hotel-furniture-supplies","Hotels and guest rooms"),("cafe-bakery-equipment","Coffee shops and bakeries"),("supermarket-retail-fixtures","Supermarkets and retail stores"),("salon-spa-equipment","Salons and spas"),("office-furniture","Offices and workspaces"),("indoor-playground-equipment","Indoor playgrounds"),("prefab-container-homes","Prefab container homes")]),
("By product",[("electronics","Consumer electronics"),("mobile-accessories","Mobile accessories"),("electronic-components","Electronic components"),("kitchenware","Kitchenware"),("home-decor","Home decor"),("toys","Toys")])]
e=html.escape
def logo(up=''): return f'<img src="{up}logo-on-dark.svg" width="300" height="96" alt="{BRAND}">'   # full logo for dark backgrounds, in static/
def links(items,cur): return ''.join(f'<a href="{s}.html"{" aria-current=page" if s==cur else ""}>{t}</a>' for s,t in items)
CATS={'p':[("hotel-furniture-supplies","site-hotel","Beds, casegoods, linen, bath","80%"),("cafe-bakery-equipment","site-cafe","Espresso, ovens, displays","80%"),("supermarket-retail-fixtures","site-retail","Shelving, chillers, checkouts","80%"),("salon-spa-equipment","site-salon","Chairs, wash units, beds","80%"),("office-furniture","site-office","Desks, chairs, pods","80%"),("indoor-playground-equipment","site-playground","Soft play, slides, trampolines","80%")],'w':[("wholesale-household-goods","hero-household","Storage, cleaning, bathroom","22%"),("wholesale-bags-luggage","hero-bags","Suitcases, backpacks, totes","72%"),("wholesale-stationery","hero-stationery","Notebooks, pens, art sets","42%"),("wholesale-fashion-jewelry","hero-jewelry","Earrings, chains, hair clips","88%"),("wholesale-led-lighting","hero-led","Strips, bulbs, panels, solar","92%"),("wholesale-hardware-tools","hero-tools","Tool sets, drills, locks","72%"),("wholesale-clothing-textiles","hero-clothing","Blanks, socks, scarves","60%"),("wholesale-seasonal-decor","hero-seasonal","Christmas, Halloween, Ramadan","60%")],
'e':[("ecommerce-smart-gadgets","hero-gadgets","Smartwatches, power banks","56%"),("ecommerce-beauty-products","hero-beauty","Press on nails, hair oil","20%"),("ecommerce-drinkware","hero-drinkware","Tumblers, bottles, blenders","88%"),("ecommerce-fitness-wellness","hero-fitness","Massage guns, yoga, recovery","24%"),("ecommerce-home-living","hero-homeliving","Candles, plants, lighting","90%"),("ecommerce-pet-supplies","hero-pet","Harnesses, beds, toys","30%"),("ecommerce-baby-products","hero-baby","Carriers, monitors, swings","96%"),("ecommerce-outdoor-camping","hero-outdoor","Sleeping bags, power stations","92%")]}
TITLES={s:t for _,g in NAV for s,t in g}
MK=lambda k: f'china-sourcing-agent-{k}'
MENU_IMG={**{s:h for k in 'wep' for s,h,_,_ in CATS[k]},'gym-equipment':'site-gym','commercial-kitchen-equipment':'site-kitchen','medical-supplies':'site-medical','prefab-container-homes':'hero-prefab','electronics':'hero-electronics','mobile-accessories':'hero-accessories','electronic-components':'hero-components','kitchenware':'hero-kitchenware','home-decor':'hero-decor','toys':'hero-toys'}
MENU_TXT={**{s:t for k in 'wep' for s,_,t,_ in CATS[k]},'gym-equipment':'Racks, cardio, dumbbells, flooring','commercial-kitchen-equipment':'Cooking line, ovens, cold storage','medical-supplies':'Beds, monitors, disposables','prefab-container-homes':'Cabins, resorts, site offices','electronics':'Audio, wearables, smart home','mobile-accessories':'Cases, chargers, cables, stands','electronic-components':'Chips, connectors, PCB assembly','kitchenware':'Cookware, knives, tableware','home-decor':'Vases, mirrors, lamps, stools','toys':'Wooden, plush, building, RC'}
def pic(n,w=144,h=144):
    (D/'img'/'menu').mkdir(parents=True,exist_ok=True); shutil.copy(ROOT/'photos'/'menu'/f'{n}.webp',D/'img'/'menu'/f'{n}.webp')
    return f'<img data-src="img/menu/{n}.webp" width="{w}" height="{h}" alt="">'
def feat(n,h,t,u,b): return f'<a class="mf" href="{u}">{pic("f-"+n,600,480)}<span><b>{h}</b><small>{t}</small><em>{b}</em></span></a>'
def mi(s,cur): return f'<a class="mt" href="{s}.html"{" aria-current=page" if s==cur else ""}>{pic(MENU_IMG[s])}<span><b>{MENU_LABEL.get(s,TITLES[s])}</b><small>{MENU_TXT[s]}</small></span></a>'
MENU_LABEL={'gym-equipment':'Gyms','commercial-kitchen-equipment':'Commercial kitchens','medical-supplies':'Clinics and hospitals'}
STAGES=[('Brief','You send a link, photo or list'),('Shortlist','Factories compared and checked'),('Sample','Reviewed, then sent to you'),('Production','Contract, deposit, progress photos'),('Inspection','Checked before you pay the balance'),('Shipping','Combined and sent with documents')]
TOOLS=[('index.html#cost','Landed cost calculator','Duty and tax for ten countries'),('wholesalers.html#load','Container calculator','See how full it gets'),('gym-equipment.html#plan','Gym planner','Equipment from floor size'),('supermarket-retail-fixtures.html#aisles','Store aisle planner','Shelving from floor size'),('office-furniture.html#people','Office planner','Desks and rooms by headcount'),('medical-supplies.html#docs','Medical document check','Papers your market asks for'),(HUB+'.html','Duty and rules by country','Tax, approval and sailing time'),('how-to-import-from-china.html','Import guide','Nine steps from idea to delivery')]
ARP={'index':'','request-a-quote':'request-a-quote.html',**{f'china-sourcing-agent-{k}':f'china-sourcing-agent-{k}.html' for k in AR.MARKETS},**{s:s+'.html' for s in [*ARPR,*ARG]}}   # English pages that have an Arabic version
def arl(cur): return f'<a lang="ar" hreflang="ar" class="arl" href="ar/{ARP.get(cur,"")}">العربية</a>'
def nav(cur,m={}):
    h='' if cur=='index' else 'index.html'; q='#quote' if cur not in('privacy','404') else 'request-a-quote.html'
    def grid(i,all_): return '<div class="mg">'+''.join(mi(s,cur) for s,_ in NAV[i][1] if s!=all_)+'</div>'
    P=[('w','Wholesale','For wholesalers and distributors',grid(0,'wholesalers')+feat('wholesale','Stock lines by the container','Quantity breaks, mixed loads and repeat orders.','wholesalers.html','All wholesale categories'),[s for s,_ in NAV[0][1]]),
    ('e','Ecommerce','For online sellers',grid(1,'ecommerce-sellers')+feat('ecommerce','Launch a private label','Your logo, packaging and marketplace prep.','ecommerce-sellers.html','All ecommerce categories'),[s for s,_ in NAV[1][1]]),
    ('p','Projects','Complete equipment for one opening',grid(2,'')+feat('projects','Opening something?','One plan, one inspection and one delivery for the whole site.',h+'#projects','See complete projects'),[s for s,_ in NAV[2][1]]),
    ('d','Products','Browse by product type',grid(3,'')+feat('products','Not on the list?','Send a photo or link and we will look for the factory.',q,'Ask about a product'),[s for s,_ in NAV[3][1]]),
    ('h','How it works','Six stages, and a document at each one','<div class="m2"><ol class="ms">'+''.join(f'<li><a class="mt" href="{h}#process"><i class="no">{n}</i><span><b>{a}</b><small>{b}</small></span></a></li>' for n,(a,b) in enumerate(STAGES,1))+'</ol><div><p class="lab">Free planning tools</p><div class="ml">'+''.join(f'<a class="mt" href="{u.replace("index.html","") if cur=="index" and u.startswith("index") else u}"><span><b>{a}</b><small>{b}</small></span></a>' for u,a,b in TOOLS)+'</div></div></div>'+feat('how','Why use an agent?','What changes when someone checks the factory for you.',h+'#compare','Compare both ways'),[]),
    ('c','Contact','Two offices in China, one in Pakistan','<div class="m2 mc"><div>'+''.join(f'<a class="mt" href="{e(gmap(a))}" target="_blank" rel="noopener"><i class="ofcc {c.lower()}" aria-hidden="true">{c}</i><span><b>{n}</b><small>{e(a)}</small></span></a>' for c,n,a,_,_ in OFFICES)+f'</div><div><p class="lab">Talk to us</p><div class="ml one"><a class="mt" href="https://wa.me/{WA}" target="_blank" rel="noopener"><span><b>WhatsApp</b><small>{PHONE}</small></span></a><a class="mt" href="tel:+{WA}"><span><b>Call</b><small>{PHONE}</small></span></a><a class="mt" href="mailto:{EMAIL}"><span><b>Email</b><small>{EMAIL}</small></span></a></div></div></div>'+feat('contact','Request a quote','Five short questions, then we start looking.','request-a-quote.html','Start a request'),['request-a-quote'])]
    li=''.join(f'<li><button class="mm{" cur" if cur in a else ""}" type="button" aria-expanded="false" aria-controls="m-{k}">{t}<i></i></button><div class="mega" id="m-{k}"><p class="mh">{d}</p><div class="mw">{b}</div></div></li>' for k,t,d,b,a in P)
    return f'''<a class="skip" href="#main">Skip to content</a>
<nav class="nav" aria-label="Main"><a class="brand" href="index.html" aria-label="{BRAND} home">{logo()}</a><ul class="mbar" id="mbar">{li}<li class="lg">{arl(cur)}</li></ul><a class="btn" href="{q}">Get a quote</a><button class="burger" type="button" aria-expanded="false" aria-controls="mbar" aria-label="Menu"></button></nav>'''
import urllib.parse
def gmap(a): return 'https://www.google.com/maps/search/?api=1&query='+urllib.parse.quote(a)
def offices(_=None): return '<ul class="ofl">'+''.join(f'<li><i class="ofcc {c.lower()}" aria-hidden="true">{c}</i><div><h3>{n}</h3><p>{e(a)}</p><a href="{e(gmap(a))}" target="_blank" rel="noopener">View on Google Maps<span class="vh">, {n}</span></a></div></li>' for c,n,a,_,_ in OFFICES)+'</ul>'
def reach(_=None): return f'<div class="rch"><a href="https://wa.me/{WA}" target="_blank" rel="noopener"><b>WhatsApp</b>{PHONE}</a><a href="tel:+{WA}"><b>Call</b>{PHONE}</a><a href="mailto:{EMAIL}"><b>Email</b>{EMAIL}</a></div>'
def foot(cur):
    return f'''<footer class="foot"><div class="wrap"><div class="g"><div><a class="brand" href="index.html" style="display:flex">{logo()}</a><p style="margin-top:14px;max-width:34ch">China sourcing agent for wholesalers, ecommerce sellers and complete equipment projects.</p></div>{''.join(f'<div><p class="lab">{t}</p>{links(i,cur)}</div>' for t,i in NAV)}</div><div class="fo"><div><p class="lab">Contact</p><a href="https://wa.me/{WA}" target="_blank" rel="noopener">WhatsApp {PHONE}</a><a href="mailto:{EMAIL}">{EMAIL}</a></div>{''.join(f'<div><p class="lab">{n}</p><a href="{e(gmap(a))}" target="_blank" rel="noopener">{e(a)}</a></div>' for _,n,a,_,_ in OFFICES)}</div><div class="fm"><p class="lab">Import guides by country</p><div>{''.join(f'<a href="{MK(k)}.html"{" aria-current=page" if MK(k)==cur else ""}>China to {v["short"]}</a>' for k,v in MARKETS.items())}<a href="{HUB}.html">All countries</a></div></div><div class="b"><span>© {datetime.date.today().year} {BRAND}</span><span>{arl(cur)} &nbsp; <a href="about.html">About us</a> &nbsp; <a href="how-to-import-from-china.html">How to import from China</a> &nbsp; <a href="request-a-quote.html">Request a quote</a> &nbsp; <a href="privacy.html">Privacy</a></span></div></div></footer>'''
def form(topic,ph,btn='Get my quote'):
    return f'''<form class="q" data-topic="{e(topic)}" novalidate><label>What do you want to source?<textarea id="need" name="need" placeholder="{e(ph)}" required></textarea></label>
<label class="hf">Name<input id="name" name="name" autocomplete="name" required></label><label class="hf">Email or WhatsApp<input id="contact" name="contact" autocomplete="email" required></label>
<label class="hf">Destination country<input id="dest" name="dest" autocomplete="country-name" required></label><label class="hf">Quantity or budget (optional)<input id="vol" name="vol"></label>
<button class="btn" data-t="{e(btn)}">{e(btn)}</button><p class="fine">Links, photos and target prices all help. Your details are only used to answer this request.</p></form>'''
def faq(f): return '<div class="faq">'+''.join(f'<details{" open" if i==0 else ""}><summary>{e(q)}</summary><p>{e(a)}</p></details>' for i,(q,a) in enumerate(f))+'</div>'
# Text for the orange pointer lines: x%, y% of the line end, side (""=left end, R=right end, C=centred), label
LABELS={'hero-home':[(60.8,16.5,'','Seal checked'),(59.5,54,'','Cartons counted'),(90.5,83.3,'R','Loaded to plan')],
'hero-wholesale':[(65,10.6,'','Racked stock'),(59.4,47.5,'','Stretch wrapped'),(57.8,75.6,'','Export pallet')],
'hero-ecommerce':[(48.4,59.5,'C','Your product'),(66.5,68,'C','Your box'),(92,62.5,'C','Your label')],
'hero-household':[(52,6.3,'R','Lid clip checked'),(62,64,'R','Spinner tested')],
'hero-bags':[(64,21,'R','Handle load tested'),(38.2,87.5,'','Wheels rolled'),(90.8,73,'R','Zips cycled')],
'hero-jewelry':[(97.5,10.4,'R','Secure post'),(93,56,'R','Clasp tested')],
'hero-tools':[(80,16.2,'R','Chuck grip'),(52.3,41.5,'S','Socket hardness'),(73.8,59.8,'C','Forged head')],
'hero-clothing':[(98,14,'R','Seam strength'),(95,66,'R','Cuff rib'),(74,70,'R','Woven label')],
'cloth-left':[(41,36.5,'C','Folded to spec')],
'hero-gadgets':[(61.5,35.7,'R','Firmware checked'),(71,85,'R','Real capacity')],
'hero-drinkware':[(62,32.8,'','Lid seal'),(65.5,53,'','Engraved logo'),(65.5,82,'','Steel base')],
'hero-fitness':[(40,40,'R','Noise measured'),(53,70,'R','Grip tested wet')],
'hero-pet':[(19.5,33.5,'','Leash ring'),(19.7,47.4,'','Soft lining'),(51.5,59,'R','Buckle pull tested')],
'hero-outdoor':[(69,39,'R','Rated output'),(82.5,70.5,'R','Two way zip')],
'hero-gym':[(94,22,'R','Numbered uprights'),(98.8,40.3,'R','Barbell sleeve'),(91,66,'R','Safety arms')],
'hero-kitchen':[(47.5,13,'','Extraction'),(57.5,48,'','Gas type confirmed'),(46,79,'','Oven door')],
'hero-medical':[(77.5,43,'C','Rail lock'),(75,86,'R','Brake tested')],
'hero-prefab':[(57.7,22,'','Glazing'),(91.8,27,'R','Cladding'),(42.5,53,'','Corner post'),(70,79,'C','Unit length'),(93,50,'C','Unit height')],
'hero-electronics':[(92,34.5,'R','Hinge cycled'),(50.7,65,'','Cushion foam')],
'hero-components':[(51.5,19,'','Date code read'),(68.5,57,'','Pin alignment'),(80,72,'','Plating checked')],
'hero-kitchenware':[(55,53,'R','Lid fit'),(50,68.7,'R','Enamel thickness')],
'hero-toys':[(40,36,'R','Rounded post'),(56,87,'R','Smooth edges')]}
# Pointer lines drawn in code: anchor x,y then bend x,y then end x,y, side, label
LINES={
'site-gym':[(49,30,51.5,15.5,60,15.5,'R','Cable station'),(76.5,35,74,24,66,24,'','Cardio row'),(81.5,54,79,63,70.5,63,'','Power rack')],
'site-kitchen':[(61,23.6,63,14,73,14,'R','Extraction hood'),(88,34,85.5,24,77,24,'','Deck ovens'),(77.5,47,75,57,67,57,'','Rack oven'),(50,37.5,47.5,27,39,27,'','Combi oven'),(65.6,64,68,74,76,74,'R','Prep table')],
'site-medical':[(64,19,61.5,12,51.5,12,'','Operating light'),(68.5,42,66,52,56.5,52,'','Ultrasound'),(83,44,85.5,34,93,34,'R','Crash cart'),(25.8,33,28,20,38.5,20,'R','Patient monitor'),(40.6,58,43,68,52,68,'R','Hospital bed')],
'site-hotel':[(58,22,55.5,13,47.5,13,'','Wardrobe'),(64,43,66.5,33,73.5,33,'R','Minibar'),(86.7,44.5,84,55,71.5,55,'','Housekeeping cart'),(51.5,51.5,49,62,41,62,'','King bed'),(81,75,78.5,68,67.5,68,'','Desk and chair')],
'site-cafe':[(80.5,41.7,83,30,95,30,'R','Espresso machine'),(47,52.8,49.5,42,60,42,'R','Pastry display'),(45.3,37.5,47.8,26,55.5,26,'R','Deck oven'),(85.5,67,83,76,74,76,'','Ice machine')],
'site-salon':[(38,30.5,40.5,20,51,20,'R','Backlit mirrors'),(64,39,66.5,28,75,28,'R','Wash units'),(77.3,36,79.8,50,90,50,'R','Treatment bed'),(43.7,66.7,46.2,56,55.5,56,'R','Styling chair'),(90,33,87.5,20,77,20,'','Pedicure chair')],
'site-retail':[(36,41.6,38.5,30,50,30,'R','Gondola shelving'),(75,36,72.5,24,61,24,'','Multideck chiller'),(62.5,44,60,57,49.5,57,'','Produce stand'),(90.6,39,88,28,77.5,28,'','Glass door freezer'),(87.5,62.5,85,52,73.5,52,'','Checkout counter')],
'site-office':[(61,40,58.5,29,50,29,'','Phone pods'),(53,64,50.5,54,42,54,'','Mesh chairs'),(77.3,39,79.8,27,86.5,27,'R','Lockers'),(73.4,72,76,84,85.5,84,'R','Standing desk')],
'site-playground':[(40,26,37.5,16,29,16,'','Tube slide'),(78,41.7,80.5,29,89,29,'R','Wave slide'),(80,58,82.5,68,90,68,'R','Ball pit'),(45,61,42.5,72,32.5,72,'','Trampolines')]}
# A whole room photo replaces the single product photo as soon as it is in photos/
SWAP={'hero-gym':'site-gym','hero-kitchen':'site-kitchen','hero-medical':'site-medical'}
PX={'hero-household':.12,'hero-toys':.05,'hero-kitchenware':.05,'hero-fitness':.1,'hero-pet':.12,'hero-beauty':.1,'hero-stationery':.3,'hero-jewelry':1,'hero-clothing':1,'cloth-left':.7}
SLOTS={}; CUR=['']
def photo(slot,alt,brand='',ar='1',cls='',eager=False,labels=True):
    """Photo slot. Uses photos/<slot>.jpg|png|webp when it exists, otherwise a labelled placeholder."""
    if any((ROOT/'photos').glob(SWAP.get(slot,'-')+'.*')): slot=SWAP[slot]
    SLOTS.setdefault(slot,dict(alt=alt,brand=brand,ar=ar,pages=[])); SLOTS[slot]['pages'].append(CUR[0]) if CUR[0] not in SLOTS[slot]['pages'] else None
    src=next((x for x in (ROOT/'photos').glob(slot+'.*') if x.suffix.lower() in('.jpg','.jpeg','.png','.webp')),None)
    if src:
        out=D/'img'; out.mkdir(exist_ok=True); w=h=None; name=f'{slot}.webp'
        try:
            from PIL import Image,ImageOps
            im=ImageOps.exif_transpose(Image.open(src)).convert('RGB'); im.thumbnail((1800,1800)); w,h=im.size; im.save(out/name,quality=84); ss=f' width="{w}" height="{h}"'
            if w>900: im.thumbnail((800,800)); im.save(out/f'{slot}-s.webp',quality=80); ss=f' srcset="img/{slot}-s.webp 800w, img/{name} {w}w" sizes="(max-width:900px) 100vw, 50vw"'+ss
        except ImportError: name=slot+src.suffix.lower(); shutil.copy(src,out/name); ss=''
        inner=f'<img src="img/{name}"{ss} alt="{e(alt)}" {"fetchpriority=high" if eager else "loading=lazy decoding=async"}>'
        LB=[(q[4],q[5],q[6],q[7]) for q in LINES.get(slot,[])] or LABELS.get(slot)
        if labels and LB:
            sa=(w/h) if w else 1.777
            inner=f'<div class="stage" style="--sa:{sa:.4f};--px:{PX.get(slot,.85)}">{inner}'+''.join(f'<span class="lb glass {d}" style="--x:{x}%;--y:{y}%">{e(t)}</span>' for x,y,d,t in LB)+''.join(f'<svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M{q[0]} {q[1]}L{q[2]} {q[3]}L{q[4]} {q[5]}"/></svg><i class="an" style="left:{q[0]}%;top:{q[1]}%"></i>' for q in LINES.get(slot,[]))+'</div>'; cls+=' hs'
    else: inner=f'<span class="wm" aria-hidden="true">{e(brand)}</span><figcaption><b>Photo</b> {e(alt)}</figcaption>'
    return f'<figure class="ph {cls}{"" if src else " empty"}" style="--ar:{ar}" data-slot="{slot}">{inner}</figure>'
def ph(m):
    a=(m.group(1).split('|')+['']*6)[:6]; return photo(a[0],a[1],a[2],a[3] or '1',a[4],a[5]=='eager')
def items(m,slug):
    out=''
    for i,x in enumerate(m['items'],1):
        n,b,t=x[:3]; vol=x[3] if len(x)>3 else ''
        out+=f'<li>{photo(f"{slug}-{i}",n,b)}<div class="tx"><span class="bd">{e(b)}</span><h3>{e(n)}</h3><p>{e(t)}</p>{f"<span class=vol>{e(vol)}</span>" if vol else ""}</div></li>'
    return f'<ol class="items">{out}</ol><p class="fine demo">Brand names are demo labels that show where your own brand would go.</p>'
OGD={}
def ogimg(slug,m):
    """Share picture: a 1200 x 630 JPG cut from the page's top photo. WhatsApp and LinkedIn read JPG more reliably than WebP."""
    h=m.get('heroslot') or (m.get('hero') or {}).get('slot') or 'hero-home'; h=SWAP[h] if h in SWAP and srcs(SWAP[h]) else h
    if h not in OGD:
        from PIL import Image,ImageOps
        (D/'img'/'og').mkdir(parents=True,exist_ok=True)
        ImageOps.fit(ImageOps.exif_transpose(Image.open(next((ROOT/'photos').glob(h+'.*')))).convert('RGB'),(1200,630)).save(D/'img'/'og'/f'{h}.jpg',quality=80,optimize=True,progressive=True); OGD[h]=f'{DOMAIN}/img/og/{h}.jpg'
    alt=e((m.get('hero') or {}).get('alt') or m['title']); u=OGD[h]
    return f'<meta property="og:image" content="{u}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{alt}"><meta name="twitter:image" content="{u}">'
def CR(m): return '<a href="index.html">Home</a> / '+(f"""<a href="{m['parent']}.html">{TITLES2[m['parent']]}</a> / """ if m.get('parent') else '')+e(m.get('crumb',''))
TITLES2={'wholesalers':'Wholesalers','ecommerce-sellers':'Ecommerce sellers',HUB:'Countries we ship to'}
def srcs(slot):
    f=next((x for x in (ROOT/'photos').glob(slot+'.*')),None); return bool(f)
def stage(slot,alt,brand,tags,cls,eager=True): return photo(slot,alt,brand,'1.78',cls,eager).replace('50vw','100vw')
def panel(p,row=False): return f'<ul class="pn glass{" rw" if row else ""}">'+''.join(f'<li><b>{e(b)}</b><span>{e(t)}</span></li>' for b,t in p)+'</ul>' if p else ''
def hero(h,crumb):
    """h: slot, alt, brand, layout (side strip low card frame), mod, kw, h1, lead, cta, cta2, panel, tags, extra"""
    L=h.get('layout','side'); h1=f'<h1><span class="kw">{e(h["kw"])}</span>{e(h["h1"])}</h1>' if h.get('kw') else f'<h1>{e(h["h1"])}</h1>'
    ct=''.join(f'<a class="btn{" ghost" if i else ""}" href="{u}">{e(t)}</a>' for i,(u,t) in enumerate(h.get('cta',[]))); ct=f'<div class="row">{ct}</div>' if ct else ''
    lead=f'<p class="lead">{e(h["lead"])}</p>'; tags=h.get('tags',[]); ex=h.get('extra','')
    if L=='frame': return f'<section class="frame {h.get("mod","")}"><div class="wrap"><div class="hd2"><div>{crumb}{h1}</div><div>{lead}{ct}</div></div><div class="bx">{stage(h["slot"],h["alt"],h["brand"],tags,"")}{panel(h.get("panel"),True)}</div></div></section>'
    ph=stage(h['slot'],h['alt'],h['brand'],tags,'full'); mo=f' style="--mo:{h["mo"]}"' if h.get('mo') else ''
    row=L in('strip','low'); pn=panel(h.get('panel'),row)
    return f'<section class="hero {L} {h.get("mod","")}"{mo}>{ph}<div class="wrap" style="{"margin-block:auto" if L=="strip" else ""}"><div class="col{" glass" if L=="card" else ""}">{crumb}{h1}{lead}{ex}{ct}{"" if row else pn}</div></div>{f"<div class=wrap>{pn}</div>" if row else ""}</section>'
BARNOTE='Estimated monthly Google searches, from the 2026 trending products list published by Hostinger. Check demand in your own country before you order.'
def bars(b):
    mx=max([v for _,v in b] or [1]); return '<div class="bars">'+''.join(f'<div>{e(n)}<span><i style="--w:{v/mx*100:.0f}%"></i>{v:,}</span></div>' for n,v in b)+'</div><p class="fine" style="margin-top:16px">'+BARNOTE+'</p>'
def thumb(slot,alt):
    # photos/cards/<slot>-card.webp: thumbnail copies without the orange lines
    f=ROOT/'photos'/'cards'/f'{slot}-card.webp'
    if not f.exists(): return photo(slot,alt,'',labels=False)
    (D/'img').mkdir(exist_ok=True); shutil.copy(f,D/'img'/f.name)
    return f'<figure class="ph"><img src="img/{f.name}" width="660" height="804" alt="{e(alt)}" loading="lazy"></figure>'
def cards(m): return '<div class="dir">'+''.join(f'<a href="{s}.html" style="--op:{op}">{thumb(h,TITLES[s])}<span class="glass"><b>{TITLES[s]}</b><small>{t}</small></span></a>' for s,h,t,op in CATS[m.group(1)])+'</div>'
DOCKNAME={'ecommerce-smart-gadgets':'Gadgets','ecommerce-beauty-products':'Beauty','ecommerce-fitness-wellness':'Fitness','ecommerce-home-living':'Home','ecommerce-pet-supplies':'Pets','ecommerce-baby-products':'Baby','ecommerce-outdoor-camping':'Outdoor','wholesale-household-goods':'Household','wholesale-bags-luggage':'Bags','wholesale-fashion-jewelry':'Jewelry','wholesale-hardware-tools':'Tools','wholesale-clothing-textiles':'Clothing','wholesale-seasonal-decor':'Seasonal'}   # shorter names under the icons
def model(s,up=''): return f'<i><img src="{up}dock/{s}.webp" width="224" height="224" alt="" loading="lazy" draggable="false"></i>'   # 3D product, rendered by source/dock3d
def catcard(s,h,name,t): return f'<a class="cz-c" href="{s}.html" draggable="false">{thumb(h,name)}<span><b>{name}</b><small>{t}</small></span></a>'
def catrow(m): return ''.join(catcard(s,h,TITLES[s],t) for s,h,t,op in CATS[m.group(1)])   # homepage: pictures of one group
def catdock(m): return ''.join(f'<li><a href="{s}.html">{model(s)}<b>{DOCKNAME.get(s,TITLES[s])}</b></a></li>' for s,*_ in CATS[m.group(1)])   # and the dock below them
def picks(_=None): return ''.join(catcard(s,MENU_IMG[s],TITLES[s],MENU_TXT[s]) for s in('electronics','mobile-accessories','kitchenware','home-decor','toys','electronic-components','medical-supplies'))
def step(m):
    n,alt=m.group(1).split('|')
    return f'<div class="sp">{photo(n,alt,"","1.5")}</div>' if any((ROOT/'photos').glob(n+'.*')) else ''
def related(m): return '<nav class="rel" aria-label="Related categories">'+''.join(f'<a href="{s}.html">{TITLES[s]}</a>' for s in m.get('related',[]))+'</nav>'
def markets(_=None): return '<nav class="mk-list" aria-label="Import guides by country">'+''.join(f'<a href="{MK(k)}.html"><b>{e(v["name"])}</b><span>{e(v["row"][1])}</span></a>' for k,v in MARKETS.items() if MK(k)!=CUR[0])+'</nav>'
def markettable(_=None): return '<table class="stack"><thead><tr><th>Country</th><th>Customs duty</th><th>Import tax</th><th>Product approval</th><th>Trade agreement with China</th><th>Sea freight, port to port</th></tr></thead><tbody>'+''.join(f'<tr><td><a href="{MK(k)}.html">{e(v["name"])}</a></td>'+''.join(f'<td>{e(x)}</td>' for x in v['row'])+f'<td>{e(v["ports"][0][1])}, {e(v["ports"][0][0])}</td></tr>' for k,v in MARKETS.items())+'</tbody></table>'
def tbl(head,rows): return '<table class="stack"><thead><tr>'+''.join(f'<th>{e(h)}</th>' for h in head)+'</tr></thead><tbody>'+''.join('<tr>'+''.join(f'<td>{e(c)}</td>' for c in r)+'</tr>' for r in rows)+'</tbody></table>'
def calc(v):
    c=v['calc']; vat=f'<label>{"Country of import"}<select id="lcv">'+''.join(f'<option value="{r}">{n}, {r}%</option>' for n,r in c['vats'])+'</select></label>' if c.get('vats') else ''
    us='<label>Section 301 list<select id="lcs"><option value="25">Lists 1 to 3, 25%</option><option value="7.5">List 4A, 7.5%</option><option value="0">Not on a list</option></select></label>' if c.get('us') else ''
    return f"""<section class="mk-calc pad" id="cost"><div class="wrap"><h2>Work out your landed cost</h2><p class="lead" style="margin-top:16px">A quick estimate for {e(v['the'])}. Put in the duty rate for your own tariff code.</p><div class="g" id="lc" data-c='{json.dumps({k:x for k,x in c.items() if k!='vats'},ensure_ascii=False)}' data-n="{e(v['name'])}"><div class="f"><label>Value of goods, {e(c['cur'].strip())}<input id="lcg" type="number" min="0" inputmode="decimal" value="10000"></label><label>Freight and insurance, {e(c['cur'].strip())}<input id="lcf" type="number" min="0" inputmode="decimal" value="1800"></label><label>{'Normal duty' if us else 'Customs duty'} rate, %<input id="lcr" type="number" min="0" step=".1" inputmode="decimal" value="{c['rate']}"></label>{us}{vat}</div><div class="o" aria-live="polite"><dl id="lcd"></dl><button class="btn" type="button" id="lcb">Get a real quote</button></div></div><p class="fine" style="margin-top:20px">Estimate only. It leaves out broker and port fees, anti-dumping duty and other product specific charges.</p></div></section>"""
HOMECOST={'pakistan':(3000000,540000),'nigeria':(15000000,2700000),'uae':(36000,6500),'saudi-arabia':(36000,6500),'south-africa':(180000,32000)}   # example goods and freight, in local money. Others start at 10,000 and 1,800
def homecost(first='pakistan'):
    """Homepage cost tool: the country page calculators in one, with a country list. Rates come from markets.py."""
    A={k:dict({x:y for x,y in v['calc'].items()},n=v['name'],the=v['the'],note=v['note'],u=MK(k)+'.html',ex=HOMECOST.get(k,(10000,1800))) for k,v in MARKETS.items()}; v=A[first]; c=v['cur'].strip()
    op=''.join(f'<option value="{k}"{" selected" if k==first else ""}>{e(x["n"])}</option>' for k,x in A.items()); vat=''.join(f'<option value="{r}">{n}, {r}%</option>' for x in A.values() for n,r in x.get('vats',[]))
    return f"""<section class="mk-calc pad" id="cost"><div class="wrap"><h2>What will it cost to land?</h2><p class="lead" style="margin-top:16px">The factory price is only the first number. Pick your country, then add freight, duty and tax.</p><div class="g" id="lc" data-all='{e(json.dumps(A,ensure_ascii=False))}'><div class="f"><label>Where the goods arrive<select id="lcc" autocomplete="off">{op}</select></label><label><span>Value of goods, <span data-cur>{e(c)}</span></span><input id="lcg" type="number" min="0" inputmode="decimal" value="{v['ex'][0]}"></label><label><span>Freight and insurance, <span data-cur>{e(c)}</span></span><input id="lcf" type="number" min="0" inputmode="decimal" value="{v['ex'][1]}"></label><label>Customs duty rate for your product, %<input id="lcr" type="number" min="0" step=".1" inputmode="decimal" value="{v['rate']}"></label><label hidden>Section 301 list<select id="lcs"><option value="25">Lists 1 to 3, 25%</option><option value="7.5">List 4A, 7.5%</option><option value="0">Not on a list</option></select></label><label hidden>Country of import<select id="lcv">{vat}</select></label></div><div class="o" aria-live="polite"><dl id="lcd"></dl><div class="row"><button class="btn" type="button" id="lcb">Get a real quote</button><a class="tl" id="lcu" href="{v['u']}">Rules for {e(v['the'])}</a></div></div></div><p class="fine" style="margin-top:28px"><span id="lcn">{e(v['note'])}</span> The figures shown are examples and this is an estimate only. It leaves out broker and port fees, anti-dumping duty and other product specific charges. Rates checked on {CHECKED}.</p></div></section>"""
def agentsec(v,steps,links): return f"""<section class="pad" style="background:#fff;--bg:#fff;--ink:#18181B;--mut:#52525B;--line:rgba(24,24,27,.14);color:#18181B" id="agent"><div class="wrap mk-two"><div><h2>{v['agent'][0]}</h2></div><div><p class="mk-a">{v['agent'][1]}</p>{steps}<p style="margin-top:26px">{links}</p></div></div></section>""" if v.get('agent') else ''
def mainqa(v): return ([list(v['agent'][:2])] if v.get('agent') else [])+[[v['q'],v['a']]] if v else []
def exrows(en):
    """Worked example in the page text, with the same sums as landed.js, so it is readable without the calculator."""
    c=en['calc']; G,F=en['example']; assert c['base']=='cif' and not c.get('uplift'); d=(G+F)*c['rate']/100; t=(G+F+d)*c['tax']/100; f=lambda x:c['cur']+f'{int(x+.5):,}'
    return [f(G),f(F),f(d),f(t),f(G+F+d+t)],c['rate'],c['tax']
def market(k,v):
    """Front matter and body of one country page."""
    like=json.loads((SRC/'pages'/f"{v['like']}.html").read_text().split('\n---\n',1)[0]); h={x:y for x,y in like['hero'].items() if x not in('extra','cta2')}
    h.update(kw=f"China sourcing agent for {v['short']}"+(' importers' if k in('usa','uk','uae') else '') if k!='pakistan' else 'China sourcing agent in Pakistan',h1=v['h1'],lead=v['lead'],cta=[['#quote','Get a quote'],['#cost','Work out the cost']],panel=v['panel'])
    m=dict(title=v['title'],desc=v['desc'],crumb=v['name'],parent=HUB,service=f"China product sourcing and shipping to {v['the']}",area=v['name'],hero=h,faq=v['faq'],related=v['related'],cls=like.get('cls',''),theme=like.get('theme','#000000'),market=k)
    steps=''.join(f'<li><h3>{e(a)}</h3><p>{e(t)}</p></li>' for a,t in v['steps'])
    ex=''
    if v.get('example'):
        x,r,tx=exrows(v); ex=f'<h3 style="margin:34px 0 10px">Example: {x[0]} of goods landed in {e(v["the"])}</h3>'+tbl(['Item','Amount'],[('Goods',x[0]),('Freight and insurance',x[1]),(f'Customs duty at {r}%',x[2]),(f'VAT at {tx}%',x[3]),('Landed total',x[4])])+'<p class="fine" style="margin-top:10px">An example with round figures. Your tariff code sets the duty rate, and broker and port fees are extra.</p>'
    ag=agentsec(v,'<ol class="mk-steps">'+''.join(f'<li><h3>{a}</h3><p>{t}</p></li>' for a,t in v['agent'][2])+'</ol>','New to importing? Read <a class="tl" href="how-to-import-from-china.html">how to import from China in nine steps</a>, or <a class="tl" href="about.html">who we are</a>.') if v.get('agent') else ''
    body=f"""{{{{hero}}}}
{ag}<section class="lite pad"><div class="wrap mk-two"><div><h2>{e(v['q'])}</h2></div><div><p class="mk-a">{e(v['a'])}</p>{tbl(['Charge','How it works'],v['costs'])}<p class="mk-n">{e(v['note'])}</p>{ex}</div></div></section>
{calc(v)}
<section class="pad" style="background:#fff;--bg:#fff;--ink:#18181B;--mut:#52525B;--line:rgba(24,24,27,.14);color:#18181B"><div class="wrap mk-two"><h2>Before you order for {e(v['the'])}</h2><ol class="mk-steps">{steps}</ol></div></section>
<section class="lite pad"><div class="wrap"><h2>How long does shipping from China to {e(v['the'])} take?</h2><p class="lead" style="margin:16px 0 28px">Sailing time only. Add production, collection, customs clearance and the last truck.</p>{tbl(['Arriving at','Time','Good to know'],v['ports'])}</div></section>
<section class="pad" style="background:#fff;--bg:#fff;--ink:#18181B;--mut:#52525B;--line:rgba(24,24,27,.14);color:#18181B"><div class="wrap"><h2 style="margin-bottom:26px">Popular starting points</h2>{{{{related}}}}<p style="margin-top:28px">Or browse everything <a class="tl" href="wholesalers.html">for wholesalers</a>, <a class="tl" href="ecommerce-sellers.html">for ecommerce sellers</a> and <a class="tl" href="index.html#projects">for complete projects</a>.</p></div></section>
<section class="lite pad" id="quote"><div class="wrap ask"><div><h2>Tell us what should arrive in {e(v['the'])}</h2><div style="margin-top:32px">{{{{faq}}}}</div></div>{{{{form:Shipping to {v['name']}|Product, quantity, delivery city. A link or photo is enough.}}}}</div></section>
<section class="lite" style="padding:0 0 clamp(56px,7vw,90px)"><div class="wrap"><h2 style="font-size:1.3rem;margin-bottom:12px">Check the rules at the source</h2><ul class="mk-src">{''.join(f'<li><a class="tl" href="{e(u)}" target="_blank" rel="noopener">{e(t)}</a></li>' for t,u in v['links'])}</ul><p class="fine" style="margin-top:14px">Rates and rules on this page were checked on {CHECKED}. They can change without notice. This is general information, so confirm your product with a licensed customs broker.</p><h2 style="font-size:1.3rem;margin:44px 0 16px">Importing somewhere else?</h2>{{{{markets}}}}</div></section>
<script data-page src="landed.js"></script>"""
    return MK(k),m,body
LM=ROOT/'lastmod.json'; MOD=json.loads(LM.read_text()) if LM.exists() else {}; TODAY=datetime.date.today().isoformat()
def modified(slug,text):
    """A page's date moves only when its own text changes, so the sitemap dates stay true."""
    h=hashlib.sha1(text.encode()).hexdigest()[:12]
    if MOD.get(slug,[''])[0]!=h: MOD[slug]=[h,TODAY]
    return MOD[slug][1]
def load():
    for p in sorted((SRC/'pages').glob('*.html')):
        fm,body=p.read_text().replace("Northquay Sourcing",BRAND).split('\n---\n',1); yield p.stem,json.loads(fm),body
    for k,v in MARKETS.items(): yield market(k,v)
def HL(slug):
    en=f"{DOMAIN}/{'' if slug=='index' else slug+'.html'}"; return f'<link rel="alternate" hreflang="en" href="{en}"><link rel="alternate" hreflang="ar" href="{DOMAIN}/ar/{ARP[slug]}"><link rel="alternate" hreflang="x-default" href="{en}">'
pages=[]; DESC={}
for slug,m,body in load():
    mod=modified(slug,json.dumps(m,sort_keys=True)+body); DESC[slug]=(m['title'],m['desc']); url=f"{DOMAIN}/{'' if slug=='index' else slug+'.html'}"
    CUR[0]=slug; body=body.replace('{{homecost}}',homecost() if '{{homecost}}' in body else ''); body=body.replace('{{markets}}',markets()).replace('{{markettable}}',markettable()).replace('{{CHECKED}}',CHECKED); body=re.sub(r'\{\{photo:(.+?)\}\}',ph,body); body=re.sub(r'\{\{step:(.+?)\}\}',step,body); body=body.replace('{{items}}',items(m,slug) if m.get('items') else '').replace('{{related}}',related(m)); crumb=f'<nav class="crumb" aria-label="Breadcrumb">{CR(m)}</nav>'; body=body.replace('{{hero}}',hero(m['hero'],m['hero'].get('pre','') if slug=='index' else crumb) if m.get('hero') else ''); body=re.sub(r'\{\{cards:(.)\}\}',cards,body); body=re.sub(r'\{\{row:(.)\}\}',catrow,body); body=re.sub(r'\{\{dock:(.)\}\}',catdock,body); body=body.replace('{{picks}}',picks() if '{{picks}}' in body else ''); body=body.replace('{{bars}}',bars(m.get('bars',[]))); body=body.replace('{{faq}}',faq(m.get('faq',[])))
    body=re.sub(r'\{\{form:(.+?)\}\}',lambda x:form(*x.group(1).split('|')),body)
    body=body.replace('{{crumb}}',f'<nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / {f"""<a href="{m['parent']}.html">{TITLES2[m['parent']]}</a> / """ if m.get("parent") else ""}{e(m.get("crumb",""))}</nav>').replace('{{BRAND}}',BRAND).replace('{{offices}}',offices()).replace('{{reach}}',reach()).replace('{{EMAIL}}',EMAIL)
    org={"@type":["Organization","ProfessionalService"],"@id":DOMAIN+"/#org","name":BRAND,"alternateName":"Ezy China","url":DOMAIN+"/","logo":{"@type":"ImageObject","url":DOMAIN+"/logo-512.png?v=2","width":512,"height":512},"image":DOMAIN+"/img/og/hero-home.jpg","description":"China sourcing agent for business importers worldwide: factory checks, samples, production follow up, inspection and shipping.","slogan":"Source from China with one team on the ground","areaServed":[{"@type":"Place","name":"Worldwide"}]+[{"@type":"Place" if k=='europe' else "Country","name":v['name']} for k,v in MARKETS.items()],"knowsAbout":["China product sourcing","Factory audits","Quality inspection","Private label manufacturing","Freight consolidation","Import customs documents"],"telephone":"+"+WA,"email":EMAIL,"address":[{"@type":"PostalAddress","streetAddress":a,"addressLocality":l,"addressRegion":rg,"addressCountry":c} for c,_,a,l,rg in OFFICES],"contactPoint":{"@type":"ContactPoint","contactType":"sales","telephone":"+"+WA,"email":EMAIL,"url":DOMAIN+"/request-a-quote.html"}}
    page={"@type":["WebPage",m['type']] if m.get('type')=='AboutPage' else "WebPage","@id":url+"#page","url":url,"name":m['title'],"description":m['desc'],"inLanguage":"en","dateModified":mod,"isPartOf":{"@id":DOMAIN+"/#site"},"publisher":{"@id":DOMAIN+"/#org"}}
    g=[org,{"@type":"WebSite","@id":DOMAIN+"/#site","name":BRAND,"url":DOMAIN+"/","inLanguage":["en","ar"],"publisher":{"@id":DOMAIN+"/#org"}},page]
    if slug!='index' and m.get('crumb'): page["breadcrumb"]={"@id":url+"#crumb"}; g.append({"@type":"BreadcrumbList","@id":url+"#crumb","itemListElement":[{"@type":"ListItem","position":i,"name":n,"item":u} for i,(n,u) in enumerate([("Home",DOMAIN+"/")]+([(TITLES2[m['parent']],f"{DOMAIN}/{m['parent']}.html")] if m.get('parent') else [])+[(m['crumb'],url)],1)]})
    if m.get('service'): page["mainEntity"]={"@id":url+"#service"}; g.append({"@type":"Service","@id":url+"#service","name":m['service'],"serviceType":"China product sourcing","description":m['desc'],"provider":{"@id":DOMAIN+"/#org"},"areaServed":m.get('area','Worldwide'),"url":url})
    if m.get('type')=='Article': g.append({"@type":"Article","headline":m['title'],"description":m['desc'],"image":DOMAIN+"/img/og/hero-home.jpg","datePublished":m.get('published',mod),"dateModified":mod,"author":{"@id":DOMAIN+"/#org"},"publisher":{"@id":DOMAIN+"/#org"},"mainEntityOfPage":{"@id":url+"#page"},"inLanguage":"en"})
    if m.get('items'): g.append({"@type":"ItemList","name":"Popular products: "+m.get('crumb',''),"itemListElement":[{"@type":"ListItem","position":i,"name":x[0]} for i,x in enumerate(m['items'],1)]})
    if m.get('faq'): g.append({"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in mainqa(MARKETS.get(m.get('market')))+m['faq']]})
    ld=json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False).replace('</','<\\/')
    noidx=m.get('noindex')
    head=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">{chr(60)+'base href='+chr(34)+urllib.parse.urlparse(DOMAIN).path+'/'+chr(34)+chr(62) if slug=='404' else ''}<title>{e(m['title'])}</title>
{'<meta name="claude:search" content="Multi-page marketing website for a China sourcing agent serving business importers. Visitors browse by business type, complete equipment project or product, use planning tools such as a container calculator and prepare a quote request. ">' if slug=='index' else ''}
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{e(m['desc'])}">
{'<meta name="robots" content="noindex">' if noidx else (HL(slug) if slug in ARP else '')+f'<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1"><link rel="canonical" href="{url}">'}
<meta property="og:type" content="website"><meta property="og:locale" content="en_GB"><meta property="og:site_name" content="{e(BRAND)}"><meta property="og:title" content="{e(m['title'])}"><meta property="og:description" content="{e(m['desc'])}"><meta property="og:url" content="{url}">{ogimg(slug,m)}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(m['title'])}"><meta name="twitter:description" content="{e(m['desc'])}"><meta name="theme-color" content="{m.get('theme','#000000')}">
<link rel="icon" href="favicon.ico?v=2" sizes="48x48"><link rel="icon" href="favicon-96.png?v=2" sizes="96x96" type="image/png"><link rel="icon" href="favicon.svg?v=2" type="image/svg+xml"><link rel="apple-touch-icon" href="apple-touch-icon.png?v=2">
<link rel="preload" href="fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site.css"><script>document.documentElement.classList.add('js')</script>
{'' if noidx else f'<script type="application/ld+json">{ld}</script>'}</head>
<body class="{m.get('cls','')}">
{nav(slug,m)}
<main id="main">
'''
    scripts=''.join(re.findall(r'<script data-page[^>]*>.*?</script>',body,re.S)); body=re.sub(r'<script data-page[^>]*>.*?</script>','',body,flags=re.S)
    (D/f'{slug}.html').write_text(head+body+f'\n</main>\n{foot(slug)}\n<script src="config.js"></script><script src="track.js"></script><script src="site.js"></script>\n{scripts.replace(" data-page","")}\n</body></html>\n')
    if not noidx: pages.append((url,mod,list(dict.fromkeys(re.findall(r'<img src="(img/[^"]+)"',body)))))

# ---------- Arabic pages, right to left, in ar/ ----------
(D/'ar').mkdir(exist_ok=True)
def arphoto(slot,alt,lb=None,flip=True):
    """Top photo mirrored so its calm side sits under right to left text. Labels and pointer lines are mirrored with it."""
    from PIL import Image
    w,h=Image.open(next((ROOT/'photos').glob(slot+'.*'))).size; T=iter(lb or AR.LB.get(slot,[])); L=LINES.get(slot,[]); sw=(lambda d:{'':'R','R':''}.get(d,d)) if flip else (lambda d:d); f=(lambda x:round(100-x,2)) if flip else (lambda x:x); out=''
    for x,y,d in [(q[4],q[5],q[6]) for q in L] or [q[:3] for q in LABELS.get(slot,[])]: out+=f'<span class="lb glass {sw(d)}" style="--x:{f(x)}%;--y:{y}%">{next(T)}</span>'
    for q in L: out+=f'<svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M{f(q[0])} {q[1]}L{f(q[2])} {q[3]}L{f(q[4])} {q[5]}"/></svg><i class="an" style="left:{f(q[0])}%;top:{q[1]}%"></i>'
    own=ROOT/'photos'/'ar'/f'{slot}.webp'; name=slot   # photos/ar: copies whose printed names still read correctly after mirroring
    if own.exists():
        name=slot+'-ar'; m=Image.open(own); shutil.copy(own,D/'img'/f'{name}.webp'); m.thumbnail((800,800)); m.save(D/'img'/f'{name}-s.webp',quality=80)
    return f'<figure class="ph full hs" style="--ar:1.78"><div class="stage" style="--sa:{w/h:.4f};--px:.15"><img{' class="fl"' if flip else ""} src="../img/{name}.webp" srcset="../img/{name}-s.webp 800w, ../img/{name}.webp {w}w" sizes="100vw" width="{w}" height="{h}" alt="{e(alt)}" fetchpriority="high">{out}</div></figure>'
def arhero(slot,alt,v,crumb,cta): return f'<section class="hero strip r sc sd nw">{arphoto(slot,alt,v.get('lb'),v.get('flip',True))}<div class="wrap" style="margin-block:auto"><div class="col">{crumb}<h1><span class="kw">{v["kw"]}</span>{v["h1"]}</h1><p class="lead">{v["lead"]}</p><div class="row">'+''.join(f'<a class="btn{" ghost" if i else ""}" href="{u}">{t}</a>' for i,(u,t) in enumerate(cta))+f'</div></div></div><div class="wrap">{panel(v["panel"],True)}</div></section>'
def arform(topic,ph,btn='أرسل الطلب'): return f"""<form class="q" data-topic="{topic}" novalidate><label>ماذا تريد أن تورّد؟<textarea id="need" name="need" placeholder="{ph}" required></textarea></label>
<label class="hf">الاسم<input id="name" name="name" autocomplete="name" required></label><label class="hf">البريد الإلكتروني أو واتساب<input id="contact" name="contact" autocomplete="email" dir="auto" required></label>
<label class="hf">بلد الوصول<input id="dest" name="dest" autocomplete="country-name" required></label><label class="hf">الكمية أو الميزانية (اختياري)<input id="vol" name="vol"></label>
<button class="btn" data-t="{btn}">{btn}</button><p class="fine">الروابط والصور والأسعار المستهدفة تساعدنا. نستخدم بياناتك للرد على هذا الطلب فقط.</p></form>"""
def arsteps(s): return '<ol class="mk-steps">'+''.join(f'<li><h3>{a}</h3><p>{t}</p></li>' for a,t in s)+'</ol>'
def aru(s): return f'href="{ARP[s]}"' if s in ARP else f'href="../{s}.html" hreflang="en"'
def archips(ss): return '<nav class="rel" aria-label="فئات المنتجات">'+''.join(f'<a {aru(s)}>{AR.CATS[s]}</a>' for s in ss)+'</nav>'
def arnav(slug):
    li=''.join(f'<li><a class="al" href="{u}"{" aria-current=page" if u==(ARP[slug] or "./") else ""}>{t}</a></li>' for u,t in AR.NAV); en='../'+('' if slug=='index' else slug+'.html')
    return f"""<a class="skip" href="#main">انتقل إلى المحتوى</a>
<nav class="nav" aria-label="القائمة الرئيسية"><a class="brand" href="./" aria-label="{BRAND}">{logo("../")}</a><ul class="mbar" id="mbar">{li}<li><a class="al" lang="en" hreflang="en" href="{en}">English</a></li></ul><a class="btn" href="{'#need' if slug=='request-a-quote' else 'request-a-quote.html' if slug=='privacy' else '#quote'}">اطلب عرض سعر</a><button class="burger" type="button" aria-expanded="false" aria-controls="mbar" aria-label="القائمة"></button></nav>"""
def aroff(): return '<ul class="ofl">'+''.join(f'<li><i class="ofcc {c.lower()}" aria-hidden="true">{c}</i><div><h3>{n}</h3><p dir="ltr" lang="en">{e(a)}</p><a href="{e(gmap(a))}" target="_blank" rel="noopener">عرض على خرائط Google</a></div></li>' for (c,_,a,_,_),n in zip(OFFICES,AR.OFFICES))+'</ul>'
def arreach(): return f'<div class="rch"><a href="https://wa.me/{WA}" target="_blank" rel="noopener"><b>واتساب</b><span dir="ltr">{PHONE}</span></a><a href="tel:+{WA}"><b>اتصال</b><span dir="ltr">{PHONE}</span></a><a href="mailto:{EMAIL}"><b>البريد</b><span dir="ltr">{EMAIL}</span></a></div>'
def arfoot(slug): return f"""<footer class="foot"><div class="wrap"><div class="fo f5" style="margin-top:0;padding-top:0;border:0"><div><a class="brand" href="./" style="display:flex">{logo("../")}</a><p style="margin-top:12px;max-width:34ch">وكيل توريد من الصين لتجار الجملة والمتاجر الإلكترونية والمشاريع الكاملة.</p></div><div><p class="lab">الصفحات العربية</p>{''.join(f'<a href="{u}">{t}</a>' for u,t in AR.NAV[:3])}<a href="request-a-quote.html">اطلب عرض سعر</a></div><div><p class="lab">تجهيز المشاريع</p>{''.join(f'<a href="{s}.html">{v["crumb"]}</a>' for s,v in ARPROJ.items())}</div><div><p class="lab">تواصل معنا</p><a href="https://wa.me/{WA}" target="_blank" rel="noopener">واتساب <span dir="ltr">{PHONE}</span></a><a href="mailto:{EMAIL}" dir="ltr" style="text-align:right">{EMAIL}</a></div><div><p class="lab">أدلة</p><a href="wholesalers.html">لتجار الجملة</a><a href="ecommerce-sellers.html">للمتاجر الإلكترونية</a><a href="{HUB}.html">قواعد الاستيراد حسب البلد</a><a href="how-to-import-from-china.html">دليل الاستيراد من الصين</a><a href="privacy.html">الخصوصية</a></div></div><div class="fm" style="padding:26px 0 0">{''.join(f'<p class="lab" style="margin:14px 0 4px">{t}</p><div>'+''.join(f'<a href="{s}.html">{ARCAT[s]["crumb"]}</a>' for s,*_ in CATS[k])+'</div>' for k,t in(('e','للمتاجر الإلكترونية'),('w','لتجار الجملة')))}<p class="lab" style="margin:14px 0 4px">حسب المنتج</p><div>{''.join(f'<a href="{x}.html">{v["crumb"]}</a>' for x,v in ARPD.items())}</div></div><div class="b"><span>© {datetime.date.today().year} <span dir="ltr">{BRAND}</span></span></div></div></footer>"""
W='background:#fff;--bg:#fff;--ink:#18181B;--mut:#52525B;--line:rgba(24,24,27,.14);color:#18181B'
def arcost(first='uae'):
    """The homepage cost tool in Arabic: same rates as the English one, words from arabic.py."""
    A={}
    for k,x in AR.COST.items():
        m=AR.MARKETS.get(k); n,at,tax,note=x or (m['name'],m['at'],m['tax'],m['note']); s=MK(k); u=ARP[s] if s in ARP else f'../{s}.html'
        A[k]=dict(MARKETS[k]['calc'],taxname=tax,n=n,the=at,note=note,u=u,ex=HOMECOST.get(k,(10000,1800)))
    v=A[first]; c=v['cur'].strip(); op=''.join(f'<option value="{k}"{" selected" if k==first else ""}>{x["n"]}</option>' for k,x in A.items()); vat=''.join(f'<option value="{r}">{AR.VATS[n]}، {r}%</option>' for x in A.values() for n,r in x.get('vats',[]))
    return f"""<section class="mk-calc pad" id="cost"><div class="wrap"><h2>كم تكلّف البضاعة عند الوصول؟</h2><p class="lead" style="margin-top:16px">سعر المصنع هو الرقم الأول فقط. اختر بلدك ثم أضف الشحن والرسوم والضريبة.</p><div class="g" id="lc" data-all='{e(json.dumps(A,ensure_ascii=False))}'><div class="f"><label>بلد الوصول<select id="lcc" autocomplete="off">{op}</select></label><label><span>قيمة البضاعة، <span data-cur dir="ltr">{c}</span></span><input id="lcg" type="number" min="0" inputmode="decimal" value="{v['ex'][0]}"></label><label><span>الشحن والتأمين، <span data-cur dir="ltr">{c}</span></span><input id="lcf" type="number" min="0" inputmode="decimal" value="{v['ex'][1]}"></label><label>نسبة الرسوم الجمركية لمنتجك، %<input id="lcr" type="number" min="0" step=".1" inputmode="decimal" value="{v['rate']}"></label><label hidden>قائمة المادة 301<select id="lcs"><option value="25">القوائم 1 إلى 3، 25%</option><option value="7.5">القائمة 4A، 7.5%</option><option value="0">غير مدرج في قائمة</option></select></label><label hidden>دولة الاستيراد<select id="lcv">{vat}</select></label></div><div class="o" aria-live="polite"><dl id="lcd"></dl><div class="row"><button class="btn" type="button" id="lcb">اطلب عرض سعر فعلياً</button><a class="tl" id="lcu" href="{v['u']}">قواعد الاستيراد {v['the']}</a></div></div></div><p class="fine" style="margin-top:28px"><span id="lcn">{v['note']}</span> الأرقام المعروضة أمثلة، وهذا تقدير فقط. لا يشمل أجور المخلّص والميناء ورسوم الإغراق والرسوم الخاصة ببعض المنتجات. راجعنا النسب بتاريخ {AR.CHECKED}.</p></div></section>"""
def isz(n):
    from PIL import Image
    w,h=Image.open(D/'img'/f'{n}.webp').size; return f'width="{w}" height="{h}"'
def arhome():
    """Same sections as the English homepage. Styles, map and icons are taken from there, so both change together."""
    h=AR.HOME; en=(SRC/'pages'/'index.html').read_text().split('\n---\n',1)[1]
    def css(mark): i=en.index(mark); i=en.rindex('<style>',0,i); return en[i:en.index('</style>',i)+8]
    def cut(a,z): i=en.index(a); return en[i:en.index(z,i)+len(z)]
    flag=cut('<svg class="cnf"','</svg>').replace('Flag of China','علم الصين'); sea=cut('<svg viewBox="0 0 670 390"','</svg>').replace('Map of the sea route from Ningbo past Singapore and Sri Lanka to your port','خريطة الطريق البحري من نينغبو مروراً بسنغافورة وسريلانكا إلى مينائك')
    pause=cut('<button class="cz-b"','</button>').replace('aria-label="Pause"','aria-label="إيقاف الحركة"')
    card=lambda s,slot,n,t: f'<a class="cz-c" {aru(s)} draggable="false">{thumb(slot,n).replace(chr(34)+"img/",chr(34)+"../img/")}<span><b>{n}</b><small>{t}</small></span></a>'
    def group(k,i,cls,t,p,s,c):
        C=CATS[k]; return f"""<section class="cz lite {cls}" id="{i}" data-row="step" aria-label="{t}"><div class="wrap cz-t"><div><h2>{t}</h2><p>{p}</p></div><div>{pause}<a class="btn" {aru(s)}>{c}</a></div></div>
<div class="cz-r">{''.join(card(s,q,*AR.ROWS[s][:2]) for s,q,*_ in C)}</div>
<div class="cz-d"><nav class="cz-s" dir="ltr" aria-label="{t}، الفئات"><ul>{''.join(f'<li dir="rtl"><a {aru(s)}>{model(s,'../')}<b>{AR.ROWS[s][2]}</b></a></li>' for s,*_ in C)}</ul></nav></div></section>
"""
    J=AR.JOURNEY; stops=''.join(f'<a href="#journey">{s}</a>' for s in AR.STOPS)
    text=f'<div class="jr-s h1"><div class="inch">{flag}<p><b>وكيل توريد من الصين</b><span>مكتبان في قوانغتشو وييوو</span></p></div><h1>{J[0][0]}</h1><p>{J[0][1]}</p><div class="row"><a class="btn" href="#quote">ابدأ طلبك</a><a class="btn ghost" href="#cost">احسب التكلفة</a></div></div>'+''.join(f'<div class="jr-s"><h2>{a}</h2><p>{b}</p>'+('<div class="row"><a class="btn" href="#quote">ابدأ طلبك</a><a class="btn ghost" href="#cost">احسب التكلفة</a></div>' if n==6 else '')+'</div>' for n,(a,b) in enumerate(J[1:],1))
    cards=''.join(f'<a {aru(s)} style="--op:{"50%" if s=="gym-equipment" else "80%"}"><figure class="ph"><img src="../img/{i}-s.webp" width="800" height="450" alt="{t}" loading="lazy"></figure><span class="glass"><b>{t}</b><small>{d}</small></span></a>' for s,i,t,d in AR.CARDS)
    real=''.join(f'<figure class="rp"><figure class="ph"><img src="../img/{n}.webp" {isz(n)} alt="{a}" loading="lazy"></figure><figcaption class="cap"><b>{t}</b>{d}</figcaption></figure>' for n,a,t,d in AR.REAL)
    body=css('.jr-p{')+"""<style>
/* right to left: text on the right, scene on the left */
.nav{background:#0c0c0d}.jr-s{left:auto;right:0}.jr-v img,.jr-v canvas{object-position:0 50%}.jr-r i{transform-origin:100% 0}.jr-m p{text-align:left}.jr-s h1{font-size:clamp(2.1rem,3.6vw,3.5rem);line-height:1.3}.jr-s h2{font-size:clamp(2rem,3.9vw,3.7rem);line-height:1.3}.jr-s>p{line-height:1.75}.jr-s.h1{width:min(38vw,500px)}
@media(max-width:860px){.jr-s,.jr-s.h1{left:0;width:auto}.jr-m p{text-align:right}.jr-s h1{font-size:clamp(1.9rem,8.4vw,2.9rem)}.jr-s h2{font-size:clamp(1.9rem,8.6vw,3rem)}.jr-s>p{line-height:1.65}}
</style><script type="importmap">{"imports":{"three":"../vendor/three.module.min.js"}}</script><link rel="modulepreload" href="../journey.js"><link rel="modulepreload" href="../film.js" fetchpriority="low"><link rel="modulepreload" href="../vendor/three.module.min.js" fetchpriority="low">
<noscript><style>#journey{height:100svh!important}</style></noscript>"""+f"""
<section id="journey" data-tone="day" aria-label="حاوية واحدة من ييوو إلى مينائك"><div class="jr-p">
<div class="jr-v"><picture><source media="(max-width:860px)" srcset="../journey-phone.webp"><img src="../journey-ar/0.webp" width="1600" height="884" alt="رافعة شوكية تحمّل كراتين في حاوية برتقالية تحمل اسم Ezy China Sourcing في ييوو" fetchpriority="high"></picture><canvas aria-hidden="true"></canvas></div>
<div class="jr-w">{text}</div>
<div class="jr-d"><div><nav class="jr-r" aria-label="محطات الطريق"><i></i><div>{stops}</div></nav><div class="jr-m"><p><b id="jr-place">ييوو</b><span id="jr-day">مرّر لتتبعها</span></p>{sea}</div><a class="jr-x" href="#checks">تخطَّ</a></div></div>
</div></section><script type="module" src="../journey.js"></script>
{css('.real{--bg')}
<section class="real lite" id="checks"><div class="wrap"><ul class="facts"><li><b>نفحص المصنع أولاً</b>الترخيص والعنوان وخط الإنتاج</li><li><b>نفحص البضاعة قبل الرصيد</b>صور بضاعتك وقياساتها</li><li><b>شحنة واحدة من عدة مصانع</b>مجمّعة وموثّقة ويمكن تتبعها</li></ul><div class="hd"><h2>نفحصها ونحن أمامها</h2><p>صور حقيقية من زياراتنا في الصين</p></div><div class="g">{real}<div class="ct"><h3>أرسل لنا ما تريد فحصه</h3><a class="btn" href="#quote">ابدأ طلبك</a></div></div></div></section>
{css('.pick{--bg')}
<section class="pick lite pad" id="products" data-row="drift"><div class="wrap cz-t"><div><h2>ماذا تستورد؟</h2><p>اختر الأقرب إلى ما تبيعه، ولكل فئة صفحة بأدواتها.</p></div><div>{pause}</div></div><div class="cz-r">{''.join(card(s,MENU_IMG[s],n,t) for s,n,t in AR.PICKS)}</div></section>
{css('.cz{--h')}
{group('e','categories','','للمتاجر الإلكترونية','علامتك الخاصة وكميات أولى صغيرة وتجهيز للشحن','ecommerce-sellers','أطلق منتجك')}{group('w','wholesale','dk2','لتجار الجملة','أسعار الكميات وحاويات مختلطة وطلبات متكررة','wholesalers','خطّط لاستيراد الجملة')}<script src="../categories.js"></script>
<section class="pad dark" id="projects" style="background:#0A0B0C"><div class="wrap"><h2 style="max-width:20ch">تفتح مشروعاً جديداً؟ نورّد الموقع كاملاً</h2><p class="lead" style="margin:16px 0 36px">قائمة تجهيزات واحدة وفحص واحد وخطة تسليم واحدة، بدلاً من ثلاثين مورداً وثلاثين فاتورة.</p><div class="dir">{cards}</div><p style="margin-top:22px"><a class="tl" {aru('prefab-container-homes')}>{AR.CATS['prefab-container-homes']}</a></p></div></section>
<section class="pad" id="process" style="{W}"><div class="wrap mk-two"><div><h2>ست مراحل، ومستند في كل مرحلة</h2></div>{arsteps(h['steps'])}</div></section>
<section class="lite pad" id="countries"><div class="wrap"><h2>إلى أين تستورد؟</h2><p class="lead" style="margin:16px 0 28px">تختلف الرسوم والضرائب والشهادات من بلد إلى آخر. اقرأ صفحة بلدك قبل أن تطلب.</p><nav class="mk-list mk-big" aria-label="أدلة الاستيراد">{''.join(f'<a href="{ARP[MK(k)]}"><b>{v["name"]}</b><span>{v["panel"][0][0]}، {v["panel"][2][0]}</span></a>' for k,v in AR.MARKETS.items())}<a href="{HUB}.html"><b>بلدان أخرى</b><span>جدول مقارنة لعشرة أسواق</span></a></nav></div></section>
{arcost()}
<section class="ofs lite pad" id="offices"><div class="wrap"><div><h2>مكتبان في الصين ومكتب في باكستان</h2><p class="lead">راسلنا عبر واتساب أو البريد الإلكتروني، أيهما أسهل لك.</p>{arreach()}</div>{aroff()}</div></section>
<section class="lite pad" id="quote"><div class="wrap ask"><div><h2>أخبرنا بما تريد استيراده</h2><div style="margin-top:32px">{faq(h['faq'])}</div></div>{arform('طلب عام','المنتج والكمية والسعر المستهدف والروابط، أو المشروع الذي تفتحه.')}</div></section>"""
    return h['title'],h['desc'],body,h['faq'],None,'hero-home','عامل يفحص كراتين يجري تحميلها في حاوية شحن خضراء'
def armarket(k):
    v=AR.MARKETS[k]; en=MARKETS[k]; c={**en['calc'],'taxname':v['tax']}; slot,alt={'uae':('site-hotel','غرفة فندق كاملة مع سرير وخزانة ومكتب'),'saudi-arabia':('site-retail','سوبرماركت كامل مع أرفف وثلاجات ونقاط دفع')}[k]; cur=c['cur'].strip()
    crumb=f'<nav class="crumb" aria-label="مسار التنقل"><a href="./">الرئيسية</a> / {v["name"]}</nav>'
    x,r,tx=exrows(en); ex=f'<h3 style="margin:34px 0 10px">مثال: بضاعة بقيمة <bdi dir="ltr">{x[0]}</bdi></h3>'+tbl(['البند','المبلغ'],[('البضاعة',x[0]),('الشحن والتأمين',x[1]),(f'الرسوم الجمركية {r}%',x[2]),(f'ضريبة القيمة المضافة {tx}%',x[3]),('إجمالي تكلفة الوصول',x[4])])+'<p class="fine" style="margin-top:10px">مثال بأرقام تقريبية. يحدد البند الجمركي نسبة الرسوم، ولا يشمل أجور المخلّص والميناء.</p>'
    body=arhero(slot,alt,v,crumb,[('#quote','اطلب عرض سعر'),('#cost','احسب التكلفة')])+agentsec(v,arsteps(v['agent'][2]),'تستورد لأول مرة؟ اقرأ <a class="tl" href="how-to-import-from-china.html">دليل الاستيراد من الصين في تسع خطوات</a>، أو قارن <a class="tl" href="china-sourcing-agent-worldwide.html">قواعد الاستيراد حسب البلد</a>.')+f"""
<section class="lite pad"><div class="wrap mk-two"><div><h2>{v['q']}</h2></div><div><p class="mk-a">{v['a']}</p>{tbl(['البند','كيف يُحسب'],v['costs'])}<p class="mk-n">{v['note']}</p>{ex}</div></div></section>
<section class="mk-calc pad" id="cost"><div class="wrap"><h2>احسب تكلفة الوصول</h2><p class="lead" style="margin-top:16px">تقدير سريع للاستيراد {v['at']}. أدخل نسبة الرسوم الخاصة ببندك الجمركي.</p><div class="g" id="lc" data-c='{json.dumps(c,ensure_ascii=False)}' data-n="{v['name']}"><div class="f"><label>قيمة البضاعة، {cur}<input id="lcg" type="number" min="0" inputmode="decimal" value="10000"></label><label>الشحن والتأمين، {cur}<input id="lcf" type="number" min="0" inputmode="decimal" value="1800"></label><label>نسبة الرسوم الجمركية، %<input id="lcr" type="number" min="0" step=".1" inputmode="decimal" value="{c['rate']}"></label></div><div class="o" aria-live="polite"><dl id="lcd"></dl><button class="btn" type="button" id="lcb">اطلب عرض سعر فعلياً</button></div></div><p class="fine" style="margin-top:20px">تقدير فقط. لا يشمل أجور المخلّص والميناء ورسوم الإغراق والرسوم الخاصة ببعض المنتجات.</p></div></section>
<section class="pad" style="{W}"><div class="wrap mk-two"><h2>قبل أن تطلب</h2>{arsteps(v['steps'])}</div></section>
<section class="lite pad"><div class="wrap"><h2>كم يستغرق الشحن من الصين {v['at']}؟</h2><p class="lead" style="margin:16px 0 28px">مدة الإبحار فقط. أضف إليها الإنتاج والتجميع والتخليص الجمركي والنقل البري.</p>{tbl(['الوصول إلى','المدة','معلومة مفيدة'],v['ports'])}</div></section>
<section class="pad" style="{W}"><div class="wrap"><h2 style="margin-bottom:26px">من أين تبدأ؟</h2>{archips(v['related'])}{'' if all(x in ARP for x in v['related']) else '<p class="fine" style="margin-top:18px">بعض صفحات المنتجات متاحة بالإنجليزية فقط حالياً.</p>'}</div></section>
<section class="lite pad" id="quote"><div class="wrap ask"><div><h2>أخبرنا بما تريد شحنه {v['at']}</h2><div style="margin-top:32px">{faq(v['faq'])}</div></div>{arform(v['topic'],'المنتج والكمية ومدينة التسليم. يكفي رابط أو صورة.')}</div></section>
<section class="lite" style="padding:0 0 clamp(56px,7vw,90px)"><div class="wrap"><h2 style="font-size:1.3rem;margin-bottom:12px">راجع القواعد من مصدرها</h2><ul class="mk-src">{''.join(f'<li><a class="tl" href="{e(u)}" target="_blank" rel="noopener">{t}</a></li>' for t,(_,u) in zip(v['links'],en['links']))}</ul><p class="fine" style="margin-top:14px">راجعنا النسب والقواعد في هذه الصفحة بتاريخ {AR.CHECKED}، وقد تتغير دون إشعار. هذه معلومات عامة، فتأكد من منتجك مع مخلّص جمركي مرخّص.</p></div></section>"""
    return v['title'],v['desc'],body,v['faq'],v['name'],slot,alt   # the two main questions join the FAQ data below
def arquote():
    q=AR.QUOTE; raw=(SRC/'pages'/'request-a-quote.html').read_text().split('\n---\n',1)[1]; css=raw[raw.index('<style>'):raw.index('</style>')+8]
    op=''.join(f'<label>{t}<span>{d}</span><input type="radio" name="kind" value="{t}"></label>' for t,d in(('بضاعة بالجملة','كميات كبيرة وحاويات مختلطة'),('منتج لمتجر إلكتروني','علامة خاصة أو إعادة بيع'),('مشروع كامل','فندق، مطعم، متجر، عيادة'),('مكونات إلكترونية','قطع ولوحات وتجميع'),('التحقق من مورد','تدقيق أو فحص فقط'),('لست متأكداً','ساعدوني في الاختيار')))
    js=raw[raw.index('<script data-page>')+18:raw.rindex('</script>')]
    for a,c in(("['Plan','Product','Quantity','Destination','Contact']","['الخطة','المنتج','الكمية','الوجهة','التواصل']"),('Pick one to continue.','اختر واحداً للمتابعة.'),('Tell us what you want to source.','اكتب ما تريد توريده.'),('Add the destination country.','أضف بلد الوصول.')): assert a in js; js=js.replace(a,c)
    body=css+f"""<section class="r" id="quote"><figure class="ph full"><img class="fl" src="../img/hero-wholesale.webp" alt="منصة شحن مغلفة في مستودع" fetchpriority="high"></figure><div class="box glass"><h1 class="kw" style="font-size:1.15rem;margin-bottom:18px">اطلب عرض سعر للتوريد من الصين</h1><ol class="st" id="st"></ol>
<form class="q" data-topic="طلب عرض سعر" novalidate id="wz">
<fieldset><h2>ما الذي تخطط له؟</h2><p>اختر الأقرب إليك.</p><div class="op">{op}</div></fieldset>
<fieldset><h2>ماذا نبحث لك عنه؟</h2><p>يكفي رابط أو وصف أو قائمة.</p><label class="fl">المنتج أو المشروع<textarea id="need" name="need" placeholder="روابط المنتجات والمقاسات والمواد والسعر المستهدف"></textarea></label></fieldset>
<fieldset><h2>كم تحتاج؟</h2><p>تساعدنا الكمية أو الميزانية التقريبية على اختيار المصنع المناسب.</p><label class="fl">الكمية أو الميزانية (اختياري)<input id="vol" name="vol" placeholder="مثال: 2000 قطعة، أو حاوية 40 قدماً"></label></fieldset>
<fieldset><h2>إلى أين الشحن؟</h2><p>يحدد البلد نوع القابس والشهادات وتكلفة الشحن.</p><label class="fl">بلد الوصول<input id="dest" name="dest" autocomplete="country-name"></label></fieldset>
<fieldset><h2>أين نرسل العرض؟</h2><p>نستخدم هذه البيانات للرد على طلبك فقط.</p><label class="fl">الاسم<input id="name" name="name" autocomplete="name"></label><label class="fl">البريد الإلكتروني أو واتساب<input id="contact" name="contact" autocomplete="email" dir="auto"></label></fieldset>
<div class="nv"><button type="button" class="btn ghost" id="bk">رجوع</button><button type="button" class="btn" id="nx">متابعة</button><button class="btn" id="sd" data-t="أرسل الطلب">أرسل الطلب</button></div></form></div></section><script data-page>{js}</script>"""
    return q['title'],q['desc'],body,None,'اطلب عرض سعر','hero-wholesale','منصة شحن مغلفة في مستودع'
ARBARNOTE='تقدير لعدد عمليات البحث الشهرية في Google، من قائمة المنتجات الرائجة 2026 التي نشرتها Hostinger. تحقق من الطلب في بلدك قبل أن تطلب.'
def arproduct(slug):
    v=ARPR[slug]; fm,body=(SRC/'pages'/f'{slug}.html').read_text().split('\n---\n',1); B=json.loads(fm).get('bars',[])
    for a,c in v['tr']: assert a in body,('text not found on the English page',slug,a); body=body.replace(a,c)
    CUR[0]='ar/'+slug; it=items(dict(items=v['items']),slug).replace('src="img/','src="../img/').replace('Brand names are demo labels that show where your own brand would go.','الأسماء التجارية للعرض فقط، وتوضح مكان علامتك.')
    crumb=f'<nav class="crumb" aria-label="مسار التنقل"><a href="./">الرئيسية</a> / {v["crumb"]}</nav>'
    body=body.replace('{{hero}}',f"<style>{v['css']}</style>"+arhero(v['slot'],v['alt'],v,crumb,v['cta']) if '{{hero}}' in body else '').replace('{{items}}',it).replace('{{faq}}',faq(v['faq'])).replace('{{related}}',archips(v['related'])); body=re.sub(r'\{\{form:.+?\}\}',lambda _:arform(*v['form']),body)
    if '{{bars}}' in body: assert len(B)==len(v['bars']); body=body.replace('{{bars}}',bars([(n,x) for n,(_,x) in zip(v['bars'],B)]).replace(BARNOTE,ARBARNOTE))
    if '{{crumb}}' in body: body=body.replace('{{crumb}}',crumb)+f"<style>{v['css']}</style>"   # category pages with their own top section
    body=re.sub(r'\{\{photo:(.+?)\}\}',lambda m:ph(m).replace('src="img/','src="../img/').replace('"img/','"../img/').replace(', img/',', ../img/'),body)
    for a,c in v.get('labels',[]): body=body.replace(a,c)
    return v['title'],v['desc'],body,v['faq'],v['crumb'],v['slot'],v['alt']
def arcountries():
    N={k:(x[0] if x else AR.MARKETS[k]['name']) for k,x in AR.COST.items()}; N['uae']='الإمارات'
    return N,'<nav class="mk-list" aria-label="أدلة الاستيراد حسب البلد">'+''.join(f'<a {aru(MK(k))}><b>{N[k]}</b><span>{ART[k][1]}{"" if MK(k) in ARP else " (بالإنجليزية)"}</span></a>' for k in ARO)+'</nav>'
def arguide(slug):
    """Overview pages, import guide, country rules and privacy: the English layout with Arabic words from arabic_guides.py."""
    assert set(ART)==set(ARO)==set(MARKETS)
    v=ARG[slug]; fm,body=(SRC/'pages'/f'{slug}.html').read_text().split('\n---\n',1); B=json.loads(fm).get('bars',[]); CUR[0]='ar/'+slug
    for a,c in v['tr']: assert a in body,('text not found on the English page',slug,a); body=body.replace(a,c)
    crumb=f'<nav class="crumb" aria-label="مسار التنقل"><a href="./">الرئيسية</a> / {v["crumb"]}</nav>'; css=f"<style>{v['css']}</style>"; N,nav=arcountries()
    body=body.replace('{{hero}}',css+arhero(v['slot'],v['alt'],v,crumb,v['cta'])) if '{{hero}}' in body else css+body
    table='<table class="stack"><thead><tr><th>البلد</th><th>الجمارك</th><th>ضريبة الاستيراد</th><th>اعتماد المنتج</th><th>اتفاقية تجارية مع الصين</th><th>الشحن البحري من ميناء إلى ميناء</th></tr></thead><tbody>'+''.join(f'<tr><td><a {aru(MK(k))}>{N[k]}</a></td>'+''.join(f'<td>{x}</td>' for x in ART[k])+'</tr>' for k in ARO)+'</tbody></table>'
    body=body.replace('{{crumb}}',crumb).replace('{{markets}}',nav).replace('{{markettable}}',table).replace('{{CHECKED}}',AR.CHECKED).replace('{{EMAIL}}',f'<a class="tl" href="mailto:{EMAIL}" dir="ltr">{EMAIL}</a>')
    if v['faq']: body=body.replace('{{faq}}',faq(v['faq']))
    if v['form']: body=re.sub(r'\{\{form:.+?\}\}',lambda _:arform(*v['form']),body)
    body=re.sub(r'\{\{cards:(.)\}\}',lambda m:'<div class="dir">'+''.join(f'<a {aru(s)} style="--op:{op}">{thumb(h,AR.ROWS[s][0]).replace(chr(34)+"img/",chr(34)+"../img/")}<span class="glass"><b>{AR.ROWS[s][0]}</b><small>{AR.ROWS[s][1]}</small></span></a>' for s,h,_,op in CATS[m.group(1)])+'</div>',body)
    if '{{bars}}' in body: assert len(B)==len(v['bars']); body=body.replace('{{bars}}',bars([(n,x) for n,(_,x) in zip(v['bars'],B)]).replace(BARNOTE,ARBARNOTE))
    return v['title'],v['desc'],body,v['faq'],v['crumb'],v['slot'],v['alt']
ARDESC=[]
for slug,(t,d,body,fq,crumb,slot,alt) in {'index':arhome(),**{MK(k):armarket(k) for k in AR.MARKETS},**{s:arproduct(s) for s in ARPR},**{s:arguide(s) for s in ARG},'request-a-quote':arquote()}.items():
    url=f'{DOMAIN}/ar/{ARP[slug]}'; mod=modified('ar/'+slug,t+d+body); og=ogimg(slug,dict(heroslot=slot,hero=dict(alt=alt),title=t)); noix=ARG.get(slug,{}).get('noindex'); noix or ARDESC.append((t,url,d))
    g=[org,{"@type":"WebSite","@id":DOMAIN+"/#site","name":BRAND,"url":DOMAIN+"/","inLanguage":["en","ar"],"publisher":{"@id":DOMAIN+"/#org"}},{"@type":"WebPage","@id":url+"#page","url":url,"name":t,"description":d,"inLanguage":"ar","dateModified":mod,"isPartOf":{"@id":DOMAIN+"/#site"},"publisher":{"@id":DOMAIN+"/#org"}}]
    if crumb: g.append({"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"الرئيسية","item":DOMAIN+"/ar/"},{"@type":"ListItem","position":2,"name":crumb,"item":url}]})
    if slug in ARPR: g.append({"@type":"Service","name":t.split(' | ')[0],"description":d,"serviceType":"China product sourcing","provider":{"@id":DOMAIN+"/#org"},"areaServed":"Worldwide","url":url}); g.append({"@type":"ItemList","name":crumb,"itemListElement":[{"@type":"ListItem","position":i,"name":x[0]} for i,x in enumerate(ARPR[slug]['items'],1)]})
    if slug in map(MK,AR.MARKETS): g.append({"@type":"Service","name":t.split(' | ')[0],"description":d,"serviceType":"China product sourcing","provider":{"@id":DOMAIN+"/#org"},"areaServed":crumb,"url":url})
    if fq: fq=mainqa(next((v for k,v in AR.MARKETS.items() if MK(k)==slug),None))+[list(z) for z in fq]
    if fq: g.append({"@type":"FAQPage","inLanguage":"ar","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in fq]})
    ld=json.dumps({"@context":"https://schema.org","@graph":g},ensure_ascii=False).replace('</','<\\/')
    sc=''.join(re.findall(r'<script data-page>.*?</script>',body,re.S)).replace(' data-page',''); body=re.sub(r'<script data-page>.*?</script>','',body,flags=re.S)
    (D/'ar'/(ARP[slug] or 'index.html')).write_text(f"""<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>{e(t)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{e(d)}">
{'<meta name="robots" content="noindex">' if noix else HL(slug)+'<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">'}<link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:locale" content="ar_AE"><meta property="og:site_name" content="{BRAND}"><meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(d)}"><meta property="og:url" content="{url}">{og}<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0C0D0E">
<link rel="icon" href="../favicon.ico?v=2" sizes="48x48"><link rel="icon" href="../favicon-96.png?v=2" sizes="96x96" type="image/png"><link rel="icon" href="../favicon.svg?v=2" type="image/svg+xml"><link rel="apple-touch-icon" href="../apple-touch-icon.png?v=2">
<link rel="preload" href="../fonts/plex-arabic-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../site.css"><script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">{ld}</script></head>
<body class="{'dark' if slug=='request-a-quote' or ARPR.get(slug,{}).get('cls')=='dark' or slug=='ecommerce-smart-gadgets' else ''}">
{arnav(slug)}
<main id="main">
{body}
</main>
{arfoot(slug)}
<script src="../config.js"></script><script src="../track.js"></script><script src="../site.js"></script>{'<script src="../landed.js"></script>' if 'id="lc"' in body else ''}
{sc}
</body></html>
""")
    if not noix: pages.append((url,mod,[]))
rows=''.join(f"""<tr><td>{k}.jpg</td><td>{e(v['alt'])}</td><td>{e(v['brand'])}</td><td>{'Landscape, 2000 px wide' if v['ar']!='1' else 'Square, 1200 px'}</td><td>{', '.join(f'<a href="{x}.html">{x}</a>' for x in v['pages'])}</td></tr>""" for k,v in sorted(SLOTS.items(),key=lambda x:(x[1]['ar']=='1',x[0])))
big=sum(v['ar']!='1' for v in SLOTS.values())
PL=(f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Photo list</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="stylesheet" href="site.css"></head><body><main class="wrap" style="padding:56px 0"><p><a class="tl" href="index.html">Back to the site</a></p><h1 style="font-size:3rem;margin:18px 0">Photo list</h1><p>{len(SLOTS)} photos. Start with the {big} large ones at the top, since they carry each page. Save each file under the name shown, put it in the photos folder and run python3 build.py.</p><table class="stack" style="margin-top:32px"><thead><tr><th>File name</th><th>Subject</th><th>Demo brand</th><th>Size</th><th>Used on</th></tr></thead><tbody>{rows}</tbody></table></main><script src="config.js"></script></body></html>""")
(D/'photo-list.html').write_text(PL) if D!=ROOT.parent else (ROOT/'photo-list.html').write_text(PL.replace('href="','href="../'))
print(len(SLOTS),'photo slots,',big,'large')
for f in('site.css','site.js','config.js','enquiry.css','enquiry.js','track.js','landed.js','film.js','journey.js','categories.js'): shutil.copy(SRC/f,D/f)
shutil.copytree(ROOT/'static',D,dirs_exist_ok=True); LM.write_text(json.dumps(MOD,indent=0,sort_keys=True))
(D/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+''.join(f'<url><loc>{u}</loc><lastmod>{t}</lastmod>'+''.join(f'<image:image><image:loc>{DOMAIN}/{x}</image:loc></image:image>' for x in im)+'</url>\n' for u,t,im in sorted(pages))+'</urlset>\n')
(D/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n')
print(len(pages),'indexable pages')
(D/'.nojekyll').write_text('')
def ll(s): return f"- [{DESC[s][0]}]({DOMAIN}/{'' if s=='index' else s+'.html'}): {DESC[s][1]}\n"
(D/'llms.txt').write_text(f"# {BRAND}\n\n> China sourcing agent for business importers worldwide: supplier checks, samples, production follow up, inspection and shipping. Offices in Guangzhou, Yiwu and Lahore.\n\nWhatsApp: {PHONE}\nEmail: {EMAIL}\nQuote form: {DOMAIN}/request-a-quote.html\n\n## Offices\n"+''.join(f"- {n}: {a}\n" for _,n,a,_,_ in OFFICES)+"\n## Start here\n"+''.join(ll(s) for s in('index','about','how-to-import-from-china',HUB))+f"\n## Import duty, tax and approval by country (checked {CHECKED})\n"+''.join(f"- [China to {v['name']}]({DOMAIN}/{MK(k)}.html): {v['a']}\n" for k,v in MARKETS.items())+"\n## Arabic pages\n"+''.join(f"- [{t}]({u}): {d}\n" for t,u,d in ARDESC)+''.join(f"\n## {h}\n"+''.join(ll(s) for s,_ in g) for h,g in NAV))
