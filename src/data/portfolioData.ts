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
        imageUrl: 'assets/aistudio/4_9c67152b.png',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب بعنوان المستقبل قيد البناء لدورات الذكاء الاصطناعي والبرمجة للناشئين',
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
        imageUrl: 'assets/aistudio/9_b249ceaf.png',
        imageAlt:
          'تصميم إعلان سوشيال ميديا لمركز وهيب لعرض خاص على الكروت الأوفست مع موكب كروت شخصية',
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
        imageUrl: 'assets/aistudio/2_ef998940.png',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب بعنوان مش مجرد تصميم دي بصمتك مع موجة ألوان CMYK ومطبوعات طائرة',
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
        imageUrl: 'assets/aistudio/3_e9949e8c.png',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب يعرض باقة مطبوعات داكنة بفويل نحاسي ومظروف مبطن برسوم هندسية',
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
        imageUrl: 'assets/aistudio/5_7e5c4878.png',
        imageAlt:
          'بوستر مركز وهيب لعرض باقة المطبوعات المؤسسية الزرقاء من مجلدات وأظرف وكروت عمل',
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
        imageUrl: 'assets/aistudio/1_d585e56e.jpg',
        imageAlt:
          'تصميم إعلان سوشيال ميديا لمركز وهيب بعنوان قبل ما تفكر تكون خلصت بدمج صور تعبيري',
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
        imageUrl: 'assets/aistudio/8_be2bff9e.png',
        imageAlt:
          'تصميم بوستر سوشيال ميديا لمركز وهيب لكورس تصميم وتطوير المواقع بالبرمجة والذكاء الاصطناعي',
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
        imageUrl: 'assets/aistudio/6_6c985d69.png',
        imageAlt:
          'تصميم سوشيال ميديا لمركز وهيب يعرض شبكة من 4 كورسات: ICDL واللغة الإنجليزية وبرمجة الأطفال ومونتاج Premiere',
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
        imageUrl: 'assets/aistudio/7_a6e9c624.png',
        imageAlt:
          'بوستر سوشيال ميديا لمركز وهيب بعنوان مش محتاج خبرة محتاج قرار تبدأ بس لتدريب البرمجة من 18 سنة فأكثر',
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
        imageUrl: 'assets/aistudio/____________43a2c39e.jpg',
        imageAlt:
          'بوستر سوشيال ميديا لسنتر المستقبل التعليمي للأستاذة صباح سليمان مادة العلوم الشرعية',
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
        imageUrl: 'assets/aistudio/___________db816175.png',
        imageAlt:
          'بوستر سوشيال ميديا لسنتر المستقبل التعليمي للأستاذ طارق داود لغة إنجليزية وحصص مجانية للإعدادي',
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
        imageUrl: 'assets/aistudio/7_8883257f.png',
        imageAlt:
          'بوستر جماعي لسنتر المستقبل التعليمي يضم الأساتذة عبد الله قنديل وجمعة عبد الرحيم وسليمان الصلاحي وصلاح العوضي',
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
        imageUrl: 'assets/aistudio/6_261eb10b.png',
        imageAlt:
          'بوستر جماعي لسنتر المستقبل التعليمي يضم الأساتذة أحمد عبد الله وعبد الله النجار وكيرلس مليك ومصطفى سري',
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
        imageUrl: 'src/assets/images/bento_identity_orbital_1796497806870.jpg',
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
        imageUrl: 'assets/aistudio/one_gym_banner_preview.png',
        imageAlt:
          'بانر خارجي لصالة ONE GYM للرجال والسيدات باللونين الأحمر والفحمي مع كابتن عبدالله حمدي ورقم التواصل',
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
        imageUrl: 'assets/aistudio/soul_flow_banner_preview.png',
        imageAlt:
          'بانر فعالية Soul Flow Wellness Day بألوان مائية خضراء وكريمية وأزهار بابونج ورمز QR',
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
        imageUrl: 'assets/aistudio/modern_islamic_board_preview.png',
        imageAlt:
          'لوحة عرض معمارية بتصميم إسلامي حديث تضم قطاعات A-A وB-B ومساقط أفقية ولوحة ألوان ومقالة الخطاط عثمان طه',
        liveUrl: 'assets/aistudio/Sana_01f8c75c.pdf',
      },
      {
        id: 'orbital-exhibition-posters',
        indexNumber: '18',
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
        imageUrl: 'src/assets/images/bento_poster_telemetry_1796497806194.jpg',
        imageAlt: 'بوستر معرض جرافيكي مطبوع برسوم مدارية وخطوط عرض كبيرة',
      },
      {
        id: 'tactile-textile-print-suite',
        indexNumber: '19',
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
        imageUrl: 'src/assets/images/bento_textile_geometry_1796497807770.jpg',
        imageAlt: 'نسيج هندسي داكن داخل كتيب مواصفات بقطع معدنية ومقياس فيرنييه',
      },
      {
        id: 'editorial-catalog-monograph',
        indexNumber: '20',
        title: 'كتاب ومونوجراف العمارة الفضائية',
        subtitle: 'تنسيق صفحات الكتب والكتالوجات التحريرية',
        client: 'دور نشر ومؤسسات هندسية',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'standard',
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
        imageUrl: 'src/assets/images/bento_editorial_monograph_1796497806527.jpg',
        imageAlt: 'كتاب مفتوح يعرض تنسيق صفحات معمارية وفضائية على طاولة معدنية',
      },
      {
        id: 'product-packaging-artwork',
        indexNumber: '21',
        title: 'التغليف الفاخر واللافتات المضيئة',
        subtitle: 'عبوات الأكريليك المصنفر وخطوط القص واللافتات الضوئية',
        client: 'عملاء التجزئة والتقنية',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'standard',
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
        imageUrl: 'src/assets/images/bento_packaging_acrylic_1796497807285.jpg',
        imageAlt: 'عبوة تغليف سوداء وأكريليك بجانب لافتة مضيئة بإضاءة سيان',
      },
      {
        id: 'wahib-sundus-ui-web-design',
        indexNumber: '22',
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
        imageUrl: 'src/assets/images/bento_digital_hud_1796497807113.jpg',
        imageAlt: 'شاشة مكتبية عريضة تعرض واجهة نظام بيانات ورسوم هندسية رقمية',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'youssef-vector-grid-specimen',
        indexNumber: '23',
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
        imageUrl: 'assets/aistudio/4_9c67152b.png',
        imageAlt:
          'Постер для соцсетей Wahib Center о курсах программирования и ИИ для подростков 8-16 лет',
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
        imageUrl: 'assets/aistudio/9_b249ceaf.png',
        imageAlt:
          'Рекламный постер Wahib Center со спецпредложением на офсетные визитки и мокапом карточек',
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
        imageUrl: 'assets/aistudio/2_ef998940.png',
        imageAlt:
          'Рекламный постер Wahib Center со всплеском красок CMYK и летящей полиграфией',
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
        imageUrl: 'assets/aistudio/3_e9949e8c.png',
        imageAlt:
          'Постер Wahib Center с тёмной полиграфией, медным тиснением и геометрическими конвертами',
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
        imageUrl: 'assets/aistudio/5_7e5c4878.png',
        imageAlt:
          'Постер Wahib Center с комплектом синей деловой полиграфии, папок и визиток',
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
        imageUrl: 'assets/aistudio/1_d585e56e.jpg',
        imageAlt:
          'Рекламный постер Wahib Center с выразительным фотомонтажом о скорости печати',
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
        imageUrl: 'assets/aistudio/8_be2bff9e.png',
        imageAlt:
          'Постер Wahib Center для курса веб-дизайна и разработки с ноутбуком и интерфейсом дашборда',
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
        imageUrl: 'assets/aistudio/6_6c985d69.png',
        imageAlt:
          'Постер Wahib Center с сеткой из 4 курсов: ICDL, английский, программирование для детей и монтаж Premiere',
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
        imageUrl: 'assets/aistudio/7_a6e9c624.png',
        imageAlt:
          'Рекламный постер Wahib Center с диагональным сплитом для курсов программирования 18+',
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
        imageUrl: 'assets/aistudio/____________43a2c39e.jpg',
        imageAlt:
          'Рекламный постер образовательного центра Al-Mostaqbal для преподавателя Сабах Солиман',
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
        imageUrl: 'assets/aistudio/___________db816175.png',
        imageAlt:
          'Рекламный постер центра Al-Mostaqbal для преподавателя английского языка Тарека Дауда',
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
        imageUrl: 'assets/aistudio/7_8883257f.png',
        imageAlt:
          'Групповой постер центра Al-Mostaqbal с четырьмя преподавателями физики, арабского, шариата и философии',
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
        imageUrl: 'assets/aistudio/6_261eb10b.png',
        imageAlt:
          'Второй групповой постер центра Al-Mostaqbal с преподавателями арабского, физики, психологии и биологии',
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
        imageUrl: 'src/assets/images/bento_identity_orbital_1796497806870.jpg',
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
        imageUrl: 'assets/aistudio/one_gym_banner_preview.png',
        imageAlt:
          'Широкоформатный наружный баннер ONE GYM в красно-чёрной палитре с двумя атлетами и телефоном тренера',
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
        imageUrl: 'assets/aistudio/soul_flow_banner_preview.png',
        imageAlt:
          'Баннер мероприятия Soul Flow Wellness Day с акварельными цветами, символикой йоги и QR-кодом Instagram',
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
        imageUrl: 'assets/aistudio/modern_islamic_board_preview.png',
        imageAlt:
          'Архитектурный презентационный планшет Modern Islamic Style с разрезами, планами и цветовой палитрой',
        liveUrl: 'assets/aistudio/Sana_01f8c75c.pdf',
      },
      {
        id: 'orbital-exhibition-posters',
        indexNumber: '18',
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
        imageUrl: 'src/assets/images/bento_poster_telemetry_1796497806194.jpg',
        imageAlt: 'Выставочный графический постер на бетонной стене с орбитальными кругами',
      },
      {
        id: 'tactile-textile-print-suite',
        indexNumber: '19',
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
        imageUrl: 'src/assets/images/bento_textile_geometry_1796497807770.jpg',
        imageAlt: 'Тёмный геометрический текстиль в буклете с титановой планкой и штангенциркулем',
      },
      {
        id: 'editorial-catalog-monograph',
        indexNumber: '20',
        title: 'Монография по космической архитектуре',
        subtitle: 'Многоколоночная вёрстка книг и препресс',
        client: 'Издательские и инженерные проекты',
        year: '2025',
        category: 'editorial-print',
        categoryLabel: catLabel('editorial-print'),
        bentoSlot: 'standard',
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
        imageUrl: 'src/assets/images/bento_editorial_monograph_1796497806527.jpg',
        imageAlt: 'Открытая книга с архитектурными чертежами на металлическом столе',
      },
      {
        id: 'product-packaging-artwork',
        indexNumber: '21',
        title: 'Акриловая упаковка и лайтбоксы',
        subtitle: 'Жёсткие коробки, лазерная гравировка и световые вывески',
        client: 'Розничные и технологические бренды',
        year: '2026',
        category: 'packaging',
        categoryLabel: catLabel('packaging'),
        bentoSlot: 'standard',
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
        imageUrl: 'src/assets/images/bento_packaging_acrylic_1796497807285.jpg',
        imageAlt: 'Чёрная и акриловая упаковка рядом со световым коробом с циановой подсветкой',
      },
      {
        id: 'wahib-sundus-ui-web-design',
        indexNumber: '22',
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
        imageUrl: 'src/assets/images/bento_digital_hud_1796497807113.jpg',
        imageAlt: 'Широкоформатный монитор с интерфейсом космической телеметрии и векторными схемами',
        liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
      },
      {
        id: 'youssef-vector-grid-specimen',
        indexNumber: '23',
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
      imageUrl: 'assets/aistudio/4_9c67152b.png',
      imageAlt:
        'Social media poster designed for Wahib Computer Center promoting Juniors AI and Programming courses',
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
      imageUrl: 'assets/aistudio/9_b249ceaf.png',
      imageAlt:
        'Social media promotional poster for Wahib Computer Center featuring offset business card print mockups',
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
      imageUrl: 'assets/aistudio/2_ef998940.png',
      imageAlt:
        'Social media campaign poster for Wahib Computer Center with explosive CMYK ink splashes and flying print collateral',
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
      imageUrl: 'assets/aistudio/3_e9949e8c.png',
      imageAlt:
        'Wahib Computer Center social poster showcasing matte-black copper-foil business cards, lined envelopes, and printed folders',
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
      imageUrl: 'assets/aistudio/5_7e5c4878.png',
      imageAlt:
        'Wahib Computer Center social media poster displaying royal blue corporate stationery, hardcover folder, and envelopes',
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
      imageUrl: 'assets/aistudio/1_d585e56e.jpg',
      imageAlt:
        'Expressive photo-manipulation social media ad for Wahib Computer Center highlighting fast turnaround service',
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
      imageUrl: 'assets/aistudio/8_be2bff9e.png',
      imageAlt:
        'Social media poster for Wahib Computer Center promoting web design and AI development courses with a glowing UI laptop',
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
      imageUrl: 'assets/aistudio/6_6c985d69.png',
      imageAlt:
        'Wahib Computer Center 4-card course grid poster featuring ICDL, English fluency, kids coding, and Adobe Premiere editing',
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
      imageUrl: 'assets/aistudio/7_a6e9c624.png',
      imageAlt:
        'Diagonal split-screen social campaign ad for Wahib Computer Center encouraging 18+ learners to start programming',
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
      imageUrl: 'assets/aistudio/____________43a2c39e.jpg',
      imageAlt:
        'Social media poster for Al-Mostaqbal Educational Center featuring Sharia studies instructor Sabah Soliman',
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
      imageUrl: 'assets/aistudio/___________db816175.png',
      imageAlt:
        'Social media poster for Al-Mostaqbal Educational Center featuring English teacher Tarek Dawoud and free prep classes',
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
      imageUrl: 'assets/aistudio/7_8883257f.png',
      imageAlt:
        'Group social poster for Al-Mostaqbal Educational Center presenting four instructors in Physics, Arabic, Sharia, and Philosophy',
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
      imageUrl: 'assets/aistudio/6_261eb10b.png',
      imageAlt:
        'Second group faculty social media poster for Al-Mostaqbal Educational Center covering Arabic, Physics, Psychology, and Biology',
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
      imageUrl: 'src/assets/images/bento_identity_orbital_1796497806870.jpg',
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
      imageUrl: 'assets/aistudio/one_gym_banner_preview.png',
      imageAlt:
        'ONE GYM wide outdoor banner in crimson red and charcoal featuring athletes, stencil lettering, and coach phone number',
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
      imageUrl: 'assets/aistudio/soul_flow_banner_preview.png',
      imageAlt:
        'Soul Flow Wellness Day 300x200 cm banner with sage watercolor washes, daisy florals, yoga emblem, and QR code',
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
      imageUrl: 'assets/aistudio/modern_islamic_board_preview.png',
      imageAlt:
        'Modern Islamic Style 140x100 cm architectural presentation board showing Section A-A, B-B, plans, and color palette',
      liveUrl: 'assets/aistudio/Sana_01f8c75c.pdf',
    },
    {
      id: 'orbital-exhibition-posters',
      indexNumber: '18',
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
      imageUrl: 'src/assets/images/bento_poster_telemetry_1796497806194.jpg',
      imageAlt:
        'Swiss brutalist graphic design exhibition poster on concrete column with cyan orbital diagrams',
    },
    {
      id: 'tactile-textile-print-suite',
      indexNumber: '19',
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
      imageUrl: 'src/assets/images/bento_textile_geometry_1796497807770.jpg',
      imageAlt:
        'Macro view of dark geometric woven textile sample inside a titanium-bound spec booklet',
    },
    {
      id: 'editorial-catalog-monograph',
      indexNumber: '20',
      title: 'Space Architecture Monograph',
      subtitle: 'Hardcover Editorial Book Spreads & Prepress Calibration',
      client: 'Publishing & Engineering Institutions',
      year: '2025',
      category: 'editorial-print',
      categoryLabel: catLabel('editorial-print'),
      bentoSlot: 'standard',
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
      imageUrl: 'src/assets/images/bento_editorial_monograph_1796497806527.jpg',
      imageAlt:
        'Open hardcover space-technology and architecture book spread on anodized dark metal desk',
    },
    {
      id: 'product-packaging-artwork',
      indexNumber: '21',
      title: 'Frosted Acrylic Packaging & Lightbox',
      subtitle: 'Laser-Etched Hardware Packaging & Illuminated Signage',
      client: 'Tech Hardware & Retail Launches',
      year: '2026',
      category: 'packaging',
      categoryLabel: catLabel('packaging'),
      bentoSlot: 'standard',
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
      imageUrl: 'src/assets/images/bento_packaging_acrylic_1796497807285.jpg',
      imageAlt:
        'Matte-black and frosted acrylic rigid packaging box beside an illuminated cyan lightbox sign',
    },
    {
      id: 'wahib-sundus-ui-web-design',
      indexNumber: '22',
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
      imageUrl: 'src/assets/images/bento_digital_hud_1796497807113.jpg',
      imageAlt:
        'Ultrawide studio display presenting a dark-mode space-engineering UI design system and schematics',
      liveUrl: 'https://alucarderor-cpu.github.io/Wahib-computer-profile-2026/',
    },
    {
      id: 'youssef-vector-grid-specimen',
      indexNumber: '23',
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
