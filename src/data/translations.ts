export type LanguageCode = 'en' | 'ar' | 'ru';

export interface UITranslations {
  nav: {
    work: string;
    disciplines: string;
    experience: string;
    contact: string;
    startProject: string;
  };
  controls: {
    themeDark: string;
    themeLight: string;
    blueprintOn: string;
    blueprintOff: string;
    hideDock: string;
    showDock: string;
    resetView: string;
    modeOrbital: string;
    modeExploded: string;
    modeWireframe: string;
    dragPrompt: string;
  };
  hero: {
    kicker: string;
    headline: string;
    lead: string;
    exploreWork: string;
    masterCv: string;
    quickInspect: string;
    philosophyTitle: string;
    philosophyText: string;
  };
  marquee: string;
  work: {
    kicker: string;
    title: string;
    projectsLabel: string;
    galleryView: string;
    indexView: string;
    mockupView: string;
    flatView: string;
    caseStudyAction: string;
    openAction: string;
    openFullAction: string;
    tableHeaders: {
      no: string;
      project: string;
      tools: string;
      discipline: string;
      year: string;
      inspect: string;
    };
  };
  disciplines: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  experience: {
    kicker: string;
    title: string;
    bio: string;
    languagesLabel: string;
    locationLabel: string;
    viewCv: string;
    githubLabel: string;
    toolkitHeader: string;
    toolkitSub: string;
    webBuildsHeader: string;
  };
  footer: {
    kicker: string;
    headline: string;
    directPhone: string;
    copiedPrefix: string;
    copyright: string;
  };
  modal: {
    hideGrid: string;
    showGrid: string;
    prev: string;
    next: string;
    close: string;
    briefTitle: string;
    approachTitle: string;
    impactTitle: string;
    deliverablesTitle: string;
    paletteTitle: string;
    clickToCopy: string;
    copied: string;
    openLive: string;
    openCatalogPdf: string;
    openPrintPdf: string;
    selectedPagesLabel: string;
    commissionSimilar: string;
  };
  drawer: {
    kicker: string;
    title: string;
    scopeLabel: string;
    nameLabel: string;
    emailLabel: string;
    orgLabel: string;
    orgPlaceholder: string;
    timelineLabel: string;
    briefLabel: string;
    briefPlaceholder: string;
    submit: string;
    validationError: string;
    successTitle: string;
    successTextPrefix: string;
    successTextMid: string;
    successTextEnd: string;
    summaryLabel: string;
    returnBtn: string;
    timelines: string[];
  };
}

