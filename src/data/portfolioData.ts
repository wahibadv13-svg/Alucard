import type { LanguageCode } from './translations';

export type DisciplineCategory =
  | 'all'
  | 'brand-identity'
  | 'editorial-print'
  | 'packaging'
  | 'digital-visuals';

export type BentoLayoutSlot = 'hero' | 'tall' | 'wide' | 'standard' | 'panoramic';

export interface PaletteToken {
  name: string;
  hex: string;
}

export interface GalleryPlateItem {
  url: string;
  alt: string;
  label: string;
  isMockup?: boolean;
}

export interface ProjectCaseStudy {
  id: string;
  indexNumber: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  category: Exclude<DisciplineCategory, 'all'>;
  categoryLabel: string;
  bentoSlot: BentoLayoutSlot;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  role: string;
  tools: string;
  deliverables: string[];
  typographySpec: string;
  gridSpec: string;
  palette: PaletteToken[];
  imageUrl?: string;
  imageAlt: string;
  mockupUrl?: string;
  mockupAlt?: string;
  galleryImages?: GalleryPlateItem[];
  containArtwork?: boolean;
  liveUrl?: string;
  isTypographicSpecimen?: boolean;
}

export interface DisciplineItem {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  highlights: string[];
}

export interface SkillMeterItem {
  name: string;
  category: string;
  tools: string;
  level: number;
}

export interface WebBuildItem {
  title: string;
  type: string;
  stack: string;
  url: string;
  year: string;
}

export const DESIGNER_PROFILE = {
  name: 'Youssef El-Sayed',
  nameByLang: {
    en: 'Youssef El-Sayed',
    ar: 'يوسف السيد',
    ru: 'Юссеф Эль-Сайед',
  },
  shortName: 'Youssef',
  locationByLang: {
    en: '10th of Ramadan City, Sharqia, Egypt · Open to Relocation & Remote',
    ar: 'العاشر من رمضان، الشرقية، مصر · متاح للانتقال والعمل عن بُعد',
    ru: '10th of Ramadan City, Египет · Открыт к релокации и удалёнке',
  },
  languagesByLang: {
    en: 'Arabic (Native) · English (Advanced) · Russian (Intermediate)',
    ar: 'العربية (اللغة الأم) · الإنجليزية (متقدم) · الروسية (متوسط)',
    ru: 'Арабский (родной) · Английский (продвинутый) · Русский (средний)',
  },
  email: 'youssef.eng05@gmail.com',
  phone: '+20 122 474 5669',
  secondaryPhones: '+20 122 683 8797 · +20 102 655 3491',
  githubUrl: 'https://github.com/alucarderor-cpu',
  githubHandle: 'alucarderor-cpu',
  cvUrl: 'assets/aistudio/Youssef_El-Sayed_Master_CV_6ae24705.pdf',
};

export function getCategoryTabs(lang: LanguageCode): { id: DisciplineCategory; label: string }[] {
  const labels = {
    en: ['All Works', 'Branding & Signage', 'Posters & Editorial', 'Packaging & Print', 'UI/UX & Web'],
    ar: ['كل الأعمال', 'الهوية واللافتات', 'البوسترات والكتب', 'التغليف والطباعة', 'UI/UX والويب'],
    ru: ['Все работы', 'Брендинг и вывески', 'Постеры и печать', 'Упаковка и ткань', 'UI/UX и Веб'],
  }[lang];

  return [
    { id: 'all', label: labels[0] },
    { id: 'brand-identity', label: labels[1] },
    { id: 'editorial-print', label: labels[2] },
    { id: 'packaging', label: labels[3] },
    { id: 'digital-visuals', label: labels[4] },
  ];
}

export function getHeroMetrics(lang: LanguageCode) {
  if (lang === 'ar') {
    return [
      { value: '+7 سنوات', label: 'خبرة في التصميم الجرافيكي' },
      { value: 'Adobe CC', label: 'فوتوشوب · إليستريتور · إنديزاين · موشن' },
      { value: 'طباعة وUI/UX', label: 'هوية · تغليف · لافتات · ويب' },
      { value: 'مصر · عن بُعد', label: 'متاح للعمل الدولي والمشاريع' },
    ];
  }
  if (lang === 'ru') {
    return [
      { value: '7+ лет', label: 'Опыт в графическом дизайне' },
      { value: 'Adobe CC', label: 'PS · AI · ID · PR · AE · Acrobat' },
      { value: 'Печать и UI/UX', label: 'Брендинг · Упаковка · Вывески · Веб' },
      { value: 'Египет · Удалённо', label: 'Открыт к релокации и заказам' },
    ];
  }
  return [
    { value: '7+ Years', label: 'Graphic Design & Visual Craft' },
    { value: 'Adobe CC', label: 'PS · AI · ID · PR · AE · Acrobat' },
    { value: 'Print & UI/UX', label: 'Branding · Packaging · Signage · Web' },
    { value: 'Egypt · Remote', label: 'Open to Relocation & Commissions' },
  ];
}

export function getPortfolioProjects(lang: LanguageCode): ProjectCaseStudy[] {
  const tabs = getCategoryTabs(lang);
  const catLabel = (cat: Exclude<DisciplineCategory, 'all'>) =>
    tabs.find((t) => t.id === cat)?.label ?? cat;

  if (lang === 'ar') {
    return [
      {
        id: 'wahib-ai-juniors-campaign',
        indexNumber: '01',
        title: 'حملة دورات الذكاء الاصطناعي — مركز وهيب',
        subtitle: 'بوستر سوشيال ميديا: المستقبل قيد البناء للناشئين (8–16 سنة)',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر سوشيال ميديا لحملة مركز وهيب التعليمية في الذكاء الاصطناعي والبرمجة للناشئين، يدمج التصوير الدرامي والمعماري مع تيبوجرافي عربي متوازن.',
        challenge:
          'إيصال فكرة تعليم البرمجة والذكاء الاصطناعي للفئة العمرية 8–16 سنة بصرياً بأسلوب يلفت انتباه أولياء الأمور والطلاب على السوشيال ميديا.',
        solution:
          'بناء تكوين بصري يرمز للبناء المستقبلي عبر مجسم مدينة مضيئة ومكعبات خشبية بإضاءة سيان وكهرمانية مع تدرج عناوين واضح وأرقام التواصل.',
        outcome:
          'بوستر إعلاني فعلي اعتُمد في حملات مركز وهيب للتعريف بدورات البرمجة والذكاء الاصطناعي في العاشر من رمضان.',
        role: 'مصمم جرافيك ومخرج إعلانات سوشيال ميديا',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'تصميم بوستر سوشيال ميديا مربع 1:1',
          'دمج ومعالجة الصور والإضاءة الدرامية',
          'تنسيق العناوين العربية وهوية مركز وهيب',
          'ملفات نشر رقمي عالية الدقة',
        ],
        typographySpec: 'تيبوجرافي عربي دعائي · تباين عالٍ',
        gridSpec: '1:1 سوشيال ميديا · حملة وهيب 2026',
        palette: [
          { name: 'فحمي عميق', hex: '#0F1619' },
          { name: 'كهرماني دافئ', hex: '#E08B1B' },
          { name: 'إضاءة سيان', hex: '#38BDF8' },
          { name: 'أبيض ناصع', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/4_9c67152b.webp',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب بعنوان المستقبل قيد البناء لدورات الذكاء الاصطناعي والبرمجة للناشئين',
        mockupUrl: 'assets/opt/social_mockup_01_wahib_ai_juniors.webp',
        mockupAlt:
          'موك أب منشور إنستجرام لحساب مركز وهيب يعرض بوستر حملة الذكاء الاصطناعي للناشئين على خلفية استوديو داكنة',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-offset-print-campaign',
        indexNumber: '02',
        title: 'حملة عروض الكروت الأوفست — مركز وهيب',
        subtitle: 'بوستر ترويجي للطباعة التجارية وموكب الكروت الشخصية',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'تصميم سوشيال ميديا فعلي لمركز وهيب للترويج لطباعة الكروت الأوفست بباقة موكب ثنائية الوجه وعناصر هدايا وتفاصيل الهوية التجارية.',
        challenge:
          'عرض رسالة الخصم والكمية ("اطبع أكثر وفر أكثر") بوضوح فوري مع إبراز جودة تصميم الكروت الشخصية وشعار مركز وهيب.',
        solution:
          'تصميم تكوين نظيف بخلفية بيضاء وموجة كحلية داكنة مع لمسات برتقالية وزرقاء ملكية وموكب كروت أوفست احترافي برمز QR.',
        outcome:
          'حقق التصميم تفاعلاً مباشراً لخدمات الطباعة والدعاية في فرع الأردنية بالعاشر من رمضان.',
        role: 'مصمم جرافيك وطباعة دعائية',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'إعلان سوشيال ميديا لخدمات الطباعة',
          'تصميم كروت شخصية أوفست بوجهين',
          'شعار مركز وهيب العربي برمز الماوس',
          'شارة العرض المحدود وعناصر الفيكتور',
        ],
        typographySpec: 'عربي دعائي هندسي · شبكة ترويجية',
        gridSpec: '1:1 سوشيال ميديا · أوفست وهيب',
        palette: [
          { name: 'كحلي طباعي', hex: '#1B2332' },
          { name: 'برتقالي نشط', hex: '#FF8C00' },
          { name: 'أزرق وهيب', hex: '#0057A8' },
          { name: 'أبيض ورق أوفست', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/9_b249ceaf.webp',
        imageAlt:
          'تصميم إعلان سوشيال ميديا لمركز وهيب لعرض خاص على الكروت الأوفست مع موكب كروت شخصية',
        mockupUrl: 'assets/opt/social_mockup_02_wahib_offset_cards.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة مركز وهيب يعرض عرض طباعة الكروت الأوفست على خلفية استوديو هادئة',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-cmyk-brand-vision',
        indexNumber: '03',
        title: 'حملة البصمة الإبداعية والطباعة CMYK — وهيب',
        subtitle: 'بوستر: "مش مجرد تصميم... دي بصمتك! من أول فكرة لحد ما تبقى حقيقة"',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر دعائي يعبر عن رحلة التصميم في مركز وهيب من الفكرة الورقية إلى المطبوعات واللافتات الرقمية عبر انفجار ألوان الطباعة CMYK.',
        challenge:
          'ربط خدمات التصميم والطباعة والدعاية والإعلان في صورة واحدة تلخص التحول من الفكرة إلى المنتج الحقيقي الملموس.',
        solution:
          'دمج موجة ألوان CMYK ثلاثية الأبعاد تخرج من ورقة بيضاء لتحمل بروشورات وكروت وشاشة عرض رقمية على خلفية سوداء مطفية.',
        outcome:
          'اعتماد التصميم كواجهة رئيسية للتعريف بخدمات مركز وهيب المتكاملة في التصميم والطباعة والدعاية.',
        role: 'مصمم جرافيك ومخرج فني',
        tools: 'Adobe Photoshop · Illustrator · 3D Compositing',
        deliverables: [
          'تصميم بوستر سوشيال ميديا 1:1',
          'تكوين بصري لأحبار CMYK والمطبوعات',
          'تنسيق شعار وهيب وخطوط الخدمات',
          'ملفات نشر إعلاني عالية التباين',
        ],
        typographySpec: 'تيبوجرافي عربي حديث · تباين درامي',
        gridSpec: '1:1 سوشيال ميديا · CMYK وهيب',
        palette: [
          { name: 'داكن مطفي', hex: '#141518' },
          { name: 'سيان CMYK', hex: '#00AEEF' },
          { name: 'ماجنتا حيوي', hex: '#EC008C' },
          { name: 'برتقالي وهيب', hex: '#F59E0B' },
        ],
        imageUrl: 'assets/opt/2_ef998940.webp',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب بعنوان مش مجرد تصميم دي بصمتك مع موجة ألوان CMYK ومطبوعات طائرة',
        mockupUrl: 'assets/opt/social_mockup_03_wahib_cmyk_vision.webp',
        mockupAlt:
          'موك أب منشور إنستجرام لحساب مركز وهيب يعرض حملة البصمة الإبداعية وموجة ألوان CMYK',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-first-impression-copper',
        indexNumber: '04',
        title: 'سلسلة الهوية المطبوعة والفويل — إصدار النحاس',
        subtitle: 'بوستر: "أول انطباع... ملوش فرصة تانية!" لمطبوعات الفويل والورق الفاخر',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر دعائي فاخر يبرز جودة تنفيذ المطبوعات الورقية والمظاريف المبطنة وكروت الفويل النحاسي المطفي باسم مركز وهيب.',
        challenge:
          'إقناع الشركات وأصحاب الأعمال بأهمية جودة المطبوعات والورق الملموس كأول انطباع بصري للعملاء.',
        solution:
          'إبراز باقة مطبوعات داكنة بحفر فويل نحاسي ومظروف مبطن بأنماط هندسية زرقاء وبرتقالية مع خط حر جريء للعنوان.',
        outcome:
          'عزز طلبات باقات الهوية المكتبية والفويل الخاص بالشركات لدى المركز.',
        role: 'مصمم جرافيك ومطبوعات فاخرة',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'بوستر حملة الهوية المطبوعة 1:1',
          'تنسيق باقة المظاريف والبروشور الثلاثي',
          'محاكاة الفويل النحاسي والورق الملموس',
          'تنسيق الهوية العربية مع الموكب',
        ],
        typographySpec: 'خط حر عربي معبر · تباين كهرماني',
        gridSpec: '1:1 سوشيال ميديا · فويل وهيب',
        palette: [
          { name: 'فحمي مطفي', hex: '#14171C' },
          { name: 'نحاسي فويل', hex: '#D97706' },
          { name: 'أزرق بترولي', hex: '#0F4C81' },
          { name: 'ورق كريمي', hex: '#F1EDE6' },
        ],
        imageUrl: 'assets/opt/3_e9949e8c.webp',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب يعرض باقة مطبوعات داكنة بفويل نحاسي ومظروف مبطن برسوم هندسية',
        mockupUrl: 'assets/opt/social_mockup_04_wahib_copper_foil.webp',
        mockupAlt:
          'موك أب منشور إنستجرام لحساب مركز وهيب يعرض بوستر مطبوعات الفويل النحاسي والأظرف الهندسية',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-first-impression-blue',
        indexNumber: '05',
        title: 'باقة المطبوعات المؤسسية — الإصدار الأزرق الملكي',
        subtitle: 'بوستر: "أول انطباع... ملوش فرصة تانية!" للكتالوجات والملفات',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'الإصدار الأزرق الملكي من حملة "أول انطباع" لمركز وهيب، يعرض حزمة كاملة من الملفات الصلبة والكتالوجات والمظاريف وكروت العمل.',
        challenge:
          'إبراز تنوع خدمات الطباعة المؤسسية من الفولدرات الصلبة إلى الكروت والأظرف في تكوين متوازن يطير في الفضاء الداكن.',
        solution:
          'تكوين ثلاثي الأبعاد للقرطاسية المكتبية بدرجات الأزرق الملكي والعنبر فوق خلفية كحلية داكنة تتوسطها حافظة وهيب البارزة.',
        outcome:
          'استُخدم بالتوازي مع نسخة النحاس في اختبارات الإعلان لجذب المؤسسات والشركات الجديدة.',
        role: 'مصمم جرافيك وطباعة مؤسسية',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'بوستر حملة الطباعة المؤسسية 1:1',
          'تصميم الفولدر الصلب والمظاريف',
          'تجهيز موكب الكروت والأوراق الرسمية',
          'تنسيق العنوان العربي والشعار البارز',
        ],
        typographySpec: 'خط حر عربي + تيبوجرافي توضيحي',
        gridSpec: '1:1 سوشيال ميديا · حزمة شركات',
        palette: [
          { name: 'أزرق ملكي', hex: '#0056A6' },
          { name: 'كحلي داكن', hex: '#131B26' },
          { name: 'عنبر دافئ', hex: '#E08B1B' },
          { name: 'أبيض ورقي', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/5_7e5c4878.webp',
        imageAlt:
          'بوستر مركز وهيب لعرض باقة المطبوعات المؤسسية الزرقاء من مجلدات وأظرف وكروت عمل',
        mockupUrl: 'assets/opt/social_mockup_05_wahib_royal_blue.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة مركز وهيب يعرض باقة المطبوعات المؤسسية باللون الأزرق الملكي',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-express-turnaround-ad',
        indexNumber: '06',
        title: 'حملة سرعة التنفيذ — "قبل ما تفكّر تكون خلّصت"',
        subtitle: 'بوستر إعلاني بتركيب الصور التعبيري لمركز وهيب (خبرة +25 عاماً)',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'إعلان سوشيال ميديا جريء وساخر يبرز سرعة إنجاز الطباعة والملفات في مركز وهيب ("كفاية لف ودوران بقى") بأسلوب دمج بصري تفاعلي.',
        challenge:
          'كسر رتابة إعلانات الطباعة التقليدية بفكرة بصرية سريعة الانتشار تعكس معاناة التأخير في الأماكن الأخرى.',
        solution:
          'تركيب صور تعبيرية متعددة لشخصية واحدة بين الإحباط والارتياح مع ملف وهيب الأصفر وعناوين صفراء عريضة.',
        outcome:
          'حقق أعلى معدل مشاركة وتفاعل عضوي لحملة التوعية بسرعة إنجاز خدمات مركز وهيب.',
        role: 'مصمم جرافيك ودمج صور إعلاني',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'تصميم إعلان سوشيال ميديا بدمج الصور',
          'معالجة وقص العناصر والتعبير البصري',
          'تيبوجرافي عربي بارز بحدود سوداء',
          'دمج هوية ملف مركز وهيب الأصفر',
        ],
        typographySpec: 'عربي إعلاني عريض · تحديد أصفر وأسود',
        gridSpec: '1:1 سوشيال ميديا · حملة الانتشار السريع',
        palette: [
          { name: 'أصفر إعلاني', hex: '#EAB308' },
          { name: 'فحمي الملابس', hex: '#1F242B' },
          { name: 'رملي دافئ', hex: '#D6B87A' },
          { name: 'أبيض الورق', hex: '#F1F5F9' },
        ],
        imageUrl: 'assets/opt/1_d585e56e.webp',
        imageAlt:
          'تصميم إعلان سوشيال ميديا لمركز وهيب بعنوان قبل ما تفكر تكون خلصت بدمج صور تعبيري',
        mockupUrl: 'assets/opt/social_mockup_06_wahib_express.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة مركز وهيب يعرض إعلان سرعة التنفيذ والطباعة الفورية',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-web-dev-course-campaign',
        indexNumber: '07',
        title: 'حملة كورس تصميم وتطوير المواقع — وهيب',
        subtitle: 'بوستر: "من فكرة في دماغك... لموقع على الإنترنت" بالبرمجة والذكاء الاصطناعي',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'digital-visuals',
        categoryLabel: catLabel('digital-visuals'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر سوشيال ميديا تقني لإطلاق كورس تصميم وتطوير المواقع في مركز وهيب، يعرض لابتوب بلوحة تحكم تفاعلية مضيئة ومميزات الكود النظيف والتجاوب.',
        challenge:
          'تبسيط مفاهيم تطوير الويب (HTML وCSS وJavaScript والرسوم البيانية) بصرياً لجذب المتدربين لإطلاق مواقعهم من الفكرة إلى النشر.',
        solution:
          'بناء مشهد مستقبلي بتدرجات البنفسجي والأزرق النيلي مع شاشة لابتوب مائلة وبطاقات شرح مضيئة بأيقونات الكود والذكاء الاصطناعي.',
        outcome:
          'بوستر رسمي لحملات استقطاب طلاب مسار تطوير الويب والواجهات في مركز وهيب.',
        role: 'مصمم جرافيك ومخرج واجهات دعائية',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'تصميم بوستر سوشيال ميديا 1:1',
          'تصميم واجهة Dashboard العرض',
          'أيقونات المميزات وشبكة التوصيل',
          'تيبوجرافي عربي تقني عالي الوضوح',
        ],
        typographySpec: 'عربي تقني عريض · شارات UI نيون',
        gridSpec: '1:1 سوشيال ميديا · مسار الويب',
        palette: [
          { name: 'نيلي عميق', hex: '#0B0726' },
          { name: 'بنفسجي كهربائي', hex: '#5B21B6' },
          { name: 'أزرق سماوي', hex: '#38BDF8' },
          { name: 'أبيض واجهات', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/8_be2bff9e.webp',
        imageAlt:
          'تصميم بوستر سوشيال ميديا لمركز وهيب لكورس تصميم وتطوير المواقع بالبرمجة والذكاء الاصطناعي',
        mockupUrl: 'assets/opt/social_mockup_07_wahib_web_dev.webp',
        mockupAlt:
          'موك أب منشور إنستجرام لحساب مركز وهيب يعرض بوستر كورس تصميم وتطوير المواقع بالذكاء الاصطناعي',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-educational-courses-grid',
        indexNumber: '08',
        title: 'دليل الدورات التدريبية المتكاملة — مركز وهيب',
        subtitle: 'بوستر: "رحلتك التعليمية المتكاملة مع وهيب" (ICDL · إنجليزي · برمجة · مونتاج)',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر شبكي معلوماتي من 4 بطاقات يجمع برامج مركز وهيب التدريبية الأساسية: ICDL واللغة الإنجليزية وبرمجة الأطفال بخصم 30% ومونتاج Adobe Premiere.',
        challenge:
          'تنظيم أربعة مسارات تعليمية مختلفة وعناوين الحجز والأرقام في لوحة مربعة واحدة سهلة المسح البصري دون ازدحام.',
        solution:
          'تصميم شبكة 2×2 متناظرة بألوان وهيب المعتمدة (الأزرق الملكي والبرتقالي الدافئ) على خلفية بيضاء نظيفة وشريط تواصل داكن أسفل التصميم.',
        outcome:
          'عمل التصميم كدليل بصري شامل وزاد استفسارات أولياء الأمور والطلاب على فروع الأردنية.',
        role: 'مصمم جرافيك وتصميم معلوماتي',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'شبكة بوستر إعلاني من 4 مسارات',
          'تصميم شارات ICDL والخصم والدورات',
          'تنسيق الرسوم التوضيحية والشعار',
          'شريط بيانات الفرع وأرقام الحجز',
        ],
        typographySpec: 'عربي نظيف متباين · شبكة 2×2',
        gridSpec: '1:1 سوشيال ميديا وطباعة تعريفية',
        palette: [
          { name: 'أزرق وهيب الملكي', hex: '#0057A8' },
          { name: 'برتقالي تعليمي', hex: '#F59E0B' },
          { name: 'كحلي داكن', hex: '#1E293B' },
          { name: 'أبيض صافي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/6_6c985d69.webp',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب يعرض شبكة من 4 كورسات: ICDL واللغة الإنجليزية وبرمجة الأطفال ومونتاج Premiere',
        mockupUrl: 'assets/opt/social_mockup_08_wahib_courses_grid.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة مركز وهيب يعرض دليل الدورات التدريبية المتكاملة في شبكة رباعية',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-adult-coding-transformation',
        indexNumber: '09',
        title: 'حملة مسار الاحتراف +18 — "محتاج قرار تبدأ بس"',
        subtitle: 'بوستر دمج بصري مقسوم قطرياً لتدريب البرمجة من 18 سنة فأكثر',
        client: 'مركز وهيب لخدمات الكمبيوتر',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر حملة سوشيال ميديا موجه للشباب والبالغين (+18) يصور التحول من التعلم المنزلي البسيط إلى الاحتراف في بيئة عمل برمجية متطورة عبر تقسيم قطري مضيء.',
        challenge:
          'كسر حاجز الخوف من البدء في البرمجة دون خبرة سابقة برسالة بصرية تلخص النقلة المهنية في ثانية واحدة.',
        solution:
          'دمج مشهدين متباينين بين الإضاءة المنزلية الدافئة وإضاءة النيون التقنية الباردة يفصل بينهما خط سيان متوهج مع شارة +18 وإطار دعوة كهرماني.',
        outcome:
          'استُخدم كإعلان رئيسي لاستقطاب فئة +18 لدبلومات البرمجة وتغيير المسار المهني.',
        role: 'مصمم جرافيك ودمج صور إعلاني',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'بوستر دمج بصري مقسوم قطرياً 1:1',
          'موازنة لونية ثنائية (دافئ / سيان نيون)',
          'شارة +18 وإطار دعوة لاتخاذ إجراء',
          'نسخة بيضاء متباينة من شعار وهيب',
        ],
        typographySpec: 'عربي إعلاني عريض · تباين أبيض وكهرماني',
        gridSpec: '1:1 سوشيال ميديا · انقسام قطري',
        palette: [
          { name: 'داكن تقني', hex: '#13161E' },
          { name: 'سيان النيون', hex: '#06B6D4' },
          { name: 'كهرماني التحفيز', hex: '#F59E0B' },
          { name: 'أبيض ناصع', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/7_a6e9c624.webp',
        imageAlt:
          'بوستر سوشيال ميديا لمركز وهيب بعنوان مش محتاج خبرة محتاج قرار تبدأ بس لتدريب البرمجة من 18 سنة فأكثر',
        mockupUrl: 'assets/opt/social_mockup_09_wahib_adult_coding.webp',
        mockupAlt:
          'موك أب منشور إنستجرام لحساب مركز وهيب يعرض بوستر مسار احتراف البرمجة لفئة 18 سنة فأكثر',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'mostaqbal-sabah-soliman-sharia',
        indexNumber: '10',
        title: 'بوستر أ/ صباح سليمان — سنتر المستقبل التعليمي',
        subtitle: 'علوم شرعية · إعلان سوشيال ميديا للمدرسين (بداية من 7/1)',
        client: 'سنتر المستقبل التعليمي',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'تصميم بوستر سوشيال ميديا احترافي لأعضاء هيئة التدريس في سنتر المستقبل التعليمي (أ/ صباح سليمان – علوم شرعية) بهوية زرقاء متوهجة وشريط بيانات الحجز.',
        challenge:
          'إبراز شخصية المعلم ومادة التخصص وموعد الانطلاق بوضوح تام على السوشيال ميديا مع توحيد الهوية البصرية لسنتر المستقبل.',
        solution:
          'عزل ومعالجة البورتريه بإضاءة استوديو ناعمة على خلفية زرقاء بتدرج ضوئي ومصباح مضيء مع خط عربي متوهج وشريط سفلي ممزق الورق لمعلومات الحجز.',
        outcome:
          'حقق التصميم حضوراً بصرياً بارزاً لحملات حجز الدروس ومجالس العلم في فرع مج 50.',
        role: 'مصمم جرافيك ودمج صور إعلاني',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'تصميم بوستر مدرسين مربع 1:1',
          'قص ومعالجة البورتريه والإضاءة المحيطية',
          'تيبوجرافي نيون وتنسيق اسم المدرس والمادة',
          'شريط الحجز والعنوان السفلي الموحد',
        ],
        typographySpec: 'عربي إعلاني متوهج + خط حر للتخصص',
        gridSpec: '1:1 سوشيال ميديا · هوية سنتر المستقبل',
        palette: [
          { name: 'أزرق ملكي عميق', hex: '#004E89' },
          { name: 'برتقالي الشارة', hex: '#F97316' },
          { name: 'كحلي ليلي', hex: '#06101E' },
          { name: 'سيان الإضاءة', hex: '#38BDF8' },
        ],
        imageUrl: 'assets/opt/____________43a2c39e.webp',
        imageAlt:
          'بوستر سوشيال ميديا لسنتر المستقبل التعليمي للأستاذة صباح سليمان مادة العلوم الشرعية',
        mockupUrl: 'assets/opt/social_mockup_10_mostaqbal_sabah.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة سنتر المستقبل التعليمي يعرض بوستر أ/ صباح سليمان للعلوم الشرعية',
      },
      {
        id: 'mostaqbal-tarek-dawoud-english',
        indexNumber: '11',
        title: 'بوستر أ/ طارق داود — سنتر المستقبل التعليمي',
        subtitle: 'لغة إنجليزية · حملة الحصص المجانية للمرحلة الإعدادية',
        client: 'سنتر المستقبل التعليمي',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر دعائي مميز باللون الكهرماني والبرتقالي الدافئ للأستاذ طارق داود (لغة إنجليزية) مع إبراز عرض الحصص المجانية للمرحلة الإعدادية.',
        challenge:
          'تنويع باليتة الألوان داخل نفس نظام حملات سنتر المستقبل لتمييز عرض الحصص المجانية وجذب طلاب المرحلة الإعدادية.',
        solution:
          'اعتماد عمود ضوئي برتقالي كهرماني متوهج خلف البورتريه مع خطوط طاقة ذهبية وشارة العرض المجاني باللون البرتقالي الحيوي.',
        outcome:
          'جذب إقبالاً فورياً لتسجيل طلاب الإعدادية في الحصص التمهيدية المجانية بسنتر مج 50.',
        role: 'مصمم جرافيك ودمج صور إعلاني',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'تصميم بوستر سوشيال ميديا 1:1',
          'معالجة البورتريه وتوازن الألوان الدافئة',
          'تصميم شارة الحصص المجانية للمرحلة الإعدادية',
          'شريط التواصل الموحد لسنتر المستقبل',
        ],
        typographySpec: 'عربي متوهج + شارة عرض برتقالية',
        gridSpec: '1:1 سوشيال ميديا · النسخة الكهرمانية',
        palette: [
          { name: 'برتقالي كهرماني', hex: '#EA580C' },
          { name: 'بني دافئ', hex: '#7C2D12' },
          { name: 'أزرق الشعار', hex: '#0057A8' },
          { name: 'كحلي الشريط', hex: '#06101E' },
        ],
        imageUrl: 'assets/opt/___________db816175.webp',
        imageAlt:
          'بوستر سوشيال ميديا لسنتر المستقبل التعليمي للأستاذ طارق داود لغة إنجليزية وحصص مجانية للإعدادي',
        mockupUrl: 'assets/opt/social_mockup_11_mostaqbal_tarek.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة سنتر المستقبل التعليمي يعرض بوستر أ/ طارق داود للغة الإنجليزية',
      },
      {
        id: 'mostaqbal-faculty-quartet-senior',
        indexNumber: '12',
        title: 'كوكبة نخبة المدرسين (1) — سنتر المستقبل التعليمي',
        subtitle: 'بوستر جماعي: قنديل (فيزياء) · عبد الرحيم (عربي) · الصلاحي (شرعية) · العوضي (فلسفة)',
        client: 'سنتر المستقبل التعليمي',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'بوستر جماعي يجمع أربعة من كبار أساتذة سنتر المستقبل التعليمي في تكوين استوديو متناغم مع توحيد الإضاءة وتنسيق الأسماء والتخصصات أسفل كل معلم.',
        challenge:
          'دمج 4 صور شخصية منفصلة بإضاءات مختلفة في لقطة جماعية واحدة تبدو طبيعية ومترابطة تماماً دون فوارق حادة.',
        solution:
          'توحيد درجات البشرة وتباين البدلات الرسمية ودمج الحواف عبر إضاءة خلفية زرقاء ملكية وتنسيق شعار سنتر المستقبل في القمة.',
        outcome:
          'اعتماد البوستر كواجهة رئيسية للتعريف بنخبة هيئة التدريس مع انطلاقة الموسم الجديد في 7/1.',
        role: 'مصمم جرافيك ودمج بورتريه جماعي',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'تصميم بوستر جماعي 1:1 لأربعة مدرسين',
          'معالجة وتوحيد إضاءة وألوان البورتريه',
          'تنسيق الأسماء والمواد بتيبوجرافي متوهج',
          'شعار سنتر المستقبل وشريط الحجز',
        ],
        typographySpec: 'عربي دعائي متوهج + خط حر للمواد',
        gridSpec: '1:1 سوشيال ميديا · تكوين رباعي متوازن',
        palette: [
          { name: 'أزرق استوديو', hex: '#004E89' },
          { name: 'برتقالي الهوية', hex: '#F59E0B' },
          { name: 'كحلي ليلي', hex: '#06101E' },
          { name: 'سيان الإبراز', hex: '#38BDF8' },
        ],
        imageUrl: 'assets/opt/7_8883257f.webp',
        imageAlt:
          'بوستر جماعي لسنتر المستقبل التعليمي يضم الأساتذة عبد الله قنديل وجمعة عبد الرحيم وسليمان الصلاحي وصلاح العوضي',
        mockupUrl: 'assets/opt/social_mockup_12_mostaqbal_quartet_1.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة سنتر المستقبل التعليمي يعرض البوستر الجماعي الأول لنخبة المدرسين',
      },
      {
        id: 'mostaqbal-faculty-quartet-team',
        indexNumber: '13',
        title: 'كوكبة نخبة المدرسين (2) — سنتر المستقبل التعليمي',
        subtitle: 'بوستر جماعي: عبد الله (عربي) · النجار (فيزياء) · مليك (فلسفة) · سري (أحياء)',
        client: 'سنتر المستقبل التعليمي',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'الإصدار الثاني من سلسلة البوسترات الجماعية لسنتر المستقبل التعليمي، يضم أربعة أساتذة في الفيزياء واللغة العربية وعلم النفس والأحياء بنفس النسق البصري الموحد.',
        challenge:
          'الحفاظ على تناسق بصري متطابق عبر سلسلة البوسترات الجماعية للسنتر لتكوين شبكة سوشيال ميديا متماسكة.',
        solution:
          'تطبيق نفس الشبكة الزرقاء المتدرجة ومواضع الإضاءة الخلفية وتوزيع الأسماء المتوهجة أسفل كل بورتريه بدقة متناهية.',
        outcome:
          'تغطية كافة التخصصات العلمية والأدبية بهوية بصرية احترافية موحدة في حملة بدء الدراسة.',
        role: 'مصمم جرافيك ودمج بورتريه جماعي',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'بوستر جماعي متناسق 1:1',
          'قص ومعالجة احترافية لأربع شخصيات',
          'تنسيق عناوين اللغة العربية والفيزياء والأحياء والفلسفة',
          'حفظ نظام الهوية البصرية للسلسلة',
        ],
        typographySpec: 'تيبوجرافي السلسلة الموحد · أزرق وكهرماني',
        gridSpec: '1:1 سوشيال ميديا · إصدار الكوادر الثاني',
        palette: [
          { name: 'أزرق ملكي', hex: '#0056A6' },
          { name: 'برتقالي العنوان', hex: '#F59E0B' },
          { name: 'كحلي الشريط', hex: '#06101E' },
          { name: 'أبيض ناصع', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/6_261eb10b.webp',
        imageAlt:
          'بوستر جماعي لسنتر المستقبل التعليمي يضم الأساتذة أحمد عبد الله وعبد الله النجار وكيرلس مليك ومصطفى سري',
        mockupUrl: 'assets/opt/social_mockup_13_mostaqbal_quartet_2.webp',
        mockupAlt:
          'موك أب منشور فيسبوك لصفحة سنتر المستقبل التعليمي يعرض البوستر الجماعي الثاني لنخبة المدرسين',
      },
      {
        id: 'corporate-brand-print-system',
        indexNumber: '14',
        title: 'نظام الهوية التجارية والمطبوعات الهندسية',
        subtitle: 'تصميم الشعارات الدقيقة، ملفات المطبوعات واللافتات المضيئة',
        client: 'قطاع التكنولوجيا والمراكز التجارية',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'hero',
        summary:
          'هوية بصرية كاملة مستوحاة من الدقة الفضائية: شعار فيكتور معدني محفور، مطبوعات ورقية داكنة بإحداثيات سيان، وبطاقات مواصفات فاخرة.',
        challenge:
          'بناء نظام هوية يجمع بين فخامة المطبوعات الورقية الداكنة والدقة الهندسية للشبكات في الشاشات واللافتات المضيئة.',
        solution:
          'تطوير شبكة شعارات فيكتور عبر Adobe Illustrator مع معايرة طباعة الفويل الفضي وأحبار البانتون والسيان الفائق.',
        outcome:
          'إطلاق حزمة هوية متكاملة تشمل الملفات المكتبية والكتالوجات واللافتات المضيئة والأكريليك.',
        role: 'مصمم جرافيك أول ومشرف تنفيذ طباعي',
        tools: 'Adobe Illustrator · InDesign · Acrobat Pro',
        deliverables: [
          'شعار فيكتور وشبكة بناء مدارية',
          'حزمة مطبوعات بصرية وفويل فضي',
          'بطاقات عمل وملفات عرض',
          'مواصفات اللافتات المضيئة',
        ],
        typographySpec: 'Chakra Petch · شبكة 8 أعمدة',
        gridSpec: 'DIN A4 / A5 · فويل فضي + CMYK',
        palette: [
          { name: 'حجر أردوازي داكن', hex: '#14181F' },
          { name: 'سيان الإحداثيات', hex: '#06B6D4' },
          { name: 'فضة معدنية', hex: '#CBD5E1' },
          { name: 'أسود طباعي', hex: '#07090E' },
        ],
        imageUrl: 'assets/opt/bento_identity_orbital_1796497806870.webp',
        imageAlt: 'حزمة هوية بصرية داكنة بشعار معدني وشبكة إحداثيات زرقاء',
      },
      {
        id: 'one-gym-outdoor-banner',
        indexNumber: '15',
        title: 'بانر ONE GYM الخارجي — للرجال والسيدات',
        subtitle: 'تصميم بانر فلكس خارجي عالي التباين بمقاس طباعي 200 × 100 سم',
        client: 'صالة ONE GYM · ك/ عبدالله حمدي',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بانر واجهات خارجية بمقاس 200 × 100 سم يجمع بين دمج صور الرياضيين بتأثير الورق الممزق وتيبوجرافي استنسل ضخم بالأحمر القرمزي والأسود الفحمي.',
        challenge:
          'تحقيق أقصى وضوح بصري من الشارع مع إبراز الرسالة المزدوجة للرجال والسيدات ورقم التواصل بوضوح فوري في الطباعة الخارجية.',
        solution:
          'تقسيم الواجهة بخط تمزيق حاد بين الأحمر والأردوازي الداكن مع معالجة إضاءة درامية متطابقة على العناصر البشرية وتجهيز الملف بنظام CMYK.',
        outcome:
          'إخراج ملف طباعة فلكس جاهز للتنفيذ الفوري بالمقاس الكامل 1:1 دون فقدان جودة أو تفاصيل.',
        role: 'مصمم جرافيك وطباعة خارجية',
        tools: 'Adobe Photoshop · Illustrator · Acrobat CMYK',
        deliverables: [
          'بانر واجهة خارجية 200 × 100 سم',
          'دمج ومعالجة إضاءة بورتريه رياضي',
          'تيبوجرافي استنسل وأيقونات مخصصة',
          'ملف PDF طباعي بدقة كاملة 1:1',
        ],
        typographySpec: 'استنسل عرض ثقيل · عنوان عربي واضح',
        gridSpec: '200 × 100 سم · بانر فلكس CMYK 1:1',
        palette: [
          { name: 'أحمر رياضي', hex: '#E82224' },
          { name: 'فحمي مطفي', hex: '#1F2024' },
          { name: 'أبيض ناصع', hex: '#FFFFFF' },
          { name: 'برونز إضاءة', hex: '#C85A32' },
        ],
        imageUrl: 'assets/opt/one_gym_banner_preview.webp',
        imageAlt:
          'بانر خارجي لصالة ONE GYM للرجال والسيدات باللونين الأحمر والفحمي مع كابتن عبدالله حمدي ورقم التواصل',
        mockupUrl: 'assets/opt/one_gym_banner_mockup.webp',
        mockupAlt:
          'موك أب واقعي لبانر ONE GYM مثبتاً على واجهة صالة ألعاب رياضية حديثة ذات واجهة زجاجية داكنة',
        liveUrl: 'assets/aistudio/ONE_GYM_9d81b8d9.pdf',
      },
      {
        id: 'soul-flow-wellness-banner',
        indexNumber: '16',
        title: 'بانر فعالية Soul Flow — يوم العافية واليوجا',
        subtitle: 'تصميم بانر فعاليات خارجي بمقاس 300 × 200 سم بأسلوب الألوان المائية الهادئة',
        client: 'Soul Flow Yoga · Wellness Day',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'خلفية رئيسية وبانر ترحيبي لفعالية Wellness Day بمقاس 300 × 200 سم يمزج الرسم الخطي العضوي وأزهار البابونج بضربات الألوان المائية الهادئة.',
        challenge:
          'تصميم خلفية فعالية واسعة تحتفظ بالنعومة والهدوء البصري عن قرب، وتُظهر ركائز اليوم الأربعة ورمز QR للانستجرام بوضوح عن بُعد.',
        solution:
          'اعتماد خامة ورق كريمي دافئ مع درجات الأخضر المريمي وأربع أيقونات خطية متزنة، إضافةً إلى شارة QR مخصصة لحساب @SOUL.FLOWYOGAA.',
        outcome:
          'تنفيذ بانر طباعي كبير بمقاس 3 × 2 متر جاهز لمنصات التصوير والفعاليات المفتوحة.',
        role: 'مصمم هوية الفعالية والطباعة الكبيرة',
        tools: 'Adobe Illustrator · Photoshop · Print Prepress',
        deliverables: [
          'بانر منصة رئيسية 300 × 200 سم',
          'شعار خطي يجمع اليوجا والموجة',
          'حزمة 4 أيقونات لركائز الفعالية',
          'دمج رمز QR الطباعي بصيغة PDF',
        ],
        typographySpec: 'سيريف كلاسيكي + خطوط ريشة عضوية',
        gridSpec: '300 × 200 سم · طباعة كبيرة CMYK',
        palette: [
          { name: 'أخضر مريمي', hex: '#7A7D65' },
          { name: 'كريمي دافئ', hex: '#F5F4EE' },
          { name: 'رملي ناعم', hex: '#DEC1A3' },
          { name: 'ضباب عشبي', hex: '#C8D0C5' },
        ],
        imageUrl: 'assets/opt/soul_flow_banner_preview.webp',
        imageAlt:
          'بانر فعالية Soul Flow Wellness Day بألوان مائية خضراء وكريمية وأزهار بابونج ورمز QR',
        mockupUrl: 'assets/opt/soul_flow_banner_mockup.webp',
        mockupAlt:
          'موك أب واقعي لبانر فعالية Soul Flow Wellness Day على مسرح حديقة مفتوحة محاط بأحواض الزيتون والإضاءة الصباحية',
        liveUrl: 'assets/aistudio/Soul_Flow_BANNER_d85f4e2b.pdf',
      },
      {
        id: 'modern-islamic-print-board',
        indexNumber: '17',
        title: 'لوحة العرض المعمارية — Modern Islamic Style',
        subtitle: 'إخراج وتجهيز لوحة بوستر معماري كبير بمقاس 140 × 100 سم (CUC Eng 203)',
        client: 'كلية الفنون والتصميم · جامعة مدينة القاهرة',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'لوحة عرض أكاديمية ومعمارية واسعة بمقاس 140 × 100 سم تنسق المساقط الأفقية والقطاعات المعمارية وإضاءة السقف ولوحة الألوان على خلفية مخطوطة عربية خفيفة.',
        challenge:
          'تنظيم أكثر من 12 عنصراً بصرياً ما بين مساقط 2D وقطاعات A-A وB-B ولقطات خارجية ومخططات دوائر دون ازدحام أو ضياع التسلسل البصري.',
        solution:
          'تقسيم اللوحة عبر شبكة تحريرية صارمة بشريط ترويسة وتذييل أكاديمي، مع توحيد الإطارات والخطوط العربية الخلفية لتحمل دقة الطباعة الكبيرة.',
        outcome:
          'تسليم لوحة عرض جاهزة للطباعة الهندسية عالية الدقة بمقاس 140 × 100 سم دون أي تداخل في النصوص أو الرسومات.',
        role: 'مصمم إخراج معماري وتجهيز طباعي',
        tools: 'Adobe InDesign · Photoshop · Illustrator',
        deliverables: [
          'لوحة عرض طباعية 140 × 100 سم',
          'تنسيق القطاعات والمساقط المعمارية',
          'بناء قسم لوحة الألوان والمواد',
          'إعداد ملف PDF/X للطباعة الهندسية',
        ],
        typographySpec: 'شبكة عرض أكاديمية + خطوط معمارية',
        gridSpec: '140 × 100 سم · طباعة كبيرة PDF 1:1',
        palette: [
          { name: 'رملي مخطوط', hex: '#DEC4B2' },
          { name: 'إسبريسو داكن', hex: '#3A2319' },
          { name: 'خشب بلوط', hex: '#7A5A3A' },
          { name: 'وردي فاتح هادئ', hex: '#EFE0D5' },
        ],
        imageUrl: 'assets/opt/modern_islamic_board_preview.webp',
        imageAlt:
          'لوحة عرض معمارية بتصميم إسلامي حديث تضم قطاعات A-A وB-B ومساقط أفقية ولوحة ألوان ومقالة الخطاط عثمان طه',
        mockupUrl: 'assets/opt/modern_islamic_board_mockup.webp',
        mockupAlt:
          'موك أب واقعي للوحة العرض المعمارية Modern Islamic Style موضوعة على حامل عرض خشبي داخل معرض معماري مضاء',
        liveUrl: 'assets/aistudio/Sana_01f8c75c.pdf',
      },
      {
        id: 'almohandes-engineering-banner',
        indexNumber: '18',
        title: 'المهندس — للاستشارات الهندسية والمقاولات العمومية',
        subtitle: 'بانر واجهة خارجي عريض بمقاس 300 × 100 سم لإدارة م/ مدحت عاطف وم/ رامي عاطف',
        client: 'مكتب المهندس للاستشارات الهندسية والمقاولات',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم واجهة ولافتة خارجية عريضة بمقاس 300 × 100 سم لمكتب المهندس للاستشارات الهندسية والمقاولات العمومية، تبرز خدمات التشطيبات والديكور وتراخيص المنازل والمصانع والتصالحات وتدعيم المباني القديمة.',
        challenge:
          'دمج كم كبير من البيانات الهندسية وأسماء الإدارة وثلاثة أرقام تواصل داخل واجهة بانر أفقية عريضة دون ازدحام بصري.',
        solution:
          'بناء تقسيم موجي ديناميكي باللون البنفسجي البرقوقي العميق يفصل الكتلة النصية البيضاء المقروءة بوضوح عن صورة ناطحة سحاب زجاجية تعكس الطابع المعماري والإنشائي.',
        outcome:
          'تسليم ملف طباعة أوت دور جاهز بدقة 1:1 مع تباين خطي ممتاز يسهل قراءته من مسافة الشارع الرئيسية.',
        role: 'مصمم واجهات إعلانية ومطبوعات خارجية',
        tools: 'Adobe Illustrator · Photoshop · تجهيز طباعة أوت دور PDF',
        deliverables: [
          'بانر واجهة أوت دور 300 × 100 سم',
          'تنسيق الهوية الهندسية والكتل النصية',
          'فصل ألوان الطباعة الخارجية CMYK',
          'ملف PDF/X جاهز للتنفيذ الفوري',
        ],
        typographySpec: 'خط عربي هندسي ثقيل للعنوان الرئيسي والتفاصيل',
        gridSpec: '300 × 100 سم · طباعة أوت دور 3:1',
        palette: [
          { name: 'برقوقي داكن', hex: '#4B0E36' },
          { name: 'أرجواني هندسي', hex: '#741958' },
          { name: 'زجاج سماوي', hex: '#5893B0' },
          { name: 'أبيض معماري', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/almohandes_engineering_banner_preview.webp',
        imageAlt:
          'بانر خارجي عريض لمكتب المهندس للاستشارات الهندسية والمقاولات العمومية بتصميم موجي بنفسجي وصورة برج زجاجي',
        mockupUrl: 'assets/opt/almohandes_engineering_banner_mockup.webp',
        mockupAlt:
          'موك أب واقعي للافتة مكتب المهندس للاستشارات الهندسية مثبتة فوق واجهة حجرية لمبنى مكاتب على شارع رئيسي',
        liveUrl: 'assets/aistudio/______________0e113b37.pdf',
      },
      {
        id: 'tama-language-day-banner',
        indexNumber: '19',
        title: 'الاحتفال السنوي باليوم العالمي للغة التاما',
        subtitle: 'بانر احتفالي ثقافي بمقاس 100 × 150 سم — مدينة العاشر من رمضان',
        client: 'مبادرة التراث والثقافة · مدينة العاشر من رمضان',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'تصميم بوستر وبانر احتفالي رأسي بمقاس 100 × 150 سم للاحتفال السنوي باليوم العالمي للغة التاما في مصر تحت شعار «لغتنا هويتنا ..... وتراثنا يجمعنا» بتاريخ 28 أكتوبر 2026.',
        challenge:
          'إبراز علم التاما وهويته البصرية جنباً إلى جنب مع الطابع الثقافي والتراثي المصري في تكوين احتفالي مبهج وواضح.',
        solution:
          'توظيف علم التاما بالأصفر والأبيض والأخضر في قمة التكوين مع ضربات فرشاة خضراء وذهبية للعناوين، وخلفية لأفق القاهرة والنخيل وكتب ومَحبرة الريشة.',
        outcome:
          'تقديم بانر فعاليات ثقافية متكامل ومبهج جاهز للطباعة الرأسية والاستخدام في القاعات والمعارض.',
        role: 'مصمم جرافيك وملصقات فعاليات ثقافية',
        tools: 'Adobe Photoshop · Illustrator · Prepress CMYK',
        deliverables: [
          'بانر احتفالي رأسي 100 × 150 سم',
          'معالجة علم التاما وعناصر التراث',
          'تنسيق شارات التاريخ والموقع والشعار',
          'ملف طباعة أوت دور عالي الدقة PDF',
        ],
        typographySpec: 'تيبوجرافي احتفالي جريء بحدود تباين',
        gridSpec: '100 × 150 سم · بانر فعاليات رأسي 2:3',
        palette: [
          { name: 'أخضر التاما', hex: '#0E5A27' },
          { name: 'ذهبي شمس', hex: '#FACC15' },
          { name: 'أسود خطي', hex: '#111827' },
          { name: 'كريمي دافئ', hex: '#FFFDF5' },
        ],
        imageUrl: 'assets/opt/tama_language_day_banner_preview.webp',
        imageAlt:
          'بانر الاحتفال السنوي باليوم العالمي للغة التاما بمدينة العاشر من رمضان بتاريخ 28 أكتوبر 2026 مع علم التاما وكتب ومئذنة ونخيل',
        mockupUrl: 'assets/opt/tama_language_day_banner_mockup.webp',
        mockupAlt:
          'موك أب واقعي لبوستر الاحتفال باليوم العالمي للغة التاما معروضاً على ستاند معدني في ساحة ثقافية مفتوحة',
        liveUrl: 'assets/aistudio/_______42141a9c.pdf',
      },
      {
        id: 'morgana-seafood-banner',
        indexNumber: '20',
        title: 'مرجانة بحرية — لافتة واجهة مطعم وأسماك 2.5 × 3.5 م',
        subtitle: 'هوية خطية بشكل سمكة وبانر واجهة عملاق لمطعم ومشويات أسماك',
        client: 'مطعم وأسماك مرجانة بحرية · إدارة أبو معتز',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'تصميم واجهة وبانر تجاري عملاق بمقاس 2.5 × 3.5 متر لمطعم وأسماك «مرجانة بحرية»، يضم شعاراً مبتكراً على هيئة سمكة بالخط العربي وعرضاً شهياً لأصناف المشوي والمقلي والسنجاري والجمبري.',
        challenge:
          'تحويل واجهة مطعم ضخمة إلى نقطة جذب بصرية فورية تبرز تنوع الأطباق البحرية وقسم العزومات المنزلية وأرقام التوصيل بوضوح تام.',
        solution:
          'دمج خلفية رخامية بحرية عميقة بعروق ذهبية مع لوجو «مرجانة بحرية» المصمم على شكل سمكة داخل مساحة بيضاء ناصعة وتوزيع دائري متوازن لصور الأطباق.',
        outcome:
          'طباعة واجهة المحل الرئيسية بمقاس 2.5 × 3.5 متر بنجاح مع وضوح ممتاز للشعار والقائمة وأرقام خدمة التوصيل ليلاً ونهاراً.',
        role: 'مصمم شعارات ولافتات مطاعم ومطبوعات كبرى',
        tools: 'Adobe Illustrator · Photoshop · Retouching CMYK',
        deliverables: [
          'شعار تايبوجرافي مرسوم بشكل سمكة',
          'بانر واجهة عملاق 250 × 350 سم',
          'تجهيز صور الأطباق والرتوش الغذائية',
          'ملف PDF طباعي بمقياس 1:1',
        ],
        typographySpec: 'تايبوجرافي مرجانة بحرية + قائمة أطباق عالية التباين',
        gridSpec: '250 × 350 سم · واجهة عملاقة 2.5 × 3.5 م',
        palette: [
          { name: 'أزرق أعماق البحار', hex: '#063B59' },
          { name: 'فيروزي مرجاني', hex: '#0A6A80' },
          { name: 'ذهب بحري', hex: '#D4AF37' },
          { name: 'أبيض لؤلؤي', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/morgana_seafood_banner_preview.webp',
        imageAlt:
          'بانر واجهة مطعم مرجانة بحرية مقاس 2.5 في 3.5 متر باللون الأزرق البحري والذهب مع شعار السمكة وصور أطباق الأسماك',
        mockupUrl: 'assets/opt/morgana_seafood_banner_mockup.webp',
        mockupAlt:
          'موك أب واقعي لبنر واجهة مطعم مرجانة بحرية العملاق مثبتاً فوق مدخل المطعم المضاء بشارع حيوي في المساء',
        liveUrl: 'assets/aistudio/_____2.5_3.5________8c355255.pdf',
      },
      {
        id: 'orbital-exhibition-posters',
        indexNumber: '21',
        title: 'سلسلة بوسترات "النظام المداري"',
        subtitle: 'بوسترات معارض جرافيكية مطبوعة بحبر فضي وسيان',
        client: 'معارض التصميم والفنون البصرية',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        summary:
          'بوسترات جدارية كبيرة بتيبوجرافي سويسري جريء ورسوم مدارية هندسية مطبوعة على ورق ثقيل بلمسات سيان وفضي.',
        challenge:
          'تحويل مفاهيم المدارات الهندسية إلى بوسترات معارض ذات حضور بصري قوي يُقرأ من مسافة بعيدة.',
        solution:
          'تقسيم اللوحة عبر شبكة صارمة توازن بين العناوين الضخمة ومخططات الدوائر المدارية المتقاطعة.',
        outcome:
          'نموذج عرض رئيسي لبوسترات المعارض الفنية والفعاليات الثقافية والتقنية.',
        role: 'مصمم بوسترات وتيبوجرافي',
        tools: 'Adobe Illustrator · InDesign · Photoshop',
        deliverables: [
          'بوستر B1 جاهز للطباعة السلك سكرين',
          'رسومات فيكتور للخطوط المدارية',
          'نظام تيبوجرافي ثنائي اللغة',
          'معاينة عرض على الخرسانة',
        ],
        typographySpec: 'تيبوجرافي سويسري مكثف · شبكة 6 صفوف',
        gridSpec: '700 × 1000 مم · حبر سيان وفضي',
        palette: [
          { name: 'أسود مطفي', hex: '#0B0D12' },
          { name: 'سيان طباعي', hex: '#22D3EE' },
          { name: 'فضة أرشيفية', hex: '#E2E8F0' },
          { name: 'رمادي خرساني', hex: '#475569' },
        ],
        imageUrl: 'assets/opt/bento_poster_telemetry_1796497806194.webp',
        imageAlt: 'بوستر معرض جرافيكي مطبوع برسوم مدارية وخطوط عرض كبيرة',
      },
      {
        id: 'tactile-textile-print-suite',
        indexNumber: '22',
        title: 'هندسة النسيج والمطبوعات الملموسة',
        subtitle: 'برمجة تصميمات السجاد التناظرية وكتيبات المواصفات المعدنية',
        client: 'مصنع سندس للسجاد واستوديوهات إبداعية',
        year: '2025',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'tall',
        summary:
          'تحويل الزخارف الهندسية والكسورية الدقيقة إلى ملفات تشغيل لأنوال السجاد وكتيبات مواصفات مجلدة بالتيتانيوم.',
        challenge:
          'تحقيق توازن دقيق بين التعقيد الهندسي وقيود دقة الخيوط والألوان على ماكينات النسيج الصناعية.',
        solution:
          'فهرسة الألوان بدقة لنظام CAD للنسيج مع توثيق بصري عبر كتيبات محفورة بالليزر.',
        outcome:
          'استمرارية خطوط الإنتاج دون أخطاء برمجية مع رفع القيمة البصرية لعينات العملاء.',
        role: 'مصمم جرافيك ومبرمج تصميمات نسيج',
        tools: 'Adobe Photoshop · Illustrator · أنظمة CAD للنسيج',
        deliverables: [
          'ملفات تصميم سجاد جاهزة للأنوال',
          'كتيبات عينات محفورة بالليزر',
          'فهرسة الألوان الصناعية',
          'مواصفات تكرار النسيج',
        ],
        typographySpec: 'خطوط تقنية دقيقة · حفر ليزر',
        gridSpec: 'مصفوفة تكرار تناظرية 144 نقطة',
        palette: [
          { name: 'نسيج فحمي', hex: '#18181B' },
          { name: 'تيتانيوم مصقول', hex: '#94A3B8' },
          { name: 'ورق كربوني', hex: '#27272A' },
          { name: 'فضي ناصع', hex: '#F1F5F9' },
        ],
        imageUrl: 'assets/opt/bento_textile_geometry_1796497807770.webp',
        imageAlt: 'نسيج هندسي داكن داخل كتيب مواصفات بقطع معدنية ومقياس فيرنييه',
      },
      {
        id: 'editorial-catalog-monograph',
        indexNumber: '23',
        title: 'كتاب ومونوجراف العمارة الفضائية',
        subtitle: 'تنسيق صفحات الكتب والكتالوجات التحريرية',
        client: 'دور نشر ومؤسسات هندسية',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'wide',
        summary:
          'تصميم كتاب ومونوجراف بغلاف صلب يجمع بين الرسوم الهندسية المقطعية والصور المونوكروم بتنسيق InDesign احترافي.',
        challenge:
          'دمج الشروحات النصية الطويلة مع الرسوم التفصيلية والصور عالية التباين دون إرهاق عين القارئ.',
        solution:
          'بناء قوالب شبكة رئيسية من 12 وحدة مع تنقيح الصور بالأبيض والأسود وتجهيز ملفات PDF/X-1a.',
        outcome:
          'كتاب مطبوع متوازن جاهز لمطابع الأوفست بدقة عالية في الهوامش والفواصل.',
        role: 'مصمم نشر وتجهيز طباعي',
        tools: 'Adobe InDesign · Photoshop · Acrobat Pro',
        deliverables: [
          'قوالب شبكات تحريرية',
          'تنسيق صفحات مزدوجة ومخططات',
          'معالجة صور أحادية اللون',
          'ملفات جاهزة للأوفست',
        ],
        typographySpec: 'شبكة أسطر متوازنة · InDesign',
        gridSpec: '210 × 280 مم · 12 وحدة',
        palette: [
          { name: 'معدن مؤكسد', hex: '#1E293B' },
          { name: 'ورق عاجي', hex: '#F7F7F5' },
          { name: 'حبر داكن', hex: '#27272A' },
          { name: 'فضي محايد', hex: '#CBD5E1' },
        ],
        imageUrl: 'assets/opt/bento_editorial_monograph_1796497806527.webp',
        imageAlt: 'كتاب مفتوح يعرض تنسيق صفحات معمارية وفضائية على طاولة معدنية',
      },
      {
        id: 'product-packaging-artwork',
        indexNumber: '24',
        title: 'التغليف الفاخر واللافتات المضيئة',
        subtitle: 'عبوات الأكريليك المصنفر وخطوط القص واللافتات الضوئية',
        client: 'عملاء التجزئة والتقنية',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        summary:
          'تصميم علب تغليف صلبة بالأسود المطفي والأكريليك المحفور بالليزر مع لافتة إعلانية مضيئة مطابقة للهوية.',
        challenge:
          'توحيد تجربة التغليف الملموس مع حضور اللافتات المضيئة والأكريليك في نقاط البيع والمعارض.',
        solution:
          'رسم خطوط قص دقيقة في Illustrator مع مواصفات الحفر بالليزر وختم السيان المعدني وإضاءة LED.',
        outcome:
          'إطلاق خط تغليف ولافتات أكريليك مضيئة جاهزة للتنفيذ الصناعي والتجاري المباشر.',
        role: 'مصمم تغليف ولافتات إعلانية',
        tools: 'Adobe Illustrator · Photoshop · Acrobat Pro',
        deliverables: [
          'خطوط قص هندسية للعبوات',
          'تصميم الحفر بالليزر والأختام',
          'مخططات اللافتات المضيئة والأكريليك',
          'نماذج عرض واقعية',
        ],
        typographySpec: 'تسلسل تقني نظيف · جداول مواصفات',
        gridSpec: 'علب صلبة + لايت بوكس أكريليك',
        palette: [
          { name: 'أسود مطفي', hex: '#0F1115' },
          { name: 'سيان مضيء', hex: '#06B6D4' },
          { name: 'أكريليك مصنفر', hex: '#94A3B8' },
          { name: 'أبيض إضاءة', hex: '#E0F2FE' },
        ],
        imageUrl: 'assets/opt/bento_packaging_acrylic_1796497807285.webp',
        imageAlt: 'عبوة تغليف سوداء وأكريليك بجانب لافتة مضيئة بإضاءة سيان',
      },
      {
        id: 'baby-vit-pro-pharma-packaging',
        indexNumber: '25',
        title: 'عبوة دواء Baby vit Pro — التصميم والداي لاين وموك أب 3D',
        subtitle: 'تصميم علبة مكمل غذائي (10 مللي) ثنائية اللغة + عرض مجسم مغلق ثنائي الزوايا',
        client: 'النهار فارما للصناعات الدوائية · تصنيع أورجانكس',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم عبوة دوائية متكاملة لمكمل الأطفال الغذائي «بيبي فيت برو — Baby vit Pro (10 مللي)» شاملة خطوط القص والطي (Die-Line) وإخراج موك أب ثلاثي الأبعاد للعلبة وهي مغلقة من الواجهتين العربية والإنجليزية.',
        challenge:
          'تنظيم كافة المتطلبات الدوائية والرقابية (جدول القيم الغذائية، التحذيرات، طريقة الاستخدام، الباركود، وأرقام تسجيل هيئة سلامة الغذاء) داخل عبوة صغيرة مقاس 6.5 × 4 × 10 سم مع الحفاظ على طابع حنون يناسب منتجات الأطفال.',
        solution:
          'اعتماد هوية وردية هادئة بسحابات بيضاء ناعمة وصورة طفل دافئة، وتقسيم الأوجه الأربعة وغطاء الفتح بدقة طباعية 1:1 مع تحويل الداي لاين إلى موك أب مغلق يبرز الواقعية قبل الطباعة.',
        outcome:
          'ملف طباعة صناعي جاهز للتقطيع والطي (CMYK + خطوط الـ Die-Line) مع عرض تجاري مجسم يظهر الواجهة العربية والإنجليزية وجداول البيانات بوضوح تام.',
        role: 'مصمم تغليف دوائي وموك أب ثلاثي الأبعاد',
        tools: 'Adobe Illustrator · Photoshop · 3D Packaging Mockup',
        deliverables: [
          'تصميم عبوة دوائية ثنائية اللغة (عربي / إنجليزي)',
          'مخطط قص وطي Die-Line بمقاس 6.5 × 4 × 10 سم',
          'موك أب 3D واقعي للعلبة وهي مغلقة',
          'فصل الألوان والباركود وجدول Supplement Facts',
        ],
        typographySpec: 'تايبوجرافي دوائي واضح + خط طفولي دافئ',
        gridSpec: '6.5 × 4.0 × 10.0 سم · داي لاين 27 × 27 سم',
        palette: [
          { name: 'وردي ناعم', hex: '#D981A6' },
          { name: 'عنابي دوائي', hex: '#9E2A58' },
          { name: 'كحلي بيانات', hex: '#1E293B' },
          { name: 'أبيض سحابي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/baby_vit_pro_dieline_preview.webp',
        imageAlt:
          'مخطط الداي لاين المسطح الكامل لعبوة دواء Baby vit Pro بمقاس 27 × 27 سم يوضح خطوط القص والطي والواجهات العربية والإنجليزية',
        mockupUrl: 'assets/opt/baby_vit_pro_pharmacy_mockup.webp',
        mockupAlt:
          'موك أب 3D واقعي لعلب دواء Baby vit Pro وهي مغلقة بالواجهتين العربية والإنجليزية موضوعة على كونتر صيدلية رخامي',
        liveUrl: 'assets/aistudio/D3_box_10_bc5b608f.pdf',
      },
      {
        id: 'protrac-brochure-dark-edition',
        indexNumber: '26',
        title: 'بروشور PROTRAC Engineering — النسخة الصناعية الداكنة',
        subtitle: 'بروشور مطبوع بصفحتين (الواجهتان الداخلية والخارجية) لصيانة المعدات الثقيلة والضواغط',
        client: 'PROTRAC Engineering · مدينة نصر، القاهرة',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم بروشور تعريفي من صفحتين متقابلتين (A4 Landscape Spread) لشركة PROTRAC الهندسية بأسلوب صناعي فخم يجمع النحاسي المتوهج بالخلفية السوداء الحادة لإبراز قوة الخدمة الميدانية.',
        challenge:
          'تنظيم قائمة طويلة من خدمات الصيانة (المعدات الثقيلة، ضواغط الهواء، الهيدروليك، الأوناش الشوكية، والتوريدات العامة) ومميزات الشركة وتفاصيل التواصل دون تكدس بصري.',
        solution:
          'تخصيص الغلاف الأمامي لرسم ضاغط هواء صناعي بإضاءة نحاسية شعاعية، وتقسيم الصفحتين إلى أعمدة متوازنة بأيقونات تروس ذهبية ورسوم أوناش HYUNDAI وLONKING على خلفية سوداء عالية التباين.',
        outcome:
          'بروشور شركات جاهز للطباعة الأوفست يرسّخ هوية الشركة الصناعية في المعارض الهندسية واجتماعات المصانع.',
        role: 'مصمم مطبوعات تحريرية وهوية شركات',
        tools: 'Adobe Illustrator · Photoshop · Print Spread Grid',
        deliverables: [
          'بروشور صفحتين متقابلتين A4 (غلاف + محتوى داخلي)',
          'تجهيز ملف PDF طباعي عالي الدقة CMYK',
          'تنسيق أيقونات الخدمات والرسوم الصناعية',
          'إعداد بيانات التواصل والعنوان والشعار',
        ],
        typographySpec: 'عناوين ثقيلة عريضة + خطوط عرض نظيفة للبيانات',
        gridSpec: '29.7 × 21 سم (صفحتان متقابلتان × 2 = 4 لوحات)',
        palette: [
          { name: 'أسود صناعي', hex: '#09090B' },
          { name: 'نحاسي هندسي', hex: '#D97706' },
          { name: 'صدأ متوهج', hex: '#9A3412' },
          { name: 'أبيض تقني', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/protrac_brochure_dark_spread.webp',
        imageAlt:
          'صفحتا بروشور شركة PROTRAC Engineering النسخة الداكنة النحاسية لعرض خدمات المعدات الثقيلة وضواغط الهواء والأوناش',
        mockupUrl: 'assets/opt/protrac_brochure_dark_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد بزاوية منظورية لبروشور PROTRAC النسخة الداكنة مفتوحاً ومطوياً فوق مكتب أردوازي داكن يُظهر الغلاف والصفحات الداخلية',
        liveUrl: 'assets/aistudio/broch______6d592288.pdf',
      },
      {
        id: 'protrac-brochure-light-edition',
        indexNumber: '27',
        title: 'بروشور PROTRAC Engineering — النسخة الفاتحة التحريرية',
        subtitle: 'معالجة بصرية بديلة بخلفية بيضاء وصورة موقع عمل غروب الشمس لإبراز القراءة السريعة',
        client: 'PROTRAC Engineering · مدينة نصر، القاهرة',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'نسخة تحريرية فاتحة من بروشور شركة PROTRAC الهندسية (صفحتان A4 أفقيتان) تمنح العميل خياراً ناصع البياض موفراً للأحبار وعالي الوضوح للاجتماعات المكتبية والعروض الرسمية.',
        challenge:
          'تقديم نفس المحتوى الهندسي والمعدات الثقيلة بطابع مشرق ونظيف يحافظ على روح العلامة دون الاعتماد على المساحات السوداء الكاملة.',
        solution:
          'دمج لقطة فوتوغرافية لحفارات ومعدات في موقع إنشاء وقت الغروب بتدرج ناعم إلى الأبيض النقي مع إطار كهرماني جانبي وونش شوكي أحمر بارز في الصفحة الثانية.',
        outcome:
          'توفير بديلين متكاملين للعميل (النسخة الداكنة الفخمة والنسخة الفاتحة التحريرية) بنفس الهوية والأرقام الدقيقة.',
        role: 'مصمم مطبوعات وبروشورات شركات',
        tools: 'Adobe Illustrator · Photoshop · Editorial Layout',
        deliverables: [
          'بروشور صفحتين كاملتين بخلفية بيضاء نظيفة',
          'معالجة ودمج صور مواقع الإنشاء والأوناش',
          'نسخة PDF جاهزة للطباعة التجارية والسريعة',
          'اتساق كامل مع شعار التروس الأصلي للشركة',
        ],
        typographySpec: 'أسود كربوني ثقيل على خلفية بيضاء ناصعة',
        gridSpec: '29.7 × 21 سم (صفحتان A4 Landscape)',
        palette: [
          { name: 'أبيض تحريري', hex: '#FFFFFF' },
          { name: 'أصفر صناعي', hex: '#F59E0B' },
          { name: 'أحمر معدات', hex: '#DC2626' },
          { name: 'أسود حبر', hex: '#111827' },
        ],
        imageUrl: 'assets/opt/protrac_brochure_light_spread.webp',
        imageAlt:
          'صفحتا بروشور شركة PROTRAC Engineering النسخة البيضاء الفاتحة مع صورة حفارات غروب الشمس وونش شوكي أحمر',
        mockupUrl: 'assets/opt/protrac_brochure_light_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لبروشور PROTRAC النسخة الفاتحة مفتوحاً ومطوياً فوق مكتب خشب بلوط طبيعي يُظهر الغلاف والداخل معاً',
        liveUrl: 'assets/aistudio/broch______618859be.pdf',
      },
      {
        id: 'red-sea-medical-brochure',
        indexNumber: '28',
        title: 'بروشور شركة البحر الأحمر — توريد وصيانة الأجهزة الطبية',
        subtitle: 'بروشور وكتالوج أجهزة غرف العمليات والعناية المركزة بصفحتين متكاملتين',
        client: 'شركة البحر الأحمر لتوريد وصيانة الأجهزة الطبية · العاشر من رمضان',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بروشور طبي متكامل من صفحتين أفقيتين لشركة البحر الأحمر يضم ملف المستشفيات المتعاقدة و16 علامة طبية عالمية، مع فهرس مصنف لأجهزة غرف العمليات والحضانات والمناظير.',
        challenge:
          'عرض عدد ضخم من شعارات المستشفيات الكبرى والشركات العالمية وأكثر من 40 جهازاً طبياً مصنفاً داخل بروشور مطوي بسلاسة دون ازدحام أو صعوبة قراءة.',
        solution:
          'بناء موجة طبية زرقاء داكنة وسماوية تربط الصفحتين بانسيابية، مع تقسيم كتالوج الأجهزة إلى 10 كبسولات مصنفة (Orthopedic, Open Heart, NICU, Ventilators, Ultrasound) وإطار منظم للشركاء.',
        outcome:
          'كتيب مبيعات رسمي موثوق تستخدمه الشركة في مناقصات المستشفيات والمعارض الطبية الكبرى.',
        role: 'مصمم كتالوجات وبروشورات طبية',
        tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'غلاف خارجي بصورة غرفة عمليات وشعار البحر الأحمر',
          'شبكة شعارات المستشفيات و16 ماركة طبية عالمية',
          'فهرس أجهزة طبية من 10 أقسام مصورة',
          'ملف طباعة A4 Landscape PDF جاهز للتنفيذ',
        ],
        typographySpec: 'عربي حديث نظيف + English Technical Sans',
        gridSpec: '29.7 × 21 سم (كتالوج مزدوج 10 أقسام طبية)',
        palette: [
          { name: 'كحلي طبي', hex: '#0F3D6E' },
          { name: 'أزرق سماوي', hex: '#28A8DF' },
          { name: 'أبيض معقم', hex: '#FFFFFF' },
          { name: 'رمادي تقني', hex: '#334155' },
        ],
        imageUrl: 'assets/opt/red_sea_medical_brochure_spread.webp',
        imageAlt:
          'صفحتا بروشور شركة البحر الأحمر لتوريد وصيانة الأجهزة الطبية شامل شعارات المستشفيات و10 أقسام للأجهزة الطبية',
        mockupUrl: 'assets/opt/red_sea_medical_brochure_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لبروشور شركة البحر الأحمر الطبية معروضاً بصورة مطوية ومفتوحة فوق سطح معماري فاتح يُظهر الغلاف والكتالوج الداخلي',
        liveUrl: 'assets/aistudio/___________________93286e6c.pdf',
      },
      {
        id: 'ucan-academy-brochure',
        indexNumber: '29',
        title: 'بروشور أكاديمية UCAN وUCMAS — كتالوج المسارات التعليمية',
        subtitle: 'بروشور تعليمي من صفحتين بتبويب أشرطة ملونة وأكواد QR لكل مسار تدريبي',
        client: 'U CAN Academy / UCMAS Egypt · العاشر من رمضان',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بروشور تعريفي مزدوج الصفحات (A4 Portrait Spread) لأكاديمية UCAN فرع العاشر من رمضان يعرض 11 مساراً تعليمياً للأطفال والناشئين من UCMAS واللغات حتى الروبوتكس والذكاء الاصطناعي مع خريطة QR تفاعلية للتسجيل السريع.',
        challenge:
          'ترتيب محتوى كثيف ومتنوع الفئات العمرية (4–16 سنة) يجمع الحساب الذهني، الإنجليزية CEFR، الفرنسية، STEAM، الليجو، الأردوينو، البرمجة، العلوم، الرسم، والتخاطب دون تشتيت أولياء الأمور.',
        solution:
          'تقسيم الواجهة الأولى إلى أشرطة مائلة مرمزة بالألوان (ماجنتا للغات والحساب الذهني، أزرق للتقنية والروبوتكس، ومرجاني للعلوم والمهارات والمخيم الصيفي)، مع تخصيص الصفحة الثانية لبطاقات QR موحدة والخط الساخن 16145.',
        outcome:
          'مطبوعة ترويجية جاذبة للعائلات في المعارض المدرسية والحملات الميدانية تتيح لأولياء الأمور مسح كود كل برنامج فوراً.',
        role: 'مصمم مطبوعات تعليمية وبروشورات',
        tools: 'Adobe Illustrator · Photoshop · Print Spread Layout',
        deliverables: [
          'بروشور صفحتين A4 عموديتين جاهز للطباعة',
          'ترميز لوني وأيقونات لـ 11 مساراً تعليمياً',
          'تصميم 7 بطاقات QR تفاعلية والغلاف الخلفي',
          'تصدير ملف PDF طباعي عالي الدقة CMYK',
        ],
        typographySpec: 'عربي مستدير ودود للأطفال + خطوط إنجليزية تعليمية واضحة',
        gridSpec: '21 × 29.7 سم (صفحتان عموديتان · 11 مساراً + QR)',
        palette: [
          { name: 'ماجنتا UCAN', hex: '#C83E6B' },
          { name: 'أزرق روبوتكس', hex: '#4B729E' },
          { name: 'مرجاني STEAM', hex: '#E76F51' },
          { name: 'أبيض ورق ناصع', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/ucan_academy_brochure_spread.webp',
        imageAlt:
          'صفحتا بروشور أكاديمية UCAN وUCMAS فرع العاشر من رمضان شامل البرامج التعليمية وبطاقات QR والخط الساخن 16145',
        mockupUrl: 'assets/opt/ucan_academy_brochure_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لبروشور أكاديمية UCAN مفتوحاً ومستنداً بزاوية منظورية على طاولة خشبية دافئة يُظهر الواجهتين وخريطة QR',
        liveUrl: 'assets/aistudio/UCAN_1535d2dd.pdf',
      },
      {
        id: 'electric-fast-brochure',
        indexNumber: '30',
        title: 'بروشور شركة Electric Fast — أنظمة الكهرباء والتيار الخفيف',
        subtitle: 'ملف تعريفي هندسي من صفحتين للمشروعات الصناعية والحكومية والجهد المنخفض',
        client: 'Electric Fast Engineering · العاشر من رمضان والجيزة',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بروشور شركات ثنائي الصفحات (A4 Portrait Spread) لشركة إلكتريك فاست لتوريد وتركيب أنظمة الكهرباء والتيار الخفيف، يستعرض الهيكل الخدمي، القطاعات المخدومة، سجل المشروعات الحكومية والصناعية الكبرى، وبيانات القيد التجاري.',
        challenge:
          'تقديم سجل أعمال هندسي تقيل (مجمع الكليات العسكرية، بتروجيت، سوميتومو، المنيري، صن كيميكال) وشركاء النجاح وشروط الجودة والسلامة في صفحتين منظمتين تبنيان الثقة الفورية لدى مديري المشروعات.',
        solution:
          'افتتاحية فوتوغرافية بمهندس كهرباء أمام لوحة التوزيع مع شارة العلامة التجارية وشريط ركائز الجودة الخمس، تليها أعمدة مقارنة لأعمال الكهرباء والتيار الخفيف ثم خريطة زمنية رأسية تفصل مشروعات القطاع الحكومي عن الصناعي.',
        outcome:
          'بروشور رسمي موثق بالسجل التجاري والبطاقة الضريبية يُعتمد في التقديم للمناقصات الهندسية وتعاقدات المصانع.',
        role: 'مصمم ملفات شركات ومطبوعات هندسية',
        tools: 'Adobe Illustrator · Photoshop · Corporate Print Grid',
        deliverables: [
          'غلاف مهندس لوحات التوزيع وشريط الركائز الخمس',
          'هيكل ثنائي للخدمات الكهربائية والتيار الخفيف',
          'عرض سجل مشروعات بتروجيت وسوميتومو وشركاء النجاح',
          'إخراج PDF طباعي A4 جاهز للتوزيع الرسمي',
        ],
        typographySpec: 'عناوين كحلية هندسية جريئة + تفاصيل برتقالية تحذيرية',
        gridSpec: '21 × 29.7 سم (صفحتان متقابلتان · قطاعان رئيسيان)',
        palette: [
          { name: 'كحلي صناعي', hex: '#13263E' },
          { name: 'برتقالي أمان', hex: '#E86320' },
          { name: 'أزرق تيار', hex: '#0EA5E9' },
          { name: 'أبيض تقني', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/electric_fast_brochure_spread.webp',
        imageAlt:
          'صفحتا بروشور شركة إلكتريك فاست الهندسية لأعمال الكهرباء والتيار الخفيف وسجل المشروعات الحكومية والصناعية',
        mockupUrl: 'assets/opt/electric_fast_brochure_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لبروشور Electric Fast الهندسي في عرض منظوري مائل على سطح خرساني داكن يبرز الغلاف وجداول المشروعات',
        liveUrl: 'assets/aistudio/______________9661c80d.pdf',
      },
      {
        id: 'requir-med-brochure',
        indexNumber: '31',
        title: 'بروشور ريكوير ميد Requir Med — كارت الرعاية الطبية ثلاثي الطي',
        subtitle: 'دليل شبكات المستشفيات والمعامل والصيدليات بالعاشر من رمضان في 6 لوحات',
        client: 'Requir Med Healthcare Card · مول الحجاز الدولي',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بروشور ثلاثي الطي من صفحتين أفقيتين (A4 Landscape Tri-fold × 2) لبطاقة الخصومات الطبية العائلية Requir Med، يعرض نسب الخصم حتى 50% عبر 7 مستشفيات كبرى، 10 عيادات متخصصة، 9 معامل تحاليل، و10 صيدليات.',
        challenge:
          'تنسيق 36 جهة طبية متعاقدة بأسمائها وعناوينها ونسب الخصم المزدوجة (الكشف/العمليات/التحاليل/الأدوية) إضافة إلى نموذج البطاقة العائلية وكود QR دون أي صعوبة في القراءة عند الطي.',
        solution:
          'تخصيص الواجهة الخارجية للغلاف العائلي ونموذج الكارت (SN: RM-0000) وجدول المستشفيات السبع وبيانات التواصل، وتنظيم الوجه الداخلي في 3 أعمدة طولية مرمزة بألوان كحلية وسماوية مع خطوط فصل دقيقة.',
        outcome:
          'دليل ميداني متكامل سهل الحمل والتصفح عزز اشتراكات البطاقة العائلية في مدينة العاشر من رمضان.',
        role: 'مصمم مطبوعات طبية وأدلة معلوماتية',
        tools: 'Adobe Illustrator · Photoshop · Tri-fold Prepress',
        deliverables: [
          'تخطيط ثلاثي الطي 6 لوحات (غلاف + جداول + فهرس داخلي)',
          'تصميم نموذج بطاقة العضوية العائلية والهوية البصرية',
          'جدولة 36 مستشفى ومركزاً ومعمل تحاليل وصيدلية',
          'ملف A4 Landscape PDF جاهز للطي والطباعة الأوفست',
        ],
        typographySpec: 'عربي حديث مضغوط لجداول الخصومات عالية الكثافة',
        gridSpec: '29.7 × 21 سم (ثلاثي الطي · 6 لوحات · 36 جهة طبية)',
        palette: [
          { name: 'كحلي طبي', hex: '#162C4E' },
          { name: 'أزرق سماوي هادئ', hex: '#DCEEFF' },
          { name: 'قرمزي قلب الرعاية', hex: '#E11D48' },
          { name: 'أبيض سريري', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/requir_med_brochure_spread.webp',
        imageAlt:
          'صفحتا بروشور ريكوير ميد ثلاثي الطي لكارت الرعاية الصحية شامل جدول المستشفيات وفهرس المراكز والمعامل والصيدليات',
        mockupUrl: 'assets/opt/requir_med_brochure_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لبروشور Requir Med ثلاثي الطي بزاوية منظورية تُظهر الغلاف الخارجي المطوي واللوحات الثلاث الداخلية معاً',
        liveUrl: 'assets/aistudio/_________________a715ebd2.pdf',
      },
      {
        id: 'algawda-transport-business-card',
        indexNumber: '32',
        title: 'كارت شركة الجودة للنقل ALGAWDA — وجه وظهر وموك أب 3D',
        subtitle: 'تصميم بطاقة أعمال تنفيذية لخدمات النقل والشحن (منذ 1984) بباركود QR وشعار النسر',
        client: 'ALGAWDA Transportation Services · د. أحمد عبد الحميد العطاء',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم كارت بيزنس شخصي مزدوج الوجهين لرئيس مجلس الإدارة والعضو المنتدب لشركة الجودة لخدمات النقل (ALGAWDA Since 1984)، يجمع شعار النسر القرمزي بالرمز الحرفي G وباركود QR ملوّن وتنسيق بيانات المقر الإداري بالعاشر من رمضان.',
        challenge:
          'إبراز هيبة علامة تجارية راسخة منذ عام 1984 مع فصل البيانات الشخصية للرئيس التنفيذي (د. أحمد عبد الحميد العطاء) في وجه، وبيانات المركز الرئيسي والخطوط الساخنة وكود المسح السريع في الوجه المقابل دون ازدحام.',
        solution:
          'تخصيص الوجه الأول لرأس النسر القرمزي الكبير المتماهي مع اليمين وتيبوجرافي نظيف للبيانات الشخصية، وبناء شبكة متزنة باللون الكحلي الداكن والأحمر في الوجه الثاني تفصل العنوان، الهواتف، حسابات السوشيال، وباركود QR مطبوع بدقة CMYK.',
        outcome:
          'بطاقة أعمال مؤسسية جاهزة لطباعة الأوفست على ورق 400 جم مع موك أب ثلاثي الأبعاد على سطح أردواز داكن ومعدن مصقول يعكس طابع قطاع النقل واللوجستيات.',
        role: 'مصمم هوية بصرية ومطبوعات تجارية',
        tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'تصميم كارت بيزنس ثنائي الوجهين 9 × 5.5 سم',
          'رسم وتطبيق شعار النسر وحرف G وأكواد QR الملونة',
          'إخراج ملف طباعة أوفست PDF بصفحتين',
          'موك أب 3D استوديو على خلفية أردواز ومعدن',
        ],
        typographySpec: 'عربي هندسي نظيف + عرض لاتيني متباين',
        gridSpec: '90 × 55 مم · وجه وظهر CMYK · منذ 1984',
        palette: [
          { name: 'أحمر الجودة', hex: '#C41E28' },
          { name: 'كحلي ليلي', hex: '#1D2537' },
          { name: 'أردوازي داكن', hex: '#4B5563' },
          { name: 'ورق كوشيه أبيض', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/algawda_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت شركة الجودة للنقل ALGAWDA مع بيانات د. أحمد العطاء وباركود QR ومقر العاشر من رمضان',
        mockupUrl: 'assets/opt/algawda_card_mockup.webp',
        mockupAlt:
          'موك أب 3D واقعي لكارت الجودة للنقل ALGAWDA يعرض الوجه والظهر فوق سطح أردواز ومعدن مصقول يعكس قطاع اللوجستيات',
        liveUrl: 'assets/aistudio/Algawda_ae1510a1.pdf',
      },
      {
        id: 'wall-street-egypt-business-card',
        indexNumber: '33',
        title: 'كارت أشرف جمال — شركة Wall Street Egypt للشحن البحري',
        subtitle: 'تصميم بطاقة أعمال للمدير العام بشعار المرساة البحرية WSE 2021',
        client: 'Wall Street Egypt Freight Forwarder Co. · الإسكندرية',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال ثنائية الوجهين للأستاذ أشرف جمال الحداد (المدير العام لشركة Wall Street Egypt Freight Forwarder Co.) بفرع الجمرك القديم بالإسكندرية، مبنية على أقواس فرشاة باللونين الأزرق البحري والكهرماني مع شعار المرساة والحبل.',
        challenge:
          'الجمع بين الطابع البحري الكلاسيكي لوكلاء الشحن بميناء الإسكندرية وخطوط تيبوجرافي أنيقة وسهلة القراءة لخمسة خطوط تواصل وعنوان تفصيلي.',
        solution:
          'تصميم قوس فرشاة حيوي يقسم الواجهة الأولى بين الاسم والمسمى الوظيفي يساراً وأيقونات الاتصال المرتبة يميناً، مع توسيط شعار المرساة الدائري (WSE 2021) بين قوسين متقابلين في الظهر.',
        outcome:
          'كارت تعريفي متكامل لخدمات الشحن والتخليص الجمركي، معروض بموك أب خشب بلوط دافئ وحجر جيري إلى جانب لوحة الوجه والظهر المسطحة.',
        role: 'مصمم جرافيك ومطبوعات شركات',
        tools: 'Adobe Illustrator · Photoshop · CMYK Print PDF',
        deliverables: [
          'تصميم كارت بيزنس ثنائي الوجهين 9 × 5.5 سم',
          'تنسيق شعار المرساة WSE 2021 والأقواس الهندسية',
          'أيقونات تواصل مخصصة وتجهيز PDF أوفست',
          'موك أب 3D على مكتب خشب بلوط وحجر إسكندري',
        ],
        typographySpec: 'سيريف كلاسيكي متدرج + تيبوجرافي مائل متوازن',
        gridSpec: '90 × 55 مم · وجه وظهر CMYK · WSE 2021',
        palette: [
          { name: 'أزرق بحري', hex: '#1F4E78' },
          { name: 'كهرماني دافئ', hex: '#E59C47' },
          { name: 'كحلي الشعار', hex: '#1C2434' },
          { name: 'ورق أبيض نقي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/wallstreet_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت أشرف جمال الحداد مدير عام شركة Wall Street Egypt للشحن البحري وشعار المرساة',
        mockupUrl: 'assets/opt/wallstreet_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت Wall Street Egypt يعرض الوجه والظهر فوق سطح خشب البلوط والحجر الجيري بإضاءة طبيعية',
        liveUrl: 'assets/aistudio/Ashraf_Gamal_ff0af105.pdf',
      },
      {
        id: 'bahayatex-carpet-business-card',
        indexNumber: '34',
        title: 'كارت مصنع بهايا تكس BAHAYATEX — صناعة السجاد والموكيت',
        subtitle: 'تصميم ثنائي اللغة لفرعي سوريا (حلب) ومصر (العاشر من رمضان)',
        client: 'شركة بهايا تكس لصناعة السجاد والموكيت',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال صناعية وتجارية مزدوجة الوجهين لمصنع بهايا تكس (BAHAYATEX) لصناعة السجاد والموكيت، توثق خطوط التواصل وعناوين الفرعين في المدينة الصناعية الشيخ النجار بحلب والعاشر من رمضان بمصر في الوجه العربي، وتبرز لفائف السجاد المنسوج في الوجه الإنجليزي.',
        challenge:
          'تنظيم عنوانين دوليين، أربعة أرقام هواتف، بريد إلكتروني، موقع إلكتروني، وأعلام الدولتين في مساحة كارت قياسية مع الحفاظ على جاذبية المنتج النسيجي في الخلفية.',
        solution:
          'تقسيم الوجه العربي إلى عمودين متوازيين يفصل بينهما شريط كحلي رأسي مع قوس برتقالي ديناميكي أسفل الكارت، بينما يتألق الوجه الثاني بخلفية زرقاء ملكية ولفائف سجاد ثلاثية الأبعاد وإطار شعار BAHAYATEX الواضح.',
        outcome:
          'كارت أعمال رسمي معتمد للمعارض الصناعية والتجارية بين مصر وسوريا، يظهر في الموك أب فوق طاولة حجر ترافرتين مع عينة نسيج صوفي كحلي.',
        role: 'مصمم هوية صناعية وطباعة تجارية',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت ثنائي اللغة 9 × 5.5 سم (سوريا ومصر)',
          'تنسيق أعلام الدول وأيقونات العناوين والهواتف',
          'دمج بصري للفائف السجاد مع الغلاف الأزرق الملكي',
          'موك أب 3D على حجر ترافرتين مع خامة نسيج',
        ],
        typographySpec: 'عربي صناعي عريض + Sans هندسي واضح',
        gridSpec: '90 × 55 مم · فرع سوريا + فرع مصر · CMYK',
        palette: [
          { name: 'أزرق نسيج ملكي', hex: '#183482' },
          { name: 'برتقالي سطوع', hex: '#F38B15' },
          { name: 'أحمر الأعلام', hex: '#D9222A' },
          { name: 'أبيض صافي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/bahayatex_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت بهايا تكس للسجاد والموكيت شامل بيانات فرعي حلب والعاشر من رمضان ولفائف السجاد',
        mockupUrl: 'assets/opt/bahayatex_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت بهايا تكس يعرض الوجهين العربي والإنجليزي فوق طاولة ترافرتين مع قماش صوفي كحلي في الاستوديو',
        liveUrl: 'assets/aistudio/BAHAY_TEX_ee0bc2c2.pdf',
      },
      {
        id: 'elsewedy-cables-business-card',
        indexNumber: '35',
        title: 'كارت السويدي للكابلات ELSEWEDY CABLES — عصام صالح منصور',
        subtitle: 'بطاقة أعمال تنفيذية لقسم المشتريات المحلية بمدينة العاشر من رمضان',
        client: 'شركة السويدي للكابلات · السويدي إلكتريك',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال مؤسسية مزدوجة الوجهين لقطاع المشتريات المحلية بشركة السويدي للكابلات، تجمع بين الوضوح الهندسي والانضباط الشبكي لشعار Elsewedy Cables وبيانات التواصل المباشرة مع مصنع المنطقة الصناعية A3 بالعاشر من رمضان، وظهر بسيط يبرز الموقع الرسمي ورمز QR.',
        challenge:
          'توظيف المساحة البيضاء الواسعة للوجه الأمامي بما يحقق أقصى تباين لقراءة الأرقام والفاكس وعنوان المصنع دون أي تشويش بصري، مع ربط الوجهين عبر الشريط الرمادي والأحمر المميز.',
        solution:
          'تقسيم الواجهة إلى عمودين متوازنين: شعار السويدي للكابلات على اليسار يقابله الاسم والمنصب وتفاصيل الاتصال على اليمين فوق الشريط الخطي الثنائي، بينما يمتد الشريط نفسه إلى ظهر الكارت مع الموقع الإلكتروني وباركود المسح الفوري.',
        outcome:
          'كارت أعمال تنفيذي نظيف ومعتمد للتعاملات الصناعية وسلاسل الإمداد، معروض في موك أب 3D فوق لوح بازلت داكن بتطعيم نحاسي يليق بقطاع الكابلات والطاقة.',
        role: 'مصمم هوية مؤسسية ومطبوعات',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت وجهين قياس 9 × 5.5 سم',
          'تنسيق الشبكة الخطية وبيانات المشتريات والمصنع',
          'إعداد باركود الموقع الرسمي على الوجه الخلفي',
          'موك أب 3D على رخام بازلت داكن مع تفصيلة نحاسية',
        ],
        typographySpec: 'Swiss Sans هندسي عالي الوضوح',
        gridSpec: '90 × 55 مم · CMYK Offset · 350gsm',
        palette: [
          { name: 'أحمر السويدي', hex: '#C82333' },
          { name: 'فحمي صناعي', hex: '#231F20' },
          { name: 'فضي معدني', hex: '#A6A8AB' },
          { name: 'أبيض مطفي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/elsewedyelectric_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت السويدي للكابلات متضمناً بيانات عصام صالح منصور وباركود الموقع الإلكتروني',
        mockupUrl: 'assets/opt/elsewedyelectric_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت السويدي للكابلات يعرض الوجهين على سطح بازلت داكن بتطعيم نحاسي في إضاءة استوديو احترافية',
        liveUrl: 'assets/aistudio/elsewedyelectric_7ad2c475.pdf',
      },
      {
        id: 'kandil-egypt-business-card',
        indexNumber: '36',
        title: 'كارت قنديل مصر KANDIL EGYPT — الأعمال الصناعية والهندسية',
        subtitle: 'تصميم جريء بوجه أمامي وظيفي وظهر قرمزي كامل بعلامة المونوجرام',
        client: 'شركة قنديل مصر للأعمال الصناعية والهندسية',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال مزدوجة الوجهين لممثلي المبيعات في شركة قنديل مصر للأعمال الصناعية والهندسية بالمنطقة الصناعية الثالثة بالعاشر من رمضان، تجمع بين واجهة بيضاء منظمة تضم رمز QR وعنوان البلوك الهندسي، وظهر قرمزي مشبع يرسخ حضور العلامة.',
        challenge:
          'الجمع بين الوضوح السريع لبيانات المبيعات والموقع الصناعي في الوجه الأول، مع قوة التذكر البصري للون الأحمر الصناعي المميز للشركة في الوجه الخلفي.',
        solution:
          'تصميم وجه أمامي بشبكة دقيقة تفصل الهوية الهندسية والخط القرمزي العلوي عن بيانات الممثل التجاري وباركود الموقع، مقابل ظهر مغمور بالكامل بلون قنديل الأحمر مع المونوجرام الأبيض والخط الفاصل السفلي.',
        outcome:
          'كارت أعمال صناعي عالي التباين يعكس ثقة المنشأة الهندسية، معروض في موك أب 3D فوق سطح خرسانة معمارية رمادية بإضاءة استوديو حادة.',
        role: 'مصمم هوية صناعية ومطبوعات',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت مبيعات 9 × 5.5 سم وجهين',
          'بناء التوازن بين الوجه الأبيض والظهر القرمزي الكامل',
          'تنسيق باركود المبيعات وبيانات المنطقة الصناعية الثالثة',
          'موك أب 3D فوق خرسانة معمارية داكنة',
        ],
        typographySpec: 'Display هندسي صلب + Sans نظيف',
        gridSpec: '90 × 55 مم · طباعة تغطية كاملة · CMYK',
        palette: [
          { name: 'قرمزي قنديل', hex: '#ED1C24' },
          { name: 'أسود هندسي', hex: '#231F20' },
          { name: 'رمادي فولاذي', hex: '#6B7280' },
          { name: 'أبيض صافي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/kandil_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت قنديل مصر يظهر بيانات المبيعات إسلام محمد والظهر القرمزي بالشعار الأبيض',
        mockupUrl: 'assets/opt/kandil_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت قنديل مصر يبرز الوجه الأبيض والظهر القرمزي على لوح خرسانة معمارية رمادية',
        liveUrl: 'assets/aistudio/Kandil-_Islam_Mohamed_b758ccd9.pdf',
      },
      {
        id: 'mac-carpet-business-card',
        indexNumber: '37',
        title: 'كارت شركة ماك MAC Carpet — معرض المدينة (النساجون الشرقيون)',
        subtitle: 'بطاقة معرض العاشر من رمضان بالموجة ثلاثية الألوان وباركود فيسبوك',
        client: 'شركة ماك للسجاد (عضو مجموعة النساجون الشرقيون) — معرض المدينة',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال لفرع معرض المدينة التابع لشركة ماك (عضو مجموعة النساجون الشرقيون) في مركز الحي الأول بالعاشر من رمضان، تستلهم ديناميكية شعار ماك رباعي الألوان عبر موجة انسيابية زرقاء وحمراء وصفراء في الوجهين مع باركود مباشر لصفحة فيسبوك.',
        challenge:
          'تقديم اسم المعرض وعنوان المركز التجاري وأرقام خدمة العملاء بوضوح فوري للعملاء الأفراد وتجار الموكيت مع الحفاظ على هوية مجموعة النساجون الشرقيون الحيوية.',
        solution:
          'توظيف موجة جانبية منحنية على يسار الوجه الأمامي تمنح الكتلة النصية العربية مساحة مريحة ومتمركزة أسفل شعار MAC ماك، بينما يستكمل الوجه الخلفي الموجة أسفل باركود فيسبوك يتوسطه شعار المنصة.',
        outcome:
          'بطاقة تواصل مبهجة وواضحة جاهزة لتسليمها لعملاء المعرض وتوجيههم الرقمي عبر المسح المباشر، مخرجة في موك أب 3D على طاولة خشب بلوط دافئة.',
        role: 'مصمم هوية تجارية ومطبوعات معارض',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت معرض وجهين 9 × 5.5 سم',
          'ابتكار الموجة المنحنية المتصلة بهوية ماك',
          'دمج باركود فيسبوك وسط التصميم الخلفي',
          'موك أب 3D على طاولة عرض خشب بلوط فاتح',
        ],
        typographySpec: 'عربي إعلاني عريض واضح + شعار MAC ثنائي اللغة',
        gridSpec: '90 × 55 مم · ألوان المجموعة الأربعة · CMYK',
        palette: [
          { name: 'كحلي ماك الملكي', hex: '#004B87' },
          { name: 'أحمر سيجنال', hex: '#E31E24' },
          { name: 'أصفر المعرض', hex: '#F8D210' },
          { name: 'أخضر المروج', hex: '#007A3D' },
        ],
        imageUrl: 'assets/opt/mac_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت شركة ماك معرض المدينة مع بيانات العاشر من رمضان وباركود صفحة فيسبوك',
        mockupUrl: 'assets/opt/mac_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت شركة ماك معرض المدينة يعرض الوجهين على طاولة عرض خشب بلوط دافئة في الاستوديو',
        liveUrl: 'assets/aistudio/Mac_card_90d5d7f4.pdf',
      },
      {
        id: 'pure-cosmetics-business-card',
        indexNumber: '38',
        title: 'كارت بيور مصر PURE — مستحضرات التجميل الطبيعية',
        subtitle: 'تصميم أوريغامي هندسي لمدير المشتريات — محمد الشافعي',
        client: 'شركة بيور مصر لمستحضرات التجميل (PURE Nature’s Purity)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال عصرية مزدوجة الوجهين لشركة بيور مصر لمستحضرات التجميل (PURE — Nature’s Purity)، تعتمد على طيّات ورقية هندسية خضراء متدرجة تفصل بين الكتلة البيضاء النظيفة الحاملة للشعار واللوحة الداكنة الحاملة لبيانات مدير المشتريات.',
        challenge:
          'عكس نقاء المنتجات الطبيعية مع الحفاظ على الطابع الجاد والاحترافي لبطاقة مدير المشتريات في المفاوضات التجارية مع الموردين.',
        solution:
          'ابتكار فاصل مائل متعدد الطبقات بدرجات الأخضر الحيوي مع ظل ناعم يعطي عمقاً ثلاثي الأبعاد للوجهين، حيث تتبادل الكتلة البيضاء والداكنة مواقعها بين الأمام والخلف في اتزان بصري متكامل.',
        outcome:
          'بطاقة أعمال ملموسة عالية التباين تبرز هوية مستحضرات التجميل الطبيعية، مخرجة في موك أب 3D فوق سطح رخام كارارا أبيض مع عارضة حجرية زيتية.',
        role: 'مصمم هوية بصرية ومطبوعات',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت وجهين قياس 9 × 5.5 سم',
          'تدرجات طيّة هندسية خضراء بعمق ضوئي ناعم',
          'تنسيق بيانات مدير المشتريات وأيقونات التواصل البيضاء',
          'موك أب 3D فوق لوح رخام كارارا أبيض مطفي',
        ],
        typographySpec: 'Sans حديث ثنائي الوزن + شعار PURE الإيطالي',
        gridSpec: '90 × 55 مم · قص قطري متناظر · CMYK',
        palette: [
          { name: 'أخضر نقاء زمردي', hex: '#2D9B45' },
          { name: 'أخضر ورقي مشرق', hex: '#49A942' },
          { name: 'فحمي مطفي', hex: '#1C1E1F' },
          { name: 'أبيض رخامي', hex: '#F5F6F7' },
        ],
        imageUrl: 'assets/opt/pure_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت بيور مصر لمستحضرات التجميل شاملاً بيانات محمد الشافعي والطيّات الخضراء الهندسية',
        mockupUrl: 'assets/opt/pure_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت بيور مصر PURE يعرض الوجهين على سطح رخام كارارا أبيض في إضاءة استوديو ناعمة',
        liveUrl: 'assets/aistudio/Pure_card_75756e1e.pdf',
      },
      {
        id: 'sn-hire-hr-business-card',
        indexNumber: '39',
        title: 'كارت إس إن هاير SN HIRE — حلول التوظيف والموارد البشرية',
        subtitle: 'تصميم مينيمالي أحادي اللون للشريك المؤسس — نيفين ياسر سعد',
        client: 'SN HIRE — Recruitment & HR Solutions',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال استشارية أحادية اللون (Monochrome) لشركة SN HIRE المتخصصة في التوظيف وحلول الموارد البشرية بالقاهرة، ترتكز على المونوجرام المعماري المفرّغ بحرفي S وN، مع توازن دقيق بين بيانات الاتصال ورابط لينكدإن وشعار «People. Talent. Growth.» ورمز QR في الظهر.',
        challenge:
          'تحقيق حضور فخم وموثوق لشركة استشارات موارد بشرية باستخدام الأسود والأبيض فقط دون أي عناصر لونية مشتتة.',
        solution:
          'اعتماد شبكة تقسيم رأسية رشيقة تفصل بيانات الشريك المؤسس وقائدة حلول الموارد البشرية (يساراً) عن المونوجرام الهندسي والخط الرفيع (يميناً)، مع توظيف التوقيع الخطي لشعار الشركة وإبراز الهوية الكاملة مع باركود فيسبوك على الوجه الخلفي.',
        outcome:
          'كارت أعمال تنفيذي عالي الرصانة يبرز نقاء الورق الفاخر، مخرج في موك أب 3D فوق مكتب حجر أنثراسيت داكن بتطعيم معدني مصقول.',
        role: 'مصمم هوية مؤسسية ومطبوعات',
        tools: 'Adobe Illustrator · Typography Grid · Prepress PDF',
        deliverables: [
          'تصميم كارت أحادي اللون 9 × 5.5 سم وجهين',
          'بناء التوازن المعماري مع مونوجرام SN المفرّغ',
          'تنسيق بيانات لينكدإن والهاتف وباركود فيسبوك',
          'موك أب 3D على مكتب حجر داكن بإضاءة استوديو',
        ],
        typographySpec: 'Geometric Grotesk نظيف + Script خطي خفيف',
        gridSpec: '90 × 55 مم · طباعة أحادية اللون · ورق 400gsm',
        palette: [
          { name: 'أسود حبري عميق', hex: '#1A1A1A' },
          { name: 'رمادي جرافيتي', hex: '#4B5563' },
          { name: 'رمادي خطي ناعم', hex: '#D1D5DB' },
          { name: 'أبيض قطني صافي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/snhire_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت SN HIRE لنيفين ياسر سعد شاملاً المونوجرام المعماري وباركود فيسبوك',
        mockupUrl: 'assets/opt/snhire_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت SN HIRE يعرض الوجهين على مكتب حجر أنثراسيت داكن في مكتب استشارات موارد بشرية',
        liveUrl: 'assets/aistudio/SN_HIRE_Neven_29b4e9b6.pdf',
      },
      {
        id: 'elshams-plastic-business-card',
        indexNumber: '40',
        title: 'كارت الشمس الدولية Elshams — صناعة البلاستيك والاستيراد',
        subtitle: 'تصميم صناعي بشعار خطي عربي ذهبي وبيانات المدير التجاري — م. مصطفى محمد',
        client: 'الشمس الدولية للبلاستيك والاستيراد (Elshams International)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال صناعية مزدوجة الوجهين لشركة الشمس الدولية للبلاستيك والاستيراد بالمركز الصناعي بمدينة العاشر من رمضان، تجمع بين خلفية عاجية دافئة وعلامة «شمس» المستلهمة من الخط العربي الأصيل باللون الذهبي العنبري مع كحلي رسمي وباركود التواصل.',
        challenge:
          'صياغة توازن بصري بين الرمز الخطي العربي الغني بالتفاصيل وبين العنوان الإنجليزي الطويل للمؤسسة وبيانات المركز الصناعي ورمز QR في واجهة واحدة واضحة.',
        solution:
          'تثبيت شعار الشمس الكامل أعلى اليسار وتوجيه البصر إلى الاسم الرئيسي للمدير التجاري في المنتصف فوق خط ذهبي فاصل ينظم الهواتف والبريد الإلكتروني والموقع، مع إفراد الظهر بالكامل لعلامة شمس الخطية.',
        outcome:
          'بطاقة أعمال صناعية دافئة ومميزة للهوية المصرية في قطاع البلاستيك والاستيراد، معروضة في موك أب 3D فوق طاولة حجر كحلي داكن بتطعيم نحاسي ذهبي.',
        role: 'مصمم هوية صناعية وطباعة تجارية',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت صناعي 9 × 5.5 سم وجهين',
          'توظيف العلامة الخطية لشمس في الواجهة والغلاف الخلفي',
          'تنسيق بيانات المركز الصناعي وباركود الموقع',
          'موك أب 3D على لوح حجر كحلي مع شريط نحاسي ذهبي',
        ],
        typographySpec: 'خط عربي زخرفي للشعار + Heavy Sans للعناوين',
        gridSpec: '90 × 55 مم · خلفية عاجية دافئة · CMYK',
        palette: [
          { name: 'ذهبي شمس عَنبري', hex: '#FDB913' },
          { name: 'كحلي مؤسسي', hex: '#181B43' },
          { name: 'عاجي دافئ', hex: '#F7F3EA' },
          { name: 'أوكريه داكن', hex: '#C98A00' },
        ],
        imageUrl: 'assets/opt/elshams_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت الشمس الدولية للبلاستيك والاستيراد للمدير التجاري م. مصطفى محمد والظهر بالشعار الخطي',
        mockupUrl: 'assets/opt/elshams_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت الشمس الدولية للبلاستيك والاستيراد يعرض الوجهين على طاولة حجر كحلي داكن بتطعيم نحاسي',
        liveUrl: 'assets/aistudio/shams2_36bd890d.pdf',
      },
      {
        id: 'al-shabrawy-restaurant-business-card',
        indexNumber: '41',
        title: 'كارت مطعم الشبراوي Sh Shabrawy — مدير التسويق',
        subtitle: 'تصميم ضيافة بزخارف نباتية قرمزية وشعار بارز — شاهر أبو رستم',
        client: 'مطاعم الشبراوي (Al Shabrawy Restaurant)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال مزدوجة الوجهين لسلسلة مطاعم الشبراوي موجّهة لإدارة التسويق، تجمع بين خلفية زخرفية دافئة تتدرج من الوردي الفاتح على الأبيض إلى القرمزي العميق، وتتوسط الفاصل شارة دائرية بيضاء بارزة تحمل رمز الشعلات الثلاث، مع ظهر قرمزي كامل بكتلة Sh shabrawy المحاطة بخطوط بيضاء مزدوجة.',
        challenge:
          'الموازنة بين الزخارف العربية الكلاسيكية الوفيرة في الخلفية وبين وضوح أرقام الهاتف وواتساب والبريد الإلكتروني لمدير التسويق.',
        solution:
          'تخفيف شفافية الزخارف النباتية على الجهة البيضاء لصالح تباين الخط الكلاسيكي وتوسيط أيقونات الاتصال الحمراء، وربط الجهتين عبر الشريط الأبيض المزدوج المستمر إلى الغلاف القرمزي.',
        outcome:
          'بطاقة ضيافة ومطاعم غنية بالتفاصيل والدفء التراثي، معروضة في موك أب 3D فوق طاولة حجر ترافرتين كريمي مع شريط خشب جوز داكن.',
        role: 'مصمم هوية مطاعم ومطبوعات',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت ضيافة 9 × 5.5 سم وجهين',
          'بناء خلفية زخرفية متصلة بين الوجهين',
          'إبراز الشارة الدائرية البيضاء بظل ناعم',
          'موك أب 3D على رخام ترافرتين دافئ وخشب جوز',
        ],
        typographySpec: 'Serif كلاسيكي قرمزي + تباعد حروف واسع',
        gridSpec: '90 × 55 مم · زخرفة متصلة · CMYK',
        palette: [
          { name: 'قرمزي الشبراوي', hex: '#B91C22' },
          { name: 'مرجاني زخرفي', hex: '#DF5A5E' },
          { name: 'وردي باستيل ناعم', hex: '#F4D5D6' },
          { name: 'فحمي نصي', hex: '#1F2937' },
        ],
        imageUrl: 'assets/opt/shabrawy_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت مطعم الشبراوي لمدير التسويق شاهر أبو رستم والظهر القرمزي المزخرف',
        mockupUrl: 'assets/opt/shabrawy_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت مطعم الشبراوي يعرض الوجهين على طاولة حجر ترافرتين كريمي بإضاءة ضيافة دافئة',
        liveUrl: 'assets/aistudio/_________0caeab44.pdf',
      },
      {
        id: 'require-med-medical-business-card',
        indexNumber: '42',
        title: 'كارت ريكواير ميد Require Med — التوريدات والخدمات الطبية',
        subtitle: 'تصميم قطاع طبي بوجه أمامي للمبيعات وظهر تفصيلي للخدمات — أ/ محمد السيد',
        client: 'شركة ريكواير ميد للتوريدات والخدمات الطبية (Require Med)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال طبية مزدوجة الوجهين لشركة ريكواير ميد للتوريدات والخدمات الطبية، تعتمد على موجتين متداخلتين بالأزرق الطبي والقرمزي وشعار القلب الحاضن، مع توثيق بيانات مدير التسويق أ/ محمد السيد في الأمام وسرد خدمات التأمين الطبي والأجهزة والتمريض المنزلي في الخلف.',
        challenge:
          'توصيل أربعة مجالات خدمات طبية دقيقة باللغة العربية إلى جانب المسمى الإنجليزي والشعار ثنائي الألوان دون ازدحام بصري.',
        solution:
          'تخصيص نصف الكارت الخلفي الأزرق لقائمة الخدمات الطبية بخط أبيض مريح ومشدود العرض، بينما يتركز الوجه الأمامي على التباين الطبي النظيف لرقم الهاتف وواتساب مدير التسويق.',
        outcome:
          'كارت أعمال طبي موثوق وسهل التذكر للأطباء والمستشفيات، معروض في موك أب 3D على كاونتر استقبال كوريان رمادي بلاتيني بإطار ستانلس ستيل.',
        role: 'مصمم هوية طبية ومطبوعات',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'تصميم كارت خدمات طبية 9 × 5.5 سم وجهين',
          'بناء الأمواج المتداخلة بالأزرق الطبي والأحمر',
          'تنسيق قائمة الخدمات الطبية باللغة العربية',
          'موك أب 3D على كاونتر كوريان عيادي بإطار فولاذي',
        ],
        typographySpec: 'عربي طبي واضح ممتد + Sans نظيف',
        gridSpec: '90 × 55 مم · موجات متقابلة · CMYK',
        palette: [
          { name: 'أزرق طبي مشرق', hex: '#2A93D5' },
          { name: 'تركواز عميق', hex: '#0A6998' },
          { name: 'أحمر إسعاف', hex: '#E12630' },
          { name: 'أبيض معقم', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/requiremed_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت ريكواير ميد للتوريدات والخدمات الطبية لمدير التسويق محمد السيد وقائمة الخدمات العربية',
        mockupUrl: 'assets/opt/requiremed_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت ريكواير ميد يعرض الوجهين على كاونتر استقبال طبي من الكوريان الرمادي والستانلس ستيل',
        liveUrl: 'assets/aistudio/__________________________ae117436.pdf',
      },
      {
        id: 'wahib-center-management-business-card',
        indexNumber: '43',
        title: 'كروت إدارة مركز وهيب Wahib Center — الكمبيوتر والطباعة والترجمة',
        subtitle: 'سلسلة كروت الإدارة الثلاثية (فادي وهيب · جورج وهيب · مايكل وهيب) مع ظهر كحلي',
        client: 'مركز وهيب للكمبيوتر والطباعة والدعاية والترجمة المعتمدة',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'نظام بطاقات أعمال موحد لإدارة مركز وهيب بمدينة العاشر من رمضان (عمارة 13 مجمع عبد المقصود بالأردنية) يشمل ثلاثة قوالب للقيادة (فادي وهيب، جورج وهيب، مايكل وهيب) بنفس الهيكل المعماري الذي يجمع بين شعار الفأرة الخطي لـ «وهيب» وباركود فيسبوك وظهر كحلي داكن بشرائط برتقالية وزرقاء مائلة.',
        challenge:
          'توحيد ثلاث بطاقات قيادية بأرقام هواتف مختلفة ضمن قالب طباعي واحد يختصر كافة التخصصات (الكمبيوتر، الطباعة، الدعاية والإعلان، الترجمة المعتمدة) مع باركود فيسبوك مباشر.',
        solution:
          'تصميم قاعدة داكنة متموجة أسفل الوجه الأمامي تحتضن باركود فيسبوك وشريط العنوان الأزرق المائل، مع الحفاظ على ثبات المساحة البيضاء العليا للاسم والاتصال والوجه الخلفي الموحد داكن اللوحة.',
        outcome:
          'ملف طباعة احترافي متكامل من 6 صفحات جاهز للإنتاج الأوفست لثلاث شخصيات إدارية، معروض في موك أب 3D فوق مكتب استوديو خشب دافئ بقضيب صلب كحلي.',
        role: 'مصمم هوية وهندسة ما قبل الطباعة',
        tools: 'Adobe Illustrator · Prepress 6-Page PDF · Photoshop',
        deliverables: [
          'نظام كارت إدارة 9 × 5.5 سم لـ 3 مديرين (فادي، جورج، مايكل وهيب)',
          'شعار مركز وهيب الخطي المدمج برمز الفأرة',
          'باركود فيسبوك وشريط العنوان المائل في الأردنية',
          'موك أب 3D على طاولة استوديو طباعة خشبية',
        ],
        typographySpec: 'خط وهيب المخصص + Sans هندسي للأرقام',
        gridSpec: '90 × 55 مم · 6 صفحات متقابلة (3 أسماء) · CMYK',
        palette: [
          { name: 'كحلي ليلي عميق', hex: '#1E2638' },
          { name: 'أزرق وهيب', hex: '#0D5CAB' },
          { name: 'برتقالي كهرماني', hex: '#F59E0B' },
          { name: 'أبيض ورق طباعة', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/wahib_card_flat.webp',
        imageAlt:
          'التصميم المسطح لكارت إدارة مركز وهيب (فادي وجورج ومايكل وهيب) شاملاً باركود فيسبوك والظهر الكحلي للخدمات',
        mockupUrl: 'assets/opt/wahib_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت إدارة مركز وهيب يعرض الوجهين على طاولة استوديو طباعة من الخشب الدافئ والفولاذ الكحلي',
        liveUrl: 'assets/aistudio/wahib_card_7b570725.pdf',
      },
      {
        id: 'abe-hatem-shawky-business-card',
        indexNumber: '44',
        title: 'كارت البنك الزراعي المصري — حاتم شوقي (فرع العاصمة الإدارية)',
        subtitle: 'بطاقة تنفيذية ثنائية اللغة لمدير الائتمان بهوية زمردية وذهبية',
        client: 'البنك الزراعي المصري (Agricultural Bank of Egypt)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال تنفيذية مزدوجة الوجهين (عربي / إنجليزي) للأستاذ حاتم شوقي، مدير ائتمان فرع العاصمة الإدارية بالبنك الزراعي المصري في حي المال والأعمال، توازن بين الشعار ثنائي اللغة والسنبلة الذهبية أعلى البطاقة وبين اللوحة الزمردية المزخرفة بظلال أوراق القمح في النصف السفلي.',
        challenge:
          'تقديم البيانات المصرفية الكاملة باللغتين العربية والإنجليزية شاملة رقم الهاتف الأرضي والتحويلة الداخلية وعنوان منطقة البنوك بالعاصمة الإدارية دون إخلال بهيبة المؤسسة المصرفية.',
        solution:
          'اعتماد تقسيم أفقي صارم يفصل الشعار الأبيض والذهبي في الجزء العلوي عن مساحة الاتصال الزمردية في الأسفل عبر خط عمودي أبيض نقي يضبط محاذاة الهاتف والمحمول والبريد الإلكتروني المؤسسي في كلا الوجهين.',
        outcome:
          'كارت أعمال مصرفي رفيع المستوى جاهز للطباعة الأوفست ثنائية الوجهين، مخرج في موك أب 3D على مكتب تنفيذي من خشب الجوز الداكن وتطعيم الرخام الزمردي.',
        role: 'مصمم هوية مصرفية ومطبوعات تنفيذية',
        tools: 'Adobe Illustrator · Photoshop · Prepress CMYK',
        deliverables: [
          'تصميم كارت مصرفي وجهين (عربي / إنجليزي) قياس 9 × 5.5 سم',
          'ضبط الهوية الزمردية والعلامة الذهبية للبنك الزراعي المصري',
          'تنسيق الشبكة الخطية وبيانات حي المال والأعمال بالعاصمة الإدارية',
          'موك أب 3D على مكتب جوز داكن ورخام زمردي أخضر',
        ],
        typographySpec: 'عربي مصرفي متزن + Grotesk واضح للبيانات',
        gridSpec: '90 × 55 مم · ثنائي اللغة وجه وظهر · CMYK',
        palette: [
          { name: 'زمردي البنك الزراعي', hex: '#0E5B52' },
          { name: 'ذهبي السنبلة', hex: '#B58D3D' },
          { name: 'أخضر ظلي عميق', hex: '#09453E' },
          { name: 'أبيض مصرفي ناصع', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/abe_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت البنك الزراعي المصري للأستاذ حاتم شوقي مدير ائتمان فرع العاصمة الإدارية باللغتين العربية والإنجليزية',
        mockupUrl: 'assets/opt/abe_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت البنك الزراعي المصري يعرض الوجهين على مكتب تنفيذي من خشب الجوز بتطعيم الرخام الزمردي',
        liveUrl: 'assets/aistudio/________________________d509cf17.pdf',
      },
      {
        id: 'dibaj-gulf-abayas-business-card',
        indexNumber: '45',
        title: 'كارت ديباج للعبايات الخليجي — الهوية الخطية ورمز QR',
        subtitle: 'تصميم أزياء فاخر بلون فحمي مطفي وخط ديباج العربي لفرعي صيدناوي ومول الرؤي',
        client: 'ديباج للعبايات الخليجي (Dibaj Gulf Abayas)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بطاقة أعمال فاخرة مزدوجة الوجهين لعلامة «ديباج للعبايات الخليجي»، ترتكز في وجهها الأمامي على مخطوطة الشعار العربي البيضاء «ديباج» بتشكيل المعينات الهندسية على خلفية فحمية داكنة مع بيانات فرعي صيدناوي ومول الرؤي، وفي ظهرها على رمز QR تفاعلي عالي التباين داخل إطار أبيض مستدير الزوايا.',
        challenge:
          'تقديم اسم تجاري فخم للأزياء الخليجية وأرقام تواصل فرعين مختلفين في تكوين داكن متوازن يحافظ على نقاء الخط العربي وسهولة قراءة الأرقام ومسح رمز QR فوراً.',
        solution:
          'توسيط المخطوطة الحرة لعلامة ديباج في القمة البصرية مع توزيع فرعي صيدناوي ومول الرؤي في صفين متناظرين يميناً ويساراً بأيقونات الموقع والهاتف، وتخصيص كامل الظهر الداكن لرمز QR كبير يسهل مسحه بهاتف العميل.',
        outcome:
          'بطاقة بوتيك راقية تمنح العميلات انطباع الفخامة والانسيابية مع وصول رقمي مباشر، معروضة في موك أب 3D فوق كونتر حجر رملي داكن في بوتيك أزياء مضاء بإضاءة دافئة.',
        role: 'مصمم هوية أزياء ومطبوعات تجارية',
        tools: 'Adobe Illustrator · Arabic Lettering · Prepress PDF',
        deliverables: [
          'تصميم كارت بوتيك 9 × 5.5 سم وجهين بلون فحمي داكن',
          'إخراج الشعار الخطي لديباج وتناظر فرعي صيدناوي ومول الرؤي',
          'تصميم الظهر الداكن برمز QR واضح وعالي التباين',
          'موك أب 3D على كونتر حجر دافئ بتطعيم نحاسي داخل بوتيك عبايات',
        ],
        typographySpec: 'خط ديباج الحر + عربي حديث واضح للفرعين',
        gridSpec: '90 × 55 مم · خلفية فحمية تغطية كاملة · CMYK',
        palette: [
          { name: 'فحمي حريري داكن', hex: '#231F20' },
          { name: 'بني رمادي مطفي', hex: '#3D3738' },
          { name: 'فضي ناعم', hex: '#E5E5E5' },
          { name: 'أبيض لؤلؤي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/dibaj_card_flat.webp',
        imageAlt:
          'التصميم المسطح لوجهي كارت ديباج للعبايات الخليجي بشعار الخط العربي وبيانات فرع صيدناوي وفرع مول الرؤي مع باركود الظهر',
        mockupUrl: 'assets/opt/dibaj_card_mockup.webp',
        mockupAlt:
          'موك أب 3D لكارت ديباج للعبايات الخليجي يعرض الوجهين على كونتر بوتيك حجر رملي داكن بشريط نحاسي دافئ',
        liveUrl: 'assets/aistudio/___________3c690bbe.pdf',
      },
      {
        id: 'wahib-sundus-ui-web-design',
        indexNumber: '46',
        title: 'واجهات UI/UX وأنظمة العرض الرقمية',
        subtitle: 'موقع مركز وهيب 2026 ونظام تقارير الإنتاج لمصنع سندس',
        client: 'مركز وهيب · مصنع سندس للسجاد',
        year: '2026',
        category: 'digital-visuals',
        categoryLabel: catLabel('digital-visuals'),
        bentoSlot: 'panoramic',
        summary:
          'مواقع تعريفية متجاوبة ولوحات تحكم لإدخال وتقارير الإنتاج الصناعي تجمع بين لغة الفضاء البصرية والبرمجة الفعلية.',
        challenge:
          'تحويل الكتالوجات الورقية وجداول الإنتاج اليومية إلى واجهات ويب سريعة وواضحة على الشاشات الكبيرة والهاتف.',
        solution:
          'تصميم واجهات UI داكنة وعالية التباين وتطويرها باستخدام HTML وCSS وJavaScript وBootstrap وSupabase.',
        outcome:
          'إطلاق موقع مركز وهيب 2026 ونظام تقارير الإنتاج اليومي المستخدم فعلياً في المصنع.',
        role: 'مصمم UI/UX ومطور واجهات أمامية',
        tools: 'Photoshop · Illustrator · HTML/CSS/JS · Supabase',
        deliverables: [
          'تصميم واجهات مواقع متجاوبة',
          'لوحات رسوم بيانية وتقارير PDF',
          'أنظمة عرض رقمية للخدمات',
          'مرئيات إطلاق المشاريع',
        ],
        typographySpec: 'Chakra Petch · JetBrains Mono',
        gridSpec: 'شبكة ويب مرنة 12 عموداً',
        palette: [
          { name: 'فضاء عميق', hex: '#07090E' },
          { name: 'سيان تقني', hex: '#06B6D4' },
          { name: 'إطار كربوني', hex: '#131B29' },
          { name: 'أبيض عرض', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/bento_digital_hud_1796497807113.webp',
        imageAlt: 'شاشة مكتبية عريضة تعرض واجهة نظام بيانات ورسوم هندسية رقمية',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'youssef-vector-grid-specimen',
        indexNumber: '47',
        title: 'لوحة المعايرة الهندسية — استوديو يوسف',
        subtitle: 'نموذج فيكتور تفاعلي مستلهم من المدارات الفضائية والشبكات التصميمية',
        client: 'النظام الشخصي · يوسف السيد',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        summary:
          'لوحة فيكتور تفاعلية حية تتبع حركة المؤشر وتجمع شغف يوسف بالفضاء والهندسة مع قواعد المحاذاة البصرية.',
        challenge:
          'تقديم لوحة حية تعبر عن بصمة المصمم الشخصية التي تمزج الفن الجرافيكي بالهندسة الدقيقة.',
        solution:
          'بناء رسم متجه SVG تفاعلي يتتبع إحداثيات المؤشر لحظياً مع دوائر مدارية وخطوط قياس ذهبية.',
        outcome:
          'تمثل التوقيع البصري الرئيسي لبورتفوليو يوسف وأعمال الموشن والهويات التقنية.',
        role: 'مصمم جرافيك ومهندس أنظمة بصرية',
        tools: 'Illustrator Vector Math · After Effects · SVG',
        deliverables: [
          'شبكة بناء هندسية تفاعلية',
          'إحداثيات محاذاة بصرية',
          'مفاتيح حركة للموشن جرافيك',
          'رموز الألوان الرقمية',
        ],
        typographySpec: 'Chakra Petch · إحداثيات JetBrains Mono',
        gridSpec: 'شبكة قطبية + شبكة 12 عموداً',
        palette: [
          { name: 'فضاء عميق', hex: '#07090E' },
          { name: 'سيان المعايرة', hex: '#06B6D4' },
          { name: 'خط الشبكة', hex: '#1E293B' },
          { name: 'نقطة كهرمانية', hex: '#F59E0B' },
        ],
        imageAlt: 'نموذج شبكة هندسية تفاعلية بأقواس مدارية وإحداثيات حية',
        isTypographicSpecimen: true,
      },
      {
        id: 'emite-industrial-racking-catalog',
        indexNumber: '48',
        title: 'كتالوج EMIT.eg — أنظمة التخزين والرفوف الصناعية (24 صفحة)',
        subtitle: 'كتالوج منتجات هندسي متكامل للرفوف المعدنية، أرصفة التحميل، المصاعد الهيدروليكية والخزانات',
        client: 'EMIT.eg للصناعة والتجارة · العاشر من رمضان',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم وإخراج كتالوج صناعي كامل من 24 صفحة (A4 Portrait) لشركة إيميت للصناعة والتجارة بالعاشر من رمضان، يوثق أنظمة التخزين والمنشآت المعدنية وجداول الأحمال الهندسية بأسلوب ثنائي اللغة.',
        challenge:
          'توحيد عشرات المنتجات الصناعية الثقيلة (رفوف Selective وDrive-In وCantilever، أرصفة التحميل المتحركة، الأوناش والمصاعد الهيدروليكية، الخزائن والخزانات المعدنية) داخل كتالوج واحد متسق وسهل التصفح للمهندسين ومديري المشتريات.',
        solution:
          'ابتكار غلاف أمامي وخلفي بأمواج هندسية برتقالية وكحلية وخلايا سداسية تحيط بصور المستودعات والهياكل الحديدية، مع تثبيت شريط رأس وتذييل موحد وترقيم صفحات انسيابي وجداول مواصفات تقنية واضحة.',
        outcome:
          'أداة مبيعات وعرض رسمية معتمدة للشركة في المعارض الصناعية واجتماعات تجهيز المصانع والمخازن الكبرى.',
        role: 'مصمم كتالوجات صناعية وإخراج طباعي',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'كتالوج مطبوع 24 صفحة A4 كامل الغلاف والظهر',
          'إخراج صفحتين متقابلتين لأنظمة Selective وDrive-In وCantilever',
          'تنسيق جداول المواصفات الفنية لأرصفة التحميل والمعدات',
          'إعداد ملف PDF طباعي عالي الدقة CMYK',
        ],
        typographySpec: 'عناوين هندسية مائلة إنجليزية + شروح عربية نظيفة',
        gridSpec: '21 × 29.7 سم (24 صفحة · أنظمة تخزين ومعدات)',
        palette: [
          { name: 'برتقالي إيميت', hex: '#F15A24' },
          { name: 'كحلي صناعي', hex: '#132B49' },
          { name: 'أزرق شبكي', hex: '#0E5B9A' },
          { name: 'أبيض ورق ناصع', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/emite_catalog_covers_flat.webp',
        imageAlt:
          'التصميم المسطح لغلافي كتالوج شركة EMIT.eg الأمامي والخلفي بأمواج برتقالية وكحلية وخلايا سداسية وصور مستودعات التخزين',
        mockupUrl: 'assets/opt/emite_catalog_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لكتالوج EMIT.eg الصناعي من 24 صفحة يعرض الغلاف قائماً مع صفحات أنظمة الرفوف مفتوحة على سطح أردوازي داكن',
        galleryImages: [
          {
            url: 'assets/opt/emite_catalog_mockup.webp',
            alt: 'موك أب ثلاثي الأبعاد لكتالوج EMIT.eg الصناعي يعرض الغلاف القائم مع الصفحات الداخلية المفتوحة',
            label: 'موك أب 3D للغلاف',
            isMockup: true,
          },
          {
            url: 'assets/opt/emite_catalog_covers_flat.webp',
            alt: 'الغلاف الأمامي والخلفي لكتالوج EMIT.eg للصناعة والتجارة',
            label: 'الغلاف والظهر',
          },
          {
            url: 'assets/opt/emite_catalog_spread_01.webp',
            alt: 'صفحتا أنظمة الرفوف الانتقائية Selective ورفوف Drive-In من كتالوج EMIT.eg',
            label: 'رفوف التخزين (1-2)',
          },
          {
            url: 'assets/opt/emite_catalog_spread_02.webp',
            alt: 'صفحتا رفوف الكابولي Cantilever ورصيف التحميل المتحرك وجدول الأحمال',
            label: 'أرصفة التحميل (3-7)',
          },
          {
            url: 'assets/opt/emite_catalog_spread_03.webp',
            alt: 'صفحتا المصاعد الهيدروليكية والأوناش والخزانات المعدنية من كتالوج EMIT.eg',
            label: 'مصاعد وخزانات (11-21)',
          },
        ],
        liveUrl: 'assets/aistudio/EMITE_accb83ba.pdf',
      },
      {
        id: 'babcock-brown-poultry-catalog',
        indexNumber: '49',
        title: 'دليل رعاية بابكوك البني — مجموعة البنا ومفرخ مصر (41 صفحة)',
        subtitle: 'دليل إرشادي وفني متكامل باللغة العربية لسلالات ISA Babcock Brown وجداول الإنتاج',
        client: 'مجموعة البنا · مفرخ مصر (منذ 1974) · العاشر من رمضان',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم وإخراج كتاب ودليل رعاية فني من 41 صفحة باللغة العربية لمفرخ مصر ومجموعة البنا (الوكيل الرسمي لسلالة Babcock Brown / ISA)، يضم الغلافين وجداول الأداء الأسبوعية والمنحنيات البيانية وبرامج الإضاءة والحرارة.',
        challenge:
          'إخراج 41 صفحة كثيفة بالمحتوى العلمي والبيطري والجداول الرقمية الممتدة من الأسبوع 1 إلى الأسبوع 90، مع الحفاظ على وضوح القراءة الميدانية داخل المزارع وتكامل هوية مجموعة البنا وإيزا بابكوك.',
        solution:
          'تصميم غلاف مخصص يجمع صورة الدجاجة البنية بشعار مفرخ مصر وإشارات خضراء وبنية ناعمة، وتنظيم الصفحات الداخلية بشبكة جدولية منضبطة ورسوم منحنيات النمو وتوحيد تذييل مفرخ البنا في كل صفحة.',
        outcome:
          'مرجع فني مطبوع يوزع على منتجي بيض المائدة والمزارع الكبرى لتوحيد معايير التغذية والإضاءة والإنتاج القياسي.',
        role: 'مصمم كتب وأدلة تقنية عربية',
        tools: 'Adobe InDesign · Illustrator · Photoshop · Print Production',
        deliverables: [
          'دليل فني مطبوع من 41 صفحة بتجليد عربي من اليمين لليسار',
          'تصميم الغلاف الأمامي والغلاف الخلفي لهوية مجموعة البنا وISA',
          'تنسيق جداول التربية والإنتاج (18–90 أسبوعاً) والإنارة والحرارة',
          'إعداد ملف PDF عالي الجودة جاهز للطباعة الأوفست',
        ],
        typographySpec: 'خطوط عربية واضحة للقراءة العلمية + أرقام عربية منضبطة في الجداول',
        gridSpec: 'قطع دليل طولي (41 صفحة · جداول ورسوم بيانية)',
        palette: [
          { name: 'أخضر البنا', hex: '#3B9E44' },
          { name: 'بني بابكوك', hex: '#6D3E1C' },
          { name: 'أزرق إيزا', hex: '#0077B6' },
          { name: 'ورقي دافئ', hex: '#F6F3EC' },
        ],
        imageUrl: 'assets/opt/babcock_brown_catalog_covers_flat.webp',
        imageAlt:
          'التصميم المسطح للغلاف الأمامي والخلفي لدليل رعاية بابكوك البني لمفرخ مصر ومجموعة البنا',
        mockupUrl: 'assets/opt/babcock_brown_catalog_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لدليل بابكوك البني من 41 صفحة يعرض الغلاف قائماً وبجانبه صفحات جدول التربية ومنحنى النمو مفتوحة على سطح حجري دافئ',
        galleryImages: [
          {
            url: 'assets/opt/babcock_brown_catalog_mockup.webp',
            alt: 'موك أب ثلاثي الأبعاد لدليل بابكوك البني يعرض الغلاف القائم ومنحنى النمو الداخلي',
            label: 'موك أب 3D للغلاف',
            isMockup: true,
          },
          {
            url: 'assets/opt/babcock_brown_catalog_covers_flat.webp',
            alt: 'الغلاف الخلفي لمجموعة البنا والغلاف الأمامي لمفرخ مصر وبابكوك البني',
            label: 'الغلاف والظهر',
          },
          {
            url: 'assets/opt/babcock_brown_catalog_spread_01.webp',
            alt: 'منحنى نمو وزن الجسم والهيكل العظمي مع جدول مرحلة التربية الأسبوعي',
            label: 'منحنى النمو والتربية',
          },
          {
            url: 'assets/opt/babcock_brown_catalog_spread_02.webp',
            alt: 'جدول الإنتاج رقم 1 ورقم 2 للأداء الأسبوعي من الأسبوع 18 حتى 90',
            label: 'جداول الإنتاج (18-90)',
          },
          {
            url: 'assets/opt/babcock_brown_catalog_spread_03.webp',
            alt: 'صفحتا برنامج الإنارة القياسي وتوصيات درجات الحرارة والرطوبة',
            label: 'الإنارة والحرارة',
          },
        ],
        liveUrl: 'assets/aistudio/Brown_All_5797b8d8.pdf',
      },
      {
        id: 'stars-metal-forming-catalog',
        indexNumber: '50',
        title: 'كتالوج ستارز لتشكيل المعادن والتجارة (40 صفحة)',
        subtitle: 'كتالوج صناعي متكامل لخزانات الاستانلس، معدات المطابخ، راكات التخزين، الهاندريل والأبواب المعدنية',
        client: 'STARS لتشكيل المعادن والتجارة (تأسست 2017)',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم وإخراج كتالوج شركة ستارز لتشكيل المعادن والتجارة المكون من 40 صفحة A4، يستعرض خطوط التصنيع المعدنية وخزانات الاستانلس ستيل وتجهيزات المطابخ المركزية وراكات المخازن والواجهات والهاندريل.',
        challenge:
          'تنظيم مئات الصور الصناعية الواقعية لعشرة خطوط إنتاج متنوعة (تنكات، مطابخ، راكات، معامل، بارتيشن، هاندريل، تجليد حوائط وأبواب مصاعد) في إيقاع بصري واحد يعبر عن القوة المعدنية وسهولة المقارنة للعملاء.',
        solution:
          'ابتكار غلاف أسود وأحمر صناعي بمشاهد الصهر والدرفلة والمواسير، مع إطارات ريبون دائرية متقابلة باللونين الأحمر والفحمي وشبكات نقاط موحدة تفصل كل قسم وعنوان بوضوح كامل.',
        outcome:
          'مرجع مبيعات ومعارض متكامل يبرز القدرات الإنتاجية للشركة أمام المصانع والفنادق والمستشفيات وشركات المقاولات.',
        role: 'مصمم كتالوجات صناعية وإخراج طباعي',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'كتالوج مطبوع 40 صفحة A4 بتجليد عربي من اليمين لليسار',
          'تصميم الغلاف الأمامي والخلفي بهوية النجمة والترس وشعار STARS',
          'إخراج أقسام التنكات، معدات المطابخ، الراكات، الهاندريل والأبواب المعدنية',
          'ملف طباعي CMYK عالي الدقة للعرض والمطبعة',
        ],
        typographySpec: 'عناوين عربية هندسية بارزة بالأحمر القاني + قوائم خدمات واضحة',
        gridSpec: '21 × 29.7 سم (40 صفحة · تشكيل معادن واستانلس ستيل)',
        palette: [
          { name: 'أحمر الصهر القاني', hex: '#E31E24' },
          { name: 'أسود الحديد المسبوك', hex: '#0A0A0A' },
          { name: 'رمادي فولاذي', hex: '#262626' },
          { name: 'أبيض ورق نظيف', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/stars_catalog_covers_flat.webp',
        imageAlt:
          'الغلاف الخلفي والأمامي المسطح لكتالوج ستارز لتشكيل المعادن والتجارة باللونين الأسود والأحمر ومشاهد تصنيع المعادن',
        mockupUrl: 'assets/opt/stars_catalog_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لكتالوج ستارز المطبوع من 40 صفحة يعرض الغلاف قائماً وبجانبه صفحتا معدات المطابخ وراكات التخزين مفتوحة',
        galleryImages: [
          {
            url: 'assets/opt/stars_catalog_mockup.webp',
            alt: 'موك أب ثلاثي الأبعاد لكتالوج ستارز يعرض الغلاف القائم وصفحات معدات المطابخ والراكات',
            label: 'موك أب 3D للغلاف',
            isMockup: true,
          },
          {
            url: 'assets/opt/stars_catalog_covers_flat.webp',
            alt: 'الغلاف الخلفي بشعار النجمة والترس والغلاف الأمامي لكتالوج ستارز',
            label: 'الغلاف والظهر',
          },
          {
            url: 'assets/opt/stars_catalog_spread_01.webp',
            alt: 'صفحتا خدماتنا ومنتجاتنا وخزانات الاستانلس ستيل من كتالوج ستارز',
            label: 'الخدمات والتنكات (5–6)',
          },
          {
            url: 'assets/opt/stars_catalog_spread_02.webp',
            alt: 'صفحتان متقابلتان لمعدات المطابخ وراكات التخزين الصناعية',
            label: 'مطابخ وراكات (9–14)',
          },
          {
            url: 'assets/opt/stars_catalog_spread_03.webp',
            alt: 'صفحتا الهاندريل الزجاجي والمعدني والأبواب المعدنية وأبواب المصاعد',
            label: 'هاندريل وأبواب (27–36)',
          },
        ],
        liveUrl: 'assets/aistudio/Stars__5650ac06.pdf',
      },
      {
        id: 'wahib-print-profile-catalog',
        indexNumber: '51',
        title: 'البروفايل المطبوع لمركز وهيب 2026 (نسخة الطباعة · 8 صفحات)',
        subtitle: 'كتيب تعريفي وطباعي متكامل لخدمات التدريب والكمبيوتر والترجمة المعتمدة والدعاية بالعاشر من رمضان',
        client: 'مركز وهيب للكمبيوتر واللغات (منذ 1998) · 3 فروع',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم وإخراج النسخة المطبوعة من البروفايل المؤسسي لمركز وهيب لعام 2026 في 8 صفحات A4 بتخطيط شبكي مخصص للفروع الثلاثة، يوثق التدريب واللغات، الطباعة والكمبيوتر، الترجمة المعتمدة، الصيانة، والتسويق الإلكتروني.',
        challenge:
          'جمع خمسة قطاعات خدمية متباينة داخل كتيب مطبوع من 8 صفحات يوازن بين الوضوح المؤسسي والحيوية العصرية مع استعراض بيانات الفروع الثلاثة ورمز الاستجابة السريع.',
        solution:
          'توظيف إطارات سداسية وقطرية منحوتة بألوان الأزرق الملكي والكحلي الداكن والبرتقالي النشيط، مع لقطات واقعية للمعمل التدريبي، الختم الرسمي للترجمة المعتمدة (س.ت: 7744)، ومطبعة الأوفست.',
        outcome:
          'بروفايل مطبوع رسمي يوزع في الفروع الثلاثة وعلى الهيئات والمؤسسات والشركات بمدينة العاشر من رمضان.',
        role: 'مصمم بروفايلات شركات وإخراج طباعي',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Print',
        deliverables: [
          'كتيب بروفايل مطبوع من 8 صفحات A4 بتجليد عربي',
          'تصميم الغلاف الأمامي والخلفي المتضمن خريطة الفروع ورمز QR',
          'إخراج صفحتين متقابلتين لكل قطاع خدمي مع قوائم نقاط ملونة',
          'إعداد نسخة طباعة نهائية جاهزة للتسليم والتوزيع',
        ],
        typographySpec: 'عناوين عربية هندسية جريئة + قوائم خدمات نقطية عالية التباين',
        gridSpec: '21 × 29.7 سم (8 صفحات · بروفايل مؤسسي مطبوع)',
        palette: [
          { name: 'كحلي مؤسسي داكن', hex: '#1B263B' },
          { name: 'أزرق وهيب الملكي', hex: '#0B56A4' },
          { name: 'برتقالي كهرماني', hex: '#F58220' },
          { name: 'أبيض ورق ناصع', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/wahib_profile_catalog_covers_flat.webp',
        imageAlt:
          'التصميم المسطح للغلاف الخلفي والأمامي لبروفايل مركز وهيب المطبوع 2026 بإطارات سداسية وأزرق كحلي وبرتقالي',
        mockupUrl: 'assets/opt/wahib_profile_catalog_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لبروفايل مركز وهيب المطبوع 2026 يعرض الغلاف قائماً وبجانبه صفحتا الخدمات التدريبية وخدمات الكمبيوتر والطباعة',
        galleryImages: [
          {
            url: 'assets/opt/wahib_profile_catalog_mockup.webp',
            alt: 'موك أب ثلاثي الأبعاد لبروفايل مركز وهيب 2026 المطبوع',
            label: 'موك أب 3D للغلاف',
            isMockup: true,
          },
          {
            url: 'assets/opt/wahib_profile_catalog_covers_flat.webp',
            alt: 'الغلاف الخلفي للفروع ورمز QR مع الغلاف الأمامي لمركز وهيب',
            label: 'الغلاف والظهر',
          },
          {
            url: 'assets/opt/wahib_profile_catalog_spread_01.webp',
            alt: 'صفحتا الخدمات التدريبية (كمبيوتر - لغات) وخدمات الكمبيوتر والطباعة',
            label: 'التدريب والطباعة (3–4)',
          },
          {
            url: 'assets/opt/wahib_profile_catalog_spread_02.webp',
            alt: 'صفحتا خدمات الترجمة المعتمدة وخدمات البيع والصيانة',
            label: 'الترجمة والصيانة (5–6)',
          },
          {
            url: 'assets/opt/wahib_profile_catalog_spread_03.webp',
            alt: 'صفحتا الطباعة الأوفست وتصميم المواقع والتسويق الإلكتروني',
            label: 'الدعاية والتسويق (7–8)',
          },
        ],
        liveUrl: 'assets/aistudio/Wahib_computer_profile_2026_-_print_eb6e254f.pdf',
      },
      {
        id: 'alqatr-almalaki-food-catalog',
        indexNumber: '52',
        title: 'كتالوج القطر الملكي للمنتجات الغذائية (12 صفحة)',
        subtitle: 'كتالوج منتجات غذائية طبيعية يضم العسل والمفتقة والمختوم الفلسطيني والمغات والطحينة والتمور',
        client: 'القطر الملكي للمنتجات الغذائية · العاشر من رمضان',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم وإخراج كتالوج منتجات متكامل لعلامة «القطر الملكي» في 12 صفحة A4، يستعرض تشكيلة المنتجات الطبيعية من المفتقة والعسل بالمكسرات والمختوم الفلسطيني والطحينة والمغات والسحلب والتمور المحشوة.',
        challenge:
          'توحيد عرض عبوات وبرطمانات غذائية متنوعة داخل إيقاع بصري دافئ يبرز القيمة الغذائية، المكونات، وطرق التحضير بوضوح مباشر للمستهلك وتجار التجزئة.',
        solution:
          'الاعتماد على هوية العسل الذهبي الملكي مع لوحة خضراء زيتونية داكنة وشعار خلية النحل، وتقسيم كل صفحة بين التصوير الفوتوغرافي الدافئ للمنتج وعمود بيانات منظم للمكونات والوزن.',
        outcome:
          'كتالوج تجاري مطبوع ورقمي جاهز لدعم التوزيع والطلبات في الأسواق والمعارض الغذائية بالشرقية.',
        role: 'مصمم كتالوجات منتجات وتغليف',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Print',
        deliverables: [
          'كتالوج مطبوع 12 صفحة A4 بنظام عربي RTL',
          'تصميم الغلاف الأمامي والخلفي المرسوم لخلية النحل والنحلة',
          'صفحات المنتجات مع جداول القيمة الغذائية وطرق التحضير',
          'ملف PDF طباعي عالي الجودة للطباعة والتسويق الرقمي',
        ],
        typographySpec: 'عناوين عربية جريئة بالزيتوني الداكن + نصوص وصفات واضحة بالعنبر الذهبي',
        gridSpec: '21 × 29.7 سم (12 صفحة · كتالوج أغذية طبيعية)',
        palette: [
          { name: 'ذهبي العسل الملكي', hex: '#DDA72E' },
          { name: 'أخضر زيتوني داكن', hex: '#1E2C1B' },
          { name: 'عسل كهرماني عميق', hex: '#B9781D' },
          { name: 'أبيض ورق نظيف', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/alqatr_catalog_covers_flat.webp',
        imageAlt:
          'الغلاف الخلفي برسوم خلية النحل وبرطمان المختوم الفلسطيني مع الغلاف الأمامي لكتالوج القطر الملكي للمنتجات الغذائية',
        mockupUrl: 'assets/opt/alqatr_catalog_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لكتالوج القطر الملكي المطبوع يعرض الغلاف الذهبي قائماً وبجانبه صفحتا المغات والسحلب بالمكسرات',
        galleryImages: [
          {
            url: 'assets/opt/alqatr_catalog_mockup.webp',
            alt: 'موك أب ثلاثي الأبعاد لكتالوج القطر الملكي للمنتجات الغذائية',
            label: 'موك أب 3D للغلاف',
            isMockup: true,
          },
          {
            url: 'assets/opt/alqatr_catalog_covers_flat.webp',
            alt: 'الغلاف الخلفي برسم النحلة والخلايا مع الغلاف الأمامي للقطر الملكي',
            label: 'الغلاف والظهر',
          },
          {
            url: 'assets/opt/alqatr_catalog_spread_01.webp',
            alt: 'صفحة المفتقة والجدول الغذائي مع صورة التشكيلة الكاملة لمنتجات القطر الملكي',
            label: 'المفتقة والتشكيلة (2–11)',
          },
          {
            url: 'assets/opt/alqatr_catalog_spread_02.webp',
            alt: 'صفحتان متقابلتان للمغات بالمكسرات والسحلب بالمكسرات مع طرق التحضير',
            label: 'المغات والسحلب (4–8)',
          },
          {
            url: 'assets/opt/alqatr_catalog_spread_03.webp',
            alt: 'صفحتا التمر باللوز والسمسم والطحينة الصافية في كتالوج القطر الملكي',
            label: 'التمر والطحينة (7–10)',
          },
        ],
        liveUrl: 'assets/aistudio/_____________201ae9b3.pdf',
      },
      {
        id: 'zeina-behaviors-magazine',
        indexNumber: '53',
        title: 'مجلة «سلوكيات زينة» التربوية (48 صفحة)',
        subtitle: 'إصدار تعليمي وتوعوي متكامل في تربية الطفل لجامعة عين شمس — كلية التربية النوعية',
        client: 'قسم تربية الطفل · كلية التربية النوعية · جامعة عين شمس',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'إخراج وتصميم مجلة «سلوكيات زينة» التربوية الكاملة في 48 صفحة للعام الأكاديمي 2024–2025 تحت إشراف أكاديمي متخصص، تتناول بأسلوب بصري محبب سلوكيات الطفولة مثل الغضب، العناد، الرهاب الاجتماعي، الصدق، ذوي الهمم، وحدود الجسد.',
        challenge:
          'تحويل موضوعات علم النفس التربوي وإرشادات الأهل والمعلمات عبر 48 صفحة إلى مجلة ممتعة وسهلة القراءة تجمع بين الأوراق اللاصقة والرسوم التوضيحية ورموز QR التعليمية.',
        solution:
          'ابتكار هوية تحريرية مرحة ترتكز على شخصية «زينة» الكرتونية وسط لوحة ألوان باستيل وردي وسماوي ناعمة، مع قصاصات ورق ممزق، ملاحظات مخططة، ومساحات نصوص مريحة للعين.',
        outcome:
          'مجلة تربوية مطبوعة ورقمية متكاملة بمستوى إخراج أكاديمي احترافي تدعم الأسر والمربين ومشاريع قسم تربية الطفل.',
        role: 'مصمم مجلات ومخرج تحريري تربوي',
        tools: 'Adobe InDesign · Illustrator · Photoshop · Editorial Print',
        deliverables: [
          'مجلة مطبوعة 48 صفحة A4 بنظام عربي RTL',
          'تصميم الغلاف الأمامي والخلفي المزين بالنجوم وشخصية زينة',
          'إخراج الفهرس الملون وصفحات الموضوعات التربوية ومقاييس السلوك',
          'دمج رموز QR التفاعلية للقنوات التعليمية داخل الصفحات',
        ],
        typographySpec: 'عناوين عربية ودودة بارزة + نصوص تحريرية عالية القراءة على بطاقات باستيل',
        gridSpec: '21 × 29.7 سم (48 صفحة · مجلة تربوية مصورة)',
        palette: [
          { name: 'وردي باستيل ناعم', hex: '#F3B5BC' },
          { name: 'سماوي طفولي هادئ', hex: '#CBE5EC' },
          { name: 'مرجاني دافئ للعناوين', hex: '#D96B78' },
          { name: 'حبر داكن للقراءة', hex: '#26232B' },
        ],
        imageUrl: 'assets/opt/zeina_magazine_covers_flat.webp',
        imageAlt:
          'الغلاف الخلفي والأمامي لمجلة سلوكيات زينة التربوية 2024–2025 بشخصية زينة وشعار جامعة عين شمس وقسم تربية الطفل',
        mockupUrl: 'assets/opt/zeina_magazine_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لمجلة سلوكيات زينة المطبوعة من 48 صفحة يعرض الغلاف قائماً وبجانبه صفحتا افتتاحية العدد وكيف أعرف سلوك طفلي',
        galleryImages: [
          {
            url: 'assets/opt/zeina_magazine_mockup.webp',
            alt: 'موك أب ثلاثي الأبعاد لغلاف وصفحات افتتاحية مجلة سلوكيات زينة',
            label: 'موك أب 3D للغلاف',
            isMockup: true,
          },
          {
            url: 'assets/opt/zeina_magazine_covers_flat.webp',
            alt: 'الغلاف الخلفي بكلمة فريق العمل ورمز QR مع الغلاف الأمامي لمجلة سلوكيات زينة',
            label: 'الغلاف والظهر',
          },
          {
            url: 'assets/opt/zeina_magazine_spread_01.webp',
            alt: 'الفهرس التفاعلي الملون على صفحتين متقابلتين لموضوعات مجلة سلوكيات زينة',
            label: 'الفهرس التربوي (5–6)',
          },
          {
            url: 'assets/opt/zeina_magazine_spread_02.webp',
            alt: 'صفحة افتتاحية العدد وصفحة كيف أعرف سلوك طفلي مع رمز QR تعليمي',
            label: 'الافتتاحية والسلوك (1–2)',
          },
          {
            url: 'assets/opt/zeina_magazine_spread_03.webp',
            alt: 'صفحتا نربي أطفالنا ذوي الهمم وفقرة هل تعلم برسوم الورق الممزق والأوراق اللاصقة',
            label: 'ذوو الهمم وهل تعلم (31–32)',
          },
        ],
        liveUrl: 'assets/aistudio/__________62ef8967.pdf',
      },
      {
        id: 'lactoiron-supplement-bottle-label',
        indexNumber: '54',
        title: 'ليبل عبوة مكمل الحديد واللاكتوفيرين Lactoiron (10 كبسولات)',
        subtitle: 'تصميم ليبل ملتف 360° ثنائي اللغة للعبوة الدوائية مع جدول الحقائق التغذوية وموك أب 3D',
        client: 'النهار فارما للصناعات الدوائية · تصنيع أورجانكس',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم ليبل ملتف متكامل لعبوة كبسولات «لاكتوفيرون — Lactoiron» الداعمة لتكوين خلايا الدم الحمراء والهيموجلوبين، يجمع بين الواجهة المرئية الجذابة بالدمج الضوئي والبيانات الرقابية الدقيقة باللغتين العربية والإنجليزية.',
        challenge:
          'تنظيم كمية كبيرة من المتطلبات الرقابية الصارمة (جدول Supplement Facts للحديد واللاكتوفيرين وحمض الفوليك، التحذيرات الطبية، بيانات المصنع والموزع، رقم التسجيل 2506/2021، والباركود) على شريط ملتف مضغوط مع وضوح تام عند الطباعة.',
        solution:
          'تقسيم الليبل إلى ثلاثة أعمدة أسطوانية متوازنة: لوحة مركزية داكنة بخلفية عنابية ذهبية وقطرات الحديد وكرات الدم الحمراء يتوسطها شعار Lactoiron الأصفر، وعمود أيسر للإرشادات العربية والتحذيرات، وعمود أيمن باللغة الإنجليزية لجدول القيم والباركود.',
        outcome:
          'ليبل إنتاجي جاهز للطباعة (CMYK) بنظام التفاف 360° متطابق مع انحناء العبوة الصيدلية ومعتمد لخطوط التعبئة الدوائية.',
        role: 'مصمم ليبلات وتغليف دوائي',
        tools: 'Adobe Illustrator · Photoshop · Cylindrical Print Layout',
        deliverables: [
          'ليبل عبوة ملتف 360° ثنائي اللغة (عربي / إنجليزي)',
          'تصميم اللوحة البصرية الرئيسية للحديد السائل وكريات الدم',
          'إعداد جدول Supplement Facts والباركود ورقم NFSA 2506/2021',
          'إخراج موك أب ثلاثي الأبعاد مزدوج الزوايا للعبوة',
        ],
        typographySpec: 'تايبوجرافي دوائي عالي التباين + عنوان Lactoiron ذهبي بارز على خامة شبه لامعة',
        gridSpec: '160 × 50 مم · ليبل أسطواني ثلاثي الألواح 360°',
        palette: [
          { name: 'عنابي دوائي عميق', hex: '#7A0D18' },
          { name: 'قرمزي حيوي', hex: '#B91C2E' },
          { name: 'أصفر ذهبي للعنوان', hex: '#FDE047' },
          { name: 'أبيض العبوة اللؤلؤي', hex: '#F7F5F1' },
        ],
        imageUrl: 'assets/opt/lactoiron_label_flat.webp',
        imageAlt:
          'التصميم المسطح الكامل لليبل عبوة Lactoiron بثلاث لوحات تشمل الإرشادات العربية والواجهة الحمراء وجدول القيم الغذائية والباركود',
        mockupUrl: 'assets/opt/lactoiron_label_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لعبوتي مكمل Lactoiron الدوائي يبرز الواجهة العنابية الأمامية وجدول Supplement Facts ورقم التسجيل الغذائي',
        galleryImages: [
          {
            url: 'assets/opt/lactoiron_label_mockup.webp',
            alt: 'موك أب 3D مزدوج لعبوة مكمل الحديد واللاكتوفيرين Lactoiron',
            label: 'موك أب 3D للعبوة',
            isMockup: true,
          },
          {
            url: 'assets/opt/lactoiron_label_flat.webp',
            alt: 'شريط الليبل المسطح الكامل لطباعة عبوة Lactoiron مقاس 160 × 50 مم',
            label: 'الليبل المسطح الكامل',
          },
        ],
        liveUrl: 'assets/aistudio/10_b2332545.pdf',
      },
      {
        id: 'baby-vit-pro-dropper-label',
        indexNumber: '55',
        title: 'ليبل زجاجة قطارة Baby Vit PRO (10 مللي) للرضع',
        subtitle: 'تصميم ليبل ملتف لزجاجة قطارة زجاجية داكنة ثنائي الواجهات (عربي / إنجليزي)',
        client: 'النهار فارما للصناعات الدوائية · تصنيع أورجانكس',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'تصميم الليبل الداخلي الملتف حول زجاجة القطارة الزجاجية الداكنة سعة 10 مللي لمكمل الأطفال «بيبي فيت برو — Baby Vit PRO»، والمصمم خصيصاً ليتكامل بصرياً مع العلبة الخارجية مع استغلال ذكي لمحيط العبوة الصغيرة.',
        challenge:
          'ضبط مقروئية أدق التفاصيل الطبية للرضع (العمر من 1 إلى 12 شهراً، الجرعة 5 قطرات، مدة الصلاحية بعد الفتح 60 يوماً، ورقم التسجيل 7557/2023) على مساحة ملتفّة دقيقة جداً لزجاجة 10 مللي.',
        solution:
          'اعتماد بنية ثلاثية الأوجه للالتفاف تضع واجهة «بيبي فيت برو» العربية على اليمين، وواجهة «Baby vit PRO» الإنجليزية على اليسار بصورة الطفل والغلاف الوردي السحابي، مع تخصيص القلب الأبيض الوسطي لنصوص الإرشادات والتحذيرات بإطار واضح.',
        outcome:
          'تغليف داخلي متناغم كلياً مع الهوية الدوائية للمنتج على عبوة عنبرية تحافظ على استقرار الفيتامين وجاهز للطباعة الصناعية الدقيقة.',
        role: 'مصمم ليبلات عبوات دوائية دقيقة',
        tools: 'Adobe Illustrator · Photoshop · Packaging Micro-Layout',
        deliverables: [
          'ليبل ملتف لزجاجة قطارة عنبرية سعة 10 مللي',
          'واجهتان أماميتان متناظرتان بالعربية والإنجليزية',
          'لوحة وسطية مقصوصة بالسحاب لطريقة الاستخدام والتحذيرات',
          'موك أب ثلاثي الأبعاد لزجاجتي القطارة الداكنة بمواجهة عربية وإنجليزية',
        ],
        typographySpec: 'تايبوجرافي عناوين وردي ناعم مع نصوص إرشادية دقيقة عالية الوضوح',
        gridSpec: '100 × 30 مم · ليبل قطارة 10 مللي (التفاف 360°)',
        palette: [
          { name: 'وردي أطفال ناعم', hex: '#D883A8' },
          { name: 'توتي للعناوين', hex: '#9E2A58' },
          { name: 'عنبر الزجاج الداكن', hex: '#632908' },
          { name: 'أبيض سحابي', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/baby_vit_pro_label_flat.webp',
        imageAlt:
          'الليبل المسطح الملتف لزجاجة قطارة Baby Vit PRO 10 مللي بالواجهتين العربية والإنجليزية ولوحة التحذيرات الوسطى',
        mockupUrl: 'assets/opt/baby_vit_pro_label_mockup.webp',
        mockupAlt:
          'موك أب 3D لزجاجتي قطارة عنبريتين داكنتين لمكمل Baby Vit PRO 10 مللي تعرضان الواجهتين العربية والإنجليزية',
        galleryImages: [
          {
            url: 'assets/opt/baby_vit_pro_label_mockup.webp',
            alt: 'موك أب ثلاثي الأبعاد لزجاجات القطارة العنبرية الداكنة لمنتج Baby Vit PRO 10 مللي',
            label: 'موك أب زجاجة القطارة',
            isMockup: true,
          },
          {
            url: 'assets/opt/baby_vit_pro_label_flat.webp',
            alt: 'التصميم المسطح الكامل لليبل قطارة Baby Vit PRO مقاس 100 × 30 مم',
            label: 'الليبل المسطح الكامل',
          },
        ],
        liveUrl: 'assets/aistudio/D3_labil_10_cc502aca.pdf',
      },
      {
        id: 'egybest-juice-label-series',
        indexNumber: '56',
        title: 'سلسلة ليبلات عصائر EGY BEST — 6 نكهات تصدير متكاملة',
        subtitle: 'نظام تغليف عائلي موحّد لعصائر المانجو والجوافة والكوكتيل والبرتقال والجزر والتفاح والبرتقال',
        client: 'شركة سييرا · تصدير لصالح شركة زاد الخيرات (سبها)',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'بناء منظومة ليبلات متكاملة مكونة من 6 نكهات لعصائر «إيجي بست — EGY BEST Premium Quality Juice» الموجهة للسوق المحلي والتصدير، مع الحفاظ على بنية معمارية ثابتة للشعار والشريط العمودي وتبديل فاكهي نابض لكل نكهة.',
        challenge:
          'توحيد هوية 6 نكهات مختلفة (المانجو، الجوافة، الكوكتيل، البرتقال + الجزر، التفاح، والبرتقال الصافي) بحيث تبدو كعائلة واحدة بارزة على الرف مع استيفاء كافة جداول القيم الغذائية والمكونات والباركود لكل SKU.',
        solution:
          'ترسيخ شريط عمودي أزرق كوبالتي يحمل اسم العلامة باللون البرتقالي مع شعار دائري مميز يتوسط صور الفاكهة الطبيعية عالية الإشباع، وفصل مناطق المكونات ثنائية اللغة وجدول الـ 100 مل وشعار صنع في مصر بانتظام هندسي ثابت عبر الصفحات الست.',
        outcome:
          'سلسلة عبوات عصائر متماسكة بـ 6 إصدارات طباعية جاهزة للإنتاج التجاري والتصديري مع عرض بانورامي متكامل لخط الزجاجات.',
        role: 'مصمم أنظمة التغليف وسلاسل المنتجات (Packaging Systems)',
        tools: 'Adobe Illustrator · Photoshop · Color Management & Print Prepress',
        deliverables: [
          'سلسلة تغليف متكاملة من 6 نكهات عصائر (PDF متعدد الصفحات)',
          'نظام الشريط الكوبالتي الموحّد وشعار EGYBEST الدائري',
          'معالجة فتوغرافية غنية لكل نكهة وجداول حقائق التغذية والباركود',
          'موك أب 3D بانورامي لاصطفاف الزجاجات الست مع أغطية زرقاء وتباين لون العصير',
        ],
        typographySpec: 'عنوان تجاري بارز للشريط + تسميات نكهات عربي/إنجليزي عالية القراءة على صور الفاكهة',
        gridSpec: '120 × 40 مم · 6 نكهات ملتفّة ببيانات التصدير الكاملة',
        palette: [
          { name: 'أزرق كوبالت العلامة', hex: '#0E4B9E' },
          { name: 'برتقالي إيجي بست', hex: '#F97316' },
          { name: 'أخضر أوراق الشعار', hex: '#4D9E38' },
          { name: 'ذهبي المانجو والحمضيات', hex: '#F59E0B' },
        ],
        imageUrl: 'assets/opt/egybest_juice_flat_collection.webp',
        imageAlt:
          'اللوحة المجمعة للنكهات الست لعصائر EGY BEST: المانجو، الجوافة، الكوكتيل، البرتقال بالجزر، التفاح، والبرتقال',
        mockupUrl: 'assets/opt/egybest_juice_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لاصطفاف 6 زجاجات عصائر EGY BEST بشريطها الكوبالتي وأغطيتها الزرقاء وألوان العصائر الطبيعية',
        galleryImages: [
          {
            url: 'assets/opt/egybest_juice_mockup.webp',
            alt: 'موك أب 3D بانورامي لاصطفاف الزجاجات الست من عصائر EGY BEST',
            label: 'موك أب الزجاجات الست',
            isMockup: true,
          },
          {
            url: 'assets/opt/egybest_juice_flat_collection.webp',
            alt: 'عرض مجمع للنكهات الست لليبل عصائر EGY BEST بنسق شبكي موحّد',
            label: 'مجموعة النكهات الست',
          },
          {
            url: 'assets/opt/egybest_juice_mango_guava.webp',
            alt: 'التصميم المسطح الكامل لنكهتي نكتار المانجو ونكتار الجوافة مع جدول التغذية والباركود',
            label: 'المانجو والجوافة (مسطح)',
          },
          {
            url: 'assets/opt/egybest_juice_cocktail_carrot.webp',
            alt: 'التصميم المسطح الكامل لنكهتي الكوكتيل ونكتار البرتقال + الجزر',
            label: 'الكوكتيل والبرتقال بالجزر',
          },
          {
            url: 'assets/opt/egybest_juice_apple_orange.webp',
            alt: 'التصميم المسطح الكامل لنكتار التفاح وتفاصيل واجهة نكتار البرتقال والشعار الدائري',
            label: 'التفاح والبرتقال',
          },
        ],
        liveUrl: 'assets/aistudio/egybest_juice_3b087e3c.pdf',
      },
      {
        id: 'yjf-best-chocolate-carton',
        indexNumber: '57',
        title: 'كرتونة تغليف YJF Best — نكهة الشوكولاتة',
        subtitle: 'تصميم علبة كرتون صناعية بمقاس 685 × 460 × 210 مم بشخصية الشيف وأختام 100% طبيعي',
        client: 'مصنع YJF Best للمنتجات الغذائية (العاشر من رمضان)',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        containArtwork: true,
        summary:
          'تصميم هندسي وطباعي متكامل لكرتونة شوكولاتة YJF Best الموجهة لخطوط التعبئة والتوزيع بالجملة، بموازنة دقيقة بين الجوانب الداكنة بلون الكاكاو وأختام «100% Natural طبيعي» مع شريط الهوية البرتقالي ورسم الشيف الكلاسيكي.',
        challenge:
          'بناء واجهة عرض واضحة على كرتونة عريضة بمقاس 685 × 210 مم وجانب تعريفي 460 × 210 مم يحمل بيانات المصنع وأيقونات الشحن والمناولة مع الحفاظ على اقتصادية ألوان الطباعة الفليكسو/الأوفست.',
        solution:
          'توظيف منحنيات الكاكاو البنية العميقة (#5B3210) لتأطير مساحة بيضاء وسطى تبرز رسم الخطوط النظيف للشيف وشعار YJF Best المنحني، مع تخصيص اللوحة الجانبية لبيانات العنوان الصناعي بالعاشر من رمضان وأيقونات الحفظ والتدوير.',
        outcome:
          'ملف داي لاين وإنتاج طباعي كامل جاهز للقص والطباعة التجارية، مرفق بموك أب ثلاثي الأبعاد للكرتونة المطوية وإمكانية استعراض ملف PDF الهندسي الكامل.',
        role: 'مصمم عبوات الكرتون الصناعية وتجهيز ما قبل الطباعة',
        tools: 'Adobe Illustrator · Coreldraw · Packaging Dieline & Flexo Prepress',
        deliverables: [
          'مخطط طباعة الكرتونة الكامل بوجهين (685 × 210 مم و460 × 210 مم)',
          'شريط YJF Best المميز وشخصية الشيف الخطية والختم الدائري 100% طبيعي',
          'تنسيق العنوان الصناعي وأيقونات الشحن والمناولة القياسية',
          'موك أب 3D لكراتين التعبئة المتراصة مع اللوحة المسطحة وملف PDF الكامل',
        ],
        typographySpec: 'شعار لاتيني عريض داخل الشريط + خط عربي هندسي واضح لبيانات المصنع',
        gridSpec: '685 × 460 × 210 مم · كرتونة توزيع وشحن صناعية',
        palette: [
          { name: 'بني الكاكاو الداكن', hex: '#5B3210' },
          { name: 'برتقالي الشريط الحيوي', hex: '#F15A29' },
          { name: 'أبيض الكرتون المصقول', hex: '#FFFFFF' },
          { name: 'أخضر علامات المقاس', hex: '#00A650' },
        ],
        imageUrl: 'assets/opt/yjf_best_chocolate_flat.webp',
        imageAlt:
          'التصميم المسطح الكامل ومقاسات الطباعة لكرتونة YJF Best الشوكولاتة 685 × 460 × 210 مم',
        mockupUrl: 'assets/opt/yjf_best_chocolate_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لكراتين YJF Best الشوكولاتة متراصة في الاستوديو يظهر واجهة الشيف والجانب التعريفي',
        galleryImages: [
          {
            url: 'assets/opt/yjf_best_chocolate_mockup.webp',
            alt: 'موك أب 3D لكراتين YJF Best الشوكولاتة بجميع التفاصيل الجانبية والأمامية',
            label: 'موك أب الكرتونة 3D',
            isMockup: true,
          },
          {
            url: 'assets/opt/yjf_best_chocolate_flat.webp',
            alt: 'مخطط الطباعة المسطح الكامل لكرتونة YJF Best الشوكولاتة بمقاسات 685 × 460 × 210 مم',
            label: 'المخطط المسطح الكامل',
          },
        ],
        liveUrl: 'assets/aistudio/JYF_Best_Choclate_b3f8cc76.pdf',
      },
      {
        id: 'yjf-best-crema-carton',
        indexNumber: '58',
        title: 'كرتونة تغليف YJF Best — خط الكريمة',
        subtitle: 'تصميم كرتونة توزيع بمقاس 650 × 400 × 210 مم باللون القرمزي الجريء وهوية YJF Best',
        client: 'مصنع YJF Best للمنتجات الغذائية (العاشر من رمضان)',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        containArtwork: true,
        summary:
          'تصميم العبوة الشقيقة لخط الكريمة من YJF Best بمقاس مدمج 650 × 400 × 210 مم، يترجم نفس البنية البصرية للعلامة إلى لوحة لونية قرمزية حمراء ودرجة التيراكوتا الوردية للتمييز الفوري داخل المخازن ونقاط البيع.',
        challenge:
          'خلق تمايز فوري عن خط الشوكولاتة على نفس خط الإنتاج دون كسر اتساق الشعار الموحّد أو وضوح تفاصيل الشيف وأختام الجودة والبيانات المصنعية.',
        solution:
          'اعتماد الأحمر القرمزي الصريح (#E31E24) للجناحين الجانبيين المنحنيين مع توحيد خط الرسم الأحمر للشيف وشريط تيراكوتا ناعم لـ YJF Best وتكرار أختام 100% طبيعي على كلا الجانبين.',
        outcome:
          'نظام تغليف عائلي ثنائي النكهات جاهز للإنتاج الفوري للكرتون المضلع والمصقول مع موك أب ثلاثي الأبعاد يبرز التكوين واللون.',
        role: 'مصمم عبوات الكرتون الصناعية وهوية خطوط الإنتاج',
        tools: 'Adobe Illustrator · Coreldraw · Packaging Dieline & Print Production',
        deliverables: [
          'إفراد طباعي كامل لكرتونة الكريمة (650 × 210 مم و400 × 210 مم)',
          'تمييز لوني متكامل بالأحمر القرمزي وشريط التيراكوتا لخط الكريمة',
          'لوحة بيانات العنوان الصناعي وأيقونات التداول والحماية من الرطوبة',
          'موك أب استوديو 3D للكرتونة المتراصة + إتاحة ملف PDF الهندسي',
        ],
        typographySpec: 'هوية شريط YJF Best موحدة مع أيقونات مناولة وتوصيف عربي مضبوط',
        gridSpec: '650 × 400 × 210 مم · كرتونة خط الكريمة التصديري',
        palette: [
          { name: 'أحمر قرمزي حيوي', hex: '#E31E24' },
          { name: 'تيراكوتا الشريط الدافئ', hex: '#BE6564' },
          { name: 'أبيض الكرتون الصافي', hex: '#FFFFFF' },
          { name: 'أسود البيانات الصناعية', hex: '#1A1A1A' },
        ],
        imageUrl: 'assets/opt/yjf_best_crema_flat.webp',
        imageAlt:
          'التصميم المسطح الكامل ومقاسات الطباعة لكرتونة YJF Best الكريمة 650 × 400 × 210 مم',
        mockupUrl: 'assets/opt/yjf_best_crema_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد لكراتين YJF Best الكريمة باللون الأحمر القرمزي وتفاصيل اللوحة الجانبية',
        galleryImages: [
          {
            url: 'assets/opt/yjf_best_crema_mockup.webp',
            alt: 'موك أب 3D استوديو لكراتين YJF Best الكريمة بالواجهة الأمامية والجانبية',
            label: 'موك أب الكرتونة 3D',
            isMockup: true,
          },
          {
            url: 'assets/opt/yjf_best_crema_flat.webp',
            alt: 'المخطط الطباعي المسطح الكامل لكرتونة YJF Best الكريمة 650 × 400 × 210 مم',
            label: 'المخطط المسطح الكامل',
          },
        ],
        liveUrl: 'assets/aistudio/JYF_Best_Crema_b58860bf.pdf',
      },
      {
        id: 'nanoplast-fridge-jug-packaging',
        indexNumber: '59',
        title: 'عبوة وإنسرت دورق الثلاجة NanoPlast 0.6 لتر',
        subtitle: 'تصميم كارت التغليف التجزئي لدورق الثلاجة النحيف ذي التجاويف المريحة 0.6 Liter FRIDGE JUG',
        client: 'شركة NanoPlast للصناعات البلاستيكية',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        containArtwork: true,
        summary:
          'تصميم كارت/سليف التغليف التجزئي لدورق الثلاجة «NanoPlast 0.6 Liter FRIDGE JUG»، يجمع بين لقطة سكب المياه النقية فوق تدرج سماوي-ماجنتا لافت، وشريط بيانات البيع الواضح لمزايا التصميم النحيف لباب الثلاجة.',
        challenge:
          'جذب المتسوق في أرفف الأدوات المنزلية عبر كارت رأسي مدمج يعرض علامة NanoPlast والنجوم السبع ولقطة المياه المنعشة مع إبراز سعة 0.6 لتر ونقاط القوة الوظيفية الثلاث فورًا.',
        solution:
          'تثبيت شعار NanoPlast الكروي الأخضر على بطاقة بيضاء مستديرة أعلى التدرج السماوي المندمج بالماجنتا خلف كوب المياه الفوارة، مع مربع أحمر حاد لسعة 0.6 Liter يمهّد لمنطقة مواصفات FRIDGE JUG النظيفة بالأسفل.',
        outcome:
          'بطاقة تغليف تجزئي حيوية وعالية التباين تعكس نقاء المنتج وسهولة الإمساك به، معروضة بموك أب 3D يجمع الدورق الشفاف المضلّع مع بطاقة التغليف الكاملة.',
        role: 'مصمم تغليف المنتجات المنزلية والتجزئة',
        tools: 'Adobe Photoshop · Illustrator · Retail Packaging & Photo Retouching',
        deliverables: [
          'تصميم كارت التغليف الرأسي الكامل بدقة طباعية عالية',
          'دمج الشعار والنجوم الذهبية مع صورة سكب المياه النقية',
          'تصميم شارة السعة الحمراء 0.6 Liter وقائمة المميزات التسويقية',
          'موك أب 3D يجمع دورق الثلاجة الشفاف المضلّع مع علبة/كارت التغليف وملف PDF',
        ],
        typographySpec: 'عنوان FRIDGE JUG عريض بارز + نقاط مواصفات واضحة وعلامة السعة 0.6 Liter',
        gridSpec: 'سليف رأسي 1:2 · سعة 0.6 لتر لأدوات المنزل والثلاجة',
        palette: [
          { name: 'سماوي المياه المنعش', hex: '#1993C7' },
          { name: 'ماجنتا التدرج الحيوي', hex: '#D81B60' },
          { name: 'أحمر شارة السعة', hex: '#ED1C24' },
          { name: 'أخضر أوراق NanoPlast', hex: '#76B838' },
        ],
        imageUrl: 'assets/opt/nanoplast_fridge_jug_flat.webp',
        imageAlt:
          'التصميم المسطح الكامل لكارت تغليف دورق الثلاجة NanoPlast 0.6 Liter FRIDGE JUG',
        mockupUrl: 'assets/opt/nanoplast_fridge_jug_mockup.webp',
        mockupAlt:
          'موك أب ثلاثي الأبعاد يجمع دورق الثلاجة النحيف المضلّع بسعة 0.6 لتر بجانب بطاقة تغليف NanoPlast الكاملة',
        galleryImages: [
          {
            url: 'assets/opt/nanoplast_fridge_jug_mockup.webp',
            alt: 'موك أب 3D لدورق الثلاجة الشفاف ذي التجاويف المريحة بجانب عبوة NanoPlast 0.6 لتر',
            label: 'موك أب الدورق والعبوة',
            isMockup: true,
          },
          {
            url: 'assets/opt/nanoplast_fridge_jug_flat.webp',
            alt: 'التصميم المسطح الكامل لبطاقة تغليف NanoPlast 0.6 Liter FRIDGE JUG',
            label: 'تصميم التغليف المسطح',
          },
        ],
        liveUrl: 'assets/aistudio/nanoplast_9eb633c5.pdf',
      },
    ];
  }

  if (lang === 'ru') {
    return [
      {
        id: 'wahib-ai-juniors-campaign',
        indexNumber: '01',
        title: 'Кампания курсов ИИ — Wahib Center',
        subtitle: 'Социальный постер: «Будущее строится сейчас» (8–16 лет)',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Реальный рекламный постер для социальных сетей Wahib Center по курсам программирования и ИИ для подростков с атмосферным светом и арабской типографикой.',
        challenge:
          'Донести ценность обучения ИИ и коду для детей 8–16 лет через выразительную сцену, привлекающую родителей.',
        solution:
          'Построена светотеневая композиция с ребёнком, собирающим светящийся город будущего, дополненная акцентами янтаря и фирменным знаком Wahib.',
        outcome:
          'Использован в коммерческой рекламной кампании центра по набору групп в городе 10th of Ramadan.',
        role: 'Графический дизайнер и автор рекламных макетов',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Квадратный рекламный макет 1:1',
          'Фотоманипуляция и светокоррекция',
          'Арабская типографика и иерархия',
          'Финальные файлы для соцсетей',
        ],
        typographySpec: 'Арабский рекламный гротеск · Высокий контраст',
        gridSpec: '1:1 Соцсети · Кампания Wahib 2026',
        palette: [
          { name: 'Тёмный уголь', hex: '#0F1619' },
          { name: 'Янтарный акцент', hex: '#E08B1B' },
          { name: 'Светящийся циан', hex: '#38BDF8' },
          { name: 'Чистый белый', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/4_9c67152b.webp',
        imageAlt:
          'Постер для соцсетей Wahib Center о курсах программирования и ИИ для подростков 8-16 лет',
        mockupUrl: 'assets/opt/social_mockup_01_wahib_ai_juniors.webp',
        mockupAlt:
          'Мокап поста Instagram аккаунта Wahib Center с кампанией курсов ИИ для подростков на тёмном студийном фоне',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-offset-print-campaign',
        indexNumber: '02',
        title: 'Офсетные визитки — Wahib Center',
        subtitle: 'Промо-постер полиграфии и двусторонний мокап визиток',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Рекламный креатив для соцсетей Wahib Center по акции на офсетную печать визитных карточек с презентацией фирменного стиля и QR-макета.',
        challenge:
          'Чётко выделить оффер «Печатайте больше — экономьте больше» и одновременно показать качество двусторонних визиток и логотипа Wahib.',
        solution:
          'Чистая светлая композиция с тёмно-синей волной, ярким оранжевым акцентом, матрицей точек и наклонённым мокапом визиток.',
        outcome:
          'Привлёк поток заказов на офсетную печать и брендинг в офисе центра.',
        role: 'Графический и полиграфический дизайнер',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'Промо-постер для соцсетей 1:1',
          'Дизайн двусторонних офсетных визиток',
          'Арабский логотип Wahib со знаком мыши',
          'Акционный бейдж и векторные элементы',
        ],
        typographySpec: 'Арабский геометрический шрифт · Промо-сетка',
        gridSpec: '1:1 Соцсети · Офсет Wahib',
        palette: [
          { name: 'Тёмно-синий офсет', hex: '#1B2332' },
          { name: 'Акционный оранжевый', hex: '#FF8C00' },
          { name: 'Фирменный синий', hex: '#0057A8' },
          { name: 'Белая мелованная', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/9_b249ceaf.webp',
        imageAlt:
          'Рекламный постер Wahib Center со спецпредложением на офсетные визитки и мокапом карточек',
        mockupUrl: 'assets/opt/social_mockup_02_wahib_offset_cards.webp',
        mockupAlt:
          'Мокап публикации Facebook страницы Wahib Center с промо-акцией на офсетные визитки на светлом студийном фоне',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-cmyk-brand-vision',
        indexNumber: '03',
        title: 'Кампания CMYK и дизайна — Wahib Center',
        subtitle: 'Постер: «Не просто дизайн — ваш след» (от идеи к реальности)',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Рекламный постер полного цикла услуг Wahib Center с динамическим взрывом CMYK-красок, вылетающими буклетами и цифровыми экранами.',
        challenge:
          'Показать связь дизайна, полиграфии и наружной рекламы в одном выразительном образе.',
        solution:
          'Скомпонована 3D-волна CMYK-красок на тёмном фоне с брошюрами, визитками и цифровым дисплеем.',
        outcome:
          'Стал ключевым имиджевым постером услуг дизайна и печати центра.',
        role: 'Графический дизайнер и арт-директор',
        tools: 'Adobe Photoshop · Illustrator · 3D Compositing',
        deliverables: [
          'Имиджевый постер 1:1',
          '3D-композиция CMYK и полиграфии',
          'Типографика и фирменный знак Wahib',
          'Графика для соцсетей',
        ],
        typographySpec: 'Современный арабский шрифт · Контрастный макет',
        gridSpec: '1:1 Соцсети · CMYK Wahib',
        palette: [
          { name: 'Тёмный матовый', hex: '#141518' },
          { name: 'CMYK Циан', hex: '#00AEEF' },
          { name: 'CMYK Маджента', hex: '#EC008C' },
          { name: 'Янтарный Wahib', hex: '#F59E0B' },
        ],
        imageUrl: 'assets/opt/2_ef998940.webp',
        imageAlt:
          'Рекламный постер Wahib Center со всплеском красок CMYK и летящей полиграфией',
        mockupUrl: 'assets/opt/social_mockup_03_wahib_cmyk_vision.webp',
        mockupAlt:
          'Мокап поста Instagram для Wahib Center с визуалом CMYK-печати и дизайна на тёмном фоне',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-first-impression-copper',
        indexNumber: '04',
        title: 'Фирменная полиграфия и фольга — Медь',
        subtitle: 'Постер: «Второго шанса на первое впечатление не будет»',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Премиальная рекламная подача деловой полиграфии Wahib Center с медным тиснением, тёмными конвертами и геометрической подкладкой.',
        challenge:
          'Показать ценность качественной тактильной бумаги и тиснения как первого впечатления о бренде.',
        solution:
          'Скомпонован комплект из конверта Wahib, визиток с медным тиснением и буклета на угольном фоне.',
        outcome:
          'Привлёк корпоративных клиентов на пакеты полиграфии и отделку фольгой.',
        role: 'Дизайнер полиграфии и брендинга',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'Рекламный постер 1:1',
          'Макет конверта с геометрическим узором',
          'Визитки и буклеты с медным тиснением',
          'Арабская каллиграфическая типографика',
        ],
        typographySpec: 'Арабский экспрессивный шрифт · Янтарный акцент',
        gridSpec: '1:1 Соцсети · Фольга Wahib',
        palette: [
          { name: 'Матовый уголь', hex: '#14171C' },
          { name: 'Медная фольга', hex: '#D97706' },
          { name: 'Синий бензин', hex: '#0F4C81' },
          { name: 'Кремовая бумага', hex: '#F1EDE6' },
        ],
        imageUrl: 'assets/opt/3_e9949e8c.webp',
        imageAlt:
          'Постер Wahib Center с тёмной полиграфией, медным тиснением и геометрическими конвертами',
        mockupUrl: 'assets/opt/social_mockup_04_wahib_copper_foil.webp',
        mockupAlt:
          'Мокап поста Instagram аккаунта Wahib Center с премиальной полиграфией и медным тиснением',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-first-impression-blue',
        indexNumber: '05',
        title: 'Корпоративный пакет печати — Синий выпуск',
        subtitle: 'Постер: «Второго шанса на первое впечатление не будет»',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Королевско-синяя версия кампании Wahib с парящим комплектом папок, каталогов, конвертов и визитных карточек.',
        challenge:
          'Продемонстрировать полный набор корпоративной печати в единой воздушной 3D-композиции.',
        solution:
          'Центрирована фирменная папка Wahib в синем переплёте в окружении бланков, конвертов и стопок визиток.',
        outcome:
          'Стал эталонным визуалом для корпоративных заказов полиграфии.',
        role: 'Дизайнер корпоративной полиграфии',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'Промо-постер 1:1 для соцсетей',
          'Дизайн твёрдой папки и конвертов',
          'Макеты визиток и бланков',
          'Фирменная подача Wahib',
        ],
        typographySpec: 'Арабский шрифт · Контрастный заголовок',
        gridSpec: '1:1 Соцсети · Корпоративный набор',
        palette: [
          { name: 'Королевский синий', hex: '#0056A6' },
          { name: 'Глубокий синий', hex: '#131B26' },
          { name: 'Янтарный акцент', hex: '#E08B1B' },
          { name: 'Белая бумага', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/5_7e5c4878.webp',
        imageAlt:
          'Постер Wahib Center с комплектом синей деловой полиграфии, папок и визиток',
        mockupUrl: 'assets/opt/social_mockup_05_wahib_royal_blue.webp',
        mockupAlt:
          'Мокап поста Facebook для Wahib Center с корпоративным пакетом синей деловой полиграфии',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-express-turnaround-ad',
        indexNumber: '06',
        title: 'Быстрое исполнение — «Пока вы думаете, всё готово»',
        subtitle: 'Креативный фотомонтаж для рекламы скорости печати Wahib Center',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Динамичный рекламный постер с многофигурным фотомонтажом, подчёркивающий скорость и надёжность сервиса Wahib Center (25+ лет опыта).',
        challenge:
          'Выделиться в ленте соцсетей живым юмористическим сюжетом вместо стандартных макетов.',
        solution:
          'Совмещены три контрастные эмоции героя с жёлтой папкой Wahib и крупным жёлтым заголовком.',
        outcome:
          'Принёс высокий органический отклик и узнаваемость среди постоянных клиентов.',
        role: 'Графический дизайнер и ретушёр',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Многоплановый фотомонтаж 1:1',
          'Ретушь и цветокоррекция персонажей',
          'Контрастная арабская типографика',
          'Интеграция жёлтой папки Wahib',
        ],
        typographySpec: 'Массивный арабский заголовок · Жёлтый контур',
        gridSpec: '1:1 Соцсети · Промо скорости',
        palette: [
          { name: 'Яркий жёлтый', hex: '#EAB308' },
          { name: 'Тёмный графит', hex: '#1F242B' },
          { name: 'Тёплая охра', hex: '#D6B87A' },
          { name: 'Белый лист', hex: '#F1F5F9' },
        ],
        imageUrl: 'assets/opt/1_d585e56e.webp',
        imageAlt:
          'Рекламный постер Wahib Center с выразительным фотомонтажом о скорости печати',
        mockupUrl: 'assets/opt/social_mockup_06_wahib_express.webp',
        mockupAlt:
          'Мокап публикации Facebook страницы Wahib Center с креативом о скорости полиграфии',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-web-dev-course-campaign',
        indexNumber: '07',
        title: 'Курс веб-разработки и ИИ — Wahib Center',
        subtitle: 'Постер: «От идеи в голове — к сайту в интернете» (HTML · CSS · JS)',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'digital-visuals',
        categoryLabel: catLabel('digital-visuals'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Технологичный рекламный постер курса веб-разработки Wahib Center с неоновым 3D-макетом ноутбука, интерактивным дашбордом и блоками преимуществ.',
        challenge:
          'Визуально раскрыть стек веб-разработки (HTML, CSS, JavaScript, Charts) и показать практический результат обучения.',
        solution:
          'Выстроена тёмно-фиолетовая футуристичная сцена с интерфейсом дашборда и чёткими неоновыми карточками особенностей.',
        outcome:
          'Применялся в цифровой рекламе набора на курс веб-дизайна и фронтенда с ИИ.',
        role: 'Графический и UI/UX дизайнер',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Рекламный постер 1:1 для соцсетей',
          'Макет тёмного UI-дашборда на экране',
          'Иконки стека и линии инфографики',
          'Высококонтрастная арабская типографика',
        ],
        typographySpec: 'Технологичный арабский шрифт · Неоновые бейджи',
        gridSpec: '1:1 Соцсети · Курс Веб-ИИ',
        palette: [
          { name: 'Глубокий индиго', hex: '#0B0726' },
          { name: 'Электрик фиолет', hex: '#5B21B6' },
          { name: 'Голубой неон', hex: '#38BDF8' },
          { name: 'Белый интерфейс', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/8_be2bff9e.webp',
        imageAlt:
          'Постер Wahib Center для курса веб-дизайна и разработки с ноутбуком и интерфейсом дашборда',
        mockupUrl: 'assets/opt/social_mockup_07_wahib_web_dev.webp',
        mockupAlt:
          'Мокап поста Instagram аккаунта Wahib Center для курса веб-разработки и ИИ',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-educational-courses-grid',
        indexNumber: '08',
        title: 'Комплексная программа курсов — Wahib Center',
        subtitle: 'Постер-сетка: ICDL · Английский · Программирование (8–18) · Premiere',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Чистый четырёхмодульный информационный постер учебных направлений Wahib Center: ICDL, разговорный английский, программирование для детей со скидкой 30% и монтаж в Adobe Premiere.',
        challenge:
          'Объединить четыре разных курса, акционную скидку, адрес филиала и телефоны в одной чёткой квадратной сетке.',
        solution:
          'Спроектирована сбалансированная сетка 2×2 в фирменных синем и оранжевом цветах Wahib на белом фоне с тёмным адресным блоком.',
        outcome:
          'Использовался как единая карточка курсов для привлечения учеников и родителей.',
        role: 'Графический дизайнер и инфографика',
        tools: 'Adobe Illustrator · Photoshop',
        deliverables: [
          'Информационный постер 1:1 (4 карточки)',
          'Модульная вёрстка и значки дисциплин',
          'Иллюстрации и знак скидки 30%',
          'Контактный футер с адресом',
        ],
        typographySpec: 'Читаемый арабский гротеск · Сетка 2×2',
        gridSpec: '1:1 Соцсети и печать · Гид курсов',
        palette: [
          { name: 'Королевский синий', hex: '#0057A8' },
          { name: 'Учебный оранжевый', hex: '#F59E0B' },
          { name: 'Графитовый футер', hex: '#1E293B' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/6_6c985d69.webp',
        imageAlt:
          'Постер Wahib Center с сеткой из 4 курсов: ICDL, английский, программирование для детей и монтаж Premiere',
        mockupUrl: 'assets/opt/social_mockup_08_wahib_courses_grid.webp',
        mockupAlt:
          'Мокап публикации Facebook страницы Wahib Center с комплексной сеткой учебных курсов',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'wahib-adult-coding-transformation',
        indexNumber: '09',
        title: 'Кампания старта в коде +18 — Wahib Center',
        subtitle: 'Диагональный фотомонтаж: «Опыт не нужен — нужно решение начать»',
        client: 'Wahib Computer Services Center',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Рекламный креатив с диагональным разделением кадра для аудитории 18+: переход от первых шагов дома к профессиональной работе в современном IT-офисе.',
        challenge:
          'Мотивировать взрослых новичков начать путь в программировании без страха перед отсутствием опыта.',
        solution:
          'Совмещены тёплая домашняя сцена и неоновый IT-офис через светящийся циановый срез, дополненные значком 18+ и янтарной рамкой CTA.',
        outcome:
          'Ключевой креатив таргетированной рекламы на программы переквалификации и кода для взрослых.',
        role: 'Графический дизайнер и мастер коллажа',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Диагональный сплит-фотомонтаж 1:1',
          'Двухтональная цветокоррекция',
          'Значок 18+ и неоновая рамка призыва',
          'Интеграция белого логотипа Wahib',
        ],
        typographySpec: 'Крупный арабский акцент · Белый + Янтарь',
        gridSpec: '1:1 Соцсети · Диагональный сплит',
        palette: [
          { name: 'Студийный тёмный', hex: '#13161E' },
          { name: 'Неоновый циан', hex: '#06B6D4' },
          { name: 'Янтарный CTA', hex: '#F59E0B' },
          { name: 'Яркий белый', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/7_a6e9c624.webp',
        imageAlt:
          'Рекламный постер Wahib Center с диагональным сплитом для курсов программирования 18+',
        mockupUrl: 'assets/opt/social_mockup_09_wahib_adult_coding.webp',
        mockupAlt:
          'Мокап поста Instagram аккаунта Wahib Center с кампанией программирования для взрослых 18+',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'mostaqbal-sabah-soliman-sharia',
        indexNumber: '10',
        title: 'Преподаватель Сабах Солиман — Al-Mostaqbal Center',
        subtitle: 'Постер для соцсетей · Шариатские науки (старт с 1/7)',
        client: 'Образовательный центр «Аль-Мустакбаль»',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Персональный промо-постер преподавателя шариатских наук Сабах Солиман для образовательного центра «Аль-Мустакбаль» в синей неоновой айдентике.',
        challenge:
          'Сделать акцент на преподавателе, предмете и дате запуска набора в единой узнаваемой сетке центра.',
        solution:
          'Портретная ретушь на глубоком синем фоне с лампой Эдисона, неоновой арабской типографикой и рваной нижней полосой контактов.',
        outcome:
          'Использовался в рекламной кампании по набору учащихся на новый семестр.',
        role: 'Графический дизайнер и ретушёр',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Квадратный промо-постер 1:1',
          'Вырезка портрета и студийный свет',
          'Неоновая арабская типографика',
          'Единый контактный футер центра',
        ],
        typographySpec: 'Арабский неоновый дисплей · Рукописный акцент',
        gridSpec: '1:1 Соцсети · Айдентика Al-Mostaqbal',
        palette: [
          { name: 'Глубокий синий', hex: '#004E89' },
          { name: 'Акцентный оранжевый', hex: '#F97316' },
          { name: 'Ночной флот', hex: '#06101E' },
          { name: 'Светящийся циан', hex: '#38BDF8' },
        ],
        imageUrl: 'assets/opt/____________43a2c39e.webp',
        imageAlt:
          'Рекламный постер образовательного центра Al-Mostaqbal для преподавателя Сабах Солиман',
        mockupUrl: 'assets/opt/social_mockup_10_mostaqbal_sabah.webp',
        mockupAlt:
          'Мокап поста Facebook образовательного центра Al-Mostaqbal для преподавателя Сабах Солиман',
      },
      {
        id: 'mostaqbal-tarek-dawoud-english',
        indexNumber: '11',
        title: 'Преподаватель Тарек Дауд — Al-Mostaqbal Center',
        subtitle: 'Английский язык · Акция «Бесплатные занятия для средней школы»',
        client: 'Образовательный центр «Аль-Мустакбаль»',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Янтарно-оранжевый рекламный постер преподавателя английского языка Тарека Дауда с акцентом на бесплатные вводные занятия для средней школы.',
        challenge:
          'Выделить акционное предложение в рамках общей визуальной системы преподавательских постеров центра.',
        solution:
          'Вместо синей подложки введён тёплый янтарный световой столб, подкреплённый контрастным оранжевым бейджем акции.',
        outcome:
          'Повысил отклик учеников и родителей на регистрацию в группы английского языка.',
        role: 'Графический дизайнер и ретушёр',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Постер для соцсетей 1:1',
          'Тёплая цветокоррекция портрета',
          'Бейдж бесплатных занятий',
          'Координация с бренд-системой центра',
        ],
        typographySpec: 'Неоновый арабский шрифт · Оранжевый бейдж',
        gridSpec: '1:1 Соцсети · Янтарная серия',
        palette: [
          { name: 'Янтарный оранжевый', hex: '#EA580C' },
          { name: 'Тёмная карамель', hex: '#7C2D12' },
          { name: 'Синий логотип', hex: '#0057A8' },
          { name: 'Футер ночной', hex: '#06101E' },
        ],
        imageUrl: 'assets/opt/___________db816175.webp',
        imageAlt:
          'Рекламный постер центра Al-Mostaqbal для преподавателя английского языка Тарека Дауда',
        mockupUrl: 'assets/opt/social_mockup_11_mostaqbal_tarek.webp',
        mockupAlt:
          'Мокап поста Facebook центра Al-Mostaqbal для преподавателя английского Тарека Дауда',
      },
      {
        id: 'mostaqbal-faculty-quartet-senior',
        indexNumber: '12',
        title: 'Команда преподавателей (1) — Al-Mostaqbal Center',
        subtitle: 'Групповой постер: Физика · Арабский · Шариат · Философия',
        client: 'Образовательный центр «Аль-Мустакбаль»',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Групповой фотомонтаж четырёх ведущих преподавателей центра «Аль-Мустакбаль» на едином королевско-синем фоне с аккуратным выравниванием света и подписей.',
        challenge:
          'Объединить четыре разных студийных снимка в цельную композицию без различий по освещению и перспективе.',
        solution:
          'Проведена цветовая калибровка портретов и построена симметричная подпись дисциплин под каждым преподавателем.',
        outcome:
          'Стал центральным макетом презентации педагогического состава перед стартом 1/7.',
        role: 'Графический дизайнер и специалист по фотомонтажу',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Групповой композитный постер 1:1',
          'Согласование света и ретушь 4 портретов',
          'Выравнивание имён и предметов',
          'Интеграция эмблемы и контактов центра',
        ],
        typographySpec: 'Светящийся арабский гротеск · Калиграфия',
        gridSpec: '1:1 Соцсети · Квартет преподавателей',
        palette: [
          { name: 'Студийный синий', hex: '#004E89' },
          { name: 'Бренд оранжевый', hex: '#F59E0B' },
          { name: 'Ночной футер', hex: '#06101E' },
          { name: 'Неон циан', hex: '#38BDF8' },
        ],
        imageUrl: 'assets/opt/7_8883257f.webp',
        imageAlt:
          'Групповой постер центра Al-Mostaqbal с четырьмя преподавателями физики, арабского, шариата и философии',
        mockupUrl: 'assets/opt/social_mockup_12_mostaqbal_quartet_1.webp',
        mockupAlt:
          'Мокап публикации Facebook центра Al-Mostaqbal с первым групповым постером преподавателей',
      },
      {
        id: 'mostaqbal-faculty-quartet-team',
        indexNumber: '13',
        title: 'Команда преподавателей (2) — Al-Mostaqbal Center',
        subtitle: 'Групповой постер: Арабский · Физика · Психология · Биология',
        client: 'Образовательный центр «Аль-Мустакбаль»',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Второй групповой постер серии «Аль-Мустакбаль» с преподавателями арабского языка, физики, философии и биологии в едином стиле сетки.',
        challenge:
          'Выдержать строгую визуальную преемственность между парными групповыми постерами ленты.',
        solution:
          'Сохранены идентичные цветовые переходы, фоновая графика науки, композиция логотипа и рваная кромка футера.',
        outcome:
          'Сформирована цельная рекламная кампания для всех профильных классов центра.',
        role: 'Графический дизайнер и специалист по фотомонтажу',
        tools: 'Adobe Photoshop · Illustrator',
        deliverables: [
          'Серийный групповой постер 1:1',
          'Ретушь и свет для 4 портретов',
          'Подписи предметов и имён',
          'Брендированный контактный блок',
        ],
        typographySpec: 'Единая типографика серии · Синий + Золото',
        gridSpec: '1:1 Соцсети · Второй квартет',
        palette: [
          { name: 'Королевский синий', hex: '#0056A6' },
          { name: 'Акцент оранжевый', hex: '#F59E0B' },
          { name: 'Тёмный футер', hex: '#06101E' },
          { name: 'Чистый белый', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/6_261eb10b.webp',
        imageAlt:
          'Второй групповой постер центра Al-Mostaqbal с преподавателями арабского, физики, психологии и биологии',
        mockupUrl: 'assets/opt/social_mockup_13_mostaqbal_quartet_2.webp',
        mockupAlt:
          'Мокап публикации Facebook центра Al-Mostaqbal со вторым групповым постером преподавателей',
      },
      {
        id: 'corporate-brand-print-system',
        indexNumber: '14',
        title: 'Корпоративная айдентика и фольга',
        subtitle: 'Логотипы, полиграфия и световые вывески',
        client: 'Технологические и коммерческие бренды',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'hero',
        summary:
          'Фирменный стиль с космической точностью: тиснёный серебром логотип, чёрная полиграфия с координатной сеткой и карты спецификаций.',
        challenge:
          'Создать цельную айдентику, одинаково выразительную на тёмной бумаге, в тиснении фольгой и на световых вывесках.',
        solution:
          'Векторные модульные сетки в Illustrator с калибровкой серебряного тиснения и акцентного циана.',
        outcome:
          'Комплексный запуск бренда: деловая полиграфия, каталоги и световые акриловые конструкции.',
        role: 'Ведущий графический дизайнер',
        tools: 'Adobe Illustrator · InDesign · Acrobat Pro',
        deliverables: [
          'Векторный логотип и орбитальная сетка',
          'Полиграфия с серебряным тиснением',
          'Визитки и презентационные папки',
          'Спецификация световых вывесок',
        ],
        typographySpec: 'Chakra Petch · 8 колонок',
        gridSpec: 'DIN A4 / A5 · Фольга + CMYK',
        palette: [
          { name: 'Тёмный сланец', hex: '#14181F' },
          { name: 'Циан координат', hex: '#06B6D4' },
          { name: 'Серебро фольги', hex: '#CBD5E1' },
          { name: 'Глубокий чёрный', hex: '#07090E' },
        ],
        imageUrl: 'assets/opt/bento_identity_orbital_1796497806870.webp',
        imageAlt: 'Фирменный стиль на тёмном сланце с серебряным тиснением и циановой сеткой',
      },
      {
        id: 'one-gym-outdoor-banner',
        indexNumber: '15',
        title: 'Наружный баннер ONE GYM — Для мужчин и женщин',
        subtitle: 'Широкоформатный уличный баннер 200 × 100 см с рваной раздельной композицией',
        client: 'ONE GYM · Тренер Абдулла Хамди',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Уличный виниловый баннер 200 × 100 см в контрастном сочетании алого и угольно-чёрного с трафаретной типографикой и студийным фотомонтажом атлетов.',
        challenge:
          'Обеспечить максимальную читаемость с расстояния улицы, подчеркнуть двойной формат клуба и сделать контакты мгновенно заметными.',
        solution:
          'Применён жёсткий рваный сплит между красным и антрацитом, согласовано боковое освещение моделей и подготовлен печатный CMYK-макет в масштабе 1:1.',
        outcome:
          'Финальный производственный файл PDF, полностью готовый к широкоформатной печати на баннерном полотне.',
        role: 'Графический дизайнер и специалист по наружной рекламе',
        tools: 'Adobe Photoshop · Illustrator · Acrobat CMYK',
        deliverables: [
          'Фасадный баннер 200 × 100 см',
          'Фотомонтаж и цветокоррекция атлетов',
          'Трафаретный логотип и иконки',
          'Печатный PDF 1:1',
        ],
        typographySpec: 'Трафаретный гротеск + чистый арабский заголовок',
        gridSpec: '200 × 100 см · Наружный винил CMYK',
        palette: [
          { name: 'Алый акцент', hex: '#E82224' },
          { name: 'Матовый антрацит', hex: '#1F2024' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
          { name: 'Тёплый контур', hex: '#C85A32' },
        ],
        imageUrl: 'assets/opt/one_gym_banner_preview.webp',
        imageAlt:
          'Широкоформатный наружный баннер ONE GYM в красно-чёрной палитре с двумя атлетами и телефоном тренера',
        mockupUrl: 'assets/opt/one_gym_banner_mockup.webp',
        mockupAlt:
          'Реалистичный фасадный мокап баннера ONE GYM, закреплённого над входом в современный фитнес-клуб',
        liveUrl: 'assets/aistudio/ONE_GYM_9d81b8d9.pdf',
      },
      {
        id: 'soul-flow-wellness-banner',
        indexNumber: '16',
        title: 'Баннер события Soul Flow — Wellness Day',
        subtitle: 'Крупноформатный стенд 300 × 200 см в акварельной ботанической палитре',
        client: 'Soul Flow Yoga · Wellness Day',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Главный пресс-волл и событийный баннер 300 × 200 см, объединяющий линейную графику позы йоги, шалфейную акварель, иллюстрации ромашек и QR-бейдж Instagram.',
        challenge:
          'Сохранить спокойную, воздушную атмосферу велнес-дня в масштабе 3 × 2 метра при чётком считывании четырёх направлений и QR-кода.',
        solution:
          'Выстроена симметричная композиция на тёплом кремовом фоне с тонкой сеткой из четырёх пиктограмм и встроенным векторным QR для @SOUL.FLOWYOGAA.',
        outcome:
          'Готовый к печати макет пресс-волла 300 × 200 см для фотозоны и открытой площадки мероприятия.',
        role: 'Дизайнер событийной графики и широкоформатной печати',
        tools: 'Adobe Illustrator · Photoshop · Препресс',
        deliverables: [
          'Пресс-волл баннер 300 × 200 см',
          'Линейный символ йоги и волны',
          'Серия из 4 линейных иконок',
          'Интеграция векторного QR-кода',
        ],
        typographySpec: 'Антиква заголовков + каллиграфический скрипт',
        gridSpec: '300 × 200 см · Широкоформатная печать',
        palette: [
          { name: 'Шалфейный оливковый', hex: '#7A7D65' },
          { name: 'Тёплый кремовый', hex: '#F5F4EE' },
          { name: 'Песочный румянец', hex: '#DEC1A3' },
          { name: 'Ботанический туман', hex: '#C8D0C5' },
        ],
        imageUrl: 'assets/opt/soul_flow_banner_preview.webp',
        imageAlt:
          'Баннер мероприятия Soul Flow Wellness Day с акварельными цветами, символикой йоги и QR-кодом Instagram',
        mockupUrl: 'assets/opt/soul_flow_banner_mockup.webp',
        mockupAlt:
          'Реалистичный мокап пресс-волла Soul Flow Wellness Day на уличной ферменной сцене среди оливковых деревьев',
        liveUrl: 'assets/aistudio/Soul_Flow_BANNER_d85f4e2b.pdf',
      },
      {
        id: 'modern-islamic-print-board',
        indexNumber: '17',
        title: 'Архитектурный планшет — Modern Islamic Style',
        subtitle: 'Крупноформатная выставочная подача 140 × 100 см (CUC · Eng 203)',
        client: 'Факультет искусств и дизайна · City University of Cairo',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Презентационный архитектурно-интерьерный планшет 140 × 100 см, объединяющий разрезы A-A и B-B, планы этажей и освещения, фасадные виды и карту материалов.',
        challenge:
          'Разместить свыше 12 разноформатных чертежей, рендеров и диаграмм зонирования в строгой сетке без визуального шума.',
        solution:
          'Применена модульная композиция с верхней и нижней академическими линейками и деликатным фоновым паттерном арабской каллиграфии.',
        outcome:
          'Планшет подготовлен к широкоформатной плоттерной печати 140 × 100 см с сохранением мелкой технической графики.',
        role: 'Дизайнер презентационных планшетов и препресса',
        tools: 'Adobe InDesign · Photoshop · Illustrator',
        deliverables: [
          'Архитектурный планшет 140 × 100 см',
          'Компоновка разрезов и планов этажей',
          'Блок палитры материалов и фактур',
          'Печатный файл PDF 1:1',
        ],
        typographySpec: 'Академическая модульная сетка',
        gridSpec: '140 × 100 см · Плоттерная печать 1:1',
        palette: [
          { name: 'Каллиграфический песок', hex: '#DEC4B2' },
          { name: 'Тёмный эспрессо', hex: '#3A2319' },
          { name: 'Тёплый дуб', hex: '#7A5A3A' },
          { name: 'Светлая терракота', hex: '#EFE0D5' },
        ],
        imageUrl: 'assets/opt/modern_islamic_board_preview.webp',
        imageAlt:
          'Архитектурный презентационный планшет Modern Islamic Style с разрезами, планами и цветовой палитрой',
        mockupUrl: 'assets/opt/modern_islamic_board_mockup.webp',
        mockupAlt:
          'Реалистичный мокап архитектурного планшета Modern Islamic Style на деревянном мольберте в освещённой галерее',
        liveUrl: 'assets/aistudio/Sana_01f8c75c.pdf',
      },
      {
        id: 'almohandes-engineering-banner',
        indexNumber: '18',
        title: 'Al-Mohandes — Фасадный баннер инжиниринга и подряда',
        subtitle: 'Широкоформатный уличный баннер 300 × 100 см для инженерного бюро',
        client: 'Бюро Al-Mohandes Engineering & Contracting',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Широкоформатная уличная вывеска 300 × 100 см для инженерно-строительного бюро «Al-Mohandes»: отделка, лицензирование домов и заводов, легализация и усиление конструкций.',
        challenge:
          'Разместить развёрнутый перечень строительных услуг, имена руководителей и три телефона связи на длинном горизонтальном формате без визуальной перегрузки.',
        solution:
          'Построена волновая архитектурная композиция в глубоком сливовом цвете, отделяющая чистый белый текстовый блок от стеклянного небоскрёба.',
        outcome:
          'Готовый к уличной широкоформатной печати макет 1:1 с высокой читаемостью с противоположной стороны улицы.',
        role: 'Дизайнер наружной рекламы и препресса',
        tools: 'Adobe Illustrator · Photoshop · Outdoor Print PDF',
        deliverables: [
          'Фасадный баннер 300 × 100 см',
          'Компоновка услуг и контактов',
          'Цветоделение CMYK для наружной печати',
          'Печатный файл PDF 1:1',
        ],
        typographySpec: 'Мощный арабский акцидентный гротеск',
        gridSpec: '300 × 100 см · Уличный баннер 3:1',
        palette: [
          { name: 'Глубокий сливовый', hex: '#4B0E36' },
          { name: 'Инженерный бордо', hex: '#741958' },
          { name: 'Стеклянный голубой', hex: '#5893B0' },
          { name: 'Архитектурный белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/almohandes_engineering_banner_preview.webp',
        imageAlt:
          'Широкоформатный баннер Al-Mohandes Engineering с волновой сливовой графикой и стеклянным небоскрёбом',
        mockupUrl: 'assets/opt/almohandes_engineering_banner_mockup.webp',
        mockupAlt:
          'Реалистичный уличный мокап фасадной вывески Al-Mohandes Engineering над входом в современное офисное здание',
        liveUrl: 'assets/aistudio/______________0e113b37.pdf',
      },
      {
        id: 'tama-language-day-banner',
        indexNumber: '19',
        title: 'Международный день языка тама — Фестивальный баннер',
        subtitle: 'Вертикальный культурный постер 100 × 150 см · 10th of Ramadan City',
        client: 'Культурная инициатива · 10th of Ramadan City',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Торжественный вертикальный баннер 100 × 150 см к ежегодному Международному дню языка тама в Египте (28 октября 2026) под девизом «Наш язык — наша идентичность, наследие объединяет нас».',
        challenge:
          'Объединить флаг народа тама, египетский городской силуэт и символы письменности в ярком праздничном макете для печати.',
        solution:
          'Венчающий композицию флаг тама дополнен динамичными зелёными и жёлтыми мазками кисти, силуэтом города, пальмами, книгами и чернильницей с пером.',
        outcome:
          'Яркий культурный баннер с безупречной типографической иерархией, подготовленный к вертикальной широкоформатной печати.',
        role: 'Дизайнер событийной полиграфии',
        tools: 'Adobe Photoshop · Illustrator · CMYK Prepress',
        deliverables: [
          'Фестивальный баннер 100 × 150 см',
          'Композиция флага и наследия',
          'Иерархия даты и слогана события',
          'Печатный файл PDF 1:1',
        ],
        typographySpec: 'Крупная праздничная арабская типографика',
        gridSpec: '100 × 150 см · Вертикальный баннер 2:3',
        palette: [
          { name: 'Зелёный тама', hex: '#0E5A27' },
          { name: 'Солнечный жёлтый', hex: '#FACC15' },
          { name: 'Графитовый текст', hex: '#111827' },
          { name: 'Тёплый кремовый', hex: '#FFFDF5' },
        ],
        imageUrl: 'assets/opt/tama_language_day_banner_preview.webp',
        imageAlt:
          'Вертикальный баннер Международного дня языка тама 28 октября 2026 с флагом, книгами и городским пейзажем',
        mockupUrl: 'assets/opt/tama_language_day_banner_mockup.webp',
        mockupAlt:
          'Реалистичный мокап вертикального баннера Дня языка тама на уличной стойке на солнечной городской площади',
        liveUrl: 'assets/aistudio/_______42141a9c.pdf',
      },
      {
        id: 'morgana-seafood-banner',
        indexNumber: '20',
        title: 'Morgana Bahariya — Фасадный баннер рыбного ресторана 2.5 × 3.5 м',
        subtitle: 'Каллиграфический логотип-рыба и гигантская вывеска морепродуктов',
        client: 'Ресторан морепродуктов Morgana Bahariya',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'tall',
        containArtwork: true,
        summary:
          'Крупноформатный фасадный баннер 2.5 × 3.5 метра для рыбного ресторана «Morgana Bahariya» с авторским логотипом-силуэтом рыбы и витриной блюд на гриле, жареной рыбы и креветок.',
        challenge:
          'Сделать фасадную вывеску высотой 3.5 метра максимально аппетитной и информативной, выделив меню, банкетный отдел и номера доставки.',
        solution:
          'Сочетание глубокого морского мраморного фона с золотыми прожилками, каллиграфического логотипа на белом поле и симметричных медальонов блюд.',
        outcome:
          'Вывеска 250 × 350 см успешно отпечатана и смонтирована на фасаде с отличной видимостью днём и при ночной подсветке.',
        role: 'Дизайнер логотипов и крупноформатных вывесок',
        tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'Фирменный каллиграфический логотип-рыба',
          'Гигантский фасадный баннер 250 × 350 см',
          'Цветокоррекция фуд-фотографии',
          'Печатный файл PDF 1:1',
        ],
        typographySpec: 'Кастомный леттеринг Morgana + чистое меню',
        gridSpec: '250 × 350 см · Фасадный гигант 2.5 × 3.5 м',
        palette: [
          { name: 'Глубокий океан', hex: '#063B59' },
          { name: 'Морская бирюза', hex: '#0A6A80' },
          { name: 'Морское золото', hex: '#D4AF37' },
          { name: 'Жемчужный белый', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/morgana_seafood_banner_preview.webp',
        imageAlt:
          'Фасадный баннер 2.5 на 3.5 м ресторана Morgana Bahariya с логотипом-рыбой, золотым мрамором и блюдами из морепродуктов',
        mockupUrl: 'assets/opt/morgana_seafood_banner_mockup.webp',
        mockupAlt:
          'Реалистичный вечерний фасадный мокап гигантского баннера ресторана Morgana Bahariya над входом с подсветкой',
        liveUrl: 'assets/aistudio/_____2.5_3.5________8c355255.pdf',
      },
      {
        id: 'orbital-exhibition-posters',
        indexNumber: '21',
        title: 'Серия постеров «Орбитальный порядок»',
        subtitle: 'Выставочная швейцарская графика и типографика',
        client: 'Выставки дизайна и искусства',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'tall',
        summary:
          'Крупноформатные выставочные постеры со смелой гротескной типографикой и орбитальными схемами серебром и цианом.',
        challenge:
          'Перевести математические орбитальные диаграммы в выразительный плакатный формат для галерей.',
        solution:
          'Жёсткая модульная сетка, балансирующая массивные заголовки и пересекающиеся орбитальные траектории.',
        outcome:
          'Эталонная серия плакатов для культурных и технических выставок.',
        role: 'Плакатный дизайнер и типограф',
        tools: 'Adobe Illustrator · InDesign · Photoshop',
        deliverables: [
          'Плакат B1 для шелкографии',
          'Векторные орбитальные диаграммы',
          'Двуязычная модульная типографика',
          'Предпечатная подготовка',
        ],
        typographySpec: 'Сжатый гротеск · Сетка 6 рядов',
        gridSpec: '700 × 1000 мм · Циан + серебро',
        palette: [
          { name: 'Матовый чёрный', hex: '#0B0D12' },
          { name: 'Печатный циан', hex: '#22D3EE' },
          { name: 'Архивное серебро', hex: '#E2E8F0' },
          { name: 'Бетонный серый', hex: '#475569' },
        ],
        imageUrl: 'assets/opt/bento_poster_telemetry_1796497806194.webp',
        imageAlt: 'Выставочный графический постер на бетонной стене с орбитальными кругами',
      },
      {
        id: 'tactile-textile-print-suite',
        indexNumber: '22',
        title: 'Текстильная геометрия и буклеты',
        subtitle: 'Программирование ковровых узоров и титановые спецификации',
        client: 'Sundus Carpet Factory и дизайн-студии',
        year: '2025',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'tall',
        summary:
          'Перевод сложной космической и фрактальной геометрии в промышленные файлы для ткацких станков и каталоги образцов.',
        challenge:
          'Сохранить математическую точность симметрии при ограничениях ткацкого переплетения и палитры нитей.',
        solution:
          'Точная индексация цветов в текстильном CAD и оформление презентационных буклетов с металлической фурнитурой.',
        outcome:
          'Бесперебойное производство узоров на фабрике и эффектная подача образцов.',
        role: 'Графический и текстильный дизайнер',
        tools: 'Adobe Photoshop · Illustrator · Текстильный CAD',
        deliverables: [
          'Файлы узоров для станков',
          'Буклеты образцов с гравировкой',
          'Индексация производственных цветов',
          'Технические карты раппорта',
        ],
        typographySpec: 'Технический шрифт · Гравировка',
        gridSpec: '144-точечная фрактальная сетка',
        palette: [
          { name: 'Угольная ткань', hex: '#18181B' },
          { name: 'Шлифованный титан', hex: '#94A3B8' },
          { name: 'Карбон', hex: '#27272A' },
          { name: 'Чистый белый', hex: '#F1F5F9' },
        ],
        imageUrl: 'assets/opt/bento_textile_geometry_1796497807770.webp',
        imageAlt: 'Тёмный геометрический текстиль в буклете с титановой планкой и штангенциркулем',
      },
      {
        id: 'editorial-catalog-monograph',
        indexNumber: '23',
        title: 'Монография по космической архитектуре',
        subtitle: 'Многоколоночная вёрстка книг и препресс',
        client: 'Издательские и инженерные проекты',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'wide',
        summary:
          'Твёрдый переплёт и книжные развороты в Adobe InDesign с техническими чертежами и монохромной фотографией.',
        challenge:
          'Совместить плотные инженерные схемы с длинными текстами без перегрузки полосы.',
        solution:
          '12-модульная мастер-сетка в InDesign, ретушь в Photoshop и цветоделение PDF/X-1a.',
        outcome:
          'Идеально сбалансированный книжный макет без ошибок на допечатной проверке.',
        role: 'Дизайнер полиграфии и препресса',
        tools: 'Adobe InDesign · Photoshop · Acrobat Pro',
        deliverables: [
          'Мастер-сетки изданий',
          'Развороты со схемами и фото',
          'Чёрно-белая цветокоррекция',
          'Файлы для офсетной печати',
        ],
        typographySpec: 'Базовая сетка · InDesign',
        gridSpec: '210 × 280 мм · 12 модулей',
        palette: [
          { name: 'Анодированный металл', hex: '#1E293B' },
          { name: 'Слоновая кость', hex: '#F7F7F5' },
          { name: 'Графитовый', hex: '#27272A' },
          { name: 'Светлый металл', hex: '#CBD5E1' },
        ],
        imageUrl: 'assets/opt/bento_editorial_monograph_1796497806527.webp',
        imageAlt: 'Открытая книга с архитектурными чертежами на металлическом столе',
      },
      {
        id: 'product-packaging-artwork',
        indexNumber: '24',
        title: 'Акриловая упаковка и лайтбоксы',
        subtitle: 'Жёсткие коробки, лазерная гравировка и световые вывески',
        client: 'Розничные и технологические бренды',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        summary:
          'Матовая упаковка из чёрного и матового акрила с лазерной гравировкой в паре со световым коробом бренда.',
        challenge:
          'Объединить тактильную упаковку и уличные/интерьерные световые вывески в единый технологичный образ.',
        solution:
          'Точные развёртки в Illustrator, разметка под лазерную гравировку и LED-подсветку акрила.',
        outcome:
          'Готовые к производству макеты упаковки и световых вывесок.',
        role: 'Дизайнер упаковки и вывесок',
        tools: 'Adobe Illustrator · Photoshop · Acrobat Pro',
        deliverables: [
          'Развёртки коробок (Die-Lines)',
          'Макеты лазерной гравировки',
          'Чертежи акриловых лайтбоксов',
          'Коммерческая визуализация',
        ],
        typographySpec: 'Технический гротеск · Коды спецификаций',
        gridSpec: 'Коробка + Акриловый лайтбокс',
        palette: [
          { name: 'Матовый чёрный', hex: '#0F1115' },
          { name: 'Световой циан', hex: '#06B6D4' },
          { name: 'Матовый акрил', hex: '#94A3B8' },
          { name: 'Холодный свет', hex: '#E0F2FE' },
        ],
        imageUrl: 'assets/opt/bento_packaging_acrylic_1796497807285.webp',
        imageAlt: 'Чёрная и акриловая упаковка рядом со световым коробом с циановой подсветкой',
      },
      {
        id: 'baby-vit-pro-pharma-packaging',
        indexNumber: '25',
        title: 'Фарм-упаковка Baby vit Pro — Развёртка и 3D-мокап',
        subtitle: 'Двуязычная коробка 10 мл с 3D-визуализацией в закрытом виде',
        client: 'Al-Nahar Pharma · Производство Organix',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Разработка фармацевтической картонной упаковки для детских капель Baby vit Pro (10 мл): точный крой Die-Line и фотореалистичный 3D-мокап закрытых коробок с арабской и английской сторон.',
        challenge:
          'Уместить обязательную фармацевтическую информацию (таблицу Supplement Facts, дозировку, штрих-код и реквизиты NFSA) на компактной коробке 6.5 × 4 × 10 см в нежном детском стиле.',
        solution:
          'Выстроена мягкая пастельно-розовая композиция с облачными вырезами, точными линиями биговки и резки 1:1 и объёмной 3D-сборкой закрытой упаковки.',
        outcome:
          'Готовый к вырубке и офсетной печати макет в сопровождении наглядного 3D-мокапа для презентации клиенту.',
        role: 'Дизайнер фармацевтической упаковки',
        tools: 'Adobe Illustrator · Photoshop · 3D Packaging Mockup',
        deliverables: [
          'Двуязычный дизайн коробки (AR / EN)',
          'Крой и биговка 6.5 × 4 × 10 см (Die-Line)',
          '3D-мокап закрытых коробок с двух ракурсов',
          'Штрих-код и препресс CMYK PDF',
        ],
        typographySpec: 'Читаемая медицинская типографика',
        gridSpec: '6.5 × 4.0 × 10.0 см · Развёртка 27 × 27 см',
        palette: [
          { name: 'Пудровый розовый', hex: '#D981A6' },
          { name: 'Бордовый акцент', hex: '#9E2A58' },
          { name: 'Фарм-графит', hex: '#1E293B' },
          { name: 'Облачный белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/baby_vit_pro_dieline_preview.webp',
        imageAlt:
          'Плоская развёртка Die-Line упаковки Baby vit Pro 27 × 27 см с линиями резки, биговки и макетом на двух языках',
        mockupUrl: 'assets/opt/baby_vit_pro_pharmacy_mockup.webp',
        mockupAlt:
          'Реалистичный 3D-мокап закрытых коробок Baby vit Pro с арабской и английской сторон на мраморной стойке аптеки',
        liveUrl: 'assets/aistudio/D3_box_10_bc5b608f.pdf',
      },
      {
        id: 'protrac-brochure-dark-edition',
        indexNumber: '26',
        title: 'Брошюра PROTRAC Engineering — Тёмная медная серия',
        subtitle: 'Двухстраничный буклет формата A4 о ремонте спецтехники, компрессоров и гидравлики',
        client: 'PROTRAC Engineering · Каир, Наср-Сити',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Разработка фирменной двухстраничной брошюры A4 Landscape для инженерной компании PROTRAC в индустриальной тёмно-медной эстетике, подчёркивающей надёжность и тяжёлый промышленный профиль.',
        challenge:
          'Структурировать пять направлений сервиса (тяжёлая техника, воздушные компрессоры, гидравлика, погрузчики, снабжение), блок преимуществ и контакты в лаконичном развороте.',
        solution:
          'На обложке размещена иллюстрация промышленного компрессора в медных лучах, а внутренние полосы выстроены на контрасте глубокого чёрного фона, золотых шестерёнок и погрузчиков HYUNDAI / LONKING.',
        outcome:
          'Готовый к офсетной печати корпоративный буклет, формирующий уверенный B2B-образ компании.',
        role: 'Дизайнер полиграфии и корпоративных буклетов',
        tools: 'Adobe Illustrator · Photoshop · Print Spread Grid',
        deliverables: [
          'Двухстраничный разворот A4 Landscape (4 полосы)',
          'Препресс PDF в стандарте CMYK',
          'Иллюстрации техники и иконографика сервиса',
          'Вёрстка контактов и фирменной символики',
        ],
        typographySpec: 'Тяжёлый индустриальный дисплей + чистый гротеск',
        gridSpec: '29.7 × 21 см (2 двусторонних листа A4)',
        palette: [
          { name: 'Промышленный чёрный', hex: '#09090B' },
          { name: 'Инженерная медь', hex: '#D97706' },
          { name: 'Янтарный отлив', hex: '#9A3412' },
          { name: 'Технический белый', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/protrac_brochure_dark_spread.webp',
        imageAlt:
          'Обе страницы тёмной индустриальной брошюры PROTRAC Engineering с компрессором, списком услуг и погрузчиком',
        mockupUrl: 'assets/opt/protrac_brochure_dark_mockup.webp',
        mockupAlt:
          '3D-мокап в перспективе тёмной брошюры PROTRAC на сланцевом столе с согнутой обложкой и раскрытым разворотом',
        liveUrl: 'assets/aistudio/broch______6d592288.pdf',
      },
      {
        id: 'protrac-brochure-light-edition',
        indexNumber: '27',
        title: 'Брошюра PROTRAC Engineering — Светлая редакционная версия',
        subtitle: 'Альтернативный белый макет с закатной стройплощадкой для максимальной читаемости',
        client: 'PROTRAC Engineering · Каир, Наср-Сити',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Светлая редакционная версия двухстраничной брошюры PROTRAC Engineering на чистом белом фоне — практичное решение для офисных презентаций и экономичной тиражной печати.',
        challenge:
          'Сохранить масштаб и энергию строительной техники в светлой композиции без сплошной чёрной заливки.',
        solution:
          'Фотография экскаваторов и бульдозера на закате мягко переходит в белый лист с янтарной кромкой, дополненный ярким красным погрузчиком на второй странице.',
        outcome:
          'Заказчик получил две полноценные концепции (премиальную тёмную и деловую светлую) в едином брендовом стиле.',
        role: 'Дизайнер полиграфии и бренд-буклетов',
        tools: 'Adobe Illustrator · Photoshop · Editorial Layout',
        deliverables: [
          'Двухстраничная брошюра на чистом белом фоне',
          'Ретушь и мягкий градиентный переход фото',
          'Типографский макет PDF для печати',
          'Синхронизация иконок и шестерёнок бренда',
        ],
        typographySpec: 'Ультрачёткий чёрный гротеск на белом',
        gridSpec: '29.7 × 21 см (2 страницы A4 Landscape)',
        palette: [
          { name: 'Чистый белый', hex: '#FFFFFF' },
          { name: 'Индустриальный жёлтый', hex: '#F59E0B' },
          { name: 'Красный погрузчик', hex: '#DC2626' },
          { name: 'Графитовый чёрный', hex: '#111827' },
        ],
        imageUrl: 'assets/opt/protrac_brochure_light_spread.webp',
        imageAlt:
          'Обе страницы светлой белой брошюры PROTRAC Engineering с техникой на закате и красным вилочным погрузчиком',
        mockupUrl: 'assets/opt/protrac_brochure_light_mockup.webp',
        mockupAlt:
          '3D-мокап светлой брошюры PROTRAC на дубовом столе, показывающий одновременно согнутую обложку и внутренний разворот',
        liveUrl: 'assets/aistudio/broch______618859be.pdf',
      },
      {
        id: 'red-sea-medical-brochure',
        indexNumber: '28',
        title: 'Брошюра Red Sea Medical — Медицинское оборудование',
        subtitle: 'Двухстраничный каталог техники для операционных, реанимации и неонатологии',
        client: 'Red Sea Medical Equipment · 10th of Ramadan City',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Официальная двухстраничная брошюра-каталог компании Red Sea для поставки и обслуживания медоборудования: блок клиник-партнёров, 16 мировых брендов и каталог аппаратуры по 10 направлениям.',
        challenge:
          'Систематизировать десятки логотипов больниц, мировых производителей (Dräger, Philips, Storz, Medtronic, Olympus) и более 40 позиций сложной техники на одном аккуратном развороте.',
        solution:
          'Единая сине-голубая медицинская волна объединяет обложку с операционной и структурированный 10-секционный каталог (Orthopedic, Open Heart, NICU, Ventilators, Ultrasound, Diathermy).',
        outcome:
          'Представительный коммерческий буклет для участия в госпитальных тендерах и медицинских выставках.',
        role: 'Дизайнер медицинских каталогов и полиграфии',
        tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'Обложка с фото операционной и эмблемой бренда',
          'Сетка логотипов больниц и 16 мировых марок',
          'Каталог оборудования из 10 модульных секций',
          'Готовый к печати PDF A4 Landscape',
        ],
        typographySpec: 'Медицинская типографика AR / EN Sans',
        gridSpec: '29.7 × 21 см (10-секционный каталог)',
        palette: [
          { name: 'Глубокий медицинский синий', hex: '#0F3D6E' },
          { name: 'Светлый циан', hex: '#28A8DF' },
          { name: 'Стерильный белый', hex: '#FFFFFF' },
          { name: 'Технический сланец', hex: '#334155' },
        ],
        imageUrl: 'assets/opt/red_sea_medical_brochure_spread.webp',
        imageAlt:
          'Обе страницы брошюры Red Sea Medical со списком больниц, мировых брендов и 10 категориями медицинского оборудования',
        mockupUrl: 'assets/opt/red_sea_medical_brochure_mockup.webp',
        mockupAlt:
          '3D-мокап брошюры Red Sea Medical на светлой каменной столешнице со стоящей обложкой и раскрытым каталогом техники',
        liveUrl: 'assets/aistudio/___________________93286e6c.pdf',
      },
      {
        id: 'ucan-academy-brochure',
        indexNumber: '29',
        title: 'Брошюра UCAN Academy и UCMAS — Каталог курсов',
        subtitle: 'Двухстраничная учебная брошюра с цветными лентами и QR-навигацией по программам',
        client: 'U CAN Academy / UCMAS Egypt · 10th of Ramadan City',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двухстраничная печатная брошюра A4 для академии UCAN: 11 образовательных программ для детей 4–16 лет — от ментальной арифметики UCMAS и английского CEFR до робототехники Arduino, LEGO, программирования и ИИ — с отдельной QR-матрицей на обороте.',
        challenge:
          'Структурировать плотную сетку из 11 разновозрастных направлений так, чтобы родители за секунды находили нужный курс и могли сразу отсканировать его QR-ссылку.',
        solution:
          'Первая полоса организована наклонными лентами по цветовым блокам (маджента — языки и UCMAS, синий — программирование и STEAM, коралловый — наука, логопедия и летний лагерь), а оборот объединяет 7 QR-карточек и горячую линию 16145.',
        outcome:
          'Выразительный раздаточный буклет для школьных ярмарок и приёмной кампании филиала.',
        role: 'Дизайнер образовательной полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Print Spread Layout',
        deliverables: [
          'Двухполосная брошюра A4 Portrait под офсет',
          'Цветовое кодирование и иконографика 11 курсов',
          'Оборотная полоса с 7 QR-карточками и контактами',
          'Готовый к печати PDF CMYK высокого разрешения',
        ],
        typographySpec: 'Дружелюбный округлый AR + чёткий учебный EN Sans',
        gridSpec: '21 × 29.7 см (2 полосы · 11 программ + QR)',
        palette: [
          { name: 'Маджента UCAN', hex: '#C83E6B' },
          { name: 'Синий робототехники', hex: '#4B729E' },
          { name: 'Коралловый STEAM', hex: '#E76F51' },
          { name: 'Бумажный белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/ucan_academy_brochure_spread.webp',
        imageAlt:
          'Обе полосы брошюры UCAN Academy и UCMAS с описанием 11 учебных курсов, сеткой QR-кодов и номером 16145',
        mockupUrl: 'assets/opt/ucan_academy_brochure_mockup.webp',
        mockupAlt:
          '3D-мокап брошюры UCAN Academy в перспективе на тёплом дубовом столе с одновременным видом лицевой и оборотной полос',
        liveUrl: 'assets/aistudio/UCAN_1535d2dd.pdf',
      },
      {
        id: 'electric-fast-brochure',
        indexNumber: '30',
        title: 'Брошюра Electric Fast — Электромонтаж и слаботочные системы',
        subtitle: 'Двухстраничный корпоративный профиль для промышленных и госпроектов',
        client: 'Electric Fast Engineering · 10th of Ramadan & Giza',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Корпоративная двухстраничная брошюра A4 компании Electric Fast (поставка и монтаж электросетей низкого напряжения и слаботочных систем) с перечнем услуг, отраслей, портфелем объектов (Petrojet, Sumitomo, Sun Chemical, Военный комплекс) и реквизитами.',
        challenge:
          'Представить серьёзный инженерный бэкграунд, две ветки услуг, партнёров и стандарты безопасности в лаконичном развороте для директоров предприятий и госзаказчиков.',
        solution:
          'Фотообложка с инженером у распределительного щита и полосой из 5 принципов качества задаёт промышленный тон; внутри — сравнительные колонки услуг и центральная ось проектов госсектора и заводов.',
        outcome:
          'Официальный тендерный и презентационный буклет с коммерческой и налоговой регистрацией компании.',
        role: 'Дизайнер корпоративной и инженерной полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Corporate Print Grid',
        deliverables: [
          'Фотообложка у электрощита и панель 5 стандартов',
          'Разделённая сетка электромонтажа и слаботочки',
          'Блок ключевых объектов (Petrojet, Sumitomo) и партнёров',
          'Печатный PDF A4 Portrait со всеми реквизитами',
        ],
        typographySpec: 'Тяжёлые индустриальные заголовки + чистый технический набор',
        gridSpec: '21 × 29.7 см (2 полосы · Гос- и промсектор)',
        palette: [
          { name: 'Индустриальный тёмно-синий', hex: '#13263E' },
          { name: 'Сигнальный оранжевый', hex: '#E86320' },
          { name: 'Электрический голубой', hex: '#0EA5E9' },
          { name: 'Технический белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/electric_fast_brochure_spread.webp',
        imageAlt:
          'Две полосы брошюры инженерной компании Electric Fast с перечнем электроработ, слаботочных систем и портфелем заводов',
        mockupUrl: 'assets/opt/electric_fast_brochure_mockup.webp',
        mockupAlt:
          '3D-мокап брошюры Electric Fast в ракурсе на тёмной бетонной поверхности с видом обложки и списка проектов',
        liveUrl: 'assets/aistudio/______________9661c80d.pdf',
      },
      {
        id: 'requir-med-brochure',
        indexNumber: '31',
        title: 'Брошюра Requir Med — Лифлет медицинской дисконтной карты',
        subtitle: 'Трёхстворчатый лифлет (6 панелей) со скидками до 50% в клиниках и аптеках',
        client: 'Requir Med Healthcare Card · Al-Hegaz Mall',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двухсторонний трёхстворчатый лифлет A4 Landscape для семейной медицинской карты Requir Med: таблица 7 партнёрских госпиталей, макет карты участника (SN: RM-0000), QR-связь и 3-колоночный справочник из 29 клиник, лабораторий и аптек.',
        challenge:
          'Разместить 36 медицинских учреждений с адресами и двойными процентами скидок вместе с обложкой и макетом карты на складном буклете без визуального шума.',
        solution:
          'Внешняя сторона объединяет обложку, макет карты, QR-панель и таблицу госпиталей; внутренний разворот чётко разделён на 3 колонки («Клиники», «Лаборатории», «Аптеки») с цветными разделителями.',
        outcome:
          'Удобный карманный справочник для держателей карт и промо-раздачи в 10th of Ramadan City.',
        role: 'Дизайнер медицинских справочников и трифолдов',
        tools: 'Adobe Illustrator · Photoshop · Tri-fold Prepress',
        deliverables: [
          'Трёхстворчатый макет на 6 панелей A4 Landscape',
          'Макет семейной карты и QR-блок связи',
          'Верстка 36 контрагентов в таблично-колоночной сетке',
          'Готовый к фальцовке и печати PDF',
        ],
        typographySpec: 'Компактная справочная типографика высокой читаемости',
        gridSpec: '29.7 × 21 см (Трифолд · 6 панелей · 36 центров)',
        palette: [
          { name: 'Медицинский нэви', hex: '#162C4E' },
          { name: 'Небесно-голубой', hex: '#DCEEFF' },
          { name: 'Кардио-кармин', hex: '#E11D48' },
          { name: 'Клинический белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/requir_med_brochure_spread.webp',
        imageAlt:
          'Разворот трёхстворчатой брошюры Requir Med со списком 7 больниц, макетом карты и каталогом клиник, лабораторий и аптек',
        mockupUrl: 'assets/opt/requir_med_brochure_mockup.webp',
        mockupAlt:
          '3D-мокап трёхстворчатого лифлета Requir Med, демонстрирующий сложенную обложку и раскрытый 3-колоночный разворот',
        liveUrl: 'assets/aistudio/_________________a715ebd2.pdf',
      },
      {
        id: 'algawda-transport-business-card',
        indexNumber: '32',
        title: 'Визитка ALGAWDA Transport — Двусторонняя и 3D-мокап',
        subtitle: 'Представительская визитная карточка логистической компании (с 1984 г.) с QR-кодом',
        client: 'ALGAWDA Transportation Services · Д-р Ахмед Эль-Атаа',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя корпоративная визитка для генерального директора транспортно-логистической компании ALGAWDA (основана в 1984 году), объединяющая фирменную эмблему орла и литеры G, красный брендированный QR-код и реквизиты штаб-квартиры в 10th of Ramadan City.',
        challenge:
          'Подчеркнуть статус компании с 40-летней историей, чётко разделив персональные контакты руководителя (Dr. Ahmed Abdel Hamed Elataa, CEO) и общие каналы связи с QR-навигацией.',
        solution:
          'На лицевой стороне размещён крупный силуэт красного орла и лаконичная контактная строка генерального директора, а оборотная выстроена в строгой модульной сетке с адресом, двумя телефонами, соцсетями и кастомным QR-кодом.',
        outcome:
          'Готовый к офсетной печати макет CMYK 400 г/м², представленный в 3D-мокапе на тёмном сланце со шлифованным металлом.',
        role: 'Графический и полиграфический дизайнер',
        tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'Двусторонняя визитка 90 × 55 мм',
          'Векторная эмблема орла и стилизованный QR-код',
          'Двухстраничный PDF-макет для офсетной печати',
          '3D-мокап на поверхности сланца и стали',
        ],
        typographySpec: 'Арабский геометрический шрифт + Строгий гротеск',
        gridSpec: '90 × 55 мм · Двусторонняя CMYK · С 1984 г.',
        palette: [
          { name: 'Красный ALGAWDA', hex: '#C41E28' },
          { name: 'Тёмный индиго', hex: '#1D2537' },
          { name: 'Логистический серый', hex: '#4B5563' },
          { name: 'Белый картон', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/algawda_card_flat.webp',
        imageAlt:
          'Плоская развёртка лицевой и оборотной сторон визитки ALGAWDA Transportation Services с контактами CEO и QR-кодом',
        mockupUrl: 'assets/opt/algawda_card_mockup.webp',
        mockupAlt:
          'Реалистичный 3D-мокап двусторонней визитки ALGAWDA на тёмном сланце и шлифованном металле',
        liveUrl: 'assets/aistudio/Algawda_ae1510a1.pdf',
      },
      {
        id: 'wall-street-egypt-business-card',
        indexNumber: '33',
        title: 'Визитка Wall Street Egypt — Ашраф Гамаль Эль-Хаддад',
        subtitle: 'Корпоративная визитка морского экспедитора с эмблемой якоря WSE 2021',
        client: 'Wall Street Egypt Freight Forwarder Co. · Александрия',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя деловая визитка генерального директора транспортно-экспедиторской компании Wall Street Egypt в Александрии с классической морской эмблемой якоря и живым кистевым кольцом в сине-охристой палитре.',
        challenge:
          'Совместить солидную морскую символику портового экспедитора с компактной и легко читаемой типографикой для пяти каналов связи и адреса.',
        solution:
          'Асимметричная дуга с эффектом мазка разделяет имя и должность слева от аккуратного столбца контактных иконок справа, а на обороте по центру сияет герб WSE 2021 с якорем и канатом.',
        outcome:
          'Представительская полиграфия для портовых переговоров, оформленная в 3D-мокапе на тёплом дубовом столе у светлого камня.',
        role: 'Графический и бренд-дизайнер',
        tools: 'Adobe Illustrator · Photoshop · CMYK Print PDF',
        deliverables: [
          'Двусторонняя визитка 90 × 55 мм',
          'Морская эмблема якоря WSE 2021',
          'Векторные иконки связи и препресс PDF',
          '3D-мокап на дубовом столе',
        ],
        typographySpec: 'Антиквенная типографика + Элегантный курсив',
        gridSpec: '90 × 55 мм · Двусторонняя CMYK · WSE 2021',
        palette: [
          { name: 'Морской синий', hex: '#1F4E78' },
          { name: 'Охра янтарная', hex: '#E59C47' },
          { name: 'Тёмный флот', hex: '#1C2434' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/wallstreet_card_flat.webp',
        imageAlt:
          'Плоская развёртка двух сторон визитки Wall Street Egypt для Ашрафа Гамаля Эль-Хаддада с морским якорем WSE',
        mockupUrl: 'assets/opt/wallstreet_card_mockup.webp',
        mockupAlt:
          'Реалистичный 3D-мокап визитки Wall Street Egypt с обеих сторон на тёплой дубовой поверхности',
        liveUrl: 'assets/aistudio/Ashraf_Gamal_ff0af105.pdf',
      },
      {
        id: 'bahayatex-carpet-business-card',
        indexNumber: '34',
        title: 'Визитка BAHAYATEX — Производство ковров и ковролина',
        subtitle: 'Двуязычная визитка для филиалов в Сирии (Алеппо) и Египте (10th of Ramadan)',
        client: 'BAHAYATEX Carpet & Area Rug Industry',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя промышленная визитка ковровой фабрики BAHAYATEX: арабская сторона разделена на два равных блока для филиалов в Алеппо и городе 10th of Ramadan с государственными флагами, а английская украшена фотографией узорных ковровых рулонов.',
        challenge:
          'Уместить два международных адреса, четыре номера телефонов, сайт и почту на одной стороне без потери воздушности и читаемости.',
        solution:
          'Симметричная двухколоночная сетка с вертикальным разделителем и динамичной оранжево-синей волной снизу дополнена насыщенной кобальтовой обложкой с текстурой тканых ковров.',
        outcome:
          'Универсальная визитка для международных текстильных выставок, поданная в 3D-мокапе на столе из травертина рядом с синей шерстяной тканью.',
        role: 'Дизайнер корпоративной полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двуязычная визитка 90 × 55 мм (Сирия и Египет)',
          'Вёрстка контактов и флагов двух филиалов',
          'Композиция с ковровыми рулонами на обороте',
          '3D-мокап на травертине с текстильным образцом',
        ],
        typographySpec: 'Крупный арабский гротеск + Латинский без засечек',
        gridSpec: '90 × 55 мм · Филиалы Сирия и Египет · CMYK',
        palette: [
          { name: 'Королевский синий', hex: '#183482' },
          { name: 'Яркий оранжевый', hex: '#F38B15' },
          { name: 'Акцент флага', hex: '#D9222A' },
          { name: 'Белый матовый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/bahayatex_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки BAHAYATEX с адресами фабрик в Сирии и Египте и рулонами ковров',
        mockupUrl: 'assets/opt/bahayatex_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки BAHAYATEX на травертиновом столе шоурума рядом со сложенной синей тканью',
        liveUrl: 'assets/aistudio/BAHAY_TEX_ee0bc2c2.pdf',
      },
      {
        id: 'elsewedy-cables-business-card',
        indexNumber: '35',
        title: 'Визитка ELSEWEDY CABLES — Эссам Салех Мансур',
        subtitle: 'Корпоративная карта руководителя отдела локальных закупок (10th of Ramadan)',
        client: 'Elsewedy Cables · Elsewedy Electric',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя деловая визитка для отдела локальных закупок Elsewedy Cables в промышленной зоне A3 (10th of Ramadan City): чистая инженерная вёрстка с контактным блоком, фирменной серо-красной разделительной полосой и лаконичным оборотом с QR-кодом.',
        challenge:
          'Обеспечить максимальную читаемость плотного блока контактов (мобильный, городской, факс, e-mail и адрес завода) на чистом белом поле, сохранив связь с оборотом.',
        solution:
          'Асимметричная модульная композиция с логотипом ELSEWEDY CABLES слева и контактной таблицей справа, объединяемая сквозной серо-алой линией на обеих сторонах.',
        outcome:
          'Строгая индустриальная визитка для переговоров с поставщиками, представленная в 3D-мокапе на тёмном базальтовом камне с медной вставкой.',
        role: 'Дизайнер корпоративной айдентики и полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двусторонняя визитка 90 × 55 мм',
          'Модульная вёрстка контактов и логотипа',
          'QR-код официального сайта на обороте',
          '3D-мокап на тёмном базальте с медным акцентом',
        ],
        typographySpec: 'Чёткий инженерный гротеск (Swiss Sans)',
        gridSpec: '90 × 55 мм · CMYK Offset · 350 г/м²',
        palette: [
          { name: 'Алый Elsewedy', hex: '#C82333' },
          { name: 'Промышленный графит', hex: '#231F20' },
          { name: 'Серебристая сталь', hex: '#A6A8AB' },
          { name: 'Мелованный белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/elsewedyelectric_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки Elsewedy Cables с контактами Эссама Салеха Мансура и QR-кодом сайта',
        mockupUrl: 'assets/opt/elsewedyelectric_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Elsewedy Cables на тёмной базальтовой поверхности с медным акцентом',
        liveUrl: 'assets/aistudio/elsewedyelectric_7ad2c475.pdf',
      },
      {
        id: 'kandil-egypt-business-card',
        indexNumber: '36',
        title: 'Визитка KANDIL EGYPT — Industrial & Engineering Works',
        subtitle: 'Контрастный дизайн: функциональный светлый фасад и сплошной алый оборот',
        client: 'Kandil Egypt — Industrial & Engineering Works',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя корпоративная визитка отдела продаж Kandil Egypt (3-я промышленная зона, 10th of Ramadan City): структурированная белая лицевая сторона с QR-кодом и адресом завода, дополненная эффектным полностью запечатанным карминным оборотом.',
        challenge:
          'Соединить деловую практичность контактной стороны с ярким промышленным имиджем инженерного предприятия.',
        solution:
          'Жёсткая сетка на лицевой стороне с красной акцентной линейкой под заголовком и контрастный оборот со сплошной красной заливкой #ED1C24 и белой ромбовидной эмблемой.',
        outcome:
          'Выразительная инженерная визитка с высоким контрастом, поданная в 3D-мокапе на плите из архитектурного бетона.',
        role: 'Дизайнер промышленной полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двусторонняя визитка отдела продаж 90 × 55 мм',
          'Контрастная система «белый фасад / алый оборот»',
          'Вёрстка QR-кода и координат промзоны A4',
          '3D-мокап на архитектурном бетоне',
        ],
        typographySpec: 'Инженерный Display + чистый гротеск',
        gridSpec: '90 × 55 мм · Сплошная плашка · CMYK',
        palette: [
          { name: 'Алый Kandil', hex: '#ED1C24' },
          { name: 'Инженерный чёрный', hex: '#231F20' },
          { name: 'Стальной серый', hex: '#6B7280' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/kandil_card_flat.webp',
        imageAlt:
          'Развёртка визитки Kandil Egypt: лицевая сторона с данными Ислама Мохамеда и сплошной алый оборот с логотипом',
        mockupUrl: 'assets/opt/kandil_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Kandil Egypt с белой лицевой и алой оборотной сторонами на архитектурном бетоне',
        liveUrl: 'assets/aistudio/Kandil-_Islam_Mohamed_b758ccd9.pdf',
      },
      {
        id: 'mac-carpet-business-card',
        indexNumber: '37',
        title: 'Визитка MAC Carpet — Шоурум Al-Madina (Oriental Weavers)',
        subtitle: 'Визитка шоурума с трёхцветной волной бренда и Facebook QR-кодом',
        client: 'MAC Carpet (Oriental Weavers Group) — Al-Madina Showroom',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя визитка шоурума MAC Carpet (входящего в группу Oriental Weavers) в городе 10th of Ramadan: динамичная сине-красно-жёлтая волна, перекликающаяся с фирменной эмблемой MAC, и крупный QR-код со значком Facebook на обороте.',
        challenge:
          'Выделить локацию шоурума и телефоны клиентского сервиса для розничных и оптовых покупателей в живой фирменной палитре группы.',
        solution:
          'Плавная боковая волна на лицевой стороне обрамляет крупный арабский заголовок «معرض المدينة» и пиктограммы связи, а на обороте волна поддерживает центрированный QR-код.',
        outcome:
          'Дружелюбная и заметная визитка шоурума, представленная в 3D-мокапе на светлом дубовом столе выставочного зала.',
        role: 'Дизайнер коммерческой полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двусторонняя визитка шоурума 90 × 55 мм',
          'Пластичная трёхцветная волна бренда MAC',
          'Интеграция Facebook QR-кода на обороте',
          '3D-мокап на светлом дубовом столе шоурума',
        ],
        typographySpec: 'Крупный арабский акцидентный + двуязычный знак MAC',
        gridSpec: '90 × 55 мм · Четырёхцветная палитра · CMYK',
        palette: [
          { name: 'Королевский синий MAC', hex: '#004B87' },
          { name: 'Сигнальный красный', hex: '#E31E24' },
          { name: 'Золотой акцент', hex: '#F8D210' },
          { name: 'Изумрудный штрих', hex: '#007A3D' },
        ],
        imageUrl: 'assets/opt/mac_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки MAC Carpet с адресом шоурума в 10th of Ramadan и QR-кодом Facebook',
        mockupUrl: 'assets/opt/mac_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки шоурума MAC Carpet на светлой дубовой столешнице шоурума',
        liveUrl: 'assets/aistudio/Mac_card_90d5d7f4.pdf',
      },
      {
        id: 'pure-cosmetics-business-card',
        indexNumber: '38',
        title: 'Визитка PURE Masr — Натуральная косметика',
        subtitle: 'Геометрический оригами-дизайн для менеджера по закупкам (Мохамед Эль-Шафаей)',
        client: 'Pure Masr for Cosmetics (PURE Nature’s Purity)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя визитка косметического бренда PURE — Nature’s Purity (Pure Masr for Cosmetics): объёмные изумрудно-зелёные геометрические складки рассекают композицию на светлую зону с логотипом и тёмный графитовый блок контактов менеджера по закупкам.',
        challenge:
          'Передать природную чистоту косметического бренда, сохранив деловую строгость карточки менеджера по закупкам.',
        solution:
          'Многослойный диагональный сгиб с мягкими тенями создаёт эффект бумажного рельефа, а лицевая и оборотная стороны зеркально сбалансированы по светлому и тёмному полям.',
        outcome:
          'Контрастная имиджевая визитка для переговоров с поставщиками сырья и упаковки, представленная в 3D-мокапе на белом матовом мраморе Каррара.',
        role: 'Дизайнер айдентики и полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двусторонняя визитка 90 × 55 мм',
          'Изумрудная геометрическая пластика с объёмным светом',
          'Вёрстка контактов закупок на тёмном графитовом фоне',
          '3D-мокап на белом мраморе с оливковой каменной планкой',
        ],
        typographySpec: 'Двухконтрастный гротеск + фирменный знак PURE',
        gridSpec: '90 × 55 мм · Диагональное деление · CMYK',
        palette: [
          { name: 'Изумрудный PURE', hex: '#2D9B45' },
          { name: 'Светлый шалфей', hex: '#49A942' },
          { name: 'Матовый уголь', hex: '#1C1E1F' },
          { name: 'Белый мрамор', hex: '#F5F6F7' },
        ],
        imageUrl: 'assets/opt/pure_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки PURE Masr Cosmetics с контактами Мохамеда Эль-Шафаея и зелёными гранями',
        mockupUrl: 'assets/opt/pure_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки PURE Masr Cosmetics на матовом белом мраморе Каррара в мягком студийном свете',
        liveUrl: 'assets/aistudio/Pure_card_75756e1e.pdf',
      },
      {
        id: 'sn-hire-hr-business-card',
        indexNumber: '39',
        title: 'Визитка SN HIRE — Рекрутинг и HR-решения',
        subtitle: 'Монохромный минимализм для сооснователя компании (Невен Яссер Саад)',
        client: 'SN HIRE — Recruitment & HR Solutions',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Элегантная монохромная визитка каирского агентства SN HIRE (Recruitment & HR Solutions): архитектурная двойная монограмма S/N, тонкий вертикальный разделитель, деловые контакты сооснователя с LinkedIn и каллиграфическим слоганом «People. Talent. Growth.» plus QR-код на обороте.',
        challenge:
          'Сформировать премиальный консалтинговый образ исключительно средствами чёрно-белой типографики без единого цветового акцента.',
        solution:
          'Строгая двухмодульная сетка с воздушными полями на лицевой стороне и центральная монументальная композиция логотипа с Facebook QR-кодом на обороте.',
        outcome:
          'Лаконичная и статусная деловая карта для встреч с HR-директорами, поданная в 3D-мокапе на тёмном антрацитовом сланце со стальной вставкой.',
        role: 'Дизайнер корпоративной айдентики',
        tools: 'Adobe Illustrator · Typography Grid · Prepress PDF',
        deliverables: [
          'Монохромная двусторонняя визитка 90 × 55 мм',
          'Архитектурная вёрстка с контурной монограммой SN',
          'Интеграция LinkedIn и Facebook QR-кода',
          '3D-мокап на тёмном сланцевом столе руководителя',
        ],
        typographySpec: 'Тонкий геометрический гротеск + рукописный скрипт',
        gridSpec: '90 × 55 мм · Монохром · Бумага 400 г/м²',
        palette: [
          { name: 'Глубокий чёрный', hex: '#1A1A1A' },
          { name: 'Графитовый тон', hex: '#4B5563' },
          { name: 'Хромовая линия', hex: '#D1D5DB' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/snhire_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки SN HIRE для Невен Яссер Саад с монограммой и QR-кодом',
        mockupUrl: 'assets/opt/snhire_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки SN HIRE на тёмном антрацитовом сланцевом столе консалтингового офиса',
        liveUrl: 'assets/aistudio/SN_HIRE_Neven_29b4e9b6.pdf',
      },
      {
        id: 'elshams-plastic-business-card',
        indexNumber: '40',
        title: 'Визитка Elshams International — Пластик и импорт',
        subtitle: 'Промышленная карта с арабской каллиграфией и контактами коммерческого директора',
        client: 'Elshams International for Plastic and Import',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя промышленная визитка компании Elshams International for Plastic and Import (промзона 10th of Ramadan City, Шаркия): тёплая кремовая бумага, золотисто-янтарная каллиграфическая эмблема «Шамс» и глубокий тёмно-синий цвет шрифта для контактов коммерческого директора с QR-кодом.',
        challenge:
          'Сочетать утончённую арабскую каллиграфию товарного знака с плотной деловой информацией, адресом промзоны и крупным QR-кодом.',
        solution:
          'Крупный заголовочный блок сверху и акцентированная золотой линейкой должность по центру упорядочивают нижний блок пиктограмм и QR-кода, а оборот полностью отдан знаку SHAMS.',
        outcome:
          'Запоминающаяся промышленная визитка с тёплой золотисто-синей палитрой, поданная в 3D-мокапе на тёмно-синем камне с латунной инкрустацией.',
        role: 'Дизайнер промышленной полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двусторонняя визитка 90 × 55 мм для промсектора',
          'Сочетание каллиграфического знака с деловой сеткой',
          'Вёрстка контактов промцентра и QR-кода сайта',
          '3D-мокап на тёмно-синем камне с латунным акцентом',
        ],
        typographySpec: 'Арабская каллиграфия + жирный гротеск',
        gridSpec: '90 × 55 мм · Кремовый фон · CMYK',
        palette: [
          { name: 'Янтарный золото', hex: '#FDB913' },
          { name: 'Индиго корпоративный', hex: '#181B43' },
          { name: 'Тёплый кремовый', hex: '#F7F3EA' },
          { name: 'Тёмная охра', hex: '#C98A00' },
        ],
        imageUrl: 'assets/opt/elshams_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки Elshams International для инж. Мостафы Мохамеда и каллиграфическим оборотом',
        mockupUrl: 'assets/opt/elshams_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Elshams International for Plastic and Import на тёмно-синем камне с латунной планкой',
        liveUrl: 'assets/aistudio/shams2_36bd890d.pdf',
      },
      {
        id: 'al-shabrawy-restaurant-business-card',
        indexNumber: '41',
        title: 'Визитка ресторана Al Shabrawy — Маркетинг-директор',
        subtitle: 'Ресторанная айдентика с бордовым орнаментом и рельефной эмблемой (Шахер Абу Ростом)',
        client: 'Al Shabrawy Restaurant',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя ресторанная визитка сети Al Shabrawy для директора по маркетингу: деликатный растительный орнамент переходит из светлого кремово-розового поля в глубокий кармин через круглый медальон с эмблемой пламени, а оборот полностью решён в насыщенном бордовом цвете с надписью Sh shabrawy.',
        challenge:
          'Совместить богатый декоративный орнамент гостеприимства с безупречной читаемостью телефонов, WhatsApp и электронной почты.',
        solution:
          'Приглушённая пастельная подложка на белой части сохраняет высокий контраст антиквенной типографики и красных пиктограмм, а двойные белые линии связывают обе стороны.',
        outcome:
          'Выразительная тёплая визитка для сферы HoReCa, поданная в 3D-мокапе на плите из кремового травертина с ореховой планкой.',
        role: 'Дизайнер ресторанной полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двусторонняя визитка ресторана 90 × 55 мм',
          'Бесшовный орнамент и двойная рамка стыка',
          'Объёмная тень под круглой эмблемой пламени',
          '3D-мокап на тёплом травертине с ореховой вставкой',
        ],
        typographySpec: 'Классическая антиква + разрежённый капс',
        gridSpec: '90 × 55 мм · Сквозной орнамент · CMYK',
        palette: [
          { name: 'Бордовый Shabrawy', hex: '#B91C22' },
          { name: 'Коралловый орнамент', hex: '#DF5A5E' },
          { name: 'Нежный розовый', hex: '#F4D5D6' },
          { name: 'Глубокий графит', hex: '#1F2937' },
        ],
        imageUrl: 'assets/opt/shabrawy_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки ресторана Al Shabrawy для Шахера Абу Ростома и бордовый оборот',
        mockupUrl: 'assets/opt/shabrawy_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Al Shabrawy на тёплой травертиновой столешнице ресторанного зала',
        liveUrl: 'assets/aistudio/_________0caeab44.pdf',
      },
      {
        id: 'require-med-medical-business-card',
        indexNumber: '42',
        title: 'Визитка Require Med — Медицинское оборудование и услуги',
        subtitle: 'Медицинский дизайн с волнами и перечнем услуг на обороте (Мохамед Эль-Сайед)',
        client: 'Require Med for Medical Services',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двусторонняя визитка медицинской компании Require Med (поставка оборудования, страхование и патронаж на дому): символ сердца RM в заботливых руках, динамичные голубые и алые волны, контакты директора по маркетингу спереди и структурированный список услуг на арабском языке на обороте.',
        challenge:
          'Разместить перечень из четырёх медицинских направлений на арабском языке рядом с двуязычной эмблемой, сохранив ощущение стерильной чистоты.',
        solution:
          'Отделение правой синей зоны под чёткий белый перечень услуг на обороте и чистая белая вёрстка телефона и WhatsApp на лицевой стороне.',
        outcome:
          'Доверительная медицинская визитка для работы с клиниками и врачами, поданная в 3D-мокапе на стойке из платинового кориана со стальным кантом.',
        role: 'Дизайнер медицинской айдентики',
        tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
        deliverables: [
          'Двусторонняя медицинская визитка 90 × 55 мм',
          'Пересекающиеся волны в сине-алой палитре',
          'Арабский блок медицинских направлений на обороте',
          '3D-мокап на стойке ресепшена из матового кориана',
        ],
        typographySpec: 'Вытянутый арабский гротеск + чистый Sans',
        gridSpec: '90 × 55 мм · Волновое зонирование · CMYK',
        palette: [
          { name: 'Медицинский голубой', hex: '#2A93D5' },
          { name: 'Глубокий петроль', hex: '#0A6998' },
          { name: 'Акцент скорой помощи', hex: '#E12630' },
          { name: 'Стерильный белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/requiremed_card_flat.webp',
        imageAlt:
          'Развёртка лицевой и оборотной сторон визитки Require Med с контактами Мохамеда Эль-Сайеда и перечнем услуг',
        mockupUrl: 'assets/opt/requiremed_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Require Med на серой матовой стойке клиники с металлической окантовкой',
        liveUrl: 'assets/aistudio/__________________________ae117436.pdf',
      },
      {
        id: 'wahib-center-management-business-card',
        indexNumber: '43',
        title: 'Визитки руководства Wahib Center — Печать, IT и перевод',
        subtitle: 'Серия из 3 именных карт руководителей (Фади, Джордж, Майкл Вахиб) с тёмным оборотом',
        client: 'Wahib Center — Computers, Printing, Advertising & Translation',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Многоименная серия корпоративных визиток руководства центра Wahib (10th of Ramadan City, комплекс Абдель Максуд, д. 13), объединяющая карты Фади, Джорджа и Майкла Вахиб: фирменная каллиграфия с компьютерной мышью, QR-код Facebook, плашка адреса и глубокий графитовый оборот с перечнем услуг.',
        challenge:
          'Собрать три персональные карты руководства в единый допечатный макет, отражающий четыре направления центра: IT, полиграфию, рекламу и заверенный перевод.',
        solution:
          'Обтекаемый нижний тёмно-синий блок держит QR-код и скошенную плашку адреса, освобождая верхнее белое поле для имени и логотипа, а оборот закреплён общим макетом услуг.',
        outcome:
          'Готовый 6-страничный тиражный PDF для офсетной печати трёх комплектов визиток, представленный в 3D-мокапе на дубовом столе дизайн-студии.',
        role: 'Дизайнер айдентики и допечатной подготовки',
        tools: 'Adobe Illustrator · Prepress 6-Page PDF · Photoshop',
        deliverables: [
          'Серийная система визиток 90 × 55 мм для 3 руководителей',
          'Фирменная каллиграфия Wahib с компьютерной мышью',
          'Интеграция Facebook QR и плашки адреса филиала',
          '3D-мокап на светлом дубовом столе полиграфической студии',
        ],
        typographySpec: 'Авторская каллиграфия Wahib + технический Sans',
        gridSpec: '90 × 55 мм · 6-страничный тираж (3 имени) · CMYK',
        palette: [
          { name: 'Ночной индиго', hex: '#1E2638' },
          { name: 'Фирменный синий', hex: '#0D5CAB' },
          { name: 'Янтарный акцент', hex: '#F59E0B' },
          { name: 'Офсетный белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/wahib_card_flat.webp',
        imageAlt:
          'Развёртка визитки руководства Wahib Center (Фади, Джордж, Майкл Вахиб) с QR-кодом и тёмным оборотом услуг',
        mockupUrl: 'assets/opt/wahib_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Wahib Center на деревянном столе студии печати с синей стальной планкой',
        liveUrl: 'assets/aistudio/wahib_card_7b570725.pdf',
      },
      {
        id: 'abe-hatem-shawky-business-card',
        indexNumber: '44',
        title: 'Визитка Agricultural Bank of Egypt — Хатем Шавки',
        subtitle: 'Двуязычная представительская карта кредитного менеджера (Столичный филиал)',
        client: 'Agricultural Bank of Egypt (Банк الزراعي المصري)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Двуязычная двусторонняя визитка (английская и арабская стороны) для Хатема Шавки, руководителя кредитного отдела филиала Agricultural Bank of Egypt в финансовом районе Новой административной столицы, объединяющая белый верх с золотым колосом и изумрудно-зелёную нижнюю зону с водяным орнаментом.',
        challenge:
          'Разместить полные банковские реквизиты, добавочный номер, адрес банковского кластера Новой столицы и корпоративную почту на обеих языковых сторонах со строгой деловой солидностью.',
        solution:
          'Применён жёсткий горизонтальный разделитель: верхнее белое поле отдано двуязычному логотипу с золотым знаком колоса, а нижнее изумрудное поле структурировано тонкой вертикальной линией для контактов.',
        outcome:
          'Солидная банковская визитка для двусторонней офсетной печати, представленная в 3D-мокапе на представительском столе из тёмного ореха с вставкой из зелёного мрамора.',
        role: 'Дизайнер банковской айдентики и деловой полиграфии',
        tools: 'Adobe Illustrator · Photoshop · Prepress CMYK',
        deliverables: [
          'Двуязычная визитка 90 × 55 мм (английская / арабская стороны)',
          'Калибровка изумрудно-золотой палитры банка ABE',
          'Выравнивание контактов финансового района Новой столицы',
          '3D-мокап на столе руководителя из ореха и зелёного мрамора',
        ],
        typographySpec: 'Деловой гротеск + уравновешенный арабский шрифт',
        gridSpec: '90 × 55 мм · Двуязычный разворот · CMYK',
        palette: [
          { name: 'Изумруд ABE', hex: '#0E5B52' },
          { name: 'Золото колоса', hex: '#B58D3D' },
          { name: 'Глубокий хвойный', hex: '#09453E' },
          { name: 'Банковский белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/abe_card_flat.webp',
        imageAlt:
          'Развёртка двуязычной визитки Agricultural Bank of Egypt на имя Хатема Шавки (английская и арабская стороны)',
        mockupUrl: 'assets/opt/abe_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Agricultural Bank of Egypt на представительском ореховом столе с полосой изумрудного мрамора',
        liveUrl: 'assets/aistudio/________________________d509cf17.pdf',
      },
      {
        id: 'dibaj-gulf-abayas-business-card',
        indexNumber: '45',
        title: 'Визитка Dibaj Gulf Abayas — Бутик арабских абай',
        subtitle: 'Матовый угольный дизайн с авторской каллиграфией и QR-оборотом',
        client: 'Dibaj for Gulf Abayas (ديباج للعبايات الخليجي)',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Премиальная двусторонняя визитка бутика одежды в заливском стиле «Dibaj», построенная вокруг крупной белой каллиграфической надписи на глубоком матово-угольном фоне с контактами двух филиалов (Sednawi и Al-Roaa Mall) спереди и контрастным QR-кодом в скруглённой рамке на обороте.',
        challenge:
          'Передать эстетику роскоши восточного бутика и симметрично разместить адреса и телефоны двух торговых точек без перегрузки тёмного макета.',
        solution:
          'Арабский каллиграфический логотип вынесен в центр верхней композиции, номера филиалов выстроены симметрично в нижней полосе, а вся оборотная сторона посвящена крупному контрастному QR-коду.',
        outcome:
          'Выразительная бутиковая карточка, создающая ощущение премиальной ткани и быстрого цифрового перехода, поданная в 3D-мокапе на стойке из известняка с латунной планкой.',
        role: 'Дизайнер брендинга одежды и малых носителей',
        tools: 'Adobe Illustrator · Арабский леттеринг · Prepress PDF',
        deliverables: [
          'Визитка бутика 90 × 55 мм со сплошной угольной заливкой',
          'Композиция с авторской каллиграфией и контактами двух филиалов',
          'Крупный высококонтрастный QR-код на обороте',
          '3D-мокап на каменной стойке модного бутика с латунным кантом',
        ],
        typographySpec: 'Свободная каллиграфия Dibaj + чёткий арабский гротеск',
        gridSpec: '90 × 55 мм · Сплошная тёмная печать · CMYK',
        palette: [
          { name: 'Шёлковый графит', hex: '#231F20' },
          { name: 'Тёплый антрацит', hex: '#3D3738' },
          { name: 'Жемчужный серый', hex: '#E5E5E5' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/dibaj_card_flat.webp',
        imageAlt:
          'Развёртка визитки бутика Dibaj Gulf Abayas с каллиграфией, двумя филиалами и QR-кодом на угольном фоне',
        mockupUrl: 'assets/opt/dibaj_card_mockup.webp',
        mockupAlt:
          '3D-мокап визитки Dibaj Gulf Abayas на каменной стойке бутика с латунной планкой и абаями на заднем плане',
        liveUrl: 'assets/aistudio/___________3c690bbe.pdf',
      },
      {
        id: 'wahib-sundus-ui-web-design',
        indexNumber: '46',
        title: 'UI/UX и цифровые системы бренда',
        subtitle: 'Профиль Wahib 2026 и система отчётности Sundus',
        client: 'Wahib Center · Sundus Carpet Factory',
        year: '2026',
        category: 'digital-visuals',
        categoryLabel: catLabel('digital-visuals'),
        bentoSlot: 'panoramic',
        summary:
          'Адаптивные веб-профили и производственные дашборды в космической эстетике с реальным бэкендом на Supabase.',
        challenge:
          'Превратить бумажные каталоги и фабричные таблицы в быстрые тёмные веб-интерфейсы с мгновенной читаемостью.',
        solution:
          'Проектирование UI-сеток и разработка на HTML, CSS, JavaScript, Bootstrap и Supabase.',
        outcome:
          'Запущены рабочие веб-проекты, включая Wahib Profile 2026 и систему ежедневной отчётности Sundus.',
        role: 'UI/UX дизайнер и фронтенд-разработчик',
        tools: 'Photoshop · Illustrator · HTML/CSS/JS · Supabase',
        deliverables: [
          'Адаптивный веб-дизайн UI',
          'Дашборды и экспорт Excel/PDF',
          'Цифровые презентации брендов',
          'Графика для запусков',
        ],
        typographySpec: 'Chakra Petch · JetBrains Mono',
        gridSpec: '12-колоночная гибкая сетка',
        palette: [
          { name: 'Глубокий космос', hex: '#07090E' },
          { name: 'Циан телеметрии', hex: '#06B6D4' },
          { name: 'Карбоновая панель', hex: '#131B29' },
          { name: 'Белый экран', hex: '#F8FAFC' },
        ],
        imageUrl: 'assets/opt/bento_digital_hud_1796497807113.webp',
        imageAlt: 'Широкоформатный монитор с интерфейсом космической телеметрии и векторными схемами',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'youssef-vector-grid-specimen',
        indexNumber: '47',
        title: 'Студия Юссефа — Векторная сетка',
        subtitle: 'Интерактивный чертёж в эстетике космоса и инженерии',
        client: 'Авторская система · Юссеф Эль-Сайед',
        year: '2026',
        category: 'brand-identity',
        categoryLabel: catLabel('brand-identity'),
        bentoSlot: 'panoramic',
        summary:
          'Интерактивный векторный образец, объединяющий любовь к космосу и инженерии с графической точностью и геометрией.',
        challenge:
          'Передать личный визуальный почерк дизайнера через интерактивную геометрическую композицию.',
        solution:
          'Создан SVG-чертёж с отслеживанием координат курсора, орбитальными дугами и золотым сечением.',
        outcome:
          'Основа визуального языка портфолио, моушн-заставок и технических бренд-гайдов.',
        role: 'Графический дизайнер',
        tools: 'Illustrator Vector Math · After Effects · SVG',
        deliverables: [
          'Интерактивная сетка построения',
          'Координатная калибровка',
          'Основа для моушн-графики',
          'Системные цветовые токены',
        ],
        typographySpec: 'Chakra Petch · Координаты JetBrains Mono',
        gridSpec: 'Полярная + 12-колоночная сетка',
        palette: [
          { name: 'Глубокий космос', hex: '#07090E' },
          { name: 'Циан калибровки', hex: '#06B6D4' },
          { name: 'Линия сетки', hex: '#1E293B' },
          { name: 'Янтарный узел', hex: '#F59E0B' },
        ],
        imageAlt: 'Интерактивная векторная сетка с орбитальными дугами и координатами',
        isTypographicSpecimen: true,
      },
      {
        id: 'emite-industrial-racking-catalog',
        indexNumber: '48',
        title: 'Каталог EMIT.eg — Промышленные стеллажи и металл (24 стр.)',
        subtitle: 'Двуязычный технический каталог складских систем, доклевеллеров, лифтов и резервуаров',
        client: 'EMIT.eg Industrial & Trade · 10th of Ramadan City',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Разработка и вёрстка 24-страничного промышленного каталога (A4) для компании EMIT.eg, охватывающего паллетные и консольные стеллажи, рампы погрузки, гидравлические подъёмники, шкафы и металлические резервуары.',
        challenge:
          'Систематизировать разнородное тяжёлое оборудование, фотографии складов и таблицы грузоподъёмности в единый двуязычный каталог для инженеров и отделов снабжения.',
        solution:
          'Создана динамичная обложка с оранжево-синими гексагональными волнами и индустриальным фотомонтажом, дополненная строгой модульной сеткой и единым колонтитулом на всех 24 страницах.',
        outcome:
          'Официальный презентационный каталог для промышленных выставок, тендеров и оснащения логистических центров.',
        role: 'Дизайнер каталогов и допечатной подготовки',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'Печатный каталог 24 страницы A4 с двусторонней обложкой',
          'Развороты систем Selective, Drive-In и Cantilever',
          'Таблицы технических характеристик погрузочных рамп',
          'Готовый к офсетной печати макет CMYK PDF',
        ],
        typographySpec: 'Английские технические заголовки + арабские пояснения',
        gridSpec: '21 × 29.7 см (24 страницы · складское оборудование)',
        palette: [
          { name: 'Оранжевый EMIT', hex: '#F15A24' },
          { name: 'Стальной тёмно-синий', hex: '#132B49' },
          { name: 'Сетчатый синий', hex: '#0E5B9A' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/emite_catalog_covers_flat.webp',
        imageAlt:
          'Развёртка передней и задней обложек каталога EMIT.eg с оранжево-синими волнами и складом',
        mockupUrl: 'assets/opt/emite_catalog_mockup.webp',
        mockupAlt:
          '3D-мокап 24-страничного каталога EMIT.eg со стоящей обложкой и открытым разворотом стеллажных систем на тёмном столе',
        galleryImages: [
          {
            url: 'assets/opt/emite_catalog_mockup.webp',
            alt: '3D-мокап обложки и открытого разворота каталога EMIT.eg',
            label: '3D мокап обложки',
            isMockup: true,
          },
          {
            url: 'assets/opt/emite_catalog_covers_flat.webp',
            alt: 'Лицевая и задняя обложки каталога EMIT.eg',
            label: 'Обложка и тыл',
          },
          {
            url: 'assets/opt/emite_catalog_spread_01.webp',
            alt: 'Разворот систем Selective Racking и Drive-in Racking',
            label: 'Стеллажи (1–2)',
          },
          {
            url: 'assets/opt/emite_catalog_spread_02.webp',
            alt: 'Разворот консольных стеллажей и мобильной рампы погрузки с таблицей',
            label: 'Рампы и опоры (3–7)',
          },
          {
            url: 'assets/opt/emite_catalog_spread_03.webp',
            alt: 'Разворот гидравлических лифтов и металлических резервуаров',
            label: 'Лифты и баки (11–21)',
          },
        ],
        liveUrl: 'assets/aistudio/EMITE_accb83ba.pdf',
      },
      {
        id: 'babcock-brown-poultry-catalog',
        indexNumber: '49',
        title: 'Руководство Babcock Brown — El Banna Group / Misr Hatchery (41 стр.)',
        subtitle: 'Полный технический справочник на арабском языке с графиками роста и таблицами',
        client: 'El Banna Group · Misr Hatchery (с 1974) · 10th of Ramadan',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Верстка и оформление 41-страничного технического руководства по содержанию кросса ISA Babcock Brown для El Banna Group и Misr Hatchery: графики роста, программы освещения, температурные режимы и недельные таблицы продуктивности.',
        challenge:
          'Сверстать 41 страницу плотной зоотехнической документации и длинных таблиц показателей (от 1 до 90 недели) с высокой читаемостью для специалистов ферм.',
        solution:
          'Разработана чистая обложка с логотипами Misr Hatchery, El Banna Group и ISA Babcock, а внутренние страницы выстроены по строгой табличной сетке с диаграммами развития и сквозным нижним знаком.',
        outcome:
          'Настольное печатное пособие для птицеводческих хозяйств, стандартизирующее режимы кормления, освещения и продуктивности.',
        role: 'Дизайнер технических изданий и вёрстки RTL',
        tools: 'Adobe InDesign · Illustrator · Photoshop · Print Production',
        deliverables: [
          'Технический каталог-руководство 41 страница (вёрстка RTL)',
          'Оформление передней и задней обложек с брендингом El Banna Group и ISA',
          'Вёрстка таблиц выращивания и продуктивности (18–90 недель)',
          'Допечатный файл PDF высокого разрешения',
        ],
        typographySpec: 'Читаемая арабская типографика + табличные числовые колонки',
        gridSpec: 'Узкий книжный формат (41 страница · графики и таблицы)',
        palette: [
          { name: 'Зелёный El Banna', hex: '#3B9E44' },
          { name: 'Коричневый Babcock', hex: '#6D3E1C' },
          { name: 'Синий ISA', hex: '#0077B6' },
          { name: 'Тёплая бумага', hex: '#F6F3EC' },
        ],
        imageUrl: 'assets/opt/babcock_brown_catalog_covers_flat.webp',
        imageAlt:
          'Развёртка обложки 41-страничного руководства Babcock Brown для Misr Hatchery и El Banna Group',
        mockupUrl: 'assets/opt/babcock_brown_catalog_mockup.webp',
        mockupAlt:
          '3D-мокап 41-страничного руководства Babcock Brown со стоящей обложкой и открытым графиком роста на светлом каменном столе',
        galleryImages: [
          {
            url: 'assets/opt/babcock_brown_catalog_mockup.webp',
            alt: '3D-мокап руководства Babcock Brown с обложкой и графиком развития',
            label: '3D мокап обложки',
            isMockup: true,
          },
          {
            url: 'assets/opt/babcock_brown_catalog_covers_flat.webp',
            alt: 'Развёртка обложек El Banna Group и Misr Hatchery',
            label: 'Обложка и тыл',
          },
          {
            url: 'assets/opt/babcock_brown_catalog_spread_01.webp',
            alt: 'Кривая развития скелета и веса с таблицей периода выращивания',
            label: 'График роста и таблица',
          },
          {
            url: 'assets/opt/babcock_brown_catalog_spread_02.webp',
            alt: 'Сводные таблицы продуктивности на 18–90 неделях',
            label: 'Таблицы продуктивности',
          },
          {
            url: 'assets/opt/babcock_brown_catalog_spread_03.webp',
            alt: 'Режимы освещения, температуры и влажности',
            label: 'Свет и микроклимат',
          },
        ],
        liveUrl: 'assets/aistudio/Brown_All_5797b8d8.pdf',
      },
      {
        id: 'stars-metal-forming-catalog',
        indexNumber: '50',
        title: 'Каталог STARS — Металлообработка и нержавеющая сталь (40 стр.)',
        subtitle: 'Промышленный каталог ёмкостей из нержавейки, кухонного оборудования, стеллажей, перил и дверей',
        client: 'STARS Metal Forming & Trading (осн. 2017)',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Разработка и вёрстка 40-страничного промышленного каталога A4 для компании STARS Metal Forming & Trading: резервуары из нержавеющей стали, коммерческое кухонное оснащение, паллетные стеллажи, перегородки, перила и лифтовые двери.',
        challenge:
          'Объединить десятки реальных производственных фотоснимков и десять направлений металлообработки в единую высококонтрастную печатную систему для промышленных заказчиков.',
        solution:
          'Создана агрессивная красно-чёрная обложка с индустриальным коллажем проката и ковки, а внутренние развороты выстроены с помощью фирменных полукруглых лент-рамок, точечных сеток и строгих типографских акцентов.',
        outcome:
          'Ключевой презентационный инструмент отдела продаж на промышленных выставках и переговорах с подрядчиками, заводами и отелями.',
        role: 'Дизайнер промышленных каталогов и препресса',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Prepress',
        deliverables: [
          'Печатный каталог 40 страниц A4 (вёрстка RTL)',
          'Обложка и тыльная сторона с эмблемой звезды и шестерни STARS',
          'Развороты ёмкостей, кухонь, складских стеллажей, перил и дверей',
          'Финальный мастер-файл CMYK PDF для типографии',
        ],
        typographySpec: 'Крупные красные геометрические заголовки + списки услуг',
        gridSpec: '21 × 29.7 см (40 страниц · металлообработка)',
        palette: [
          { name: 'Сигнальный красный', hex: '#E31E24' },
          { name: 'Чугунный чёрный', hex: '#0A0A0A' },
          { name: 'Стальной антрацит', hex: '#262626' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/stars_catalog_covers_flat.webp',
        imageAlt:
          'Развёртка обложек 40-страничного каталога STARS Metal Forming в чёрно-красной гамме',
        mockupUrl: 'assets/opt/stars_catalog_mockup.webp',
        mockupAlt:
          '3D-мокап 40-страничного каталога STARS со стоящей обложкой и разворотом кухонного оборудования и стеллажей',
        galleryImages: [
          {
            url: 'assets/opt/stars_catalog_mockup.webp',
            alt: '3D-мокап обложки и разворота кухонь и стеллажей каталога STARS',
            label: '3D мокап обложки',
            isMockup: true,
          },
          {
            url: 'assets/opt/stars_catalog_covers_flat.webp',
            alt: 'Передняя и задняя обложки каталога STARS Metal Forming',
            label: 'Обложка и тыл',
          },
          {
            url: 'assets/opt/stars_catalog_spread_01.webp',
            alt: 'Разворот перечня услуг и резервуаров из нержавеющей стали',
            label: 'Услуги и баки (5–6)',
          },
          {
            url: 'assets/opt/stars_catalog_spread_02.webp',
            alt: 'Парный разворот кухонного оборудования и складских стеллажей',
            label: 'Кухни и стеллажи (9–14)',
          },
          {
            url: 'assets/opt/stars_catalog_spread_03.webp',
            alt: 'Разворот стеклянных перил и металлических дверей для лифтов и больниц',
            label: 'Перила и двери (27–36)',
          },
        ],
        liveUrl: 'assets/aistudio/Stars__5650ac06.pdf',
      },
      {
        id: 'wahib-print-profile-catalog',
        indexNumber: '51',
        title: 'Печатный профиль Wahib Center 2026 (буклет · 8 стр.)',
        subtitle: 'Корпоративное печатное издание об обучении, полиграфии, сертифицированном переводе и рекламе',
        client: 'Wahib Center (осн. 1998) · 3 филиала · 10th of Ramadan',
        year: '2026',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Дизайн и вёрстка 8-страничной печатной версии корпоративного профиля Wahib Center на 2026 год: компьютерные и языковые курсы, оперативная и офсетная полиграфия, нотариальный перевод, сервис техники и цифровой маркетинг.',
        challenge:
          'Структурировать пять разноплановых направлений центра с контактами трёх филиалов и QR-кодом в компактном 8-страничном буклете с единым ритмом.',
        solution:
          'Применены геометрические шестиугольные и диагональные рамки в фирменной палитре тёмно-синего, королевского синего и оранжевого цвета, подкреплённые фотографиями классов, печати и официального штампа перевода.',
        outcome:
          'Официальный печатный буклет для распространения в трёх филиалах, корпоративным партнёрам и студентам в городе 10-го Рамадана.',
        role: 'Дизайнер корпоративных профилей и печати',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Print',
        deliverables: [
          'Печатный корпоративный профиль 8 страниц A4 (RTL)',
          'Передняя и задняя обложки с адресами 3 филиалов и QR-кодом',
          'Тематические развороты по обучению, полиграфии, переводу и маркетингу',
          'Готовый к тиражированию макет CMYK PDF',
        ],
        typographySpec: 'Выразительные геометрические арабские заголовки и цветные маркеры списков',
        gridSpec: '21 × 29.7 см (8 страниц · печатный профиль компании)',
        palette: [
          { name: 'Глубокий тёмно-синий', hex: '#1B263B' },
          { name: 'Королевский синий Wahib', hex: '#0B56A4' },
          { name: 'Янтарный оранжевый', hex: '#F58220' },
          { name: 'Белый матовый лист', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/wahib_profile_catalog_covers_flat.webp',
        imageAlt:
          'Развёртка обложек печатного профиля Wahib Center 2026 в тёмно-синей, голубой и оранжевой гамме',
        mockupUrl: 'assets/opt/wahib_profile_catalog_mockup.webp',
        mockupAlt:
          '3D-мокап печатного профиля Wahib Center 2026 со стоящей обложкой и разворотом учебных и полиграфических услуг',
        galleryImages: [
          {
            url: 'assets/opt/wahib_profile_catalog_mockup.webp',
            alt: '3D-мокап обложки и разворота печатного буклета Wahib Center 2026',
            label: '3D мокап обложки',
            isMockup: true,
          },
          {
            url: 'assets/opt/wahib_profile_catalog_covers_flat.webp',
            alt: 'Задняя обложка с филиалами и QR-кодом и лицевая обложка Wahib Center',
            label: 'Обложка и тыл',
          },
          {
            url: 'assets/opt/wahib_profile_catalog_spread_01.webp',
            alt: 'Разворот образовательных программ (ICDL, языки, ИИ) и полиграфии',
            label: 'Курсы и печать (3–4)',
          },
          {
            url: 'assets/opt/wahib_profile_catalog_spread_02.webp',
            alt: 'Разворот сертифицированного перевода и сервисного обслуживания',
            label: 'Перевод и сервис (5–6)',
          },
          {
            url: 'assets/opt/wahib_profile_catalog_spread_03.webp',
            alt: 'Разворот офсетной печати, веб-дизайна и рекламных услуг',
            label: 'Реклама и маркетинг (7–8)',
          },
        ],
        liveUrl: 'assets/aistudio/Wahib_computer_profile_2026_-_print_eb6e254f.pdf',
      },
      {
        id: 'alqatr-almalaki-food-catalog',
        indexNumber: '52',
        title: 'Каталог Al-Qatr Al-Malaki Food Products (12 стр.)',
        subtitle: 'Продуктовый каталог натурального мёда, муфаки, палестинского махтума, мугата, тахины и фиников',
        client: 'Al-Qatr Al-Malaki Food Products · 10th of Ramadan',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Дизайн и вёрстка 12-страничного печатного и цифрового каталога натуральной продукции бренда «Al-Qatr Al-Malaki»: муфака, ореховый мёд, палестинский махтум, кунжутная тахина, сахлеб, мугат и фаршированные финики.',
        challenge:
          'Систематизировать разнообразные баночные и лотковые позиции в тёплом аппетитном ритме, сохранив читаемость состава, пищевой ценности и способов приготовления.',
        solution:
          'Использована фирменная палитра королевского медового золота и тёмно-оливкового зелёного в сочетании с эмблемой сотовой баночки, предметной съёмкой и чёткими информационными блоками.',
        outcome:
          'Готовый коммерческий каталог формата A4 для дистрибьюторов, розничных сетей и продовольственных выставок.',
        role: 'Дизайнер продуктовых каталогов и печати',
        tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Print',
        deliverables: [
          'Печатный каталог 12 страниц A4 (RTL)',
          'Передняя обложка и иллюстрированная задняя обложка с сотами и пчелой',
          'Карточки продуктов с пищевыми таблицами и рецептами',
          'Готовый CMYK PDF файл для печати и рассылки',
        ],
        typographySpec: 'Крупные оливковые заголовки и контрастные блоки состава на золотом фоне',
        gridSpec: '21 × 29.7 см (12 страниц · продуктовый каталог)',
        palette: [
          { name: 'Королевский медовый', hex: '#DDA72E' },
          { name: 'Тёмно-оливковый', hex: '#1E2C1B' },
          { name: 'Янтарный мёд', hex: '#B9781D' },
          { name: 'Чистый белый лист', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/alqatr_catalog_covers_flat.webp',
        imageAlt:
          'Развёртка задней и лицевой обложек каталога Al-Qatr Al-Malaki с сотами, пчелой и баночкой палестинского махтума',
        mockupUrl: 'assets/opt/alqatr_catalog_mockup.webp',
        mockupAlt:
          '3D-мокап каталога Al-Qatr Al-Malaki со стоящей золотой обложкой и разворотом напитков мугат и сахлеб с орехами',
        galleryImages: [
          {
            url: 'assets/opt/alqatr_catalog_mockup.webp',
            alt: '3D-мокап обложки и разворота продуктового каталога Al-Qatr Al-Malaki',
            label: '3D мокап обложки',
            isMockup: true,
          },
          {
            url: 'assets/opt/alqatr_catalog_covers_flat.webp',
            alt: 'Иллюстрированная задняя обложка с сотами и лицевая обложка Al-Qatr Al-Malaki',
            label: 'Обложка и тыл',
          },
          {
            url: 'assets/opt/alqatr_catalog_spread_01.webp',
            alt: 'Страница муфаки с таблицей пищевой ценности и общая фотография всей линейки',
            label: 'Муфака и линейка (2–11)',
          },
          {
            url: 'assets/opt/alqatr_catalog_spread_02.webp',
            alt: 'Разворот мугата с орехами и сахлеба с орехами и способами приготовления',
            label: 'Мугат и сахлеб (4–8)',
          },
          {
            url: 'assets/opt/alqatr_catalog_spread_03.webp',
            alt: 'Разворот фиников с миндалём и кунжутом и чистой кунжутной тахины',
            label: 'Финики и тахина (7–10)',
          },
        ],
        liveUrl: 'assets/aistudio/_____________201ae9b3.pdf',
      },
      {
        id: 'zeina-behaviors-magazine',
        indexNumber: '53',
        title: 'Образовательный журнал «Поведение Зейны» (48 стр.)',
        subtitle: 'Просветительское издание по детской педагогике для Университета Айн-Шамс',
        client: 'Кафедра воспитания ребёнка · Университет Айн-Шамс',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Полный редакционный дизайн и вёрстка 48-страничного образовательного журнала «Поведение Зейны» (выпуск 2024–2025) при академическом кураторстве факультета специфического образования: гнев, упрямство, честность, инклюзия и личные границы.',
        challenge:
          'Превратить 48 страниц научной детской психологии и советов для родителей в живой, дружелюбный и визуально разнообразный журнал с иллюстрациями и QR-материалами.',
        solution:
          'Создана целостная пастельная система оформления в розовых и небесно-голубых тонах с персонажем Зейной, эффектами рваной бумаги, стикерами-заметками и интерактивными QR-кодами.',
        outcome:
          'Готовое академическое и семейное печатное издание для родителей, педагогов и профильных университетских проектов.',
        role: 'Дизайнер журналов и редакционной полиграфии',
        tools: 'Adobe InDesign · Illustrator · Photoshop · Editorial Print',
        deliverables: [
          'Журнал 48 страниц формата A4 (RTL)',
          'Передняя и задняя обложки со звёздным коллажем и персонажем Зейной',
          'Двухстраничное содержание, тематические рубрики и шкала оценки поведения',
          'Интеграция учебных QR-кодов и авторских скрапбук-элементов',
        ],
        typographySpec: 'Мягкие выразительные арабские заголовки и лёгкая для чтения вёрстка карточек',
        gridSpec: '21 × 29.7 см (48 страниц · иллюстрированный журнал)',
        palette: [
          { name: 'Нежный розовый пастель', hex: '#F3B5BC' },
          { name: 'Детский небесно-голубой', hex: '#CBE5EC' },
          { name: 'Тёплый коралловый', hex: '#D96B78' },
          { name: 'Графитовый текст', hex: '#26232B' },
        ],
        imageUrl: 'assets/opt/zeina_magazine_covers_flat.webp',
        imageAlt:
          'Развёртка обложек образовательного журнала «Поведение Зейны» 2024–2025 с эмблемой Университета Айн-Шамс',
        mockupUrl: 'assets/opt/zeina_magazine_mockup.webp',
        mockupAlt:
          '3D-мокап 48-страничного журнала «Поведение Зейны» со стоящей обложкой и открытым вступительным разворотом',
        galleryImages: [
          {
            url: 'assets/opt/zeina_magazine_mockup.webp',
            alt: '3D-мокап обложки и разворота образовательного журнала «Поведение Зейны»',
            label: '3D мокап обложки',
            isMockup: true,
          },
          {
            url: 'assets/opt/zeina_magazine_covers_flat.webp',
            alt: 'Задняя обложка с обращением редакции и QR-кодом и лицевая обложка журнала',
            label: 'Обложка и тыл',
          },
          {
            url: 'assets/opt/zeina_magazine_spread_01.webp',
            alt: 'Двухстраничное иллюстрированное содержание выпуска на цветных стикерах',
            label: 'Содержание выпуска (5–6)',
          },
          {
            url: 'assets/opt/zeina_magazine_spread_02.webp',
            alt: 'Вступительная статья выпуска и руководство по пониманию поведения ребёнка',
            label: 'Введение и поведение (1–2)',
          },
          {
            url: 'assets/opt/zeina_magazine_spread_03.webp',
            alt: 'Разворот об инклюзии детей с особыми потребностями и рубрика «Знаете ли вы?»',
            label: 'Особые дети и рубрика (31–32)',
          },
        ],
        liveUrl: 'assets/aistudio/__________62ef8967.pdf',
      },
      {
        id: 'lactoiron-supplement-bottle-label',
        indexNumber: '54',
        title: 'Этикетка БАД Lactoiron (10 капсул) — Круговая развёртка и 3D-мокап',
        subtitle: 'Двуязычная аптечная этикетка 360° с таблицей Supplement Facts, штрихкодом и 3D-визуализацией флаконов',
        client: 'ООО «Аль-Нахар Фарма» · Производство Organix',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Разработка круговой этикетки для фармацевтического флакона «Lactoiron» (10 капсул железа с лактоферрином и фолиевой кислотой), объединяющей выразительный визуал в бордово-золотой гамме со строгой регуляторной вёрсткой на арабском и английском языках.',
        challenge:
          'Компактно и читаемо разместить таблицу Supplement Facts, медицинские предупреждения, адреса завода и заказчика, регистрационный номер NFSA 2506/2021 и штрихкод на цилиндрической полосе без перегруза.',
        solution:
          'Три сбалансированных сектора: центральный тёмно-бордовый блок с визуалом эритроцитов и контрастным жёлтым заголовком Lactoiron, левый блок арабских инструкций и правый блок таблицы пищевой ценности со штрихкодом.',
        outcome:
          'Готовый к типографской печати CMYK-макет с точной 360° посадкой по окружности аптечного флакона.',
        role: 'Дизайнер фармацевтической упаковки и этикеток',
        tools: 'Adobe Illustrator · Photoshop · Cylindrical Print Layout',
        deliverables: [
          'Круговая двуязычная этикетка 360° (AR / EN)',
          'Центральный композиционный арт с эритроцитами и тёмной волной',
          'Вёрстка Supplement Facts, штрихкода EAN-13 и кода NFSA 2506/2021',
          'Двухракурсный студийный 3D-мокап флаконов с ребристыми крышками',
        ],
        typographySpec: 'Чистая фармацевтическая типографика + акцентный заголовок Lactoiron',
        gridSpec: '160 × 50 мм · 3-секторная круговая развёртка 360°',
        palette: [
          { name: 'Аптечный бордовый', hex: '#7A0D18' },
          { name: 'Глубокий кармин', hex: '#B91C2E' },
          { name: 'Акцентный золотой', hex: '#FDE047' },
          { name: 'Жемчужный HDPE', hex: '#F7F5F1' },
        ],
        imageUrl: 'assets/opt/lactoiron_label_flat.webp',
        imageAlt:
          'Плоская круговая развёртка этикетки Lactoiron с арабскими инструкциями, центральной бордовой панелью и таблицей Supplement Facts',
        mockupUrl: 'assets/opt/lactoiron_label_mockup.webp',
        mockupAlt:
          '3D-мокап двух белых флаконов Lactoiron: передний флакон с бордовым арт-лицом и второй с таблицей Supplement Facts',
        galleryImages: [
          {
            url: 'assets/opt/lactoiron_label_mockup.webp',
            alt: 'Студийный 3D-мокап флаконов препарата Lactoiron в двух ракурсах',
            label: '3D-мокап флакона',
            isMockup: true,
          },
          {
            url: 'assets/opt/lactoiron_label_flat.webp',
            alt: 'Полная плоская печатная этикетка Lactoiron форматом 160 × 50 мм',
            label: 'Плоская развёртка',
          },
        ],
        liveUrl: 'assets/aistudio/10_b2332545.pdf',
      },
      {
        id: 'baby-vit-pro-dropper-label',
        indexNumber: '55',
        title: 'Этикетка флакона-капельницы Baby Vit PRO (10 мл)',
        subtitle: 'Круговая микро-этикетка для тёмного янтарного стеклянного флакона на арабском и английском языках',
        client: 'ООО «Аль-Нахар Фарма» · Производство Organix',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Дизайн круговой этикетки для стеклянного янтарного флакона с пипеткой объёмом 10 мл детского витамина D3 «Baby Vit PRO» в единой нежно-розовой эстетике с наружной картонной коробкой.',
        challenge:
          'Обеспечить безупречную читаемость возрастной дозировки (1–12 месяцев, 5 капель в день, использовать в течение 60 дней) и номера NFSA 7557/2023 на ультракомпактной поверхности флакона 10 мл.',
        solution:
          'Симметричное триптих-решение: с обоих торцов размещены арабский и английский фасады с облачным вырезом и фото малыша, а центральная белая зона полностью отдана под инструкции и предупреждения.',
        outcome:
          'Серийно готовая круговая этикетка, гармонично сидящая на тёмно-янтарном стекле с резиновой пипеткой.',
        role: 'Дизайнер фармацевтической упаковки',
        tools: 'Adobe Illustrator · Photoshop · Packaging Micro-Layout',
        deliverables: [
          'Круговая этикетка 360° для флакона-капельницы 10 мл',
          'Два равноправных фасада на арабском и английском языках',
          'Центральная панель инструкций с фигурными облаками',
          '3D-мокап парных янтарных флаконов с пипетками',
        ],
        typographySpec: 'Мягкие детские заголовки + разборчивый медицинский шрифт для мелкого кегля',
        gridSpec: '100 × 30 мм · круговая микро-этикетка 10 мл',
        palette: [
          { name: 'Детский пастельный розовый', hex: '#D883A8' },
          { name: 'Ягодный акцент', hex: '#9E2A58' },
          { name: 'Янтарное стекло', hex: '#632908' },
          { name: 'Облачный белый', hex: '#FFFFFF' },
        ],
        imageUrl: 'assets/opt/baby_vit_pro_label_flat.webp',
        imageAlt:
          'Плоская развёртка этикетки Baby Vit PRO 10 мл с английским, арабским фасадами и центральной таблицей применения',
        mockupUrl: 'assets/opt/baby_vit_pro_label_mockup.webp',
        mockupAlt:
          '3D-мокап двух тёмных янтарных флаконов с пипетками Baby Vit PRO 10 мл, демонстрирующих оба языковых фасада',
        galleryImages: [
          {
            url: 'assets/opt/baby_vit_pro_label_mockup.webp',
            alt: '3D-мокап янтарных стеклянных флаконов-капельниц Baby Vit PRO 10 мл',
            label: '3D-мокап капельницы',
            isMockup: true,
          },
          {
            url: 'assets/opt/baby_vit_pro_label_flat.webp',
            alt: 'Полная развёртка круговой этикетки Baby Vit PRO 100 × 30 мм',
            label: 'Плоская развёртка',
          },
        ],
        liveUrl: 'assets/aistudio/D3_labil_10_cc502aca.pdf',
      },
      {
        id: 'egybest-juice-label-series',
        indexNumber: '56',
        title: 'Серия этикеток соков EGY BEST — Линейка из 6 вкусов',
        subtitle: 'Единая упаковочная система для экспортных соков: манго, гуава, коктейль, апельсин-морковь, яблоко и апельсин',
        client: 'Sierra Company · Экспорт для Zad Al-Khairat (Себха)',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'panoramic',
        containArtwork: true,
        summary:
          'Создание системной линейки этикеток из 6 вкусов для бренда «EGY BEST Premium Quality Juice», объединяющей фирменную кобальтовую вертикальную ленту и круглую эмблему с сочными фотокомпозициями свежих фруктов.',
        challenge:
          'Сохранить мгновенную узнаваемость бренда во всех 6 позициях (манго, гуава, коктейль, апельсин + морковь, яблоко, апельсин), точно выстроив двуязычные составы, таблицы 100 мл и экспортные штрихкоды.',
        solution:
          'Фиксированная архитектурная сетка с вертикальной синей полосой EGY BEST, круглой зелёно-оранжевой эмблемой по центру и цветовым кодированием фона под каждый вкус для чёткой навигации на полке.',
        outcome:
          'Полностью унифицированная серия из 6 печатных макетов для промышленного розлива и экспорта с панорамной 3D-презентацией линейки.',
        role: 'Дизайнер системной упаковки и бренд-линеек',
        tools: 'Adobe Illustrator · Photoshop · Multi-SKU Prepress System',
        deliverables: [
          'Серия из 6 круговых этикеток для напитков (многостраничный PDF)',
          'Единая кобальтовая вертикальная полоса и круглый знак EGYBEST JUICE',
          'Фруктовый фуд-стайлинг и точная вёрстка составов и штрихкодов (AR / EN)',
          'Панорамный 3D-мокап всей линейки из 6 стеклянных бутылок',
        ],
        typographySpec: 'Крупный вертикальный логотип бренда + читаемые двуязычные названия вкусов',
        gridSpec: '120 × 40 мм · система из 6 экспортных SKU',
        palette: [
          { name: 'Кобальтовый синий', hex: '#0E4B9E' },
          { name: 'Яркий оранжевый', hex: '#F97316' },
          { name: 'Сочный лиственный', hex: '#4D9E38' },
          { name: 'Золотистый нектар', hex: '#F59E0B' },
        ],
        imageUrl: 'assets/opt/egybest_juice_flat_collection.webp',
        imageAlt:
          'Сводная таблица всех 6 вкусов соков EGY BEST: манго, гуава, коктейль, апельсин-морковь, яблоко и апельсин',
        mockupUrl: 'assets/opt/egybest_juice_mockup.webp',
        mockupAlt:
          'Панорамный 3D-мокап линейки из 6 стеклянных бутылок сока EGY BEST с натуральными цветами напитков и синими крышками',
        galleryImages: [
          {
            url: 'assets/opt/egybest_juice_mockup.webp',
            alt: 'Панорамный 3D-мокап всех 6 бутылок соков EGY BEST',
            label: '3D-линейка (6 бутылок)',
            isMockup: true,
          },
          {
            url: 'assets/opt/egybest_juice_flat_collection.webp',
            alt: 'Общий обзор всех 6 вкусовых этикеток соков EGY BEST в единой сетке',
            label: 'Все 6 вкусов',
          },
          {
            url: 'assets/opt/egybest_juice_mango_guava.webp',
            alt: 'Полная развёртка этикеток «Нектар Манго» и «Нектар Гуавы» с таблицами пищевой ценности',
            label: 'Манго и Гуава',
          },
          {
            url: 'assets/opt/egybest_juice_cocktail_carrot.webp',
            alt: 'Полная развёртка этикеток «Коктейль» и «Апельсин + Морковь»',
            label: 'Коктейль и Апельсин-Морковь',
          },
          {
            url: 'assets/opt/egybest_juice_apple_orange.webp',
            alt: 'Полная развёртка «Яблочного нектара» и детальный блок «Апельсинового нектара» с эмблемой',
            label: 'Яблоко и Апельсин',
          },
        ],
        liveUrl: 'assets/aistudio/egybest_juice_3b087e3c.pdf',
      },
      {
        id: 'yjf-best-chocolate-carton',
        indexNumber: '57',
        title: 'Гофрокороб YJF Best — Линейка Шоколад',
        subtitle: 'Промышленный дизайн упаковки 685 × 460 × 210 мм с иллюстрацией шефа и печатями 100% Natural',
        client: 'Фабрика YJF Best (10th of Ramadan City)',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        containArtwork: true,
        summary:
          'Разработка промышленной развёртки и фирменного оформления транспортного короба YJF Best Chocolate (685 × 460 × 210 мм) с глубокими шоколадными боковинами, классической гравюрой шеф-повара и двуязычными знаками качества «100% Natural طبيعي».',
        challenge:
          'Обеспечить высокую заметность бренда на складах и в оптовых поставках при сохранении строгой технологичности флексо/офсетной печати на крупногабаритном картоне.',
        solution:
          'Плавные волны какао-оттенка (#5B3210) обрамляют центральное белое поле с чётким контурным портретом шефа и оранжевой лентой YJF Best, а торцевая сторона 460 мм аккуратно отведена под промышленный адрес и манипуляционные пиктограммы.',
        outcome:
          'Полностью выверенный крой и допечатная подготовка макета для серийного производства с реалистичным 3D-мокапом штабелированных коробов.',
        role: 'Дизайнер промышленной упаковки и препресс-инженер',
        tools: 'Adobe Illustrator · CorelDRAW · Carton Dieline & Print Prepress',
        deliverables: [
          'Двухпанельный макет короба (лицо 685 × 210 мм и торец 460 × 210 мм)',
          'Оранжевая лента YJF Best, векторная графика шефа и печати 100% Natural',
          'Вёрстка производственного адреса на арабском языке и транспортных знаков',
          '3D-мокап штабелированной тары + плоская развёртка и полный PDF',
        ],
        typographySpec: 'Фирменный латинский гротеск в ленте + чёткий арабский шрифт для реквизитов',
        gridSpec: '685 × 460 × 210 мм · оптовый транспортный короб',
        palette: [
          { name: 'Тёмный шоколад какао', hex: '#5B3210' },
          { name: 'Яркий оранжевый', hex: '#F15A29' },
          { name: 'Мелованный картон', hex: '#FFFFFF' },
          { name: 'Технический зелёный', hex: '#00A650' },
        ],
        imageUrl: 'assets/opt/yjf_best_chocolate_flat.webp',
        imageAlt:
          'Плоская развёртка и размерная сетка короба YJF Best Шоколад 685 × 460 × 210 мм',
        mockupUrl: 'assets/opt/yjf_best_chocolate_mockup.webp',
        mockupAlt:
          '3D-мокап двух штабелированных коробов YJF Best Шоколад в студии с лицевой и боковой сторонами',
        galleryImages: [
          {
            url: 'assets/opt/yjf_best_chocolate_mockup.webp',
            alt: '3D-мокап коробов YJF Best Шоколад с акцентом на иллюстрацию шефа и боковые реквизиты',
            label: '3D-мокап короба',
            isMockup: true,
          },
          {
            url: 'assets/opt/yjf_best_chocolate_flat.webp',
            alt: 'Полная плоская развёртка короба YJF Best Шоколад 685 × 460 × 210 мм',
            label: 'Плоская развёртка',
          },
        ],
        liveUrl: 'assets/aistudio/JYF_Best_Choclate_b3f8cc76.pdf',
      },
      {
        id: 'yjf-best-crema-carton',
        indexNumber: '58',
        title: 'Гофрокороб YJF Best — Линейка Крема',
        subtitle: 'Упаковка для линейки Crema размером 650 × 400 × 210 мм в насыщенном алом решении',
        client: 'Фабрика YJF Best (10th of Ramadan City)',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        containArtwork: true,
        summary:
          'Парный дизайн промышленного короба для кремовой линейки YJF Best (650 × 400 × 210 мм), адаптирующий единую архитектуру бренда в контрастную алую палитру с приглушённым терракотовым акцентом ленты.',
        challenge:
          'Обеспечить безошибочную визуальную дифференциацию от шоколадной линейки на конвейере и складе при сохранении единого семейного облика YJF Best.',
        solution:
          'Замена цветовой доминанты на чистый красный (#E31E24) для боковых волн и штрихового портрета шефа в сочетании с тёплой терракотовой лентой и идентичным расположением печатей качества и адреса.',
        outcome:
          'Согласованная двухпродуктовая серия транспортной тары, готовая к тиражной вырубке и печати, дополненная студийным 3D-мокапом.',
        role: 'Дизайнер промышленной упаковки и бренд-систем',
        tools: 'Adobe Illustrator · CorelDRAW · Dieline Prepress',
        deliverables: [
          'Полный чертёж печати короба Crema (650 × 210 мм и 400 × 210 мм)',
          'Красная цветовая схема линейки и переработка иллюстрации шефа',
          'Торцевая панель с адресом производства и пиктограммами хранения',
          'Студийный 3D-мокап тары + плоский макет и исходный PDF',
        ],
        typographySpec: 'Единая гарнитура ленты YJF Best + читаемая маркировка груза',
        gridSpec: '650 × 400 × 210 мм · короб линейки Crema',
        palette: [
          { name: 'Яркий алый', hex: '#E31E24' },
          { name: 'Тёплая терракота', hex: '#BE6564' },
          { name: 'Чистый белый', hex: '#FFFFFF' },
          { name: 'Графитовый текст', hex: '#1A1A1A' },
        ],
        imageUrl: 'assets/opt/yjf_best_crema_flat.webp',
        imageAlt:
          'Плоская развёртка короба YJF Best Crema с габаритами 650 × 400 × 210 мм',
        mockupUrl: 'assets/opt/yjf_best_crema_mockup.webp',
        mockupAlt:
          '3D-мокап штабелированных красных коробов YJF Best Crema с чёткой боковой маркировкой',
        galleryImages: [
          {
            url: 'assets/opt/yjf_best_crema_mockup.webp',
            alt: '3D-мокап красных коробов YJF Best Crema в студийном освещении',
            label: '3D-мокап короба',
            isMockup: true,
          },
          {
            url: 'assets/opt/yjf_best_crema_flat.webp',
            alt: 'Полная развёртка печати короба YJF Best Crema 650 × 400 × 210 мм',
            label: 'Плоская развёртка',
          },
        ],
        liveUrl: 'assets/aistudio/JYF_Best_Crema_b58860bf.pdf',
      },
      {
        id: 'nanoplast-fridge-jug-packaging',
        indexNumber: '59',
        title: 'Упаковка кувшина для холодильника NanoPlast 0.6 л',
        subtitle: 'Розничный вкладыш-этикетка для узкого рифлёного кувшина 0.6 Liter FRIDGE JUG',
        client: 'NanoPlast Homeware & Plastics',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'wide',
        containArtwork: true,
        summary:
          'Дизайн розничного упаковочного вкладыша для узкого кувшина NanoPlast объёмом 0,6 л, сочетающий свежее фото наливающейся воды на контрастном голубо-маджентовом градиенте и лаконичный блок преимуществ эргономичного корпуса.',
        challenge:
          'Выделить товар на полках хозтоваров в компактном вертикальном формате 1:2, мгновенно считывая бренд NanoPlast, объём 0.6 Liter и ключевые свойства для двери холодильника.',
        solution:
          'Размещение логотипа с зелёным листом и семью звёздами в верхней белой плашке, динамичный диагональный поток воды на фоне яркого градиента и красный акцентный квадрат «0.6 Liter» над чистой типографической зоной FRIDGE JUG.',
        outcome:
          'Выразительный и высококонтрастный розничный макет, дополненный студийным 3D-мокапом самого прозрачного рифлёного кувшина рядом с фирменной упаковкой.',
        role: 'Дизайнер розничной упаковки и товаров для дома',
        tools: 'Adobe Photoshop · Illustrator · Print Prepress',
        deliverables: [
          'Вертикальный печатный вкладыш/короб 1:2 для розничной выкладки',
          'Композиция с логотипом NanoPlast, звёздами и динамичным кадром воды',
          'Акцентная плашка объёма 0.6 Liter и блок ключевых характеристик',
          '3D-мокап прозрачного рифлёного кувшина 0,6 л с упаковкой и исходным PDF',
        ],
        typographySpec: 'Крупный гротеск FRIDGE JUG + чёткий буллит-список преимуществ',
        gridSpec: 'Вертикальный формат 1:2 · 0.6 Liter Fridge Jug',
        palette: [
          { name: 'Свежий голубой', hex: '#1993C7' },
          { name: 'Энергичная маджента', hex: '#D81B60' },
          { name: 'Алый маркер объёма', hex: '#ED1C24' },
          { name: 'Лиственный NanoPlast', hex: '#76B838' },
        ],
        imageUrl: 'assets/opt/nanoplast_fridge_jug_flat.webp',
        imageAlt:
          'Полный плоский макет упаковки кувшина NanoPlast 0.6 Liter FRIDGE JUG',
        mockupUrl: 'assets/opt/nanoplast_fridge_jug_mockup.webp',
        mockupAlt:
          '3D-мокап прозрачного рифлёного кувшина для холодильника 0,6 л рядом с упаковкой NanoPlast',
        galleryImages: [
          {
            url: 'assets/opt/nanoplast_fridge_jug_mockup.webp',
            alt: '3D-мокап узкого рифлёного кувшина 0,6 л и фирменной упаковки NanoPlast',
            label: '3D-мокап кувшина и упаковки',
            isMockup: true,
          },
          {
            url: 'assets/opt/nanoplast_fridge_jug_flat.webp',
            alt: 'Полный печатный макет вкладыша NanoPlast 0.6 Liter FRIDGE JUG',
            label: 'Плоский макет',
          },
        ],
        liveUrl: 'assets/aistudio/nanoplast_9eb633c5.pdf',
      },
    ];
  }

  return [
    {
      id: 'wahib-ai-juniors-campaign',
      indexNumber: '01',
      title: 'Wahib Center — Juniors AI Campaign',
      subtitle: 'Social Media Poster: "The Future Under Construction" (Ages 8–16)',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Commercial social media poster designed for Wahib Center’s youth AI & programming track, blending moody studio lighting with crisp Arabic typography.',
      challenge:
        'Communicate AI and software engineering education for ages 8–16 with an immediate, trustworthy visual hook for parents on social feeds.',
      solution:
        'Art-directed a dramatic chiaroscuro composite of a young builder assembling an illuminated skyline, paired with amber and white Arabic headline hierarchy.',
      outcome:
        'Published as a primary social acquisition creative for Wahib Center in 10th of Ramadan City.',
      role: 'Graphic Designer & Social Campaign Art Director',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 Social Campaign Poster',
        'Composite Lighting & Photo Retouching',
        'Arabic Display Type Hierarchy',
        'Social Publishing Assets',
      ],
      typographySpec: 'Arabic Display Sans · High-Contrast Callouts',
      gridSpec: '1:1 Social Square · Wahib Campaign 2026',
      palette: [
        { name: 'Studio Charcoal', hex: '#0F1619' },
        { name: 'Signal Amber', hex: '#E08B1B' },
        { name: 'Circuit Cyan', hex: '#38BDF8' },
        { name: 'Headline White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/4_9c67152b.webp',
      imageAlt:
        'Social media poster designed for Wahib Computer Center promoting Juniors AI and Programming courses',
      mockupUrl: 'assets/opt/social_mockup_01_wahib_ai_juniors.webp',
      mockupAlt:
        'Instagram feed post mockup for @wahib.center showcasing the Juniors AI & Programming poster on a matte slate surface',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-offset-print-campaign',
      indexNumber: '02',
      title: 'Wahib Center — Offset Cards Promo',
      subtitle: 'Commercial Print Social Creative & Dual-Sided Card Mockup',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Promotional social media poster for Wahib Center’s offset business card printing offer, showcasing custom Arabic branding and dual-sided print mockups.',
      challenge:
        'Make the volume discount offer immediately scannable while highlighting the print clarity of Wahib’s dark and light business card system.',
      solution:
        'Paired a crisp white print canvas with a deep navy wave, vibrant promo orange callouts, geometric dot matrix, and an angled QR business card stack.',
      outcome:
        'Drove direct print inquiries and commercial branding orders across Wahib Center’s print & advertising desk.',
      role: 'Graphic & Print Advertising Designer',
      tools: 'Adobe Illustrator · Photoshop',
      deliverables: [
        '1:1 Commercial Promo Creative',
        'Dual-Sided Offset Business Card Layout',
        'Custom Wahib Mouse-Glyph Logotype',
        'Perforated Promo Badge Artwork',
      ],
      typographySpec: 'Geometric Arabic Promo · Asymmetric Grid',
      gridSpec: '1:1 Social Square · Wahib Offset Print',
      palette: [
        { name: 'Navy Print Ink', hex: '#1B2332' },
        { name: 'Promo Orange', hex: '#FF8C00' },
        { name: 'Wahib Royal Blue', hex: '#0057A8' },
        { name: 'Coated Stock White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/9_b249ceaf.webp',
      imageAlt:
        'Social media promotional poster for Wahib Computer Center featuring offset business card print mockups',
      mockupUrl: 'assets/opt/social_mockup_02_wahib_offset_cards.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Wahib Computer Center showcasing the offset business card promo on a calm limestone surface',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-cmyk-brand-vision',
      indexNumber: '03',
      title: 'Wahib Center — CMYK Brand Vision',
      subtitle: 'Social Poster: "Not Just Design — Your Signature!" (Print & Ad)',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Full-service campaign visual for Wahib Center illustrating the journey from an initial sketch on paper to vibrant CMYK print, brochures, and illuminated displays.',
      challenge:
        'Unify graphic design, offset printing, and commercial advertising inside one expressive focal metaphor.',
      solution:
        'Composted a 3D burst of CMYK ink ribbons rising from crisp stock alongside flying brochures, cards, and a luminous display board on matte charcoal.',
      outcome:
        'Deployed as a flagship social post defining Wahib Center’s end-to-end design and production capabilities.',
      role: 'Graphic Designer & Art Director',
      tools: 'Adobe Photoshop · Illustrator · 3D Compositing',
      deliverables: [
        '1:1 Flagship Brand Campaign Poster',
        '3D CMYK Ink & Print Composite',
        'Arabic Display Headline Lockup',
        'Service Banner System',
      ],
      typographySpec: 'Modern Arabic Display · High Contrast',
      gridSpec: '1:1 Social Square · Wahib CMYK',
      palette: [
        { name: 'Matte Studio Dark', hex: '#141518' },
        { name: 'Process Cyan', hex: '#00AEEF' },
        { name: 'Process Magenta', hex: '#EC008C' },
        { name: 'Wahib Amber', hex: '#F59E0B' },
      ],
      imageUrl: 'assets/opt/2_ef998940.webp',
      imageAlt:
        'Social media campaign poster for Wahib Computer Center with explosive CMYK ink splashes and flying print collateral',
      mockupUrl: 'assets/opt/social_mockup_03_wahib_cmyk_vision.webp',
      mockupAlt:
        'Instagram feed post mockup for @wahib.center presenting the CMYK brand vision poster in a realistic social card',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-first-impression-copper',
      indexNumber: '04',
      title: 'Wahib Foil Stationery — Copper Edition',
      subtitle: 'Poster: "First Impressions Don’t Get a Second Chance!"',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Luxury corporate stationery and print campaign showcase featuring copper-foiled black cards, geometric-lined envelopes, and tri-fold collateral for Wahib Center.',
      challenge:
        'Convince commercial clients that tactile stock, envelope lining, and foil finishing elevate brand authority before a word is spoken.',
      solution:
        'Presented matte-black foil-stamped cards and patterned envelopes with crisp calligraphic Arabic lettering.',
      outcome:
        'Elevated demand for bespoke corporate stationery and premium print finishes at Wahib Center.',
      role: 'Print & Packaging Graphic Designer',
      tools: 'Adobe Illustrator · Photoshop',
      deliverables: [
        '1:1 Luxury Print Social Poster',
        'Copper Foil Card & Envelope Artwork',
        'Tri-Fold Brochure Geometric Pattern',
        'Arabic Calligraphic Headline Lockup',
      ],
      typographySpec: 'Expressive Arabic Script · Amber Highlight',
      gridSpec: '1:1 Social Square · Wahib Foil Print',
      palette: [
        { name: 'Matte Charcoal Stock', hex: '#14171C' },
        { name: 'Burnished Copper', hex: '#D97706' },
        { name: 'Petrol Cobalt', hex: '#0F4C81' },
        { name: 'Textured Cream Paper', hex: '#F1EDE6' },
      ],
      imageUrl: 'assets/opt/3_e9949e8c.webp',
      imageAlt:
        'Wahib Computer Center social poster showcasing matte-black copper-foil business cards, lined envelopes, and printed folders',
      mockupUrl: 'assets/opt/social_mockup_04_wahib_copper_foil.webp',
      mockupAlt:
        'Instagram feed post mockup for @wahib.center displaying the copper-foil luxury stationery poster on a dark studio backdrop',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-first-impression-blue',
      indexNumber: '05',
      title: 'Wahib Corporate Print — Royal Blue Edition',
      subtitle: 'Poster: "First Impressions Don’t Get a Second Chance!"',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Royal blue edition of Wahib Center’s corporate print campaign featuring a floating hardcover folio, rolled stationery, envelopes, and stacked business cards.',
      challenge:
        'Showcase the breadth of corporate editorial & stationery print items in a single weightless studio composition.',
      solution:
        'Anchored a royal-blue embossed Wahib hardcover folio at center surrounded by coordinated amber-accented letterheads and card stacks.',
      outcome:
        'Anchored multi-channel brand print promotions targeting businesses across 10th of Ramadan City.',
      role: 'Corporate Print & Editorial Designer',
      tools: 'Adobe Illustrator · Photoshop',
      deliverables: [
        '1:1 Corporate Print Promo Poster',
        'Embossed Hardcover Folio Mockup',
        'Coordinated Envelopes & Card Stacks',
        'Arabic Calligraphic Campaign Headline',
      ],
      typographySpec: 'Expressive Arabic Display · High-Contrast Copy',
      gridSpec: '1:1 Social Square · Corporate Suite',
      palette: [
        { name: 'Royal Wahib Blue', hex: '#0056A6' },
        { name: 'Deep Navy Backdrop', hex: '#131B26' },
        { name: 'Warm Amber Trim', hex: '#E08B1B' },
        { name: 'Crisp Stock White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/5_7e5c4878.webp',
      imageAlt:
        'Wahib Computer Center social media poster displaying royal blue corporate stationery, hardcover folder, and envelopes',
      mockupUrl: 'assets/opt/social_mockup_05_wahib_royal_blue.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Wahib Computer Center presenting the royal blue corporate stationery suite',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-express-turnaround-ad',
      indexNumber: '06',
      title: 'Wahib Express Print — Turnaround Campaign',
      subtitle: 'Social Photo Composite: "Done Before You Even Think About It"',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'High-energy photo-manipulation social ad spotlighting Wahib Center’s 25+ years of speed and zero-hassle turnaround ("No more running around in circles").',
      challenge:
        'Stand out in crowded social feeds with relatable storytelling and humor highlighting fast print & document fulfillment.',
      solution:
        'Composited three expressive studio portraits holding print stacks and Wahib’s signature yellow folder under bold yellow outlined typography.',
      outcome:
        'Drove strong organic shares and local engagement for Wahib Center’s express print counter.',
      role: 'Graphic Designer & Photo Manipulator',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 Multi-Subject Photo Composite',
        'Color Grading & Depth Blur Blending',
        'High-Impact Arabic Outline Typography',
        'Branded Yellow Folder Integration',
      ],
      typographySpec: 'Heavy Outlined Arabic Display · Yellow Ink',
      gridSpec: '1:1 Social Square · Express Campaign',
      palette: [
        { name: 'Headline Yellow', hex: '#EAB308' },
        { name: 'Charcoal Shirt', hex: '#1F242B' },
        { name: 'Folder Ochre', hex: '#D6B87A' },
        { name: 'Document White', hex: '#F1F5F9' },
      ],
      imageUrl: 'assets/opt/1_d585e56e.webp',
      imageAlt:
        'Expressive photo-manipulation social media ad for Wahib Computer Center highlighting fast turnaround service',
      mockupUrl: 'assets/opt/social_mockup_06_wahib_express.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Wahib Computer Center showcasing the express turnaround print campaign',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-web-dev-course-campaign',
      indexNumber: '07',
      title: 'Wahib Center — Web & AI Dev Course',
      subtitle: 'Social Poster: "From an Idea in Your Mind to a Live Website"',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'digital-visuals',
      categoryLabel: catLabel('digital-visuals'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Futuristic violet-indigo social campaign visual for Wahib Center’s web design & AI-assisted coding track, featuring a glowing UI dashboard laptop and feature callouts.',
      challenge:
        'Translate technical full-stack web concepts (HTML, CSS, JS, interactive charts, clean code) into an inspiring visual promise for prospective students.',
      solution:
        'Built an illuminated violet laptop showcase anchored by neon tech badges and connected callout cards ("Clean Code", "Responsive Design", "User Friendly", "Interactive Charts").',
      outcome:
        'Anchored digital student acquisition campaigns for Wahib Center’s web development and AI curriculum.',
      role: 'Graphic & UI Visual Designer',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 Social Campaign Poster',
        'Glowing UI Dashboard Laptop Composite',
        'Tech Stack & Callout Icon System',
        'High-Contrast Arabic Display Lockup',
      ],
      typographySpec: 'Technical Arabic Display · Neon UI Badges',
      gridSpec: '1:1 Social Square · Web & AI Track',
      palette: [
        { name: 'Deep Violet Night', hex: '#0B0726' },
        { name: 'Electric Indigo', hex: '#5B21B6' },
        { name: 'Sky Neon Blue', hex: '#38BDF8' },
        { name: 'Crisp UI White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/8_be2bff9e.webp',
      imageAlt:
        'Social media poster for Wahib Computer Center promoting web design and AI development courses with a glowing UI laptop',
      mockupUrl: 'assets/opt/social_mockup_07_wahib_web_dev.webp',
      mockupAlt:
        'Instagram feed post mockup for @wahib.center showcasing the web & AI development course campaign',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-educational-courses-grid',
      indexNumber: '08',
      title: 'Wahib Center — Integrated Courses Grid',
      subtitle: '4-Card Program Guide: ICDL · English · Kids Coding (30% Off) · Premiere',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Clean 2×2 educational curriculum poster for Wahib Center uniting four flagship tracks—ICDL, Spoken English, Kids Coding (ages 8–18, 30% discount), and Adobe Premiere editing.',
      challenge:
        'Organize four distinct courses, promotional badge details, branch directions, and three phone lines on a crisp square canvas without visual clutter.',
      solution:
        'Structured a rhythmic 2×2 rounded card grid alternating Wahib royal blue and energetic orange on white stock, anchored by a dark contact footer.',
      outcome:
        'Served as an all-in-one course overview creative generating direct inquiries for the Al-Ordonia branch.',
      role: 'Graphic & Information Designer',
      tools: 'Adobe Illustrator · Photoshop',
      deliverables: [
        '1:1 4-Track Curriculum Poster',
        '2×2 Modular Card Information Grid',
        'Course Icons & 30% Promo Burst Badge',
        'Branch Address & Contact Footer',
      ],
      typographySpec: 'Clean Arabic Sans · 2×2 Modular Grid',
      gridSpec: '1:1 Social & Print Flyer · Course Guide',
      palette: [
        { name: 'Wahib Royal Blue', hex: '#0057A8' },
        { name: 'Academy Orange', hex: '#F59E0B' },
        { name: 'Footer Slate', hex: '#1E293B' },
        { name: 'Clean Paper White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/6_6c985d69.webp',
      imageAlt:
        'Wahib Computer Center 4-card course grid poster featuring ICDL, English fluency, kids coding, and Adobe Premiere editing',
      mockupUrl: 'assets/opt/social_mockup_08_wahib_courses_grid.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Wahib Computer Center featuring the 4-track integrated courses grid',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'wahib-adult-coding-transformation',
      indexNumber: '09',
      title: 'Wahib Center — 18+ Coding Transformation',
      subtitle: 'Split Composite: "No Experience Needed — Just the Decision to Start"',
      client: 'Wahib Computer Services Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Diagonal split-screen social campaign creative targeting adults 18+, contrasting cozy self-study beginnings on the left with a neon-lit professional developer studio on the right.',
      challenge:
        'Overcome beginner hesitation for adult career-switchers by visually dramatizing the leap from day one to pro environment.',
      solution:
        'Joined warm tungsten home lighting and cyan/magenta studio grading via a glowing cyan diagonal slash, paired with an 18+ badge and amber-glow CTA box.',
      outcome:
        'Powered targeted social ads enrolling 18+ learners into Wahib Center’s software engineering tracks.',
      role: 'Graphic Designer & Composite Artist',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 Diagonal Split Photo Composite',
        'Dual-Tone Warm/Neon Color Grading',
        '18+ Neon Emblem & Amber CTA Pill',
        'High-Contrast White Wahib Wordmark',
      ],
      typographySpec: 'Heavy Arabic Display · White & Amber Accent',
      gridSpec: '1:1 Social Square · Diagonal Split Composite',
      palette: [
        { name: 'Deep Tech Charcoal', hex: '#13161E' },
        { name: 'Slash Neon Cyan', hex: '#06B6D4' },
        { name: 'Amber CTA Border', hex: '#F59E0B' },
        { name: 'Headline White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/7_a6e9c624.webp',
      imageAlt:
        'Diagonal split-screen social campaign ad for Wahib Computer Center encouraging 18+ learners to start programming',
      mockupUrl: 'assets/opt/social_mockup_09_wahib_adult_coding.webp',
      mockupAlt:
        'Instagram feed post mockup for @wahib.center showcasing the 18+ adult coding transformation creative',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'mostaqbal-sabah-soliman-sharia',
      indexNumber: '10',
      title: 'Al-Mostaqbal Center — Ms. Sabah Soliman',
      subtitle: 'Faculty Social Poster: Islamic Sharia Studies (Starts 1/7)',
      client: 'Al-Mostaqbal Educational Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Individual faculty promotional social media poster for Al-Mostaqbal Educational Center featuring glowing blue neon Arabic typography, portrait retouching, and booking footer.',
      challenge:
        'Highlight instructor authority, course specialization, and enrollment launch dates clearly within a cohesive center-wide social template.',
      solution:
        'Composited clean portrait cutouts onto a deep textured royal-blue stage lit by an Edison filament lamp, framed by a torn-paper navy footer.',
      outcome:
        'Drove early student seat reservations for Sharia studies ahead of the 1/7 season launch.',
      role: 'Graphic Designer & Portrait Composite Artist',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 Faculty Promotional Poster',
        'Portrait Cutout & Studio Rim Lighting',
        'Glowing Arabic Neon Display Type',
        'Unified Torn-Edge Booking Footer',
      ],
      typographySpec: 'Glowing Arabic Display · Handwritten Script',
      gridSpec: '1:1 Social Square · Al-Mostaqbal System',
      palette: [
        { name: 'Royal Studio Blue', hex: '#004E89' },
        { name: 'Crest Orange', hex: '#F97316' },
        { name: 'Midnight Navy', hex: '#06101E' },
        { name: 'Glow Cyan', hex: '#38BDF8' },
      ],
      imageUrl: 'assets/opt/____________43a2c39e.webp',
      imageAlt:
        'Social media poster for Al-Mostaqbal Educational Center featuring Sharia studies instructor Sabah Soliman',
      mockupUrl: 'assets/opt/social_mockup_10_mostaqbal_sabah.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Al-Mostaqbal Educational Center presenting Sharia studies instructor Sabah Soliman',
    },
    {
      id: 'mostaqbal-tarek-dawoud-english',
      indexNumber: '11',
      title: 'Al-Mostaqbal Center — Mr. Tarek Dawoud',
      subtitle: 'Faculty Social Poster: English Language · Free Prep-Stage Sessions',
      client: 'Al-Mostaqbal Educational Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Warm amber-and-orange edition of the Al-Mostaqbal faculty campaign for English instructor Tarek Dawoud, spotlighted with a free preparatory-stage session badge.',
      challenge:
        'Differentiate a promotional free-session offer within the unified Al-Mostaqbal faculty identity system.',
      solution:
        'Swapped the blue stage column for a fiery amber spotlight paired with energetic orange energy trails and a high-contrast promo pill.',
      outcome:
        'Generated immediate preparatory-school student inquiries for District 50 branch.',
      role: 'Graphic Designer & Portrait Composite Artist',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 Faculty Promo Poster',
        'Warm Studio Grading & Light Trails',
        'Free Prep-Stage Callout Badge',
        'Coordinated Center Footer Lockup',
      ],
      typographySpec: 'Glowing Arabic Sans · Orange Promo Badge',
      gridSpec: '1:1 Social Square · Amber Variant',
      palette: [
        { name: 'Vibrant Amber', hex: '#EA580C' },
        { name: 'Burnt Sienna', hex: '#7C2D12' },
        { name: 'Emblem Cobalt', hex: '#0057A8' },
        { name: 'Midnight Footer', hex: '#06101E' },
      ],
      imageUrl: 'assets/opt/___________db816175.webp',
      imageAlt:
        'Social media poster for Al-Mostaqbal Educational Center featuring English teacher Tarek Dawoud and free prep classes',
      mockupUrl: 'assets/opt/social_mockup_11_mostaqbal_tarek.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Al-Mostaqbal Educational Center featuring English instructor Tarek Dawoud',
    },
    {
      id: 'mostaqbal-faculty-quartet-senior',
      indexNumber: '12',
      title: 'Al-Mostaqbal Faculty Quartet — Edition I',
      subtitle: 'Group Poster: Physics · Arabic · Sharia · Psychology & Philosophy',
      client: 'Al-Mostaqbal Educational Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Group portrait composite showcasing four flagship instructors at Al-Mostaqbal Educational Center with matched skin tones, studio rim lighting, and clean subject labels.',
      challenge:
        'Blend four independently photographed instructors into one seamless, natural-looking studio group composition.',
      solution:
        'Color-matched suits and lighting across all four portraits over a deep cobalt backdrop topped by the Al-Mostaqbal crest and 1/7 launch footer.',
      outcome:
        'Anchored multi-subject faculty announcements across Instagram and Facebook ahead of July admissions.',
      role: 'Graphic Designer & Group Retoucher',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 4-Subject Composite Poster',
        'Multi-Portrait Lighting & Tone Matching',
        'Subject & Instructor Name Typography',
        'Unified Center Crest & Booking Bar',
      ],
      typographySpec: 'Glowing Arabic Display · Calligraphic Subjects',
      gridSpec: '1:1 Social Square · Balanced Quartet',
      palette: [
        { name: 'Royal Studio Blue', hex: '#004E89' },
        { name: 'Header Orange', hex: '#F59E0B' },
        { name: 'Midnight Footer', hex: '#06101E' },
        { name: 'Highlight Cyan', hex: '#38BDF8' },
      ],
      imageUrl: 'assets/opt/7_8883257f.webp',
      imageAlt:
        'Group social poster for Al-Mostaqbal Educational Center presenting four instructors in Physics, Arabic, Sharia, and Philosophy',
      mockupUrl: 'assets/opt/social_mockup_12_mostaqbal_quartet_1.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Al-Mostaqbal Educational Center displaying the first senior faculty quartet poster',
    },
    {
      id: 'mostaqbal-faculty-quartet-team',
      indexNumber: '13',
      title: 'Al-Mostaqbal Faculty Quartet — Edition II',
      subtitle: 'Group Poster: Arabic · Physics · Psychology · Biology',
      client: 'Al-Mostaqbal Educational Center',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Second coordinated quartet poster in the Al-Mostaqbal Educational Center launch series, presenting instructors across Arabic, Physics, Philosophy, and Biology.',
      challenge:
        'Maintain pixel-consistent series alignment across paired multi-instructor creatives for a cohesive social feed grid.',
      solution:
        'Replicated the exact royal-blue lab background, center wordmark lockup, glowing subject captions, and torn-paper booking strip.',
      outcome:
        'Completed full departmental coverage for Al-Mostaqbal’s District 50 academic launch campaign.',
      role: 'Graphic Designer & Group Retoucher',
      tools: 'Adobe Photoshop · Illustrator',
      deliverables: [
        '1:1 Paired Group Faculty Poster',
        '4-Subject Studio Retouching & Blending',
        'Arabic, Physics, Philosophy & Biology Lockups',
        'Consistent Series Brand Alignment',
      ],
      typographySpec: 'Unified Series Arabic Type · Blue & Amber',
      gridSpec: '1:1 Social Square · Quartet Series II',
      palette: [
        { name: 'Royal Blue Backdrop', hex: '#0056A6' },
        { name: 'Brand Amber', hex: '#F59E0B' },
        { name: 'Deep Navy Strip', hex: '#06101E' },
        { name: 'Display White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/6_261eb10b.webp',
      imageAlt:
        'Second group faculty social media poster for Al-Mostaqbal Educational Center covering Arabic, Physics, Psychology, and Biology',
      mockupUrl: 'assets/opt/social_mockup_13_mostaqbal_quartet_2.webp',
      mockupAlt:
        'Arabic Facebook feed post mockup for Al-Mostaqbal Educational Center displaying the second faculty quartet poster',
    },
    {
      id: 'corporate-brand-print-system',
      indexNumber: '14',
      title: 'Orbital Brand Identity & Foil System',
      subtitle: 'Embossed Stationery, Vector Grids & Illuminated Signage Specs',
      client: 'Tech & Commercial Brand Commissions',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'hero',
      summary:
        'High-contrast dark-slate stationery and corporate identity system pairing brushed aluminum foil embossing with precision cyan coordinate grids.',
      challenge:
        'Build cohesive brand systems that hold razor-sharp geometric authority across luxury print stocks, offset presses, and illuminated signage.',
      solution:
        'Engineered modular vector logomarks in Adobe Illustrator calibrated for silver foil stamping, Pantone spot cyan, and clean print finishing.',
      outcome:
        'Delivered turnkey branding and physical signage specifications across commercial hubs and product launches.',
      role: 'Lead Graphic Designer & Print Supervisor',
      tools: 'Adobe Illustrator · InDesign · Acrobat Pro',
      deliverables: [
        'Vector Logo & Orbital Grid System',
        'Silver Foil Embossed Stationery',
        'Exhibition Monograph Folders',
        'Illuminated Signage Blueprints',
      ],
      typographySpec: 'Chakra Petch · 8-Col Print Grid',
      gridSpec: 'DIN A4 / A5 · Silver Foil + Spot Cyan',
      palette: [
        { name: 'Dark Slate Stone', hex: '#14181F' },
        { name: 'Coordinate Cyan', hex: '#06B6D4' },
        { name: 'Brushed Silver', hex: '#CBD5E1' },
        { name: 'Deep Obsidian', hex: '#07090E' },
      ],
      imageUrl: 'assets/opt/bento_identity_orbital_1796497806870.webp',
      imageAlt:
        'Dark matte slate brand identity stationery system with brushed silver foil mark and cyan blueprint coordinates',
    },
    {
      id: 'one-gym-outdoor-banner',
      indexNumber: '15',
      title: 'ONE GYM — Wide Outdoor Flex Banner',
      subtitle: 'Large-Format Exterior Signage (200 × 100 cm): "For Men and Women"',
      client: 'ONE GYM · Coach Abdullah Hamdy',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'High-impact 200 × 100 cm outdoor flex banner pairing torn-edge crimson-and-charcoal athlete compositing with distressed stencil display type and clear street-level contact hierarchy.',
      challenge:
        'Maximize street-distance visibility across busy facades while balancing both men’s and women’s fitness positioning and phone details cleanly.',
      solution:
        'Split the composition with a sharp torn-paper crimson seam, matched rim lighting on the athletes, and output full 1:1 CMYK print artwork.',
      outcome:
        'Delivered press-ready outdoor vinyl signage printed at full two-meter storefront scale.',
      role: 'Graphic & Outdoor Signage Designer',
      tools: 'Adobe Photoshop · Illustrator · Acrobat CMYK',
      deliverables: [
        '200 × 100 cm Outdoor Flex Banner',
        'Athlete Cutout & Color-Matched Lighting',
        'Custom Stencil Type & Dumbbell Icon',
        '1:1 Press-Ready CMYK PDF',
      ],
      typographySpec: 'Distressed Stencil Display · Bold Arabic Contact',
      gridSpec: '200 × 100 cm · Outdoor Flex CMYK 1:1',
      palette: [
        { name: 'Kinetic Crimson', hex: '#E82224' },
        { name: 'Matte Charcoal', hex: '#1F2024' },
        { name: 'Stark White', hex: '#FFFFFF' },
        { name: 'Rim Highlight', hex: '#C85A32' },
      ],
      imageUrl: 'assets/opt/one_gym_banner_preview.webp',
      imageAlt:
        'ONE GYM wide outdoor banner in crimson red and charcoal featuring athletes, stencil lettering, and coach phone number',
      mockupUrl: 'assets/opt/one_gym_banner_mockup.webp',
      mockupAlt:
        'Realistic outdoor storefront mockup of the ONE GYM banner mounted above a dark glass fitness studio entrance',
      liveUrl: 'assets/aistudio/ONE_GYM_9d81b8d9.pdf',
    },
    {
      id: 'soul-flow-wellness-banner',
      indexNumber: '16',
      title: 'Soul Flow — Wellness Day Event Banner',
      subtitle: 'Large-Format Botanical Event Backdrop (300 × 200 cm)',
      client: 'Soul Flow Yoga · Wellness Day',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Three-meter event backdrop and welcome banner uniting continuous line-art yoga illustration, sage watercolor washes, daisy botanicals, and an Instagram QR lockup.',
      challenge:
        'Hold calm organic delicacy at 300 × 200 cm stage scale while keeping the four event pillars and scannable QR code crisp from across the venue.',
      solution:
        'Anchored warm ivory stock with balanced 4-column monoline icons, sage watercolor framing, and crisp vector QR placement for @SOUL.FLOWYOGAA.',
      outcome:
        'Produced full-scale 3 × 2 meter print banner artwork ready for live outdoor wellness programming and photo backdrops.',
      role: 'Event Identity & Large-Format Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Print Prepress',
      deliverables: [
        '300 × 200 cm Stage & Photo Backdrop',
        'Yoga & Wave Monoline Emblem',
        'Four-Pillar Custom Icon Suite',
        'High-Resolution Vector QR PDF',
      ],
      typographySpec: 'Classic Display Serif + Brush Script',
      gridSpec: '300 × 200 cm · Large-Format Print',
      palette: [
        { name: 'Sage Olive', hex: '#7A7D65' },
        { name: 'Warm Cream Stock', hex: '#F5F4EE' },
        { name: 'Soft Sand Peach', hex: '#DEC1A3' },
        { name: 'Watercolor Mist', hex: '#C8D0C5' },
      ],
      imageUrl: 'assets/opt/soul_flow_banner_preview.webp',
      imageAlt:
        'Soul Flow Wellness Day 300x200 cm banner with sage watercolor washes, daisy florals, yoga emblem, and QR code',
      mockupUrl: 'assets/opt/soul_flow_banner_mockup.webp',
      mockupAlt:
        'Realistic outdoor wellness event stage mockup showing the Soul Flow backdrop rigged on aluminum trussing with olive planters',
      liveUrl: 'assets/aistudio/Soul_Flow_BANNER_d85f4e2b.pdf',
    },
    {
      id: 'modern-islamic-print-board',
      indexNumber: '17',
      title: 'Modern Islamic Style — Architectural Print Board',
      subtitle: 'Large-Format Studio Presentation Board (140 × 100 cm · CUC Eng 203)',
      client: 'Faculty of Arts & Design · City University of Cairo',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Full 140 × 100 cm architectural interior board organizing Section A-A, Section B-B, floor and lighting plans, exterior renders, color specs, and calligrapher spotlight.',
      challenge:
        'Arrange over 12 distinct architectural drawings, renders, bubble diagrams, and material palettes on one sheet without visual clutter.',
      solution:
        'Built an academic multi-zone print grid framed by header/footer rule bars over subtle Arabic calligraphic watermark stock.',
      outcome:
        'Delivered crisp 140 × 100 cm plotter-ready PDF artwork preserving hairlines, color swatches, and editorial captions.',
      role: 'Presentation Board & Prepress Designer',
      tools: 'Adobe InDesign · Photoshop · Illustrator',
      deliverables: [
        '140 × 100 cm Presentation Board',
        'Multi-Plan & Section Hierarchy',
        'Color Palette & Material Block',
        'Plotter-Ready 1:1 Print PDF',
      ],
      typographySpec: 'Academic Grid Headers · Clean Sans',
      gridSpec: '140 × 100 cm · Architectural Plotter PDF',
      palette: [
        { name: 'Calligraphy Sand', hex: '#DEC4B2' },
        { name: 'Deep Espresso', hex: '#3A2319' },
        { name: 'Medium Oak', hex: '#7A5A3A' },
        { name: 'Soft Parchment', hex: '#EFE0D5' },
      ],
      imageUrl: 'assets/opt/modern_islamic_board_preview.webp',
      imageAlt:
        'Modern Islamic Style 140x100 cm architectural presentation board showing Section A-A, B-B, plans, and color palette',
      mockupUrl: 'assets/opt/modern_islamic_board_mockup.webp',
      mockupAlt:
        'Realistic architectural gallery easel mockup displaying the Modern Islamic Style board under museum track lighting',
      liveUrl: 'assets/aistudio/Sana_01f8c75c.pdf',
    },
    {
      id: 'almohandes-engineering-banner',
      indexNumber: '18',
      title: 'Al-Mohandes — Engineering & Contracting Facade Banner',
      subtitle: '300 × 100 cm Wide-Format Outdoor Signage (Eng. Medhat & Ramy Atef)',
      client: 'Al-Mohandes Engineering Consultancy & Contracting',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Wide-format 300 × 100 cm architectural outdoor banner for Al-Mohandes Engineering Consultancy & General Contracting covering interior finishing, residential/factory permits, building reconciliations, and structural reinforcement.',
      challenge:
        'Organize an extensive engineering service list, executive leadership credits, and three contact numbers onto an ultra-wide 3:1 facade without crowding.',
      solution:
        'Built a sweeping deep-plum and burgundy wave system separating high-contrast white copy space from modern glass high-rise photography.',
      outcome:
        'Delivered 1:1 outdoor press-ready PDF artwork engineered for instant roadside legibility.',
      role: 'Outdoor Signage & Prepress Designer',
      tools: 'Adobe Illustrator · Photoshop · Outdoor Print PDF',
      deliverables: [
        '300 × 100 cm Outdoor Facade Banner',
        'Engineering Brand Typography & Hierarchy',
        'CMYK Wide-Format Color Calibration',
        '1:1 Print-Ready PDF File',
      ],
      typographySpec: 'Bold Architectural Arabic Sans',
      gridSpec: '300 × 100 cm · 3:1 Outdoor Vinyl Banner',
      palette: [
        { name: 'Deep Plum', hex: '#4B0E36' },
        { name: 'Royal Burgundy', hex: '#741958' },
        { name: 'Curtain-Wall Blue', hex: '#5893B0' },
        { name: 'Architectural White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/almohandes_engineering_banner_preview.webp',
      imageAlt:
        'Al-Mohandes Engineering Consultancy & Contracting 300x100 cm wide-format outdoor banner with plum waves and glass tower',
      mockupUrl: 'assets/opt/almohandes_engineering_banner_mockup.webp',
      mockupAlt:
        'Realistic commercial street fascia mockup showing the Al-Mohandes Engineering banner mounted over a limestone office storefront',
      liveUrl: 'assets/aistudio/______________0e113b37.pdf',
    },
    {
      id: 'tama-language-day-banner',
      indexNumber: '19',
      title: 'International Tama Language Day — Cultural Banner',
      subtitle: '100 × 150 cm Portrait Event Banner · 10th of Ramadan City',
      client: 'Tama Cultural Heritage Celebration · Egypt',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Portrait 100 × 150 cm cultural festival banner celebrating the Annual International Tama Language Day in 10th of Ramadan City (October 28, 2026) under the theme “Our Language Is Our Identity… Heritage Unites Us.”',
      challenge:
        'Unite the Tama heritage flag and emblem with Egyptian cultural landmarks and literary symbolism in a vibrant outdoor vertical banner.',
      solution:
        'Anchored the yellow-white-green Tama flag up top over green brushstroke ribbons, golden highlights, Cairo skyline architecture, palm trees, books, and an inkwell quill.',
      outcome:
        'Produced bright, celebratory 2:3 print artwork ready for outdoor stands, halls, and community stage backdrops.',
      role: 'Cultural Event & Poster Designer',
      tools: 'Adobe Photoshop · Illustrator · CMYK Prepress',
      deliverables: [
        '100 × 150 cm Portrait Event Banner',
        'Flag & Heritage Visual Composition',
        'Date Badge & Slogan Lockup',
        '1:1 High-Res Print PDF',
      ],
      typographySpec: 'High-Contrast Brush & Bold Arabic Display',
      gridSpec: '100 × 150 cm · 2:3 Portrait Event Banner',
      palette: [
        { name: 'Tama Emerald', hex: '#0E5A27' },
        { name: 'Heritage Gold', hex: '#FACC15' },
        { name: 'Display Ink', hex: '#111827' },
        { name: 'Warm Cream', hex: '#FFFDF5' },
      ],
      imageUrl: 'assets/opt/tama_language_day_banner_preview.webp',
      imageAlt:
        'International Tama Language Day portrait banner for October 28, 2026 featuring Tama flag, books, quill, and city skyline',
      mockupUrl: 'assets/opt/tama_language_day_banner_mockup.webp',
      mockupAlt:
        'Realistic outdoor cultural plaza standee mockup showcasing the vertical Tama Language Day event banner',
      liveUrl: 'assets/aistudio/_______42141a9c.pdf',
    },
    {
      id: 'morgana-seafood-banner',
      indexNumber: '20',
      title: 'Morgana Bahariya — 2.5 × 3.5 m Seafood Facade Banner',
      subtitle: 'Custom Fish Calligraphy Logomark & Giant Restaurant Storefront',
      client: 'Morgana Bahariya Seafood Grill · Abu Moataz Management',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'tall',
      containArtwork: true,
      summary:
        'Massive 2.5 × 3.5 meter restaurant facade banner for “Morgana Bahariya” featuring a custom fish-shaped Arabic calligraphic logo and appetizing circular seafood showcases (grilled, fried, singari, shrimp, and family catering).',
      challenge:
        'Command attention across a busy street while cleanly organizing menu categories, private home banquet services, and three ordering phone lines.',
      solution:
        'Paired a deep ocean-blue marble texture with gold coral veining, centered the crisp white fish-emblem crest, and balanced circular dish photography around clear pricing copy.',
      outcome:
        'Executed at 250 × 350 cm storefront scale with sharp color vibrancy and fast menu/delivery legibility day and night.',
      role: 'Logotype & Large-Format Storefront Designer',
      tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
      deliverables: [
        'Fish-Silhouette Arabic Calligraphy Logo',
        '250 × 350 cm Giant Storefront Banner',
        'Food Photography Color Grading & Cutouts',
        '1:1 Print-Ready Production PDF',
      ],
      typographySpec: 'Custom Morgana Logotype + High-Legibility Menu',
      gridSpec: '250 × 350 cm · 2.5 × 3.5 m Facade Banner',
      palette: [
        { name: 'Deep Ocean Blue', hex: '#063B59' },
        { name: 'Coral Teal', hex: '#0A6A80' },
        { name: 'Marine Gold', hex: '#D4AF37' },
        { name: 'Pearl White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/morgana_seafood_banner_preview.webp',
      imageAlt:
        'Morgana Bahariya 2.5x3.5 m seafood restaurant facade banner with custom fish calligraphy logo, ocean marble, and grilled fish plates',
      mockupUrl: 'assets/opt/morgana_seafood_banner_mockup.webp',
      mockupAlt:
        'Realistic twilight storefront facade mockup showing the giant Morgana Bahariya banner illuminated above the restaurant entrance',
      liveUrl: 'assets/aistudio/_____2.5_3.5________8c355255.pdf',
    },
    {
      id: 'orbital-exhibition-posters',
      indexNumber: '21',
      title: 'Kosmos Orbital Exhibition Posters',
      subtitle: 'Archival Concrete-Mounted Print & Brutalist Typography',
      client: 'Visual Arts & Architecture Exhibitions',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'tall',
      summary:
        'Large-format exhibition posters pairing bold Swiss display typography with intersecting planetary orbit schematics in silver and cyan ink.',
      challenge:
        'Distill complex orbital geometry into an immediate, commanding architectural poster system legible across gallery halls.',
      solution:
        'Structured a disciplined 6-row Swiss matrix balancing condensed display headers with razor-fine concentric vector trajectories.',
      outcome:
        'Produced museum-grade exhibition graphics ready for silkscreen and heavy archival uncoated stocks.',
      role: 'Poster & Typographic Designer',
      tools: 'Adobe Illustrator · InDesign · Photoshop',
      deliverables: [
        'B1 Silkscreen Exhibition Poster',
        'Vector Planetary Orbit Plates',
        'Modular Bilingual Type Matrix',
        'Press-Ready Color Separations',
      ],
      typographySpec: 'Condensed Grotesk · 6-Row Swiss Grid',
      gridSpec: '700 × 1000 mm · Spot Cyan & Silver Ink',
      palette: [
        { name: 'Obsidian Matte', hex: '#0B0D12' },
        { name: 'Electric Cyan Ink', hex: '#22D3EE' },
        { name: 'Archival Silver', hex: '#E2E8F0' },
        { name: 'Gallery Concrete', hex: '#475569' },
      ],
      imageUrl: 'assets/opt/bento_poster_telemetry_1796497806194.webp',
      imageAlt:
        'Swiss brutalist graphic design exhibition poster on concrete column with cyan orbital diagrams',
    },
    {
      id: 'tactile-textile-print-suite',
      indexNumber: '22',
      title: 'Geometric Textile Weave & Spec Book',
      subtitle: 'Industrial Loom Pattern Programming & Titanium Sample Swatches',
      client: 'Sundus Carpet Factory & Craft Studios',
      year: '2025',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'tall',
      summary:
        'Translating cosmic radial symmetry and fractal grids into machine-ready carpet loom programs and laser-engraved swatch booklets.',
      challenge:
        'Preserve fine mathematical symmetry within the physical stitch resolution and color indexing constraints of industrial looms.',
      solution:
        'Indexed high-precision textile CAD matrices while pairing physical fabric samples with brushed titanium spec tabs.',
      outcome:
        'Sustained zero-error loom production continuity while elevating physical client swatch presentations.',
      role: 'Graphic & Textile Pattern Designer',
      tools: 'Adobe Photoshop · Illustrator · Textile CAD',
      deliverables: [
        'Machine-Ready Loom Pattern Files',
        'Laser-Engraved Spec Booklets',
        'Production Yarn Color Indexing',
        'Repeat Symmetry Matrices',
      ],
      typographySpec: 'Micro Technical Sans · Laser Etch',
      gridSpec: '144-Point Axial Fractal Grid',
      palette: [
        { name: 'Carbon Weave', hex: '#18181B' },
        { name: 'Brushed Titanium', hex: '#94A3B8' },
        { name: 'Archive Charcoal', hex: '#27272A' },
        { name: 'Spec White', hex: '#F1F5F9' },
      ],
      imageUrl: 'assets/opt/bento_textile_geometry_1796497807770.webp',
      imageAlt:
        'Macro view of dark geometric woven textile sample inside a titanium-bound spec booklet',
    },
    {
      id: 'editorial-catalog-monograph',
      indexNumber: '23',
      title: 'Space Architecture Monograph',
      subtitle: 'Hardcover Editorial Book Spreads & Prepress Calibration',
      client: 'Publishing & Engineering Institutions',
      year: '2025',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'wide',
      summary:
        'Hardcover editorial monograph combining aerospace axonometric schematics, monochrome plates, and clean multi-column InDesign typography.',
      challenge:
        'Balance dense engineering diagrams alongside extended technical prose without sacrificing whitespace or reading cadence.',
      solution:
        'Built master 12-unit baseline spreads in InDesign paired with high-contrast monochrome plate retouching and PDF/X-1a preflighting.',
      outcome:
        'Delivered press-ready book spreads with zero trim or ink-density issues on commercial offset runs.',
      role: 'Editorial Designer & Prepress Specialist',
      tools: 'Adobe InDesign · Photoshop · Acrobat Pro',
      deliverables: [
        'Master 12-Unit Spread Grid',
        'Axonometric Schematic Layouts',
        'Monochrome Photo Retouching',
        'Offset-Ready PDF/X-1a Files',
      ],
      typographySpec: 'Baseline-Locked Sans · InDesign',
      gridSpec: '210 × 280 mm · 12-Unit Spread Grid',
      palette: [
        { name: 'Anodized Slate', hex: '#1E293B' },
        { name: 'Uncoated Ivory', hex: '#F7F7F5' },
        { name: 'Halftone Ink', hex: '#27272A' },
        { name: 'Silver Plate', hex: '#CBD5E1' },
      ],
      imageUrl: 'assets/opt/bento_editorial_monograph_1796497806527.webp',
      imageAlt:
        'Open hardcover space-technology and architecture book spread on anodized dark metal desk',
    },
    {
      id: 'product-packaging-artwork',
      indexNumber: '24',
      title: 'Frosted Acrylic Packaging & Lightbox',
      subtitle: 'Laser-Etched Hardware Packaging & Illuminated Signage',
      client: 'Tech Hardware & Retail Launches',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'wide',
      summary:
        'Rigid matte-black and frosted acrylic packaging engineered with laser-etched schematics, paired with a matching cyan LED acrylic lightbox sign.',
      challenge:
        'Unify physical unboxing craft with storefront illuminated acrylic signage under one sharp technical design language.',
      solution:
        'Drafted precision die-lines and laser-etch vector masks in Illustrator alongside illuminated acrylic lightbox fabrication specs.',
      outcome:
        'Shipped cohesive packaging and custom illuminated signage lines used across commercial retail centers.',
      role: 'Packaging & Signage Designer',
      tools: 'Adobe Illustrator · Photoshop · Acrobat Pro',
      deliverables: [
        'Rigid Carton & Acrylic Die-Lines',
        'Laser-Etch Vector Artwork',
        'Illuminated LED Lightbox Specs',
        'Tamper Seal & Foil Details',
      ],
      typographySpec: 'Technical Sans · Tabular Spec Matrix',
      gridSpec: 'Custom Rigid Box + Acrylic Lightbox',
      palette: [
        { name: 'Matte Anodized', hex: '#0F1115' },
        { name: 'Lightbox Cyan', hex: '#06B6D4' },
        { name: 'Frosted Acrylic', hex: '#94A3B8' },
        { name: 'Ice LED White', hex: '#E0F2FE' },
      ],
      imageUrl: 'assets/opt/bento_packaging_acrylic_1796497807285.webp',
      imageAlt:
        'Matte-black and frosted acrylic rigid packaging box beside an illuminated cyan lightbox sign',
    },
    {
      id: 'baby-vit-pro-pharma-packaging',
      indexNumber: '25',
      title: 'Baby vit Pro — Pharma Packaging Die-Line & 3D Mockup',
      subtitle: 'Bilingual 10 ML Supplement Carton + Closed 3D Folded Studio Showcase',
      client: 'Al-Nahar Pharma Industries · Manufactured by Organix',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Complete pharmaceutical carton packaging and 3D closed-box mockup for Baby vit Pro (10 ML pediatric Vitamin D3 & probiotic drops), uniting press-ready die-lines with a realistic folded box presentation.',
      challenge:
        'Fit dense regulatory copy, Supplement Facts table, bilingual dosage instructions, barcode, and NFSA registration cleanly onto a compact 6.5 × 4 × 10 cm box while preserving warm baby-care appeal.',
      solution:
        'Designed a gentle pastel-rose cloud layout across all four faces and top flap at 1:1 die-cut precision, then projected the exact panels into a closed standing 3D studio mockup.',
      outcome:
        'Delivered both press-ready die-cut PDF artwork and an accurate closed-carton 3D visual showing Arabic and English faces side by side.',
      role: 'Pharmaceutical Packaging & 3D Mockup Designer',
      tools: 'Adobe Illustrator · Photoshop · 3D Carton Projection',
      deliverables: [
        'Bilingual Pharma Carton Design (AR / EN)',
        'Precision Die-Line & Crease Spec (6.5 × 4 × 10 cm)',
        'Closed 3D Folded Box Studio Mockup',
        'Supplement Facts, Barcode & CMYK PDF',
      ],
      typographySpec: 'High-Legibility Pharma Sans + Warm Display Script',
      gridSpec: '6.5 × 4.0 × 10.0 cm · 27 × 27 cm Die-Line Sheet',
      palette: [
        { name: 'Soft Pastel Rose', hex: '#D981A6' },
        { name: 'Pharma Berry', hex: '#9E2A58' },
        { name: 'Regulatory Navy', hex: '#1E293B' },
        { name: 'Cloud White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/baby_vit_pro_dieline_preview.webp',
      imageAlt:
        'Flat 27 × 27 cm press-ready packaging die-line for Baby vit Pro showing cut marks, crease lines, and bilingual panels',
      mockupUrl: 'assets/opt/baby_vit_pro_pharmacy_mockup.webp',
      mockupAlt:
        'Photorealistic 3D closed-carton mockup of Baby vit Pro Arabic and English fronts standing on a marble pharmacy countertop',
      liveUrl: 'assets/aistudio/D3_box_10_bc5b608f.pdf',
    },
    {
      id: 'protrac-brochure-dark-edition',
      indexNumber: '26',
      title: 'PROTRAC Engineering — Dark Copper Industrial Brochure',
      subtitle: '2-Page A4 Landscape Print Brochure for Heavy Equipment & Air Compressor Services',
      client: 'PROTRAC Engineering · Nasr City, Cairo',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Two-page A4 landscape corporate brochure crafted for PROTRAC Engineering, pairing glowing copper sunburst illustration with a stark obsidian grid to communicate industrial authority.',
      challenge:
        'Organize five core technical divisions (Heavy Equipment, Air Compressors, Hydraulics, Forklifts, General Supplies), differentiators, and Cairo contact info clearly within a concise fold-out spread.',
      solution:
        'Anchored the cover with a custom copper-toned industrial air compressor illustration, balanced against a jet-black interior featuring gear iconography and HYUNDAI & LONKING forklift visuals.',
      outcome:
        'Print-ready B2B brochure tailored for industrial trade expos, factory procurement meetings, and technical tenders.',
      role: 'Print & Editorial Brochure Designer',
      tools: 'Adobe Illustrator · Photoshop · Print Spread Grid',
      deliverables: [
        '2-Page A4 Landscape Brochure Spread',
        'Press-Ready CMYK Print PDF',
        'Custom Equipment Illustrations & Service Icons',
        'Corporate Contact & Brand Lockup Grid',
      ],
      typographySpec: 'Heavy Industrial Display + Clean Technical Sans',
      gridSpec: '29.7 × 21 cm (2-Page Landscape Spread)',
      palette: [
        { name: 'Industrial Black', hex: '#09090B' },
        { name: 'Engineering Copper', hex: '#D97706' },
        { name: 'Radial Ember', hex: '#9A3412' },
        { name: 'Signal White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/protrac_brochure_dark_spread.webp',
      imageAlt:
        'Both pages of the PROTRAC Engineering dark copper brochure displaying air compressor cover, services list, and forklift spread',
      mockupUrl: 'assets/opt/protrac_brochure_dark_mockup.webp',
      mockupAlt:
        '3D perspective tabletop mockup on dark slate showing the standing folded cover and curved open spread of the dark PROTRAC brochure',
      liveUrl: 'assets/aistudio/broch______6d592288.pdf',
    },
    {
      id: 'protrac-brochure-light-edition',
      indexNumber: '27',
      title: 'PROTRAC Engineering — Light Editorial Brochure Edition',
      subtitle: 'Clean White Alternative Concept with Golden-Hour Construction Site Visuals',
      client: 'PROTRAC Engineering · Nasr City, Cairo',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Crisp light editorial companion concept for the PROTRAC Engineering 2-page brochure, engineered on bright #FFFFFF paper for effortless readability and ink-efficient commercial runs.',
      challenge:
        'Preserve heavy-machinery authority and warm engineering character without relying on full-bleed black ink coverage.',
      solution:
        'Blended sunset excavator site photography seamlessly into a clean white service directory edged with amber trim, accented by a high-contrast red Lonking forklift on page two.',
      outcome:
        'Equipped the client with two cohesive print directions—luxury dark obsidian and clean corporate light—under one consistent visual system.',
      role: 'Corporate Brochure & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Editorial Layout',
      deliverables: [
        'Clean White 2-Page A4 Brochure Layout',
        'Photo Compositing & Soft Feathered Masking',
        'Press-Ready Print PDF',
        'Aligned Brand Gear Ornamentation',
      ],
      typographySpec: 'Heavy Carbon Black Display on Crisp White',
      gridSpec: '29.7 × 21 cm (2-Page Landscape Spread)',
      palette: [
        { name: 'Editorial White', hex: '#FFFFFF' },
        { name: 'Industrial Amber', hex: '#F59E0B' },
        { name: 'Machinery Red', hex: '#DC2626' },
        { name: 'Ink Charcoal', hex: '#111827' },
      ],
      imageUrl: 'assets/opt/protrac_brochure_light_spread.webp',
      imageAlt:
        'Both pages of the PROTRAC Engineering white light brochure featuring sunset construction machinery and red forklift',
      mockupUrl: 'assets/opt/protrac_brochure_light_mockup.webp',
      mockupAlt:
        '3D perspective tabletop mockup on warm oak displaying both the standing folded cover and open spread of the light PROTRAC brochure',
      liveUrl: 'assets/aistudio/broch______618859be.pdf',
    },
    {
      id: 'red-sea-medical-brochure',
      indexNumber: '28',
      title: 'Red Sea Medical — Equipment Supply & Maintenance Brochure',
      subtitle: 'Bilingual 2-Page Hospital Partner Showcase & 10-Category OR/ICU Catalog',
      client: 'Red Sea Medical Equipment · 10th of Ramadan City',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Complete 2-page medical brochure and equipment catalog for Red Sea Medical Supply & Maintenance, presenting premier hospital clients, 16 global OEM brands, and a categorized surgical equipment showcase.',
      challenge:
        'Arrange major hospital credentials, 16 international manufacturer logos (Dräger, Philips, Storz, Medtronic, Olympus), and 40+ medical devices into a clutter-free two-page foldout.',
      solution:
        'Unified the cover and interior with sweeping navy-and-cyan medical wave geometry, framing hospital trust badges alongside 10 color-coded equipment capsules (Orthopedic, Open Heart, NICU, Ventilators, Ultrasound, Diathermy).',
      outcome:
        'Turnkey corporate sales brochure deployed in hospital procurement tenders and medical trade exhibitions.',
      role: 'Medical Catalog & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
      deliverables: [
        'OR Cover Spread & Red Sea Emblem Lockup',
        'Hospital Clients & 16 Global Brand Grid',
        '10-Section Categorized Equipment Catalog',
        'Press-Ready A4 Landscape CMYK PDF',
      ],
      typographySpec: 'Bilingual Arabic & Clean Medical Sans',
      gridSpec: '29.7 × 21 cm (10-Category Modular Catalog)',
      palette: [
        { name: 'Clinical Navy', hex: '#0F3D6E' },
        { name: 'Medical Cyan', hex: '#28A8DF' },
        { name: 'Sterile White', hex: '#FFFFFF' },
        { name: 'Technical Slate', hex: '#334155' },
      ],
      imageUrl: 'assets/opt/red_sea_medical_brochure_spread.webp',
      imageAlt:
        'Both pages of the Red Sea Medical bilingual brochure showing hospital clients, 16 global brands, and 10 medical device categories',
      mockupUrl: 'assets/opt/red_sea_medical_brochure_mockup.webp',
      mockupAlt:
        '3D angled tabletop mockup on light architectural stone showing the folded Red Sea Medical cover and 10-section interior catalog',
      liveUrl: 'assets/aistudio/___________________93286e6c.pdf',
    },
    {
      id: 'ucan-academy-brochure',
      indexNumber: '29',
      title: 'UCAN Academy & UCMAS — Educational Tracks Brochure',
      subtitle: '2-Page Color-Coded Program Catalog & Interactive QR Enrollment Matrix',
      client: 'U CAN Academy / UCMAS Egypt · 10th of Ramadan City',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Two-page A4 portrait educational brochure for UCAN Academy showcasing 11 youth learning tracks—spanning UCMAS abacus arithmetic, CEFR English, French (TV5 Monde), STEAM, LEGO/Arduino robotics, programming, AI, sciences, drawing, and summer camp—paired with a structured QR code hub on the reverse.',
      challenge:
        'Organize high-density bilingual curriculum details for ages 4–16 without overwhelming parents, while providing instant digital lookup for each individual course.',
      solution:
        'Segmented the front sheet into angled color-coded track ribbons (magenta for UCMAS & languages, cobalt blue for coding & robotics, coral for sciences, soft skills & camp), reserving the back spread for 7 track-specific QR cards and the 16145 hotline.',
      outcome:
        'Engaging print brochure distributed across local schools and branch open days, turning print handouts directly into digital registrations.',
      role: 'Educational Print & Publication Designer',
      tools: 'Adobe Illustrator · Photoshop · Print Spread Layout',
      deliverables: [
        '2-Page A4 Portrait Curriculum Brochure',
        'Color-Coded Iconography Across 11 Programs',
        'Back Cover 7-Tile QR Matrix & Hotline Banner',
        'Press-Ready CMYK PDF Artwork',
      ],
      typographySpec: 'Playful Rounded Arabic + Clear Academic Sans',
      gridSpec: '21 × 29.7 cm (2-Page Vertical · 11 Tracks + QR Hub)',
      palette: [
        { name: 'UCAN Magenta', hex: '#C83E6B' },
        { name: 'Robotics Blue', hex: '#4B729E' },
        { name: 'STEAM Coral', hex: '#E76F51' },
        { name: 'Crisp Paper White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/ucan_academy_brochure_spread.webp',
      imageAlt:
        'Two-page spread of the UCAN Academy and UCMAS brochure showing 11 curriculum tracks, course QR codes, and hotline 16145',
      mockupUrl: 'assets/opt/ucan_academy_brochure_mockup.webp',
      mockupAlt:
        '3D perspective tabletop mockup on warm oak desk displaying both stacked sheets and QR hub of the UCAN Academy brochure',
      liveUrl: 'assets/aistudio/UCAN_1535d2dd.pdf',
    },
    {
      id: 'electric-fast-brochure',
      indexNumber: '30',
      title: 'Electric Fast — Low-Voltage & Light-Current Engineering Brochure',
      subtitle: '2-Page Corporate Profile Covering Industrial, Government & Turnkey MEP Track Records',
      client: 'Electric Fast Engineering · 10th of Ramadan & Giza',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Corporate two-page A4 portrait brochure for Electric Fast, detailing low-voltage electrical installations, light-current systems (CCTV, fire alarm, access control, data), served sectors, and completed projects across military, hospitality, Petrojet, Sumitomo, and industrial plants.',
      challenge:
        'Present heavy industrial credentials, dual-discipline engineering services, partner logos, and commercial registry details with executive clarity on two portrait sheets.',
      solution:
        'Anchored Page 1 with a switchgear-room engineer hero photo and a 5-pillar trust strip above parallel service columns; structured Page 2 around a central timeline splitting Government and Industrial track records above safety guarantees and CR/Tax credentials.',
      outcome:
        'Authoritative corporate profile used in industrial factory tenders, contracting bids, and engineering procurement meetings.',
      role: 'Corporate Print & Engineering Profile Designer',
      tools: 'Adobe Illustrator · Photoshop · Corporate Print Grid',
      deliverables: [
        'Switchgear Hero Cover & 5-Pillar Trust Bar',
        'Bilateral Electrical vs. Light-Current Service Grid',
        'Government & Industrial Portfolio + Partner Strip',
        'Press-Ready A4 Portrait Corporate PDF',
      ],
      typographySpec: 'Heavy Industrial Navy Headers + High-Visibility Orange Accents',
      gridSpec: '21 × 29.7 cm (2-Page Profile · Gov & Industrial)',
      palette: [
        { name: 'Switchgear Navy', hex: '#13263E' },
        { name: 'Safety Orange', hex: '#E86320' },
        { name: 'Current Sky', hex: '#0EA5E9' },
        { name: 'Blueprint White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/electric_fast_brochure_spread.webp',
      imageAlt:
        'Two-page corporate brochure for Electric Fast Engineering showcasing LV electrical services, light-current systems, and industrial projects',
      mockupUrl: 'assets/opt/electric_fast_brochure_mockup.webp',
      mockupAlt:
        '3D perspective studio mockup on dark concrete displaying both cover and industrial track-record sheets of the Electric Fast brochure',
      liveUrl: 'assets/aistudio/______________9661c80d.pdf',
    },
    {
      id: 'requir-med-brochure',
      indexNumber: '31',
      title: 'Requir Med — Family Healthcare Card Tri-Fold Brochure',
      subtitle: '6-Panel Tri-Fold Directory Covering Hospitals, Clinics, Labs & Pharmacies Up to 50% Off',
      client: 'Requir Med Healthcare Card · Al-Hegaz International Mall',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided A4 landscape tri-fold brochure (6 panels) for the Requir Med family medical discount card in 10th of Ramadan City, mapping tiered 10%–50% discounts across 7 major hospitals, 10 specialized clinics, 9 diagnostic labs, and 10 pharmacies.',
      challenge:
        'Fit 36 contracted healthcare providers with exact addresses and dual discount tiers alongside a membership card preview and QR contact block while maintaining crisp fold legibility.',
      solution:
        'Dedicated the outer tri-fold to the family cover, live card mockup (SN: RM-0000), QR access, and the 7-hospital comparison table, while arranging the interior spread into 3 color-banded columns (Clinics, Labs, Pharmacies) with crisp hairline dividers.',
      outcome:
        'Pocket-ready healthcare directory accelerating family card enrollments and local clinic network awareness.',
      role: 'Healthcare Directory & Tri-Fold Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Tri-Fold Prepress',
      deliverables: [
        '6-Panel A4 Landscape Tri-Fold Architecture',
        'Membership Card Mockup & QR Access Panel',
        '36-Provider Discount Directory & Hospital Matrix',
        'Press-Ready Tri-Fold Offset PDF',
      ],
      typographySpec: 'Compact Modern Arabic Sans Tuned for Dense Tables',
      gridSpec: '29.7 × 21 cm (Tri-Fold · 6 Panels · 36 Providers)',
      palette: [
        { name: 'Medical Navy', hex: '#162C4E' },
        { name: 'Calm Sky Tint', hex: '#DCEEFF' },
        { name: 'Care Heart Crimson', hex: '#E11D48' },
        { name: 'Clinical White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/requir_med_brochure_spread.webp',
      imageAlt:
        'Tri-fold brochure spread for Requir Med Healthcare Card showing hospital discount table, card preview, and 29 clinics, labs, and pharmacies',
      mockupUrl: 'assets/opt/requir_med_brochure_mockup.webp',
      mockupAlt:
        '3D perspective tri-fold tabletop mockup displaying the standing folded cover alongside the open 3-column healthcare directory',
      liveUrl: 'assets/aistudio/_________________a715ebd2.pdf',
    },
    {
      id: 'algawda-transport-business-card',
      indexNumber: '32',
      title: 'ALGAWDA Transportation — Executive Business Card',
      subtitle: 'Double-Sided CEO Card (Since 1984) with Eagle Mark, QR Matrix & 3D Mockup',
      client: 'ALGAWDA Transportation Services · Dr. Ahmed Abdel Hamed Elataa',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided corporate business card crafted for Dr. Ahmed Abdel Hamed Elataa, CEO of ALGAWDA Transportation Services (Est. 1984), uniting the crimson eagle silhouette, geometric G emblem, branded red QR code, and 10th of Ramadan HQ details.',
      challenge:
        'Project the institutional weight of a four-decade logistics company while cleanly separating executive contact details on Side A from multi-channel headquarters links and a scannable QR code on Side B.',
      solution:
        'Anchored Side A with a bold cropped crimson eagle profile and direct CEO line, while Side B structures Arabic headquarters copy, dual phone numbers, social handles, and a custom red-accented QR code beside the main wordmark.',
      outcome:
        'Press-ready CMYK offset artwork backed by an architectural dark-slate and brushed steel 3D studio mockup aligned with commercial transport and fleet identity.',
      role: 'Brand Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · CMYK Prepress',
      deliverables: [
        '90 × 55 mm Double-Sided Business Card',
        'Crimson Eagle Crest & Branded QR Artwork',
        'Two-Page Press-Ready Offset PDF',
        'Dark Slate & Brushed Steel 3D Studio Mockup',
      ],
      typographySpec: 'Geometric Arabic Sans + Clean Latin Grotesque',
      gridSpec: '90 × 55 mm · Front & Back CMYK · Since 1984',
      palette: [
        { name: 'ALGAWDA Crimson', hex: '#C41E28' },
        { name: 'Executive Navy', hex: '#1D2537' },
        { name: 'Logistics Slate', hex: '#4B5563' },
        { name: 'Coated White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/algawda_card_flat.webp',
      imageAlt:
        'Flat front and back offset press proof of the ALGAWDA Transportation business card for CEO Dr. Ahmed Abdel Hamed Elataa',
      mockupUrl: 'assets/opt/algawda_card_mockup.webp',
      mockupAlt:
        '3D studio mockup showcasing stacked front and fanned back faces of the ALGAWDA Transportation business card on dark slate and steel',
      liveUrl: 'assets/aistudio/Algawda_ae1510a1.pdf',
    },
    {
      id: 'wall-street-egypt-business-card',
      indexNumber: '33',
      title: 'Wall Street Egypt — Ashraf Gamal Business Card',
      subtitle: 'Maritime Freight Forwarder Executive Card featuring WSE 2021 Anchor Crest',
      client: 'Wall Street Egypt Freight Forwarder Co. · Alexandria',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided executive business card designed for Ashraf Gamal El-Haddad, General Manager at Wall Street Egypt Freight Forwarder Co. in Alexandria, combining dynamic amber/navy brush arcs with the custom WSE 2021 maritime anchor crest.',
      challenge:
        'Present five contact endpoints and an Alexandria port street address with crisp legibility while preserving classic maritime shipping heritage.',
      solution:
        'Used a sweeping amber-and-navy brush arc to separate the serif executive nameplate on the left from structured circular contact icons on the right, mirrored by the centered anchor-and-rope seal on the back face.',
      outcome:
        'Delivered production offset files showcased in a warm smoked-oak and limestone studio setting highlighting maritime executive character.',
      role: 'Corporate Print & Identity Designer',
      tools: 'Adobe Illustrator · Photoshop · CMYK Print PDF',
      deliverables: [
        '90 × 55 mm Two-Sided Executive Card',
        'WSE 2021 Maritime Anchor & Rope Seal',
        'Aligned Contact Icon Column & Print PDF',
        'Smoked Oak & Limestone 3D Studio Mockup',
      ],
      typographySpec: 'Classic Display Serif + Balanced Contact Script',
      gridSpec: '90 × 55 mm · Front & Back CMYK · WSE 2021',
      palette: [
        { name: 'Maritime Blue', hex: '#1F4E78' },
        { name: 'Warm Ochre', hex: '#E59C47' },
        { name: 'Deep Navy Ink', hex: '#1C2434' },
        { name: 'Matte Stock White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/wallstreet_card_flat.webp',
      imageAlt:
        'Flat front and back offset proof of the Wall Street Egypt Freight Forwarder business card for Ashraf Gamal El-Haddad',
      mockupUrl: 'assets/opt/wallstreet_card_mockup.webp',
      mockupAlt:
        '3D studio mockup displaying front and back of the Wall Street Egypt Freight Forwarder business card resting on smoked oak wood',
      liveUrl: 'assets/aistudio/Ashraf_Gamal_ff0af105.pdf',
    },
    {
      id: 'bahayatex-carpet-business-card',
      indexNumber: '34',
      title: 'BAHAYATEX — Carpet & Area Rug Business Card',
      subtitle: 'Bilingual Egypt & Syria Industrial Card with Woven Carpet Cover Visual',
      client: 'BAHAYATEX Carpet & Area Rug Industry',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided bilingual industrial business card for BAHAYATEX Carpet & Area Rug Industry, mapping factory branches in Aleppo (Sheikh Najjar Industrial City) and Egypt (10th of Ramadan City) with national flags on the Arabic face and woven rug rolls on royal cobalt blue on the reverse.',
      challenge:
        'Keep two international branch addresses, four phone numbers, email, website, and flag markers balanced and scannable on compact business card stock.',
      solution:
        'Split the Arabic side into mirrored two-column branch blocks grounded by a sweeping navy-and-orange curve, contrasted against a bold royal-blue photographic showcase cover with patterned carpet rolls.',
      outcome:
        'Trade-ready industrial card deployed across Syrian and Egyptian textile markets, staged on warm honed travertine beside folded navy textile.',
      role: 'Industrial Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Bilingual Card (Syria & Egypt)',
        'Flag Badges & Symmetrical Branch Directory',
        'Royal Cobalt Carpet Roll Cover Composite',
        'Honed Travertine & Wool Swatch 3D Mockup',
      ],
      typographySpec: 'Bold Industrial Arabic + Geometric Sans',
      gridSpec: '90 × 55 mm · Syria & Egypt Branches · CMYK',
      palette: [
        { name: 'Royal Carpet Blue', hex: '#183482' },
        { name: 'Signal Amber', hex: '#F38B15' },
        { name: 'Flag Crimson', hex: '#D9222A' },
        { name: 'Clean White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/bahayatex_card_flat.webp',
      imageAlt:
        'Flat front and back offset proof of the BAHAYATEX Carpet & Area Rug Industry card displaying Syria and Egypt branch directories',
      mockupUrl: 'assets/opt/bahayatex_card_mockup.webp',
      mockupAlt:
        '3D showroom studio mockup displaying front and back faces of the BAHAYATEX carpet business card on travertine stone beside folded navy fabric',
      liveUrl: 'assets/aistudio/BAHAY_TEX_ee0bc2c2.pdf',
    },
    {
      id: 'elsewedy-cables-business-card',
      indexNumber: '35',
      title: 'ELSEWEDY CABLES — Executive Business Card',
      subtitle: 'Corporate Purchasing Department Card with Dual-Tone Architectural Bar & QR Reverse',
      client: 'Elsewedy Cables · Elsewedy Electric',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided corporate business card for the Local Purchasing Department at Elsewedy Cables (10th of Ramadan City Industrial Zone A3), pairing the crisp Elsewedy Cables wordmark with structured executive contact lines and a continuous gray-and-crimson divider linking front and back.',
      challenge:
        'Organize mobile, factory extension, fax, email, and industrial zone address on open white stock while preserving executive restraint and cross-face visual continuity.',
      solution:
        'Built an asymmetric Swiss-inspired grid placing the wordmark on the left and tabular contact fields beneath the gray-crimson bar on the right, mirrored cleanly into the back face alongside the corporate URL and QR code.',
      outcome:
        'Production-ready executive stationery for industrial procurement teams, staged in a 3D studio mockup on matte dark basalt stone with brushed copper-bronze trim.',
      role: 'Corporate Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Double-Sided Executive Card',
        'Structured Procurement & Factory Contact Grid',
        'Continuous Divider & QR Reverse Artwork',
        'Dark Basalt & Copper Trim 3D Mockup',
      ],
      typographySpec: 'Clean Swiss Industrial Sans',
      gridSpec: '90 × 55 mm · CMYK Offset · 350gsm',
      palette: [
        { name: 'Elsewedy Crimson', hex: '#C82333' },
        { name: 'Industrial Charcoal', hex: '#231F20' },
        { name: 'Steel Silver', hex: '#A6A8AB' },
        { name: 'Coated White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/elsewedyelectric_card_flat.webp',
      imageAlt:
        'Flat front and back offset press proof of the Elsewedy Cables executive business card for Essam Saleh Mansour with corporate QR code',
      mockupUrl: 'assets/opt/elsewedyelectric_card_mockup.webp',
      mockupAlt:
        '3D studio mockup displaying front and back faces of the Elsewedy Cables business card on dark matte basalt stone with copper accent strip',
      liveUrl: 'assets/aistudio/elsewedyelectric_7ad2c475.pdf',
    },
    {
      id: 'kandil-egypt-business-card',
      indexNumber: '36',
      title: 'KANDIL EGYPT — Industrial & Engineering Works Card',
      subtitle: 'High-Contrast Sales Representative Card with Full-Bleed Crimson Reverse',
      client: 'Kandil Egypt — Industrial & Engineering Works',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided business card for Kandil Egypt Industrial & Engineering Works (3rd Industrial Zone A4, 10th of Ramadan City), pairing a crisp white functional directory with QR code on the front and a full-bleed crimson brand showcase with white diamond emblem on the reverse.',
      challenge:
        'Balance fast field-sales scannability on the contact face with unmistakable industrial brand impact on the flip side.',
      solution:
        'Framed the front around a strict typographic hierarchy anchored by a crimson divider under "Industrial & Engineering Works" and a scannable QR lockup, contrasted by a flood-crimson #ED1C24 reverse.',
      outcome:
        'Durable, high-impact industrial stationery showcased on honed architectural gray concrete under crisp studio lighting.',
      role: 'Industrial Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Sales Representative Double-Sided Card',
        'White Functional Front & Full-Bleed Crimson Reverse',
        'QR Code & Industrial Block Directory Lockup',
        'Architectural Concrete Slab 3D Mockup',
      ],
      typographySpec: 'Bold Industrial Display + Clean Grotesque',
      gridSpec: '90 × 55 mm · Full-Bleed Reverse · CMYK',
      palette: [
        { name: 'Kandil Crimson', hex: '#ED1C24' },
        { name: 'Engineering Black', hex: '#231F20' },
        { name: 'Steel Gray', hex: '#6B7280' },
        { name: 'Stock White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/kandil_card_flat.webp',
      imageAlt:
        'Flat front and back offset proof of the Kandil Egypt business card displaying Islam Mohamed sales contacts and flood-crimson reverse',
      mockupUrl: 'assets/opt/kandil_card_mockup.webp',
      mockupAlt:
        '3D studio mockup showcasing front and back stacks of the Kandil Egypt industrial business card on honed gray concrete',
      liveUrl: 'assets/aistudio/Kandil-_Islam_Mohamed_b758ccd9.pdf',
    },
    {
      id: 'mac-carpet-business-card',
      indexNumber: '37',
      title: 'MAC Carpet — Al-Madina Showroom Business Card',
      subtitle: 'Oriental Weavers Group Showroom Card with Tri-Color Wave & Facebook QR',
      client: 'MAC Carpet (Oriental Weavers Group) — Al-Madina Showroom',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided showroom card for MAC Carpet (member of Oriental Weavers Group) at Al-Madina Showroom in 10th of Ramadan City, flowing the brand four-color ribbon emblem into sweeping navy, crimson, and yellow waves paired with a Facebook-badged QR code on the back.',
      challenge:
        'Keep the Arabic branch title, First District Center address, and three customer service numbers inviting and legible while preserving Oriental Weavers group heritage.',
      solution:
        'Carved a smooth vertical color wave along the left margin of the front card to frame centered Arabic typography and color-coded location/phone badges, echoed across the bottom edge of the QR reverse.',
      outcome:
        'Approachable retail showroom stationery ready for customer handover and instant social follow-up, staged on warm European oak.',
      role: 'Retail Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Double-Sided Showroom Card',
        'Tri-Color Sweeping Wave System & Arabic Hierarchy',
        'Centered Facebook-Badged QR Code Reverse',
        'Warm European Oak Showroom 3D Mockup',
      ],
      typographySpec: 'Bold Retail Arabic + Bilingual MAC Emblem',
      gridSpec: '90 × 55 mm · 4-Color Group Palette · CMYK',
      palette: [
        { name: 'MAC Royal Navy', hex: '#004B87' },
        { name: 'Signal Crimson', hex: '#E31E24' },
        { name: 'Showroom Gold', hex: '#F8D210' },
        { name: 'Meadow Green', hex: '#007A3D' },
      ],
      imageUrl: 'assets/opt/mac_card_flat.webp',
      imageAlt:
        'Flat front and back offset proof of the MAC Carpet Al-Madina Showroom card displaying 10th of Ramadan address and Facebook QR code',
      mockupUrl: 'assets/opt/mac_card_mockup.webp',
      mockupAlt:
        '3D showroom mockup displaying front and back faces of the MAC Carpet Al-Madina Showroom card on warm European oak',
      liveUrl: 'assets/aistudio/Mac_card_90d5d7f4.pdf',
    },
    {
      id: 'pure-cosmetics-business-card',
      indexNumber: '38',
      title: "PURE Masr Cosmetics — Nature's Purity Card",
      subtitle: 'Origami Emerald Fold Stationery for Procurement Manager Mohamed El Shafaey',
      client: 'Pure Masr for Cosmetics (PURE Nature’s Purity)',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        "Double-sided corporate card for Pure Masr for Cosmetics (PURE — Nature's Purity), defined by layered emerald-green geometric folds that divide clean white brand panels from matte charcoal contact blocks for Procurement Manager Mohamed El Shafaey.",
      challenge:
        'Unite fresh botanical skincare purity with crisp B2B procurement authority on a compact double-sided layout.',
      solution:
        'Engineered diagonal layered green origami pleats with soft directional shading that flip asymmetrically between front and back, keeping the PURE wordmark prominent against both matte charcoal and crisp white.',
      outcome:
        'Distinctive high-contrast cosmetic stationery staged in a 3D studio mockup atop honed Carrara white marble with dark olive stone trim.',
      role: 'Brand Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Double-Sided Cosmetics Stationery',
        'Layered Emerald Origami Fold & Soft Depth Shading',
        'Procurement Contact Directory & Asymmetric Reverse',
        'Carrara White Marble 3D Studio Mockup',
      ],
      typographySpec: 'Dual-Weight Modern Sans + PURE Brand Mark',
      gridSpec: '90 × 55 mm · Diagonal Origami Split · CMYK',
      palette: [
        { name: 'Pure Emerald', hex: '#2D9B45' },
        { name: 'Botanical Leaf', hex: '#49A942' },
        { name: 'Matte Charcoal', hex: '#1C1E1F' },
        { name: 'Carrara White', hex: '#F5F6F7' },
      ],
      imageUrl: 'assets/opt/pure_card_flat.webp',
      imageAlt:
        "Flat front and back offset press proof of the PURE Nature's Purity cosmetics card for Mohamed El Shafaey",
      mockupUrl: 'assets/opt/pure_card_mockup.webp',
      mockupAlt:
        "3D studio mockup showcasing front and back stacks of the PURE Nature's Purity business card on honed white Carrara marble",
      liveUrl: 'assets/aistudio/Pure_card_75756e1e.pdf',
    },
    {
      id: 'sn-hire-hr-business-card',
      indexNumber: '39',
      title: 'SN HIRE — Recruitment & HR Solutions Card',
      subtitle: 'Monochrome Editorial Stationery for Co-Founder Neven Yasser Saad',
      client: 'SN HIRE — Recruitment & HR Solutions',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Minimalist monochrome double-sided business card for Cairo-based consultancy SN HIRE (Recruitment & HR Solutions), centering on an architectural inline SN monogram, crisp vertical rule dividing leadership contacts and LinkedIn handle, script tagline "People. Talent. Growth.", and Facebook QR reverse.',
      challenge:
        'Project executive advisory credibility and human warmth using strictly black-and-white typography without color accents.',
      solution:
        'Balanced an editorial two-column front layout anchored by an ultra-thin hairline divider with a monumental centered brand lockup and bottom-left Facebook QR code on the reverse.',
      outcome:
        'Timeless advisory stationery photographed in a 3D studio mockup over dark anthracite slate with a brushed chrome inlay.',
      role: 'Corporate Identity & Print Designer',
      tools: 'Adobe Illustrator · Typography Grid · Prepress PDF',
      deliverables: [
        '90 × 55 mm Monochrome Executive Card',
        'Architectural Inline SN Monogram & Hairline Grid',
        'LinkedIn Directory & Facebook QR Reverse',
        'Anthracite Slate Executive Desk 3D Mockup',
      ],
      typographySpec: 'Light Geometric Sans + Signature Script',
      gridSpec: '90 × 55 mm · Pure Monochrome · 400gsm Cotton Stock',
      palette: [
        { name: 'Ink Black', hex: '#1A1A1A' },
        { name: 'Slate Graphite', hex: '#4B5563' },
        { name: 'Hairline Gray', hex: '#D1D5DB' },
        { name: 'Cotton White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/snhire_card_flat.webp',
      imageAlt:
        'Flat front and back offset press proof of the SN HIRE Recruitment & HR Solutions business card for Neven Yasser Saad',
      mockupUrl: 'assets/opt/snhire_card_mockup.webp',
      mockupAlt:
        '3D studio mockup displaying front and back faces of the monochrome SN HIRE business card on a dark anthracite slate consulting desk',
      liveUrl: 'assets/aistudio/SN_HIRE_Neven_29b4e9b6.pdf',
    },
    {
      id: 'elshams-plastic-business-card',
      indexNumber: '40',
      title: 'Elshams International — Plastic & Import Card',
      subtitle: 'Commercial Manager Stationery with Amber Arabic Calligraphic Sun Emblem',
      client: 'Elshams International for Plastic and Import',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided industrial trade card for Elshams International for Plastic and Import (10th of Ramadan City Industrial Center), pairing a warm ivory stock and golden-amber calligraphic Shams sun emblem with bold navy typography and a clean scannable QR block for Eng. Mostafa Mohamed.',
      challenge:
        'Harmonize an intricate Arabic calligraphic brand mark with the long English corporate name, industrial zone coordinates, and QR lockup.',
      solution:
        'Anchored the full Elshams lockup top-left above a centered leadership name and golden horizontal rule that organizes phone, email, address, and QR code cleanly across the bottom, mirrored by a pure calligraphic reverse cover.',
      outcome:
        'Warm, unmistakable manufacturing trade stationery staged in a 3D mockup over matte midnight-navy stone trimmed with brushed warm brass.',
      role: 'Industrial Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Industrial & Import Trade Card',
        'Calligraphic Shams Emblem Front & Reverse Lockup',
        '10th of Ramadan Industrial Directory & QR Layout',
        'Midnight Navy Stone & Brushed Brass 3D Mockup',
      ],
      typographySpec: 'Arabic Calligraphic Mark + Heavy Corporate Sans',
      gridSpec: '90 × 55 mm · Warm Ivory Stock · CMYK',
      palette: [
        { name: 'Shams Amber Gold', hex: '#FDB913' },
        { name: 'Corporate Indigo', hex: '#181B43' },
        { name: 'Warm Cream Ivory', hex: '#F7F3EA' },
        { name: 'Deep Ochre', hex: '#C98A00' },
      ],
      imageUrl: 'assets/opt/elshams_card_flat.webp',
      imageAlt:
        'Flat front and back offset proof of the Elshams International for Plastic and Import card for Eng. Mostafa Mohamed',
      mockupUrl: 'assets/opt/elshams_card_mockup.webp',
      mockupAlt:
        '3D studio mockup showcasing front and back stacks of the Elshams International business card on dark midnight-navy stone with warm brass trim',
      liveUrl: 'assets/aistudio/shams2_36bd890d.pdf',
    },
    {
      id: 'al-shabrawy-restaurant-business-card',
      indexNumber: '41',
      title: 'Al Shabrawy Restaurant — Marketing Executive Card',
      subtitle: 'Ornamental Crimson Hospitality Stationery for Marketing Manager Shaher Abo Rowstom',
      client: 'Al Shabrawy Restaurant',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided hospitality card for Al Shabrawy Restaurant Marketing Manager Shaher Abo Rowstom, weaving pastel rose arabesque flourishes across clean white into a deep ornamental crimson side separated by an elevated white triple-flame medallion emblem, backed by a flood-crimson Sh shabrawy cover.',
      challenge:
        'Unite ornate traditional hospitality patternwork with crisp scannability for marketing phone lines, WhatsApp, and email.',
      solution:
        'Softened the blush floral motif beneath classic crimson serif typography and circular contact badges, linking front to back via continuous twin horizontal white bars.',
      outcome:
        'Warm, unmistakable culinary brand stationery showcased in a 3D mockup on cream travertine limestone trimmed with dark walnut wood.',
      role: 'Hospitality Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Double-Sided Restaurant Stationery',
        'Seamless Floral Flourish & Twin-Rule Split System',
        'Drop-Shadowed Circular Flame Medallion Lockup',
        'Warm Travertine & Walnut Trim 3D Mockup',
      ],
      typographySpec: 'Classic Crimson Serif + Wide-Tracked All-Caps',
      gridSpec: '90 × 55 mm · Continuous Pattern · CMYK',
      palette: [
        { name: 'Shabrawy Crimson', hex: '#B91C22' },
        { name: 'Ornamental Coral', hex: '#DF5A5E' },
        { name: 'Soft Blush Motif', hex: '#F4D5D6' },
        { name: 'Editorial Charcoal', hex: '#1F2937' },
      ],
      imageUrl: 'assets/opt/shabrawy_card_flat.webp',
      imageAlt:
        'Flat front and back offset proof of the Al Shabrawy Restaurant business card for Shaher Abo Rowstom with ornamental crimson reverse',
      mockupUrl: 'assets/opt/shabrawy_card_mockup.webp',
      mockupAlt:
        '3D studio mockup showcasing front and back stacks of the Al Shabrawy Restaurant business card on cream travertine limestone',
      liveUrl: 'assets/aistudio/_________0caeab44.pdf',
    },
    {
      id: 'require-med-medical-business-card',
      indexNumber: '42',
      title: 'Require Med — Medical Supplies & Services Card',
      subtitle: 'Dual-Wave Healthcare Card with Marketing Contacts & Arabic Service Scope',
      client: 'Require Med for Medical Services',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided healthcare business card for Require Med for Medical Services, combining the RM heart-in-hands medical emblem, overlapping sky-blue and emergency-crimson arcs, marketing leadership contact lines for Mr. Mohamed El Sayed on the front, and an Arabic breakdown covering medical insurance, equipment supply, and home nursing on the reverse.',
      challenge:
        'Present four distinct Arabic healthcare service lines alongside bilingual branding while preserving sterile clinical clarity.',
      solution:
        'Allocated the calm sky-blue reverse arc to justified crisp white Arabic service rows, keeping the white contact front open and fast to dial.',
      outcome:
        'Trustworthy medical B2B stationery staged in a 3D studio mockup on matte platinum-gray Corian clinic counter with brushed steel edging.',
      role: 'Healthcare Identity & Print Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress PDF',
      deliverables: [
        '90 × 55 mm Healthcare Services Card',
        'Overlapping Sky-Blue & Crimson Arc Geometry',
        'Bilingual Contact Front & Arabic Services Reverse',
        'Platinum Corian Clinic Counter 3D Mockup',
      ],
      typographySpec: 'Stretched Clinical Arabic + Clean Sans',
      gridSpec: '90 × 55 mm · Mirrored Wave Layout · CMYK',
      palette: [
        { name: 'Medical Sky Blue', hex: '#2A93D5' },
        { name: 'Clinical Teal', hex: '#0A6998' },
        { name: 'Care Crimson', hex: '#E12630' },
        { name: 'Sterile White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/requiremed_card_flat.webp',
      imageAlt:
        'Flat front and back offset press proof of the Require Med card displaying Mohamed El Sayed contacts and Arabic medical services',
      mockupUrl: 'assets/opt/requiremed_card_mockup.webp',
      mockupAlt:
        '3D clinic reception mockup showcasing front and back stacks of the Require Med medical card on matte platinum Corian with chrome trim',
      liveUrl: 'assets/aistudio/__________________________ae117436.pdf',
    },
    {
      id: 'wahib-center-management-business-card',
      indexNumber: '43',
      title: 'Wahib Center — Management Stationery Series',
      subtitle: 'Unified 3-Manager System (Fady, George & Maykel Wahib) for Print, IT & Translation',
      client: 'Wahib Center — Computers, Printing, Advertising & Translation',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Unified 6-page leadership stationery series for Wahib Center in 10th of Ramadan City (Al-Ordonia, Abdel Maksoud Complex), spanning cards for Fady Wahib, George Wahib, and Maykel Wahib with the bespoke mouse-calligraphy Arabic logo, Facebook QR block, angled branch bar, and dark slate service reverse.',
      challenge:
        'Standardize three manager profiles across one cohesive offset press sheet while spotlighting all four pillars: computer services, printing, advertising, and certified translation.',
      solution:
        'Anchored a sweeping dark-slate base holding the Facebook QR badge and angled royal-blue location strip while keeping top whitespace crisp for names and numbers, paired with a bold dark-navy reverse cover.',
      outcome:
        'Complete 6-page print-ready stationery suite staged on an ash-wood print studio drafting table trimmed with a cobalt slate rail.',
      role: 'Identity Designer & Prepress Architect',
      tools: 'Adobe Illustrator · Prepress 6-Page PDF · Photoshop',
      deliverables: [
        '90 × 55 mm Multi-Manager Card System (3 Leadership Names)',
        'Bespoke Arabic Mouse-Calligraphy Wahib Emblem',
        'Facebook QR Code & Angled Al-Ordonia Location Bar',
        'Ash Wood Print Studio Drafting Table 3D Mockup',
      ],
      typographySpec: 'Custom Wahib Arabic Wordmark + Industrial Sans',
      gridSpec: '90 × 55 mm · 6-Page Offset Suite · CMYK',
      palette: [
        { name: 'Midnight Slate', hex: '#1E2638' },
        { name: 'Wahib Royal Blue', hex: '#0D5CAB' },
        { name: 'Signal Amber', hex: '#F59E0B' },
        { name: 'Press White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/wahib_card_flat.webp',
      imageAlt:
        'Flat front and back offset press proof of the Wahib Center management business card series displaying Fady Wahib contacts and dark navy service reverse',
      mockupUrl: 'assets/opt/wahib_card_mockup.webp',
      mockupAlt:
        '3D print-studio mockup displaying front and back stacks of the Wahib Center management business card on light ash wood with cobalt steel rail',
      liveUrl: 'assets/aistudio/wahib_card_7b570725.pdf',
    },
    {
      id: 'abe-hatem-shawky-business-card',
      indexNumber: '44',
      title: 'Agricultural Bank of Egypt — Hatem Shawky Card',
      subtitle: 'Bilingual Emerald & Gold Executive Card for Administrative Capital Branch',
      client: 'Agricultural Bank of Egypt (ABE)',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Bilingual double-sided executive business card (English front / Arabic reverse) for Hatem Shawky, Manager of Credit Department at the Agricultural Bank of Egypt Banking Area branch in the New Administrative Capital, balancing a crisp white header with the gold wheat-ear emblem against a deep emerald leaf-watermarked contact zone.',
      challenge:
        'Organize full banking coordinates—direct mobile, landline with extension, New Administrative Capital Banking Area address, and corporate email—into a dignified institutional layout in both English and Arabic.',
      solution:
        'Employed a clean two-tier split separating the bilingual bank identity on white above from the tonal emerald contact block below, anchored by a crisp vertical divider aligning all contact lines cleanly on both faces.',
      outcome:
        'Dignified offset print stationery proofed front and back, presented in a sunlit studio 3D mockup on a dark walnut executive desk inlaid with deep emerald marble.',
      role: 'Banking Identity & Executive Stationery Designer',
      tools: 'Adobe Illustrator · Photoshop · Prepress CMYK',
      deliverables: [
        '90 × 55 mm Bilingual Double-Sided Card (English & Arabic)',
        'ABE Emerald & Gold Emblem Color Alignment',
        'New Administrative Capital Banking Area Typographic Grid',
        'Dark Walnut & Emerald Marble Executive Desk 3D Mockup',
      ],
      typographySpec: 'Clean Institutional Grotesk + Balanced Arabic Sans',
      gridSpec: '90 × 55 mm · Bilingual Front & Back · CMYK',
      palette: [
        { name: 'ABE Emerald', hex: '#0E5B52' },
        { name: 'Harvest Gold', hex: '#B58D3D' },
        { name: 'Shadow Leaf', hex: '#09453E' },
        { name: 'Executive White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/abe_card_flat.webp',
      imageAlt:
        'Flat bilingual offset press proof of the Agricultural Bank of Egypt card for Hatem Shawky showing English and Arabic executive faces',
      mockupUrl: 'assets/opt/abe_card_mockup.webp',
      mockupAlt:
        '3D executive desk mockup displaying English and Arabic faces of the Agricultural Bank of Egypt business card on dark walnut with emerald marble inlay',
      liveUrl: 'assets/aistudio/________________________d509cf17.pdf',
    },
    {
      id: 'dibaj-gulf-abayas-business-card',
      indexNumber: '45',
      title: 'Dibaj Gulf Abayas — Luxury Boutique Card',
      subtitle: 'Matte Obsidian Arabic Calligraphy Identity for Sednawi & Al-Roaa Mall Branches',
      client: 'Dibaj for Gulf Abayas (ديباج للعبايات الخليجي)',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Double-sided luxury fashion business card for Dibaj Gulf Abayas built on a rich matte charcoal-obsidian stock, pairing bold white Arabic calligraphic lettering and symmetrical branch details (Sednawi & Al-Roaa Mall) on the front with a high-contrast rounded-frame scannable QR mark on the reverse.',
      challenge:
        'Evoke refined Gulf fashion luxury while keeping both store locations and phone numbers legible alongside an effortless scan-ready QR reverse.',
      solution:
        'Centered the expressive custom calligraphic wordmark at top hierarchy, balanced the two branches symmetrically left and right with location/phone icons, and dedicated the matching obsidian back exclusively to a crisp white-framed QR mark.',
      outcome:
        'Tactile boutique card uniting artisanal Arabic calligraphy and instant mobile engagement, staged on a honed taupe-limestone boutique counter accented with brushed champagne brass.',
      role: 'Fashion Identity & Print Stationery Designer',
      tools: 'Adobe Illustrator · Arabic Lettering · Prepress PDF',
      deliverables: [
        '90 × 55 mm Double-Sided Matte Obsidian Boutique Card',
        'Calligraphic Wordmark & Two-Branch Contact Hierarchy',
        'High-Contrast Scannable QR Reverse Face',
        'Honed Limestone & Champagne Brass Boutique Counter 3D Mockup',
      ],
      typographySpec: 'Custom Dibaj Arabic Calligraphy + Clean Branch Sans',
      gridSpec: '90 × 55 mm · Full-Bleed Charcoal Coverage · CMYK',
      palette: [
        { name: 'Silk Obsidian', hex: '#231F20' },
        { name: 'Velvet Espresso', hex: '#3D3738' },
        { name: 'Pearl Tint', hex: '#E5E5E5' },
        { name: 'Crisp Ivory', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/dibaj_card_flat.webp',
      imageAlt:
        'Flat front and back offset press proof of the Dibaj Gulf Abayas card showcasing Arabic calligraphy, two branch numbers, and scannable QR reverse',
      mockupUrl: 'assets/opt/dibaj_card_mockup.webp',
      mockupAlt:
        '3D luxury boutique counter mockup displaying front calligraphy and back QR faces of the Dibaj Gulf Abayas card on honed limestone with brass rail',
      liveUrl: 'assets/aistudio/___________3c690bbe.pdf',
    },
    {
      id: 'wahib-sundus-ui-web-design',
      indexNumber: '46',
      title: 'UI/UX Systems & Telemetry Dashboards',
      subtitle: 'Wahib Computer Profile 2026 & Sundus Production Reporting UI',
      client: 'Wahib Center · Sundus Carpet Factory',
      year: '2026',
      category: 'digital-visuals',
      categoryLabel: catLabel('digital-visuals'),
      bentoSlot: 'panoramic',
      summary:
        'Responsive dark-mode brand web profiles and live manufacturing reporting dashboards uniting graphic art direction with front-end code.',
      challenge:
        'Replace static paper catalogs and daily factory logs with fast, ultra-legible interfaces across widescreen monitors and mobile phones.',
      solution:
        'Designed dark obsidian UI schematics and built responsive workflows in HTML, CSS, JavaScript, Bootstrap, and Supabase.',
      outcome:
        'Deployed live web builds actively used by Wahib Center clients and Sundus Carpet Factory leadership.',
      role: 'UI/UX Designer & Front-End Developer',
      tools: 'Photoshop · Illustrator · HTML/CSS/JS · Supabase',
      deliverables: [
        'Responsive Web UI Architecture',
        'Live Production Chart Dashboards',
        'Automated Excel & PDF Exports',
        'Launch Motion & Social Visuals',
      ],
      typographySpec: 'Chakra Petch · JetBrains Mono',
      gridSpec: '12-Column Fluid Breakpoint Grid',
      palette: [
        { name: 'Obsidian Canvas', hex: '#07090E' },
        { name: 'Telemetry Cyan', hex: '#06B6D4' },
        { name: 'Carbon Surface', hex: '#131B29' },
        { name: 'Signal White', hex: '#F8FAFC' },
      ],
      imageUrl: 'assets/opt/bento_digital_hud_1796497807113.webp',
      imageAlt:
        'Ultrawide studio display presenting a dark-mode space-engineering UI design system and schematics',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'youssef-vector-grid-specimen',
      indexNumber: '47',
      title: 'Youssef Studio — Calibration Vector Plate',
      subtitle: 'Interactive Geometric Brand Grid & Live Coordinate Specimen',
      client: 'Personal Design System · Youssef El-Sayed',
      year: '2026',
      category: 'brand-identity',
      categoryLabel: catLabel('brand-identity'),
      bentoSlot: 'panoramic',
      summary:
        'Interactive geometric vector plate demonstrating optical alignment, precision coordinate grids, and orbital construction for brand and motion work.',
      challenge:
        'Express Youssef’s personal union of graphic craft and aerospace engineering discipline inside a live interactive canvas.',
      solution:
        'Built an interactive SVG construction specimen tracking pointer coordinates alongside polar orbital rings and proportional scales.',
      outcome:
        'Anchors the visual DNA across Youssef’s identity guidelines, motion openers, and studio UI.',
      role: 'Graphic Designer & Visual Architect',
      tools: 'Illustrator Vector Math · After Effects · SVG',
      deliverables: [
        'Interactive Geometric Brand Grid',
        'Optical Alignment Coordinates',
        'Motion Graphic Title Keyframes',
        'Digital System Color Tokens',
      ],
      typographySpec: 'Chakra Petch · JetBrains Mono Coordinates',
      gridSpec: 'Polar + 12-Col Cartesian Design Grid',
      palette: [
        { name: 'Deep Space Canvas', hex: '#07090E' },
        { name: 'Calibration Cyan', hex: '#06B6D4' },
        { name: 'Grid Hairline', hex: '#1E293B' },
        { name: 'Amber Marker', hex: '#F59E0B' },
      ],
      imageAlt:
        'Interactive vector brand construction grid specimen with geometric arcs and live cursor coordinates',
      isTypographicSpecimen: true,
    },
    {
      id: 'emite-industrial-racking-catalog',
      indexNumber: '48',
      title: 'EMIT.eg Industrial Storage & Fabrication Catalog (24 Pages)',
      subtitle: 'Complete bilingual product catalog for steel racking systems, dock ramps, elevators & tanks',
      client: 'EMIT.eg Industrial & Trade · 10th of Ramadan City',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Complete 24-page A4 industrial engineering catalog for EMIT.eg ("We Fabricate Futures"), documenting warehouse racking systems, mobile dock ramps, hydraulic lifts, industrial lockers, scrap skips, and metal tanks.',
      challenge:
        'Unify a broad catalog of heavy industrial hardware, facility photography, and dimensional load specification tables into a cohesive bilingual layout built for procurement engineers.',
      solution:
        'Crafted dynamic orange-and-navy hex-wave front and back covers framing steel architecture and warehouse pallets, paired with clean page headers, curved footer folios, and structured spec tables.',
      outcome:
        'Flagship sales catalog used across industrial trade exhibitions and factory warehousing consultations.',
      role: 'Catalog Designer & Prepress Lead',
      tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Prepress',
      deliverables: [
        '24-page A4 print catalog with custom front & back covers',
        'Selective, Drive-In, and Cantilever racking system spreads',
        'Mobile dock ramp load-capacity tables & equipment plates',
        'Press-ready CMYK PDF production master',
      ],
      typographySpec: 'Italic geometric English headlines + clean Arabic technical prose',
      gridSpec: '21 × 29.7 cm (24 Pages · Warehouse & Fabrication Systems)',
      palette: [
        { name: 'EMIT Safety Orange', hex: '#F15A24' },
        { name: 'Industrial Navy', hex: '#132B49' },
        { name: 'Hex Blueprint Blue', hex: '#0E5B9A' },
        { name: 'Press Sheet White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/emite_catalog_covers_flat.webp',
      imageAlt:
        'Flat front and back cover spread of the 24-page EMIT.eg industrial racking catalog featuring orange-and-navy hex waves and warehouse photography',
      mockupUrl: 'assets/opt/emite_catalog_mockup.webp',
      mockupAlt:
        '3D studio mockup showing the standing 24-page EMIT.eg catalog cover beside an open Selective and Drive-In racking interior spread on dark slate',
      galleryImages: [
        {
          url: 'assets/opt/emite_catalog_mockup.webp',
          alt: '3D studio mockup of the EMIT.eg catalog standing cover and open racking spread',
          label: '3D Cover Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/emite_catalog_covers_flat.webp',
          alt: 'Flat front and back cover spread of the EMIT.eg industrial catalog',
          label: 'Covers Spread',
        },
        {
          url: 'assets/opt/emite_catalog_spread_01.webp',
          alt: 'Interior spread covering Selective Racking and Drive-in Racking Systems',
          label: 'Racking Systems (p.1–2)',
        },
        {
          url: 'assets/opt/emite_catalog_spread_02.webp',
          alt: 'Interior spread detailing Cantilever Racking and Mobile Dock Ramp specifications table',
          label: 'Dock Ramps (p.3–7)',
        },
        {
          url: 'assets/opt/emite_catalog_spread_03.webp',
          alt: 'Interior spread showcasing Hydraulic Elevators and heavy Metal Tanks',
          label: 'Lifts & Tanks (p.11–21)',
        },
      ],
      liveUrl: 'assets/aistudio/EMITE_accb83ba.pdf',
    },
    {
      id: 'babcock-brown-poultry-catalog',
      indexNumber: '49',
      title: 'Babcock Brown Management Guide — El Banna Group (41 Pages)',
      subtitle: 'Comprehensive 41-page Arabic technical manual for Misr Hatchery & ISA Babcock Brown',
      client: 'El Banna Group · Misr Hatchery (Since 1974) · 10th of Ramadan',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Full 41-page Arabic technical care and production manual for El Banna Group and Misr Hatchery (authorized ISA / Babcock Brown distributor), featuring growth curves, lighting schedules, environmental controls, and 90-week production tables.',
      challenge:
        'Typeset 41 pages of dense veterinary guidance, anatomical growth curves, and multi-column Arabic data tables spanning weeks 1–90 with effortless readability in farm operations.',
      solution:
        'Designed custom organic-wave front and back covers uniting Misr Hatchery, El Banna Group, and ISA Babcock identities, paired with disciplined RTL table grids and consistent El Banna Hatchery footer marks.',
      outcome:
        'Official printed field manual distributed to commercial poultry farms across Egypt to standardize nutrition, lighting, and egg production benchmarks.',
      role: 'Editorial Book Designer & RTL Technical Typesetter',
      tools: 'Adobe InDesign · Illustrator · Photoshop · Print Production',
      deliverables: [
        '41-page RTL Arabic technical handbook & care manual',
        'Custom cover and back-cover architecture for El Banna Group & ISA',
        'Rearing & 18–90 week production tables and growth charts',
        'High-resolution offset press PDF master',
      ],
      typographySpec: 'Legible Arabic book prose + aligned tabular Arabic numerals',
      gridSpec: 'Tall Pocket Guide (41 Pages · Charts & Performance Tables)',
      palette: [
        { name: 'El Banna Green', hex: '#3B9E44' },
        { name: 'Babcock Umber', hex: '#6D3E1C' },
        { name: 'ISA Genetics Blue', hex: '#0077B6' },
        { name: 'Warm Editorial Cream', hex: '#F6F3EC' },
      ],
      imageUrl: 'assets/opt/babcock_brown_catalog_covers_flat.webp',
      imageAlt:
        'Flat Arabic RTL front and back cover spread of the 41-page Babcock Brown management guide for El Banna Group and Misr Hatchery',
      mockupUrl: 'assets/opt/babcock_brown_catalog_mockup.webp',
      mockupAlt:
        '3D studio mockup presenting the 41-page Babcock Brown handbook standing cover beside an open rearing curve and weekly schedule spread on warm limestone',
      galleryImages: [
        {
          url: 'assets/opt/babcock_brown_catalog_mockup.webp',
          alt: '3D studio mockup of the Babcock Brown manual standing cover and open growth chart spread',
          label: '3D Cover Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/babcock_brown_catalog_covers_flat.webp',
          alt: 'Arabic RTL back cover (El Banna Group) and front cover (Misr Hatchery Babcock Brown)',
          label: 'Covers Spread',
        },
        {
          url: 'assets/opt/babcock_brown_catalog_spread_01.webp',
          alt: 'Body weight and skeletal growth curve alongside the 18-week rearing table',
          label: 'Growth Curve & Rearing',
        },
        {
          url: 'assets/opt/babcock_brown_catalog_spread_02.webp',
          alt: 'Weekly production performance benchmark tables spanning weeks 18 through 90',
          label: 'Production Tables (18–90w)',
        },
        {
          url: 'assets/opt/babcock_brown_catalog_spread_03.webp',
          alt: 'Lighting intensity schedules and temperature-humidity housing guidelines',
          label: 'Lighting & Climate',
        },
      ],
      liveUrl: 'assets/aistudio/Brown_All_5797b8d8.pdf',
    },
    {
      id: 'stars-metal-forming-catalog',
      indexNumber: '50',
      title: 'STARS Metal Forming & Trading Catalog (40 Pages)',
      subtitle: 'Comprehensive industrial catalog for stainless tanks, commercial kitchens, racking, handrails & metal doors',
      client: 'STARS Metal Forming & Trading (Est. 2017)',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Full 40-page A4 Arabic industrial product catalog designed for STARS Metal Forming & Trading, showcasing stainless steel tanks, central kitchen fabrication, pallet storage racks, partitions, handrails, wall cladding, and elevator doors.',
      challenge:
        'Organize dozens of on-site industrial fabrication photographs across ten heavy engineering product lines into one cohesive, high-contrast catalog built for rapid buyer scanning.',
      solution:
        'Designed a bold jet-black and crimson-red cover featuring molten steel and rolled coil photography, unified across interior spreads with alternating curved charcoal-red ribbon frames and precision dot-grid markers.',
      outcome:
        'Flagship sales catalog used in B2B plant contracting, hospitality kitchen tenders, and industrial trade outreach.',
      role: 'Industrial Catalog Designer & Prepress Specialist',
      tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Prepress',
      deliverables: [
        '40-page A4 RTL Arabic industrial product catalog',
        'Custom front cover and back cover featuring the STARS star-gear mark',
        'Dedicated product spreads for tanks, kitchens, storage racks, handrails & metal doors',
        'Press-ready CMYK PDF production file',
      ],
      typographySpec: 'Bold signal-red geometric Arabic section titles + clean service lists',
      gridSpec: '21 × 29.7 cm (40 Pages · Stainless Steel & Metal Fabrication)',
      palette: [
        { name: 'Forge Signal Red', hex: '#E31E24' },
        { name: 'Jet Forge Black', hex: '#0A0A0A' },
        { name: 'Steel Charcoal', hex: '#262626' },
        { name: 'Clean Press White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/stars_catalog_covers_flat.webp',
      imageAlt:
        'Flat Arabic RTL back and front cover spread of the 40-page STARS Metal Forming & Trading industrial catalog in black and crimson red',
      mockupUrl: 'assets/opt/stars_catalog_mockup.webp',
      mockupAlt:
        '3D studio mockup presenting the standing 40-page STARS Metal Forming catalog cover beside an open commercial kitchens and pallet racking spread',
      galleryImages: [
        {
          url: 'assets/opt/stars_catalog_mockup.webp',
          alt: '3D studio mockup of the STARS catalog standing cover and open kitchens/racking spread',
          label: '3D Cover Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/stars_catalog_covers_flat.webp',
          alt: 'Back cover with star-gear mark and front cover of the STARS Metal Forming catalog',
          label: 'Covers Spread',
        },
        {
          url: 'assets/opt/stars_catalog_spread_01.webp',
          alt: 'Interior spread showcasing services overview and industrial stainless steel tanks',
          label: 'Services & Tanks (p.5–6)',
        },
        {
          url: 'assets/opt/stars_catalog_spread_02.webp',
          alt: 'Facing spread comparing commercial stainless kitchen fabrication and pallet storage racks',
          label: 'Kitchens & Racks (p.9–14)',
        },
        {
          url: 'assets/opt/stars_catalog_spread_03.webp',
          alt: 'Interior plates detailing exterior glass-steel handrails and stainless metal/elevator doors',
          label: 'Handrails & Doors (p.27–36)',
        },
      ],
      liveUrl: 'assets/aistudio/Stars__5650ac06.pdf',
    },
    {
      id: 'wahib-print-profile-catalog',
      indexNumber: '51',
      title: 'Wahib Center 2026 Print Company Profile (8 Pages)',
      subtitle: 'Editorial print profile for IT & language training, printing, certified translation & advertising',
      client: 'Wahib Computer & Languages Center (Since 1998) · 3 Branches',
      year: '2026',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Dedicated 8-page A4 print edition of the Wahib Center 2026 corporate profile across its three 10th of Ramadan branches, presenting computer & language courses, commercial printing, certified translation, hardware service, and digital marketing.',
      challenge:
        'Distill five distinct service divisions alongside three branch addresses and a branded QR code into an 8-page editorial brochure that reads effortlessly on paper.',
      solution:
        'Built crisp hexagonal photo cutouts and diagonal architectural planes in deep navy, royal cobalt, and amber orange, anchored by real classroom visuals, the official C.R. 7744 translation seal, and print production showcase.',
      outcome:
        'Official physical corporate profile distributed across all three center branches to students, institutions, and business clients.',
      role: 'Corporate Editorial & Print Profile Designer',
      tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Print',
      deliverables: [
        '8-page A4 RTL print company profile booklet',
        'Front and back covers with three-branch directory and branded QR code',
        'Facing service spreads covering training, printing, translation, maintenance & marketing',
        'Print-ready CMYK PDF production file',
      ],
      typographySpec: 'Geometric bold Arabic section headers + high-contrast amber bullet points',
      gridSpec: '21 × 29.7 cm (8 Pages · Print Corporate Profile)',
      palette: [
        { name: 'Deep Architectural Navy', hex: '#1B263B' },
        { name: 'Wahib Royal Cobalt', hex: '#0B56A4' },
        { name: 'Accent Amber Orange', hex: '#F58220' },
        { name: 'Paper Press White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/wahib_profile_catalog_covers_flat.webp',
      imageAlt:
        'Flat Arabic RTL back and front cover spread of the Wahib Center 2026 print company profile featuring hexagonal frames and QR directory',
      mockupUrl: 'assets/opt/wahib_profile_catalog_mockup.webp',
      mockupAlt:
        '3D studio mockup presenting the standing Wahib Center 2026 print profile cover beside an open training and computer printing spread',
      galleryImages: [
        {
          url: 'assets/opt/wahib_profile_catalog_mockup.webp',
          alt: '3D studio mockup of the Wahib Center 2026 print profile cover and open spread',
          label: '3D Cover Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/wahib_profile_catalog_covers_flat.webp',
          alt: 'Back cover with three branch addresses and QR code alongside front cover',
          label: 'Covers Spread',
        },
        {
          url: 'assets/opt/wahib_profile_catalog_spread_01.webp',
          alt: 'Facing spread presenting IT/language training courses and computer printing services',
          label: 'Training & Print (p.3–4)',
        },
        {
          url: 'assets/opt/wahib_profile_catalog_spread_02.webp',
          alt: 'Facing spread highlighting stamped certified translation and hardware maintenance',
          label: 'Translation & Repair (p.5–6)',
        },
        {
          url: 'assets/opt/wahib_profile_catalog_spread_03.webp',
          alt: 'Closing spread covering offset print, web design, signage, and digital marketing',
          label: 'Advertising & Web (p.7–8)',
        },
      ],
      liveUrl: 'assets/aistudio/Wahib_computer_profile_2026_-_print_eb6e254f.pdf',
    },
    {
      id: 'alqatr-almalaki-food-catalog',
      indexNumber: '52',
      title: 'Al-Qatr Al-Malaki Food Products Catalog (12 Pages)',
      subtitle: 'Natural specialty food catalog featuring honey, mufaqa, Palestinian makhtoum, tahina, mughat & stuffed dates',
      client: 'Al-Qatr Al-Malaki Food Products · 10th of Ramadan',
      year: '2025',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Complete 12-page A4 print and digital product catalog designed for Al-Qatr Al-Malaki, highlighting artisanal honey blends, mufaqa, Palestinian makhtoum, pure sesame tahina, nut-topped sahlab and mughat, and stuffed dates.',
      challenge:
        'Unify diverse glass jars and specialty food trays inside a warm, appetizing editorial layout while clearly organizing ingredient lists, nutrition tables, preparation steps, and weights.',
      solution:
        'Paired a signature royal honey-gold and dark olive palette with the circular honeycomb-jar emblem, clean tabletop photography, and structured vertical nutrition & recipe panels.',
      outcome:
        'Print-ready and shareable commercial catalog supporting wholesale pitches, retail orders, and food trade showcases.',
      role: 'Food Catalog & Editorial Print Designer',
      tools: 'Adobe InDesign · Illustrator · Photoshop · CMYK Print',
      deliverables: [
        '12-page A4 Arabic RTL product catalog',
        'Front cover and illustrated honeycomb-and-bee back cover',
        'Individual product spreads with nutrition facts & preparation guides',
        'High-resolution CMYK PDF for print and digital distribution',
      ],
      typographySpec: 'Bold olive Arabic product headers paired with legible amber specification panels',
      gridSpec: '21 × 29.7 cm (12 Pages · Food Product Catalog)',
      palette: [
        { name: 'Royal Honey Gold', hex: '#DDA72E' },
        { name: 'Deep Olive Leaf', hex: '#1E2C1B' },
        { name: 'Warm Amber Honey', hex: '#B9781D' },
        { name: 'Crisp Studio White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/alqatr_catalog_covers_flat.webp',
      imageAlt:
        'Flat back and front cover spread of the Al-Qatr Al-Malaki food catalog featuring honeycomb illustrations and Palestinian Makhtoum jar',
      mockupUrl: 'assets/opt/alqatr_catalog_mockup.webp',
      mockupAlt:
        '3D studio mockup presenting the golden standing Al-Qatr Al-Malaki food catalog cover beside open mughat and sahlab spreads',
      galleryImages: [
        {
          url: 'assets/opt/alqatr_catalog_mockup.webp',
          alt: '3D studio mockup of the Al-Qatr Al-Malaki food products catalog',
          label: '3D Cover Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/alqatr_catalog_covers_flat.webp',
          alt: 'Illustrated honeycomb back cover paired with the golden front cover',
          label: 'Covers Spread',
        },
        {
          url: 'assets/opt/alqatr_catalog_spread_01.webp',
          alt: 'Mufaqa jar & nutrition facts table alongside full Al-Qatr Al-Malaki family display',
          label: 'Mufaqa & Family (p.2–11)',
        },
        {
          url: 'assets/opt/alqatr_catalog_spread_02.webp',
          alt: 'Facing product spreads for nut mughat and sahlab with preparation instructions',
          label: 'Mughat & Sahlab (p.4–8)',
        },
        {
          url: 'assets/opt/alqatr_catalog_spread_03.webp',
          alt: 'Sesame almond dates tray and pure sesame tahina spreads',
          label: 'Dates & Tahina (p.7–10)',
        },
      ],
      liveUrl: 'assets/aistudio/_____________201ae9b3.pdf',
    },
    {
      id: 'zeina-behaviors-magazine',
      indexNumber: '53',
      title: "Zina's Behaviors Educational Magazine (48 Pages)",
      subtitle: 'Academic child-education & positive parenting magazine for Ain Shams University',
      client: 'Dept. of Child Education · Faculty of Specific Education · Ain Shams University',
      year: '2025',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        "Full 48-page editorial layout and visual direction for the 2024–2025 issue of 'Zina's Behaviors', an academic child-psychology and parenting magazine covering anger, stubbornness, honesty, social anxiety, children of determination, and personal boundaries.",
      challenge:
        'Transform 48 pages of specialized educational psychology guidance for mothers and teachers into a joyful, scannable print magazine rich with character art and video QR links.',
      solution:
        'Built an approachable pastel rose and sky-blue scrapbook system centered around the illustrated Zina mascot, torn-paper frames, ruled sticky notes, and scannable YouTube QR badges.',
      outcome:
        'Complete 48-page publication supporting faculty supervision teams, families, and child education workshops.',
      role: 'Editorial Magazine & Educational Print Designer',
      tools: 'Adobe InDesign · Illustrator · Photoshop · Editorial Print',
      deliverables: [
        '48-page A4 Arabic RTL illustrated educational magazine',
        'Star-collage front and back covers with Zina character mascot',
        'Two-page sticky-note index, topic spreads, and child behavior scale',
        'Print-ready editorial PDF with embedded educational QR links',
      ],
      typographySpec: 'Friendly display Arabic titles + airy pastel reading cards for parents & educators',
      gridSpec: '21 × 29.7 cm (48 Pages · Educational Magazine)',
      palette: [
        { name: 'Soft Pastel Rose', hex: '#F3B5BC' },
        { name: 'Gentle Sky Blue', hex: '#CBE5EC' },
        { name: 'Warm Coral Accent', hex: '#D96B78' },
        { name: 'Editorial Charcoal', hex: '#26232B' },
      ],
      imageUrl: 'assets/opt/zeina_magazine_covers_flat.webp',
      imageAlt:
        "Flat back and front cover spread of Zina's Behaviors educational magazine 2024–2025 with Ain Shams University emblem",
      mockupUrl: 'assets/opt/zeina_magazine_mockup.webp',
      mockupAlt:
        "3D studio mockup presenting the 48-page Zina's Behaviors magazine cover beside its opening editorial and behavior guide spread",
      galleryImages: [
        {
          url: 'assets/opt/zeina_magazine_mockup.webp',
          alt: "3D studio mockup of Zina's Behaviors magazine cover and opening spread",
          label: '3D Cover Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/zeina_magazine_covers_flat.webp',
          alt: "Editorial team closing note & QR back cover paired with Zina's front cover",
          label: 'Covers Spread',
        },
        {
          url: 'assets/opt/zeina_magazine_spread_01.webp',
          alt: 'Two-page sticky-note illustrated table of contents across child behavior topics',
          label: 'Illustrated Index (p.5–6)',
        },
        {
          url: 'assets/opt/zeina_magazine_spread_02.webp',
          alt: 'Opening editorial essay and practical child-behavior observation guide with QR code',
          label: 'Editorial & Behavior (p.1–2)',
        },
        {
          url: 'assets/opt/zeina_magazine_spread_03.webp',
          alt: 'Spread on raising children of determination alongside Did You Know torn-paper tips',
          label: 'Inclusion & Did You Know (p.31–32)',
        },
      ],
      liveUrl: 'assets/aistudio/__________62ef8967.pdf',
    },
    {
      id: 'lactoiron-supplement-bottle-label',
      indexNumber: '54',
      title: 'Lactoiron Iron Supplement Bottle Label (10 Capsules)',
      subtitle: 'Bilingual 360° pharmaceutical bottle wrap label with Supplement Facts, barcode, and 3D mockup',
      client: 'Al-Nahar Pharma Industries · Manufactured by Organix',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Designed the complete 360° wrap-around bottle label for Lactoiron (Ferrous Bisglycinate, Lactoferrin & Folic Acid dietary supplement), pairing dramatic blood-cell splash artwork with strictly organized bilingual regulatory data.',
      challenge:
        'Organizing dense pharmaceutical facts—a full Supplement Facts panel, contraindications, dosage instructions, Egyptian NFSA Registration No. 2506/2021, manufacturer details, and GS1 barcode—across a compact cylindrical label strip.',
      solution:
        'Structured the strip into three balanced cylindrical zones: a deep burgundy-crimson focal center with floating red blood cells and bold yellow Lactoiron lettering flanked by Arabic warnings on the left and English Supplement Facts + barcode on the right.',
      outcome:
        'Press-ready CMYK wrap label engineered for seamless cylindrical alignment on pharmacy supplement bottles.',
      role: 'Pharmaceutical Label & Packaging Designer',
      tools: 'Adobe Illustrator · Photoshop · Cylindrical Print Layout',
      deliverables: [
        '360° bilingual wrap-around supplement label (AR / EN)',
        'Key visual liquid iron splash and red blood cell composite',
        'Supplement Facts table, EAN-13 barcode & NFSA 2506/2021 layout',
        'Dual-angle 3D studio bottle mockup displaying front and facts panels',
      ],
      typographySpec: 'High-contrast clinical sans typography anchored by bold yellow Lactoiron wordmark',
      gridSpec: '160 × 50 mm · 3-Zone 360° Cylindrical Wrap',
      palette: [
        { name: 'Clinical Burgundy', hex: '#7A0D18' },
        { name: 'Vital Crimson', hex: '#B91C2E' },
        { name: 'Lactoiron Gold', hex: '#FDE047' },
        { name: 'Pearl HDPE', hex: '#F7F5F1' },
      ],
      imageUrl: 'assets/opt/lactoiron_label_flat.webp',
      imageAlt:
        'Complete flat wrap-around print sheet for Lactoiron supplement showing Arabic directions, crimson hero front, and Supplement Facts panel',
      mockupUrl: 'assets/opt/lactoiron_label_mockup.webp',
      mockupAlt:
        '3D dual-bottle mockup of Lactoiron dietary supplement displaying both the crimson blood-cell hero front and Supplement Facts barcode flank',
      galleryImages: [
        {
          url: 'assets/opt/lactoiron_label_mockup.webp',
          alt: '3D studio dual-bottle mockup for Lactoiron capsules supplement',
          label: '3D Bottle Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/lactoiron_label_flat.webp',
          alt: 'Full print-ready horizontal wrap label for Lactoiron bottle (160 × 50 mm)',
          label: 'Full Flat Label',
        },
      ],
      liveUrl: 'assets/aistudio/10_b2332545.pdf',
    },
    {
      id: 'baby-vit-pro-dropper-label',
      indexNumber: '55',
      title: 'Baby Vit PRO 10 ml Dropper Bottle Wrap Label',
      subtitle: 'Dual-face Arabic & English cylindrical wrap label for dark amber glass infant Vitamin D3 dropper',
      client: 'Al-Nahar Pharma Industries · Manufactured by Organix',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Designed the micro wrap-around glass dropper label for Baby Vit PRO (10 ml pediatric supplement), maintaining seamless visual continuity with its outer carton box while optimizing clinical readability on a narrow amber bottle circumference.',
      challenge:
        'Maintaining crisp legibility for critical infant dosing rules (1–12 months, 5 drops daily, discard 60 days after opening) and NFSA registration 7557/2023 on a small 10 ml cylindrical bottle surface.',
      solution:
        'Split the wrap into symmetric Arabic and English front faces featuring the pastel pink cloud motif and warm baby photography, bracketing a dedicated crisp white central panel for regulatory text and safety warnings.',
      outcome:
        'Production-accurate cylindrical label designed for dark amber dropper glass with matte black pipette bulb.',
      role: 'Pharmaceutical Micro-Packaging Designer',
      tools: 'Adobe Illustrator · Photoshop · Micro-Label Prepress',
      deliverables: [
        '360° wrap label tailored to 10 ml amber glass dropper bottle',
        'Symmetric Arabic and English front faces with soft cloud die-cut shapes',
        'Central bilingual usage, storage (<30°C), and disclaimer panel',
        '3D studio mockup showcasing twin dark amber glass pipette bottles',
      ],
      typographySpec: 'Friendly pediatric script & sans pairing with crisp micro-legible instructions',
      gridSpec: '100 × 30 mm · 10 ml Cylindrical Dropper Label',
      palette: [
        { name: 'Soft Nursery Pink', hex: '#D883A8' },
        { name: 'Berry Display Ink', hex: '#9E2A58' },
        { name: 'Amber Glass', hex: '#632908' },
        { name: 'Cloud White', hex: '#FFFFFF' },
      ],
      imageUrl: 'assets/opt/baby_vit_pro_label_flat.webp',
      imageAlt:
        'Complete flat wrap-around label for Baby Vit PRO 10 ml dropper bottle showing both Arabic and English fronts plus central safety text',
      mockupUrl: 'assets/opt/baby_vit_pro_label_mockup.webp',
      mockupAlt:
        '3D studio mockup of twin dark amber glass 10 ml dropper bottles for Baby Vit PRO displaying both Arabic and English fronts',
      galleryImages: [
        {
          url: 'assets/opt/baby_vit_pro_label_mockup.webp',
          alt: '3D studio mockup of dark amber glass Baby Vit PRO 10 ml dropper bottles',
          label: '3D Dropper Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/baby_vit_pro_label_flat.webp',
          alt: 'Full print-ready wrap-around label sheet for Baby Vit PRO 10 ml dropper',
          label: 'Full Flat Label',
        },
      ],
      liveUrl: 'assets/aistudio/D3_labil_10_cc502aca.pdf',
    },
    {
      id: 'egybest-juice-label-series',
      indexNumber: '56',
      title: 'EGY BEST Premium Juice — 6-Flavor Export Label Series',
      subtitle: 'Unified beverage packaging system across Mango, Guava, Cocktail, Orange+Carrot, Apple & Orange flavors',
      client: 'Sierra Company · Export for Zad Al-Khairat (Sabha)',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'panoramic',
      containArtwork: true,
      summary:
        'Developed a cohesive 6-SKU commercial beverage label family for EGY BEST Premium Quality Juice, uniting export-grade nutrition tables and vibrant fruit photography under a signature vertical cobalt-blue brand spine.',
      challenge:
        'Establishing strong shelf unity across six distinct flavor SKUs (Mango Nectar, Guava Nectar, Cocktail, Orange + Carrot, Apple Nectar, and Orange Nectar) while ensuring bilingual ingredients and per-100 ml nutrition metrics stay effortlessly scannable.',
      solution:
        'Anchored every bottle on a bold cobalt vertical spine carrying vibrant orange EGY BEST typography and a circular leaf-crowned emblem over high-saturation fruit backdrops, keeping barcode and regulatory placement identical across all 6 templates.',
      outcome:
        'Complete 6-flavor commercial print series ready for bottling and North African export distribution, showcased through a full 6-bottle panoramic 3D lineup.',
      role: 'Packaging Systems & Beverage Label Designer',
      tools: 'Adobe Illustrator · Photoshop · Multi-SKU Prepress System',
      deliverables: [
        '6-flavor cylindrical juice wrap series (multi-page print PDF)',
        'Consistent cobalt vertical spine & circular EGYBEST JUICE emblem',
        'Bilingual ingredient panels, 100 ml nutrition tables & GS1 barcodes',
        'Panoramic 3D bottle lineup mockup matching liquid fill hues to each flavor',
      ],
      typographySpec: 'Bold vertical brand wordmark + crisp bilingual flavor hierarchy over fruit imagery',
      gridSpec: '120 × 40 mm · 6-SKU Beverage Export System',
      palette: [
        { name: 'Cobalt Brand Spine', hex: '#0E4B9E' },
        { name: 'EGY BEST Orange', hex: '#F97316' },
        { name: 'Orchard Leaf Green', hex: '#4D9E38' },
        { name: 'Tropical Mango Gold', hex: '#F59E0B' },
      ],
      imageUrl: 'assets/opt/egybest_juice_flat_collection.webp',
      imageAlt:
        'Collection grid showcasing all 6 EGY BEST juice flavors: Mango, Guava, Cocktail, Orange+Carrot, Apple, and Orange Nectar',
      mockupUrl: 'assets/opt/egybest_juice_mockup.webp',
      mockupAlt:
        'Panoramic 3D bottle lineup mockup showing all 6 flavors of EGY BEST juice in clear glass bottles with royal blue caps',
      galleryImages: [
        {
          url: 'assets/opt/egybest_juice_mockup.webp',
          alt: 'Panoramic 3D bottle lineup of all 6 flavors in the EGY BEST juice series',
          label: '6-Bottle 3D Lineup',
          isMockup: true,
        },
        {
          url: 'assets/opt/egybest_juice_flat_collection.webp',
          alt: 'Unified 6-flavor flat showcase board for EGY BEST Premium Quality Juice',
          label: 'All 6 Flavors Grid',
        },
        {
          url: 'assets/opt/egybest_juice_mango_guava.webp',
          alt: 'Full 360° flat print strips for Mango Nectar and Guava Nectar with nutrition tables and barcodes',
          label: 'Mango & Guava (Flat)',
        },
        {
          url: 'assets/opt/egybest_juice_cocktail_carrot.webp',
          alt: 'Full 360° flat print strips for Cocktail and Orange + Carrot Nectar',
          label: 'Cocktail & Orange+Carrot',
        },
        {
          url: 'assets/opt/egybest_juice_apple_orange.webp',
          alt: 'Full 360° flat strip for Apple Nectar paired with Orange Nectar front panel and emblem macro',
          label: 'Apple & Orange (Flat)',
        },
      ],
      liveUrl: 'assets/aistudio/egybest_juice_3b087e3c.pdf',
    },
    {
      id: 'yjf-best-chocolate-carton',
      indexNumber: '57',
      title: 'YJF Best Chocolate — Wholesale Master Carton',
      subtitle: '685 × 460 × 210 mm industrial corrugated carton featuring chef line illustration & 100% Natural seals',
      client: 'YJF Best Food Industries (10th of Ramadan City)',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'wide',
      containArtwork: true,
      summary:
        'Structural print layout and brand execution for the YJF Best Chocolate wholesale carton (685 × 460 × 210 mm), pairing deep cocoa-brown curves and bilingual "100% Natural طبيعي" stamps with the signature orange ribbon and classic chef mascot.',
      challenge:
        'Delivering bold shelf and warehouse presence across wide 685 × 210 mm front panels and 460 × 210 mm side panels while keeping flexo/offset ink coverage clean and economical.',
      solution:
        'Anchored the front panel with deep cocoa sweeps framing a crisp white center wave for the fine-line chef illustration and curved YJF Best ribbon, while dedicating the 460 mm side face to clear Arabic plant address details and handling icons.',
      outcome:
        'Production-ready dieline artwork engineered for corrugated die-cutting and commercial shipping, paired with a studio 3D stacked carton presentation and full PDF download.',
      role: 'Industrial Packaging & Prepress Designer',
      tools: 'Adobe Illustrator · CorelDRAW · Carton Dieline & Print Prepress',
      deliverables: [
        'Dual-panel carton print layout (685 × 210 mm front & 460 × 210 mm side)',
        'Custom YJF Best orange ribbon, chef line artwork & 100% Natural stamps',
        'Arabic factory address block & standardized cargo handling icons',
        '3D stacked carton mockup + flat dieline sheet and full source PDF',
      ],
      typographySpec: 'Bold curved ribbon wordmark paired with legible Arabic factory specifications',
      gridSpec: '685 × 460 × 210 mm · Industrial Wholesale Carton',
      palette: [
        { name: 'Deep Cocoa Brown', hex: '#5B3210' },
        { name: 'Ribbon Flame Orange', hex: '#F15A29' },
        { name: 'Coated Carton White', hex: '#FFFFFF' },
        { name: 'Dieline Dimension Green', hex: '#00A650' },
      ],
      imageUrl: 'assets/opt/yjf_best_chocolate_flat.webp',
      imageAlt:
        'Full flat print dieline and dimension callouts for YJF Best Chocolate carton 685 × 460 × 210 mm',
      mockupUrl: 'assets/opt/yjf_best_chocolate_mockup.webp',
      mockupAlt:
        '3D studio mockup of stacked YJF Best Chocolate wholesale cartons displaying both front chef panel and side factory address',
      galleryImages: [
        {
          url: 'assets/opt/yjf_best_chocolate_mockup.webp',
          alt: '3D studio mockup of stacked YJF Best Chocolate wholesale cartons',
          label: '3D Carton Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/yjf_best_chocolate_flat.webp',
          alt: 'Complete flat dieline print sheet for YJF Best Chocolate 685 × 460 × 210 mm',
          label: 'Flat Dieline Sheet',
        },
      ],
      liveUrl: 'assets/aistudio/JYF_Best_Choclate_b3f8cc76.pdf',
    },
    {
      id: 'yjf-best-crema-carton',
      indexNumber: '58',
      title: 'YJF Best Crema — Wholesale Master Carton',
      subtitle: '650 × 400 × 210 mm crimson & terracotta wholesale carton variant for the Crema line',
      client: 'YJF Best Food Industries (10th of Ramadan City)',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'wide',
      containArtwork: true,
      summary:
        'Sister wholesale carton designed for YJF Best Crema (650 × 400 × 210 mm), translating the identical structural family architecture into vivid crimson red and dusty terracotta ribbon hues for instant SKU separation.',
      challenge:
        'Creating immediate visual distinction from the Chocolate carton across busy warehouse stacks without diluting unified brand recognition or technical handling clarity.',
      solution:
        'Recast the curved side flanks and chef line illustration in crisp crimson (#E31E24) matched with a soft terracotta YJF Best ribbon while keeping the 100% Natural seals and 10th of Ramadan shipping panel strictly aligned.',
      outcome:
        'Cohesive dual-SKU industrial packaging family ready for corrugated production and bulk logistics, showcased via studio 3D rendering and flat dieline sheet.',
      role: 'Industrial Packaging & Product-Line Designer',
      tools: 'Adobe Illustrator · CorelDRAW · Dieline & Print Production',
      deliverables: [
        'Full Crema carton dieline (650 × 210 mm front & 400 × 210 mm side)',
        'Crimson & terracotta color-coded SKU system with matching chef linework',
        'Arabic industrial address panel and cargo care symbols',
        '3D stacked studio carton mockup + flat dieline sheet and PDF access',
      ],
      typographySpec: 'Consistent YJF Best ribbon wordmark + high-contrast Arabic address hierarchy',
      gridSpec: '650 × 400 × 210 mm · Wholesale Crema Carton',
      palette: [
        { name: 'Vibrant Crimson Red', hex: '#E31E24' },
        { name: 'Warm Terracotta Ribbon', hex: '#BE6564' },
        { name: 'Crisp Carton White', hex: '#FFFFFF' },
        { name: 'Factory Spec Charcoal', hex: '#1A1A1A' },
      ],
      imageUrl: 'assets/opt/yjf_best_crema_flat.webp',
      imageAlt:
        'Full flat print dieline and dimension callouts for YJF Best Crema carton 650 × 400 × 210 mm',
      mockupUrl: 'assets/opt/yjf_best_crema_mockup.webp',
      mockupAlt:
        '3D studio mockup of stacked crimson YJF Best Crema wholesale cartons showing front and side faces',
      galleryImages: [
        {
          url: 'assets/opt/yjf_best_crema_mockup.webp',
          alt: '3D studio mockup of stacked YJF Best Crema wholesale cartons',
          label: '3D Carton Mockup',
          isMockup: true,
        },
        {
          url: 'assets/opt/yjf_best_crema_flat.webp',
          alt: 'Complete flat dieline print sheet for YJF Best Crema 650 × 400 × 210 mm',
          label: 'Flat Dieline Sheet',
        },
      ],
      liveUrl: 'assets/aistudio/JYF_Best_Crema_b58860bf.pdf',
    },
    {
      id: 'nanoplast-fridge-jug-packaging',
      indexNumber: '59',
      title: 'NanoPlast 0.6L Fridge Jug — Retail Packaging Insert',
      subtitle: 'Slim grooved 0.6 Liter FRIDGE JUG retail sleeve blending splash photography with crisp product specs',
      client: 'NanoPlast Homeware & Plastics',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'wide',
      containArtwork: true,
      summary:
        'Retail packaging insert designed for the NanoPlast 0.6 Liter Fridge Jug, combining crisp sparkling water-pour photography over an energetic cyan-to-magenta gradient with high-contrast feature callouts for its slim, grooved body.',
      challenge:
        'Standing out in crowded homeware aisles within a narrow 1:2 portrait sleeve while immediately communicating brand quality, exact 0.6L capacity, and refrigerator-door fit.',
      solution:
        'Anchored the NanoPlast leaf-globe mark and seven gold stars inside a clean white pill header, paired with a bold crimson "0.6 Liter" square badge bridging the vibrant gradient photo zone into a scannable white FRIDGE JUG spec footer.',
      outcome:
        'High-impact retail sleeve design presented alongside a realistic 3D grooved crystal fridge jug mockup showing both physical form factor and printed sleeve.',
      role: 'Retail Houseware Packaging Designer',
      tools: 'Adobe Photoshop · Illustrator · Print Prepress',
      deliverables: [
        'Portrait 1:2 retail sleeve insert card artwork',
        'NanoPlast header badge, gold stars & crisp water-pour photo composite',
        'High-visibility 0.6 Liter badge & FRIDGE JUG feature hierarchy',
        '3D studio mockup pairing the slim grooved carafe with its retail card + PDF',
      ],
      typographySpec: 'Bold sans-serif FRIDGE JUG header + clean bulleted product highlights',
      gridSpec: '1:2 Portrait Retail Sleeve · 0.6 Liter Fridge Jug',
      palette: [
        { name: 'Fresh Aqua Cyan', hex: '#1993C7' },
        { name: 'Vibrant Berry Magenta', hex: '#D81B60' },
        { name: 'Capacity Badge Red', hex: '#ED1C24' },
        { name: 'NanoPlast Leaf Green', hex: '#76B838' },
      ],
      imageUrl: 'assets/opt/nanoplast_fridge_jug_flat.webp',
      imageAlt:
        'Full flat print design of the NanoPlast 0.6 Liter FRIDGE JUG retail sleeve',
      mockupUrl: 'assets/opt/nanoplast_fridge_jug_mockup.webp',
      mockupAlt:
        '3D studio mockup pairing the slim grooved 0.6L clear fridge jug next to its NanoPlast retail packaging card',
      galleryImages: [
        {
          url: 'assets/opt/nanoplast_fridge_jug_mockup.webp',
          alt: '3D studio mockup of the slim grooved 0.6L fridge jug beside its NanoPlast retail sleeve',
          label: '3D Jug & Packaging',
          isMockup: true,
        },
        {
          url: 'assets/opt/nanoplast_fridge_jug_flat.webp',
          alt: 'Full flat retail packaging insert for NanoPlast 0.6 Liter FRIDGE JUG',
          label: 'Flat Print Sleeve',
        },
      ],
      liveUrl: 'assets/aistudio/nanoplast_9eb633c5.pdf',
    },
  ];
}

export function getDisciplines(lang: LanguageCode): DisciplineItem[] {
  if (lang === 'ar') {
    return [
      {
        number: '01.',
        title: 'الهوية البصرية والشعارات واللافتات',
        description:
          'تصميم شعارات فيكتور مميزة، أدلة الهوية التجارية، إعلانات السوشيال ميديا، واللافتات المضيئة والأكريليك.',
        capabilities: [
          'الشعارات وأنظمة الهوية البصرية',
          'إعلانات وحملات التواصل الاجتماعي',
          'اللافتات المضيئة وصناديق الإضاءة',
          'لوحات الأكريليك واللافتات الخارجية',
        ],
      },
      {
        number: '02.',
        title: 'التحرير، الكتالوجات والطباعة',
        description:
          'البروشورات، كتالوجات المنتجات، الكتب، معالجة الصور، وتجهيز ملفات الطباعة الاحترافية للأوفست والديجيتال.',
        capabilities: [
          'البروشورات والكتالوجات والكتب',
          'ملفات جاهزة للطباعة (Prepress)',
          'تنقيح الصور وتصحيح الألوان',
          'تصميم وبرمجة رسوم السجاد والنسيج',
        ],
      },
      {
        number: '03.',
        title: 'التغليف والموشن جرافيك',
        description:
          'تخطيط خطوط القص للتغليف، ملصقات العبوات، ومونتاج الفيديو والرسوم المتحركة عبر Premiere Pro وAfter Effects.',
        capabilities: [
          'التغليف والملصقات التجارية',
          'مونتاج الفيديو (Premiere Pro)',
          'الموشن جرافيك (After Effects)',
          'مرئيات إطلاق الحملات',
        ],
      },
      {
        number: '04.',
        title: 'تصميم UI/UX وحلول الويب',
        description:
          'تصميم واجهات المستخدم، المواقع التعريفية المتجاوبة، وأنظمة الويب وتقارير الإنتاج من الفكرة حتى النشر.',
        capabilities: [
          'تصميم واجهات وتجربة المستخدم UI/UX',
          'HTML · CSS · JavaScript · Bootstrap',
          'لوحات التحكم وتقارير الإنتاج',
          'قواعد بيانات Supabase وSQL وGitHub',
        ],
      },
    ];
  }

  if (lang === 'ru') {
    return [
      {
        number: '01.',
        title: 'Брендинг, логотипы и вывески',
        description:
          'Векторные логотипы, фирменный стиль, рекламные креативы и производство световых и акриловых вывесок.',
        capabilities: [
          'Логотипы и айдентика',
          'Реклама и графика для соцсетей',
          'Световые короба и лайтбоксы',
          'Акриловые и наружные вывески',
        ],
      },
      {
        number: '02.',
        title: 'Каталоги, книги и полиграфия',
        description:
          'Брошюры, товарные каталоги, книги, ретушь фото и профессиональная допечатная подготовка для офсета.',
        capabilities: [
          'Брошюры, каталоги и книги',
          'Допечатная подготовка (Prepress)',
          'Ретушь и цветокоррекция',
          'Дизайн ковровых узоров (CAD)',
        ],
      },
      {
        number: '03.',
        title: 'Упаковка и моушн-графика',
        description:
          'Развёртки упаковки, этикетки продукции, видеомонтаж и анимация в Premiere Pro и After Effects.',
        capabilities: [
          'Упаковка и этикетки',
          'Видеомонтаж (Premiere Pro)',
          'Моушн-графика (After Effects)',
          'Рекламные видеоролики',
        ],
      },
      {
        number: '04.',
        title: 'UI/UX и веб-разработка',
        description:
          'Адаптивные сайты, цифровые профили брендов и веб-системы от прототипа до запуска.',
        capabilities: [
          'Дизайн интерфейсов UI/UX',
          'HTML · CSS · JavaScript · Bootstrap',
          'Дашборды и системы отчётности',
          'Supabase, SQL и GitHub',
        ],
      },
    ];
  }

  return [
    {
      number: '01.',
      title: 'Branding, Logos & Signage',
      description:
        'Distinctive vector logos, brand identity guidelines, commercial advertising creatives, and physical illuminated lightboxes & acrylic signage.',
      capabilities: [
        'Logo & Visual Identity Systems',
        'Social Media & Ad Campaigns',
        'Illuminated Signs & Lightboxes',
        'Acrylic & Outdoor Signage',
      ],
    },
    {
      number: '02.',
      title: 'Editorial, Catalogs & Print Craft',
      description:
        'Multi-page brochures, product catalogs, books, photo retouching, and print-ready prepress files engineered cleanly for offset and digital presses.',
      capabilities: [
        'Brochures, Catalogs & Books',
        'Print-Ready Prepress Artwork',
        'Photo Retouching & Color Grading',
        'Textile & Carpet Pattern Design',
      ],
    },
    {
      number: '03.',
      title: 'Packaging & Motion Graphics',
      description:
        'Retail packaging dielines, product labels, and motion-ready video editing and visual promos produced in Premiere Pro and After Effects.',
      capabilities: [
        'Packaging & Structural Labels',
        'Video Editing (Premiere Pro)',
        'Motion Graphics (After Effects)',
        'Commercial Launch Visuals',
      ],
    },
    {
      number: '04.',
      title: 'UI/UX & Web Solutions',
      description:
        'Responsive websites, digital brand profiles, and custom database-backed web applications built cleanly from wireframe to live deployment.',
      capabilities: [
        'UI/UX Interface Design',
        'HTML · CSS · JavaScript · Bootstrap',
        'Production & Reporting Dashboards',
        'Supabase, SQL & GitHub Workflows',
      ],
    },
  ];
}

export function getExperienceTimeline(lang: LanguageCode): ExperienceItem[] {
  if (lang === 'ar') {
    return [
      {
        period: 'يناير 2021 – حتى الآن',
        role: 'مصمم جرافيك ومشرف العمليات التقنية',
        organization: 'مركز وهيب لخدمات الكمبيوتر',
        location: 'مصر',
        highlights: [
          'تصميم الهويات البصرية والإعلانات والمطبوعات والملفات الرقمية لعملاء المركز.',
          'المساهمة في إطلاق خطوط خدمة جديدة تشمل اللافتات المضيئة والأكريليك والطباعة المتكاملة.',
          'الإشراف على فريق من 6 إلى 10 موظفين وفنيين وتوزيع المهام وضمان جودة التنفيذ.',
        ],
      },
      {
        period: 'يونيو 2025 – حتى الآن',
        role: 'مصمم ومبرمج نسيج ومسؤول أنظمة IT والشبكات',
        organization: 'مصنع سندس للسجاد',
        location: 'العاشر من رمضان',
        highlights: [
          'تصميم وتعديل رسومات السجاد وتحويلها إلى ملفات تشغيل جاهزة للأنوال الصناعية.',
          'تصميم وبرمجة نظام ويب متكامل لتقارير الإنتاج اليومية يستخدمه إدارة المصنع والمالك يومياً.',
          'إدارة خوادم Windows Server وActive Directory وربط 6 ماكينات نسيج بالشبكة.',
        ],
      },
      {
        period: '2015 – 2021',
        role: 'مدير مركز · التصميم الجرافيكي والخدمات التقنية',
        organization: 'مركز بلال لخدمات الكمبيوتر',
        location: 'الغردقة، مصر',
        highlights: [
          'تقديم خدمات التصميم الجرافيكي والدعاية والطباعة والدعم الفني مع قيادة فريق من 7 موظفين.',
          'التعامل المباشر باللغة الإنجليزية مع العملاء الدوليين والموردين وإدارة الحسابات اليومية.',
        ],
      },
    ];
  }

  if (lang === 'ru') {
    return [
      {
        period: 'Янв 2021 – н.в.',
        role: 'Графический дизайнер и руководитель тех. операций',
        organization: 'Wahib Computer Services Center',
        location: 'Египет',
        highlights: [
          'Создание брендинга, рекламных материалов, полиграфии и цифровых макетов для клиентов центра.',
          'Запуск новых направлений: световые короба, акриловые вывески и комплексная печать.',
          'Руководство командой из 6–10 специалистов, распределение задач и контроль качества.',
        ],
      },
      {
        period: 'Июн 2025 – н.в.',
        role: 'Дизайнер текстиля и администратор ИТ-систем',
        organization: 'Sundus Carpet Factory',
        location: '10th of Ramadan City',
        highlights: [
          'Разработка и адаптация дизайнов ковров в производственные файлы для ткацких станков.',
          'Разработка веб-системы отчётности производства, используемой руководством фабрики ежедневно.',
          'Администрирование Windows Server, Active Directory и сети для 6 промышленных станков.',
        ],
      },
      {
        period: '2015 – 2021',
        role: 'Руководитель центра · Графический дизайн и сервис',
        organization: 'Bilal Computer Services Center',
        location: 'Хургада, Египет',
        highlights: [
          'Выполнение заказов по графическому дизайну, рекламе, печати и технической поддержке (команда 7 чел.).',
          'Прямая коммуникация с международными клиентами на английском языке.',
        ],
      },
    ];
  }

  return [
    {
      period: 'Jan 2021 – Present',
      role: 'Graphic Designer & Technical Operations Supervisor',
      organization: 'Wahib Computer Services Center',
      location: 'Egypt',
      highlights: [
        'Design branding, advertising campaigns, social creatives, and print-ready deliverables for center clients.',
        'Introduced illuminated lightboxes and acrylic signage service lines alongside full printing workflows.',
        'Supervise a 6–10 person design and technical operations team, managing quality and delivery timelines.',
      ],
    },
    {
      period: 'Jun 2025 – Present',
      role: 'Textile Designer / Programmer & IT Systems Lead',
      organization: 'Sundus Carpet Factory',
      location: '10th of Ramadan City',
      highlights: [
        'Create and adapt carpet designs into machine-ready textile production files and troubleshoot loom programs.',
        'Designed and shipped a custom web-based Production Reporting System used daily by factory management.',
        'Administer Windows Server, Active Directory, and industrial network connectivity across 6 textile machines.',
      ],
    },
    {
      period: '2015 – 2021',
      role: 'Center Manager · Graphic Design & Technical Services',
      organization: 'Bilal Computer Services Center',
      location: 'Hurghada, Egypt',
      highlights: [
        'Delivered graphic design, advertising, printing, and technical support while managing a 7-person team.',
        'Coordinated directly in English with international clients, suppliers, and service operations.',
      ],
    },
  ];
}

export function getSkillMatrix(lang: LanguageCode): SkillMeterItem[] {
  if (lang === 'ar') {
    return [
      {
        name: 'الهوية البصرية وتصميم الفيكتور',
        category: 'إبداع',
        tools: 'Adobe Illustrator · Photoshop',
        level: 96,
      },
      {
        name: 'الكتالوجات، الطباعة والتغليف',
        category: 'طباعة',
        tools: 'InDesign · Acrobat Pro · Die-Lines',
        level: 94,
      },
      {
        name: 'اللافتات المضيئة وتصميم النسيج',
        category: 'إنتاج',
        tools: 'Lightboxes · Acrylic · Loom CAD',
        level: 92,
      },
      {
        name: 'الموشن جرافيك ومونتاج الفيديو',
        category: 'حركة',
        tools: 'After Effects · Premiere Pro',
        level: 86,
      },
      {
        name: 'تصميم UI/UX وتطوير الويب',
        category: 'رقمي',
        tools: 'HTML · CSS · JS · Bootstrap · Supabase',
        level: 90,
      },
      {
        name: 'إدارة الأنظمة والشبكات (IT)',
        category: 'تقني',
        tools: 'Windows Server · CCNA · Diagnostics',
        level: 88,
      },
    ];
  }

  if (lang === 'ru') {
    return [
      {
        name: 'Айдентика и векторная графика',
        category: 'Дизайн',
        tools: 'Adobe Illustrator · Photoshop',
        level: 96,
      },
      {
        name: 'Полиграфия, каталоги и упаковка',
        category: 'Печать',
        tools: 'InDesign · Acrobat Pro · Die-Lines',
        level: 94,
      },
      {
        name: 'Световые вывески и текстильный CAD',
        category: 'Производство',
        tools: 'Lightboxes · Acrylic · Loom Files',
        level: 92,
      },
      {
        name: 'Моушн-графика и видеомонтаж',
        category: 'Моушн',
        tools: 'After Effects · Premiere Pro',
        level: 86,
      },
      {
        name: 'UI/UX и фронтенд-разработка',
        category: 'Веб',
        tools: 'HTML · CSS · JS · Bootstrap · Supabase',
        level: 90,
      },
      {
        name: 'Системы ИТ и сетевая инфраструктура',
        category: 'Инженерия',
        tools: 'Windows Server · CCNA · Diagnostics',
        level: 88,
      },
    ];
  }

  return [
    {
      name: 'Brand Identity & Vector Design',
      category: 'Creative',
      tools: 'Adobe Illustrator · Photoshop',
      level: 96,
    },
    {
      name: 'Editorial, Print & Packaging',
      category: 'Print',
      tools: 'InDesign · Acrobat Pro · Die-Lines',
      level: 94,
    },
    {
      name: 'Illuminated Signage & Textile CAD',
      category: 'Production',
      tools: 'Lightboxes · Acrylic · Loom Files',
      level: 92,
    },
    {
      name: 'Motion & Video Post-Production',
      category: 'Motion',
      tools: 'After Effects · Premiere Pro',
      level: 86,
    },
    {
      name: 'UI/UX & Front-End Web Design',
      category: 'Digital',
      tools: 'HTML · CSS · JS · Bootstrap · Supabase',
      level: 90,
    },
    {
      name: 'IT Systems & Network Infrastructure',
      category: 'Technical',
      tools: 'Windows Server · CCNA · Diagnostics',
      level: 88,
    },
  ];
}

export function getWebBuildsArchive(lang: LanguageCode): WebBuildItem[] {
  if (lang === 'ar') {
    return [
      {
        title: 'ملف مركز وهيب للكمبيوتر 2026',
        type: 'موقع تعريفي للعلامة التجارية',
        stack: 'HTML · CSS · JavaScript',
        url: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
        year: '2026',
      },
      {
        title: 'نظام تقارير الإنتاج لمصنع سندس',
        type: 'واجهة صناعية وتقارير يومية',
        stack: 'Bootstrap · Supabase · SQL',
        url: 'https://alucarderor-cpu.github.io/Daily-Production-Report/#/entry',
        year: '2025',
      },
      {
        title: 'مختبرات CCNA وLinux وMCSA التفاعلية',
        type: 'تطبيقات محاكاة واختبارات تفاعلية',
        stack: 'JavaScript · Interactive UI',
        url: 'https://github.com/alucarderor-cpu',
        year: '2025',
      },
    ];
  }

  if (lang === 'ru') {
    return [
      {
        title: 'Wahib Computer Profile 2026',
        type: 'Веб-презентация бренда',
        stack: 'HTML · CSS · JavaScript',
        url: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
        year: '2026',
      },
      {
        title: 'Система отчётности Sundus Factory',
        type: 'Промышленный UI и отчёты',
        stack: 'Bootstrap · Supabase · SQL',
        url: 'https://alucarderor-cpu.github.io/Daily-Production-Report/#/entry',
        year: '2025',
      },
      {
        title: 'Интерактивные симуляторы CCNA / Linux / MCSA',
        type: 'Учебные интерактивные проекты',
        stack: 'JavaScript · Interactive UI',
        url: 'https://github.com/alucarderor-cpu',
        year: '2025',
      },
    ];
  }

  return [
    {
      title: 'Wahib Computer Profile 2026',
      type: 'Brand Web Presentation',
      stack: 'HTML · CSS · JavaScript',
      url: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      year: '2026',
    },
    {
      title: 'Sundus Production Reporting App',
      type: 'Industrial UI & Reporting System',
      stack: 'Bootstrap · Supabase · SQL',
      url: 'https://alucarderor-cpu.github.io/Daily-Production-Report/#/entry',
      year: '2025',
    },
    {
      title: 'CCNA, Linux & MCSA Interactive Labs',
      type: 'Self-Designed Exam Simulators',
      stack: 'JavaScript · Interactive UI',
      url: 'https://github.com/alucarderor-cpu',
      year: '2025',
    },
  ];
}
