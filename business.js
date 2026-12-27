// Monetary inputs are hundredths, rates are basis points. Keep fractional
// fees through the calculation and round required prices upwards.
function estimate([price,cost,fee,extra,units,overhead,margin]){
 const inputs=[price,cost,fee,extra,units,overhead,margin];
 if(inputs.some(x=>!Number.isSafeInteger(x)||x<0||x>1e9)||units<1||units>1e5||fee>=10000||margin>10000) return null;
 const [p,c,f,e,n,h,m]=inputs.map(BigInt);
 const scale=10000n;
 const contribution=p*(scale-f)-(c+e)*scale;
 const earnings=contribution*n-h*scale;
 const ceil=(a,b)=>Number((a+b-1n)/b);
 return {
   revenue:price*units/100,
   profit:Number(earnings)/1e6,
   margin:p?Number(earnings)/Number(p*n*100n):null,
   breakEven:contribution>0n?ceil(h*scale,contribution):null,
   target:f+m<scale&&(c+e+h)>0n?ceil(((c+e)*n+h)*scale,n*(scale-f-m))/100:null
 };
}
const businessText={
 en:{
   title:'Profit & pricing',ideas:'Business ideas',currency:'Currency',
   help:'Example figures only. Use one period for sales and overhead. Currency changes the label only. Enter fees yourself. Taxes and per-sale rounding are excluded.',
   fields:['Selling price','Cost per sale','Fee (%)','Fixed fee per sale','Units sold','Overhead for period','Target margin (%)'],
   results:['Revenue','Estimated profit','Profit margin','Break-even units','Price for target margin'],
   invalid:'Use nonnegative amounts up to 10 million with at most two decimals, 1–100,000 whole units and fees below 100%.',
   limit:'The fee and target margin must total less than 100% for a target price.',
   zero:'With zero costs, there is no unique positive cost-based price.',
   loss:'Each sale covers no overhead. Check your price and costs.',
   reset:'Reset example',sector:'Customers',kind:'Offer type',types:['Digital product','Service','Automation'],
   intro:'Choose a customer and an offer. Test the idea before building it.',
   test:'First test',use:'Use in brief',replace:'Replace your current brief with this idea?',undo:'Restore previous brief',
   offers:[
    ['Independent cafés','A month of editable menu and story templates','Photograph five signature drinks for a seasonal menu','A preorder form that flags duplicate orders','Show a sample to three café owners and ask how they handle menu changes or orders today.'],
    ['Online sellers','A spreadsheet for tracking profit by product','Rewrite five listings using verified product details','A low-stock alert based on weekly inventory','Ask two sellers to walk you through their last product update and test one item together.'],
    ['Freelancers','A client onboarding checklist and proposal kit','Set up a portfolio page for one specialty','A reminder for unanswered proposals','Ask three freelancers about the last time a prospect went quiet. Show a one-client demo.'],
    ['Tutors','Editable revision cards for a single lesson','Turn one lesson into a practice quiz','A weekly lesson reminder with teacher approval','Ask a tutor to test a sample with a fictional lesson and describe what they would change.']
   ]
 },
 ar:{
   title:'الأرباح والتسعير',ideas:'أفكار مشاريع',currency:'العملة',
   help:'الأرقام مثال فقط. استعمل نفس الفترة للمبيعات والمصاريف. تغيير العملة يبدّل الرمز فقط. أدخل الرسوم بنفسك. الحساب ما يشملش الضرائب ولا تقريب الرسوم لكل عملية.',
   fields:['سعر البيع','تكلفة كل بيعة','العمولة (%)','رسم ثابت لكل بيعة','عدد المبيعات','مصاريف الفترة الثابتة','هامش الربح المطلوب (%)'],
   results:['المداخيل','الربح التقديري','هامش الربح','عدد المبيعات لتغطية التكاليف','سعر البيع للهامش المطلوب'],
   invalid:'أدخل مبالغ من صفر إلى 10 ملايين بمنزلتين عشريتين على الأكثر، وعددًا صحيحًا من 1 إلى 100000 وعمولة أقل من 100٪.',
   limit:'لحساب السعر، لازم مجموع العمولة والهامش المطلوب يكون أقل من 100٪.',
   zero:'إذا التكاليف صفر، ما نقدرش نحدّد سعرًا موجبًا واحدًا على أساسها.',
   loss:'البيعة ما تخلّيش مبلغ لتغطية المصاريف الثابتة. راجع السعر والتكاليف.',
   reset:'استرجاع المثال',sector:'الزبائن',kind:'نوع العرض',types:['منتج رقمي','خدمة','أتمتة'],
   intro:'اختار الزبائن ونوع العرض. جرّب الفكرة معاهم قبل ما تبدأ تبنيها.',
   test:'أول تجربة',use:'استعمل الفكرة في البرومبت',replace:'تبدّل معلومات المشروع الحالية بهذه الفكرة؟',undo:'استرجع المعلومات السابقة',
   offers:[
    ['أصحاب المقاهي','قوالب منيو وستوري قابلة للتعديل لشهر كامل','تصوير خمسة مشروبات مميّزة لمنيو الموسم','استمارة طلب مسبق تنبّه للطلبات المكرّرة','ورّي نموذج لثلاثة أصحاب مقاهي واسألهم كيفاش يحدّثوا المنيو أو يتابعوا الطلبات.'],
    ['أصحاب المتاجر الإلكترونية','جدول لحساب ربح كل منتج','إعادة كتابة وصف خمسة منتجات بمعلومات مؤكدة','تنبيه بنقص المخزون اعتمادًا على الجرد الأسبوعي','اطلب من بائعين يورّيوك آخر تعديل لمنتج وجرّبوا النموذج على منتج واحد.'],
    ['المستقلون','قائمة خطوات لاستقبال زبون جديد وقوالب عروض','إنشاء صفحة أعمال مخصّصة لتخصص واحد','تذكير بالعروض اللي ما جاهاش ردّ','اسأل ثلاثة مستقلين عن آخر زبون توقّف عن الردّ وورّيهم مثالًا لزبون واحد.'],
    ['أساتذة الدروس الخصوصية','بطاقات مراجعة قابلة للتعديل لدرس واحد','تحويل درس إلى اختبار تدريبي','تذكير أسبوعي بالدروس بعد موافقة الأستاذ','خلّي أستاذ يجرّب النموذج بدرس افتراضي ويقترح واش يبدّل فيه.']
   ]
 },
 fr:{
   title:'Bénéfice et prix',ideas:'Idées de projets',currency:'Devise',
   help:'Chiffres fictifs. Utilisez la même période pour les ventes et les charges. La devise change le libellé sans conversion. Saisissez les frais. Hors taxes et arrondis par transaction.',
   fields:['Prix de vente','Coût par vente','Commission (%)','Frais fixes par vente','Unités vendues','Charges de la période','Marge visée (%)'],
   results:['Chiffre d’affaires','Bénéfice estimé','Taux de marge sur ventes','Seuil en unités','Prix pour la marge visée'],
   invalid:'Entrez des montants positifs ou nuls jusqu’à 10 millions avec deux décimales maximum, 1 à 100 000 unités entières et une commission inférieure à 100 %.',
   limit:'Pour calculer le prix, la somme de la commission et de la marge doit rester sous 100 %.',
   zero:'Sans coûts, il n’existe pas de prix positif unique fondé sur les coûts.',
   loss:'Chaque vente ne dégage rien pour les charges. Vérifiez prix et coûts.',
   reset:'Rétablir l’exemple',sector:'Clientèle',kind:'Type d’offre',types:['Produit numérique','Service','Automatisation'],
   intro:'Choisissez un public et une offre. Testez l’idée avant de la développer.',
   test:'Premier test',use:'Utiliser cette idée',replace:'Remplacer les informations actuelles par cette idée ?',undo:'Restaurer le projet précédent',
   offers:[
    ['Cafés indépendants','Un mois de modèles de menus et de stories','Photographier cinq boissons pour la carte de saison','Un formulaire de précommande qui détecte les doublons','Montrez un exemple à trois gérants et demandez comment ils gèrent les menus ou les commandes.'],
    ['Boutiques en ligne','Un tableau de bénéfice par produit','Réécrire cinq fiches avec des données vérifiées','Une alerte de stock faible basée sur un inventaire hebdomadaire','Demandez à deux vendeurs de montrer leur dernière mise à jour et testez un produit ensemble.'],
    ['Indépendants','Un kit d’accueil client avec modèles de devis','Créer un portfolio pour une spécialité','Un rappel pour les devis sans réponse','Interrogez trois indépendants sur leur dernier prospect sans réponse puis montrez une démo.'],
    ['Professeurs particuliers','Des fiches de révision modifiables pour une leçon','Transformer un cours en quiz','Un rappel de cours hebdomadaire validé par le professeur','Demandez à un professeur de tester un cours fictif et de préciser ce qu’il changerait.']
   ]
 }
};
if(typeof module!=='undefined') module.exports={estimate,businessText};
