if(typeof module!=="undefined") var estimate=require("./business.js").estimate;
// Prices in hundredths. Round each hypothetical price before calculating fees.
function scenarios(args){
 const [price,cost,rate,flat,units,overhead]=args;
 if(!Number.isSafeInteger(price)||price<0||price>1e9) return [];
 const seen=new Set();
 const rows=[];
 for(const delta of [0,-20,-10,10,20]){
   const cents=Math.floor((price*(100+delta)+50)/100);
   if(cents>1e9||seen.has(cents)) continue;
   seen.add(cents);
   const values=[...args];
   values[0]=cents;
   const result=estimate(values);
   if(!result) return [];
   const costs=[cost*units/100,(cents*rate/10000+flat)*units/100,overhead/100];
   rows.push({...result,delta,cents,costs});
 }
 return rows.sort((a,b)=>a.cents-b.cents);
}
const dashWords={
 en:{
  heading:'Business dashboard',tag:'Price simulator',source:'Example inputs',custom:'Your inputs',
  guide:'Compare selling prices at the same sales volume. Select a bar to see the figures.',
  breakdown:'Cost breakdown',parts:['Product costs','Fees','Overhead'],total:'Total costs',
  change:'Edit inputs',apply:'Use this price',current:'Current price',back:'Dashboard',invalid:'Check the highlighted calculator fields.',
  label:'Estimated profit by selling price',volume:'Units',summary:'Profit and pricing calculator, weekly content planner and prompt builder for small businesses. Works locally in English, French and Arabic.'
 },
 fr:{
  heading:'Tableau de bord',tag:'Simulation de prix',source:'Exemple',custom:'Vos données',
  guide:'Comparez les prix à volume constant. Sélectionnez une barre pour voir les chiffres.',
  breakdown:'Répartition des coûts',parts:['Coûts produits','Frais','Charges fixes'],total:'Coût total',
  change:'Modifier les données',apply:'Utiliser ce prix',current:'Prix actuel',back:'Tableau de bord',invalid:'Vérifiez les champs signalés dans le calculateur.',
  label:'Bénéfice estimé par prix de vente',volume:'Unités',summary:'Calculez vos prix, préparez votre calendrier de contenu et créez des prompts en français, arabe et anglais.'
 },
 ar:{
  heading:'لوحة التحكم',tag:'محاكاة الأسعار',source:'أرقام تجريبية',custom:'الأرقام تاعك',
  guide:'قارن أسعار البيع بنفس عدد المبيعات. اختار عمود باش تشوف التفاصيل.',
  breakdown:'توزيع التكاليف',parts:['تكاليف المنتج','الرسوم','المصاريف الثابتة'],total:'إجمالي التكاليف',
  change:'تعديل الأرقام',apply:'اعتماد هذا السعر',current:'السعر الحالي',back:'لوحة التحكم',invalid:'راجع الخانات المحدّدة في الحاسبة.',
  label:'الربح التقديري حسب سعر البيع',volume:'عدد المبيعات',summary:'احسب الأرباح والأسعار وخطّط للمحتوى الأسبوعي وأنشئ البرومبتات بالعربية والفرنسية والإنجليزية.'
 }
};
if(typeof module!=='undefined') module.exports={scenarios,dashWords};
