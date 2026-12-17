export type Language = 'en' | 'ar';

export type KitchenCategoryId =
  | 'all'
  | 'olive-walnut'
  | 'travertine-island'
  | 'modern-grey'
  | 'offer-banner';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface KitchenDesignItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: Exclude<KitchenCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  image: string;
  materials: {
    en: string[];
    ar: string[];
  };
  layoutTag: LocalizedText;
  description: LocalizedText;
  isOfferBanner?: boolean;
}

export interface VideoChapter {
  id: string;
  index: string;
  eyebrowEn: string;
  titleEn: string;
  captionEn: string;
  captionAr: string;
  startProgress: number;
  endProgress: number;
  focusProgress: number;
}

export interface LayoutOption {
  id: string;
  label: LocalizedText;
  recommendedMeters: number;
  factor: number;
  note: LocalizedText;
}

export const BRAND_INFO = {
  name: 'WOODERA furniture',
  startingPricePerMeter: 7500,
  address: {
    en: 'Building 9494, Modern University St., Mokattam, Middle Plateau, Cairo',
    ar: 'عمارة 9494 - شارع الجامعة الحديثة - المقطم - الهضبة الوسطى',
  },
  logoImage: '/assets/aistudio/FB_IMG_1797515444366_057d8773.jpg',
  heroVideo: '/assets/aistudio/78228191_1797518556247116_c53f4623.mp4',
  offerBannerImage: '/assets/aistudio/FB_IMG_1797515460437_4dded6f2.jpg',
  phones: [
    {
      display: '01101000915',
      tel: 'tel:+201101000915',
      whatsappNumber: '201101000915',
      label: { en: 'Primary Line', ar: 'الخط الأول' },
    },
    {
      display: '01011903390',
      tel: 'tel:+201011903390',
      whatsappNumber: '201011903390',
      label: { en: 'Direct Line', ar: 'الخط الثاني' },
    },
  ],
} as const;

