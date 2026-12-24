document.documentElement.classList.add('js');
{
/* Arabic pages share this file: t(english, arabic) */
const AR=document.documentElement.lang==='ar',t=(en,ar)=>AR?ar:en;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* Main menu. Wide screens: panels open on hover or click. Narrow screens: one list, panels open in place. */
const bar=$('#mbar'),bg=$('.burger'),mb=$$('.mm'),wide=matchMedia('(min-width:1121px)'),fine=matchMedia('(hover:hover) and (pointer:fine)');let tm=0;
const pics=()=>$$('.nav img[data-src]').forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});
const pan=b=>document.getElementById(b.getAttribute('aria-controls')),show=b=>{clearTimeout(tm);if(b)pics();mb.forEach(x=>{const on=x===b;x.setAttribute('aria-expanded',on);pan(x).classList.toggle('on',on)})};
const list=on=>{bar.classList.toggle('on',on);bg.setAttribute('aria-expanded',on);if(!on)show()};
const isOn=b=>b.getAttribute('aria-expanded')==='true';
mb.forEach(b=>{let at=0;b.addEventListener('click',()=>{if(isOn(b)&&Date.now()-at<350)return;const on=isOn(b);show(on?null:b);if(!on&&!wide.matches)setTimeout(()=>b.scrollIntoView({block:'nearest'}),30)});
  const li=b.parentElement;li.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||!wide.matches||!fine.matches)return;clearTimeout(tm);const any=mb.some(isOn);if(!isOn(b))tm=setTimeout(()=>{at=Date.now();show(b)},any?60:130)});
  li.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse'||!wide.matches||!fine.matches)return;clearTimeout(tm);tm=setTimeout(()=>show(),240)})});
bg.addEventListener('click',()=>{const on=!bar.classList.contains('on');list(on);if(on)pics()});
document.addEventListener('click',e=>{if(!e.target.closest('.nav')||e.target.closest('.nav a'))list(false)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const b=mb.find(isOn);if(b){show();b.focus()}else if(bar.classList.contains('on')){list(false);bg.focus()}});
$('.nav').addEventListener('focusout',e=>{if(wide.matches&&e.relatedTarget&&!e.relatedTarget.closest('.nav'))show()});
wide.addEventListener('change',()=>list(false));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(e=>io.observe(e));
$$('.stack').forEach(T=>{const h=$$('thead th',T).map(x=>x.textContent);$$('tbody tr',T).forEach(r=>[...r.cells].forEach((c,i)=>{if(i&&h[i])c.dataset.l=h[i]}))});

/* Photo labels: sit at the end of each orange line and move aside for text, panels and edges. */
const hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const place=()=>{const sy=scrollY,box=e=>{const r=e.getBoundingClientRect();return[r.left-4,r.top+sy-4,r.right+4,r.bottom+sy+4]};
  $$('.ph').forEach(f=>{const L=$$('.lb',f);if(!L.length)return;const F=box(f),st=$('.stage',f).getBoundingClientRect(),ox=st.left,oy=st.top+sy,host=f.closest('section,article')||f.parentElement;
    const ob=[...$$('.hero .col>*,.pn,.ov,.stk>.glass,.hero .row>*',host.closest('section')||host).map(box),[0,0,innerWidth,82]];
    $$('.an',f).forEach(z=>{const ax=ox+st.width*parseFloat(z.style.left)/100,ay=oy+st.height*parseFloat(z.style.top)/100;ob.push([ax-5,ay-5,ax+5,ay+5])});
    L.forEach(l=>{l.classList.add('put');const w=l.offsetWidth,h=l.offsetHeight,x=ox+st.width*parseFloat(l.style.getPropertyValue('--x'))/100,y=oy+st.height*parseFloat(l.style.getPropertyValue('--y'))/100,g=7;
      const R=l.classList.contains('R'),C=l.classList.contains('C');
      const c=l.classList.contains('S')?[[x+g,y-h/2],[x-w/2,y-h-g]]:C?[[x-w/2,y-h-g],[x-w/2,y+g],[x+g,y-h/2],[x-w-g,y-h/2]]:R?[[x-w,y-h-g],[x-w,y+g],[x+g,y-h/2],[x-w/2,y-h-g]]:[[x,y-h-g],[x,y+g],[x-w-g,y-h/2],[x-w/2,y-h-g]];
      const ok=c.find(([a,b])=>a>F[0]+10&&a+w<F[2]-10&&b>F[1]+10&&b+h<F[3]-10&&!ob.some(o=>hit([a,b,a+w,b+h],o)));
      l.classList.toggle('off',!ok);const n=L.indexOf(l);[$$('.ln',f)[n],$$('.an',f)[n]].forEach(z=>z&&(z.style.display=ok?'':'none'));if(ok){l.style.left=ok[0]-ox+'px';l.style.top=ok[1]-oy+'px';ob.push([ok[0]-3,ok[1]-3,ok[0]+w+3,ok[1]+h+3])}})})};
let pt;const later=()=>{clearTimeout(pt);pt=setTimeout(place,60)};place();addEventListener('load',place);addEventListener('resize',later);document.fonts&&document.fonts.ready.then(place);

