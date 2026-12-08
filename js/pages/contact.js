(()=>{
'use strict';
const {$,$$}=window.YazanSite;
const FORM_ENDPOINT='';
const CONTACT_EMAIL='Jomeryazan@gmail.com';
const form=$('#form');
if(form)form.addEventListener('submit',async event=>{
 event.preventDefault();
 const success=$('.ok',form),errorMessage=$('.err',form);
 success.hidden=errorMessage.hidden=true;
 let valid=true;
 $$('input,textarea',form).forEach(field=>{
  const invalid=!field.value.trim()||(field.type==='email'&&!/^\S+@\S+\.\S+$/.test(field.value));
  field.classList.toggle('bad',invalid);
  if(invalid)valid=false;
 });
 if(!valid){errorMessage.hidden=false;return}
 const data=Object.fromEntries(new FormData(form));
 try{
  if(FORM_ENDPOINT){
   const response=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
   if(!response.ok)throw new Error(`Contact request failed: ${response.status}`);
  }else{
   location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message+'\n\n— '+data.name+' ('+data.email+')')}`;
  }
  success.hidden=false;
  form.reset();
 }catch(error){
  errorMessage.hidden=false;
 }
});
})();
