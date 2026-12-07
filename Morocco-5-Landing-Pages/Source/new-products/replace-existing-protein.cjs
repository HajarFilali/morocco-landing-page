const fs=require('node:fs'),path=require('node:path');
const project='A Protein – Keratin & Collagen';
const appFile=path.join(project,'src/App.tsx');let s=fs.readFileSync(appFile,'utf8');
s=s.replaceAll('/images/a-protein-clean.webp','/images/klerma-protein-studio.webp').replaceAll('A PROTEIN','KLERMA Protéine');
s=s.replace('aria-label="A Protein — Accueil"','aria-label={t("KLERMA Protéine — Accueil", "KLERMA بروتين — الرئيسية")}').replace('<span className="brand-mark">Λ</span><span><b>KLERMA Protéine</b><small>KERATIN & COLLAGEN</small>','<span className="brand-mark" aria-hidden="true">K</span><span><b>KLERMA</b><small>{t("PROTÉINE · 300 ML", "بروتين · 300 مل")}</small>');
s=s.replace('KLERMA Protéine | كيراتين وكولاجين للعناية بالشعر','KLERMA بروتين | كيراتين وكولاجين للعناية بالشعر');
s=s.replaceAll('KLERMA Protéine، عناية بالكيراتين والكولاجين.','KLERMA، عناية بالكيراتين والكولاجين.');
s=s.replaceAll('KLERMA Protéine هو علاج احترافي للشعر بسعة 300 مل بالكيراتين والكولاجين، مصمم لروتين العناية بالشعر. تختلف النتائج حسب طبيعة الشعر.','KLERMA بروتين منتج للعناية بالشعر بحجم 300 مل. يظهر الكيراتين والكولاجين على ملصق العبوة. تختلف النتائج حسب طبيعة الشعر وطريقة الاستعمال.');
s=s.replace('KLERMA Protéine est un soin capillaire professionnel de 300 ml à base de kératine et de collagène, conçu pour accompagner votre rituel beauté. Les résultats varient selon la nature du cheveu.','KLERMA Protéine est un soin capillaire de 300 ml dont l’étiquette mentionne la kératine et le collagène. Les résultats dépendent de vos cheveux et du protocole suivi.');
s=s.replace('La liste complète des ingrédients (INCI) se trouve sur le flacon et la boîte du produit. Vérifiez-la avant utilisation.','Consultez la liste complète des ingrédients (INCI) sur l’étiquette du flacon reçu ou demandez-la au vendeur avant utilisation.').replace('توجد قائمة المكونات الكاملة على الزجاجة وعلبة المنتج. تحققي منها قبل الاستعمال.','راجعي قائمة المكونات الكاملة على ملصق العبوة التي تصلك، أو اطلبيها من البائع قبل الاستعمال.');
s=s.replaceAll('brand={"KLERMA Protéine"}','brand={"KLERMA"}').replace('brand="KLERMA Protéine"','brand="KLERMA"');
s=s.replaceAll('KLERMA Protéine, visuel du flacon et de sa boîte 300 ml','Flacon KLERMA Protéine, kératine et collagène, 300 ml').replaceAll('KLERMA Protéine، زجاجة وعلبة 300 مل','زجاجة KLERMA بروتين بالكيراتين والكولاجين، 300 مل');
s=s.replace('Visuel KLERMA Protéine : flacon et boîte','Flacon KLERMA Protéine de 300 ml').replace('صورة KLERMA Protéine: الزجاجة والعلبة','صورة زجاجة KLERMA بروتين، 300 مل');
s=s.replace('KLERMA Protéine 300 ml et sa boîte','Flacon KLERMA Protéine de 300 ml').replace('KLERMA Protéine مع علبته','زجاجة KLERMA بروتين');
s=s.replace('product={"KLERMA Protéine · 300 ml"}','product={t("KLERMA Protéine · 300 ml", "KLERMA بروتين · 300 مل")}');
s=s.replace('KLERMA Protéine علاج احترافي للشعر بالكيراتين والكولاجين، كما هو مذكور على العبوة، للعناية بألياف الشعر وإبراز جماله.','KLERMA بروتين منتج للعناية بالشعر بالكيراتين والكولاجين المذكورين على العبوة. استشيري مختصاً لاختيار طريقة الاستعمال المناسبة لشعرك.');
s=s.replace('KLERMA Protéine est un soin capillaire professionnel formulé à base de kératine et de collagène, comme mentionné sur l’emballage, pour sublimer la fibre capillaire et révéler un cheveu visiblement plus beau.','KLERMA Protéine est un soin capillaire de 300 ml. Son étiquette mentionne la kératine et le collagène. Pour l’intégrer à votre rituel, vérifiez sa compatibilité avec votre professionnel.');
s=s.replace('Consultez la liste complète des ingrédients sur le flacon et sa boîte avant utilisation.','Consultez la liste complète des ingrédients sur l’étiquette du flacon reçu avant utilisation.').replace('راجعي قائمة المكونات الكاملة على الزجاجة وعلبتها قبل الاستعمال.','راجعي قائمة المكونات الكاملة على ملصق العبوة التي تصلك قبل الاستعمال.');
s=s.replace('<p className="signature">PROTEIN<br />KERATIN & COLLAGEN</p>','<p className="signature">KLERMA<br />{t("PROTÉINE · KÉRATINE & COLLAGÈNE", "بروتين · كيراتين وكولاجين")}</p>');
s=s.replace("    document.title = language",`    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'ar' ? 'KLERMA بروتين، عناية بالكيراتين والكولاجين بحجم 300 مل. تفاصيل المنتج والطلب في المغرب عبر واتساب.' : 'Découvrez KLERMA Protéine, kératine et collagène, en flacon de 300 ml. Détails du produit et commande au Maroc sur WhatsApp.')
    document.title = language`);
