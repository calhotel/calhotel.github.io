const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'Close':'Menu';});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.textContent='Menu';}));}
async function cmsData(path){try{const response=await fetch(path,{cache:'no-store'});if(!response.ok)throw new Error('Unavailable');return await response.json();}catch(e){return null;}}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function renderCms(){
 const destinations=document.querySelector('#destinations-list');
 if(destinations){const items=await cmsData('/data/destinations.json');destinations.innerHTML=Array.isArray(items)&&items.length?items.filter(x=>x.published!==false).map((x,i)=>{const slug=({Manchester:'manchester',London:'london',Liverpool:'liverpool',Dubai:'dubai',Jeddah:'jeddah'})[x.name]||'destinations';return '<article class="destination-cms-item"><span>'+String(i+1).padStart(2,'0')+' / '+esc(x.country)+'</span><h2><a class="destination-detail-link" href="/'+slug+'.html">'+esc(x.name)+' <span aria-hidden="true"></span></a></h2><p>'+esc(x.summary)+'</p><b><a href="/'+slug+'.html">Explore '+esc(x.name)+' </a></b></article>';}).join(''):'<p>Destination details are being prepared.</p>';}
 const destinationGrid=document.querySelector('[data-destination-gallery]');
 if(destinationGrid){const city=destinationGrid.dataset.destinationGallery;const photos=await cmsData('/data/gallery.json');const selected=Array.isArray(photos)?photos.filter(x=>x.published!==false&&x.destination===city&&x.photo):[];destinationGrid.innerHTML=selected.map(x=>'<figure><img loading="lazy" src="'+esc(x.photo)+'" alt="'+esc(x.title||('CAL Hotel '+city))+'"><figcaption>'+esc(x.title||city)+'</figcaption></figure>').join('')||'<p>Photographs will appear here once uploaded.</p>';}
 const rooms=document.querySelector('#rooms-list');
 if(rooms){const items=await cmsData('/data/rooms.json');rooms.innerHTML=Array.isArray(items)&&items.length?items.filter(x=>x.published!==false).map((x,i)=>'<article>'+(x.photo?'<img class="cms-room-photo" src="'+esc(x.photo)+'" alt="'+esc(x.room_name)+'">':'')+'<span>'+String(i+1).padStart(2,'0')+' / '+esc(x.destination||'ALL DESTINATIONS')+'</span><h2>'+esc(x.room_name)+'</h2><p>'+esc(x.description)+'</p>'+(x.max_guests?'<small>Maximum guests: '+esc(x.max_guests)+'</small>':'<small>Occupancy to be confirmed by the property.</small>')+'</article>').join(''):'<p>Room categories will appear here once published.</p>';}
 const offers=document.querySelector('#offers-list');
 if(offers){const items=await cmsData('/data/offers.json');const live=Array.isArray(items)?items.filter(x=>x.active):[];offers.innerHTML=live.length?live.map(x=>'<article class="cms-card">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.title)+'">':'')+'<div class="eyebrow">'+esc(x.destination||'CAL HOTEL')+'</div><h2>'+esc(x.title)+'</h2><p>'+esc(x.description)+'</p><small>'+esc(x.terms)+'</small></article>').join(''):'<div class="feature-panel"><h2>No current offers published.</h2><p>Contact the team for availability and any current packages at your chosen destination.</p><a class="btn primary" href="/contact.html">Ask about offers</a></div>';}
 const faq=document.querySelector('#faq-list');
 if(faq){const items=await cmsData('/data/faqs.json');faq.innerHTML=Array.isArray(items)?items.filter(x=>x.published!==false).map(x=>'<details><summary>'+esc(x.question)+'</summary><p>'+esc(x.answer)+'</p></details>').join(''):'<p>FAQs are temporarily unavailable.</p>';}
 const reviews=document.querySelector('#reviews-list');
 if(reviews){const items=await cmsData('/data/reviews.json');const live=Array.isArray(items)?items.filter(x=>x.published&&x.verified):[];reviews.innerHTML=live.map(x=>'<article class="verified-review"><div class="review-source">'+esc(x.source)+' · '+esc(x.destination)+'</div><div class="review-stars" aria-label="'+esc(x.rating)+' out of 5 stars">★★★★★ <span>'+esc(x.rating)+' / 5</span></div><h2>'+esc(x.title)+'</h2><p>'+esc(x.excerpt)+'</p></article>').join('')||'<p>No guest feedback is currently published.</p>';}
 const dining=document.querySelector('#dining-list');
 if(dining){const items=await cmsData('/data/dining.json');const live=Array.isArray(items)?items.filter(x=>x.published!==false):[];dining.innerHTML=live.length?live.map(x=>'<article class="cms-card">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.name)+'">':'')+'<div class="eyebrow">'+esc(x.destination||'CAL HOTEL')+'</div><h2>'+esc(x.name)+'</h2><p>'+esc(x.description)+'</p>'+(x.menu_file?'<a class="goldlink" href="'+esc(x.menu_file)+'">View menu </a>':'')+'</article>').join(''):'<div class="feature-panel"><h2>Dining details by destination.</h2><p>Menus and current dining services will appear here when published by the local team.</p><a class="btn primary" href="/contact.html">Ask about dining</a></div>';}
 const facilities=document.querySelector('#facilities-list');
 if(facilities){const items=await cmsData('/data/facilities.json');const live=Array.isArray(items)?items.filter(x=>x.available&&x.name):[];facilities.innerHTML=live.length?live.map(x=>'<article class="destination-cms-item">'+(x.image?'<img class="cms-room-photo" src="'+esc(x.image)+'" alt="'+esc(x.name)+'">':'')+'<span>'+esc(x.destination||'CAL HOTEL')+'</span><h2>'+esc(x.name)+'</h2><p>'+esc(x.description)+'</p></article>').join(''):'<p>Facilities are listed by destination once the local team has confirmed their availability.</p>';}
 const wellness=document.querySelector('#wellness-list');
 if(wellness){const items=await cmsData('/data/facilities.json');const live=Array.isArray(items)?items.filter(x=>x.available&&/spa|wellness|pool|fitness|gym|sauna|treatment/i.test(x.name||'')):[];wellness.innerHTML=live.length?live.map(x=>'<article class="cms-card">'+(x.image?'<img src="'+esc(x.image)+'" alt="'+esc(x.name)+'">':'')+'<div class="eyebrow">'+esc(x.destination||'CAL HOTEL')+'</div><h2>'+esc(x.name)+'</h2><p>'+esc(x.description)+'</p></article>').join(''):'<div class="feature-panel"><h2>Wellness by destination.</h2><p>Current wellness services and facilities will appear here when confirmed and published by the local team.</p><a class="btn primary" href="/contact.html">Ask about wellness</a></div>';}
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
  if(departure.value<=arrival.value){e.preventDefault();departure.setCustomValidity('Check-out must be after check-in.');departure.reportValidity();departure.setCustomValidity('');}
 });
}


const guestReviewForm=document.querySelector('#guest-review-form');
if(guestReviewForm){
 const status=document.querySelector('#guest-review-status');
 guestReviewForm.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!guestReviewForm.reportValidity())return;
  const receipt=window.JotformFormBackendCaptcha?.getReceipt?.();
  if(!receipt){status.textContent='Please complete the security check before submitting.';return;}
  const fd=new FormData(guestReviewForm);
  const data={
   guest_name:String(fd.get('guest_name')||''),
   guest_email:String(fd.get('guest_email')||''),
   destination:String(fd.get('destination')||''),
   rating:String(fd.get('rating')||''),
   review:String(fd.get('review')||''),
   publication_consent:fd.get('publication_consent')?['I agree']:[]
  };
  const button=guestReviewForm.querySelector('button[type="submit"]');
  button.disabled=true;status.textContent='Submitting your review…';
  try{
   const response=await fetch('https://api.jotform.com/form-backend/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({submission_key:'fb2_primary.eyJ2ZXJzaW9uIjoxLCJmb3JtX2lkIjoiMjYzNjQ0NzM4NzkxMDY3IiwidXNlcm5hbWUiOiJjYWxob3RlbCIsIndlYnNpdGVfaWQiOiJjYWxob3RlbF9ndWVzdF9yZXZpZXdzIiwiZmllbGRzIjpbeyJuYW1lIjoiZ3Vlc3RfbmFtZSIsImxhYmVsIjoiWW91ciBuYW1lIChvcHRpb25hbCkiLCJxaWQiOiIyIiwidHlwZSI6InRleHQiLCJyZXF1aXJlZCI6ZmFsc2V9LHsibmFtZSI6Imd1ZXN0X2VtYWlsIiwibGFiZWwiOiJFbWFpbCBhZGRyZXNzIChmb3IgdmVyaWZpY2F0aW9uOyBub3QgcHVibGlzaGVkKSIsInFpZCI6IjMiLCJ0eXBlIjoiZW1haWwiLCJyZXF1aXJlZCI6dHJ1ZX0seyJuYW1lIjoiZGVzdGluYXRpb24iLCJsYWJlbCI6IldoaWNoIENBTCBIb3RlbCBsb2NhdGlvbiBkaWQgeW91IHZpc2l0PyIsInFpZCI6IjQiLCJ0eXBlIjoic2VsZWN0IiwicmVxdWlyZWQiOnRydWUsIm9wdGlvbnMiOlsiTWFuY2hlc3RlciIsIkxvbmRvbiIsIkxpdmVycG9vbCIsIkR1YmFpIiwiSmVkZGFoIl19LHsibmFtZSI6InJhdGluZyIsImxhYmVsIjoiWW91ciByYXRpbmciLCJxaWQiOiI1IiwidHlwZSI6InNlbGVjdCIsInJlcXVpcmVkIjp0cnVlLCJvcHRpb25zIjpbIjUgc3RhcnMiLCI0IHN0YXJzIiwiMyBzdGFycyIsIjIgc3RhcnMiLCIxIHN0YXIiXX0seyJuYW1lIjoicmV2aWV3IiwibGFiZWwiOiJZb3VyIHJldmlldyIsInFpZCI6IjYiLCJ0eXBlIjoidGV4dGFyZWEiLCJyZXF1aXJlZCI6dHJ1ZX0seyJuYW1lIjoicHVibGljYXRpb25fY29uc2VudCIsImxhYmVsIjoiSSBhZ3JlZSB0aGF0IENBTCBIb3RlbCBtYXkgcHVibGlzaCBteSByZXZpZXcgb24gaXRzIHdlYnNpdGUgYWZ0ZXIgbW9kZXJhdGlvbi4iLCJxaWQiOiI3IiwidHlwZSI6Im11bHRpcGxlX2Nob2ljZSIsInJlcXVpcmVkIjp0cnVlLCJvcHRpb25zIjpbIkkgYWdyZWUiXX1dLCJjYXB0Y2hhIjp0cnVlfQ.d171261c8cd3bc47ec248d2df86e56355acad66300f99baa61016630b8c42df0',captcha_receipt:receipt,data})});
   const result=await response.json();
   if(response.status===200&&result?.content?.success===true){
    guestReviewForm.reset();status.textContent='Thank you. Your review has been received and will be checked by our team before it is considered for publication.';
   }else{status.textContent='We could not submit your review. Please try again after completing the security check.';}
  }catch(error){status.textContent='There was a connection problem. Please try again.';}
  finally{button.disabled=false;}
 });
}
