const S=window.SITE,$=s=>document.querySelectorAll(s);
$('[data-c]').forEach(e=>e.textContent=S[e.dataset.c]);
const mb=document.getElementById('mb');mb.onclick=()=>mb.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'));
$('.wa').forEach(a=>{const n=S.whatsapp.replace(/\D/g,'');if(n){a.href='https://wa.me/'+n}else{a.onclick=e=>{e.preventDefault();alert('WhatsApp number is not set up yet.')}}});
$('form').forEach(f=>{f.noValidate=true;const st=f.querySelector('[role=status]');
f.onsubmit=async e=>{e.preventDefault();let bad;
 f.querySelectorAll('input,select,textarea').forEach(i=>{if(i.name=='_gotcha')return;i.value=i.value.trim?i.value.trim():i.value;
  const m=i.validity.valueMissing?'This field is required.':i.validity.typeMismatch?'Enter a valid email address.':i.validity.patternMismatch?i.title:'';
  const s=i.parentNode.querySelector('.err');if(s)s.textContent=m;i.setAttribute('aria-invalid',!!m);if(m&&!bad)bad=i});
 if(bad){bad.focus();st.textContent='Please correct the marked fields.';return}
 if(!S.formEndpoint){st.textContent='Online submission is not set up yet. Please contact us by phone or email.';return}
 const btn=f.querySelector('button');btn.disabled=true;st.textContent='Sending...';
 try{const r=await fetch(S.formEndpoint,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;f.reset();st.textContent='Thank you. Your submission has been received.'}
 catch(x){st.textContent='Your submission was not sent. Please try again or contact us directly.'}
 btn.disabled=false}});