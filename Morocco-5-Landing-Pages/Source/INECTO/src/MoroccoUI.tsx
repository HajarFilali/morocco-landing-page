import {ProductCheckout} from './ProductCheckout';
import {InectoGallery} from './InectoGallery';
import {formatMAD,SELLER_NUMBER,type Language} from './checkout-model';
export {formatMAD,SELLER_NUMBER,moroccanCities} from './checkout-model';
import {useState} from 'react';
import {ArrowUpRight, Check, MapPin, MessageCircle, Phone} from 'lucide-react';

// Existing seller contact used by the Crystal and INECTO pages.





type HeroProps={lang:Language;brand:string;title:[string,string];description:[string,string];meta:[string,string];image:string;imageAlt:[string,string];price?:number;imageKind?:'photo'|'bottle'|'small';secondary?:string};
export function MarketHero({lang,brand,title,description,meta,image,imageAlt,price,imageKind='photo',secondary='#bienfaits'}:HeroProps){
  const t=(value:[string,string])=>value[lang==='ar'?1:0];
  return <section className={`market-hero market-hero--${imageKind}`} id={brand==='A PROTEIN'?'hero':'accueil'} aria-labelledby="product-title">
    <div className="market-hero-copy">
      <p className="market-kicker">{brand}</p>
      <h1 id="product-title">{t(title)}</h1>
      <p className="market-description">{t(description)}</p>
      <p className="market-product-meta">{t(meta)}</p>
      <div className="market-price">{price?<><bdi>{formatMAD(price,lang)}</bdi><span>{lang==='ar'?'للمجموعة الكاملة · دون التوصيل':'Le pack complet · Hors livraison'}</span></>:<span>{lang==='ar'?'الثمن والتوصيل عبر واتساب':'Prix et livraison sur WhatsApp'}</span>}</div>
      <p className="inecto-item-price">{lang==='ar'?'كل منتج يُباع منفصلاً بـ':'Chaque soin est aussi disponible à'} <bdi>{formatMAD(149,lang)}</bdi> {lang==='ar'?'للواحد':'l’unité'}</p>
      <div className="market-actions">
        <a className="market-primary" href="#commander" data-checkout-open data-checkout-sku="pack"><MessageCircle size={19}/>{lang==='ar'?'اطلب الآن':'Commander'}<ArrowUpRight size={18}/></a>
        <a className="market-secondary" href={secondary}>{lang==='ar'?'تفاصيل المنتج':'Voir le produit'}</a>
      </div>
      <p className="market-location"><MapPin size={16}/>{lang==='ar'?'الطلب داخل المغرب · تأكيد المجموع قبل الشراء':'Commande au Maroc · Total confirmé avant validation'}</p>
    </div>
    <figure className="market-hero-visual">
      {brand==='INECTO PROFESSIONAL'?<InectoGallery lang={lang} eager/>:<img src={image} alt={t(imageAlt)} loading="eager" fetchPriority="high" decoding="async"/>}
      <figcaption><span>{brand}</span><span>{t(meta)}</span></figcaption>
    </figure>
  </section>;
}


export function MoroccoOrder(props:React.ComponentProps<typeof ProductCheckout>){return <ProductCheckout {...props} />;}

export function MoroccoFooter({lang,brand,price}:{lang:Language;brand:string;price?:number}){
  const ar=lang==='ar';const home=brand==='A PROTEIN'?'#hero':'#accueil';
  const whatsapp=`https://wa.me/${SELLER_NUMBER}?text=${encodeURIComponent(ar?`السلام عليكم، أود الاستفسار عن ${brand}.`:`Bonjour, je souhaite des informations sur ${brand}.`)}`;
  return <><footer className="market-footer">
    <div className="market-footer-top"><div><a className="market-footer-brand" href={home}>{brand}</a><p>{ar?'العناية والجمال، في المغرب.':'Votre rituel beauté, au Maroc.'}</p></div><nav aria-label={ar?'روابط الموقع':'Navigation de pied de page'}><a href={home}>{ar?'المنتج':'Le produit'}</a><a href="#commander" data-checkout-open>{ar?'الثمن والطلب':'Prix & commande'}</a><a href="#faq">{ar?'الأسئلة المتداولة':'Questions fréquentes'}</a></nav><div className="market-footer-contact"><a href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{ar?'تواصل عبر واتساب':'Écrivez-nous sur WhatsApp'}</a><a href={`tel:+${SELLER_NUMBER}`}><Phone size={16}/><bdi>+212 6 62 20 39 50</bdi></a></div></div>
    <div className="market-footer-details"><details><summary>{ar?'الطلب والتوصيل':'Commande & livraison'}</summary><p>{ar?'يؤكد لك البائع التوفر والثمن الإجمالي ومصاريف التوصيل وطريقة الأداء وشروط البيع قبل تأكيد طلبك. فتح واتساب وحده لا يؤكد الطلب.':'Le vendeur vous précise la disponibilité, le montant total, les frais de livraison, le paiement et les conditions de vente avant votre validation. Ouvrir WhatsApp ne confirme pas une commande.'}</p></details><details><summary>{ar?'الخصوصية':'Vos données'}</summary><p>{ar?'تُستخدم بيانات النموذج لإعداد رسالة الطلب. لا تشاركها مع البائع إلا عند إرسال الرسالة عبر واتساب. لا يُسجّل الموقع أي طلب تلقائياً.':'Les coordonnées saisies servent à préparer votre message de commande. Vous les partagez avec le vendeur uniquement lorsque vous choisissez de l’envoyer dans WhatsApp. Le site n’enregistre aucune commande automatiquement.'}</p></details></div>
    <div className="market-footer-bottom"><span>© {new Date().getFullYear()} {brand}</span><span>{ar?'المغرب · العربية / Français':'Maroc · Français / العربية'}</span></div>
  </footer><aside className="market-mobilebar" aria-label={ar?'الطلب':'Commander'}><span><bdi>{brand.replace(' PROFESSIONAL','')}</bdi>{price&&<strong><bdi>{formatMAD(price,lang)}</bdi></strong>}</span><a className="market-primary" href="#commander" data-checkout-open data-checkout-sku="pack"><MessageCircle size={17}/>{ar?'الثمن والطلب':'Prix & commande'}</a></aside></>;
}