export const UI_COPY = {
  topStrip: {
    en: 'Mokattam Showroom · Starting from 7,500 EGP/m',
    ar: 'معرض المقطم · المتر يبدأ من 7,500 جنيه',
  },
  nav: {
    craft: { en: 'Craft', ar: 'الحرفية' },
    process: { en: 'Process', ar: 'المراحل' },
    work: { en: 'Work', ar: 'المعرض' },
    estimate: { en: 'Estimate', ar: 'التكلفة' },
    cta: { en: 'Get a Quote', ar: 'احسب مقاسك' },
  },
  videoHero: {
    eyebrow: 'WOODERA · BESPOKE KITCHENS & DRESSING',
    headline: 'Scroll to fit the kitchen',
    subline: 'Made-to-measure cabinetry, fluted walnut joinery, and natural marble built for your space.',
    scrollHint: 'Scroll to assemble',
    ctaPrimary: 'Start to kitchen',
    ctaSecondary: 'View Collection',
  },
  philosophy: {
    kicker: {
      en: 'WOODERA · MOKATTAM SHOWROOM',
      ar: 'ووديرا للأثاث · معرض المقطم',
    },
    headline: {
      en: 'A kitchen is furniture — built once, built properly.',
      ar: 'المطبخ قطعة أثاث — يُصمَّم ويُنفَّذ ليدوم.',
    },
    lead: {
      en: 'Every kitchen and dressing room is engineered to exact site measurements using moisture-resistant boards, natural walnut veneers, and custom stone countertops.',
      ar: 'كل مطبخ وغرفة ملابس ننفذها تُصمّم على المقاسات الفعلية للموقع باستخدام خامات مقاومة للرطوبة، قشرة الجوز الطبيعي، وأسطح الرخام والكوارتز المختارة.',
    },
    pillars: [
      {
        index: '01',
        title: { en: 'Site Measurement', ar: 'معاينة ورفع مقاسات' },
        body: {
          en: 'Precise laser measurements and plumbing/electrical coordination before production.',
          ar: 'رفع مقاسات هندسي دقيق وتنسيق نقاط الكهرباء والسباكة قبل التصنيع.',
        },
      },
      {
        index: '02',
        title: { en: 'Architectural Finishes', ar: 'خامات وتشطيبات متقنة' },
        body: {
          en: 'Matte lacquer, fluted walnut, emerald marble, and soft-close hardware.',
          ar: 'دهانات مطفية، تجاليد جوز مضلعة، رخام طبيعي، وإكسسوارات إغلاق هادئ.',
        },
      },
      {
        index: '03',
        title: { en: 'Starting at 7,500 EGP/m', ar: 'المتر يبدأ من 7,500 جنيه' },
        body: {
          en: 'Transparent baseline meter pricing tailored to your final materials and layout.',
          ar: 'تسعير واضح يبدأ من 7,500 جنيه للمتر ويتحدد نهائيًا حسب المقاس والخامات.',
        },
      },
    ],
  },
  gallery: {
    kicker: {
      en: 'SELECTED WORKS · KITCHENS & DRESSING',
      ar: 'أعمالنا المختارة · مطابخ ودريسنج',
    },
    headline: {
      en: 'Signature Kitchen Finishes',
      ar: 'تشكيلة تصميمات WOODERA المختارة',
    },
    lead: {
      en: 'Explore our attached portfolio finishes. Click any kitchen to inspect full details or calculate an estimate for that style.',
      ar: 'استعرض التصميمات والصور المرفقة كاملة، واضغط على أي مطبخ لمعاينة تفاصيله أو حساب تكلفته المبدئية.',
    },
    viewFull: { en: 'Inspect Design', ar: 'معاينة التصميم' },
    estimateStyle: { en: 'Estimate This Style', ar: 'احسب تكلفة الستايل' },
    materialsLabel: { en: 'Materials & Joinery', ar: 'الخامات والتفاصيل' },
    askWhatsApp: { en: 'Inquire on WhatsApp', ar: 'استفسر عبر واتساب' },
  },
  estimator: {
    kicker: {
      en: 'TRANSPARENT STARTING OFFER',
      ar: 'حاسبة التكلفة التقديرية',
    },
    headline: {
      en: 'Starting from 7,500 EGP per meter — Estimate your space',
      ar: 'المتر يبدأ من 7,500 جنيه — احسب تقدير مساحتك الآن',
    },
    lead: {
      en: 'Select your project type, preferred finish, layout, and approximate linear meters to send a ready specification directly to our team.',
      ar: 'حدد نوع المشروع والستايل والتخطيط التقريبي بالأمتار الطولية، وأرسل المقاسات مباشرة على واتساب.',
    },
    stepType: { en: '01. Project Scope', ar: '01. نوع التنفيذ المطلوب' },
    typeKitchen: { en: 'Kitchen', ar: 'مطبخ' },
    typeDressing: { en: 'Dressing Room', ar: 'دريسنج روم' },
    stepStyle: { en: '02. Preferred Kitchen Style', ar: '02. الستايل المفضل' },
    stepLayout: { en: '03. Space Layout', ar: '03. تخطيط المساحة' },
    stepMeters: { en: '04. Approximate Linear Meters', ar: '04. المقاس التقريبي (بالمتر الطولي)' },
    meterUnit: { en: 'm', ar: 'متر' },
    resultEyebrow: {
      en: 'ESTIMATED STARTING TOTAL · FROM 7,500 EGP/M',
      ar: 'التكلفة التقديرية المبدئية · يبدأ المتر من 7,500 جنيه',
    },
    currency: { en: 'EGP', ar: 'جنيه مصري' },
    summaryScope: { en: 'Project', ar: 'نوع المشروع' },
    summaryStyle: { en: 'Style', ar: 'الستايل' },
    summaryLayout: { en: 'Layout & Size', ar: 'التخطيط والمساحة' },
    disclaimer: {
      en: 'Note: This figure is a starting baseline calculated from 7,500 EGP/m. Final pricing depends on exact site measurements, selected wood species, marble/quartz slabs, and hardware.',
      ar: 'تنويه: هذا السعر استرشادي مبدئي محسوب بسعر بداية المتر (7,500 جنيه). تُحدد التكلفة النهائية بدقة بعد رفع المقاسات الفعلية واختيار الخامات والرخام والإكسسوارات.',
    },
    whatsappPrimary: {
      en: 'Send Specs via WhatsApp',
      ar: 'ابعت مقاساتك على واتساب',
    },
    whatsappSecondary: {
      en: 'Or message second line',
      ar: 'أو تواصل على الخط الثاني',
    },
  },
  contact: {
    kicker: {
      en: 'MOKATTAM SHOWROOM & DIRECT LINES',
      ar: 'زيارة المعرض والتواصل المباشر',
    },
    headline: {
      en: 'Visit WOODERA in Mokattam',
      ar: 'تفضل بزيارة معرض WOODERA في المقطم',
    },
    lead: {
      en: 'Inspect wood veneers, fluted panels, natural marble samples, and hardware mechanisms in person with our design engineers.',
      ar: 'شاهد عينات الأخشاب والتجاليد المضلعة والرخام الطبيعي والإكسسوارات على الطبيعة مع فريقنا الهندسي.',
    },
    addressLabel: { en: 'Showroom Address', ar: 'عنوان المعرض' },
    copyAddress: { en: 'Copy Address', ar: 'نسخ العنوان' },
    copied: { en: 'Copied', ar: 'تم النسخ' },
    callDirect: { en: 'Call Now', ar: 'اتصال مباشر' },
  },
  footer: {
    tagline: {
      en: 'Bespoke Kitchens & Dressing Rooms — Crafted in Cairo',
      ar: 'مطابخ ودريسنج بتصميم وتنفيذ متقن',
    },
    rights: {
      en: 'WOODERA furniture. All rights reserved.',
      ar: 'WOODERA furniture. جميع الحقوق محفوظة.',
    },
  },
} as const;

