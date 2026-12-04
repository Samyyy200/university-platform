(function () {
    const LANGS = { en: { short: 'EN', dir: 'ltr' }, fr: { short: 'FR', dir: 'ltr' }, ar: { short: 'AR', dir: 'rtl' } };
    const IDX = { en: 0, fr: 1, ar: 2 };
  
    /* Chaque ligne = [English, Français, العربية, ...alias de texte source]. */
    const ROWS = [
      // Navigation
      ['Home','Accueil','الرئيسية'],
      ['MAP','Plan','الخريطة'],
      ['Requests','Demandes','الطلبات','Demande'],
      ['Specialties','Spécialités','التخصصات','Specialites'],
      ['Professor Emails','Emails des professeurs','البريد الإلكتروني للأساتذة','Email profe'],
      ['Search','Rechercher','بحث'],
      ['Menu','Menu','القائمة'],
      ['Language','Langue','اللغة'],
      ['Close','Fermer','إغلاق'],
      ['4 STUDENT — University of Boumerdes | Student Portal','4 STUDENT — Université de Boumerdès | Portail étudiant','4 STUDENT — جامعة بومرداس | بوابة الطالب'],
  
      // Accueil
      ['Student Portal • Boumerdes','Portail étudiant • Boumerdès','بوابة الطالب • بومرداس'],
      ['Welcome to','Bienvenue à','مرحباً بكم في'],
      ['the University','l’université','الجامعة'],
      ['Are you a new student?','Vous êtes un nouvel étudiant ?','هل أنت طالب جديد؟'],
      ['Click the button below','Cliquez sur le bouton ci-dessous','انقر على الزر أدناه'],
      ['New Students','Nouveaux étudiants','الطلبة الجدد'],
      ['Essential Services','Services essentiels','الخدمات الأساسية','Services Essentiels'],
      ['What are you looking for ?','Que recherchez-vous ?','عمّ تبحث؟'],
      ['Quickly access maps, administrative procedures, specialties and contacts.','Accédez rapidement aux plans, démarches administratives, spécialités et contacts.','اطّلع بسرعة على الخرائط والإجراءات الإدارية والتخصصات وجهات الاتصال.'],
      ['Buildings, lecture halls & departments','Bâtiments, amphithéâtres et départements','المباني والمدرجات والأقسام'],
      ['Open the map','Ouvrir la carte','فتح الخريطة'],
      ['Chifa card, Macaro, certificates','Carte Chifa, Macaro, certificats','بطاقة الشفاء، ماكارو، الشهادات'],
      ['Submit request','Déposer une demande','تقديم طلب'],
      ['Computer Science, Math & ST programs','Informatique, Mathématiques et programmes ST','برامج الإعلام الآلي والرياضيات والعلوم والتكنولوجيا'],
      ['View programs','Voir les parcours','عرض المسارات'],
      ['Contact your professors','Contactez vos professeurs','تواصل مع أساتذتك'],
      ['Email directory','Annuaire emails','دليل البريد الإلكتروني'],
      ['Campus & Faculties','Campus et facultés','الحرم الجامعي والكليات','Campus & Facultés'],
      ['Universities of Boumerdes','Universités de Boumerdès','جامعات بومرداس'],
      ['University of Boumerdes','Université de Boumerdes','جامعة بومرداس'],
      ['Faculty of Sciences','Faculté des Sciences','كلية العلوم'],
      ['Show more','Voir plus','عرض المزيد'],
  
      // Carte
      ['Campus Orientation','Orientation du campus','التوجيه داخل الحرم','Orientation Campus'],
      ['MAP INIM','PLAN INIM','خريطة INIM'],
      ['Reset','Réinitialiser','إعادة ضبط'],
      ['Download','Télécharger','تحميل'],
      ['Zoom out','Zoom arrière','تصغير'],
      ['Zoom in','Zoom avant','تكبير'],
      ['Block 1','Bloc 1','المبنى 1'],['Block 2','Bloc 2','المبنى 2'],['Block 3','Bloc 3','المبنى 3'],
      ['Block 5','Bloc 5','المبنى 5'],['Block 6','Bloc 6','المبنى 6'],
      ['Dept. of Chemistry','Dépt. Chimie','قسم الكيمياء'],
      ['Dept. of Biology','Dépt. Biologie','قسم البيولوجيا'],
      ['Dept. of Mathematics','Dépt. Mathématiques','قسم الرياضيات'],
      ['Dept. of Computer Science','Dépt. Informatique','قسم الإعلام الآلي'],
      ['Dept. of Physics','Dépt. Physique','قسم الفيزياء'],
      ['Amphitheater','Amphithéâtre','المدرج'],
      ['MAP INIM download started','Téléchargement de MAP INIM lancé','بدأ تحميل خريطة INIM','Téléchargement de MAP INIM lancé'],
  
      // Demandes
      ['Administrative Services','Services administratifs','الخدمات الإدارية'],
      ['Select a procedure to see the required documents and steps to follow.','Sélectionnez une démarche pour consulter les pièces requises et les étapes à suivre.','اختر إجراءً للاطلاع على الوثائق المطلوبة والخطوات الواجب اتباعها.'],
      ['Back to requests','Retour aux demandes','العودة إلى الطلبات'],
      ['Steps to follow','Étapes à suivre','الخطوات المتّبعة'],
      ['Service address','Adresse du service','عنوان المصلحة'],
      ['Copy the email address','Copier l’adresse email','نسخ عنوان البريد'],
      ['ID photo to print','Photo d’identité à imprimer','صورة الهوية للطباعة'],
      ['Add your ID photo','Ajoutez votre photo d’identité','أضف صورة هويتك'],
      ['Choose a photo','Choisir une photo','اختيار صورة'],
      ['Print the photo','Imprimer la photo','طباعة الصورة'],
      ['Official platform','Plateforme officielle','المنصة الرسمية'],
      ['Go to the eMinha website','Accéder au site eMinha','الدخول إلى موقع eMinha'],
      ['Email address copied','Adresse email copiée','تم نسخ عنوان البريد'],
  
      ['Macaro request','Demande de Macaro','طلب بطاقة ماكارو'],
      ['Parking card','Carte de parking','بطاقة ركن السيارات'],
      ['The Macaro is the card required to access the university car park with a vehicle.','Le Macaro est la carte nécessaire pour accéder au parking universitaire avec un véhicule.','ماكارو هي البطاقة اللازمة لدخول موقف السيارات الجامعي بمركبة.'],
      ['Prepare a clear photo of the vehicle registration document.','Préparez une photo lisible de la carte grise du véhicule.','جهّز صورة واضحة للبطاقة الرمادية للمركبة.'],
      ['Prepare a clear photo of your driving licence.','Préparez une photo lisible du permis de conduire.','جهّز صورة واضحة لرخصة السياقة.'],
      ['Add two recent ID photos.','Ajoutez deux photos d’identité récentes.','أضف صورتي هوية حديثتين.'],
      ['Ask the administrator for the information sheet.','Demandez la feuille de renseignements auprès de l’administrateur.','اطلب استمارة المعلومات من الإدارة.'],
      ['Fill in the sheet and submit the complete file to the administration.','Remplissez la feuille et déposez le dossier complet auprès de l’administration.','املأ الاستمارة وأودع الملف كاملاً لدى الإدارة.'],
  
      ['Chifa card request','Demande de carte Chifa','طلب بطاقة الشفاء'],
      ['Social security','Sécurité sociale','الضمان الاجتماعي'],
      ['Prepare all the following documents before submitting your file.','Préparez l’ensemble des documents suivants avant de déposer votre dossier.','جهّز جميع الوثائق التالية قبل إيداع ملفك.'],
      ['Two recent ID photos.','Deux photos d’identité récentes.','صورتا هوية حديثتان.'],
      ['A copy of the birth certificate.','Une copie du certificat de naissance.','نسخة من شهادة الميلاد.'],
      ['A copy of the enrollment certificate.','Une copie du certificat de scolarité.','نسخة من شهادة التمدرس.'],
      ['A copy of the national ID card.','Une copie de la carte nationale d’identité.','نسخة من بطاقة التعريف الوطنية.'],
      ['A crossed cheque.','Un chèque barré.','صك مشطوب.'],
      ['Submit the complete file to the relevant service.','Déposez le dossier complet auprès du service concerné.','أودع الملف كاملاً لدى المصلحة المعنية.'],
  
      ['University email request','Demande d’email universitaire','طلب بريد إلكتروني جامعي'],
      ['Digital account','Compte numérique','حساب رقمي'],
      ['The request is made directly by email to the IT service.','La demande se fait directement par email auprès du service informatique.','يتم الطلب مباشرة عبر البريد الإلكتروني لدى مصلحة الإعلام الآلي.'],
      ['Prepare a clear digital copy of the enrollment certificate for the current academic year.','Préparez une copie numérique lisible du certificat de scolarité de l’année universitaire en cours.','جهّز نسخة رقمية واضحة من شهادة التمدرس للسنة الجامعية الحالية.'],
      ['Write an email clearly stating your last name, first name and your request for a university address.','Rédigez un email en indiquant clairement votre nom, votre prénom et votre demande d’adresse universitaire.','اكتب رسالة تذكر فيها بوضوح لقبك واسمك وطلبك للحصول على عنوان بريد جامعي.'],
      ['Attach the enrollment certificate to your message.','Joignez le certificat de scolarité à votre message.','أرفق شهادة التمدرس برسالتك.'],
      ['Send the message to the address shown below.','Envoyez le message à l’adresse indiquée ci-dessous.','أرسل الرسالة إلى العنوان المبيّن أدناه.'],
  
      ['Enrollment certificate request','Demande de certificat de scolarité','طلب شهادة التمدرس'],
      ['Enrollment certificate','Certificat de scolarité','شهادة التمدرس'],
      ['This procedure is carried out directly within the Computer Science department.','Cette démarche s’effectue directement au sein du département d’informatique.','تتم هذه العملية مباشرة داخل قسم الإعلام الآلي.'],
      ['Go to the Computer Science department.','Rendez-vous au département d’informatique.','توجّه إلى قسم الإعلام الآلي.'],
      ['Go up to the 1st floor.','Montez au 1er étage.','اصعد إلى الطابق الأول.'],
      ['Go to the department library.','Présentez-vous à la bibliothèque du département.','توجّه إلى مكتبة القسم.'],
      ['Ask for your enrollment certificate from the service on site.','Demandez votre certificat de scolarité auprès du service présent sur place.','اطلب شهادة التمدرس من المصلحة الموجودة هناك.'],
  
      ['Card loss declaration','Déclaration de perte de la carte','التصريح بضياع البطاقة'],
      ['Student card','Carte étudiante','بطاقة الطالب'],
      ['If you lose your student card, quickly carry out the following checks.','En cas de perte de votre carte étudiante, effectuez rapidement les vérifications suivantes.','في حال ضياع بطاقة الطالب، قم بسرعة بالتحققات التالية.'],
      ['First ask the security service in case the card has been found.','Renseignez-vous d’abord auprès du service de sécurité au cas où la carte aurait été retrouvée.','استفسر أولاً لدى مصلحة الأمن في حال العثور على البطاقة.'],
      ['If the card is still missing, go to the registrar’s office.','Si la carte reste introuvable, rendez-vous au service de la scolarité.','إذا بقيت البطاقة مفقودة، توجّه إلى مصلحة التمدرس.'],
      ['Report the loss and follow the service’s instructions to request a replacement.','Signalez la perte et suivez les indications du service pour demander son remplacement.','بلّغ عن الضياع واتبع إرشادات المصلحة لطلب بطاقة بديلة.'],
  
      ['Minha request','Demande Minha','طلب منحة المنحة (Minha)'],
      ['University scholarship','Bourse universitaire','المنحة الجامعية'],
      ['The Minha university scholarship request is made online on the official eMinha platform.','La demande de bourse universitaire Minha s’effectue en ligne sur la plateforme officielle eMinha.','يتم طلب المنحة الجامعية Minha عبر الإنترنت على المنصة الرسمية eMinha.'],
      ['Prepare a recent ID photo and the required administrative documents.','Préparez une photo d’identité récente et les documents administratifs demandés.','جهّز صورة هوية حديثة والوثائق الإدارية المطلوبة.'],
      ['Open the official eMinha platform using the button below.','Ouvrez la plateforme officielle eMinha à partir du bouton ci-dessous.','افتح المنصة الرسمية eMinha عبر الزر أدناه.'],
      ['Log in with your credentials or create your access if the platform asks you to.','Connectez-vous avec vos identifiants ou créez votre accès si la plateforme vous le demande.','سجّل الدخول ببياناتك أو أنشئ حسابك إذا طلبت المنصة ذلك.'],
      ['Check your personal and university information.','Vérifiez vos informations personnelles et universitaires.','تحقق من معلوماتك الشخصية والجامعية.'],
      ['Complete the request form and add the required documents.','Complétez le formulaire de demande et ajoutez les documents demandés.','أكمل استمارة الطلب وأضف الوثائق المطلوبة.'],
      ['Carefully review your file, then confirm the registration.','Relisez attentivement votre dossier, puis validez l’inscription.','راجع ملفك بعناية ثم أكّد التسجيل.'],
      ['Keep the confirmation or tracking number shown after submission.','Conservez la confirmation ou le numéro de suivi affiché après la validation.','احتفظ بالتأكيد أو رقم المتابعة الظاهر بعد التأكيد.'],
  
      // Professeurs
      ['Teacher Contacts','Contacts enseignants','جهات اتصال الأساتذة','Contacts Enseignants'],
      ['Search ...','Rechercher ...','بحث ...'],
      ['Email:','Email :','البريد الإلكتروني:','email:'],
      ['Copy email','Copier email','نسخ البريد'],
      ['Back to professors','Retour aux professeurs','العودة إلى الأساتذة'],
      ['Computer Science Department','Département d’informatique','قسم الإعلام الآلي'],
      ['Block 5 — Computer Science Department','Bloc 5 — Département d’informatique','المبنى 5 — قسم الإعلام الآلي'],
      ['Contact information and location','Informations de contact et localisation','معلومات الاتصال والموقع'],
      ['Office','Bureau','المكتب'],
      ['The exact office number can be confirmed with the department secretariat.','Le numéro exact du bureau peut être confirmé auprès du secrétariat du département.','يمكن تأكيد رقم المكتب بالتحديد لدى أمانة القسم.'],
      ['See Block 5 on the map →','Voir le Bloc 5 sur la carte →','عرض المبنى 5 على الخريطة →'],
      ['Email','Email','البريد الإلكتروني'],
      ['Send an email','Envoyer un email','إرسال بريد إلكتروني'],
      ['Copy the email','Copier l’email','نسخ البريد'],
      ['No results.','Aucun résultat.','لا توجد نتائج.'],
      ['Search (MAP, Minha, Macaro, Software engineering, Yahiaten...)','Rechercher (MAP, Minha, Macaro, Genie logicial, Yahiaten...)','ابحث (الخريطة، Minha، Macaro، هندسة البرمجيات، Yahiaten...)'],
  
      // Facultés / filières
      ['University Faculties','Facultés de l’université','كليات الجامعة'],
      ['Choose a faculty to explore its fields, specialties, academic years, semesters, and modules.','Choisissez une faculté pour explorer ses filières, spécialités, années, semestres et modules.','اختر كلية لاستكشاف شعبها وتخصصاتها وسنواتها الدراسية وسداسياتها ووحداتها.'],
      ['Computer Science, Mathematics, and Science & Technology academic programs.','Programmes académiques en Informatique, Mathématiques et Sciences & Technologies.','برامج أكاديمية في الإعلام الآلي والرياضيات والعلوم والتكنولوجيا.'],
      ['Explore INIM','Explorer INIM','استكشف INIM'],
      ['Back to University Faculties','Retour aux facultés','العودة إلى كليات الجامعة'],
      ['Academic Fields','Filières académiques','الشعب الأكاديمية'],
      ['Choose a field to view its specialties and complete academic curriculum.','Choisissez une filière pour voir ses spécialités et son cursus complet.','اختر شعبة لعرض تخصصاتها ومسارها الدراسي الكامل.'],
      ['Engineering & LMD','Ingénieur & LMD','مهندس و LMD'],
      ['Engineering','Ingénieur','مهندس'],
      ['Computer Science','Informatique','الإعلام الآلي'],
      ['Computer Science Engineering (Software Engineering, Years 1–5) & Computer Science LMD.','Informatique Ingénieur (Génie Logiciel, 1ère–5ème année) & Informatique LMD.','إعلام آلي مهندس (هندسة البرمجيات، السنوات 1–5) وإعلام آلي LMD.'],
      ['Explore program','Explorer le programme','استكشف البرنامج'],
      ['LMD System','Système LMD','نظام LMD'],
      ['Academic Curricula','Cursus académiques','المسارات الأكاديمية'],
      ['Mathematics','Mathématiques','الرياضيات'],
      ['MI Common Core (L1), Bachelor in Mathematics (L2–L3) & Master in Mathematics (M1–M2).','Tronc commun MI (L1), Licence en Mathématiques (L2–L3) & Master en Mathématiques (M1–M2).','الجذع المشترك MI (L1)، ليسانس رياضيات (L2–L3) وماستر رياضيات (M1–M2).'],
      ['Science & Technology (ST)','Sciences & Technologies (ST)','العلوم والتكنولوجيا (ST)'],
      ['ST Common Core (L1), Electronics (L2–L3) & Master in Embedded Systems (M1–M2).','Tronc commun ST (L1), Électronique (L2–L3) & Master Systèmes embarqués (M1–M2).','الجذع المشترك ST (L1)، إلكترونيك (L2–L3) وماستر الأنظمة المدمجة (M1–M2).'],
      ['Back to INIM','Retour à INIM','العودة إلى INIM'],
      ['Academic Field','Filière académique','شعبة أكاديمية'],
      ['Choose an academic track, then explore its specialty, years, semesters, and modules.','Choisissez un parcours, puis explorez sa spécialité, ses années, semestres et modules.','اختر مساراً أكاديمياً ثم استكشف تخصصه وسنواته وسداسياته ووحداته.'],
      ['5 Years','5 ans','5 سنوات'],
      ['Informatique Ingénieur','Informatique Ingénieur','إعلام آلي مهندس'],
      ['Specialty: Software Engineering • Years 1–5 • Semesters S1–S10.','Spécialité : Génie Logiciel • Années 1–5 • Semestres S1–S10.','التخصص: هندسة البرمجيات • السنوات 1–5 • السداسيات S1–S10.'],
      ['View specialty and modules →','Voir la spécialité et les modules →','عرض التخصص والوحدات →'],
      ['LMD • Licence & Master','LMD • Licence & Master','LMD • ليسانس وماستر'],
      ['Computer Science LMD','Informatique LMD','إعلام آلي LMD'],
      ['Specialty: Software Engineering • L1–L3 and M1–M2 • Semesters and modules.','Spécialité : Génie Logiciel • L1–L3 et M1–M2 • Semestres et modules.','التخصص: هندسة البرمجيات • L1–L3 و M1–M2 • السداسيات والوحدات.'],
      ['Back to Informatique','Retour à l’Informatique','العودة إلى الإعلام الآلي'],
      ['Software Engineering','Génie Logiciel','هندسة البرمجيات'],
      ['Explore Years 1–5, semesters S1–S10, and all available modules.','Explorez les années 1–5, les semestres S1–S10 et tous les modules disponibles.','استكشف السنوات 1–5 والسداسيات S1–S10 وجميع الوحدات المتوفرة.'],
      ['Explore Licence and Master years, semesters, and modules in the LMD curriculum.','Explorez les années de Licence et Master, les semestres et les modules du cursus LMD.','استكشف سنوات الليسانس والماستر والسداسيات والوحدات في مسار LMD.'],
      ['Explore the full ST curriculum, from L1 Common Core to the Master in Embedded Systems Electronics.','Explorez tout le cursus ST, du tronc commun L1 au Master en électronique des systèmes embarqués.','استكشف مسار ST كاملاً، من الجذع المشترك L1 إلى ماستر إلكترونيك الأنظمة المدمجة.'],
      ['Mathematics (MI)','Mathématiques (MI)','الرياضيات (MI)'],
      ['Explore the full Mathematics (MI) curriculum, from L1 Common Core to the Master in Mathematics.','Explorez tout le cursus Mathématiques (MI), du tronc commun L1 au Master en Mathématiques.','استكشف مسار الرياضيات (MI) كاملاً، من الجذع المشترك L1 إلى ماستر الرياضيات.'],
  
      // Portail des modules
      ['All','Tous','الكل'],
      ['Physics','Physique','الفيزياء'],
      ['Electronics','Électronique','الإلكترونيك'],
      ['Complementary Subjects','Matières complémentaires','مواد تكميلية'],
      ['Program not provided','Programme non fourni','البرنامج غير متوفر'],
      ['No modules in this category.','Aucun module dans cette catégorie.','لا توجد وحدات في هذه الفئة.'],
      ['No modules found.','Aucun module trouvé.','لم يتم العثور على وحدات.'],
      ['Informatique Ingénieur (Years 1 — 5)','Informatique Ingénieur (Années 1 — 5)','إعلام آلي مهندس (السنوات 1 — 5)'],
      ['Bachelor (L1 — L3)','Licence (L1 — L3)','ليسانس (L1 — L3)'],
      ['Master (M1 — M2)','Master (M1 — M2)','ماستر (M1 — M2)'],
      ['Year 1, Year 2 & Year 3','Année 1, Année 2 & Année 3','السنة 1 والسنة 2 والسنة 3'],
      ['Master 1 & Master 2','Master 1 & Master 2','ماستر 1 وماستر 2'],
      ['Software Engineering','Génie Logiciel','هندسة البرمجيات'],
      ['S1 to S10','S1 à S10','من S1 إلى S10'],
      ['First year','Première année','السنة الأولى'],
      ['Second year','Deuxième année','السنة الثانية'],
      ['Third year','Troisième année','السنة الثالثة'],
      ['First year (Bachelor)','Première année Licence','السنة الأولى ليسانس'],
      ['Second year (Bachelor)','Deuxième année Licence','السنة الثانية ليسانس'],
      ['Third year (Bachelor)','Troisième année Licence','السنة الثالثة ليسانس'],
      ['First year (Master)','Première année Master','السنة الأولى ماستر'],
      ['Second year (Master)','Deuxième année Master','السنة الثانية ماستر'],
      ['First year (Engineering)','Première année Ingénieur','السنة الأولى مهندس'],
      ['Second year (Engineering)','Deuxième année Ingénieur','السنة الثانية مهندس'],
      ['Third year (Engineering)','Troisième année Ingénieur','السنة الثالثة مهندس'],
      ['Fourth year (Engineering)','Quatrième année Ingénieur','السنة الرابعة مهندس'],
      ['Fifth year (Engineering)','Cinquième année Ingénieur','السنة الخامسة مهندس'],
      ['1st Year','1ère Année','السنة 1'],['2nd Year','2ème Année','السنة 2'],['3rd Year','3ème Année','السنة 3'],
      ['4th Year','4ème Année','السنة 4'],['5th Year','5ème Année','السنة 5'],
      ['Computer Science common core','Tronc commun Informatique','الجذع المشترك للإعلام الآلي'],
      ['ST common core','Tronc commun ST','الجذع المشترك ST'],
      ['MI common core','Tronc commun MI','الجذع المشترك MI'],
      ['Electronics specialty','Spécialité Électronique','تخصص إلكترونيك'],
      ['Embedded systems electronics','Électronique des systèmes embarqués','إلكترونيك الأنظمة المدمجة'],
      // Quelques modules (les autres restent dans leur langue d’origine : ajoutez-en ici)
      ['Analysis 1','Analyse 1','التحليل 1'],['Analysis 2','Analyse 2','التحليل 2'],
      ['Analysis 3','Analyse 3','التحليل 3'],['Analysis 4','Analyse 4','التحليل 4'],
      ['Algebra 1','Algèbre 1','الجبر 1'],['Algebra 2','Algèbre 2','الجبر 2'],
      ['Algebra 3','Algèbre 3','الجبر 3'],['Algebra 4','Algèbre 4','الجبر 4'],
      ['Probability and statistics','Probabilités et statistiques','الاحتمالات والإحصاء','Probabilités et statistique'],
      ['Mathematical logic','Logique mathématique','المنطق الرياضي'],
      ['Computer architecture','Architecture des ordinateurs','بنية الحواسيب'],
      ['Object-oriented programming','Programmation orientée objet','البرمجة كائنية التوجه'],
      ['Databases','Bases de données','قواعد البيانات'],
      ['Computer networks','Réseaux informatiques','شبكات الحاسوب'],
      ['Graph theory','Théorie des graphes','نظرية البيانات'],
      ['Software engineering 1','Génie logiciel 1','هندسة البرمجيات 1'],
      ['Software engineering 2','Génie logiciel 2','هندسة البرمجيات 2'],
      ['Artificial intelligence','Intelligence artificielle','الذكاء الاصطناعي'],
      ['Computer security','Sécurité informatique','أمن الحاسوب'],
      ['Master’s thesis','Mémoire de Master','مذكرة الماستر'],
      ['Entrepreneurship','Entrepreneuriat','ريادة الأعمال'],
      ['Thermodynamics','Thermodynamique','الترموديناميك'],
      ['Scientific terminology','Terminologie scientifique','المصطلحات العلمية'],
  
      // Pied de page
      ['Contact the university','Contacter l’université','تواصل مع الجامعة'],
      ['Campus maps & directions','Plans du campus et itinéraires','خرائط الحرم والاتجاهات'],
      ['DISCOVER','DÉCOUVRIR','اكتشف'],['JOIN US','NOUS REJOINDRE','انضم إلينا'],
      ['OUR COMMUNITY','NOTRE COMMUNAUTÉ','مجتمعنا'],['QUICK LINKS','LIENS RAPIDES','روابط سريعة'],
      ['About Alderwick','À propos d’Alderwick','عن ألدروك'],
      ['Academic programs','Programmes académiques','البرامج الأكاديمية'],
      ['Schools & departments','Écoles et départements','المدارس والأقسام'],
      ['Research & discovery','Recherche et découverte','البحث والاكتشاف'],
      ['Campus life','Vie du campus','الحياة الجامعية'],
      ['News & events','Actualités et événements','الأخبار والفعاليات'],
      ['Undergraduate admissions','Admissions en licence','القبول في الليسانس'],
      ['Graduate admissions','Admissions en master','القبول في الدراسات العليا'],
      ['International students','Étudiants internationaux','الطلبة الدوليون'],
      ['Tuition & financial aid','Frais de scolarité et aides financières','الرسوم والمساعدات المالية'],
      ['Visit campus','Visiter le campus','زيارة الحرم الجامعي'],
      ['Request information','Demander des informations','طلب معلومات'],
      ['Current students','Étudiants actuels','الطلبة الحاليون'],
      ['Faculty & staff','Enseignants et personnel','الأساتذة والموظفون'],
      ['Alumni & friends','Anciens et amis','الخريجون والأصدقاء'],
      ['Libraries','Bibliothèques','المكتبات'],
      ['Arts & athletics','Arts et sports','الفنون والرياضة'],
      ['Support Alderwick','Soutenir Alderwick','ادعم ألدروك'],
      ['Academic calendar','Calendrier académique','التقويم الأكاديمي'],
      ['University directory','Annuaire de l’université','دليل الجامعة'],
      ['Careers at Alderwick','Carrières chez Alderwick','الوظائف في ألدروك'],
      ['Campus safety','Sécurité du campus','أمن الحرم الجامعي'],
      ['Accessibility','Accessibilité','إمكانية الوصول'],
      ['Contact us','Nous contacter','اتصل بنا'],
      ['Privacy','Confidentialité','الخصوصية'],
      ['Terms of use','Conditions d’utilisation','شروط الاستخدام'],
      ['Cookie preferences','Préférences des cookies','تفضيلات ملفات تعريف الارتباط'],
      ['Accessibility statement','Déclaration d’accessibilité','بيان إمكانية الوصول'],
    ];
  
    /* Textes avec parties variables */
    const RULES = [
      [/^(\d+) (?:steps|étapes|خطوات)$/, (m, l) => ({ en: `${m[1]} steps`, fr: `${m[1]} étapes`, ar: `${m[1]} خطوات` })[l]],
      [/^(\d+) (?:modules|وحدات)$/, (m, l) => ({ en: `${m[1]} modules`, fr: `${m[1]} modules`, ar: `${m[1]} وحدات` })[l]],
      [/^(?:Results for|Résultats pour|نتائج) "(.*)" \((\d+)\)$/, (m, l) => ({ en: `Results for "${m[1]}" (${m[2]})`, fr: `Résultats pour "${m[1]}" (${m[2]})`, ar: `نتائج "${m[1]}" (${m[2]})` })[l]],
      [/^(?:Search the profile of|Rechercher le profil de|ابحث عن ملف) (.+?) (?:on LinkedIn|sur LinkedIn|على LinkedIn)$/, (m, l) => ({ en: `Search the profile of ${m[1]} on LinkedIn`, fr: `Rechercher le profil de ${m[1]} sur LinkedIn`, ar: `ابحث عن ملف ${m[1]} على LinkedIn` })[l]],
      [/^(?:Email copied|Email copié|تم نسخ البريد) : (.+)$/, (m, l) => ({ en: `Email copied : ${m[1]}`, fr: `Email copié : ${m[1]}`, ar: `تم نسخ البريد : ${m[1]}` })[l]],
      [/^(?:Search a module in|Rechercher un module en|ابحث عن وحدة في) (.*)\.\.\.$/, (m, l) => ({ en: `Search a module in ${m[1]}...`, fr: `Rechercher un module en ${m[1]}...`, ar: `ابحث عن وحدة في ${m[1]}...` })[l]],
    ];
  
    const MAP = new Map();
    ROWS.forEach(r => r.forEach(s => { if (s && !MAP.has(s)) MAP.set(s, r); }));
  
    let lang = 'en';
    try { lang = localStorage.getItem('site-lang') || 'en'; } catch (_) {}
    if (!LANGS[lang]) lang = 'en';
  
    function tr(s) {
      const row = MAP.get(s);
      if (row) return row[IDX[lang]];
      for (const [re, fn] of RULES) { const m = s.match(re); if (m) return fn(m, lang); }
      for (const sep of [' • ', ' — ']) {
        if (s.includes(sep)) {
          let changed = false;
          const out = s.split(sep).map(p => { const t = tr(p); if (t != null && t !== p) { changed = true; return t; } return p; });
          if (changed) return out.join(sep);
        }
      }
      return null;
    }
  
    function apply() {
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: n => ['SCRIPT', 'STYLE', 'TEXTAREA'].includes(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
      });
      let n;
      while ((n = w.nextNode())) {
        const m = n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
        if (!m[2]) continue;
        const core = m[2].replace(/\s+/g, ' ');
        const out = tr(core);
        if (out != null && out !== core) n.nodeValue = m[1] + out + m[3];
      }
      document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el => {
        ['placeholder', 'title', 'aria-label'].forEach(a => {
          const v = el.getAttribute(a);
          if (v) { const o = tr(v.trim()); if (o != null && o !== v) el.setAttribute(a, o); }
        });
      });
      const t = tr(document.title);
      if (t != null && t !== document.title) document.title = t;
    }
  
    /* UI du sélecteur */
    const btn = document.getElementById('langBtn');
    const menu = document.getElementById('langMenu');
    const cur = document.getElementById('langCurrent');
  
    function setLang(l) {
      lang = l;
      try { localStorage.setItem('site-lang', l); } catch (_) {}
      document.documentElement.lang = l;
      document.documentElement.dir = LANGS[l].dir;
      cur.textContent = LANGS[l].short;
      document.querySelectorAll('.lang-opt').forEach(o => {
        o.querySelector('.lang-check').textContent = o.dataset.lang === l ? '✓' : '';
      });
      apply();
    }
  
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const open = menu.classList.toggle('hidden') === false;
      btn.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', e => {
      const o = e.target.closest('[data-lang]');
      if (!o) return;
      setLang(o.dataset.lang);
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', () => menu.classList.add('hidden'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.classList.add('hidden'); });
  
    /* Traduit aussi le contenu généré dynamiquement (listes, modules, toasts…) */
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; apply(); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder'] });
  
    setLang(lang);
  })();