export const TRANSLATIONS: Record<LanguageCode, UITranslations> = {
  en: {
    nav: {
      work: 'Work',
      disciplines: 'Disciplines',
      experience: 'Experience',
      contact: 'Contact',
      startProject: 'Start a Project',
    },
    controls: {
      themeDark: 'Dark',
      themeLight: 'Light',
      blueprintOn: 'Grid: On',
      blueprintOff: 'Grid',
      hideDock: 'Hide Controls',
      showDock: 'Show Controls',
      resetView: 'Reset',
      modeOrbital: 'Orbital',
      modeExploded: 'Exploded',
      modeWireframe: 'Blueprint 3D',
      dragPrompt: 'Move cursor or drag to orbit sculpture',
    },
    hero: {
      kicker: 'Graphic Designer · Inspired by Space, Tech & Engineering · 7+ Years',
      headline: 'Youssef El-Sayed — Graphic Craft with Orbital Precision.',
      lead: 'Multidisciplinary graphic designer with 7+ years of experience crafting brand identities, exhibition posters, structural packaging, print-ready catalogs, illuminated signage, and UI/UX web solutions—guided by a personal passion for space, technology, and engineering geometry.',
      exploreWork: 'Explore Exhibition',
      masterCv: 'Master CV (PDF)',
      quickInspect: 'STUDIO STAGE · 3D INTERACTIVE SPECIMEN',
      philosophyTitle: 'Space, Engineering & Graphic Craft',
      philosophyText:
        'Orbital proportions, CAD-inspired precision, tactile printing, and modern digital interfaces built to stand out.',
    },
    marquee:
      'Youssef El-Sayed · Brand Identity & Signage · Editorial Catalogs & Posters · Structural Packaging · Motion Graphics · UI/UX & Web Design',
    work: {
      kicker: '01. Exhibition Gallery',
      title: 'Selected Graphic Design Works',
      projectsLabel: 'Works',
      galleryView: 'Bento',
      indexView: 'Index',
      mockupView: 'Mockup',
      flatView: 'Flat Print',
      caseStudyAction: 'Inspect Work',
      openAction: 'Open',
      openFullAction: 'Open Full Case Study',
      tableHeaders: {
        no: 'NO.',
        project: 'PROJECT',
        tools: 'TOOLS',
        discipline: 'DISCIPLINE',
        year: 'YEAR',
        inspect: 'INSPECT',
      },
    },
    disciplines: {
      kicker: '02. Creative Capabilities',
      title: 'Design Disciplines & Services',
      subtitle:
        'End-to-end graphic design execution from logo architecture and print-ready files to illuminated signage and interactive UI/UX web builds.',
    },
    experience: {
      kicker: '03. Background & Experience',
      title: 'Creative design precision backed by real technical operations.',
      bio: 'With over seven years leading graphic design, commercial printing, signage production, textile pattern programming, and web systems in Egypt, Youssef brings analytical rigor and creative direction to every brand.',
      languagesLabel: 'LANGUAGES',
      locationLabel: 'LOCATION',
      viewCv: 'View Full CV (PDF)',
      githubLabel: 'GitHub',
      toolkitHeader: 'TOOLKIT & PROFICIENCY MATRIX',
      toolkitSub: 'ADOBE CC · WEB · TECHNICAL',
      webBuildsHeader: 'GITHUB & LIVE WEB BUILDS',
    },
    footer: {
      kicker: '04. Commissions & Relocation',
      headline:
        'Available for graphic design commissions, full-time roles, and international relocation.',
      directPhone: 'Direct Phone',
      copiedPrefix: 'Copied',
      copyright: '© 2026 Youssef El-Sayed · 10th of Ramadan City, Egypt',
    },
    modal: {
      hideGrid: 'Hide Grid',
      showGrid: '12-Col Grid',
      prev: 'Prev',
      next: 'Next',
      close: 'Close',
      briefTitle: '01. Brief & Challenge',
      approachTitle: '02. Design Approach',
      impactTitle: '03. Delivery & Impact',
      deliverablesTitle: 'Deliverables',
      paletteTitle: 'Color System',
      clickToCopy: 'Click to copy',
      copied: 'Copied',
      openLive: 'Open Live Project',
      openCatalogPdf: 'Open Full Catalog (PDF)',
      openPrintPdf: 'Open Print File (PDF)',
      selectedPagesLabel: 'Selected Spreads & Cover Mockup',
      commissionSimilar: 'Commission a Similar Project',
    },
    drawer: {
      kicker: 'PROJECT BRIEF · YOUSSEF STUDIO',
      title: 'Start a Project',
      scopeLabel: 'Design & Creative Scope',
      nameLabel: 'Your Name',
      emailLabel: 'Email Address',
      orgLabel: 'Company or Brand',
      orgPlaceholder: 'Optional',
      timelineLabel: 'Target Timeline',
      briefLabel: 'Project Brief & Deliverables',
      briefPlaceholder:
        'Share details on your branding, logo, packaging, signage, print catalog, or UI/UX web project...',
      submit: 'Send Project Brief',
      validationError: 'Please enter your name, email address, and a short project summary.',
      successTitle: 'Project brief recorded.',
      successTextPrefix: 'Thank you,',
      successTextMid: 'Your brief covering',
      successTextEnd: 'has been saved for Youssef El-Sayed. Expect a direct reply at',
      summaryLabel: 'SUMMARY',
      returnBtn: 'Return to Portfolio',
      timelines: ['Immediate Start', 'Within 2–4 Weeks', 'Flexible'],
    },
  },
  ar: {
    nav: {
      work: 'الأعمال',
      disciplines: 'التخصصات',
      experience: 'الخبرات',
      contact: 'التواصل',
      startProject: 'ابدأ مشروعاً',
    },
    controls: {
      themeDark: 'داكن',
      themeLight: 'فاتح',
      blueprintOn: 'الشبكة: مفعلة',
      blueprintOff: 'الشبكة',
      hideDock: 'إخفاء التحكم',
      showDock: 'إظهار التحكم',
      resetView: 'إعادة ضبط',
      modeOrbital: 'مداري',
      modeExploded: 'تفكيك',
      modeWireframe: 'مخطط ثلاثي',
      dragPrompt: 'حرّك الماوس أو اسحب لتدوير المجسم',
    },
    hero: {
      kicker: 'مصمم جرافيك · شغوف بالفضاء والتكنولوجيا والهندسة · +7 سنوات خبرة',
      headline: 'يوسف السيد — تصميم جرافيكي بدقة مدارية وهندسية.',
      lead: 'مصمم جرافيك متعدد التخصصات بخبرة تتجاوز 7 سنوات في الهوية البصرية، بوسترات المعارض، التغليف، الكتالوجات الجاهزة للطباعة، اللافتات المضيئة، وواجهات الويب وUI/UX—بأسلوب بصري إبداعي مستلهم من الفضاء والتكنولوجيا والهندسة.',
      exploreWork: 'استعرض المعرض',
      masterCv: 'السيرة الذاتية (PDF)',
      quickInspect: 'منصة الاستوديو · مجسم ثلاثي الأبعاد تفاعلي',
      philosophyTitle: 'تقاطع الفضاء والهندسة مع فن الجرافيك',
      philosophyText:
        'تناسب مداري وشبكات مستلهمة من الهندسة مع طباعة ملموسة وواجهات رقمية تترك انطباعاً فورياً.',
    },
    marquee:
      'يوسف السيد · الهوية البصرية واللافتات · البوسترات والكتالوجات · التغليف ومطبوعات الأوفست · الموشن جرافيك · تصميم UI/UX والويب',
    work: {
      kicker: '01. معرض الأعمال',
      title: 'أعمال مختارة في التصميم الجرافيكي',
      projectsLabel: 'أعمال',
      galleryView: 'شبكة Bento',
      indexView: 'الفهرس',
      mockupView: 'الموك أب',
      flatView: 'التصميم المسطح',
      caseStudyAction: 'عرض التفاصيل',
      openAction: 'فتح',
      openFullAction: 'عرض دراسة الحالة كاملة',
      tableHeaders: {
        no: 'رقم',
        project: 'المشروع',
        tools: 'الأدوات',
        discipline: 'التخصص',
        year: 'السنة',
        inspect: 'معاينة',
      },
    },
    disciplines: {
      kicker: '02. القدرات الإبداعية',
      title: 'تخصصات وخدمات التصميم',
      subtitle:
        'تنفيذ متكامل للتصميم الجرافيكي بدءاً من الشعارات وملفات الطباعة الاحترافية وحتى اللافتات المضيئة وتصميم واجهات المواقع.',
    },
    experience: {
      kicker: '03. الخبرة العملية والخلفية التقنية',
      title: 'دقة التصميم الإبداعي مدعومة بخبرة تشغيل وتقنية حقيقية.',
      bio: 'بخبرة عملية تتجاوز سبع سنوات في قيادة التصميم الجرافيكي، الطباعة التجارية، تنفيذ اللافتات المضيئة، برمجة تصميمات النسيج، وبناء أنظمة الويب في مصر، يقدم يوسف مزيجاً فريداً من الإبداع والدقة التقنية.',
      languagesLabel: 'اللغات',
      locationLabel: 'الموقع',
      viewCv: 'عرض السيرة الذاتية (PDF)',
      githubLabel: 'GitHub',
      toolkitHeader: 'مصفوفة البرامج والمهارات',
      toolkitSub: 'ADOBE CC · ويب · تقني',
      webBuildsHeader: 'مشاريع الويب الحية على GitHub',
    },
    footer: {
      kicker: '04. طلبات المشاريع والعمل الدولي',
      headline: 'متاح لمشاريع التصميم الجرافيكي، الوظائف بدوام كامل، والانتقال الدولي للعمل.',
      directPhone: 'الهاتف المباشر',
      copiedPrefix: 'تم النسخ',
      copyright: '© 2026 يوسف السيد · مدينة العاشر من رمضان، مصر',
    },
    modal: {
      hideGrid: 'إخفاء الشبكة',
      showGrid: 'شبكة 12 عموداً',
      prev: 'السابق',
      next: 'التالي',
      close: 'إغلاق',
      briefTitle: '01. التحدي والمتطلبات',
      approachTitle: '02. أسلوب التصميم',
      impactTitle: '03. النتائج والتسليم',
      deliverablesTitle: 'المخرجات',
      paletteTitle: 'لوحة الألوان',
      clickToCopy: 'اضغط للنسخ',
      copied: 'تم النسخ',
      openLive: 'فتح المشروع المباشر',
      openCatalogPdf: 'فتح الكتالوج الكامل (PDF)',
      openPrintPdf: 'فتح ملف الطباعة (PDF)',
      selectedPagesLabel: 'موك أب الغلاف وصفحات مختارة',
      commissionSimilar: 'اطلب مشروعاً مشابهاً',
    },
    drawer: {
      kicker: 'طلب مشروع · استوديو يوسف',
      title: 'ابدأ مشروعاً جديداً',
      scopeLabel: 'مجالات التصميم المطلوبة',
      nameLabel: 'الاسم',
      emailLabel: 'البريد الإلكتروني',
      orgLabel: 'الشركة أو العلامة التجارية',
      orgPlaceholder: 'اختياري',
      timelineLabel: 'الجدول الزمني',
      briefLabel: 'تفاصيل المشروع والمخرجات',
      briefPlaceholder:
        'شاركنا تفاصيل الهوية البصرية، الشعار، التغليف، اللافتات، الكتالوجات أو واجهات الويب...',
      submit: 'إرسال طلب المشروع',
      validationError: 'يرجى إدخال الاسم والبريد الإلكتروني وملخص قصير للمشروع.',
      successTitle: 'تم تسجيل تفاصيل مشروعك بنجاح.',
      successTextPrefix: 'شكراً لك،',
      successTextMid: 'تم حفظ تفاصيل مشروعك في',
      successTextEnd: 'وسيتم التواصل معك مباشرة عبر البريد',
      summaryLabel: 'ملخص الطلب',
      returnBtn: 'العودة للمعرض',
      timelines: ['بدء فوري', 'خلال 2–4 أسابيع', 'مرن'],
    },
  },
  ru: {
    nav: {
      work: 'Работы',
      disciplines: 'Направления',
      experience: 'Опыт',
      contact: 'Контакты',
      startProject: 'Начать проект',
    },
    controls: {
      themeDark: 'Тёмная',
      themeLight: 'Светлая',
      blueprintOn: 'Сетка: Вкл',
      blueprintOff: 'Сетка',
      hideDock: 'Скрыть панель',
      showDock: 'Показать панель',
      resetView: 'Сброс',
      modeOrbital: 'Орбита',
      modeExploded: 'Разбор',
      modeWireframe: 'Чертёж 3D',
      dragPrompt: 'Двигайте курсор или перетащите объект',
    },
    hero: {
      kicker: 'Графический дизайнер · Космос, технологии и инженерия · Опыт 7+ лет',
      headline: 'Юссеф Эль-Сайед — Графический дизайн с орбитальной точностью.',
      lead: 'Мультидисциплинарный графический дизайнер с опытом более 7 лет в создании айдентики, выставочных постеров, упаковки, каталогов для печати, световых вывесок и UI/UX-интерфейсов в эстетике космоса и инженерной геометрии.',
      exploreWork: 'Смотреть галерею',
      masterCv: 'Резюме (PDF)',
      quickInspect: '3D-СЦЕНА СТУДИИ · ИНТЕРАКТИВНЫЙ МАКЕТ',
      philosophyTitle: 'Космос, инженерия и мастерство дизайна',
      philosophyText:
        'Орбитальные пропорции, точность чертежей, тактильная полиграфия и современные интерфейсы.',
    },
    marquee:
      'Юссеф Эль-Сайед · Айдентика и вывески · Постеры и каталоги · Упаковка · Моушн-графика · UI/UX и веб-дизайн',
    work: {
      kicker: '01. Выставочная галерея',
      title: 'Избранные проекты графического дизайна',
      projectsLabel: 'Работ',
      galleryView: 'Bento',
      indexView: 'Список',
      mockupView: 'Мокап',
      flatView: 'Макет',
      caseStudyAction: 'Открыть кейс',
      openAction: 'Открыть',
      openFullAction: 'Открыть полный кейс',
      tableHeaders: {
        no: '№',
        project: 'ПРОЕКТ',
        tools: 'ИНСТРУМЕНТЫ',
        discipline: 'НАПРАВЛЕНИЕ',
        year: 'ГОД',
        inspect: 'ПРОСМОТР',
      },
    },
    disciplines: {
      kicker: '02. Компетенции',
      title: 'Направления дизайна и услуги',
      subtitle:
        'Полный цикл графического дизайна: от разработки логотипов и допечатной подготовки до световых вывесок и адаптивных веб-интерфейсов.',
    },
    experience: {
      kicker: '03. Опыт и техническая база',
      title: 'Точность графического дизайна, подкреплённая техническим опытом.',
      bio: 'Более семи лет руководства графическим дизайном, коммерческой печатью, производством вывесок, программированием текстильных узоров и веб-разработкой в Египте.',
      languagesLabel: 'ЯЗЫКИ',
      locationLabel: 'ЛОКАЦИЯ',
      viewCv: 'Открыть резюме (PDF)',
      githubLabel: 'GitHub',
      toolkitHeader: 'ИНСТРУМЕНТЫ И МАТРИЦА НАВЫКОВ',
      toolkitSub: 'ADOBE CC · ВЕБ · ИНЖЕНЕРИЯ',
      webBuildsHeader: 'ПРОЕКТЫ НА GITHUB',
    },
    footer: {
      kicker: '04. Заказы и релокация',
      headline:
        'Открыт для заказов по графическому дизайну, постоянной работы и международной релокации.',
      directPhone: 'Телефон',
      copiedPrefix: 'Скопировано',
      copyright: '© 2026 Юссеф Эль-Сайед · 10th of Ramadan City, Египет',
    },
    modal: {
      hideGrid: 'Скрыть сетку',
      showGrid: 'Сетка 12 кол.',
      prev: 'Назад',
      next: 'Далее',
      close: 'Закрыть',
      briefTitle: '01. Задача и вызов',
      approachTitle: '02. Дизайн-подход',
      impactTitle: '03. Результат',
      deliverablesTitle: 'Результаты работы',
      paletteTitle: 'Цветовая система',
      clickToCopy: 'Нажмите для копирования',
      copied: 'Скопировано',
      openLive: 'Открыть сайт',
      openCatalogPdf: 'Открыть полный каталог (PDF)',
      openPrintPdf: 'Открыть макет печати (PDF)',
      selectedPagesLabel: 'Мокап обложки и избранные развороты',
      commissionSimilar: 'Заказать похожий проект',
    },
    drawer: {
      kicker: 'БРИФ ПРОЕКТА · СТУДИЯ ЮССЕФА',
      title: 'Начать проект',
      scopeLabel: 'Необходимые направления',
      nameLabel: 'Ваше имя',
      emailLabel: 'Электронная почта',
      orgLabel: 'Компания или бренд',
      orgPlaceholder: 'Необязательно',
      timelineLabel: 'Сроки',
      briefLabel: 'Описание проекта и задачи',
      briefPlaceholder:
        'Расскажите о задачах по брендингу, логотипу, упаковке, вывескам, каталогам или UI/UX...',
      submit: 'Отправить бриф',
      validationError: 'Пожалуйста, укажите имя, email и краткое описание проекта.',
      successTitle: 'Бриф проекта сохранён.',
      successTextPrefix: 'Спасибо,',
      successTextMid: 'Ваш запрос по направлениям',
      successTextEnd: 'сохранён для Юссефа Эль-Сайеда. Ожидайте ответ на',
      summaryLabel: 'ДЕТАЛИ',
      returnBtn: 'Вернуться в портфолио',
      timelines: ['Срочный старт', 'В течение 2–4 недель', 'Гибкие сроки'],
    },
  },
};
