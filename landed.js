/* Landed cost estimate on the country pages. Settings come from markets.py. */
{const g=i=>document.getElementById(i),box=g('lc'),c=JSON.parse(box.dataset.c),n=i=>Math.max(0,+g(i)?.value||0),f=x=>c.cur+Math.round(x).toLocaleString('en');AR=document.documentElement.lang==='ar',t=(en,ar)=>AR?ar:en;let S='';
const run=()=>{const G=n('lcg'),F=n('lcf'),r=n('lcr'),base=c.base==='cif'?G+F:G,duty=base*r/100,x=c.us?G*(12.5+n('lcs'))/100:0,rate=g('lcv')?n('lcv'):c.tax;
  const tb=c.uplift?base*1.1+duty:c.gstall?base+duty+F:base+duty,tax=tb*rate/100,total=G+F+duty+x+tax;
  const R=[[t('Goods','البضاعة'),G],[t('Freight and insurance','الشحن والتأمين'),F],[t(`Duty, ${r}%`,`الرسوم الجمركية، ${r}%`),duty]];if(c.us)R.push([`Section 301, ${12.5+n('lcs')}%`,x]);if(rate)R.push([`${c.taxname[0].toUpperCase()+c.taxname.slice(1)}${t(',','،')} ${rate}%`,tax]);R.push([t('Landed total','إجمالي تكلفة الوصول'),total]);
  g('lcd').replaceChildren(...R.map(([k,v],i)=>{const d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=f(v);b.dir='ltr';if(i===R.length-1)d.className='t';d.append(a,b);return d}));
  S=t(`Shipping to: ${box.dataset.n}\nGoods value: ${f(G)}\nMy estimate, landed: ${f(total)}\nProduct: `,`الشحن إلى: ${box.dataset.n}\nقيمة البضاعة: ${f(G)}\nتقديري للتكلفة الإجمالية: ${f(total)}\nالمنتج: `)};
box.addEventListener('input',run);run();g('lcb').onclick=()=>fillBrief(S)}
