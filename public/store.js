const IMAGES = {"hero": "images/hero.webp", "logo": "images/logo.webp", "box-lavender": "images/box-lavender.webp", "box-pink": "images/box-pink.webp", "box-gold": "images/box-gold.webp", "box-mega": "images/box-mega.webp", "lavender-dreams": "images/lavender-dreams.webp", "sunshine-scoop": "images/sunshine-scoop.webp", "matcha-bliss": "images/matcha-bliss.webp", "strawberry-crush": "images/strawberry-crush.webp", "blueberry-bliss": "images/blueberry-bliss.webp", "pearl-edition": "images/pearl-edition.webp", "banner": "images/banner.webp", "scoop-boxes": "images/scoop-boxes.webp", "menu": "images/menu.webp"};
const HI_RES = {"hero": "images/hero-4k.webp", "banner": "images/banner-4k.webp", "scoop-boxes": "images/scoop-boxes-4k.webp", "menu": "images/menu-4k.webp", "lavender": "images/lavender-4k.webp", "sunshine": "images/sunshine-4k.webp", "matcha": "images/matcha-4k.webp", "strawberry": "images/strawberry-4k.webp", "blueberry": "images/blueberry-4k.webp", "pearl": "images/pearl-4k.webp"};
const $=s=>document.querySelector(s),fmt=n=>'₹'+n.toLocaleString('en-IN');
const ld=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
const sv=()=>{try{localStorage.setItem('sh_cart',JSON.stringify(cart));localStorage.setItem('sh_wish',JSON.stringify(wish))}catch(e){}};
let cart=ld('sh_cart'),wish=ld('sh_wish'),mode='bag';
const bunny=(h=false)=>`<svg viewBox="0 0 100 110" aria-hidden="true"><ellipse cx="34" cy="30" rx="11" ry="26" fill="#fff" stroke="#E5D4F4" stroke-width="2"/><ellipse cx="34" cy="32" rx="5.5" ry="18" fill="#F7B9D0"/><ellipse cx="66" cy="30" rx="11" ry="26" fill="#fff" stroke="#E5D4F4" stroke-width="2"/><ellipse cx="66" cy="32" rx="5.5" ry="18" fill="#F7B9D0"/><ellipse cx="50" cy="72" rx="34" ry="30" fill="#fff" stroke="#E5D4F4" stroke-width="2"/><circle cx="38" cy="70" r="3.4" fill="#401A43"/><path d="M57 70q4-4 8 0" stroke="#401A43" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="80" rx="6" ry="4" fill="#FBC4D8"/><ellipse cx="70" cy="80" rx="6" ry="4" fill="#FBC4D8"/><path d="M46 80q4 4 8 0" stroke="#401A43" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M64 46l-9 7 3 9 9-7z M70 49l12-5-3 14z" fill="#AC78BA"/><circle cx="64" cy="52" r="4" fill="#C9A0DA"/>${h?'<path d="M50 100c-12-8-14-14-9-17 4-2 8 0 9 3 1-3 5-5 9-3 5 3 3 9-9 17z" fill="#E2639A"/>':''}</svg>`;
const gift=c=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c||'#AC78BA'}" stroke-width="1.5"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-3-5-7-3-5 0M12 8c3-5 7-3 5 0"/></svg>`;

const SC=[
 {id:'trial',name:'Trial Scoop',price:249,img:'box-lavender',bg:'linear-gradient(160deg,#F3EAFB,#E5D4F4)',items:'3–4 items',desc:'A small taste of Scoopheaven: 3–4 handpicked essentials.'},
 {id:'small',name:'Small Scoop',price:399,img:'box-pink',bg:'linear-gradient(160deg,#FBE8F0,#fff)',items:'5–6 items + Freebie',desc:'5–6 handpicked items plus a freebie.'},
 {id:'large',name:'Large Scoop',price:799,img:'box-gold',bg:'linear-gradient(160deg,#FFF6E9,#fff)',items:'9–13 items + Freebies',desc:'9–13 handpicked items plus freebies.'},
 {id:'mega',name:'Mega Scoop',price:1299,img:'box-mega',bg:'linear-gradient(160deg,#E5D4F4,#F3EAFB)',items:'17–19 items + Freebies',desc:'Our biggest surprise: 17–19 handpicked items plus freebies.',crown:1}];
const HP=[
 {id:'lav',name:'Lavender Dreams',color:'Lavender',price:299,img:'lavender-dreams',bg:'#F3EAFB'},
 {id:'sun',name:'Sunshine Scoop',color:'Yellow',price:299,img:'sunshine-scoop',bg:'#FFF6D9'},
 {id:'mat',name:'Matcha Bliss',color:'Green',price:299,img:'matcha-bliss',bg:'#EAF3DF'},
 {id:'str',name:'Strawberry Crush',color:'Pink',price:399,img:'strawberry-crush',bg:'#FBE8F0'},
 {id:'blu',name:'Blueberry Bliss',color:'Blue',price:349,img:'blueberry-bliss',bg:'#E6E9FA'},
 {id:'prl',name:'Pearl Edition',color:'White & Pink',price:249,img:'pearl-edition',bg:'#FDF3F6'}];
const ALL=[...SC.map(p=>({...p,type:'Mystery Scoop',color:''})),...HP.map(p=>({...p,type:'Gift Hamper'}))];
const MENU={'Hair & Accessories':['Scrunchie','Claw Clip','Hair Clip','Bracelet','Necklace','Phone Charms','Keychain','Bag Charm'],'Stationery':['Mini Diary','Diary','Pen','Highlighter','Stickers','Sticky Notes','Eraser'],'Cute Essentials':['Mini Bag','Coin Purse','Mini Purse','Paper Soap','Wet Wipes','Tumbler','Sleep Mask','Hot Water Bag','Foldable Fan']};
const FAQ=[['What is a Mystery Scoop?','A surprise box of handpicked cute essentials. You choose the size and your preferences guide the selection; exact items stay a surprise.'],['Can I choose my favourite colour?','Yes, you can pick a colour preference in Build Your Happiness. Preferences guide the curation and do not guarantee specific items.'],['Can I select specific products?','Mystery Scoops are curated by us. Hampers are shown with the contents in the photos.'],['Can I send a scoop as a gift?','You can add a personalised gift message at customization and checkout.'],['How long does delivery take?','[Placeholder: delivery timeline to be confirmed by Scoopheaven]'],['What is your return and exchange policy?','[Placeholder: return and exchange policy to be confirmed by Scoopheaven]']];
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

function grids(){
 $('#scoops').innerHTML=SC.map(p=>`<article class="sc" style="background:${p.bg}" tabindex="0" data-a="view" data-id="${p.id}" role="button" aria-label="${p.name} details">${p.crown?'<svg class="crown" viewBox="0 0 60 36" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 32L8 8l14 12 8-16 8 16 14-12 4 24z" fill="#fff6e9"/></svg>':''}<h3>${p.name}</h3><div class="pr">${fmt(p.price)}</div><img class="cutout" src="${pic(p)}" alt="" loading="lazy"><small>${p.items.replace(' + ','<br>+ ')}</small><span class="arrow"><i data-lucide="arrow-right" class="ic"></i></span></article>`).join('');
 $('#hamp').innerHTML=HP.map(p=>`<article class="hp glass" style="background:${p.bg}"><button class="heart ${wish.includes(p.id)?'on':''}" data-a="wish" data-id="${p.id}" aria-label="Save ${p.name} to wishlist"><i data-lucide="heart" class="ic"></i></button><div class="ph" style="background:${p.bg}" data-a="view" data-id="${p.id}" role="button" tabindex="0" aria-label="${p.name} details"><img class="${imageClass(p)}" src="${pic(p)}" alt="${p.name} gift hamper" loading="lazy"></div><div class="row"><div><b>${p.name}</b><span>${p.price?fmt(p.price):'Price to be confirmed'}</span><small class="hamper-copy">${HAMPER_INFO[p.id].copy}</small></div>${p.price?`<button class="bagbtn" data-a="add" data-id="${p.id}" aria-label="Add ${p.name} to bag"><i data-lucide="shopping-bag" class="ic"></i></button>`:''}</div></article>`).join('');
 $('#menubun').innerHTML=bunny();
 const ic={'Scrunchie':'circle-dot','Claw Clip':'paperclip','Bracelet':'circle','Mini Diary':'book-heart','Tumbler':'cup-soda'};
 $('#pills').innerHTML=['Scrunchie','Claw Clip','Bracelet','Mini Diary','Tumbler'].map(n=>`<span class="pill glass"><i data-lucide="${ic[n]}" class="ic"></i>${n}</span>`).join('')+`<button class="pill glass" data-a="menu">View Full Menu →</button>`;
 $('#cols').innerHTML=Object.entries(MENU).map(([k,v])=>`<div><h4>${k} ♡</h4><ul>${v.map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('');
 $('#faqs').innerHTML=FAQ.map(f=>`<details class="glass"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
}
function icons(){if(window.lucide)lucide.createIcons()}
function count(){$('#bc').textContent=cart.reduce((a,i)=>a+i.qty,0);$('#wc').textContent=wish.length;}
function toast(t,b){const e=$('#toast');e.innerHTML=bunny(b)+`<span>${t}</span>`;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}
function add(id,prefs,custom){
 const p=custom||find(id);if(!p||!p.price)return;
 const key=custom?custom.id:id,ex=cart.find(i=>i.id===key);
 ex?ex.qty++:cart.push({id:key,name:p.name,price:p.price,img:p.img,qty:1,prefs:prefs||''});
 sv();count();toast('Packed with a little love ♡');if($('#drawer').classList.contains('on'))draw();
}
function sub(){return cart.reduce((a,i)=>a+i.price*i.qty,0)}
function draw(){
 const d=$('#db'),f=$('#df');$('#dt').textContent=mode==='bag'?'Your Bag':'Wishlist ♡';
 if(mode==='bag'){
  if(!cart.length){d.innerHTML=`<div class="empty">${bunny()}<p style="margin-top:10px">Your bag is waiting for a little happiness.</p></div>`;f.innerHTML='';return}
  d.innerHTML=cart.map((i,n)=>`<div class="it"><img class="${imageClass(i)}" src="${pic(i)}" alt=""><div><b>${i.name}</b><small>${safe(i.prefs||'')}</small><div class="q"><button data-a="dec" data-id="${n}" aria-label="Decrease">−</button>${i.qty}<button data-a="inc" data-id="${n}" aria-label="Increase">+</button></div></div><div style="text-align:right">${fmt(i.price*i.qty)}<br><button data-a="rm" data-id="${n}" style="font-size:12px;text-decoration:underline">Remove</button></div></div>`).join('');
  f.innerHTML=`<div class="line2"><span>Subtotal</span><b>${fmt(sub())}</b></div><div class="line2"><small>Shipping</small><small>Calculated at checkout [placeholder]</small></div><button class="btn dark" style="justify-content:center" data-a="checkout">Checkout (demo)</button>`;
 }else{
  const w=wish.map(find).filter(Boolean);f.innerHTML='';
  d.innerHTML=w.length?w.map(p=>`<div class="it"><img class="${imageClass(p)}" src="${pic(p)}" alt=""><div><b>${p.name}</b><small>${p.price?fmt(p.price):'Price to be confirmed'}</small></div><div style="text-align:right">${p.price?`<button class="bagbtn" data-a="add" data-id="${p.id}" aria-label="Add to bag"><i data-lucide="shopping-bag" class="ic"></i></button>`:''}<br><button data-a="wish" data-id="${p.id}" style="font-size:12px;text-decoration:underline">Remove</button></div></div>`).join(''):`<div class="empty">${bunny()}<p style="margin-top:10px">No favourites yet. Tap a ♡ to save one.</p></div>`;
 }
 icons();
}
function drawer(m){mode=m;draw();$('#drawer').classList.add('on');$('#shade').classList.add('on');$('#drawer').setAttribute('aria-hidden','false')}
function closeD(){$('#drawer').classList.remove('on');$('#shade').classList.remove('on');$('#drawer').setAttribute('aria-hidden','true')}
function dlg(html){const d=$('#dlg');$('#dm').innerHTML=html;if(!d.open)d.showModal();icons()}
function wishT(id){const i=wish.indexOf(id);i<0?wish.push(id):wish.splice(i,1);sv();count();document.querySelectorAll(`.heart[data-id="${id}"]`).forEach(h=>{h.classList.toggle('on',i<0);h.classList.add('pop');setTimeout(()=>h.classList.remove('pop'),400)});if($('#drawer').classList.contains('on')&&mode==='wl')draw()}
function view(id){const p=find(id), info=HAMPER_INFO[id];dlg(`<div style="display:grid;gap:14px;text-align:center"><div style="background:${p.bg};border-radius:20px;padding:14px"><img class="${imageClass(p)}" src="${pic(p)}" alt="${p.name}" style="max-height:340px;margin:auto"></div><div><h3>${p.name}</h3><p>${p.price?fmt(p.price):'Price to be confirmed'} · ${p.type}${p.color?' · '+p.color:''}</p><p class="sub" style="margin:8px 0">${p.desc||info.copy}</p>${info?`<h4>Shown in the photo</h4><p>${info.items}</p><p class="note">Exact contents may vary.</p><button class="btn line" data-a="photo" data-id="${info.photo}">View 4K photo</button>`:''}${p.items?`<p><b>${p.items}</b></p><p class="note">Preferences guide the mystery selection and do not guarantee specific items.</p>`:''}</div>${p.price?`<div><button class="btn dark" data-a="addc" data-id="${p.id}">Add to bag</button>${p.items?` <button class="btn line" data-a="custom" data-id="${p.id}">Choose preferences</button>`:''}</div>`:''}</div>`)}

/* customizer */
const C={step:0,size:'trial',color:'',pref:new Set(),occ:'',msg:''};
const preferencesText = () => Array.from(C.pref).join(', ') || 'Surprise me';

function preferencePicker(){
  return `<p class="pref-intro">Pick any items you’d love to find. Leave the list blank for a surprise. Your picks guide the box, and exact contents may vary.</p>
    <p id="pref-count" role="status">${C.pref.size} selected</p>
    <div class="pref-groups">${Object.entries(MENU).map(([category,items])=>`<fieldset>
      <legend>${category}</legend><div class="pref-items">${items.map(item=>`<label>
        <input type="checkbox" name="scoop-preference" value="${safe(item)}" ${C.pref.has(item)?'checked':''}>
        <span>${item}</span>
      </label>`).join('')}</div>
    </fieldset>`).join('')}</div>`;
}
$('#dm').addEventListener('change',event=>{
  const input = event.target;
  if(input.name!=='scoop-preference' || C.step!==2)return;
  if(input.checked)C.pref.add(input.value);
  else C.pref.delete(input.value);
  $('#pref-count').textContent=`${C.pref.size} selected`;
});
const STEPS=[['Choose scoop size','size',SC.map(s=>[s.id,`${s.name} · ${fmt(s.price)}`])],['Choose your favourite colour','color',['Lavender','Baby pink','Yellow','Sage green','Blue','White','Surprise me'].map(x=>[x,x])],['Choose your item preferences','pref'],['Select the occasion','occ',['Birthday','Friendship','Anniversary','Self-care','Just because'].map(x=>[x,x])],['Add a gift message (optional)','msg'],['Review']];
function custom(){
 const s=STEPS[C.step],sz=SC.find(x=>x.id===C.size);
 let body='';
 if(s[1]==='pref')body=preferencePicker();
 else if(s[1]==='msg')body=`<textarea rows="4" maxlength="200" id="cm" placeholder="Write a little note…" aria-label="Gift message">${safe(C.msg)}</textarea>`;
 else if(C.step===5)body=`<div class="sum"><b>${sz.name} · ${fmt(sz.price)}</b><span>Colour: ${C.color||'Surprise me'}</span><span>Preferences: ${preferencesText()}</span><span>Occasion: ${C.occ||'Just because'}</span><span>Message: ${safe(C.msg||'None')}</span></div><p class="note">Your preferences guide the mystery scoop selection and do not guarantee specific items.</p>`;
 else body=`<div class="opts" role="group">${s[2].map(o=>`<button class="opt ${C[s[1]]===o[0]?'sel':''}" data-a="cset" data-k="${s[1]}" data-id="${o[0]}" aria-pressed="${C[s[1]]===o[0]}">${o[1]}</button>`).join('')}</div>`;
 dlg(`<p class="note" style="text-align:left">Step ${C.step+1} of 6</p><h3>${s[0]}</h3>${body}<div class="sum"><span>Live summary</span><b>${sz.name} · ${fmt(sz.price)}</b></div><div style="display:flex;justify-content:space-between;gap:10px">${C.step?'<button class="btn line" data-a="cback">Back</button>':'<span></span>'}${C.step<5?'<button class="btn dark" data-a="cnext">Next</button>':'<button class="btn dark" data-a="cadd">Add to bag</button>'}</div>`);
}
/* checkout */
function checkout(){closeD();dlg(`<span class="demo">Demo checkout: no payment is taken</span><h3>Checkout</h3><div class="fgrid"><input placeholder="Full name" aria-label="Full name" id="f1"><input type="email" placeholder="Email" aria-label="Email" id="f2"><input type="tel" placeholder="Phone number" aria-label="Phone" class="w"><input placeholder="Complete delivery address" aria-label="Address" class="w"><input placeholder="City" aria-label="City"><input placeholder="State" aria-label="State"><input placeholder="PIN code" inputmode="numeric" aria-label="PIN code"><span></span><textarea class="w" rows="2" placeholder="Gift message (optional)" aria-label="Gift message"></textarea></div><div class="sum">${cart.map(i=>`<div class="line2"><span>${i.name} × ${i.qty}${i.prefs?`<small class="checkout-prefs">${safe(i.prefs)}</small>`:''}</span><span>${fmt(i.price*i.qty)}</span></div>`).join('')}<div class="line2"><span>Shipping</span><span>[To be confirmed]</span></div><div class="line2"><b>Total</b><b>${fmt(sub())}</b></div></div><p class="note" style="margin:0 0 10px">UPI and online payment will be connected later.</p><button class="btn dark" data-a="place" style="width:100%;justify-content:center">Place demo order</button>`)}
function place(){const n=$('#f1').value.trim(),m=$('#f2').value.trim();if(!n||!m){toast('Please add your name and email');return}const id='SH-'+Math.floor(10000+Math.random()*89999);cart=[];sv();count();dlg(`<div style="text-align:center"><div style="width:110px;margin:auto">${bunny(true)}</div><h3>Thank you, ${n.replace(/[<>&"]/g,'')} ♡</h3><p>Demo order <b>${id}</b> placed. No payment was taken.</p><p class="note">Order confirmation emails come with the backend.</p></div>`)}
function track(){dlg(`<div style="text-align:center"><span class="demo">Demo tracking: illustrative only</span><div style="width:90px;margin:auto">${bunny()}</div><h3>Track your order</h3></div><div class="fgrid"><input placeholder="Order ID" aria-label="Order ID" id="t1"><input placeholder="Email or phone number" aria-label="Email or phone" id="t2"></div><button class="btn dark" data-a="tshow" style="width:100%;justify-content:center">Track</button><div id="tr"></div>`)}
function tshow(){$('#tr').innerHTML=`<div class="tl">${['Order Placed','Being Curated','Packed with Love','Shipped','Delivered'].map((s,i)=>`<div class="${i<3?'d':''}"><i></i>${s}</div>`).join('')}</div><p class="note">Example timeline. Real tracking arrives with the backend.</p>`}
function search(){dlg(`<h3>Search</h3><input id="q" type="search" placeholder="Scoops, hampers, colours, menu items…" aria-label="Search" autofocus><div id="sr"></div>`);$('#q').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();if(!q){$('#sr').innerHTML='';return}const r=ALL.filter(p=>(p.name+' '+p.color+' '+p.type).toLowerCase().includes(q)).map(p=>`<button class="res" data-a="view" data-id="${p.id}"><img class="${imageClass(p)}" src="${pic(p)}" alt=""><span><b>${p.name}</b><br><small>${p.price?fmt(p.price):'Price to be confirmed'}</small></span></button>`);const m=Object.entries(MENU).flatMap(([k,v])=>v.filter(i=>i.toLowerCase().includes(q)).map(i=>`<div class="res"><span>♡</span><span><b>${i}</b><br><small>Scoop Menu · ${k}</small></span></div>`));$('#sr').innerHTML=(r.concat(m).join(''))||'<p class="note">Nothing found yet. Try another word.</p>'})}

const A={
 add:id=>add(id),addc:id=>{add(id);$('#dlg').close()},wish:wishT,view,bag:()=>drawer('bag'),wl:()=>drawer('wl'),close:closeD,dclose:()=>$('#dlg').close(),
 inc:n=>{cart[n].qty++;sv();count();draw()},dec:n=>{cart[n].qty>1?cart[n].qty--:cart.splice(n,1);sv();count();draw()},rm:n=>{cart.splice(n,1);sv();count();draw()},
 custom:id=>{const scoop=SC.find(item=>item.id===id);if(scoop)C.size=scoop.id;C.step=scoop?1:0;custom()},cset:(v,t)=>{C[t.dataset.k]=v;custom()},cnext:()=>{const m=$('#cm');if(m)C.msg=m.value;C.step++;custom()},cback:()=>{const m=$('#cm');if(m)C.msg=m.value;C.step--;custom()},
 cadd:()=>{const z=SC.find(x=>x.id===C.size);add(null,`${C.color||'Surprise me'} · ${preferencesText()} · ${C.occ||'Just because'}${C.msg?' · Note: '+C.msg:''}`,{id:'custom-'+Date.now(),name:'Custom '+z.name,price:z.price,img:z.img});$('#dlg').close();drawer('bag')},
 checkout,place,track,tshow,search,photo:showPhoto,menu:()=>{const d=$('#fullmenu');d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'})},
 acct:()=>toast('Accounts arrive with the backend'),ph:()=>toast('Link coming soon')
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
