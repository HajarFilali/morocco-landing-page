export type Language='fr'|'ar';
export type Pack={quantity:number;price:number};
export const SELLER_NUMBER='212662203950';
export function formatMAD(value:number,lang:Language){
  if(lang==='fr')return `${new Intl.NumberFormat('fr-MA',{maximumFractionDigits:0}).format(value)} DH`;
  return new Intl.NumberFormat('ar-MA',{style:'currency',currency:'MAD',maximumFractionDigits:0}).format(value);
}
export const moroccanCities = [
  ['Casablanca','الدار البيضاء'],['Rabat','الرباط'],['Salé','سلا'],['Marrakech','مراكش'],
  ['Tanger','طنجة'],['Fès','فاس'],['Meknès','مكناس'],['Agadir','أكادير'],['Oujda','وجدة'],
  ['Kénitra','القنيطرة'],['Tétouan','تطوان'],['Mohammédia','المحمدية'],['El Jadida','الجديدة'],
  ['Safi','آسفي'],['Béni Mellal','بني ملال'],['Nador','الناظور'],['Témara','تمارة'],
  ['Settat','سطات'],['Berrechid','برشيد'],['Khouribga','خريبكة'],['Berkane','بركان'],
  ['Al Hoceïma','الحسيمة'],['Taza','تازة'],['Errachidia','الرشيدية'],['Ouarzazate','ورزازات'],
  ['Essaouira','الصويرة'],['Laâyoune','العيون'],['Dakhla','الداخلة'],['Autre ville','مدينة أخرى'],
];
export type Customer={fullName:string;phone:string;city:string;address:string;notes:string};
export type CustomerErrors=Partial<Record<keyof Customer,string>>;

export function normalizePhone(value:string):string{
  const digits=value.normalize('NFKC').replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));
  let cleaned=digits.trim().replace(/[\s().-]/g,'');
  if(cleaned.startsWith('00212'))cleaned='+'+cleaned.slice(2);
  else if(/^212[5-7]\d{8}$/.test(cleaned))cleaned='+'+cleaned;
  else if(/^0[5-7]\d{8}$/.test(cleaned))cleaned='+212'+cleaned.slice(1);
  return /^\+212[5-7]\d{8}$/.test(cleaned)?cleaned:'';
}
export function validateCustomer(customer:Customer,lang:Language):CustomerErrors{
  const ar=lang==='ar',errors:CustomerErrors={};
  if(customer.fullName.trim().length<2||customer.fullName.trim().length>80||!/[\p{L}]/u.test(customer.fullName))errors.fullName=ar?'أدخل اسمك الكامل.':'Indiquez votre nom complet.';
  if(!normalizePhone(customer.phone))errors.phone=ar?'أدخل رقم هاتف مغربي صحيح: 06… أو 07… أو ‎+212…':'Indiquez un numéro marocain valide : 06…, 07… ou +212…';
  if(customer.city.trim().length<2||customer.city.trim().length>80||!/[\p{L}]/u.test(customer.city))errors.city=ar?'اختر مدينة التوصيل أو اكتب اسمها.':'Choisissez ou saisissez votre ville.';
  if(customer.address.length>180)errors.address=ar?'يرجى اختصار العنوان إلى 180 حرفاً.':'Limitez votre adresse à 180 caractères.';
  if(customer.notes.length>500)errors.notes=ar?'يجب ألا تتجاوز الملاحظة 500 حرف.':'Limitez votre message à 500 caractères.';
  return errors;
}
export function buildOrderMessage({lang,product,quantity,customer,price}:{lang:Language;product:string;quantity:number;customer:Customer;price?:number}):string{
  const ar=lang==='ar';const city=moroccanCities.find(c=>c[0]===customer.city||c[1]===customer.city)?.[ar?1:0]??customer.city.trim();
  const lines=ar?[
    'السلام عليكم، أرغب في طلب:',`المنتج: ${product}`,`الكمية: ${quantity}`,`الاسم: ${customer.fullName.trim()}`,`الهاتف: ${normalizePhone(customer.phone)}`,`المدينة: ${city}`,
    ...(customer.address.trim()?[`العنوان: ${customer.address.trim()}`]:[]),...(customer.notes.trim()?[`ملاحظة: ${customer.notes.trim()}`]:[]),price!==undefined?`ثمن المنتجات: ${formatMAD(price,lang)}`:'ثمن المنتجات: يُؤكَّد مع البائع','التوصيل: تُؤكَّد المصاريف حسب المدينة','الأداء المطلوب: عند الاستلام، بعد التأكيد مع البائع','يرجى تأكيد التوفر والثمن الإجمالي شاملاً التوصيل قبل تأكيد الطلب نهائياً.'
  ]:[
    'Bonjour, je souhaite commander :',`Produit : ${product}`,`Quantité : ${quantity}`,`Nom : ${customer.fullName.trim()}`,`Téléphone : ${normalizePhone(customer.phone)}`,`Ville : ${city}`,
    ...(customer.address.trim()?[`Adresse : ${customer.address.trim()}`]:[]),...(customer.notes.trim()?[`Note : ${customer.notes.trim()}`]:[]),price!==undefined?`Sous-total produits : ${formatMAD(price,lang)}`:'Prix des produits : à confirmer avec le vendeur','Livraison : frais à confirmer selon la ville','Paiement souhaité : à la livraison, à confirmer','Merci de confirmer la disponibilité et le montant total avec livraison avant validation.'
  ];return lines.join('\n');
}
