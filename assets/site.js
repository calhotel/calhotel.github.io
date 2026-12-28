const menu=document.querySelector('.menu'),links=document.querySelector('.navlinks');
if(menu&&links){
  menu.addEventListener('click',()=>{
    const open=links.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close menu':'Open menu');
    menu.textContent=open?'×':'☰';
  });
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    links.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Open menu');
    menu.textContent='☰';
  }));
}
const form=document.querySelector('#bookingForm');
if(form)form.addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(form);
  const subject=encodeURIComponent('CAL Hotel enquiry — '+(d.get('destination')||'New enquiry'));
  const body=encodeURIComponent([...d.entries()].map(([k,v])=>k+': '+v).join('\n'));
  const status=document.querySelector('#formStatus');
  if(status)status.textContent='Your email app will open with your enquiry prepared. Please send it to submit. This is not an automatic booking confirmation.';
  location.href='mailto:cal.hotel@gmx.co.uk?subject='+subject+'&body='+body;
});