export const GALLERY_CATEGORIES: { id: KitchenCategoryId; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All Finishes', ar: 'الكل' } },
  { id: 'olive-walnut', label: { en: 'Olive & Walnut', ar: 'أخضر زيتوني وجوز' } },
  { id: 'travertine-island', label: { en: 'Warm Travertine', ar: 'ترافرتين دافئ' } },
  { id: 'modern-grey', label: { en: 'Modern Grey', ar: 'رمادي مودرن' } },
  { id: 'offer-banner', label: { en: 'Starting Offer', ar: 'العرض الرسمي' } },
];

export const KITCHEN_DESIGNS: KitchenDesignItem[] = [
  {
    id: 'olive-walnut-emerald',
    title: {
      en: 'Olive Green & Fluted Walnut',
      ar: 'الأخضر الزيتوني مع خشب الجوز',
    },
    subtitle: {
      en: 'Emerald veined marble waterfall island with warm LED reveals',
      ar: 'جزيرة رخام زمردي وتجاليد خشبية مضلعة',
    },
    category: 'olive-walnut',
    categoryLabel: { en: 'Olive & Walnut', ar: 'الأخضر الزيتوني مع الجوز' },
    image: '/assets/aistudio/FB_IMG_1797515482289_543a9f84.jpg',
    materials: {
      en: ['Matte Olive Doors', 'Natural Walnut Veneer', 'Emerald Marble Island', 'Concealed LED'],
      ar: ['أخضر زيتوني مطفي', 'قشرة جوز طبيعي', 'رخام زمردي داكن', 'إضاءة LED مخفية'],
    },
    layoutTag: {
      en: 'Center Island · Tall Pantry',
      ar: 'جزيرة وسطية · وحدات طولية',
    },
    description: {
      en: 'Architectural balance pairing calm matte olive cabinetry with rich walnut joinery and an emerald-veined marble island.',
      ar: 'توازن معماري يجمع بين هدوء الأخضر الزيتوني ودفء خشب الجوز مع جزيرة من الرخام الداكن المُرَقَّم وإضاءة دافئة.',
    },
  },
  {
    id: 'warm-travertine-island',
    title: {
      en: 'Warm Travertine & Marble Island',
      ar: 'الترافرتين الدافئ والجزيرة الرخامية',
    },
    subtitle: {
      en: 'Cream-veined marble island paired with smoked glass vitrines',
      ar: 'تناغم التوب الدافئ مع تجاليد الجوز والإضاءة العنبرية',
    },
    category: 'travertine-island',
    categoryLabel: { en: 'Warm Travertine', ar: 'الترافرتين والجزيرة الرخامية' },
    image: '/assets/aistudio/FB_IMG_1797515455006_3f1ca608.jpg',
    materials: {
      en: ['Warm Taupe Matte', 'Fluted Walnut Base', 'Cream Gold-Vein Marble', 'Smoked Glass'],
      ar: ['خامات ترافرتين دافئة', 'خشب جوز مضلع', 'فاترينات زجاج مدخن', 'مقابض مخفية'],
    },
    layoutTag: {
      en: 'Main Wall · Dining Island',
      ar: 'حائط رئيسي · جزيرة طعام',
    },
    description: {
      en: 'Warm cream-veined marble waterfall island paired with walnut upper fronts and illuminated display vitrines.',
      ar: 'تصميم دافئ يعتمد على الرخام الكريمي ذي العروق الذهبية مع واجهات علوية من الجوز وفاترينات عرض بإضاءة داخلية.',
    },
  },
  {
    id: 'fluted-grey-mirrored',
    title: {
      en: 'Fluted Peninsula & Mirrored Glass',
      ar: 'الجزيرة المضلعة والواجهات العاكسة',
    },
    subtitle: {
      en: 'White quartz waterfall counter with reflective upper cabinetry',
      ar: 'كوارتز شلال أبيض مع خزائن علوية بزجاج عاكس',
    },
    category: 'modern-grey',
    categoryLabel: { en: 'Modern Grey', ar: 'الرمادي المودرن' },
    image: '/assets/aistudio/FB_IMG_1797515469035_2d45f550.jpg',
    materials: {
      en: ['Fluted Grey Cladding', 'White Quartz Waterfall', 'Tinted Mirror Uppers', 'Built-in Tower'],
      ar: ['رمادي معماري مضلع', 'كوارتز أبيض شلال', 'زجاج عاكس بإطار معدني', 'برج أجهزة مدمج'],
    },
    layoutTag: {
      en: 'Peninsula · L-Layout',
      ar: 'شبه جزيرة · حرف L',
    },
    description: {
      en: 'Open-plan solution highlighting fluted architectural cladding beneath a quartz waterfall counter and reflective upper doors.',
      ar: 'حل عملي للمساحات المفتوحة يبرز تكسية مضلعة أسفل الكونتر مع خزائن علوية عاكسة تضاعف الإحساس بالاتساع.',
    },
  },
  {
    id: 'matte-grey-oak',
    title: {
      en: 'Modern Matte Grey & Natural Oak',
      ar: 'الرمادي المودرن مع البلوط الطبيعي',
    },
    subtitle: {
      en: 'Clean handleless geometry with warm oak worktop',
      ar: 'خطوط نظيفة وتوزيع عملي للأجهزة المدمجة',
    },
    category: 'modern-grey',
    categoryLabel: { en: 'Modern Grey', ar: 'الرمادي المودرن' },
    image: '/assets/aistudio/FB_IMG_1797515498369_8291efa4.jpg',
    materials: {
      en: ['Slate Matte Doors', 'Natural Oak Top', 'Gola Profile Handles', 'Angled Hood'],
      ar: ['رمادي فحمي مطفي', 'كونتر بلوط دافئ', 'مقابض غاطسة', 'شفاط زجاجي أسود'],
    },
    layoutTag: {
      en: 'L-Shape · Compact Efficiency',
      ar: 'حرف L · استغلال مثالي للمساحة',
    },
    description: {
      en: 'Contemporary everyday kitchen uniting calm slate matte fronts with a durable natural oak waterfall worktop.',
      ar: 'تصميم عملي معاصر يدمج الواجهات الرمادية الهادئة مع سطح عمل من خشب البلوط الطبيعي لمتانة يومية ومظهر متوازن.',
    },
  },
  {
    id: 'official-offer-showcase',
    title: {
      en: 'Official Offer — Starting 7,500 EGP/m',
      ar: 'العرض الرسمي — المتر يبدأ من 7,500 جنيه',
    },
    subtitle: {
      en: 'Send your dimensions for an exact custom quote',
      ar: 'ابعتلنا مقاساتك ونقولك التكلفة بالظبط',
    },
    category: 'offer-banner',
    categoryLabel: { en: 'Starting Offer', ar: 'العرض الرسمي' },
    image: '/assets/aistudio/FB_IMG_1797515460437_4dded6f2.jpg',
    materials: {
      en: ['Kitchens & Dressing', 'Travertine & Fluted Oak', 'Soft-Close Hardware', 'Bespoke Sizing'],
      ar: ['مطابخ ودريسنج', 'ترافرتين وخشب مضلع', 'إكسسوارات سوفت كلوز', 'تنفيذ حسب المقاس'],
    },
    layoutTag: {
      en: 'WOODERA Official Offer',
      ar: 'عرض WOODERA الرسمي',
    },
    description: {
      en: 'Share your room dimensions with our team to receive an accurate cost breakdown tailored to your chosen finishes.',
      ar: 'ابعتلنا مقاسات مطبخك أو غرفة الدريسنج ونحسبلك التكلفة الدقيقة حسب الخامات والإكسسوارات المختارة.',
    },
    isOfferBanner: true,
  },
];