/* Tools on each page call fillBrief(text) to pass a result into the quote form. */
window.fillBrief=(text,go=true)=>{const t=$('#need');if(!t)return;t.value=text;if(go){$('#quote').scrollIntoView();setTimeout(()=>t.focus({preventScroll:true}),700)}};
window.seg=(root,fn)=>{const b=$$('button',root);b.forEach(x=>x.addEventListener('click',()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));fn(x.dataset.v,x)}))};

$$('form.q').forEach(f=>f.addEventListener('submit',async e=>{
  e.preventDefault();$$('.err',f).forEach(x=>x.remove());
  let bad=null;const fail=(n,m)=>{const i=f.elements[n],s=document.createElement('span');s.className='err';s.id=n+'-err';s.textContent=m;i.closest('label').append(s);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',s.id);bad=bad||i};
  $$('[aria-invalid]',f).forEach(i=>i.removeAttribute('aria-invalid'));
  const v=n=>f.elements[n].value.trim().replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  if(!v('need'))fail('need',t('Tell us what you want to source.','اكتب ما تريد توريده.'));
  if(!v('name'))fail('name',t('Add your name.','أضف اسمك.'));
  const c=v('contact');if(!/^\S+@\S+\.\S{2,}$/.test(c)&&c.replace(/\D/g,'').length<8)fail('contact',t('Add a valid email or a WhatsApp number with country code.','أضف بريداً إلكترونياً صحيحاً أو رقم واتساب مع رمز الدولة.'));
  if(!v('dest'))fail('dest',t('Add the destination country so we can quote freight.','أضف بلد الوصول لنحسب تكلفة الشحن.'));
  if(bad){bad.focus();return}
  const S=window.SITE||{},data={topic:f.dataset.topic,need:v('need'),name:v('name'),contact:c,destination:v('dest'),volume:v('vol')};
  const msg=t(`Sourcing request: ${data.topic}\n\n${data.need}\n\nQuantity or budget: ${data.volume||'not stated'}\nDestination: ${data.destination}\nName: ${data.name}\nContact: ${data.contact}`,`طلب توريد: ${data.topic}\n\n${data.need}\n\nالكمية أو الميزانية: ${data.volume||'غير محددة'}\nالوجهة: ${data.destination}\nالاسم: ${data.name}\nالتواصل: ${data.contact}`);
  const out=document.createElement('div');out.className='sent';out.tabIndex=-1;out.setAttribute('role','status');
  const h=document.createElement('h3'),p=document.createElement('p'),pre=document.createElement('pre'),row=document.createElement('div');row.className='row';pre.textContent=msg;
  let done=false;
  if(S.endpoint){const b=$('.btn',f);b.disabled=true;b.textContent=t('Sending','جارٍ الإرسال');try{
    /* Plain text body: Apps Script cannot answer a CORS preflight. The same id goes with a retry, so it is recorded once. */
    const mail=/@/.test(c),fields={name:data.name,email:mail?c:(S.noEmail||''),company:'',destination:data.destination,product:`[${data.topic}] ${data.need}`,quantity:data.volume,phone:mail?'':c},same=JSON.stringify(fields);
    if(f.sk!==same){f.sk=same;f.si=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,12)}
    const r=await fetch(S.endpoint,{method:'POST',body:JSON.stringify({id:f.si,trap:'',fields,images:[],page:location.origin+location.pathname,visit:window.visitInfo?.()}),signal:AbortSignal.timeout(30000)});done=r.ok&&(await r.json()).ok===true}catch{}b.disabled=false;b.textContent=b.dataset.t}
  h.textContent=done?t('Request sent','تم إرسال الطلب'):t('Your request is ready','طلبك جاهز');
  p.textContent=done?t('We have your details and will reply to the contact you gave.','وصلتنا بياناتك وسنرد على وسيلة التواصل التي كتبتها.'):t('Send it with one of the options below. Nothing has been sent yet.','أرسله بإحدى الطرق أدناه. لم يُرسل أي شيء بعد.');
  if(!done){
    const link=(t,u,g)=>{const a=document.createElement('a');a.className='btn'+(g?' ghost':'');a.href=u;a.textContent=t;row.append(a)};
    if(S.whatsapp)link(t('Send on WhatsApp','أرسل عبر واتساب'),`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`);
    if(S.email)link(t('Send by email','أرسل بالبريد'),`mailto:${S.email}?subject=${encodeURIComponent('Sourcing request: '+data.topic)}&body=${encodeURIComponent(msg)}`,1);
    const cp=document.createElement('button');cp.type='button';cp.className='btn ghost';cp.textContent=t('Copy request','انسخ الطلب');cp.onclick=()=>navigator.clipboard.writeText(msg).then(()=>cp.textContent=t('Copied','تم النسخ'),()=>cp.textContent=t('Select the text above to copy','حدد النص أعلاه لنسخه'));row.append(cp);
  }
  const ed=document.createElement('button');ed.type='button';ed.className='btn ghost';ed.textContent=t('Edit request','عدّل الطلب');ed.onclick=()=>{out.remove();f.hidden=false;f.style.display=''};row.append(ed);
  out.append(h,p,pre,row);f.style.display='none';f.after(out);out.focus();
}));
}
