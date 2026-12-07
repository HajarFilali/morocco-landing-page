const pair=(fr,ar)=>({fr,ar});
const serum=require('./campaign-data.cjs').find(p=>p.slug==='scalp-applicator');
module.exports={...serum,slug:'klerma-serum',bundle:false,unit:pair('flacon','عبوة'),
 short:pair('Sérum aux huiles précieuses','سيروم الزيوت الثمينة'),
 product:pair('KLERMA Sérum capillaire aux huiles précieuses · 100 ml','KLERMA سيروم الشعر بالزيوت الثمينة · 100 مل'),
 title:pair('Le pouvoir des huiles. Le rituel KLERMA.','جمال الزيوت، بتوقيع KLERMA.'),
 description:pair('Argan, amande, romarin et lavande : offrez à vos cheveux un moment de soin avec le sérum aux huiles précieuses KLERMA Laboratoire Cosmétique. Un flacon de 100 ml, pour votre routine.','الأركان واللوز وإكليل الجبل والخزامى: امنحي شعرك لحظة عناية بسيروم الزيوت الثمينة من KLERMA Laboratoire Cosmétique. قارورة 100 مل لروتينك.'),
 meta:pair('100 ml · Sérum capillaire · Flacon avec étui','100 مل · سيروم الشعر · قارورة مع علبتها'),
 imageCaption:pair('Votre sérum de 100 ml et son étui','سيروم 100 مل مع علبته'),
 campaign:'serum-solo-hero',items:[serum.items[0]],
 benefits:[serum.benefits[0],serum.benefits[1],[pair('Un rituel à votre rythme','روتين على راحتك'),pair('En finition ou en bain d’huile avant le shampooing, selon les indications de la boîte.','كلمسة أخيرة أو حمام زيت قبل الشامبو، وفق إرشادات العلبة.')]],
 facts:[[pair('Format','الحجم'),pair('100 ml','100 مل')],[pair('Présentation','العبوة'),pair('Flacon à pipette','قارورة بقطّارة')],[pair('Le soin','العناية'),pair('Aux huiles précieuses','بالزيوت الثمينة')]],
 guideTitle:pair('Quelques gouttes. Votre moment de soin.','بضع قطرات، ولحظة عناية لك.'),
 steps:[
 [pair('Préparer','التحضير'),pair('Agitez le flacon. Déposez quelques gouttes sur la paume de votre main.','رُجّي القارورة، وضعي بضع قطرات في راحة يدك.')],
 [pair('Répartir','التوزيع'),pair('Appliquez sur cheveux secs ou humides, sur les longueurs en insistant sur les pointes.','وزّعي السيروم على الشعر الجاف أو الرطب، على طول الخصلات مع التركيز على الأطراف.')],
 [pair('Adapter votre rituel','اختيار الروتين'),pair('La boîte prévoit aussi un bain d’huile avant le shampooing, avec une pose de 30 minutes. Suivez ses précautions et adaptez la quantité à vos cheveux.','تذكر العلبة أيضاً حمام زيت قبل الشامبو لمدة 30 دقيقة. اتبعي احتياطاتها واختاري الكمية المناسبة لشعرك.')]
 ],
 guideNote:pair('Usage externe. Évitez les yeux. Respectez les indications de l’emballage, conservez le flacon à l’abri de la lumière et de la chaleur.','للاستعمال الخارجي. تجنبي ملامسة العينين، واتبعي إرشادات العلبة. احفظي القارورة بعيداً عن الضوء والحرارة.'),
 faqs:[
 [pair('Que vais-je recevoir ?','ما المنتج الذي سأتوصل به؟'),pair('Un flacon de sérum capillaire KLERMA aux huiles précieuses de 100 ml, avec son étui. Cette sélection concerne le sérum seul.','قارورة سيروم KLERMA للشعر بالزيوت الثمينة بحجم 100 مل، مع علبتها. هذا العرض خاص بالسيروم وحده.')],
 [pair('Quels ingrédients sont mis en avant ?','ما أبرز المكونات؟'),pair('La liste sur la boîte mentionne notamment les huiles d’argan, d’amande, de sésame, de lavande et de romarin, ainsi que du tocophérol. Consultez l’étiquette reçue pour la composition complète.','تذكر قائمة العلبة زيوت الأركان واللوز والسمسم والخزامى وإكليل الجبل، إضافة إلى التوكوفيرول. راجعي ملصق المنتج الذي يصلك للاطلاع على التركيبة الكاملة.')],
 [pair('Sur cheveux secs ou humides ?','على شعر جاف أم رطب؟'),pair('Les deux sont prévus sur l’emballage. Appliquez quelques gouttes sur les longueurs et les pointes, en suivant les instructions du produit.','تسمح إرشادات العلبة بالحالتين. وزّعي بضع قطرات على طول الشعر والأطراف، مع اتباع تعليمات المنتج.')],
 [pair('Que signifie Laboratoire Cosmétique ?','ما المقصود بعبارة Laboratoire Cosmétique؟'),pair('Cette mention fait partie de l’identité KLERMA imprimée sur le flacon et son étui.','هذه العبارة جزء من هوية KLERMA المطبوعة على القارورة والعلبة.')]
 ]
};
