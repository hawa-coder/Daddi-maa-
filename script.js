const standardNavigation='<a href="about.html?v=site3">About</a><div class="nav-item"><button>Our Management <i></i></button><div class="dropdown"><a href="founder.html?v=site3">Our Founder</a><a href="board.html?v=site3">Board of Directors</a><a href="ceo.html?v=site3">Meet The CEO</a><a href="managing-committee.html?v=site3">Managing Committee</a></div></div><a href="community.html?v=site3">Daadi Maa Shares</a><div class="nav-item"><button>Products <i></i></button><div class="dropdown"><a href="products.html?v=site3#mixes">Recipe Blends</a><a href="products.html?v=site3#plain">Plain Spices</a><a href="products.html?v=site3#salt">Salt Range</a></div></div><a href="partners.html?v=site3">Partners</a><a href="recipes.html?v=site3">Recipes</a><a href="contact.html?v=site3">Contact Us</a>';
document.querySelectorAll('.main-nav').forEach(nav=>nav.innerHTML=standardNavigation);
const currentPage=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.main-nav a').forEach(link=>{if(new URL(link.href,location.href).pathname.split('/').pop()===currentPage){link.classList.add('is-current');link.setAttribute('aria-current','page')}});
document.querySelectorAll('.main-nav .nav-item').forEach(item=>{if(item.querySelector('a.is-current'))item.classList.add('has-current')});

const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));navigation.classList.toggle('open',!open);document.body.classList.toggle('menu-open',!open)});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}));
document.querySelectorAll('.nav-item>button').forEach(button=>button.addEventListener('click',()=>button.parentElement.classList.toggle('open')));

const slides=[...document.querySelectorAll('.hero-slide')];
const dots=[...document.querySelectorAll('.hero-dots button')];
let slideIndex=0;
function showSlide(index){slideIndex=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('active',i===slideIndex));dots.forEach((dot,i)=>dot.classList.toggle('active',i===slideIndex))}
if(slides.length){document.querySelector('.hero-arrow.next').addEventListener('click',()=>showSlide(slideIndex+1));document.querySelector('.hero-arrow.prev').addEventListener('click',()=>showSlide(slideIndex-1));dots.forEach((dot,i)=>dot.addEventListener('click',()=>showSlide(i)));let sliderTimer=setInterval(()=>showSlide(slideIndex+1),6500);document.querySelector('.hero').addEventListener('mouseenter',()=>clearInterval(sliderTimer))}

const filterButtons=[...document.querySelectorAll('[data-filter]')];
function filterProducts(category,query=''){filterButtons.forEach(button=>button.classList.toggle('active',button.dataset.filter===category&&!query));document.querySelectorAll('#product-grid article').forEach(card=>{const categoryMatch=category==='all'||card.dataset.category===category;const queryMatch=!query||card.textContent.toLowerCase().includes(query);card.hidden=!(categoryMatch&&queryMatch)})}
filterButtons.forEach(button=>button.addEventListener('click',()=>filterProducts(button.dataset.filter)));
document.querySelectorAll('[data-category-link]').forEach(link=>link.addEventListener('click',()=>filterProducts(link.dataset.categoryLink)));
const headerSearch=document.querySelector('#header-search');if(headerSearch)headerSearch.addEventListener('submit',event=>{event.preventDefault();const query=document.querySelector('#product-search').value.trim();if(document.querySelector('#product-grid')){filterProducts('all',query.toLowerCase());document.querySelector('#products').scrollIntoView({behavior:'smooth'})}else{location.href=`products.html?q=${encodeURIComponent(query)}`}});

const revealItems=document.querySelectorAll('.reveal');
if(revealItems.length){
  if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(item=>revealObserver.observe(item))}
  else revealItems.forEach(item=>item.classList.add('visible'));
}

