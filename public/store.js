const IMAGES = {"hero": "images/hero.webp", "logo": "images/logo.webp", "box-lavender": "images/box-lavender.webp", "box-pink": "images/box-pink.webp", "box-gold": "images/box-gold.webp", "box-mega": "images/box-mega.webp", "lavender-dreams": "images/lavender-dreams.webp", "sunshine-scoop": "images/sunshine-scoop.webp", "matcha-bliss": "images/matcha-bliss.webp", "strawberry-crush": "images/strawberry-crush.webp", "blueberry-bliss": "images/blueberry-bliss.webp", "pearl-edition": "images/pearl-edition.webp", "banner": "images/banner.webp", "scoop-boxes": "images/scoop-boxes.webp", "menu": "images/menu.webp"};
const HI_RES = {"hero": "images/hero-4k.webp", "banner": "images/banner-4k.webp", "scoop-boxes": "images/scoop-boxes-4k.webp", "menu": "images/menu-4k.webp", "lavender": "images/lavender-4k.webp", "sunshine": "images/sunshine-4k.webp", "matcha": "images/matcha-4k.webp", "strawberry": "images/strawberry-4k.webp", "blueberry": "images/blueberry-4k.webp", "pearl": "images/pearl-4k.webp"};
const $=s=>document.querySelector(s),fmt=n=>'₹'+n.toLocaleString('en-IN');
const ld=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
const sv=()=>{try{localStorage.setItem('sh_cart',JSON.stringify(cart));localStorage.setItem('sh_wish',JSON.stringify(wish))}catch(e){}};
let cart=ld('sh_cart'),wish=ld('sh_wish'),mode='bag';
const bunny=(h=false)=>`<svg viewBox="0 0 100 110" aria-hidden="true"><ellipse cx="34" cy="30" rx="11" ry="26" fill="#fff" stroke="#E5D4F4" stroke-width="2"/><ellipse cx="34" cy="32" rx="5.5" ry="18" fill="#F7B9D0"/><ellipse cx="66" cy="30" rx="11" ry="26" fill="#fff" stroke="#E5D4F4" stroke-width="2"/><ellipse cx="66" cy="32" rx="5.5" ry="18" fill="#F7B9D0"/><ellipse cx="50" cy="72" rx="34" ry="30" fill="#fff" stroke="#E5D4F4" stroke-width="2"/><circle cx="38" cy="70" r="3.4" fill="#401A43"/><path d="M57 70q4-4 8 0" stroke="#401A43" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="80" rx="6" ry="4" fill="#FBC4D8"/><ellipse cx="70" cy="80" rx="6" ry="4" fill="#FBC4D8"/><path d="M46 80q4 4 8 0" stroke="#401A43" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M64 46l-9 7 3 9 9-7z M70 49l12-5-3 14z" fill="#AC78BA"/><circle cx="64" cy="52" r="4" fill="#C9A0DA"/>${h?'<path d="M50 100c-12-8-14-14-9-17 4-2 8 0 9 3 1-3 5-5 9-3 5 3 3 9-9 17z" fill="#E2639A"/>':''}</svg>`;
const gift=c=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c||'#AC78BA'}" stroke-width="1.5"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-3-5-7-3-5 0M12 8c3-5 7-3 5 0"/></svg>`;

const SC=[
 {id:'trial',slug:'trial-scoop',name:'Petite Scoop',preferenceLimit:1,compact:true,price:249,img:'box-lavender',bg:'linear-gradient(160deg,#F3EAFB,#E5D4F4)',items:'3–4 items',desc:'A small taste of Scoopheaven: 3–4 handpicked essentials.'},
 {id:'small',slug:'small-scoop',name:'Sweet Scoop',preferenceLimit:1,compact:true,price:399,img:'box-pink',bg:'linear-gradient(160deg,#FBE8F0,#fff)',items:'5–6 items + Freebie',desc:'5–6 handpicked items plus a freebie.'},
 {id:'large',slug:'large-scoop',name:'Deluxe Scoop',preferenceLimit:2,price:799,img:'box-gold',bg:'linear-gradient(160deg,#FFF6E9,#fff)',items:'9–13 items + Freebies',desc:'9–13 handpicked items plus freebies.'},
 {id:'mega',slug:'mega-scoop',name:'Jumbo Scoop',preferenceLimit:3,price:1299,img:'box-mega',bg:'linear-gradient(160deg,#E5D4F4,#F3EAFB)',items:'17–19 items + Freebies',desc:'Our biggest surprise: 17–19 handpicked items plus freebies.',crown:1}];
const HP=[
 {id:'lav',name:'Lavender Dreams',color:'Lavender',price:299,img:'lavender-dreams',bg:'#F3EAFB'},
 {id:'sun',name:'Sunshine Scoop',color:'Yellow',price:299,img:'sunshine-scoop',bg:'#FFF6D9'},
 {id:'mat',name:'Matcha Bliss',color:'Green',price:299,img:'matcha-bliss',bg:'#EAF3DF'},
 {id:'str',name:'Strawberry Crush',color:'Pink',price:399,img:'strawberry-crush',bg:'#FBE8F0'},
 {id:'blu',name:'Blueberry Bliss',color:'Blue',price:349,img:'blueberry-bliss',bg:'#E6E9FA'},
 {id:'prl',name:'Pearl Edition',color:'White & Pink',price:249,img:'pearl-edition',bg:'#FDF3F6'}];
const ALL=[...SC.map(p=>({...p,type:'Mystery Scoop',color:''})),...HP.map(p=>({...p,type:'Gift Hamper'}))];
const MENU={'Hair & Accessories':['Scrunchie','Claw Clip','Hair Clip','Bracelet','Necklace','Phone Charms','Keychain','Bag Charm'],'Stationery':['Mini Diary','Diary','Pen','Highlighter','Stickers','Sticky Notes','Eraser'],'Cute Essentials':['Mini Bag','Coin Purse','Mini Purse','Paper Soap','Wet Wipes','Tumbler','Sleep Mask','Hot Water Bag','Foldable Fan']};
const FAQ=[['What is a Mystery Scoop?','A surprise box of handpicked cute essentials. You choose the size and your preferences guide the selection; exact items stay a surprise.'],['Can I choose my favourite colour?','Yes, you can pick a colour preference in Build Your Happiness. Preferences guide the curation and do not guarantee specific items.'],['Can I select specific products?','Mystery Scoops are curated by us. Hampers are shown with the contents in the photos.'],['Can I send a scoop as a gift?','You can add a personalised gift message at customization and checkout.'],['How do I pay?','Scoopheaven accepts prepaid UPI only. Once we confirm your order and delivery fee, pay the exact total using the QR in Track Order or the QR we share in your WhatsApp conversation. Cash on delivery is unavailable.'],['How long does delivery take?','Share your PIN code with Scoopheaven. We’ll confirm delivery availability, the charge, and the estimated arrival before you pay.'],['What is your return and exchange policy?','Contact Scoopheaven on WhatsApp for help with a return, exchange, or damaged order. Include your tracking ID if you have one.']];
const pic = p => IMAGES[p.img];
const imageClass = p => p.img.startsWith('box-') ? 'cutout' : '';
const safe = value => String(value).replace(/[&<>"']/g, character =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);
const HAMPER_INFO = {
  lav: {photo:'lavender', copy:'Lavender and pink accessories in a lilac gift box.', items:'Printed scrunchie, lavender beaded bracelet, hair clips, flower accessory and paper soap.'},
  sun: {photo:'sunshine', copy:'A butter-yellow gift box with a matching ribbon.', items:'Lace-trimmed scrunchie, yellow beaded bracelet, pearl-style phone charm, flower accessory and paper soap.'},
  mat: {photo:'matcha', copy:'A sage-green gift box with pearl-style accents.', items:'Lace-trimmed scrunchie, green beaded bracelet, pearl-style phone charm, flower accessory and paper soap.'},
  str: {photo:'strawberry', copy:'A strawberry-pink box with floral and bow details.', items:'Printed scrunchie, pink beaded bracelet, beaded phone charm, star clips and paper soap.'},
  blu: {photo:'blueberry', copy:'A periwinkle box with lilac and pink accents.', items:'The collection photo shows a lavender scrunchie, pink beaded bracelet and decorative hair accessories.'},
  prl: {photo:'pearl', copy:'A white gift box with a pink satin ribbon.', items:'Printed scrunchie, star clips, a flower clip and a pearl-style phone charm.'}
};
const GALLERY = [
  ['lavender','Lavender Dreams','lavender-dreams'],
  ['strawberry','Strawberry Crush','strawberry-crush'],
  ['matcha','Matcha Bliss','matcha-bliss'],
  ['sunshine','Sunshine Scoop','sunshine-scoop'],
  ['pearl','Pearl Edition','pearl-edition'],
  ['banner','The hamper collection'],
  ['hero','Lavender gift-box unboxing'],
  ['scoop-boxes','Mystery Scoop box colours'],
  ['menu','Illustrated Scoop Menu']
];
function showPhoto(key){
  const label = GALLERY.find(([id])=>id===key)?.[1] || Object.values(HAMPER_INFO).find(info=>info.photo===key)?.copy || 'Product photo';
  const cutout = ['hero','scoop-boxes'].includes(key) ? 'cutout' : '';
  dlg(`<h3>${label}</h3><div class="photo-stage"><img class="${cutout}" src="${HI_RES[key]}" alt="${label}"></div>
    <a class="btn line" href="${HI_RES[key]}" download="scoopheaven-${key}-4k.webp">Download 4K photo</a>`);
}
function gallery(){
  $('#gallery-grid').innerHTML = GALLERY.map(([key,label,thumbnail=key]) => `<figure class="glass">
    <button class="photo-stage" data-a="photo" data-id="${key}" aria-label="View ${label} in 4K">
      <img class="${['hero','scoop-boxes'].includes(key)?'cutout':''}" src="${IMAGES[thumbnail]}" alt="${label}" loading="lazy">
    </button><figcaption>${label}</figcaption></figure>`).join('');
}
const find=id=>ALL.find(p=>p.id===id);

const productPath = p => '/products/'+(p.slug||p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''))+'/';

function catalogMatches(products, {q='',category='',price='',sort=''}={}){
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = products.filter(product=>{
    const info = HAMPER_INFO[product.id];
    const searchable = [product.name,product.type,product.color,product.desc,info?.copy,info?.items]
      .filter(Boolean).join(' ').toLowerCase();
    return (!category || product.type===category) && (!price || product.price<=Number(price)) &&
      words.every(word=>searchable.includes(word));
  });
  if(sort==='asc')matches.sort((first,second)=>first.price-second.price);
  if(sort==='desc')matches.sort((first,second)=>second.price-first.price);
  if(sort==='name')matches.sort((first,second)=>first.name.localeCompare(second.name));
  return matches;
}

function renderCatalog(filters){
 const products = catalogMatches(ALL,filters);
 const scoops = products.filter(product=>product.type==='Mystery Scoop');
 const hampers = products.filter(product=>product.type==='Gift Hamper');
 $('#mystery').hidden = !scoops.length;
 $('#hampers').hidden = !hampers.length;
 $('#shop-results').textContent = products.length
   ? products.length+' of '+ALL.length+' products'
   : 'No matching products. Try a different search or clear the filters.';
 $('#scoops').innerHTML=scoops.map(p=>`<article class="sc" style="background:${p.bg}" tabindex="0" data-a="view" data-id="${p.id}" role="button" aria-label="${p.name} details">${p.crown?'<svg class="crown" viewBox="0 0 60 36" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 32L8 8l14 12 8-16 8 16 14-12 4 24z" fill="#fff6e9"/></svg>':''}<h3>${p.name}</h3><div class="pr">${fmt(p.price)}</div><img class="cutout" src="${pic(p)}" alt="" loading="lazy"><small>${p.items.replace(' + ','<br>+ ')}</small><span class="arrow"><i data-lucide="arrow-right" class="ic"></i></span></article>`).join('');
 $('#hamp').innerHTML=hampers.map(p=>`<article class="hp glass" style="background:${p.bg}"><button class="heart ${wish.includes(p.id)?'on':''}" data-a="wish" data-id="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${wish.includes(p.id)}"><i data-lucide="heart" class="ic"></i></button><div class="ph" style="background:${p.bg}" data-a="view" data-id="${p.id}" role="button" tabindex="0" aria-label="${p.name} details"><img class="${imageClass(p)}" src="${pic(p)}" alt="${p.name} gift hamper" loading="lazy"></div><div class="row"><div><b><a href="${productPath(p)}">${p.name}</a></b><span>${p.price?fmt(p.price):'Price to be confirmed'}</span><small class="hamper-copy">${HAMPER_INFO[p.id].copy}</small></div>${p.price?`<button class="bagbtn" data-a="add" data-id="${p.id}" aria-label="Add ${p.name} to bag"><i data-lucide="shopping-bag" class="ic"></i></button>`:''}</div></article>`).join('');
 icons();
}

function bindCatalog(){
  const form = $('#shop-controls');
  function refresh(){renderCatalog(Object.fromEntries(new FormData(form)))}
  form.addEventListener('input',refresh);
  form.addEventListener('submit',event=>{event.preventDefault();refresh()});
  form.addEventListener('reset',()=>queueMicrotask(refresh));
  for(const link of document.querySelectorAll('a[href="#mystery"], a[href="#hampers"]')){
    link.addEventListener('click',()=>{
      form.reset();
      renderCatalog();
    });
  }
}
function grids(){
 renderCatalog();
 bindCatalog();
 $('#menubun').innerHTML=bunny();
 const ic={'Scrunchie':'circle-dot','Claw Clip':'paperclip','Bracelet':'circle','Mini Diary':'book-heart','Tumbler':'cup-soda'};
 $('#pills').innerHTML=['Scrunchie','Claw Clip','Bracelet','Mini Diary','Tumbler'].map(n=>`<span class="pill glass"><i data-lucide="${ic[n]}" class="ic"></i>${n}</span>`).join('')+`<button class="pill glass" data-a="menu">View Full Menu →</button>`;
 $('#cols').innerHTML=Object.entries(MENU).map(([k,v])=>`<div><h4>${k} ♡</h4><ul>${v.map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('');
 $('#faqs').innerHTML=FAQ.map(f=>`<details class="glass"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
}
function icons(){if(window.lucide)lucide.createIcons()}
function count(){
 const quantity=cart.reduce((total,item)=>total+item.qty,0);
 $('#bc').textContent=quantity;
 $('#wc').textContent=wish.length;
 const mobileCount=$('#mobile-bag-count');
 mobileCount.textContent=quantity;
 mobileCount.hidden=quantity===0;
}
function toast(t,b){const e=$('#toast');e.innerHTML=bunny(b)+`<span>${t}</span>`;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}
function add(id,prefs,custom){
 const p=custom||find(id);if(!p||!p.price)return;
 const key=custom?custom.id:id,ex=cart.find(i=>i.id===key);
 ex?ex.qty++:cart.push({id:key,name:p.name,price:p.price,img:p.img,qty:1,prefs:prefs||'',configuration:custom?.configuration});
 sv();count();toast('Packed with a little love ♡');if($('#drawer').classList.contains('on'))draw();
}
function sub(){return cart.reduce((a,i)=>a+i.price*i.qty,0)}
function whatsappOrderLink(lines){
  if(!/^[1-9][0-9]{7,14}$/.test(ORDER_WHATSAPP) || !lines.length)return '';
  const items = lines.map(line=>{
    const notes = line.prefs ? '\n   Preferences: '+line.prefs : '';
    return '• '+line.qty+' × '+line.name+' — '+fmt(line.price*line.qty)+notes;
  });
  const subtotal = lines.reduce((total,line)=>total+line.price*line.qty,0);
  const message = [
    'Hi Scoopheaven! I’d like to order:',
    '', ...items, '',
    'Items subtotal: '+fmt(subtotal),
    'Please confirm availability and the delivery total. Thank you!',
  ].join('\n');
  return 'https://wa.me/'+ORDER_WHATSAPP+'?text='+encodeURIComponent(message);
}
function draw(){
 const d=$('#db'),f=$('#df');$('#dt').textContent=mode==='bag'?'Your Bag':'Wishlist ♡';
 const count=cart.reduce((total,line)=>total+line.qty,0);
 $('#drawer').dataset.mode=mode;
 $('#bag-count-label').textContent=mode==='bag'?`${count} ${count===1?'item':'items'} in your bag`:'';
 if(mode==='bag'){
  if(!cart.length){d.innerHTML=`<div class="empty">${bunny()}<p style="margin-top:10px">Your bag is waiting for a little happiness.</p></div>`;f.innerHTML='';return}
  d.innerHTML=cart.map((i,n)=>`<div class="it"><img class="${imageClass(i)}" src="${pic(i)}" alt=""><div><b>${safe(i.name)}</b><small>${safe(i.prefs||'')}</small>${i.configuration?`<button class="bag-edit" data-a="cedit" data-id="${n}">Edit preferences</button>`:''}<div class="q"><button data-a="dec" data-id="${n}" aria-label="Decrease ${safe(i.name)} quantity">−</button>${i.qty}<button data-a="inc" data-id="${n}" aria-label="Increase ${safe(i.name)} quantity">+</button></div></div><div class="bag-line-total">${fmt(i.price*i.qty)}<br><button data-a="rm" data-id="${n}">Remove</button></div></div>`).join('');
  const whatsapp = whatsappOrderLink(cart);
  f.innerHTML=`<div class="line2 bag-subtotal"><span>Subtotal</span><b>${fmt(sub())}</b></div><div class="bag-order-actions"><small>Delivery is confirmed before prepaid UPI payment.</small>
    <button class="btn dark" type="button" data-a="checkout">Continue to checkout</button>
    ${whatsapp?`<a class="btn line whatsapp-order" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Order on WhatsApp ↗</a>`:''}</div>`;
 }else{
  const w=wish.map(find).filter(Boolean);f.innerHTML='';
  d.innerHTML=w.length?w.map(p=>`<div class="it"><img class="${imageClass(p)}" src="${pic(p)}" alt=""><div><b>${p.name}</b><small>${p.price?fmt(p.price):'Price to be confirmed'}</small></div><div style="text-align:right">${p.price?`<button class="bagbtn" data-a="add" data-id="${p.id}" aria-label="Add to bag"><i data-lucide="shopping-bag" class="ic"></i></button>`:''}<br><button data-a="wish" data-id="${p.id}" style="font-size:12px;text-decoration:underline">Remove</button></div></div>`).join(''):`<div class="empty">${bunny()}<p style="margin-top:10px">No favourites yet. Tap a ♡ to save one.</p></div>`;
 }
 icons();
}
function drawer(m){mode=m;draw();$('#drawer').classList.add('on');$('#shade').classList.add('on');$('#drawer').setAttribute('aria-hidden','false')}
function closeD(){$('#drawer').classList.remove('on');$('#shade').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true')}
function dlg(html, screen=''){
 const d=$('#dlg');
 d.classList.remove('quick-dialog');
 d.dataset.screen=screen;
 $('#dm').innerHTML=html;
 d.scrollTop=0;
 if(!d.open)d.showModal();
 icons();
}
function wishT(id){const i=wish.indexOf(id);i<0?wish.push(id):wish.splice(i,1);sv();count();document.querySelectorAll(`.heart[data-id="${id}"]`).forEach(h=>{h.classList.toggle('on',i<0);h.setAttribute('aria-pressed',String(i<0));h.classList.add('pop');setTimeout(()=>h.classList.remove('pop'),400)});if($('#drawer').classList.contains('on')&&mode==='wl')draw()}
const matchaAngles=['Front view','Side view','Closer front view','Closed box'];

function matchaGallery(){
 return `<div class="matcha-gallery">
   <div class="matcha-turn matcha-render" data-angle="0" role="img" aria-label="${matchaAngles[0]} of the Matcha Bliss box"><span>Drag to change view</span></div>
   <div class="matcha-thumbs" aria-label="Packaging angles">${matchaAngles.map((angle,index)=>`<button type="button" class="matcha-render" data-angle="${index}" aria-label="${angle}" aria-pressed="${index===0}"></button>`).join('')}</div>
 </div>`;
}

function bindMatchaGallery(){
 const stage=$('.matcha-turn');
 const thumbs=[...document.querySelectorAll('.matcha-thumbs button')];
 function setAngle(angle){
   stage.dataset.angle=angle;
   stage.setAttribute('aria-label',matchaAngles[angle]+' of the Matcha Bliss box');
   thumbs.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===angle)));
 }
 thumbs.forEach((button,index)=>button.addEventListener('click',()=>setAngle(index)));
 let start;
 stage.addEventListener('pointerdown',event=>{
   if(!event.isPrimary||event.button!==0)return;
   start=event.clientX;
   stage.setPointerCapture(event.pointerId);
 });
 stage.addEventListener('pointerup',event=>{
   if(start===undefined)return;
   const delta=event.clientX-start;
   if(Math.abs(delta)>24)setAngle((Number(stage.dataset.angle)+(delta<0?1:3))%4);
   start=undefined;
 });
 stage.addEventListener('pointercancel',()=>{start=undefined});
}

function view(id){
 const p=find(id);if(!p)return;
 const info=HAMPER_INFO[id];
 dlg(`<div class="quick-view">
   <div class="quick-body">
     <header class="quick-title"><p class="detail-category">${p.type}${p.color?' · '+p.color:''}</p><h3>${p.name}</h3><p class="quick-price">${p.price?fmt(p.price):'Price to be confirmed'}</p><p class="quick-description">${p.desc||info?.copy||''}</p></header>
     ${id==='mat'?matchaGallery():`<div class="quick-image" style="background:${p.bg}"><img class="${imageClass(p)}" src="${pic(p)}" alt="${p.name}"></div>`}
     <div class="quick-copy">
       ${info?`<h4>What’s inside</h4><ul class="quick-contents">${info.items.replace(/\.$/,'').split(/, | and /).map(item=>`<li>${safe(item)}</li>`).join('')}</ul><p class="note">Exact contents may vary.</p><div class="product-media-actions"><button class="btn line" data-a="photo" data-id="${info.photo}">View product photo</button><button class="btn line" data-a="preview" data-id="${info.photo}">Explore packaging colours</button></div>`:''}
       ${p.items?`<p><b>${p.items}</b></p><p class="note">Preferences guide the selection. Exact items are a surprise.</p>`:''}
       <p class="product-terms">Prepaid UPI only. Delivery charges and availability are confirmed before payment.</p>
       <a class="product-page-link" href="${productPath(p)}">Open product page ↗</a>
     </div>
   </div>
   <div class="quick-actions">${p.price?`<button class="btn dark" data-a="addc" data-id="${p.id}">Add to bag · ${fmt(p.price)}</button>
     ${p.items?`<button class="btn line" data-a="custom" data-id="${p.id}">Choose preferences</button>`:''}`:''}</div>
 </div>`,'product');
 $('#dlg').classList.add('quick-dialog');
 if(id==='mat')bindMatchaGallery();
}

/* customizer */
const C={step:0,size:'trial',color:'',pref:new Set(),occ:'',msg:'',editId:null};
const scoopColours=[['Lavender','#c8ade1'],['Baby pink','#ecaac1'],['Yellow','#f4d48b'],['Sage green','#b6c38b'],['Blue','#aebde8'],['White','#f4e9e2'],['Surprise me','#fff']];
const occasions=['Birthday','Friendship','Anniversary','Self-care','Just because'];
const compactPreferences=new Set(['Scrunchie','Hair Clip','Bracelet','Phone Charms','Keychain','Pen','Stickers','Sticky Notes','Eraser','Paper Soap']);
const preferencesText=()=>Array.from(C.pref).join(', ')||'Surprise me';
const examplePicks=['Scrunchie','Paper Soap','Bracelet','Hair Clip'];
const itemAsset=item=>'images/scoop-items/'+item.toLowerCase().replaceAll(' ','-')+'.webp';

function scoopTray(){
 const examples=[...examplePicks.filter(item=>!C.pref.has(item))];
 const items=[...C.pref,...examples].slice(0,4);
 return items.map(item=>`<li class="scoop-slot${C.pref.has(item)?' requested':''}">
   <img src="${itemAsset(item)}" alt="" width="144" height="144">
   <span>${safe(item)}</span>
   <small>${C.pref.has(item)?'Requested':'Example'}</small>
 </li>`).join('');
}

function scoopPreview(size){
 return `<section class="scoop-lab" aria-labelledby="scoop-lab-title">
   <header><div><h4 id="scoop-lab-title">Peek inside</h4><p>${size.name} · ${size.items}</p></div><span class="scoop-lab-bunny" aria-hidden="true">${bunny(true)}</span></header>
   <ul class="scoop-tray" aria-label="Example preview and your requested items">${scoopTray()}</ul>
   <p class="scoop-lab-note">Preview only. We’ll try to include your requests when available. Exact contents vary.</p>
 </section>`;
}

function availablePreferences(size){
 return Object.entries(MENU).map(([category,items])=>[
   category,size.compact?items.filter(item=>compactPreferences.has(item)):items,
 ]).filter(([,items])=>items.length);
}

function setBuilderSize(id){
 const size=SC.find(item=>item.id===id);
 C.size=size.id;
 const allowed=new Set(availablePreferences(size).flatMap(([,items])=>items));
 C.pref=new Set(Array.from(C.pref).filter(item=>allowed.has(item)).slice(0,size.preferenceLimit));
}

function startBuilder(id, line){
 const stored=line?.configuration;
 Object.assign(C,{step:id?1:0,size:id||'trial',color:stored?.color||'',pref:new Set(stored?.items||[]),occ:stored?.occasion||'',msg:stored?.message||'',editId:line?.id||null});
 setBuilderSize(C.size);
 closeD();
 custom();
}

function preferencePicker(){
 const size=SC.find(item=>item.id===C.size);
 const limit=size.preferenceLimit;
 return `<div class="builder-preferences">
   ${scoopPreview(size)}
   <fieldset><legend>Choose up to ${limit} ${limit===1?'preference':'preferences'}</legend><p class="note">We’ll try to include your preferred items, subject to availability. Specific items are not guaranteed.</p>
   <p id="pref-count" role="status">${C.pref.size} of ${limit} selected</p>
   ${availablePreferences(size).map(([category,items],index)=>`<details class="builder-items" ${index===0?'open':''}><summary>${category}</summary><div class="pref-items item-picks">${items.map(item=>`<label><input type="checkbox" name="scoop-preference" value="${safe(item)}" ${C.pref.has(item)?'checked':C.pref.size>=limit?'disabled':''}><span><img src="${itemAsset(item)}" alt="" width="144" height="144" loading="lazy"><b>${item}</b></span></label>`).join('')}</div></details>`).join('')}</fieldset>
   <fieldset><legend>Pick a colour</legend><div class="builder-swatches">${scoopColours.map(([label,colour])=>`<label><input type="radio" name="scoop-colour" value="${label}" ${(C.color||'Surprise me')===label?'checked':''}><span style="--swatch:${colour}">${label}</span></label>`).join('')}</div></fieldset>
   <label>Occasion (optional)<select name="scoop-occasion"><option value="">Choose an occasion</option>${occasions.map(label=>`<option ${C.occ===label?'selected':''}>${label}</option>`).join('')}</select></label>
   <label>Gift note (optional)<textarea rows="2" maxlength="200" id="cm">${safe(C.msg)}</textarea></label>
 </div>`;
}

$('#dm').addEventListener('change',event=>{
 const input=event.target;
 if(C.step!==1)return;
 if(input.name==='scoop-colour')C.color=input.value;
 if(input.name==='scoop-occasion')C.occ=input.value;
 if(input.name==='scoop-preference'){
   const limit=SC.find(item=>item.id===C.size).preferenceLimit;
   if(input.checked && C.pref.size>=limit)input.checked=false;
   if(input.checked)C.pref.add(input.value);
   else C.pref.delete(input.value);
   $('#pref-count').textContent=`${C.pref.size} of ${limit} selected`;
   $('.scoop-tray').innerHTML=scoopTray();
   $('#dm').querySelectorAll('[name="scoop-preference"]').forEach(choice=>{
     choice.disabled=!choice.checked && C.pref.size>=limit;
   });
 }
});

function moveBuilder(offset){
 const message=$('#cm');
 if(message)C.msg=message.value;
 C.step+=offset;
 custom();
}

function custom(){
 const size=SC.find(item=>item.id===C.size);
 const headings=['Choose your scoop size','Scoop preferences','Review your scoop'];
 const progress=`<ol class="builder-progress" aria-label="Builder progress">${['Size','Preferences','Review'].map((label,index)=>`<li ${index===C.step?'aria-current="step"':''}><span>${index+1}</span>${label}</li>`).join('')}</ol>`;
 const masthead=`<div class="builder-masthead">
   <button type="button" data-a="dclose" aria-label="Back to the shop"><i data-lucide="menu"></i></button>
   <div class="builder-brand"><span aria-hidden="true">୨୧</span><strong>Scoopheaven</strong><small>Kawaii Boutique</small></div>
   <div class="builder-tools"><button type="button" data-a="search" aria-label="Search"><i data-lucide="search"></i></button><button type="button" data-a="builderbag" aria-label="Shopping bag"><i data-lucide="shopping-bag"></i></button></div>
 </div>`;
 const banner=C.step===0
   ?`<div class="builder-banner"><div><p>Build a</p><b>Scoop</b><span>Create your own mystery box, curated just for you ♡</span></div><img src="images/builder-bunny.webp" width="340" height="300" alt=""></div>`
   :C.step===1
     ?`<div class="builder-banner preference-banner"><div><b>Scoop<br>preferences</b><span>Tell us which kawaii delights you’d love to find.</span></div><img src="images/lavender-dreams.webp" width="340" height="300" alt=""></div>`
     :'';
 let body;
 if(C.step===0){
   body=`<div class="builder-sizes" aria-label="Scoop size">${SC.map(item=>`<button type="button" data-a="cset" data-id="${item.id}" aria-pressed="${item.id===C.size}" style="background:${item.bg}"><img class="cutout" src="${pic(item)}" alt=""><span><strong>${item.name}</strong><b>${fmt(item.price)}</b><small>${item.items}</small></span></button>`).join('')}</div><div class="builder-size-preview">${scoopPreview(size)}</div>`;
 }else if(C.step===1){
   body=preferencePicker();
 }else{
   body=`${scoopPreview(size)}<div class="builder-review"><img class="cutout" src="${pic(size)}" alt=""><div><strong>${size.name} · ${fmt(size.price)}</strong><p>${safe(C.color||'Surprise me')} · ${safe(preferencesText())}</p>${C.occ?`<p>${safe(C.occ)}</p>`:''}${C.msg?`<p>Gift note: ${safe(C.msg)}</p>`:''}</div></div>`;
 }
 const label=C.step===2?(C.editId?'Save changes':'Add to bag'):C.step===1?'Review scoop':'Continue';
 const nextAction=C.step===2?'cadd':'cnext';
 dlg(`${masthead}${C.step===0?banner:''}${progress}${C.step===1?banner:''}<header class="builder-heading${C.step===1?' visually-hidden':''}"><h3>${headings[C.step]}</h3>${C.step===0?'<p>Bigger scoop, more kawaii surprises! ♡</p>':''}</header>${body}<div class="builder-actions">${C.step?'<button class="btn line" data-a="cback">Back</button>':''}<button class="btn dark" data-a="${nextAction}">${label} · ${fmt(size.price)}</button></div>`,'builder');
}

function saveBuilder(){
 const size=SC.find(item=>item.id===C.size);
 const configuration={size:size.id,color:C.color,items:Array.from(C.pref),occasion:C.occ,message:C.msg};
 const prefs=`${C.color||'Surprise me'} · ${preferencesText()} · ${C.occ||'Just because'}${C.msg?' · Note: '+C.msg:''}`;
 const name='Custom '+size.name;
 const line=cart.find(item=>item.id===C.editId);
 if(line){
   Object.assign(line,{name,price:size.price,img:size.img,prefs,configuration});
   sv();
 }else{
   add(null,prefs,{id:'custom-'+crypto.randomUUID(),name,price:size.price,img:size.img,configuration});
 }
 $('#dlg').close();
 drawer('bag');
}
/* Orders */
const ORDER_STATUS = {
  received:'Request received', confirmed:'Confirmed', packing:'Being packed',
  shipped:'Shipped', delivered:'Delivered', cancelled:'Cancelled',
};
let pendingRequest;
let submittingOrder = false;

async function orderAPI(payload){
  const result = await fetch(ORDER_ENDPOINT, {
    method:'POST',
    headers:{'Content-Type':'application/json',Authorization:'Bearer '+ORDER_ANON_KEY,apikey:ORDER_ANON_KEY},
    body:JSON.stringify(payload),
    signal:AbortSignal.timeout(15000),
  });
  const data = await result.json();
  if(!result.ok)throw new Error(data.error || 'The order service is unavailable. Try again shortly.');
  return data;
}

function checkout(){
  if(!cart.length)return;
  closeD();
  dlg(`<header class="checkout-heading"><div class="checkout-brand">Scoopheaven ♡</div><img src="images/builder-bunny.webp" alt="" width="108" height="100"><h3>Checkout</h3><p><span>1</span> Delivery details</p></header>
    <form id="order-form">
      <div class="fgrid">
        <label class="w">Full name<input name="name" autocomplete="name" minlength="2" maxlength="100" required></label>
        <label class="w">Email<input name="email" type="email" autocomplete="email" maxlength="150" required></label>
        <label>Mobile number<input name="phone" type="tel" autocomplete="tel-national" pattern="[6-9][0-9]{9}" maxlength="10" required></label>
        <label>PIN code<input name="pin" autocomplete="postal-code" inputmode="numeric" pattern="[1-9][0-9]{5}" maxlength="6" required></label>
        <label class="w">Delivery address<textarea name="address" rows="2" autocomplete="street-address" minlength="6" maxlength="350" required></textarea></label>
        <label>City<input name="city" autocomplete="address-level2" minlength="2" maxlength="80" required></label>
        <label>State<input name="state" autocomplete="address-level1" minlength="2" maxlength="80" required></label>
        <details class="w checkout-gift"><summary>Add a gift note</summary><textarea name="gift" aria-label="Gift note" rows="2" maxlength="200"></textarea></details>
      </div>
      <div class="sum"><h4>Order summary</h4>${cart.map(line=>`<div class="line2 checkout-line"><img class="${imageClass(line)}" src="${pic(line)}" alt=""><span>${safe(line.name)} × ${line.qty}${line.prefs?`<small class="checkout-prefs">${safe(line.prefs)}</small>`:''}</span><span>${fmt(line.price*line.qty)}</span></div>`).join('')}
        <div class="line2"><span>Delivery</span><span>To be confirmed</span></div>
        <div class="line2"><b>Items subtotal</b><b>${fmt(sub())}</b></div>
      </div>
      <p class="order-error" role="status"></p>
      <div class="checkout-submit"><p class="note">Delivery is confirmed before prepaid UPI payment.</p><button class="btn dark" type="submit">Request order</button></div>
    </form>`,'checkout');
}

async function place(form){
  if(submittingOrder || !cart.length)return;
  const message = form.querySelector('.order-error');
  const button = form.querySelector('button[type=submit]');
  const lines = cart.map(line=>({line,quantity:line.qty}));
  const items = lines.map(({line,quantity})=>({
    sku:line.id.startsWith('custom-') ? SC.find(product=>product.img===line.img)?.id : line.id,
    quantity, preferences:line.prefs || '',
  }));
  if(items.some(item=>!item.sku || item.quantity>10) || items.length>20){
    message.textContent='Use up to 20 bag lines, with no more than 10 boxes per line.';
    return;
  }
  const {email,gift,...contact} = Object.fromEntries(new FormData(form));
  const payload = {action:'submit',email,gift,contact,items};
  const fingerprint = JSON.stringify(payload);
  if(pendingRequest?.fingerprint!==fingerprint)pendingRequest={fingerprint,id:crypto.randomUUID()};
  submittingOrder = true;
  message.textContent = '';
  button.disabled = true;
  button.textContent = 'Sending…';
  try {
    const order = await orderAPI({...payload,requestId:pendingRequest.id});
    pendingRequest = null;
    for(const {line,quantity} of lines){
      if(cart.includes(line))line.qty-=quantity;
    }
    cart = cart.filter(line=>line.qty>0);
    sv();
    count();
    if($('#drawer').classList.contains('on'))closeD();
    dlg(`<h3>Order request received ♡</h3>
      <p>Save your tracking ID and use it with your email to check the status.</p>
      <div class="sum"><span>Tracking ID</span><output class="tracking-id">${safe(order.id)}</output>
        <span>Items subtotal <b>${fmt(order.subtotal)}</b></span></div>
      <p class="order-help">Check Track Order after we confirm the delivery charge. Your UPI QR and exact total will appear there. No payment has been collected yet.</p>`);
  } catch(error) {
    message.textContent = error.name==='TimeoutError' || error instanceof TypeError
      ? 'We couldn’t confirm the request. Try again with the same details to avoid a duplicate.'
      : error.message;
  } finally {
    submittingOrder = false;
    button.disabled = false;
    button.textContent = 'Submit order request';
  }
}

function track(){
  dlg(`<h3>Track your order</h3><form id="track-form">
    <div class="fgrid">
      <label class="w">Tracking ID<input name="id" autocomplete="off" maxlength="36" required></label>
      <label class="w">Order email<input type="email" name="email" autocomplete="email" maxlength="150" required></label>
    </div>
    <button class="btn dark" type="submit">Check status</button>
    <div id="tr" role="status"></div>
  </form>`);
}

function canShowUpiPayment(order){
  return order.status==='confirmed' && order.paymentStatus==='awaiting_payment' &&
    Number.isInteger(order.deliveryFee) && order.deliveryFee>=0 &&
    Number.isInteger(order.subtotal) && order.subtotal>0;
}

function upiPaymentDetails(order){
  if(!canShowUpiPayment(order))return '';
  const total = fmt(order.subtotal+order.deliveryFee);
  const message = encodeURIComponent('Hi Scoopheaven, I paid '+total+' by UPI for order '+order.id+
    '. My UPI transaction reference is: ');
  return `<section class="upi-payment" aria-labelledby="upi-payment-title">
    <h4 id="upi-payment-title">Pay ${total} by UPI</h4>
    <p>Scan the QR with your UPI app, check the recipient, and enter the exact amount. If you’re on your phone, save the QR and open it in your UPI app.</p>
    <img src="/images/upi-payment-qr.jpg" width="1080" height="927" alt="Scoopheaven UPI payment QR code">
    <div class="upi-payment-actions">
      <a class="btn line" href="/images/upi-payment-qr.jpg" download="scoopheaven-upi-qr.jpg">Save payment QR</a>
      <a class="btn dark" href="https://wa.me/${ORDER_WHATSAPP}?text=${message}" target="_blank" rel="noopener noreferrer">Share UPI reference ↗</a>
    </div>
    <p class="product-terms">Send the reference after you pay. Scoopheaven checks the payment before dispatch.</p>
  </section>`;
}

function courierLink(value){
  if(!value)return '';
  try{
    const url = new URL(value);
    return url.protocol==='https:' && !url.username && !url.password ? url.href : '';
  }catch{return ''}
}

async function showTracking(form){
  const output = form.querySelector('#tr');
  const button = form.querySelector('button[type=submit]');
  const {id,email} = Object.fromEntries(new FormData(form));
  button.disabled = true;
  output.textContent = 'Checking…';
  try {
    const order = await orderAPI({action:'track',id:id.trim(),email});
    const fees = Number.isInteger(order.deliveryFee)
      ? `<span>Delivery ${fmt(order.deliveryFee)}</span><b>Total ${fmt(order.subtotal+order.deliveryFee)}</b>`
      : '<span>Delivery charge to be confirmed</span>';
    const paymentLabel = {awaiting_payment:'Awaiting payment',paid:'Payment verified',refunded:'Refund recorded'};
    const courier = courierLink(order.courierTrackingUrl);
    output.innerHTML=`<div class="sum"><b>${safe(ORDER_STATUS[order.status] || order.status)}</b>
      <span>Items subtotal ${fmt(order.subtotal)}</span>${fees}
      <span>${paymentLabel[order.paymentStatus] || 'Payment to be confirmed'}</span></div>
      ${upiPaymentDetails(order)}${courier?`<a class="btn line" href="${safe(courier)}" target="_blank" rel="noopener noreferrer">Track with courier ↗</a>`:''}`;
  } catch(error) {
    output.textContent = error instanceof TypeError ? 'Tracking is temporarily unavailable.' : error.message;
  } finally {
    button.disabled = false;
  }
}
document.addEventListener('submit',event=>{
  if(event.target.id==='order-form'){event.preventDefault();place(event.target)}
  if(event.target.id==='track-form'){event.preventDefault();showTracking(event.target)}
});
function search(){dlg(`<h3>Search</h3><input id="q" type="search" placeholder="Scoops, hampers, colours, menu items…" aria-label="Search" autofocus><div id="sr"></div>`);$('#q').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();if(!q){$('#sr').innerHTML='';return}const r=ALL.filter(p=>(p.name+' '+p.color+' '+p.type).toLowerCase().includes(q)).map(p=>`<button class="res" data-a="view" data-id="${p.id}"><img class="${imageClass(p)}" src="${pic(p)}" alt=""><span><b>${p.name}</b><br><small>${p.price?fmt(p.price):'Price to be confirmed'}</small></span></button>`);const m=Object.entries(MENU).flatMap(([k,v])=>v.filter(i=>i.toLowerCase().includes(q)).map(i=>`<div class="res"><span>♡</span><span><b>${i}</b><br><small>Scoop Menu · ${k}</small></span></div>`));$('#sr').innerHTML=(r.concat(m).join(''))||'<p class="note">Nothing found yet. Try another word.</p>'})}

const A={
 add:id=>add(id),addc:id=>{add(id);$('#dlg').close()},wish:wishT,view,bag:()=>drawer('bag'),wl:()=>drawer('wl'),close:closeD,dclose:()=>$('#dlg').close(),
 inc:n=>{cart[n].qty++;sv();count();draw()},dec:n=>{cart[n].qty>1?cart[n].qty--:cart.splice(n,1);sv();count();draw()},rm:n=>{cart.splice(n,1);sv();count();draw()},
 custom:id=>startBuilder(SC.find(item=>item.id===id)?.id),
 cset:(id,button)=>{
   setBuilderSize(id);
   button.parentElement.querySelectorAll('[aria-pressed]').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
   const size=SC.find(item=>item.id===id);
   $('.builder-size-preview').innerHTML=scoopPreview(size);
   $('.builder-actions .btn.dark').textContent='Continue · '+fmt(size.price);
 },
 cnext:()=>moveBuilder(1),cback:()=>moveBuilder(-1),cadd:saveBuilder,
 builderbag:()=>{$('#dlg').close();drawer('bag')},
 cedit:index=>{const line=cart[index];if(line?.configuration)startBuilder(line.configuration.size,line)},
 preview:colour=>{$('#dlg').close();document.querySelector('[data-box-colour="'+colour+'"]')?.click();$('#box-preview').scrollIntoView()},
 checkout,track,search,photo:showPhoto,menu:()=>{const d=$('#fullmenu');d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'})},
};
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-a]');
 if(t){const a=t.dataset.a;if(t.tagName==='A')e.preventDefault();if(a==='wish'||a==='add'||a==='addc')e.stopPropagation();A[a]&&A[a](t.dataset.id,t);$('#links').classList.remove('on');return}
 if(e.target.id==='shade')closeD();
 if(e.target.id==='dlg')$('#dlg').close();
 if(e.target.closest('a[href^="#"]'))$('#links').classList.remove('on');
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button][data-a]')){e.preventDefault();A[e.target.dataset.a](e.target.dataset.id,e.target)}if(e.key==='Escape')closeD()});
$('#burger').addEventListener('click',e=>{const o=$('#links').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',o)});
grids();gallery();count();icons();
$('#support-whatsapp').href = 'https://wa.me/'+ORDER_WHATSAPP;
const storefrontRequest = new URLSearchParams(location.search);
const productRequest = storefrontRequest.get('product');
if(productRequest && find(productRequest))view(productRequest);
else if(storefrontRequest.get('open')==='builder')startBuilder();
else if(storefrontRequest.get('open')==='bag')drawer('bag');
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08}):null;
document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));

function installScrollMotion(){
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(hover: hover) and (pointer: fine)');
  const dialog = $('#dlg');
  const drawer = $('#drawer');
  const clamp = (value,min,max) => Math.min(max,Math.max(min,value));
  const maxScroll = () => Math.max(0,document.documentElement.scrollHeight - innerHeight);
  let wheelFrame = 0;
  let wheelTarget = scrollY;
  let lastWheelTime = 0;

  function stopWheel(){
    if(wheelFrame)cancelAnimationFrame(wheelFrame);
    wheelFrame = 0;
    lastWheelTime = 0;
  }
  function animateWheel(now){
    wheelFrame = 0;
    const elapsed = lastWheelTime ? clamp(now-lastWheelTime,1,48) : 16;
    lastWheelTime = now;
    wheelTarget = clamp(wheelTarget,0,maxScroll());
    const remaining = wheelTarget-scrollY;
    if(Math.abs(remaining)<=1){
      window.scrollTo({top:wheelTarget,behavior:'instant'});
      lastWheelTime = 0;
      return;
    }
    const eased = Math.max(1,Math.abs(remaining)*(1-Math.exp(-elapsed/105)));
    window.scrollTo({top:scrollY+Math.sign(remaining)*Math.min(eased,Math.abs(remaining)),behavior:'instant'});
    wheelFrame = requestAnimationFrame(animateWheel);
  }
  function smoothWheel(event){
    if(!desktop.matches || reduced.matches || event.defaultPrevented || !event.cancelable ||
       event.ctrlKey || event.metaKey || event.shiftKey || !event.deltaY ||
       Math.abs(event.deltaX)>=Math.abs(event.deltaY) || dialog.open || drawer.classList.contains('on') ||
       event.target.closest('input,textarea,select,[contenteditable=true]'))return;
    for(let el=event.target;el instanceof HTMLElement && el!==document.body;el=el.parentElement){
      if(el.scrollHeight>el.clientHeight+1 && /auto|scroll/.test(getComputedStyle(el).overflowY))return;
    }
    const limit = maxScroll();
    if(limit===0 || (!wheelFrame && (event.deltaY<0 ? scrollY<=0 : scrollY>=limit-1)))return;
    event.preventDefault();
    const unit = event.deltaMode===1 ? 16 : event.deltaMode===2 ? innerHeight : 1;
    if(!wheelFrame)wheelTarget = scrollY;
    wheelTarget = clamp(wheelTarget+event.deltaY*unit,0,limit);
    if(!wheelFrame)wheelFrame = requestAnimationFrame(animateWheel);
  }

  addEventListener('wheel',smoothWheel,{passive:false});
  addEventListener('pointerdown',stopWheel,{passive:true});
  addEventListener('keydown',stopWheel);
  reduced.addEventListener('change',stopWheel);
  const overlays = new MutationObserver(stopWheel);
  overlays.observe(dialog,{attributes:true,attributeFilter:['open']});
  overlays.observe(drawer,{attributes:true,attributeFilter:['class']});
}
installScrollMotion();
