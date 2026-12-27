const ui={
 en:{
 tag:'Small business tools',title:'Prompt Studio',sub:'Choose a task, add the facts and take your prompt to any AI assistant.',
 brief:'Your brief',sample:'Try an example',lf:'Format',clear:'Clear fields',result:'Your prompt',live:'Live',
 copy:'Copy prompt',save:'Save .txt',privacy:'Your inputs stay on this device. The live site uses Vercel Web Analytics for visits.',theme:'Change theme',
 hint:'Replace the brackets before using your prompt.',ready:'Paste into your AI assistant and review its answer.',ok:'Copied!',manual:'Text selected. Use your device’s Copy command.',
 demo:['Louz Café, Sétif','Students near campus','Iced latte for 350 DZD, available weekdays from 2 to 5 pm.']
 },
 ar:{
 tag:'أدوات للمشاريع الصغيرة',title:'استوديو البرومبتات',sub:'اختار المهمة وعمّر الخانات، ثم انسخ البرومبت لأي مساعد ذكاء اصطناعي.',
 brief:'تفاصيل مشروعك',sample:'جرّب مثالًا',lf:'الصيغة',clear:'مسح الحقول',result:'البرومبت تاعك',live:'مباشر',
 copy:'نسخ البرومبت',save:'حفظ .txt',privacy:'معلوماتك تبقى في جهازك. الموقع يستعمل Vercel Web Analytics لحساب الزيارات.',theme:'تغيير المظهر',
 hint:'عوّض الكلمات بين المعقوفات بمعلومات مشروعك قبل الاستعمال.',ready:'الصق البرومبت في مساعدك وراجع الإجابة.',ok:'تم النسخ!',manual:'تم تحديد النص. اختار نسخ من جهازك.',
 demo:['مقهى لوز، سطيف','طلبة الجامعة القريبة','لاتيه مثلّج بـ 350 دج، من 2 حتى 5 مساءً خلال أيام الأسبوع الدراسي.']
 },
 fr:{
 tag:'Outils pour petites entreprises',title:'Studio de prompts',sub:'Choisissez une tâche, précisez les faits et copiez le prompt dans votre assistant IA.',
 brief:'Votre projet',sample:'Voir un exemple',lf:'Format',clear:'Effacer les champs',result:'Votre prompt',live:'En direct',
 copy:'Copier le prompt',save:'Fichier .txt',privacy:'Vos saisies restent sur cet appareil. Le site utilise Vercel Web Analytics pour compter les visites.',theme:'Changer de thème',
 hint:'Remplacez les champs entre crochets avant utilisation.',ready:'Collez le prompt dans votre assistant IA et vérifiez la réponse.',ok:'Copié !',manual:'Texte sélectionné. Utilisez la commande Copier.',
 demo:['Café Louz, Sétif','Étudiants du campus voisin','Latte glacé à 350 DZD en semaine de 14 h à 17 h.']
 }
};
const icons=[
 'M3 7 12 2 21 7V17L12 22 3 17ZM3 7 12 12 21 7M12 12V22M8 5 17 9',
 'M3 4H21V17H10L4 21V17H3ZM8 9H16M8 13H12',
 'M3 10H8L20 4V20L8 15H3ZM8 10V15L10 21H6L5 15',
 'M3 14V11A9 9 0 0 1 21 11V16Q21 21 14 21M3 12H7V18H3ZM21 12H17V18H21',
 'M2 5H22V19H2ZM2 5 12 13 22 5',
 'M9 2H15V8H9ZM12 8V12M5 16V12H19V16M2 16H8V22H2ZM16 16H22V22H16Z'
];
const el=id=>document.getElementById(id);
const fields=['business','audience','details'].map(el);
const values=()=>fields.map(input=>input.value);
let lang='en',task=0;
function render(){
 const data=values();
 updateReady();
 el('output').textContent=build(lang,task,Number(el('format').value),Number(el('tone').value),data);
 el('status').textContent=data.every(x=>x.trim())?ui[lang].ready:ui[lang].hint;
}
function options(id,list,index){
 el(id).replaceChildren(...list.map((name,i)=>new Option(name,i)));
 el(id).selectedIndex=index;
}
const cases={
 en:['A student reports being charged twice for a latte. The team must check the receipt first.','Collect café preorders from a form. Check duplicates and ask staff before confirming pickup.'],
 fr:['Un étudiant signale un double paiement pour un latte. L’équipe doit vérifier le reçu.','Collecter les précommandes par formulaire. Détecter les doublons et faire valider le retrait par le personnel.'],
 ar:['قال طالب إن ثمن اللاتيه تحسب عليه مرتين. لازم الفريق يراجع الوصل أولًا.','اجمع طلبات المقهى المسبقة عبر استمارة. تحقّق من التكرار وخذ موافقة العامل قبل تأكيد الاستلام.']
};
function sampleData(){
 const data=ui[lang].demo.slice();
 if(task===3||task===5) data[2]=cases[lang][task===3?0:1];
 return data;
}
function isSample(){
 const current=sampleData();
 return values().every((v,i)=>v===current[i]);
}
function choose(index,format=0){
 const refresh=isSample();
 task=index;
 Array.from(el('tasks').children).forEach((btn,i)=>btn.setAttribute('aria-pressed',i===task));
 const row=templates[lang][task];
 options('format',[row[1],row[3],row[5]],format);
 fields[2].placeholder=sampleData()[2];
 if(refresh) fill(sampleData());
 render();
}
function fill(data){
 fields.forEach((input,i)=>input.value=data[i]);
 render();
}
function translate(){
 const example=isSample();
 lang=el('lang').value;
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 const words=ui[lang];
 for(const key of ['tag','title','sub','brief','sample','lf','clear','result','live','copy','save','privacy']){
   el(key).textContent=words[key];
 }
 el('theme').setAttribute('aria-label',words.theme);
 ['lb','la','ld','lt'].forEach((key,i)=>el(key).textContent=settings[lang][i]);
 fields.forEach((input,i)=>input.placeholder=words.demo[i]);
 el('tasks').replaceChildren(...templates[lang].map(([name],i)=>{
   const btn=document.createElement('button');
   btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[i]+'"/></svg>';
   btn.append(name);
   btn.onclick=()=>choose(i);
   return btn;
 }));
 options('tone',settings[lang].slice(4,7),Number(el('tone').value));
 choose(task,Number(el('format').value));
 if(example) fill(sampleData());
 drawWeek();
 translateBusiness();
 updateShare();
}
el('lang').onchange=translate;
el('theme').onclick=()=>document.documentElement.classList.toggle('dark');
el('sample').onclick=()=>fill(sampleData());
el('clear').onclick=()=>{fill(['','','']); fields[0].focus()};
for(const input of [...fields,el('tone'),el('format')]) input.oninput=render;
el('copy').onclick=async()=>{
 const output=el('output');
 try{
   await navigator.clipboard.writeText(output.textContent);
   el('status').textContent=ui[lang].ok;
 }catch{
   const range=document.createRange();
   range.selectNodeContents(output);
   const selection=window.getSelection();
   selection.removeAllRanges();
   selection.addRange(range);
   el('status').textContent=ui[lang].manual;
 }
};
el('save').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([el('output').textContent],{type:'text/plain;charset=utf-8'}));
 link.download='prompt-'+lang+'.txt';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