const signup=document.querySelector('#signup-form');if(signup)signup.addEventListener('submit',event=>{event.preventDefault();event.currentTarget.querySelector('.success').hidden=false;event.currentTarget.querySelector('input').value=''});
document.querySelectorAll('#year').forEach(year=>year.textContent=new Date().getFullYear());
const params=new URLSearchParams(location.search);if(params.get('q')&&document.querySelector('#product-grid')){document.querySelector('#product-search').value=params.get('q');filterProducts('all',params.get('q').toLowerCase())}

const slugify=value=>value.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
document.querySelectorAll('.product-grid article').forEach(card=>{const title=card.querySelector('h3');const link=card.querySelector('a');if(title&&link){link.href=`product.html?id=${slugify(title.textContent)}`;link.textContent='View product →'}});
if(document.querySelector('.product-detail')){
  const detailSection=document.querySelector('.product-detail').closest('section');
  const orderSection=document.createElement('section');
  orderSection.className='order-section';orderSection.id='order-request';
  orderSection.innerHTML=`<div class="order-shell"><div class="order-intro"><p class="eyebrow">ORDER REQUEST</p><h2>Bring the flavour<br><span>home.</span></h2><p>Select your quantity and share your delivery details. Final price, stock and delivery charges will be confirmed on WhatsApp before the order is accepted.</p><div class="order-trust"><span>✓ No payment taken here</span><span>✓ Confirmation before dispatch</span><span>✓ WhatsApp: 0313 9646472</span></div></div><form class="order-form" id="order-form"><div class="order-product"><small>Selected product</small><strong id="order-product-name">Daadi Maa Product</strong></div><label>Pack size<select name="pack" required><option value="">Choose pack size</option><option>50 g</option><option>100 g</option><option>200 g</option><option>500 g</option></select></label><label>Quantity<div class="quantity-control"><button type="button" data-quantity="minus" aria-label="Decrease quantity">−</button><input name="quantity" type="number" min="1" max="99" value="1" required><button type="button" data-quantity="plus" aria-label="Increase quantity">+</button></div></label><label>Full name<input name="name" autocomplete="name" required placeholder="Your name"></label><label>Phone number<input name="phone" type="tel" autocomplete="tel" required placeholder="03XX XXXXXXX"></label><label>Delivery city<input name="city" autocomplete="address-level2" required placeholder="Your city"></label><label class="order-wide">Delivery address<textarea name="address" autocomplete="street-address" required placeholder="House, street and area"></textarea></label><label class="order-wide">Order notes<textarea name="notes" placeholder="Any preference or delivery instruction"></textarea></label><button class="order-submit order-wide" type="submit">Send order on WhatsApp <b>→</b></button><p class="order-message order-wide" role="status" hidden>WhatsApp opened with your order details. Please press Send there to submit your request.</p></form></div>`;
  detailSection.insertAdjacentElement('afterend',orderSection);
  const enquiryButton=document.querySelector('.detail-actions a:first-child');if(enquiryButton){enquiryButton.href='#order-request';enquiryButton.textContent='Order this product'}
  const orderName=document.querySelector('#order-product-name');setTimeout(()=>orderName.textContent=document.querySelector('#detail-name')?.textContent||'Daadi Maa Product',0);
  const quantityInput=orderSection.querySelector('[name="quantity"]');orderSection.querySelectorAll('[data-quantity]').forEach(button=>button.addEventListener('click',()=>{const change=button.dataset.quantity==='plus'?1:-1;quantityInput.value=Math.min(99,Math.max(1,Number(quantityInput.value||1)+change))}));
  orderSection.querySelector('#order-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;const data=new FormData(form);const message=`Daadi Maa Order Request\n\nProduct: ${orderName.textContent}\nPack size: ${data.get('pack')}\nQuantity: ${data.get('quantity')}\nCustomer: ${data.get('name')}\nPhone: ${data.get('phone')}\nCity: ${data.get('city')}\nAddress: ${data.get('address')}\nNotes: ${data.get('notes')||'None'}\n\nPlease confirm price, availability and delivery charges.`;form.querySelector('.order-message').hidden=false;window.open(`https://wa.me/923139646472?text=${encodeURIComponent(message)}`,'_blank','noopener')});
}
document.querySelectorAll('.main-nav>a').forEach(link=>{if(link.textContent.trim()==='Shop'){link.textContent='Partners';link.href='partners.html'}});
document.querySelectorAll('.range-category a[href^="#shop-"]').forEach(link=>link.addEventListener('click',()=>{const button=document.querySelector(link.getAttribute('href'));if(button)setTimeout(()=>button.click(),0)}));
const rangeRows=document.querySelectorAll('.range-category');if(rangeRows.length){rangeRows.forEach(row=>row.classList.add('range-motion'));if('IntersectionObserver' in window){const rangeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('range-visible');rangeObserver.unobserve(entry.target)}}),{threshold:.14});rangeRows.forEach(row=>rangeObserver.observe(row))}else rangeRows.forEach(row=>row.classList.add('range-visible'))}

