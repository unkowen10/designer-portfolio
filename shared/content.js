/* ===== CONTENT: edit only this file to swap the persona (one-minute swap) =====
   Everything here is draft copy. Replace name, photo, projects, links.          */
window.CONTENT = {
  name: "تيتو سومو",
  nameEn: "Tito Sumo",
  role: "مصمم 3D ومواقع وعروض تقديمية",
  roleEn: "3D · Web · Presentation Designer",
  city: "القاهرة، مصر",
  year: 2027,
  photo: "../shared/me-crop.jpg",     // title-free editorial poster crop (default portrait frame)
  photoPoster: "../shared/me-poster.jpg", // full poster with TAHA title (poster-hero variants)
  photoFace: "../shared/me-face.jpg",   // square head crop (round / center frames)
  email: "",                    // e.g. "hello@domain.com" (enables the contact form mailto)
  whatsapp: "",                 // e.g. "https://wa.me/20XXXXXXXXXX"
  github: "https://github.com/unkowen10",
  available: true,
  hero: {
    statement: "أصمّم بُعد تالت، وأبني مواقع، وأحكي قصص بالشرايح.",
    sub: "مصمم مستقل بيحوّل الفكرة لمجسم 3D يتلمس، وموقع بيتحرك، وعرض تقديمي يخلّي الناس تسمع للآخر."
  },
  stats: [
    {n: 20, suffix: "+", label: "مشروع متسلّم"},
    {n: 5,  suffix: "+", label: "سنين خبرة"},
    {n: 3,  suffix: "",  label: "مجالات تخصص"},
    {n: 98, suffix: "%", label: "عملاء رجعوا تاني"}
  ],
  about: {
    title: "أنا تيتو، والتفاصيل الصغيرة شغلتي.",
    body: ["بدأت بتصميم المجسمات وكبرت لحد ما بقيت بسلّم المنتج كامل: شكل، حركة، وكود شغّال.",
           "بحب الشغل اللي يتحس: ظل رايق، خط واضح، وانتقال بييجي في وقته. وبسلّم في المعاد دايمًا."],
    facts: [["المكان","القاهرة"],["التخصص","3D / ويب / عروض"],["بشتغل مع","ستارت أبس ومراكز وعلامات محلية"],["اللغات","عربي · English"]]
  },
  projects: [
    {id:"clay-store",  title:"كلاي ستور",       en:"Clay Store",     kind:"3d",  year:2026, role:"مصمم 3D", tags:["Blender","Icons","Render"], blurb:"مجموعة أيقونات كلاي ثلاثية الأبعاد لمتجر تطبيقات، بإضاءة استوديو وخامات لامعة.", seed:3},
    {id:"neon-coin",   title:"عملة النيون",     en:"Neon Coin",      kind:"3d",  year:2025, role:"3D + موشن", tags:["Product","Glow","Loop"], blurb:"رندر منتج بحركة لوب هادية وإضاءة نيون، اتعمل لحملة إطلاق.", seed:7},
    {id:"sanater",     title:"نظام السناتر",    en:"Sanater System", kind:"web", year:2026, role:"تصميم UI + واجهة", tags:["Dashboard","RTL","Glass"], blurb:"لوحة تحكم عربية كاملة للحضور والمدفوعات، بخطوط صغيرة وكروت مريحة للعين.", seed:11},
    {id:"vulncorp",    title:"VulnCorp",        en:"VulnCorp",       kind:"web", year:2026, role:"تصميم + تطوير", tags:["Concept","Terminal","Animation"], blurb:"بورتفوليو على شكل تقرير اختبار اختراق، فيه تيرمينال وعملية اختراق تفاعلية.", seed:5, url:"https://unkowen10.github.io/pentest-portfolio/"},
    {id:"pitch-deck",  title:"بيتش ديك جلاس",   en:"Glass Pitch Deck", kind:"deck", year:2026, role:"تصميم عرض", tags:["Slides","Story","Data"], blurb:"عرض مستثمرين من 18 شريحة بأسلوب زجاجي، بيحكي المشكلة والحل بالأرقام.", seed:2},
    {id:"graduates",   title:"مسار الخريجين",   en:"Graduates Path", kind:"deck", year:2025, role:"تصميم عرض", tags:["Education","Infographic"], blurb:"عرض تعريفي لبرنامج تدريب، إنفوجرافيك واضح وألوان دافية.", seed:9},
    {id:"galaxy",      title:"مجرة",            en:"Galaxy Scene",   kind:"3d",  year:2025, role:"مشهد 3D", tags:["Scene","Particles"], blurb:"مشهد فضائي بجزيئات وإضاءة حجمية، اتصمم كخلفية موقع.", seed:13},
    {id:"baqalaty",    title:"بقالتي",          en:"Baqalaty",       kind:"web", year:2026, role:"UI/UX", tags:["POS","Mobile","Retail"], blurb:"واجهات نقطة بيع لمحل بقالة: كاشير سريع، مخزون، وتقارير يومية.", seed:4}
  ],
  skills: [
    {name:"Blender / 3D",      level:95, note:"مجسمات، خامات، رندر"},
    {name:"Figma / UI",        level:92, note:"واجهات وأنظمة تصميم"},
    {name:"HTML · CSS · JS",   level:88, note:"مواقع سريعة وحركة نضيفة"},
    {name:"عروض تقديمية",      level:90, note:"قصة، إيقاع، بيانات"},
    {name:"Motion / AE",       level:80, note:"لوب وانتقالات"},
    {name:"Branding",          level:78, note:"هوية بصرية خفيفة"}
  ],
  services: [
    {t:"مجسمات 3D",   d:"أيقونات، منتجات، ومشاهد برندر نضيف."},
    {t:"تصميم مواقع", d:"من الفكرة للكود، بحركة وسرعة."},
    {t:"عروض تقديمية",d:"شرايح بتتحكي مش بتتقرا."}
  ],
  process: [
    {t:"فكرة",  d:"بنسمع الهدف والجمهور ونحدد الاتجاه في جلسة واحدة."},
    {t:"سكتش",  d:"أفكار سريعة ولوحة مراجع قبل ما نفتح أي أداة."},
    {t:"تصميم", d:"نبني الشكل ونراجعه معاك على نسخ قصيرة."},
    {t:"تسليم", d:"ملفات منظمة ونسخة لايف جاهزة للنشر."}
  ],
  testimonials: [
    {q:"سلّم قبل المعاد بيومين والشكل أحسن من اللي تخيلناه.", who:"م. كريم", role:"مؤسس ستارت أب (نموذج)"},
    {q:"العرض التقديمي غيّر ردّ فعل المستثمرين تمامًا.", who:"د. منى", role:"مديرة برنامج تدريب (نموذج)"},
    {q:"المجسمات طلعت كأنها منتج حقيقي بيتمسك.", who:"أحمد", role:"صاحب متجر (نموذج)"}
  ],
  contact: {
    title: "عندك فكرة؟ نطلّعها سوا.",
    sub: "ابعت سطرين عن المشروع وهرد عليك في نفس اليوم.",
    formNote: "الفورم لسه مش متوصلة بإيميل. لحد ما نضيف الإيميل، كلمني على واتساب أو GitHub."
  }
};
