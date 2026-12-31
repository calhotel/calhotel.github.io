const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'Close':'Menu';});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.textContent='Menu';}));}
async function cmsData(path){try{const response=await fetch(path,{cache:'no-store'});if(!response.ok)throw new Error('Unavailable');return await response.json();}catch(e){return null;}}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function renderCms(){
 const destinations=document.querySelector('#destinations-list');
 if(destinations){const items=await cmsData('/data/destinations.json');destinations.innerHTML=Array.isArray(items)&&items.length?items.filter(x=>x.published!==false).map((x,i)=>'<article class="destination-cms-item"><span>'+String(i+1).padStart(2,'0')+' / '+esc(x.country)+'</span><h2>'+(x.name==='Liverpool'?'<a class="destination-detail-link" href="/liverpool.html">'+esc(x.name)+' <span aria-hidden="true">↗</span></a>':esc(x.name))+'</h2><p>'+esc(x.summary)+(x.address?'<br>'+esc(x.address):'')+'</p><b>'+(x.name==='Liverpool'?'<a href="/liverpool.html">Explore Liverpool ↗</a>':(x.map_url?'<a href="'+esc(x.map_url)+'" target="_blank" rel="noopener">View location ↗</a>':'<a href="contact.html">Enquire for details ↗</a>'))+'</b></article>').join(''):'<p>Destination details are being prepared.</p>';}
 const liverpoolGrid=document.querySelector('#liverpool-photo-grid');
 if(liverpoolGrid){const photos=await cmsData('/data/gallery.json');const liverpool=Array.isArray(photos)?photos.filter(x=>x.published!==false&&x.destination==='Liverpool'&&x.photo):[];liverpoolGrid.innerHTML=liverpool.map(x=>'<figure><img loading="lazy" src="'+esc(x.photo)+'" alt="'+esc(x.title||'CAL Hotel Liverpool')+'"><figcaption>'+esc(x.title||'Liverpool')+'</figcaption></figure>').join('')||'<p>Photographs will appear here once published.</p>';}
 const rooms=document.querySelector('#rooms-list');
 if(rooms){const items=await cmsData('/data/rooms.json');rooms.innerHTML=Array.isArray(items)&&items.length?items.filter(x=>x.published!==false).map((x,i)=>'<article>'+(x.photo?'<img class="cms-room-photo" src="'+esc(x.photo)+'" alt="'+esc(x.room_name)+'">':'')+'<span>'+String(i+1).padStart(2,'0')+' / '+esc(x.destination||'ALL DESTINATIONS')+'</span><h2>'+esc(x.room_name)+'</h2><p>'+esc(x.description)+'</p>'+(x.max_guests?'<small>Maximum guests: '+esc(x.max_guests)+'</small>':'<small>Occupancy to be confirmed by the property.</small>')+'</article>').join(''):'<p>Room categories will appear here once published.</p>';}
 const offers=document.querySelector('#offers-list');
 if(offers){const items=await cmsData('/data/offers.json');const live=Array.isArray(items)?items.filter(x=>x.active):[];offers.innerHTML=live.length?live.map(x=>'<article class="cms-card">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.title)+'">':'')+'<div class="eyebrow">'+esc(x.destination||'CAL HOTEL')+'</div><h2>'+esc(x.title)+'</h2><p>'+esc(x.description)+'</p><small>'+esc(x.terms)+'</small></article>').join(''):'<div class="feature-panel"><h2>No current offers published.</h2><p>Contact the team for availability and any current packages at your chosen destination.</p><a class="btn primary" href="mailto:cal.hotel@gmx.co.uk">Ask about offers</a></div>';}
 const faq=document.querySelector('#faq-list');
 if(faq){const items=await cmsData('/data/faqs.json');faq.innerHTML=Array.isArray(items)?items.filter(x=>x.published!==false).map(x=>'<details><summary>'+esc(x.question)+'</summary><p>'+esc(x.answer)+'</p></details>').join(''):'<p>FAQs are temporarily unavailable.</p>';}
 const reviews=document.querySelector('#reviews-list');
 if(reviews){const items=await cmsData('/data/reviews.json');const live=Array.isArray(items)?items.filter(x=>x.published&&x.verified):[];reviews.innerHTML=live.map(x=>'<article class="verified-review"><div class="review-source">'+esc(x.source)+' · '+esc(x.destination)+' · '+esc(x.date)+'</div><div class="review-stars" aria-label="'+esc(x.rating)+' out of 5 stars">'+('★'.repeat(Math.max(0,Math.min(5,Number(x.rating)||0))))+'</div><h2>'+esc(x.title)+'</h2><p>'+esc(x.excerpt)+'</p><a class="goldlink" href="'+esc(x.source_url)+'" target="_blank" rel="noopener">Read original review ↗</a></article>').join('')||'<p>No verified guest reviews are currently published.</p>';}
 const dining=document.querySelector('#dining-list');
 if(dining){const items=await cmsData('/data/dining.json');const live=Array.isArray(items)?items.filter(x=>x.published!==false):[];dining.innerHTML=live.length?live.map(x=>'<article class="cms-card">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.name)+'">':'')+'<div class="eyebrow">'+esc(x.destination||'CAL HOTEL')+'</div><h2>'+esc(x.name)+'</h2><p>'+esc(x.description)+'</p>'+(x.menu_file?'<a class="goldlink" href="'+esc(x.menu_file)+'">View menu ↗</a>':'')+'</article>').join(''):'<div class="feature-panel"><h2>Dining details by destination.</h2><p>Menus and current dining services will appear here when published by the local team.</p><a class="btn primary" href="mailto:cal.hotel@gmx.co.uk?subject=Dining%20Enquiry">Ask about dining</a></div>';}
 const facilities=document.querySelector('#facilities-list');
 if(facilities){const items=await cmsData('/data/facilities.json');const live=Array.isArray(items)?items.filter(x=>x.available&&x.name):[];facilities.innerHTML=live.length?live.map(x=>'<article class="destination-cms-item">'+(x.image?'<img class="cms-room-photo" src="'+esc(x.image)+'" alt="'+esc(x.name)+'">':'')+'<span>'+esc(x.destination||'CAL HOTEL')+'</span><h2>'+esc(x.name)+'</h2><p>'+esc(x.description)+'</p></article>').join(''):'<p>Facilities are listed by destination once the local team has confirmed their availability.</p>';}
 const wellness=document.querySelector('#wellness-list');
 if(wellness){const items=await cmsData('/data/facilities.json');const live=Array.isArray(items)?items.filter(x=>x.available&&/spa|wellness|pool|fitness|gym|sauna|treatment/i.test(x.name||'')):[];wellness.innerHTML=live.length?live.map(x=>'<article class="cms-card">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.name)+'">':'')+'<div class="eyebrow">'+esc(x.destination||'CAL HOTEL')+'</div><h2>'+esc(x.name)+'</h2><p>'+esc(x.description)+'</p></article>').join(''):'<div class="feature-panel"><h2>Wellness by destination.</h2><p>Current wellness services and facilities will appear here when confirmed and published by the local team.</p><a class="btn primary" href="mailto:cal.hotel@gmx.co.uk?subject=Wellness%20Enquiry">Ask about wellness</a></div>';}
 const gallery=document.querySelector('#gallery-list');
 if(gallery){const [roomsData,destData,galleryData]=await Promise.all([cmsData('/data/rooms.json'),cmsData('/data/destinations.json'),cmsData('/data/gallery.json')]);const imgs=[...(Array.isArray(roomsData)?roomsData.map(x=>({src:x.photo,alt:x.room_name})):[]),...(Array.isArray(destData)?destData.map(x=>({src:x.hero_image,alt:x.name})):[]),...(Array.isArray(galleryData)?galleryData.filter(x=>x.published!==false).map(x=>({src:x.photo,alt:x.title||x.destination})):[])].filter(x=>x.src);gallery.innerHTML=imgs.map(x=>'<figure><img loading="lazy" src="'+esc(x.src)+'" alt="'+esc(x.alt)+'"><figcaption>'+esc(x.alt)+'</figcaption></figure>').join('');}
}
renderCms();
const booking=document.querySelector('#bookingForm');
if(booking){
 const children=document.querySelector('#children'),ages=document.querySelector('#childAges'),adults=document.querySelector('#adults'),rooms=document.querySelector('#rooms'),advice=document.querySelector('#roomAdvice'),arrival=document.querySelector('#arrival'),departure=document.querySelector('#departure'),title=document.querySelector('#suggestedRoomTitle'),hidden=document.querySelector('#suggestedRoom');
 const refresh=()=>{
  const a=Math.max(1,Math.min(20,Number(adults.value)||1)),n=Math.max(0,Math.min(20,Number(children.value)||0)),r=Math.max(1,Math.min(10,Number(rooms.value)||1));
  adults.value=a;children.value=n;rooms.value=r;
  ages.innerHTML='';
  for(let i=1;i<=n;i++){const field=document.createElement('div');field.className='field';const label=document.createElement('label');label.textContent='Age of child '+i;label.htmlFor='child_age_'+i;const input=document.createElement('input');input.type='number';input.min='0';input.max='17';input.step='1';input.required=true;input.name='child_age_'+i;input.id='child_age_'+i;input.placeholder='Age';field.append(label,input);ages.append(field);}
  let suggested='Twin room',detail='Based on two adults, a twin room is suggested to provide separate beds. Final suitability and availability are confirmed by the hotel team.';
  if(a===1&&n===0){suggested='Single room';detail='Based on one adult, a single room is suggested. The property will confirm the exact layout, capacity and availability.';}
  else if(a===2&&n===0){suggested='Twin room';detail='Based on two adults, a twin room is suggested to provide separate beds. You can request another bed arrangement below.';}
  else if(a+n<=2&&n>0){suggested='Twin room or family room';detail='A twin room or family room may be suitable depending on the child’s age and the property’s verified occupancy rules.';}
  else if(a+n<=4){suggested='Family room';detail='A family room is the first suggestion for this party size. The property must confirm its actual guest capacity; more than one room may be needed.';}
  else{suggested='Multiple rooms / larger suite';detail='For this party size, the team should review multiple rooms or a larger suite. No single-room capacity is assumed.';}
  if(r>1){detail+=' You have requested '+r+' rooms; the team will check the combination.';}
  title.textContent=suggested;advice.textContent=detail;hidden.value=suggested;
 };
 [adults,children,rooms].forEach(el=>el.addEventListener('input',refresh));
 const today=new Date();const todayText=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);arrival.min=todayText;
 arrival.addEventListener('change',()=>{departure.min=arrival.value;if(departure.value&&departure.value<=arrival.value)departure.value='';});
 refresh();
 booking.addEventListener('submit',e=>{
  e.preventDefault();if(!booking.reportValidity())return;
  if(departure.value<=arrival.value){departure.setCustomValidity('Check-out must be after check-in.');departure.reportValidity();departure.setCustomValidity('');return;}
  const data=new FormData(booking),specials=data.getAll('special');data.delete('special');if(specials.length)data.set('room_preferences',specials.join(', '));
  const subject=encodeURIComponent('CAL Hotel booking enquiry — '+data.get('destination'));
  const body=encodeURIComponent([...data.entries()].map(([k,v])=>k.replaceAll('_',' ')+': '+v).join('\n')+'\n\nPlease confirm room capacity, availability and rates before accepting this enquiry.');
  document.querySelector('#formStatus').textContent='Your email app will open with the enquiry prepared. Press Send to submit it. This does not reserve a room.';
  location.href='mailto:cal.hotel@gmx.co.uk?subject='+subject+'&body='+body;
 });
}
