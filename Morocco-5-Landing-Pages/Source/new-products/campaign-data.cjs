const pair=(fr,ar)=>({fr,ar});
module.exports=require('./bundle-data.cjs').map(p=>{
 const m=p.slug==='mielle';
 return {...p,
 title:pair(m?'La force du végétal. La beauté de vos cheveux.':'Les huiles précieuses. La précision KLERMA.',m?'قوة الزيوت النباتية لجمال شعرك.':'زيوت ثمينة، وعناية بتوقيع KLERMA.'),
 description:pair(m?'Offrez à vos cheveux le rituel Rosemary Mint : une huile au romarin, à la menthe et à la biotine, accompagnée de son peigne applicateur.':'Argan, amande, romarin et lavande : découvrez le sérum aux huiles précieuses de KLERMA Laboratoire Cosmétique, avec son peigne applicateur.',m?'دلّلي شعرك بروتين Rosemary Mint: زيت بإكليل الجبل والنعناع والبيوتين، مع مشط لتوزيع الزيوت.':'الأركان واللوز وإكليل الجبل والخزامى: اكتشفي سيروم الزيوت الثمينة من KLERMA Laboratoire Cosmétique، مع مشط التوزيع.'),
 eyebrow:pair(m?'ROSEMARY MINT · LE RITUEL BOTANIQUE':'KLERMA LABORATOIRE COSMÉTIQUE · HUILES PRÉCIEUSES',m?'ROSEMARY MINT · روتين بالزيوت النباتية':'KLERMA LABORATOIRE COSMÉTIQUE · الزيوت الثمينة'),
 campaign:m?'mielle-botanical':'serum-botanical',model:m?'mielle-ritual':'serum-ritual',
 ingredients:m?[
 [pair('Romarin','إكليل الجبل'),pair('L’huile végétale aromatique qui signe le rituel Rosemary Mint.','زيت عطري نباتي يمنح روتين Rosemary Mint هويته.')],
 [pair('Menthe poivrée','النعناع الفلفلي'),pair('Une huile essentielle présente dans la formule de la marque.','زيت عطري أساسي ضمن تركيبة العلامة.')],
 [pair('Biotine','البيوتين'),pair('L’ingrédient qui complète cette formule de soin capillaire.','مكوّن يكمّل تركيبة العناية بالشعر.')]
 ]:[
 [pair('Argan & amande','الأركان واللوز'),pair('Des huiles végétales qui ouvrent la liste des ingrédients de votre sérum.','زيوت نباتية تتصدر قائمة مكونات السيروم.')],
 [pair('Romarin & lavande','إكليل الجبل والخزامى'),pair('Deux huiles aromatiques mentionnées sur la boîte KLERMA.','زيتان عطريان مذكوران على علبة KLERMA.')],
 [pair('Sésame & vitamine E','السمسم وفيتامين E'),pair('Huile de sésame et tocophérol, également présents dans la composition.','زيت السمسم والتوكوفيرول، من المكونات المذكورة أيضاً.')]
 ],
 statement:pair(m?'Nourrir. Adoucir. Révéler l’éclat.':'Quelques gouttes. Un vrai moment pour vos cheveux.',m?'تغذية ونعومة ولمعان.':'بضع قطرات، ولحظة عناية تستحقها خصلاتك.'),
 benefits:m?[
 [pair('Cuir chevelu & longueurs','الفروة وطول الشعر'),pair('Un soin huileux pour nourrir le cuir chevelu et les cheveux secs, selon les conseils de Mielle.','عناية زيتية لتغذية فروة الرأس والشعر الجاف، وفق إرشادات Mielle.')],
 [pair('Douceur & brillance','نعومة ولمعان'),pair('Pour des pointes à l’aspect plus lisse et une chevelure lumineuse.','لأطراف تبدو أنعم وشعر أكثر إشراقاً.')],
 [pair('Le geste en plus','خطوة تكمّل الروتين'),pair('Votre huile de 59 ml et un peigne manuel réunis pour composer votre rituel.','زيت 59 مل ومشط يدوي معاً لتنسيق روتين العناية.')]
 ]:[
 [pair('Nourrir les longueurs','العناية بطول الشعر'),pair('Quelques gouttes à répartir sur cheveux secs ou humides, en insistant sur les pointes.','بضع قطرات على الشعر الجاف أو الرطب، مع التركيز على الأطراف.')],
 [pair('Une finition lumineuse','لمسة من اللمعان'),pair('Un geste de finition pour accompagner la brillance et la douceur de vos cheveux.','خطوة أخيرة للعناية بنعومة الشعر ولمعانه.')],
 [pair('Votre duo complet','ثنائي العناية'),pair('Le sérum de 100 ml et un peigne applicateur, dans une seule sélection.','سيروم 100 مل ومشط توزيع في مجموعة واحدة.')]
 ],
 storyEyebrow:pair(m?'DES INGRÉDIENTS À VOTRE RITUEL':'LE VÉGÉTAL AU CŒUR DU SOIN',m?'من المكونات إلى روتينك':'الزيوت النباتية في قلب العناية'),
 storyTitle:pair(m?'Romarin. Menthe. Et un peu de temps pour vous.':'Des huiles choisies. Une identité de laboratoire.',m?'إكليل الجبل والنعناع، ولحظة لك وحدك.':'زيوت مختارة، وهوية مختبر تجميلي.'),
 storyText:pair(m?'Mielle associe des huiles botaniques et de la biotine pour nourrir le cuir chevelu, conditionner les cheveux secs et lisser l’aspect des pointes. Un rituel à adopter selon les besoins de vos cheveux.':'Sous la signature KLERMA Laboratoire Cosmétique, ce sérum réunit plusieurs huiles végétales et aromatiques. Sa boîte mentionne notamment l’argan, l’amande, le sésame, le romarin et la lavande. La nature des huiles, dans un soin à intégrer à votre routine.',m?'تجمع Mielle بين الزيوت النباتية والبيوتين لتغذية فروة الرأس والعناية بالشعر الجاف وتنعيم مظهر الأطراف. روتين تختارينه حسب احتياجات شعرك.':'بتوقيع KLERMA Laboratoire Cosmétique، يجمع السيروم زيوتاً نباتية وعطرية متعددة. تذكر العلبة الأركان واللوز والسمسم وإكليل الجبل والخزامى. عناية بالزيوت ضمن روتينك اليومي.'),
 editorialAlt:pair(m?'Mise en scène botanique Mielle avec romarin et menthe':'Composition illustrative du sérum KLERMA, huiles et verrerie cosmétique',m?'مشهد توضيحي لمنتج Mielle مع إكليل الجبل والنعناع':'مشهد توضيحي لسيروم KLERMA مع الزيوت وأدوات زجاجية تجميلية'),
 editorialCaption:pair('Mise en scène créée pour présenter le rituel.','مشهد مصمم لتقديم روتين العناية.'),
 source:m?p.source:undefined,
 guideNote:pair('Suivez les indications de chaque produit. Vérifiez la compatibilité du soin avec le réservoir avant de le remplir. Usage externe ; évitez les yeux.','اتبعي إرشادات كل منتج، وتحققي من توافقه مع خزان المشط قبل ملئه. للاستعمال الخارجي؛ تجنبي ملامسة العينين.')
 };
});