// Always rendered in English inside the video hero as requested ("اهم حاجه واجهه الفيد تكون انجلش")
export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'back-wall-joinery',
    index: '01',
    eyebrowEn: '01 · BACK WALL & JOINERY',
    titleEn: 'Olive matte & walnut',
    captionEn: 'Tall pantry units, double ovens, and fluted walnut uppers lock cleanly into the wall.',
    captionAr: 'دخول وحدات التخزين الطولية بالأخضر الزيتوني وخشب الجوز الطبيعي والأجهزة المدمجة.',
    startProgress: 0,
    endProgress: 0.34,
    focusProgress: 0.25,
  },
  {
    id: 'marble-island',
    index: '02',
    eyebrowEn: '02 · CENTER ISLAND',
    titleEn: 'One slab, folded',
    captionEn: 'Emerald-veined marble waterfall countertop fitted over a slatted walnut island base.',
    captionAr: 'ظهور الجزيرة الوسطية بسطح الرخام الزمردي والتجاليد الخشبية المضلعة.',
    startProgress: 0.34,
    endProgress: 0.54,
    focusProgress: 0.42,
  },
  {
    id: 'seating-pendants',
    index: '03',
    eyebrowEn: '03 · SEATING & FIXTURES',
    titleEn: 'Fitted for gathering',
    captionEn: 'Upholstered counter stools glide into place beneath three suspended glass globe pendants.',
    captionAr: 'إضافة كراسي الجزيرة وتدلي وحدات الإضاءة الزجاجية المعلقة من السقف.',
    startProgress: 0.54,
    endProgress: 0.76,
    focusProgress: 0.66,
  },
  {
    id: 'warm-illumination',
    index: '04',
    eyebrowEn: '04 · WARMED BY DEGREES',
    titleEn: 'Supper at eight',
    captionEn: 'Warm amber pendants and concealed LED strips illuminate the finished space.',
    captionAr: 'إضاءة الوحدات المعلقة والليد المخفي لإبراز ملمس الخشب والرخام في صورته النهائية.',
    startProgress: 0.76,
    endProgress: 1,
    focusProgress: 0.9,
  },
];