fs.writeFileSync(appFile,s);
const uiFile=path.join(project,'src/MoroccoUI.tsx');s=fs.readFileSync(uiFile,'utf8').replace("id={brand==='A PROTEIN'?'hero':'accueil'}",'id="hero"').replace("const home=brand==='A PROTEIN'?'#hero':'#accueil';","const home='#hero';");fs.writeFileSync(uiFile,s);
const indexFile=path.join(project,'index.html');s=fs.readFileSync(indexFile,'utf8').replace('/favicon.svg?v=20261204','/favicon.svg?v=20261204-klerma').replace(/<title>.*?<\/title>/,'<title>KLERMA Protéine — Kératine &amp; Collagène 300 ml | Maroc</title>').replace(/<meta name="description" content="[^"]*" \/>/,'<meta name="description" content="Découvrez KLERMA Protéine, kératine et collagène, en flacon de 300 ml. Détails du produit et commande au Maroc sur WhatsApp." />');fs.writeFileSync(indexFile,s);
fs.copyFileSync('new-products/klerma-protein/public/images/product.webp',path.join(project,'public/images/klerma-protein-studio.webp'));
fs.copyFileSync('new-products/klerma-protein/public/images/product.png',path.join(project,'public/images/klerma-protein-studio.png'));
fs.writeFileSync(path.join(project,'public/favicon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#f4eee7"/><text x="32" y="47" text-anchor="middle" font-family="Georgia,serif" font-size="46" fill="#763f40">K</text></svg>');
fs.appendFileSync(path.join(project,'src/ux-fixes.css'),`\n/* KLERMA replaces the previous bottle; preserve its complete shape on every surface. */
img[src="/images/klerma-protein-studio.webp"]{mix-blend-mode:multiply}
.brand-mark{font-family:Georgia,'Times New Roman',serif!important;font-size:52px}
@media(max-width:760px){.brand-mark{font-size:39px}.brand b{font-size:19px}}
`);
console.log('Updated the existing product page to KLERMA; kept 399/699/899 DH offers.');