document.querySelectorAll('.select-box select').forEach(select=>{const key=select.getAttribute('aria-label')==='Language'?'daadiLanguage':'daadiRegion';const saved=localStorage.getItem(key);if(saved&&[...select.options].some(option=>option.value===saved))select.value=saved;select.addEventListener('change',()=>{localStorage.setItem(key,select.value);if(key==='daadiLanguage'){document.documentElement.lang=select.value==='Urdu'?'ur':'en';document.documentElement.dir=select.value==='Urdu'?'rtl':'ltr';document.body.classList.toggle('urdu-mode',select.value==='Urdu')}})});
const contactNote=document.querySelector('.contact-grid');if(contactNote){const note=document.createElement('p');note.className='business-note';note.textContent='Contact details shown on this demonstration website must be replaced with verified business information before publication.';contactNote.prepend(note)}
document.title=document.title.replaceAll('Daddi Maa','Daadi Maa');const brandWalker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const brandNodes=[];while(brandWalker.nextNode())brandNodes.push(brandWalker.currentNode);brandNodes.forEach(node=>{if(!['SCRIPT','STYLE'].includes(node.parentElement?.tagName))node.nodeValue=node.nodeValue.replaceAll('Daddi Maa','Daadi Maa').replaceAll('DADDI MAA','DAADI MAA').replaceAll('daddimaa','daadimaa')});
if(location.pathname.endsWith('/about.html')||location.pathname.endsWith('about.html')){document.querySelectorAll('a[href="about.html#values"]').forEach(link=>{link.href='about.html#research';link.textContent='Research & Development'});document.querySelectorAll('a[href="about.html#quality"]').forEach(link=>link.textContent='Quality Operations')}
document.querySelectorAll('a[href^="mailto:hello@"],a[href^="tel:+923001234567"]').forEach(link=>{link.removeAttribute('href');link.textContent='Official contact details coming soon';link.classList.add('pending-detail')});
if(location.pathname.endsWith('contact.html'))document.querySelectorAll('#details p').forEach(item=>{if(/Phone|Office/.test(item.textContent))item.remove()});

const aboutMotionItems=document.querySelectorAll('.about-line-title,.about-feature,.core-values,.about-actions article,.about-footer');
if(aboutMotionItems.length){if('IntersectionObserver' in window){const aboutObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');aboutObserver.unobserve(entry.target)}}),{threshold:.15,rootMargin:'0px 0px -45px'});aboutMotionItems.forEach(item=>aboutObserver.observe(item))}else aboutMotionItems.forEach(item=>item.classList.add('is-visible'))}

if(document.body.classList.contains('home-page')){
  const homeGroups=[
    ['.welcome-grid>div:first-child','home-motion home-motion-left'],['.welcome-grid>div:last-child','home-motion home-motion-right'],
    ['.category-panel','home-motion'],['.section-title','home-motion'],['.product-grid article','home-motion'],
    ['.story-image','home-motion home-motion-left'],['.story-copy','home-motion home-motion-right'],
    ['.recipe-grid article','home-motion'],['.quality-grid article','home-motion'],['.community>div,.community>form','home-motion']
  ];
  homeGroups.forEach(([selector,names])=>document.querySelectorAll(selector).forEach(item=>item.classList.add(...names.split(' '))));
  const homeMotionItems=document.querySelectorAll('.home-motion');
  if('IntersectionObserver' in window){const homeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('motion-visible');homeObserver.unobserve(entry.target)}}),{threshold:.1,rootMargin:'0px 0px -35px'});homeMotionItems.forEach(item=>homeObserver.observe(item))}else homeMotionItems.forEach(item=>item.classList.add('motion-visible'));
}

