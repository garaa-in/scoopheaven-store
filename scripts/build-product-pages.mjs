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
const slug = product => product.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const path = product => '/products/'+slug(product)+'/';
const allUrls = [origin+'/'];

for(const product of products){
  const hamper = details[product.id];
  const description = product.desc || hamper.copy;
  const image = '/'+images[product.img];
  const url = origin+path(product);
  const category = hamper ? 'Gift Hampers' : 'Mystery Scoops';
  const anchor = hamper ? 'hampers' : 'mystery';
  const schema = {
    '@context':'https://schema.org','@type':'Product',
    name:product.name, description, image:origin+image, sku:product.id,
    brand:{'@type':'Brand',name:'Scoopheaven'},
    offers:{'@type':'Offer',url,priceCurrency:'INR',price:product.price},
  };
  const folder = new URL('products/'+slug(product)+'/',publicDir);
  await mkdir(folder,{recursive:true});
  await writeFile(new URL('index.html',folder),`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(product.name)} | Scoopheaven</title>
<meta name="description" content="${safe(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="product"><meta property="og:title" content="${safe(product.name)} | Scoopheaven">
<meta property="og:description" content="${safe(description)}"><meta property="og:image" content="${origin+image}">
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
</head><body>
<header class="detail-header wrap"><a class="logo" href="/"><img src="/images/logo.webp" alt=""><span>Scoopheaven</span></a><a class="btn line" href="/#shop">Shop all</a></header>
<main class="detail-page wrap">
  <p class="detail-crumb"><a href="/">Home</a> › <a href="/#${anchor}">${category}</a> › ${safe(product.name)}</p>
  <article class="detail-layout glass">
    <div class="detail-image" style="background:${product.bg}"><img src="${image}" alt="${safe(product.name)} gift box"></div>
    <div class="detail-copy"><p class="detail-category">${category}${product.color?' · '+safe(product.color):''}</p>
      <h1>${safe(product.name)}</h1><p class="detail-price">${money(product.price)}</p>
      <p>${safe(description)}</p>
      ${hamper?`<h2>Shown in the photo</h2><p>${safe(hamper.items)}</p>`:`<h2>What’s inside</h2><p>${safe(product.items)}. Choose your favourites to guide the selection.</p>`}
      <p class="product-terms">Exact contents may vary. Prepaid UPI only. Scoopheaven confirms delivery charges and availability before you pay.</p>
      <div class="detail-actions"><a class="btn dark" href="/?product=${product.id}#${anchor}">Choose this box ↗</a>${hamper?`<a class="btn line" href="/${photos[hamper.photo]}" target="_blank" rel="noopener">View 4K photo</a>`:''}</div>
    </div>
  </article>
  <section class="detail-related"><h2>Explore more ${category.toLowerCase()}</h2><ul>${products.filter(other=>other.type===product.type&&other.id!==product.id).slice(0,3).map(other=>`<li><a href="${path(other)}">${safe(other.name)} <span>${money(other.price)}</span></a></li>`).join('')}</ul></section>
</main><footer><p class="copy"><a href="/#faq">Order help</a> · <a href="/#contact">Contact Scoopheaven</a></p></footer>
</body></html>
`,'utf8');
  allUrls.push(url);
}
await writeFile(new URL('sitemap.xml',publicDir),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+allUrls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
await writeFile(new URL('robots.txt',publicDir),'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
console.log('Generated '+products.length+' product pages and the sitemap.');
