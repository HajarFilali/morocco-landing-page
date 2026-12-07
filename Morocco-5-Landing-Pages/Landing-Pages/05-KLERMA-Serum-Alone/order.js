(function(){
  'use strict';
  function normalizePhone(value){
    var text=String(value).normalize('NFKC').replace(/[٠-٩]/g,function(c){return String(c.charCodeAt(0)-1632);}).replace(/[۰-۹]/g,function(c){return String(c.charCodeAt(0)-1776);});
    var phone=text.trim().replace(/[\s().-]/g,'');
    if(phone.startsWith('00212'))phone='+'+phone.slice(2);
    else if(/^212[5-7]\d{8}$/.test(phone))phone='+'+phone;
    else if(/^0[5-7]\d{8}$/.test(phone))phone='+212'+phone.slice(1);
    return /^\+212[5-7]\d{8}$/.test(phone)?phone:'';
  }
  function validate(data,ar){
    var errors={};
    if(!data.fullName||data.fullName.trim().length<2||data.fullName.trim().length>80||!/[\p{L}]/u.test(data.fullName))errors.fullName=ar?'أدخل اسمك الكامل.':'Indiquez votre nom complet.';
    if(!normalizePhone(data.phone))errors.phone=ar?'أدخل رقم هاتف مغربي صحيحاً: 06… أو 07… أو ‎+212…':'Indiquez un numéro marocain valide : 06…, 07… ou +212…';
    if(!data.city||data.city.trim().length<2||data.city.trim().length>80||!/[\p{L}]/u.test(data.city))errors.city=ar?'اختر مدينة التوصيل أو اكتب اسمها.':'Choisissez ou saisissez votre ville.';
    if((data.address||'').length>180)errors.address=ar?'يرجى اختصار العنوان إلى 180 حرفاً.':'Limitez votre adresse à 180 caractères.';
    if((data.notes||'').length>500)errors.notes=ar?'يجب ألا تتجاوز الملاحظة 500 حرف.':'Limitez votre message à 500 caractères.';
    if(![1,2,3].includes(Number(data.quantity)))errors.quantity=ar?'اختر الكمية.':'Choisissez une quantité.';
    return errors;
  }
  function buildMessage(data,product,ar){
    var lines=ar?['السلام عليكم، أرغب في طلب:', 'المنتج: '+product, 'الكمية: '+data.quantity, 'الاسم: '+data.fullName.trim(), 'الهاتف: '+normalizePhone(data.phone), 'المدينة: '+data.city.trim()]:['Bonjour, je souhaite commander :','Produit : '+product,'Quantité : '+data.quantity,'Nom : '+data.fullName.trim(),'Téléphone : '+normalizePhone(data.phone),'Ville : '+data.city.trim()];
    if((data.address||'').trim())lines.push((ar?'العنوان: ':'Adresse : ')+data.address.trim());
    if((data.notes||'').trim())lines.push((ar?'ملاحظة: ':'Note : ')+data.notes.trim());
    return lines.concat(ar?['الثمن والتوفر: للتأكيد مع البائع','التوصيل: تأكيد المصاريف والمدة حسب المدينة','الأداء المطلوب: عند الاستلام، بعد التأكيد مع البائع','يرجى تأكيد المرجع والثمن الإجمالي شاملاً التوصيل قبل تأكيد الطلب نهائياً.']:['Prix et disponibilité : à confirmer avec le vendeur','Livraison : frais et délai à confirmer selon la ville','Paiement souhaité : à la livraison, à confirmer','Merci de confirmer la référence et le montant total avec livraison avant validation.']).join('\n');
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={normalizePhone:normalizePhone,validate:validate,buildMessage:buildMessage};
  if(typeof document==='undefined')return;
  var config=JSON.parse(document.getElementById('order-config').textContent),ar=config.lang==='ar';
  var dialog=document.getElementById('order-dialog'),modalForm=document.getElementById('modal-form'),review=document.getElementById('order-review');
  var detailsFooter=document.querySelector('[data-details-footer]'),reviewFooter=document.querySelector('[data-review-footer]');
  var modalTitle=document.getElementById('dialog-title'),modalScroll=document.querySelector('.dialog-content'),state={quantity:'1',fullName:'',phone:'',city:'',address:'',notes:''},opener=null,oldOverflow='';
  function formState(form){var values=Object.fromEntries(new FormData(form).entries());return Object.assign({},state,values);}
  function syncForm(form){Array.from(form.elements).forEach(function(field){if(!field.name||!(field.name in state))return;if(field.type==='radio')field.checked=field.value===String(state[field.name]);else field.value=state[field.name];});}
  function clearErrors(form){form.querySelectorAll('.field-error').forEach(function(e){e.textContent='';});form.querySelectorAll('[aria-invalid]').forEach(function(e){e.removeAttribute('aria-invalid');});}
  function showErrors(form,errors){clearErrors(form);Object.entries(errors).forEach(function(entry){var input=form.querySelector('[name="'+entry[0]+'"]'),message=form.querySelector('[data-error="'+entry[0]+'"]');if(input)input.setAttribute('aria-invalid','true');if(message)message.textContent=entry[1];});var first=form.querySelector('[aria-invalid=true]');if(first)first.focus();}
  function openDialog(){if(!dialog.open){opener=document.activeElement;oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.showModal();}modalTitle.focus({preventScroll:true});modalScroll.scrollTop=0;}
  function setStep(isReview){modalForm.hidden=isReview;review.hidden=!isReview;detailsFooter.hidden=isReview;reviewFooter.hidden=!isReview;modalTitle.textContent=isReview?(ar?'راجع طلبك':'Vérifiez votre commande'):(ar?'طلبك':'Votre commande');}
  function fillReview(){
    document.querySelector('[data-review-quantity]').textContent=config.quantityLabels[Number(state.quantity)-1];
    var list=document.querySelector('[data-review-details]');list.replaceChildren();
    var rows=[[ar?'الاسم':'Nom',state.fullName.trim()],[ar?'الهاتف':'Téléphone',normalizePhone(state.phone)],[ar?'المدينة':'Ville',state.city.trim()]];
    if(state.address.trim())rows.push([ar?'العنوان':'Adresse',state.address.trim()]);if(state.notes.trim())rows.push([ar?'ملاحظة':'Note',state.notes.trim()]);
    rows.push([ar?'الأداء المطلوب':'Paiement souhaité',ar?'عند الاستلام، بعد التأكيد مع البائع':'À la livraison, à confirmer']);
    rows.forEach(function(row,index){var wrap=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=row[0];if(index===1){var bdi=document.createElement('bdi');bdi.dir='ltr';bdi.textContent=row[1];dd.appendChild(bdi);}else dd.textContent=row[1];wrap.append(dt,dd);list.appendChild(wrap);});
    document.querySelector('[data-send-order]').href='https://wa.me/'+config.seller+'?text='+encodeURIComponent(buildMessage(state,config.product,ar));
    document.querySelector('[data-handoff]').hidden=true;
  }
  document.querySelectorAll('.order-form').forEach(function(form){
    form.addEventListener('input',function(event){state=formState(form);var input=event.target;if(input.name){input.removeAttribute('aria-invalid');var error=form.querySelector('[data-error="'+input.name+'"]');if(error)error.textContent='';}});
    form.addEventListener('change',function(){state=formState(form);});
    form.addEventListener('submit',function(event){event.preventDefault();state=formState(form);var errors=validate(state,ar);if(Object.keys(errors).length){showErrors(form,errors);return;}clearErrors(form);syncForm(modalForm);fillReview();setStep(true);openDialog();});
  });
  document.querySelectorAll('[data-checkout-open]').forEach(function(button){button.addEventListener('click',function(event){event.preventDefault();syncForm(modalForm);clearErrors(modalForm);setStep(false);openDialog();});});
  document.querySelector('[data-close-order]').addEventListener('click',function(){dialog.close();});
  dialog.addEventListener('close',function(){document.body.style.overflow=oldOverflow;document.querySelectorAll('.order-form').forEach(syncForm);if(opener&&opener.isConnected)opener.focus({preventScroll:true});});
  dialog.addEventListener('click',function(event){if(event.target!==dialog)return;var r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
  document.querySelector('[data-edit-order]').addEventListener('click',function(){setStep(false);syncForm(modalForm);modalScroll.scrollTop=0;modalTitle.focus({preventScroll:true});});
  document.querySelector('[data-send-order]').addEventListener('click',function(){document.querySelector('[data-handoff]').hidden=false;});
  var toggle=document.querySelector('.menu-toggle'),menu=document.getElementById('nav-links');
  function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label',ar?'فتح القائمة':'Ouvrir le menu');}
  toggle.addEventListener('click',function(){var open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?(ar?'إغلاق القائمة':'Fermer le menu'):(ar?'فتح القائمة':'Ouvrir le menu'));menu.classList.toggle('open',open);});
  menu.querySelectorAll('a').forEach(function(link){link.addEventListener('click',closeMenu);});
  document.addEventListener('keydown',function(event){if(event.key==='Escape')closeMenu();});
})();