if(document.querySelector('.director-grid')){
  const boardMotionItems=document.querySelectorAll('.leadership-title,.director-card,.board-replace-note,.board-actions article');
  boardMotionItems.forEach(item=>item.classList.add('board-motion'));
  if('IntersectionObserver' in window){const boardObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('board-visible');boardObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px'});boardMotionItems.forEach(item=>boardObserver.observe(item))}
  else boardMotionItems.forEach(item=>item.classList.add('board-visible'));
}

if(document.querySelector('.ceo-content')){
  const ceoMotionItems=document.querySelectorAll('.ceo-title,.ceo-intro,.ceo-photo,.ceo-copy,.ceo-page .board-actions article');
  ceoMotionItems.forEach(item=>item.classList.add('ceo-motion'));
  if('IntersectionObserver' in window){const ceoObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ceo-visible');ceoObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -45px'});ceoMotionItems.forEach(item=>ceoObserver.observe(item))}
  else ceoMotionItems.forEach(item=>item.classList.add('ceo-visible'));
}

if(document.querySelector('.committee-content')){
  const committeeMotionItems=document.querySelectorAll('.committee-content .leadership-title,.committee-intro,.committee-card,.committee-content .board-replace-note,.committee-page .board-actions article');
  committeeMotionItems.forEach(item=>item.classList.add('committee-motion'));
  if('IntersectionObserver' in window){const committeeObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('committee-visible');committeeObserver.unobserve(entry.target)}}),{threshold:.1,rootMargin:'0px 0px -45px'});committeeMotionItems.forEach(item=>committeeObserver.observe(item))}
  else committeeMotionItems.forEach(item=>item.classList.add('committee-visible'));
}

/* Consistent reveal animations for every remaining inner page. */
if(!document.body.classList.contains('home-page')){
  const animatedAlready='.about-line-title,.about-feature,.core-values,.about-actions article,.about-footer,.leadership-title,.director-card,.board-replace-note,.board-actions article,.ceo-title,.ceo-intro,.ceo-photo,.ceo-copy,.committee-intro,.committee-card';
  const siteGroups=[
    ['.page-hero>*,.about-banner-mark,.content-page>header,.section-title,.about-heading','site-motion'],
    ['.content-split>img,.about-story-image,.product-detail-image,.story-cards article:nth-child(odd)','site-motion site-motion-left'],
    ['.content-split>div,.about-story-copy,.product-detail-copy,.story-cards article:nth-child(even)','site-motion site-motion-right'],
    ['.product-grid article,.recipe-detail-grid article,.value-cards article,.timeline article,.quality-grid article,.about-value-grid article,.journey-line article,.contact-grid>*,.footer-main>div','site-motion site-motion-stagger'],
    ['.leader-profile .profile-photo','site-motion site-motion-left'],
    ['.leader-profile .profile-copy','site-motion site-motion-right']
  ];
  siteGroups.forEach(([selector,names])=>document.querySelectorAll(selector).forEach(item=>{if(!item.matches(animatedAlready)&&!item.closest('.director-card,.committee-card,.board-actions'))item.classList.add(...names.split(' '))}));
  const siteMotionItems=document.querySelectorAll('.site-motion');
  if('IntersectionObserver' in window){const siteObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('site-motion-visible');siteObserver.unobserve(entry.target)}}),{threshold:.1,rootMargin:'0px 0px -35px'});siteMotionItems.forEach(item=>siteObserver.observe(item))}
  else siteMotionItems.forEach(item=>item.classList.add('site-motion-visible'));
}
