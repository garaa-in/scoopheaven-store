import {readFile, mkdir, writeFile} from 'node:fs/promises';
import vm from 'node:vm';

const publicDir = new URL('../public/', import.meta.url);
const source = await readFile(new URL('store.js', publicDir), 'utf8');
const catalogSource = source.slice(0, source.indexOf('function showPhoto'));
const {products, images, photos, details, safe} = vm.runInNewContext(
  catalogSource+'\n({products:ALL, images:IMAGES, photos:HI_RES, details:HAMPER_INFO, safe})',
);
const origin = 'https://scoopheaven-store.onrender.com';
const money = price => '₹'+price.toLocaleString('en-IN');
const slug = product => product.slug || product.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const path = product => '/products/'+slug(product)+'/';
const collections = [
  {
    slug:'mystery-scoops', type:'Mystery Scoop', title:'Mystery Scoop Boxes from ₹249',
    description:'Compare four Mystery Scoop box sizes and personalise your surprise with colour and item preferences.',
    intro:'Choose a Petite, Sweet, Deluxe or Jumbo Scoop. Pick a colour and select the items you’d most like to find, or leave the preferences blank for a surprise.',
    help:'Petite and Sweet allow one preference from a selection of small items. Deluxe allows two preferences and Jumbo allows three. We’ll try to include your picks, subject to availability.',
  },
  {
    slug:'gift-hampers', type:'Gift Hamper', title:'Gift Hampers Under ₹500',
    description:'Browse six pastel gift hampers under ₹500, including Pearl Edition, Matcha Bliss and Strawberry Crush. See product photos, prices and pictured contents.',
    intro:'Browse colour-themed gift boxes for birthdays, thank-you gifts and little surprises. See the product photos for accessories such as scrunchies, clips and beaded bracelets. The listed prices cover the boxes. Scoopheaven confirms delivery charges separately.',
    help:'Choose Pearl Edition for a white-and-pink palette, Sunshine Scoop for yellow, or Matcha Bliss for sage green. If you prefer a surprise with a gift note and item preferences, explore the Mystery Scoops.',
  },
];
const collectionPath = collection => '/collections/'+collection.slug+'/';
const allUrls = [origin+'/', ...collections.map(collection=>origin+collectionPath(collection))];
const boutiqueHead = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/boutique.css">`;
const mobileNav = `<div class="mobile-shop-nav" role="navigation" aria-label="Mobile shopping">
  <a href="/">Home</a><a href="/#shop">Shop</a><a href="/?open=builder">Build</a><a href="/?open=bag">Bag</a>
</div>`;

