import {useRef,useState} from 'react';
import {Maximize2,X} from 'lucide-react';
import {catalogName,imageFor,type Sku} from './catalog';
import {formatMAD,type Language} from './checkout-model';

export function CatalogVisual({sku='pack',boxed=true,label,eager=false}:{sku?:Sku;boxed?:boolean;label:string;eager?:boolean}){
 if(sku==='pack'&&boxed)return <img className="inecto-pack-boxed-photo" src="/assets/product-photos/pack-boxed-silver.webp" alt={label} loading={eager?'eager':'lazy'} decoding="async"/>;
 if(sku!=='pack')return <img className="inecto-single-photo" src={imageFor(sku,boxed)} alt={label} loading={eager?'eager':'lazy'} decoding="async"/>;
 return <div className={`inecto-pack-photo ${boxed?'is-boxed':''}`} role="img" aria-label={label}>{(['shampoo','mask','serum'] as const).map(name=><img key={name} className={name} src={imageFor(name,boxed)} alt="" loading={eager?'eager':'lazy'} fetchPriority={eager?'high':'auto'} decoding="async"/>)}</div>;
}

export function InectoGallery({lang,sku='pack',eager=false}:{lang:Language;sku?:Sku;eager?:boolean}){
 const ar=lang==='ar',t=(fr:string,arabic:string)=>ar?arabic:fr;
 const [boxed,setBoxed]=useState(true);
 const zoom=useRef<HTMLDialogElement>(null);
 const name=catalogName(sku,lang),mode=boxed?t('avec emballage','مع التغليف'):t('sans emballage','بدون تغليف');
 const label=`INECTO · ${name} · ${mode}`;
 const controls=()=><div className="inecto-photo-switch" role="group" aria-label={`${t('Présentation du produit','عرض المنتج')} · ${name}`}><button type="button" aria-pressed={!boxed} onClick={()=>setBoxed(false)}>{t('Sans emballage','بدون تغليف')}</button><button type="button" aria-pressed={boxed} onClick={()=>setBoxed(true)}>{t('Avec emballage','مع التغليف')}</button></div>;
 return <div className={`inecto-gallery inecto-gallery--${sku}`}>
  <button type="button" className="inecto-photo-open" onClick={()=>zoom.current?.showModal()} aria-label={`${t('Agrandir','تكبير')} · ${label}`}><CatalogVisual sku={sku} boxed={boxed} label={label} eager={eager}/><span className="inecto-zoom-cue"><Maximize2 size={16}/>{t('Agrandir','تكبير')}</span></button>
  {controls()}
  <p className="inecto-photo-caption">{sku==='pack'?t('Shampooing + masque + sérum','شامبو + ماسك + سيروم'):name} · {mode}</p>
  <dialog ref={zoom} className="inecto-photo-dialog" aria-label={label} onClick={event=>{if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)zoom.current?.close();}}}>
   <div className="inecto-photo-dialog-head"><strong>{name}</strong><button type="button" onClick={()=>zoom.current?.close()} aria-label={t('Fermer la photo','إغلاق الصورة')}><X size={22}/></button></div>
   <div className="inecto-photo-dialog-image"><CatalogVisual sku={sku} boxed={boxed} label={label}/></div>{controls()}
   <p>{t('Les vues présentent les mêmes produits ; l’emballage n’est pas une option payante.','تعرض الصور نفس المنتجات؛ التغليف ليس خياراً مدفوعاً.')}</p>
  </dialog>
 </div>;
}

export function InectoPrice({lang,sku='pack'}:{lang:Language;sku?:Sku}){return <div className="inecto-catalog-price"><bdi>{formatMAD(sku==='pack'?399:149,lang)}</bdi><span>{sku==='pack'?(lang==='ar'?'للمجموعة · 3 منتجات':'le pack · 3 produits'):(lang==='ar'?'للمنتج الواحد':'l’unité')}</span></div>;}
