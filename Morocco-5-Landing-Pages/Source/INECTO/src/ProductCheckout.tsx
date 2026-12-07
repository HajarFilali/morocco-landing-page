import {useEffect, useRef, useState, type FormEvent, type ReactNode} from 'react';
import {ArrowLeft, ArrowUpRight, Check, ClipboardCheck, MessageCircle, Phone, ShieldCheck, ShoppingBag, Truck, X} from 'lucide-react';
import {catalog,catalogName,imageFor,isSku,productName,quote,type Sku} from './catalog';
import {CatalogVisual} from './InectoGallery';
import {formatMAD, moroccanCities, SELLER_NUMBER, normalizePhone, validateCustomer, buildOrderMessage, type Customer, type CustomerErrors, type Language, type Pack} from './checkout-model';

type Props={lang:Language;product:string;image:string;imageAlt:[string,string];packs?:Pack[];imageKind?:'photo'|'bottle'|'small';visual?:ReactNode};
const emptyCustomer:Customer={fullName:'',phone:'',city:'',address:'',notes:''};

export function ProductCheckout({lang,product,image,imageAlt,packs,imageKind='photo',visual}:Props){
  const ar=lang==='ar';
  const [selectedSku,setSelectedSku]=useState<Sku>('pack');
  product=productName(selectedSku,lang);
  image=selectedSku==='pack'?imageFor('shampoo'):imageFor(selectedSku);
  imageAlt=[productName(selectedSku,'fr'),productName(selectedSku,'ar')];
  visual=<CatalogVisual sku={selectedSku} label={product}/>;
  if(ar)product=product.replace('Shampooing + masque + sérum','شامبو + ماسك + سيروم').replace('Eau émolliente mains & pieds','ماء مُليّن لليدين والقدمين').replace('300 ml','300 مل').replace('800 ml','800 مل').replace('500 g','500 غ');
  const t=(fr:string,arabic:string)=>ar?arabic:fr;
  const [quantity,setQuantity]=useState(packs?.[0]?.quantity??1);
  const [customer,setCustomer]=useState<Customer>(emptyCustomer);
  const [errors,setErrors]=useState<CustomerErrors>({});
  const [open,setOpen]=useState(false);
  const [step,setStep]=useState<'details'|'review'>('details');
  const [handoff,setHandoff]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const returnFocus=useRef<HTMLElement|null>(null);
  const activeForm=useRef<HTMLFormElement|null>(null);
  const pack={quantity,price:quote(selectedSku,quantity)};
  const isPack=selectedSku==='pack';
  const unit=(n:number)=>ar?(isPack?(n===1?'مجموعة':n===2?'مجموعتان':'مجموعات'):(n===1?'منتج':n===2?'منتجان':'منتجات')):(isPack?(n===1?'pack':'packs'):(n===1?'produit':'produits'));
  const quantityLabel=(n:number)=>ar?(n===1?(isPack?'مجموعة واحدة':'منتج واحد'):n===2?(isPack?'مجموعتان':'منتجان'):`${n} ${unit(n)}`):`${n} ${unit(n)}`;
  const translatedCity=moroccanCities.find(c=>c[0]===customer.city||c[1]===customer.city)?.[ar?1:0]??customer.city;
  const whatsapp=`https://wa.me/${SELLER_NUMBER}?text=${encodeURIComponent(buildOrderMessage({lang,product,quantity,customer,price:pack?.price}))}`;
  const enquiry=`https://wa.me/${SELLER_NUMBER}?text=${encodeURIComponent(t(`Bonjour, j’ai une question sur ${product}.`,`السلام عليكم، لدي سؤال عن ${product}.`))}`;

  const openCheckout=(sku?:Sku)=>{
    if(sku)setSelectedSku(sku);
    returnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setHandoff(false);setStep('details');setOpen(true);
  };
  useEffect(()=>{
    const click=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      const trigger=event.target instanceof Element?event.target.closest('[data-checkout-open]'):null;
      if(trigger){event.preventDefault();const sku=trigger.getAttribute('data-checkout-sku');openCheckout(isSku(sku)?sku:undefined);}
    };
    document.addEventListener('click',click);
    return()=>document.removeEventListener('click',click);
  },[]);
  useEffect(()=>{
    const element=dialog.current;if(!element)return;
    if(open){
      if(!element.open)element.showModal();
      const previous=document.body.style.overflow;document.body.style.overflow='hidden';
      return()=>{document.body.style.overflow=previous;};
    }
    if(element.open)element.close();
    returnFocus.current?.focus();
  },[open]);
  useEffect(()=>{
    if(!open)return;
    if(step==='review')dialog.current?.querySelector<HTMLElement>('[data-review-heading]')?.focus();
    else dialog.current?.querySelector<HTMLInputElement>('input[name="fullName"]')?.focus();
  },[open,step]);

  const update=(key:keyof Customer,value:string)=>{
    setCustomer(previous=>({...previous,[key]:value}));setHandoff(false);
    if(errors[key])setErrors(previous=>({...previous,[key]:undefined}));
  };
  const review=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();activeForm.current=event.currentTarget;
    const next=validateCustomer(customer,lang);setErrors(next);
    const first=Object.keys(next)[0];
    if(first){requestAnimationFrame(()=>activeForm.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());return;}
    if(!open)returnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setStep('review');setHandoff(false);setOpen(true);
  };

  const fields=(prefix:string)=>{
    const field=(key:'fullName'|'phone'|'city'|'address',label:string,placeholder:string,required=false)=>{
      const id=`${prefix}-${key}`;
      return <label className={`checkout-field checkout-field--${key}`} htmlFor={id}><span>{label}{required?<span aria-hidden="true"> *</span>:<small> {t('(facultatif)','(اختياري)')}</small>}</span><input id={id} name={key} type={key==='phone'?'tel':'text'} inputMode={key==='phone'?'tel':undefined} dir={key==='phone'?'ltr':undefined} value={customer[key]} required={required} maxLength={key==='phone'?24:key==='address'?180:80} autoComplete={key==='fullName'?'name':key==='phone'?'tel':key==='city'?'address-level2':'street-address'} placeholder={placeholder} list={key==='city'?`${prefix}-cities`:undefined} aria-invalid={!!errors[key]} aria-describedby={errors[key]?`${id}-error`:key==='phone'?`${prefix}-phone-help`:undefined} onChange={event=>update(key,event.target.value)}/>{errors[key]&&<span className="checkout-error" id={`${id}-error`} role="alert">{errors[key]}</span>}</label>;
    };
    return <div className="checkout-fields">
      {field('fullName',t('Nom complet','الاسم الكامل'),t('Votre nom et prénom','الاسم الشخصي والعائلي'),true)}
      {field('phone',t('Téléphone','رقم الهاتف'),'06 00 00 00 00',true)}
      <p className="checkout-input-help" id={`${prefix}-phone-help`}>{t('Numéro marocain : 06…, 07… ou +212…','رقم مغربي: 06… أو 07… أو ‎+212…')}</p>
      {field('city',t('Ville de livraison','مدينة التوصيل'),t('Choisir ou saisir votre ville','اختر مدينتك أو اكتب اسمها'),true)}
      <datalist id={`${prefix}-cities`}>{moroccanCities.filter(c=>c[0]!=='Autre ville').map(([fr,arabic])=><option key={fr} value={ar?arabic:fr}/>)}</datalist>
      {field('address',t('Adresse de livraison','عنوان التوصيل'),t('Rue, numéro, quartier…','الشارع، الرقم، الحي…'))}
      <details className="checkout-notes"><summary>{t('Ajouter une précision','إضافة ملاحظة')}</summary><label className="checkout-field" htmlFor={`${prefix}-notes`}><span>{t('Votre message (facultatif)','ملاحظتك (اختياري)')}</span><textarea id={`${prefix}-notes`} name="notes" rows={2} maxLength={500} value={customer.notes} onChange={event=>update('notes',event.target.value)}/></label></details>
    </div>;
  };
  const offers=(prefix:string)=><fieldset className="checkout-offers"><legend>{t('Choisissez votre quantité','اختر الكمية')}</legend><div>{[1,2,3].map(quantity=>({quantity,price:quote(selectedSku,quantity)})).map(offer=><label className={quantity===offer.quantity?'selected':''} key={offer.quantity}><input type="radio" name={`${prefix}-quantity`} value={offer.quantity} checked={quantity===offer.quantity} onChange={()=>{setQuantity(offer.quantity);setHandoff(false);}}/><span>{quantityLabel(offer.quantity)}</span>{offer.price>0&&<bdi>{formatMAD(offer.price,lang)}</bdi>}{quantity===offer.quantity&&<Check size={16} aria-hidden="true"/>}</label>)}</div></fieldset>;
  const variants=(prefix:string)=><fieldset className="checkout-variants"><legend>{t('Choisissez votre soin','اختر المنتج')}</legend><div>{catalog.map(item=><label className={`checkout-variant ${selectedSku===item.id?'selected':''}`} key={item.id}><input type="radio" name={`${prefix}-sku`} value={item.id} checked={selectedSku===item.id} onChange={()=>{setSelectedSku(item.id);setHandoff(false);}}/><span>{item.id==='pack'?t('Pack complet · 3 soins','المجموعة الكاملة · 3 منتجات'):catalogName(item.id,lang)}</span><strong><bdi>{formatMAD(item.price,lang)}</bdi></strong></label>)}</div></fieldset>;
  const total=()=> <div className="checkout-total"><div><span>{t('Produits','المنتجات')}</span><strong>{pack?<bdi>{formatMAD(pack.price,lang)}</bdi>:t('Prix à confirmer','الثمن يُؤكَّد مع البائع')}</strong></div><div><span>{t('Livraison','التوصيل')}</span><span>{t('À confirmer selon votre ville','المصاريف حسب المدينة')}</span></div><div className="checkout-total-final"><span>{t('Total','المجموع')}</span><strong>{pack?<><bdi>{formatMAD(pack.price,lang)}</bdi><small> + {t('livraison','التوصيل')}</small></>:t('À confirmer sur WhatsApp','يُؤكَّد عبر واتساب')}</strong></div></div>;

  return <>
    <section className="checkout-section" id="commander" aria-labelledby="order-title">
      <div className={`checkout-product checkout-product--${imageKind}`}>
        <div className="checkout-product-visual">{visual??<img src={image} alt={imageAlt[ar?1:0]} loading="lazy"/>}</div>
        <div className="checkout-product-caption"><span>{t('Votre sélection','اختيارك')}</span><h3><bdi dir="auto">{product}</bdi></h3><ul><li><Truck size={18}/>{t('Livraison au Maroc, frais confirmés selon la ville','التوصيل داخل المغرب، والمصاريف حسب المدينة')}</li><li><ShieldCheck size={18}/>{t('Aucun paiement en ligne','بدون أداء عبر الموقع')}</li><li><MessageCircle size={18}/>{t('Commande transmise par WhatsApp','إرسال عبر واتساب')}</li></ul></div>
      </div>
      <div className="checkout-panel">
        <p className="checkout-kicker">{t('VOTRE COMMANDE','طلبك')}</p>
        <h2 id="order-title">{t('Votre routine commence ici.','روتين العناية يبدأ هنا.')}</h2>
        <ol className="checkout-progress" aria-label={t('Étapes de la commande','مراحل الطلب')}><li className="current"><span>1</span>{t('Coordonnées','المعلومات')}</li><li><span>2</span>{t('Récapitulatif','المراجعة')}</li><li><span>3</span>WhatsApp</li></ol>
        <form className="checkout-form" onSubmit={review} noValidate data-checkout-form="inline">
          {variants('inline')}{offers('inline')}{fields('inline')}{total()}
          <button className="market-primary checkout-submit" type="submit"><ShoppingBag size={19}/>{t('Vérifier ma commande','مراجعة الطلب')}<ArrowUpRight size={18}/></button>
          <p className="checkout-privacy">{t('Vos coordonnées seront incluses dans le message WhatsApp que vous choisissez d’envoyer.','تُدرج بياناتك في رسالة واتساب التي تختار إرسالها.')}</p>
        </form>
        <div className="checkout-contact"><span>{t('Une question avant de commander ?','هل لديك سؤال قبل الطلب؟')}</span><a href={enquiry} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/>{t('Nous écrire sur WhatsApp','تواصل معنا عبر واتساب')}</a><a href={`tel:+${SELLER_NUMBER}`}><Phone size={15}/><bdi>+212 6 62 20 39 50</bdi></a></div>
      </div>
    </section>
    <dialog ref={dialog} className="checkout-dialog" aria-labelledby="checkout-dialog-title" onClose={()=>setOpen(false)} onCancel={()=>setOpen(false)} onClick={event=>{if(event.target===event.currentTarget){const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)setOpen(false);}}}>
      <div className="checkout-dialog-header"><button type="button" className="checkout-close" onClick={()=>setOpen(false)} aria-label={t('Fermer le checkout','إغلاق نافذة الطلب')}><X size={22}/></button>
      <p className="checkout-kicker"><bdi dir="auto">{product}</bdi></p></div>
      {step==='details'?<>
        <h2 id="checkout-dialog-title">{t('Votre commande','طلبك')}</h2><p className="checkout-dialog-intro">{t('Renseignez vos coordonnées, puis vérifiez votre récapitulatif.','أدخل بياناتك، ثم راجع ملخص الطلب.')}</p>
        <form className="checkout-form" onSubmit={review} noValidate data-checkout-form="modal">{variants('modal')}{offers('modal')}{fields('modal')}{total()}<div className="checkout-details-actions"><button className="market-primary checkout-submit" type="submit"><ShoppingBag size={19}/>{t('Vérifier ma commande','مراجعة الطلب')}<ArrowUpRight size={18}/></button></div></form>
      </>:<>
        <h2 id="checkout-dialog-title" data-review-heading tabIndex={-1}>{t('Vérifiez votre commande','راجع طلبك')}</h2><p className="checkout-dialog-intro">{t('Tout est correct ? Continuez sur WhatsApp pour envoyer votre demande.','هل المعلومات صحيحة؟ تابع عبر واتساب لإرسال طلبك.')}</p>
        <div className="checkout-review-product">{selectedSku==='pack'?<CatalogVisual label={product}/>:<img src={image} alt=""/>}<div><strong><bdi dir="auto">{product}</bdi></strong><span>{quantityLabel(quantity)}</span></div></div>
        <dl className="checkout-review-details"><div><dt>{t('Nom','الاسم')}</dt><dd>{customer.fullName.trim()}</dd></div><div><dt>{t('Téléphone','الهاتف')}</dt><dd><bdi>{normalizePhone(customer.phone)}</bdi></dd></div><div><dt>{t('Ville','المدينة')}</dt><dd>{translatedCity.trim()}</dd></div>{customer.address.trim()&&<div><dt>{t('Adresse','العنوان')}</dt><dd>{customer.address.trim()}</dd></div>}{customer.notes.trim()&&<div><dt>{t('Note','ملاحظة')}</dt><dd>{customer.notes.trim()}</dd></div>}<div><dt>{t('Paiement souhaité','الأداء المطلوب')}</dt><dd>{t('À la livraison, à confirmer','عند الاستلام، بعد التأكيد مع البائع')}</dd></div></dl>
        {total()}<div className="checkout-review-actions"><button className="checkout-edit" type="button" onClick={()=>setStep('details')}><ArrowLeft size={16}/>{t('Modifier mes informations','تعديل البيانات')}</button>
        <a className="market-primary checkout-send" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={()=>setHandoff(true)}><MessageCircle size={20}/>{t('Envoyer sur WhatsApp','إرسال عبر واتساب')}<ArrowUpRight size={18}/></a>
        </div><p className="checkout-final-note">{t('Le vendeur confirme la disponibilité, le montant total et la livraison avant la validation de votre commande.','يؤكد البائع التوفر والثمن الإجمالي والتوصيل قبل تأكيد طلبك نهائياً.')}</p>
        {handoff&&<p className="checkout-handoff" role="status">{t('Terminez l’envoi du message dans WhatsApp. Aucune commande n’a été enregistrée automatiquement.','أكمل إرسال الرسالة في واتساب. لم يُسجَّل أي طلب تلقائياً.')}</p>}
      </>}
    </dialog>
  </>;
}
