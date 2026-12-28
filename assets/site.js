const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'×':'☰';});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.textContent='☰';}));}
async function cmsData(path){try{const response=await fetch(path,{cache:'no-store'});if(!response.ok)throw new Error('Unavailable');return await response.json();}catch(e){return null;}}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function renderCms(){
 const destinations=document.querySelector('#destinations-list');
 if(destinations){const items=await cmsData('data/destinations.json');destinations.innerHTML=Array.isArray(items)&&items.length?items.filter(x=>x.published!==false).map((x,i)=>'<article class="destination-cms-item"><span>'+String(i+1).padStart(2,'0')+' / '+esc(x.country)+'</span><h2>'+esc(x.name)+'</h2><p>'+esc(x.summary)+(x.address?'<br>'+esc(x.address):'')+'</p><b>'+(x.map_url?'<a href="'+esc(x.map_url)+'" target="_blank" rel="noopener">View location ↗</a>':'<a href="contact.html">Enquire for details ↗</a>')+'</b></article>').join(''):'<p>Destination details are being prepared.</p>';}
 const rooms=document.querySelector('#rooms-list');
 if(rooms){const items=await cmsData('data/rooms.json');rooms.innerHTML=Array.isArray(items)&&items.length?items.filter(x=>x.published!==false).map((x,i)=>'<article>'+(x.photo?'<img class="cms-room-photo" src="'+esc(x.photo)+'" alt="'+esc(x.room_name)+'">':'')+'<span>'+String(i+1).padStart(2,'0')+' / '+esc(x.destination||'ALL DESTINATIONS')+'</span><h2>'+esc(x.room_name)+'</h2><p>'+esc(x.description)+'</p>'+(x.max_guests?'<small>Maximum guests: '+esc(x.max_guests)+'</small>':'<small>Occupancy to be confirmed by the property.</small>')+'</article>').join(''):'<p>Room categories will appear here once published.</p>';}
 const offers=document.querySelector('#offers-list');
 if(offers){const items=await cmsData('data/offers.json');const live=Array.isArray(items)?items.filter(x=>x.active):[];offers.innerHTML=live.length?live.map(x=>'<article class="cms-card">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.title)+'">':'')+'<div class="eyebrow">'+esc(x.destination||'CAL HOTEL')+'</div><h2>'+esc(x.title)+'</h2><p>'+esc(x.description)+'</p><small>'+esc(x.terms)+'</small></article>').join(''):'<div class="feature-panel"><h2>No current offers published.</h2><p>Contact the team for availability and any current packages at your chosen destination.</p><a class="btn primary" href="mailto:cal.hotel@gmx.co.uk">Ask about offers</a></div>';}
 const faq=document.querySelector('#faq-list');
 if(faq){const items=await cmsData('data/faqs.json');faq.innerHTML=Array.isArray(items)?items.filter(x=>x.published!==false).map(x=>'<details><summary>'+esc(x.question)+'</summary><p>'+esc(x.answer)+'</p></details>').join(''):'<p>FAQs are temporarily unavailable.</p>';}
 const reviews=document.querySelector('#reviews-list');
 if(reviews){const items=await cmsData('data/reviews.json');const live=Array.isArray(items)?items.filter(x=>x.published&&x.verified):[];reviews.innerHTML=live.map(x=>'<article class="verified-review"><div class="review-source">'+esc(x.source)+' · '+esc(x.destination)+' · '+esc(x.date)+'</div><div class="review-stars" aria-label="'+esc(x.rating)+' out of 5 stars">'+('★'.repeat(Math.max(0,Math.min(5,Number(x.rating)||0))))+'</div><h2>'+esc(x.title)+'</h2><p>'+esc(x.excerpt)+'</p><a class="goldlink" href="'+esc(x.source_url)+'" target="_blank" rel="noopener">Read original review ↗</a></article>').join('')||'<p>No verified guest reviews are currently published.</p>';}
 const gallery=document.querySelector('#gallery-list');
 if(gallery){const [roomsData,destData]=await Promise.all([cmsData('data/rooms.json'),cmsData('data/destinations.json')]);const imgs=[...(Array.isArray(roomsData)?roomsData.map(x=>({src:x.photo,alt:x.room_name})):[]),...(Array.isArray(destData)?destData.map(x=>({src:x.hero_image,alt:x.name})):[])].filter(x=>x.src);gallery.innerHTML=imgs.map(x=>'<figure><img src="'+esc(x.src)+'" alt="'+esc(x.alt)+'"><figcaption>'+esc(x.alt)+'</figcaption></figure>').join('');}
}
renderCms();
const booking=document.querySelector('#bookingForm');
if(booking){
 const children=document.querySelector('#children'),ages=document.querySelector('#childAges'),adults=document.querySelector('#adults'),rooms=document.querySelector('#rooms'),advice=document.querySelector('#roomAdvice'),arrival=document.querySelector('#arrival'),departure=document.querySelector('#departure');
 let roomCatalog=[];
 cmsData('data/rooms.json').then(x=>{roomCatalog=Array.isArray(x)?x.filter(r=>r.published!==false):[];refresh();});
 const refresh=()=>{
  const n=Number(children?.value||0),a=Number(adults?.value||1),r=Number(rooms?.value||1);
  ages.innerHTML='';
  for(let i=1;i<=n;i++){const wrap=document.createElement('div');wrap.className='field';const label=document.createElement('label');label.textContent='Age of child '+i;const select=document.createElement('select');select.name='child_age_'+i;select.required=true;select.innerHTML='<option value="">Select age</option>'+Array.from({length:18},(_,j)=>'<option value="'+j+'">'+(j===0?'Under 1':j)+'</option>').join('');wrap.append(label,select);ages.append(wrap);}
  const total=a+n;let message='';
  if(a===1&&n===0)message='One adult: any available room category can be considered, subject to availability.';
  else if(a===2&&n===0)message='Two adults: the team will check suitable double, twin or larger room options.';
  else if(a===3&&n===0)message='Three adults: the team will check room categories with capacity for three or offer multiple rooms.';
  else if(a===3&&n===2)message='Three adults and two children: a family room or larger accommodation / multiple rooms must be considered. A single room is excluded.';
  else message='The team will review suitable room categories or multiple-room alternatives for '+total+' guests.';
  const fits=roomCatalog.filter(x=>x.max_guests&&Number(x.max_guests)>=total);
  if(fits.length)message+=' Configured room options: '+fits.map(x=>x.room_name).join(', ')+'.';
  else message+=' Room capacity has not yet been entered for this destination, so the team must confirm the match.';
  advice.textContent=message;
 };
 children?.addEventListener('change',refresh);adults?.addEventListener('change',refresh);rooms?.addEventListener('change',refresh);refresh();
 const today=new Date().toISOString().slice(0,10);if(arrival)arrival.min=today;
 arrival?.addEventListener('change',()=>{if(departure){departure.min=arrival.value;if(departure.value&&departure.value<=arrival.value)departure.value='';}});
 booking.addEventListener('submit',e=>{e.preventDefault();if(!booking.reportValidity())return;const data=new FormData(booking);const specials=data.getAll('special');data.delete('special');if(specials.length)data.set('special_requests',specials.join(', '));const subject=encodeURIComponent('CAL Hotel booking enquiry — '+data.get('destination'));const body=encodeURIComponent([...data.entries()].map(([k,v])=>k.replaceAll('_',' ')+': '+v).join('\n')+'\n\nPlease confirm availability and suitable room capacity before accepting this request.');const status=document.querySelector('#formStatus');if(status)status.textContent='Your email app will open with the enquiry prepared. Press Send to submit it. This does not create a reservation or send an automatic confirmation.';location.href='mailto:cal.hotel@gmx.co.uk?subject='+subject+'&body='+body;});
}
