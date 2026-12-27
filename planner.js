const plannerText = {
 en: {
   jump:'Plan a week ↓', title:'Weekly content planner', start:'Start date', export:'Download CSV',
   help:'Use your brief and tone above. Edit each idea, then copy a daily prompt or save all seven. Download before closing the page.',
   headers:['Date','Format','Idea','Prompt'], action:'Copy prompt', missing:'Fill in your business, audience and details above before exporting.',
   ideas:[
    'Introduce the product through one everyday problem your customer faces.',
    'Show one step behind the scenes, from preparation to the finished result.',
    'Answer a common buying question. Flag anything the business needs to confirm.',
    'Show how this product fits into a typical day for the audience.',
    'Compare two ways to use the product and ask readers which they prefer.',
    'Present the offer with its exact conditions. Do not imply it is available today unless confirmed.',
    'Ask followers what they would like to see next. Give them two options.'
   ]
 },
 ar: {
   jump:'خطّط لأسبوع ↓', title:'مخطّط المحتوى الأسبوعي', start:'تاريخ البداية', export:'تحميل CSV',
   help:'نستعمل معلومات مشروعك والنبرة اللي اخترتها فوق. عدّل كل فكرة وانسخ برومبت اليوم أو حمّل الأسبوع كامل قبل ما تغلق الصفحة.',
   headers:['التاريخ','الصيغة','الفكرة','البرومبت'], action:'نسخ البرومبت', missing:'كمّل معلومات المشروع والجمهور والتفاصيل فوق قبل التصدير.',
   ideas:[
    'عرّف بالمنتج انطلاقًا من مشكلة يومية يعيشها الزبون.',
    'صوّر خطوة من وراء الكواليس، من التحضير حتى النتيجة.',
    'جاوب عن سؤال يتكرر قبل الشراء ووضّح واش لازم يتأكّد منه صاحب المشروع.',
    'بيّن كيفاش يقدر الزبون يستعمل المنتج في يوم عادي.',
    'قارن بين طريقتين لاستعمال المنتج واسأل المتابعين واش يفضّلوا.',
    'اعرض الشروط بدقّة. ما تقولش إنّ العرض متاح اليوم إلا إذا تأكّدت.',
    'اسأل المتابعين واش حابّين يشوفوا لاحقًا واعطيهم خيارين.'
   ]
 },
 fr: {
   jump:'Planifier 7 jours ↓', title:'Calendrier de la semaine', start:'Date de début', export:'Télécharger le CSV',
   help:'Le calendrier reprend votre projet et le ton choisi. Adaptez les idées et copiez un prompt ou téléchargez la semaine avant de fermer la page.',
   headers:['Date','Format','Idée','Prompt'], action:'Copier le prompt', missing:'Complétez les trois champs du projet avant l’export.',
   ideas:[
    'Présentez le produit à partir d’un problème quotidien du client.',
    'Filmez une étape en coulisses, de la préparation au résultat.',
    'Répondez à une question fréquente avant l’achat. Signalez les points à confirmer.',
    'Montrez comment le produit s’intègre dans une journée type du public.',
    'Comparez deux usages du produit et demandez lequel les lecteurs préfèrent.',
    'Précisez les conditions de l’offre sans affirmer qu’elle est disponible aujourd’hui sauf confirmation.',
    'Proposez deux sujets pour la suite et demandez aux abonnés de voter.'
   ]
 }
};

// Use calendar days, independent of daylight saving changes and browser offset.
function weekDates(start){
 if(!/^\d{4}-\d\d-\d\d$/.test(start)||start<'0001-01-01'||start>'9999-12-25') return [];
 const date=new Date(start+'T00:00:00Z');
 if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,10)!==start) return [];
 return Array.from({length:7},()=>{
   const day=date.toISOString().slice(0,10);
   date.setUTCDate(date.getUTCDate()+1);
   return day;
 });
}
function csvCell(value){
 // Treat spreadsheet formula prefixes in user-entered ideas as literal text.
 const literal=/^[\s\uFEFF]*[=+@\-＝＋＠－]/u.test(value)?"'"+value:value;
 return '"'+literal.replaceAll('"','""')+'"';
}
function makeCSV(rows){
 return '\uFEFF'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n');
}
if(typeof module!=='undefined') module.exports={weekDates,makeCSV,plannerText};