const draftIdeas=Object.fromEntries(Object.entries(plannerText).map(([key,item])=>[key,item.ideas.slice()]));
const formats=[0,1,2,1,2,0,0];
const today=new Date();
el('start').value=[today.getFullYear(),today.getMonth()+1,today.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
function updateReady(){
 const complete=values().every(v=>v.trim());
 el('weekNote').textContent=complete?'':plannerText[lang].missing;
 el('export').disabled=!complete||!el('start').validity.valid;
 for(const button of el('days').querySelectorAll('button')) button.disabled=!complete;
}
function dailyRow(date,i){
 const idea=draftIdeas[lang][i].trim()||plannerText[lang].ideas[i];
 const format=formats[i];
 const base=build(lang,1,format,Number(el('tone').value),values());
 const prompt=base+'\n\n'+plannerText[lang].headers[2]+' — '+idea;
 return [date,templates[lang][1][1+2*format],idea,prompt];
}
function drawWeek(){
 const words=plannerText[lang];
 for(const [id,key] of Object.entries({jump:'jump',weekTitle:'title',weekHelp:'help',dateLabel:'start',export:'export'})){
   el(id).textContent=words[key];
 }
 const dates=weekDates(el('start').value);
 el('days').replaceChildren(...dates.map((date,i)=>{
   const row=document.createElement('div');
   const meta=document.createElement('div');
   const day=document.createElement('time');
   day.dateTime=date;
   day.textContent=new Intl.DateTimeFormat(lang,{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(date));
   const format=document.createElement('small');
   format.textContent=dailyRow(date,i)[1];
   meta.append(day,format);
   const input=document.createElement('textarea');
   input.rows=2;
   input.dir='auto';
   input.maxLength=500;
   input.setAttribute('aria-label',words.headers[2]+' '+date);
   input.placeholder=words.ideas[i];
   input.value=draftIdeas[lang][i];
   input.oninput=()=>{draftIdeas[lang][i]=input.value};
   const button=document.createElement('button');
   button.textContent=words.action;
   button.setAttribute('aria-label',words.action+' '+date);
   button.onclick=async()=>{
     const prompt=dailyRow(date,i)[3];
     try{
       await navigator.clipboard.writeText(prompt);
       button.textContent=ui[lang].ok;
       setTimeout(()=>button.textContent=words.action,1800);
     }catch{
       el('manualText').textContent=ui[lang].manual;
       el('selection').value=prompt;
       el('manual').showModal();
       el('selection').select();
     }
   };
   row.append(meta,input,button);
   return row;
 }));
 updateReady();
}
el('start').oninput=drawWeek;
el('export').onclick=()=>{
 const dates=weekDates(el('start').value);
 if(!dates.length||!el('start').reportValidity()) return;
 const rows=[plannerText[lang].headers,...dates.map(dailyRow)];
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([makeCSV(rows)],{type:'text/csv;charset=utf-8'}));
 link.download='week-'+dates[0]+'-'+lang+'.csv';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),30000);
};
const exampleNumbers=[15,2,5,0.5,20,30,40];
const inputs=exampleNumbers.map((value,i)=>{
 const label=document.createElement('label');
 const input=document.createElement('input');
 input.id='amount'+i;
 input.type='number';
 input.required=true;
 input.min=i===4?'1':'0';
 input.max=({2:'99.99',4:'100000',6:'100'})[i]||'10000000';
 input.step=i===4?'1':'0.01';
 input.inputMode=i===4?'numeric':'decimal';
 input.value=value;
 label.append(document.createElement('span'),input);
 el('numbers').append(label);
 input.oninput=calculate;
 return input;
});
function renderDashboard(args,data){
 const w=dashWords[lang];
 const labels={dashTitle:'heading',edit:'change',dashTag:'tag',chartTitle:'label',guide:'guide',mixTitle:'breakdown',totalLabel:'total',backTop:'back'};
 for(const [id,key] of Object.entries(labels)) el(id).textContent=w[key];
 el('toStudio').textContent=ui[lang].title+' ↓';
 document.title='AI Business Toolkit | '+businessText[lang].title+' · '+plannerText[lang].title;
 document.querySelector('meta[name="description"]').content=w.summary;
 el('badData').textContent=data?'':w.invalid;
 el('charts').hidden=!data;
 if(!data) return;
 const words=businessText[lang];
 const currency=el('currency').value;
 el('chartTitle').textContent=w.label+' ('+currency+')';
 const money=new Intl.NumberFormat(lang,{style:'currency',currency,currencyDisplay:'code'});
 const number=new Intl.NumberFormat(lang,{minimumFractionDigits:2,maximumFractionDigits:2});
 const rows=scenarios(args);
 const base=rows.findIndex(row=>row.delta===0);
 const minimum=Math.min(0,...rows.map(row=>row.profit));
 const maximum=Math.max(0,...rows.map(row=>row.profit));
 const range=maximum-minimum||1;
 const baseline=-minimum/range*100;
 el('exampleFlag').textContent=inputs.every((input,i)=>input.valueAsNumber===exampleNumbers[i])?w.source:w.custom;
 el('volume').textContent=w.volume+' · '+args[4].toLocaleString(lang);
 el('salesLabel').textContent=words.results[0];
 const buttons=rows.map((row,i)=>{
   const button=document.createElement('button');
   const value=document.createElement('span');
   value.textContent=number.format(row.profit);
   const plot=document.createElement('span');
   plot.className='plot';
   plot.style.setProperty('--zero',baseline+'%');
   const bar=document.createElement('span');
   bar.style.height=Math.abs(row.profit)/range*100+'%';
   bar.style.bottom=(baseline+Math.min(0,row.profit)/range*100)+'%';
   if(row.profit<0) bar.className='negative';
   plot.append(bar);
   const label=document.createElement('span');
   label.textContent=number.format(row.cents/100);
   const description=words.fields[0]+' '+money.format(row.cents/100)+' · '+words.results[1]+' '+money.format(row.profit);
   button.setAttribute('aria-label',description);
   button.title=description;
   button.append(value,plot,label);
   button.onclick=()=>selectPrice(i);
   return button;
 });
 el('bars').replaceChildren(...buttons);
 function selectPrice(index){
   const row=rows[index];
   buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===index));
   el('selectedPrice').textContent=words.results[1]+' · '+money.format(row.profit);
   el('adopt').disabled=index===base;
   el('adopt').textContent=index===base?w.current:w.apply;
   el('adopt').onclick=()=>{
     inputs[0].value=(row.cents/100).toFixed(2);
     calculate();
     el('bars').querySelector('[aria-pressed=true]').focus({preventScroll:true});
   };
   const total=row.costs.reduce((sum,c)=>sum+c,0);
   const stops=row.costs.map(c=>total?100*c/total:0);
   const ring=document.querySelector('.donut');
   ring.style.background=total?'conic-gradient(var(--product) 0 '+stops[0]+'%,var(--fees) 0 '+(stops[0]+stops[1])+'%,var(--fixed) 0)':'var(--edge)';
   el('totalCosts').textContent=money.format(total);
   el('sales').textContent=money.format(row.revenue);
   el('legend').replaceChildren(...row.costs.map((cost,i)=>{
     const item=document.createElement('div');
     const value=document.createElement('span');
     value.textContent=money.format(cost);
     item.append(w.parts[i],value);
     return item;
   }));
 }
 selectPrice(base);
}
function calculate(){
 const words=businessText[lang];
 const metrics=el('metrics');
 metrics.replaceChildren();
 const args=inputs.map((field,i)=>Math.round(field.valueAsNumber*(i===4?1:100)));
 const data=inputs.every(f=>f.validity.valid)&&estimate(args);
 renderDashboard(args,data);
 const note=el('calcNote');
 if(!data){
   note.textContent=words.invalid;
   return;
 }
 const money=new Intl.NumberFormat(lang,{style:'currency',currency:el('currency').value,currencyDisplay:'code'});
 const percent=new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:2});
 const list=[data.revenue,data.profit,data.margin,data.breakEven,data.target];
 list.forEach((value,i)=>{
   const box=document.createElement('div');
   const amount=document.createElement('output');
   amount.id='metric'+i;
   amount.textContent=value===null?'—':i===2?percent.format(value/100):i===3?value.toLocaleString(lang):money.format(value);
   box.append(words.results[i],amount);
   metrics.append(box);
 });
 note.textContent=[data.target===null?(args[2]+args[6]>=10000?words.limit:words.zero):'',data.breakEven===null?words.loss:''].filter(Boolean).join(' ');
}
el('resetCalc').onclick=()=>{
 inputs.forEach((input,i)=>input.value=exampleNumbers[i]);
 el('currency').value='USD';
 calculate();
};
el('currency').onchange=calculate;
function ideaData(){
 const row=businessText[lang].offers[el('sector').selectedIndex];
 return [row[el('kind').selectedIndex+1],row[0],row[4]];
}
function showIdea(){
 const [title,,test]=ideaData();
 el('offer').textContent=title;
 el('trial').textContent=test;
}
el('sector').onchange=el('kind').onchange=showIdea;
let previousBrief;
el('applyIdea').onclick=()=>{
 if(values().some(Boolean)&&!confirm(businessText[lang].replace)) return;
 previousBrief={data:values(),task,format:el('format').selectedIndex};
 choose(2,1);
 fill(ideaData());
 el('undo').hidden=false;
 el('business').focus();
};
el('undo').onclick=()=>{
 choose(previousBrief.task,previousBrief.format);
 fill(previousBrief.data);
 previousBrief=null;
 el('undo').hidden=true;
 el('business').focus();
};
function translateBusiness(){
 const words=businessText[lang];
 const labels={calcTitle:'title',calcHelp:'help',resetCalc:'reset',currencyLabel:'currency',ideasTitle:'ideas',ideasHelp:'intro',sectorLabel:'sector',kindLabel:'kind',testLabel:'test',applyIdea:'use',undo:'undo'};
 for(const [id,key] of Object.entries(labels)) el(id).textContent=words[key];
 el('goCalc').textContent=words.title+' ↓';
 el('goIdeas').textContent=words.ideas+' ↓';
 inputs.forEach((input,i)=>input.previousElementSibling.textContent=words.fields[i]);
 options('sector',words.offers.map(row=>row[0]),Number(el('sector').value));
 options('kind',words.types,Number(el('kind').value));
 showIdea();
 calculate();
}
const outreach={
 en:['Share a tool','Copy link','Give feedback on GitHub','The link includes only the tool and language. GitHub feedback is public. Use fictional examples.','Link copied'],
 ar:['شارك أداة','نسخ الرابط','ابعث ملاحظاتك على GitHub','الرابط فيه غير الأداة واللغة. الملاحظات على GitHub علنية، استعمل أمثلة وهمية.','تم نسخ الرابط'],
 fr:['Partager un outil','Copier le lien','Donner un avis sur GitHub','Le lien contient uniquement l’outil et la langue. Les avis sur GitHub sont publics. Utilisez des exemples fictifs.','Lien copié']
};
const destinations=['dashboard','studio','planner','pricing','ideas'];
function updateShare(){
 const words=outreach[lang];
 const section=destinations.includes(el('destination').value)?el('destination').value:'dashboard';
 const labels=[dashWords[lang].heading,ui[lang].title,plannerText[lang].title,businessText[lang].title,businessText[lang].ideas];
 el('destination').replaceChildren(...labels.map((label,i)=>new Option(label,destinations[i])));
 el('destination').value=section;
 el('shareTitle').textContent=words[0];
 el('copyLink').textContent=words[1];
 el('feedback').textContent=words[2];
 el('feedback').href='https://github.com/6zyfh4hmyc-code/ai-business-toolkit/issues/new?template=feedback-'+lang+'.yml';
 el('shareInfo').textContent=words[3];
 el('linkStatus').textContent='';
 const url=new URL(document.querySelector('link[rel="canonical"]').href);
 url.searchParams.set('lang',lang);
 url.hash=section;
 el('shareURL').textContent=url.href;
 el('shareURL').href=url.href;
}
el('destination').onchange=updateShare;
el('copyLink').onclick=async()=>{
 const link=el('shareURL').href;
 try{
   await navigator.clipboard.writeText(link);
   if(link===el('shareURL').href) el('linkStatus').textContent=outreach[lang][4];
 }catch{
   el('manualText').textContent=ui[lang].manual;
   el('selection').value=link;
   el('manual').showModal();
   el('selection').select();
 }
};
const requested=new URLSearchParams(location.search).get('lang');
const preferred=Object.hasOwn(ui,requested)?requested:navigator.language.split('-')[0];

el('lang').value=Object.hasOwn(ui,preferred)?preferred:'en';
translate();

// Only the public site counts visits. Never send user inputs as events.
if(location.origin==='https://ai-business-toolkit-beta.vercel.app'){
 window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
 const analytics=document.createElement('script');
 analytics.src='/_vercel/insights/script.js';
 analytics.defer=true;
 document.head.append(analytics);
}