for(const product of products){
  const hamper = details[product.id];
  const description = product.desc || hamper.copy;
  const image = '/'+images[product.img];
  const url = origin+path(product);
  const category = hamper ? 'Gift Hampers' : 'Mystery Scoops';
  const collection = collections.find(candidate=>candidate.type===product.type);
  const anchor = hamper ? 'hampers' : 'mystery';
  const productSchema = {
    '@context':'https://schema.org','@type':'Product',
    name:product.name, description, image:origin+image, sku:product.id,
    brand:{'@type':'Brand',name:'Scoopheaven'},
    offers:{'@type':'Offer',url,priceCurrency:'INR',price:product.price},
  };
  const schema = {'@context':'https://schema.org','@graph':[productSchema,{
    '@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'Home',item:origin+'/'},
      {'@type':'ListItem',position:2,name:category,item:origin+collectionPath(collection)},
      {'@type':'ListItem',position:3,name:product.name,item:url},
    ],
  }]};
  delete productSchema['@context'];
  const folder = new URL('products/' +slug(product)+'/',publicDir);
  await mkdir(folder,{recursive:true});
  await writeFile(new URL('index.html',folder),`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(product.name)} | Scoopheaven</title>
<meta name="description" content="${safe(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="product"><meta property="og:title" content="${safe(product.name)} | Scoopheaven">
<meta property="og:description" content="${safe(description)}"><meta property="og:image" content="${origin+image}">
${boutiqueHead}
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head><body>
<header class="detail-header wrap"><a class="logo" href="/"><img src="/images/logo.webp" alt=""><span>Scoopheaven</span></a><a class="btn line" href="/#shop">Shop all</a></header>
<main class="detail-page wrap">
  <p class="detail-crumb"><a href="/">Home</a> › <a href="${collectionPath(collection)}">${category}</a> › ${safe(product.name)}</p>
  <article class="detail-layout glass">
    <div class="detail-image" style="background:${product.bg}"><img src="${image}" alt="${safe(product.name)} gift box"></div>
    <div class="detail-copy"><p class="detail-category">${category}${product.color?' · '+safe(product.color):''}</p>
      <h1>${safe(product.name)}</h1><p class="detail-price">${money(product.price)}</p>
      <p>${safe(description)}</p>
      ${hamper?`<h2>What’s inside</h2><p>${safe(hamper.items)}</p>`:`<h2>What’s inside</h2><p>${safe(product.items)}. Choose your favourites to guide the selection.</p>`}
      <p class="product-terms">Exact contents may vary. Prepaid UPI only. Scoopheaven confirms delivery charges and availability before you pay.</p>
      <div class="detail-actions"><a class="btn dark" href="/?product=${product.id}#${anchor}">Choose this box · ${money(product.price)}</a>${hamper?`<a class="btn line" href="/?box=${hamper.photo}#box-preview">Explore in 3D</a><a class="product-page-link" href="/${photos[hamper.photo]}" target="_blank" rel="noopener">View 4K photo</a>`:''}</div>
    </div>
  </article>
  <section class="detail-related"><h2>Explore more ${category.toLowerCase()}</h2><ul>${products.filter(other=>other.type===product.type&&other.id!==product.id).slice(0,3).map(other=>`<li><a href="${path(other)}">${safe(other.name)} <span>${money(other.price)}</span></a></li>`).join('')}</ul></section>
</main><footer><p class="copy"><a href="/#faq">Order help</a> · <a href="/#contact">Contact Scoopheaven</a></p></footer>
${mobileNav}</body></html>
`,'utf8');
  allUrls.push(url);
}
for(const collection of collections){
  const url = origin+collectionPath(collection);
  const listing = products.filter(product=>product.type===collection.type);
  const other = collections.find(candidate=>candidate!==collection);
  const folder = new URL(collectionPath(collection).slice(1),publicDir);
  await mkdir(folder,{recursive:true});
  const schema = {'@context':'https://schema.org','@type':'CollectionPage',name:collection.title,url,
    description:collection.description,mainEntity:{'@type':'ItemList',itemListElement:listing.map((product,index)=>({
      '@type':'ListItem',position:index+1,url:origin+path(product),name:product.name,
    }))}};
  await writeFile(new URL('index.html',folder),`<!doctype html>
<html lang="en-IN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(collection.title)} | Scoopheaven</title>
<meta name="description" content="${safe(collection.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:title" content="${safe(collection.title)} | Scoopheaven">
<meta property="og:description" content="${safe(collection.description)}"><meta property="og:image" content="${origin}/images/scoopheaven-share-v2.jpg">
${boutiqueHead}
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head><body>
<header class="detail-header wrap"><a class="logo" href="/"><img src="/images/logo.webp" alt=""><span>Scoopheaven</span></a><a class="btn line" href="/#shop">Shop all</a></header>
<main class="wrap collection-page">
  <p class="detail-crumb"><a href="/">Home</a> › ${safe(collection.title)}</p>
  <h1>${safe(collection.title)}</h1><p class="collection-intro">${safe(collection.intro)}</p>
  <ul class="collection-products">${listing.map(product=>`<li class="glass"><a href="${path(product)}">
    <img src="/${images[product.img]}" alt="${safe(product.name)} gift box" loading="lazy">
    <span><strong>${safe(product.name)}</strong><b>${money(product.price)}</b></span>
    <small>${safe(product.items||details[product.id].copy)}</small></a></li>`).join('')}</ul>
  <section class="collection-help"><h2>How to choose a box</h2><p>${safe(collection.help)}</p>
  <p><a href="${collectionPath(other)}">${safe(other.title)} →</a> · <a href="/#menu">View the Scoop Menu</a></p></section>
</main><footer><p class="copy"><a href="/#faq">Order help</a> · <a href="/#contact">Contact Scoopheaven</a></p></footer>
${mobileNav}</body></html>
`,'utf8');
}
await writeFile(new URL('sitemap.xml',publicDir),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+allUrls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
await writeFile(new URL('robots.txt',publicDir),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
console.log('Generated '+products.length+' product pages, 2 collections, and the sitemap.');
