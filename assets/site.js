const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
if(menu&&links){menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'×':'☰';});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.textContent='☰';}));}
const booking=document.querySelector('#bookingForm');
if(booking){
 const children=document.querySelector('#children'),ages=document.querySelector('#childAges'),adults=document.querySelector('#adults'),rooms=document.querySelector('#rooms'),advice=document.querySelector('#roomAdvice'),arrival=document.querySelector('#arrival'),departure=document.querySelector('#departure');
 const refresh=()=>{
  const n=Number(children?.value||0),a=Number(adults?.value||1),r=Number(rooms?.value||1);
  ages.innerHTML='';
  for(let i=1;i<=n;i++){const wrap=document.createElement('div');wrap.className='field';const label=document.createElement('label');label.textContent='Age of child '+i;const select=document.createElement('select');select.name='child_age_'+i;select.required=true;select.innerHTML='<option value="">Select age</option>'+Array.from({length:18},(_,j)=>'<option value="'+j+'">'+(j===0?'Under 1':j)+'</option>').join('');wrap.append(label,select);ages.append(wrap);}
  const total=a+n;
  let message='';
  if(n===0&&a===1)message='One adult: the team can consider all available room categories, subject to availability.';
  else if(a===2&&n===0)message='Two adults: the team will check suitable double, twin or larger room options.';
  else if(a===3&&n===0)message='Three adults: the team will check room categories with suitable capacity or offer multiple rooms.';
  else if(a===3&&n===2)message='Three adults and two children: a family room or larger accommodation / multiple rooms will be considered. A single room will not be suggested.';
  else if(total>2)message='For '+total+' guests across '+r+' room(s), the team will review family or larger-room options and alternatives before confirming.';
  else message='The team will match your party to an appropriate available room category.';
  advice.textContent=message+' Exact room capacities are configured per destination and must be confirmed by the hotel team.';
 };
 children?.addEventListener('change',refresh);adults?.addEventListener('change',refresh);rooms?.addEventListener('change',refresh);refresh();
 const today=new Date().toISOString().slice(0,10);if(arrival)arrival.min=today;
 arrival?.addEventListener('change',()=>{if(departure){departure.min=arrival.value;if(departure.value&&departure.value<=arrival.value)departure.value='';}});
 booking.addEventListener('submit',e=>{e.preventDefault();if(!booking.reportValidity())return;const data=new FormData(booking);const specials=data.getAll('special');data.delete('special');if(specials.length)data.set('special_requests',specials.join(', '));const subject=encodeURIComponent('CAL Hotel booking enquiry — '+data.get('destination'));const body=encodeURIComponent([...data.entries()].map(([k,v])=>k.replaceAll('_',' ')+': '+v).join('\n')+'\n\nPlease confirm availability and suitable room capacity before accepting this request.');const status=document.querySelector('#formStatus');if(status)status.textContent='Your email app will open with the enquiry prepared. Press Send to submit it. This does not create a reservation or send an automatic confirmation.';location.href='mailto:cal.hotel@gmx.co.uk?subject='+subject+'&body='+body;});
}