export const LAYOUT_OPTIONS: LayoutOption[] = [
  {
    id: 'straight',
    label: { en: 'Straight (Single Wall)', ar: 'مستقيم (حائط واحد)' },
    recommendedMeters: 4,
    factor: 1,
    note: { en: 'Ideal for linear apartment spaces', ar: 'مناسب للمساحات الطولية والشقق العملية' },
  },
  {
    id: 'l-shape',
    label: { en: 'L-Shape Layout', ar: 'حرف L' },
    recommendedMeters: 6,
    factor: 1,
    note: { en: 'Balanced prep triangle and circulation', ar: 'يوازن بين مساحة التحضير وسهولة الحركة' },
  },
  {
    id: 'u-shape',
    label: { en: 'U-Shape Layout', ar: 'حرف U' },
    recommendedMeters: 8.5,
    factor: 1.05,
    note: { en: 'Maximum storage and continuous counters', ar: 'أكبر سعة تخزين ومساحات عمل متصلة' },
  },
  {
    id: 'island',
    label: { en: 'With Center Island', ar: 'مع جزيرة وسطية' },
    recommendedMeters: 10,
    factor: 1.15,
    note: { en: 'Includes bespoke dining & prep island', ar: 'يتضمن وحدة جزيرة وسطية للتقديم والتخزين' },
  },
];

export const STYLE_ESTIMATOR_OPTIONS = KITCHEN_DESIGNS.filter((d) => !d.isOfferBanner).map((d) => ({
  id: d.id,
  title: d.title,
}));

export function buildWhatsAppUrl(params: {
  whatsappNumber: string;
  language: Language;
  projectType: 'kitchen' | 'dressing';
  styleTitle: string;
  layoutLabel: string;
  meters: number;
  estimatedPrice: number;
}): string {
  const formattedPrice = params.estimatedPrice.toLocaleString('en-US');

  if (params.language === 'en') {
    const scope = params.projectType === 'kitchen' ? 'Kitchen' : 'Dressing Room';
    const message = [
      'Hello WOODERA furniture,',
      `I would like a quote for a bespoke: ${scope}`,
      `Preferred Style: ${params.styleTitle}`,
      `Layout: ${params.layoutLabel}`,
      `Approximate Size: ${params.meters} linear meters`,
      `Estimated Starting Total (from 7,500 EGP/m): ${formattedPrice} EGP`,
      'Please let me know available slots for site measurements and final material pricing.',
    ].join('\n');
    return `https://wa.me/${params.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  const scopeAr = params.projectType === 'kitchen' ? 'مطبخ' : 'دريسنج روم';
  const messageAr = [
    'مرحبًا WOODERA furniture،',
    `أرغب في الاستفسار عن تنفيذ: ${scopeAr}`,
    `الستايل المختار: ${params.styleTitle}`,
    `تخطيط المساحة: ${params.layoutLabel}`,
    `المساحة التقريبية: ${params.meters} متر طولي`,
    `التكلفة التقديرية المبدئية (بسعر يبدأ من 7,500 ج/م): ${formattedPrice} جنيه تقريبًا`,
    'أرجو التواصل لتحديد موعد المعاينة وحساب التكلفة النهائية بدقة.',
  ].join('\n');

  return `https://wa.me/${params.whatsappNumber}?text=${encodeURIComponent(messageAr)}`;
}
