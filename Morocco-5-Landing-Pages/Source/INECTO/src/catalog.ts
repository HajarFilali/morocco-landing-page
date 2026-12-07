import type {Language} from './checkout-model';

export type Sku='pack'|'shampoo'|'mask'|'serum';
export type CatalogItem={id:Sku;name:[string,string];description:[string,string];price:number};
export const catalog:CatalogItem[]=[
 {id:'pack',name:['Pack complet · Shampooing + masque + sérum','المجموعة الكاملة · شامبو + ماسك + سيروم'],description:['Les trois soins INECTO','منتجات INECTO الثلاثة'],price:399},
 {id:'shampoo',name:['Shampooing','شامبو'],description:['Le soin lavant INECTO','شامبو INECTO للعناية بالشعر'],price:149},
 {id:'mask',name:['Masque','ماسك الشعر'],description:['Le masque capillaire INECTO','ماسك INECTO للعناية بالشعر'],price:149},
 {id:'serum',name:['Sérum','سيروم الشعر'],description:['Le sérum capillaire INECTO','سيروم INECTO للعناية بالشعر'],price:149},
];
export function isSku(value:unknown):value is Sku{return catalog.some(item=>item.id===value);}
export function getItem(sku:Sku){return catalog.find(item=>item.id===sku)!;}
export function catalogName(sku:Sku,lang:Language){return getItem(sku).name[lang==='ar'?1:0];}
export function productName(sku:Sku,lang:Language){return `INECTO Golden Keratin & Top Protein · ${catalogName(sku,lang)}`;}
export function imageFor(sku:Exclude<Sku,'pack'>,boxed=true){return `/assets/product-photos/${sku}-${boxed?(sku==='mask'?'boxed':'boxed-silver'):'clean'}.webp`;}
export function quote(sku:Sku,quantity:number){if(!isSku(sku)||![1,2,3].includes(quantity))throw new Error('Invalid product or quantity');return getItem(sku).price*quantity;}
