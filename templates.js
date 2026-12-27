// Each row holds a task, followed by three format and instruction pairs.
const templates = {
 en:[
 ['Product','Listing','Write a title, a 60-word description and three benefit bullets linked to real features.','FAQ','Write five buyer questions and short answers. Flag unknown details.','Taglines','Give five distinct taglines under eight words and explain the angle of each.'],
 ['Social','Instagram','Write three captions under 60 words, each with a different opening, a call to action and two relevant hashtags.','Reel','Plan a 15-second vertical video in three timed shots with on-screen text and voiceover.','Carousel','Write five slides, from a concrete customer problem to one next step. Include visual directions.'],
 ['Marketing','Weekly plan','Build a seven-day table with channel, daily action, sample copy and one metric per day.','Launch','Outline a launch in three phases with timing, assets and one measurable goal per phase.','A/B test','Design two versions changing just the headline. Define the audience, metric and decision rule before testing.'],
 ['Support','Reply','Draft a reply under 90 words. Acknowledge the issue and propose one safe next step without promising a refund.','Triage','List the issue, priority with justification, missing facts and escalation path.','Help article','Write a short help article with numbered steps and when to contact support.'],
 ['Email','Welcome','Write a welcome email under 120 words with subject, preview text and one next step.','Offer','Write two subject lines and a short offer email. Use only confirmed prices and deadlines.','Follow-up','Write a gentle follow-up under 80 words with a subject line and one question.'],
 ['Automation','Workflow','Map a trigger, inputs, validation, actions, human approval and failure recovery in a numbered workflow.','n8n','Propose an n8n node sequence with field mappings, duplicate handling and a dry run. No credentials.','Make','Describe a Make scenario with modules, filters, error route and a test using fictitious data.']
 ],
 ar:[
 ['المنتج','وصف المنتج','اكتب عنوانًا ووصفًا من 60 كلمة وثلاث فوائد مرتبطة بخصائص حقيقية.','أسئلة شائعة','اكتب خمسة أسئلة للمشتري مع إجابات قصيرة وحدّد المعلومات الناقصة.','شعارات','اقترح خمسة شعارات مختلفة من أقل من ثماني كلمات واشرح فكرة كل شعار.'],
 ['التواصل','إنستغرام','اكتب ثلاثة منشورات دون 60 كلمة لكل واحد، ببدايات مختلفة ودعوة للتفاعل ووسمين مناسبين.','ريلز','خطّط لفيديو عمودي مدته 15 ثانية بثلاث لقطات مع توقيت ونص على الشاشة وتعليق صوتي.','منشور شرائح','اكتب خمس شرائح تبدأ بمشكلة للزبون وتنتهي بخطوة عملية مع وصف بصري لكل شريحة.'],
 ['التسويق','خطة أسبوعية','أنشئ جدولًا لسبعة أيام يتضمن القناة والمهمة ونموذج نص ومؤشر قياس لكل يوم.','إطلاق منتج','قسّم الإطلاق إلى ثلاث مراحل وحدّد التوقيت والمواد والهدف القابل للقياس لكل مرحلة.','اختبار A/B','اقترح نسختين تختلفان في العنوان فقط وحدّد الجمهور ومؤشر القياس وقاعدة الاختيار مسبقًا.'],
 ['دعم العملاء','ردّ','اكتب ردًا دون 90 كلمة يتفهّم المشكلة ويقترح خطوة آمنة دون وعد باسترداد المال.','تصنيف الطلب','حدّد المشكلة والأولوية مع السبب والمعلومات الناقصة ومتى يُحال الطلب للمسؤول.','دليل مساعدة','اكتب دليلًا قصيرًا بخطوات مرقّمة ووضّح متى يتواصل الزبون مع الدعم.'],
 ['البريد','ترحيب','اكتب رسالة ترحيب دون 120 كلمة مع عنوان ونص معاينة وخطوة واحدة.','عرض','اكتب عنوانين ورسالة عرض قصيرة بالأسعار والمواعيد المؤكدة فقط.','متابعة','اكتب رسالة متابعة لطيفة دون 80 كلمة مع عنوان وسؤال واحد.'],
 ['الأتمتة','سير العمل','رقّم مراحل العمل من حدث البداية والمدخلات إلى التحقق والإجراءات والموافقة البشرية ومعالجة الأعطال.','n8n','اقترح تسلسل عُقد n8n مع ربط الحقول ومنع التكرار وتجربة دون تنفيذ فعلي أو بيانات دخول.','Make','صِف سيناريو Make بالوحدات والفلاتر ومسار الأخطاء واختبار ببيانات وهمية.']
 ],
 fr:[
 ['Produit','Fiche produit','Rédige un titre, une description de 60 mots et trois avantages liés à des caractéristiques réelles.','FAQ','Propose cinq questions et réponses courtes pour les acheteurs. Signale les informations manquantes.','Slogans','Propose cinq slogans différents de moins de huit mots et explique chaque angle.'],
 ['Réseaux','Instagram','Écris trois légendes de moins de 60 mots avec des accroches différentes, un appel à l’action et deux hashtags pertinents.','Reel','Prépare une vidéo verticale de 15 secondes en trois plans minutés avec texte et voix off.','Carrousel','Écris cinq diapositives allant du problème client à une action concrète. Ajoute des indications visuelles.'],
 ['Marketing','Semaine','Prépare un tableau sur sept jours avec canal, action, exemple de texte et indicateur par jour.','Lancement','Décris trois phases de lancement avec calendrier, supports et un objectif mesurable par phase.','Test A/B','Propose deux variantes du titre uniquement. Définis le public, la mesure et la règle de décision avant le test.'],
 ['Assistance','Réponse','Réponds en moins de 90 mots. Reconnais le problème et propose une étape sûre sans promettre de remboursement.','Tri','Résume le problème, justifie la priorité et précise les informations manquantes et le circuit de remontée.','Guide','Rédige un guide court avec des étapes numérotées et précise quand contacter le support.'],
 ['E-mail','Bienvenue','Écris un message de bienvenue de moins de 120 mots avec objet, aperçu et une action.','Offre','Propose deux objets et un message court. Utilise uniquement les tarifs et délais confirmés.','Relance','Écris une relance courtoise de moins de 80 mots avec un objet et une question.'],
 ['Automatisation','Processus','Numérote le déclencheur, les entrées, la validation, les actions, le contrôle humain et la reprise sur erreur.','n8n','Propose une suite de nœuds n8n avec correspondance des champs, gestion des doublons et simulation sans identifiants.','Make','Décris un scénario Make avec modules, filtres, gestion des erreurs et test sur données fictives.']
 ]
};
const settings = {
 en:['Business or product','Target audience','Facts and constraints','Tone','Professional','Friendly','Direct','Write in English. Use only supplied facts. Ask for missing essentials. Never invent prices, reviews or results.'],
 ar:['النشاط أو المنتج','الجمهور المستهدف','الحقائق والشروط','النبرة','احترافية','ودّية','مباشرة','اكتب بالعربية. التزم بالحقائق المعطاة واسأل عن المعلومات الأساسية الناقصة. لا تخترع أسعارًا أو تقييمات أو نتائج.'],
 fr:['Entreprise ou produit','Public cible','Faits et contraintes','Ton','Professionnel','Chaleureux','Direct','Réponds en français. Utilise les faits fournis et demande les informations essentielles manquantes. N’invente aucun prix, avis ou résultat.']
};
function build(lang,task,format,tone,fields){
 const words=settings[lang];
 const context=fields.map((value,i)=>words[i]+' — '+(value.trim()||'['+words[i]+']'));
 return [templates[lang][task][2+2*format],'',...context,words[3]+' — '+words[4+Number(tone)],'',words[7]].join('\n');
}
if(typeof module!=='undefined') module.exports={build,templates};
