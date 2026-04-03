import { IMAGES } from "../app/content";

export type Lang = "uz" | "ru" | "en";

export const DEFAULT_LANG: Lang = "uz";
export const SUPPORTED_LANGS = ["uz", "ru", "en"] as const;

export const LANGUAGE_OPTIONS = [
  { code: "uz" as const, shortLabel: "UZ", label: "O'zbekcha" },
  { code: "ru" as const, shortLabel: "RU", label: "Русский" },
  { code: "en" as const, shortLabel: "EN", label: "English" },
];

export function resolveLang(value: string | string[] | undefined): Lang {
  const candidate = Array.isArray(value) ? value[0] : value;
  return SUPPORTED_LANGS.includes(candidate as Lang) ? (candidate as Lang) : DEFAULT_LANG;
}

export function getLocalePath(lang: Lang) {
  return `/${lang}`;
}

type Metric = {
  value: string;
  label: string;
};

type Branch = {
  id: string;
  name: string;
  address: string;
  image: string;
  imageClassName: string;
};

type Person = {
  name: string;
  role: string;
  image: string;
  imageClassName: string;
};

type ProjectCard = {
  title: string;
  track: string;
  age: string;
  description: string;
};

type RoadmapStep = {
  stage: string;
  title: string;
  description: string;
};

type FeatureIcon = "gamepad" | "users" | "laptop" | "dashboard" | "check" | "calendar";
type CourseIcon = "globe" | "server" | "gamepad" | "sparkles";
type PlatformVisual = "screen" | "portrait" | "icon";

export type SiteContent = {
  seo: {
    title: string;
    description: string;
    keywords: string[];
    locale: string;
  };
  navbar: {
    brand: string;
    register: string;
    menuOpen: string;
    menuClose: string;
    languages: string;
    theme: string;
    lightMode: string;
    darkMode: string;
  };
  navItems: Array<{ href: string; label: string }>;
  hero: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: string[];
    metrics: Metric[];
    orbitLabel: string;
    orbitItems: string[];
    imageAlt: string;
  };
  about: {
    showcaseLabel: string;
    showcaseItems: Array<{
      src: string;
      alt: string;
      title: string;
      imageClassName: string;
    }>;
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    facts: Metric[];
    cta: string;
  };
  features: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      icon: FeatureIcon;
      title: string;
      description: string;
    }>;
  };
  courses: {
    eyebrow: string;
    title: string;
    description: string;
    price: string;
    priceNote: string;
    register: string;
    items: Array<{
      title: string;
      description: string;
      level: string;
      age: string;
      accent: string;
      badge: string;
      icon: CourseIcon;
    }>;
    includedTitle: string;
    includedItems: string[];
  };
  roadmap: {
    eyebrow: string;
    title: string;
    description: string;
    steps: RoadmapStep[];
  };
  platform: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      title: string;
      description: string;
      image: string;
      badge: string;
      visual: PlatformVisual;
      frameClassName: string;
      imageClassName: string;
    }>;
    helper: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    illustrationAlt: string;
    items: ProjectCard[];
    cta: string;
  };
  campus: {
    eyebrow: string;
    title: string;
    description: string;
    tourBadge: string;
    tourTitle: string;
    tourDescription: string;
    illustrationAlt: string;
    stats: Metric[];
    highlights: string[];
    register: string;
    branches: Branch[];
  };
  team: {
    eyebrow: string;
    title: string;
    description: string;
    founders: Person[];
    teachersEyebrow: string;
    teachersTitle: string;
    teachers: Person[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    roleLabel: string;
    stats: Metric[];
    items: Array<{
      name: string;
      quote: string;
      result: string;
    }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    benefits: string[];
    formEyebrow: string;
    formTitle: string;
    formDescription: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    submit: string;
    submitting: string;
    extraContact: string;
    telegramAsk: string;
    success: string;
    error: string;
    validation: {
      name: string;
      phoneMissing: string;
      phoneInvalid: string;
    };
  };
  footer: {
    description: string;
    linksTitle: string;
    contactTitle: string;
    trustTitle: string;
    location: string;
    trustItems: string[];
    copyright: string;
    quickCta: string;
    courseLine: string;
  };
};

export function getSiteContent(lang: Lang): SiteContent {
  return translations[lang];
}

const sharedShowcase = [
  {
    src: IMAGES.classroom1,
    imageClassName: "object-cover object-center",
  },
  {
    src: IMAGES.classroom2,
    imageClassName: "object-cover object-center",
  },
] as const;

const sharedPlatformItems = [
  {
    image: IMAGES.onlinePlatform,
    visual: "screen" as const,
    frameClassName:
      "bg-[linear-gradient(180deg,_rgba(255,249,240,0.96)_0%,_rgba(255,226,194,0.92)_100%)]",
    imageClassName: "object-contain p-5 sm:p-7",
  },
  {
    image: IMAGES.secondTeacher,
    visual: "portrait" as const,
    frameClassName:
      "bg-[linear-gradient(180deg,_rgba(255,243,230,0.96)_0%,_rgba(255,218,176,0.9)_100%)]",
    imageClassName: "object-contain object-bottom p-6 sm:p-8",
  },
  {
    image: IMAGES.personalPlan,
    visual: "icon" as const,
    frameClassName:
      "bg-[radial-gradient(circle_at_top,_rgba(255,172,104,0.28),_transparent_42%),linear-gradient(180deg,_rgba(255,252,247,0.98)_0%,_rgba(255,233,206,0.94)_100%)]",
    imageClassName: "object-contain p-12 sm:p-16",
  },
  {
    image: IMAGES.monthlyReport,
    visual: "icon" as const,
    frameClassName:
      "bg-[radial-gradient(circle_at_top,_rgba(255,187,122,0.22),_transparent_38%),linear-gradient(180deg,_rgba(255,252,247,0.98)_0%,_rgba(255,238,219,0.94)_100%)]",
    imageClassName: "object-contain p-12 sm:p-16",
  },
] as const;

const sharedCourseStyle = [
  {
    accent: "from-[#f97316] via-[#fb923c] to-[#fdba74]",
    badge: "bg-orange-100 text-orange-700 ring-orange-200",
    icon: "globe" as const,
  },
  {
    accent: "from-[#f59e0b] via-[#f97316] to-[#ea580c]",
    badge: "bg-amber-100 text-amber-700 ring-amber-200",
    icon: "server" as const,
  },
  {
    accent: "from-[#ff8a35] via-[#ff6b2c] to-[#ff4d1c]",
    badge: "bg-orange-100 text-orange-700 ring-orange-200",
    icon: "gamepad" as const,
  },
  {
    accent: "from-[#fb923c] via-[#f97316] to-[#facc15]",
    badge: "bg-orange-100 text-orange-700 ring-orange-200",
    icon: "sparkles" as const,
  },
] as const;

const sharedFounders = [
  {
    name: "Atxam",
    image: IMAGES.founder1,
    imageClassName: "object-contain object-top p-5 sm:p-6",
  },
  {
    name: "Jahongir",
    image: IMAGES.founder2,
    imageClassName: "object-contain object-top p-5 sm:p-6",
  },
  {
    name: "Ruslan",
    image: IMAGES.founder3,
    imageClassName: "object-contain object-top p-5 sm:p-6",
  },
] as const;

const sharedTeachers = [
  {
    name: "Bunyodbek Bekmuxammedov",
    image: IMAGES.teacher1,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
  {
    name: "Amirxon Ibaydillayev",
    image: IMAGES.teacher2,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
  {
    name: "Sharifjon Mo'minov",
    image: IMAGES.teacher3,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
  {
    name: "Azamat Azamatov",
    image: IMAGES.teacher4,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
] as const;

const sharedBranches = [
  {
    image: IMAGES.branch1,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    image: IMAGES.branch2,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    image: IMAGES.branch3,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    image: IMAGES.branch4,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    image: IMAGES.branch5,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    image: IMAGES.branch6,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    image: IMAGES.branch7,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
] as const;

const translations: Record<Lang, SiteContent> = {
  uz: {
    seo: {
      title: "Mars IT School | Toshkentda bolalar uchun zamonaviy IT maktab",
      description:
        "9 yoshdan 17 yoshgacha bolalar uchun Mars uslubidagi dasturlash kurslari. Toshkent bo'ylab filiallar, ota-onalar nazorati, real loyihalar va bepul diagnostika.",
      keywords: [
        "Mars IT School",
        "Toshkent IT maktab",
        "bolalar uchun dasturlash kurslari",
        "robototexnika va game dev",
        "ota-onalar uchun nazorat tizimi",
        "front end va back end kurslari",
      ],
      locale: "uz_UZ",
    },
    navbar: {
      brand: "Mars IT School",
      register: "Sinovga yozilish",
      menuOpen: "Menyuni ochish",
      menuClose: "Menyuni yopish",
      languages: "Til",
      theme: "Mavzu",
      lightMode: "Yorug'",
      darkMode: "Mars rejimi",
    },
    navItems: [
      { href: "#about", label: "Nima uchun Mars" },
      { href: "#courses", label: "Kurslar" },
      { href: "#roadmap", label: "Yo'l xaritasi" },
      { href: "#branches", label: "Filiallar" },
      { href: "#faq", label: "Savollar" },
    ],
    hero: {
      badge: "9-17 yosh uchun Mars atmosferasidagi IT maktab",
      title: "Farzandingizning ilk texnologik missiyasini",
      accent: "Mars IT bilan boshlang",
      description:
        "Mars IT School bolalarni qiziqishdan real ko'nikmaga olib chiqadi: amaliy loyihalar, ota-onalar uchun nazorat paneli, mentorlar yordami va Toshkent bo'ylab qulay filiallar bitta ekotizimda jamlangan.",
      primaryCta: "Bepul diagnostikaga yoziling",
      secondaryCta: "Telefon orqali maslahat",
      trustItems: [
        "Ota-onalar uchun tushunarli progress hisobotlari",
        "Noutbuk bilan ta'minlangan zamonaviy darslar",
        "Mars va kosmos ruhidagi yorqin muhit",
      ],
      metrics: [
        { value: "1000+", label: "o'quvchi" },
        { value: "7 ta", label: "Toshkent filiali" },
        { value: "4+ yil", label: "tajriba" },
        { value: "95%", label: "ota-onalar tavsiyasi" },
      ],
      orbitLabel: "Flagship landing uchun yangi bloklar",
      orbitItems: ["AI illustratsiyalar", "Campus navigator", "Parent trust UX"],
      imageAlt: "Mars uslubidagi o'zbek oila va o'quvchi qahramonlari bilan hero illustratsiya",
    },
    about: {
      showcaseLabel: "Mars ekotizimi",
      showcaseItems: [
        {
          ...sharedShowcase[0],
          alt: "Mars ITdagi amaliy loyiha darsi",
          title: "Real loyiha asosidagi darslar",
        },
        {
          ...sharedShowcase[1],
          alt: "Mars ITdagi jamoaviy o'quv muhiti",
          title: "Do'stona va nazorat qilinadigan muhit",
        },
      ],
      eyebrow: "Nima uchun Mars?",
      title: "Ota-onalar ishonadigan, bolalar sevib qatnaydigan ta'lim muhiti",
      description:
        "Mars ITda dars faqat kod yozish bilan tugamaydi. Bu yerda bola o'z qiziqishini saqlab qoladi, ustoz bilan aloqa uzilmaydi va ota-ona har oy natijani raqamlar bilan ko'radi.",
      bullets: [
        "Har bir bosqichda yoshga mos metodika va aniq yo'nalish beriladi.",
        "Farzandning qiziqishi tez pasayib ketmasligi uchun amaliy topshiriqlar ko'p ishlatiladi.",
        "Ota-onalar Space platformasi orqali uy vazifasi, attendance va progressni kuzatadi.",
      ],
      facts: [
        { value: "12 ta", label: "oylik dars" },
        { value: "2 mentor", label: "asosiy va yordamchi ustoz" },
        { value: "1 platforma", label: "ota-ona va bola uchun nazorat" },
      ],
      cta: "Farzandim uchun yo'nalish tanlash",
    },
    features: {
      eyebrow: "Afzalliklar",
      title: "Konversiyani oshiradigan haqiqiy ishonch omillari",
      description:
        "Landing'da nafaqat chiroyli dizayn, balki ota-onani qaror qabul qilishga olib boradigan aniq dalillar va xizmat paketlari ko'rsatiladi.",
      items: [
        {
          icon: "gamepad",
          title: "Gamified learning",
          description: "Bolalar uchun murakkab mavzular qiziqarli missiya va topshiriqlarga aylantiriladi.",
        },
        {
          icon: "users",
          title: "Kuchli mentorlar",
          description: "Amaldagi developerlar va metodistlar darsni natija va tartib bilan olib boradi.",
        },
        {
          icon: "laptop",
          title: "Tayyor o'quv muhiti",
          description: "Noutbuk, internet, dars materiali va platforma bir joyda tayyor turadi.",
        },
        {
          icon: "dashboard",
          title: "Parent dashboard",
          description: "Har bir darsdan keyin ota-ona jarayonni kuzatishi va savol berishi mumkin.",
        },
        {
          icon: "check",
          title: "Natijaga yo'naltirilgan",
          description: "Har bir modul amaliy loyiha, sertifikat va keyingi bosqich tavsiyasi bilan yakunlanadi.",
        },
        {
          icon: "calendar",
          title: "Yil davomida ritm",
          description: "Ta'til paytida ham qiziqishni yo'qotmaslik uchun ritm saqlanadi va mos guruh tanlanadi.",
        },
      ],
    },
    courses: {
      eyebrow: "Kurslar",
      title: "Farzand qiziqishiga mos Mars yo'nalishini tanlang",
      description:
        "Boshlang'ich darajadagi bolalardan tortib aniq IT kasbiga tayyorlanayotgan o'quvchilargacha mos treklar mavjud.",
      price: "1 090 000 so'm / oy",
      priceNote: "12 ta dars va platforma bilan",
      register: "Kursga yozilish",
      items: [
        {
          ...sharedCourseStyle[0],
          title: "Front-End",
          description: "HTML, CSS, JavaScript va React orqali dizaynni ishchi interfeysga aylantirish.",
          level: "Boshlang'ich",
          age: "10-17 yosh",
        },
        {
          ...sharedCourseStyle[1],
          title: "Back-End",
          description: "Node.js, API, ma'lumotlar bazasi va server mantig'i bilan kuchli tayanch.",
          level: "O'rta daraja",
          age: "13-17 yosh",
        },
        {
          ...sharedCourseStyle[2],
          title: "Game Dev",
          description: "Scratch, Python va o'yin logikasi orqali qiziqishni amaliy loyihaga aylantirish.",
          level: "Boshlang'ich",
          age: "9-14 yosh",
        },
        {
          ...sharedCourseStyle[3],
          title: "Mobile Dev",
          description: "Mobil ilova fikrlash, UI tuzilmasi va real prototiplar bilan ishlash.",
          level: "O'rta daraja",
          age: "13-17 yosh",
        },
      ],
      includedTitle: "Narx ichiga kiradi",
      includedItems: [
        "12 ta dars va amaliy mashg'ulot",
        "Space platformasi va ota-onalar nazorati",
        "Noutbuk va coworking zona",
        "Yordamchi mentor va oylik hisobot",
        "Yakshanba tadbirlari va mini eventlar",
        "Sertifikat va keyingi bosqich tavsiyasi",
      ],
    },
    roadmap: {
      eyebrow: "Yo'l xaritasi",
      title: "Qiziqishdan kasb yo'nalishigacha bo'lgan aniq student journey",
      description:
        "Landing ichida ota-onaga farzandi qaysi bosqichdan qayerga o'tishini sodda, vizual va ishonchli tarzda ko'rsatamiz.",
      steps: [
        {
          stage: "01",
          title: "Diagnostika va qiziqishni aniqlash",
          description: "Bepul test va suhbat orqali bolaning temperamentiga va qiziqishiga mos trek tanlanadi.",
        },
        {
          stage: "02",
          title: "Fundament va intizom",
          description: "Dastlabki haftalarda asosiy tushunchalar, platforma va o'rganish ritmi shakllanadi.",
        },
        {
          stage: "03",
          title: "Portfolio loyihalari",
          description: "O'quvchi haqiqiy mini-loyihalar yaratib, natijani ota-onaga ko'rsatadigan bosqichga o'tadi.",
        },
        {
          stage: "04",
          title: "Keyingi mutaxassislikka yo'nalish",
          description: "Kurs yakunida kuchli tomonga mos ravishda keyingi trek va rivojlanish rejasi beriladi.",
        },
      ],
    },
    platform: {
      eyebrow: "Platforma va nazorat",
      title: "Ota-ona va o'quvchini birlashtiradigan 4 ta asosiy vosita",
      description:
        "Mars ekotizimi darsdan tashqarida ham natijani ushlab turadi: uy vazifasi, hisobot, mentor yordami va shaxsiy reja bitta tizimda.",
      helper: "Progressni ko'rish, tushunish va tezkor yordam olish uchun yagona oynacha",
      items: [
        {
          ...sharedPlatformItems[0],
          title: "Space platformasi",
          description: "Uy vazifalari, coin tizimi, materiallar va o'zlashtirish ko'rsatkichlari yagona kabinetda.",
          badge: "Student + Parent UI",
        },
        {
          ...sharedPlatformItems[1],
          title: "Ikkinchi o'qituvchi",
          description: "Qoldirilgan dars, uy vazifasi yoki murakkab mavzuda yordam beradigan qo'shimcha mentor mavjud.",
          badge: "Qo'llab-quvvatlash",
        },
        {
          ...sharedPlatformItems[2],
          title: "Shaxsiy rivojlanish rejasi",
          description: "Har oy bola qayerga qarab ketayotgani va nimani kuchaytirishi kerakligi aniq ko'rsatiladi.",
          badge: "Har oy yangilanadi",
        },
        {
          ...sharedPlatformItems[3],
          title: "Oylik hisobot",
          description: "Ota-ona uchun boladagi o'sish, qiziqish va davomad bo'yicha o'qilishi oson report yuboriladi.",
          badge: "Ishonch bloki",
        },
      ],
    },
    projects: {
      eyebrow: "Student portfolio",
      title: "Har bir yo'nalish natija beradigan real mini-loyihalarga ulanadi",
      description:
        "Yangi landing'da kurslarni faqat tarif sifatida emas, balki o'quvchi yaratib chiqadigan natijalar bilan ko'rsatish konversiyani kuchaytiradi.",
      illustrationAlt: "Mars laboratoriyasida loyihalar ustida ishlayotgan o'quvchilar illustratsiyasi",
      items: [
        {
          title: "Mars Explorer Game",
          track: "Game Dev",
          age: "9-14 yosh",
          description: "Scratch asosida qahramon, planetalar va missiyalar bilan o'yin qurish.",
        },
        {
          title: "Parent Progress Dashboard",
          track: "Front-End",
          age: "12-17 yosh",
          description: "Grafik, kartochka va progress indikatorlari bilan zamonaviy web interfeys yaratish.",
        },
        {
          title: "Branch Booking API",
          track: "Back-End",
          age: "13-17 yosh",
          description: "Forma, branch tanlash va lead oqimi uchun kichik servis logikasini yig'ish.",
        },
      ],
      cta: "Portfel yo'lini boshlash",
    },
    campus: {
      eyebrow: "Campus navigator",
      title: "Filiallar, muhit va 3D tour g'oyasi bitta interaktiv blokda",
      description:
        "Toshkent bo'ylab filiallar joylashuvi, zamonaviy xonalar va kelajakda kengaytiriladigan 3D tour sektsiyasi landing'dagi ishonchni sezilarli oshiradi.",
      tourBadge: "Yangi imkoniyat",
      tourTitle: "Interactive campus preview",
      tourDescription:
        "Filiallarni xarita kabi ko'rsatish, classroom visual'lari va branch CTA'lari ota-onaga tez qaror qabul qilishga yordam beradi.",
      illustrationAlt: "Mars uslubidagi campus navigator illustratsiyasi",
      stats: [
        { value: "7 ta", label: "faol filial" },
        { value: "360°", label: "virtual tour uchun tayyor konsept" },
        { value: "1 kun", label: "tezkor qayta aloqa" },
      ],
      highlights: [
        "Tinchlikdan Minor'ga qadar qulay filiallar tanlovi",
        "Yorug' va xavfsiz o'quv xonalari",
        "Har bir filial uchun alohida CTA va address bloklari",
      ],
      register: "Filial bo'yicha yozilish",
      branches: [
        {
          ...sharedBranches[0],
          id: "01",
          name: "Tinchlik filiali",
          address: "Beruniy ko'chasi 35A, Tinchlik metro bekati, Bursa restorani yonida.",
        },
        {
          ...sharedBranches[1],
          id: "02",
          name: "Yunusobod filiali",
          address: "Yunusobod tumani, Yangishahar 10, Mega Planet yaqinida.",
        },
        {
          ...sharedBranches[2],
          id: "03",
          name: "Chilonzor filiali",
          address: "Chilonzor tumani, 8-kvartal, 2-uy, Rayxon milliy taomlari yaqinida.",
        },
        {
          ...sharedBranches[3],
          id: "04",
          name: "Mirzo-Ulug'bek filiali",
          address: "Buyuk Ipak yo'li, 152/1, Soul cafe, 4-etaj.",
        },
        {
          ...sharedBranches[4],
          id: "05",
          name: "Sergeli filiali",
          address: "Sug'diyona mahallasi, Besh Qozon ro'parasida.",
        },
        {
          ...sharedBranches[5],
          id: "06",
          name: "Mirobod filiali",
          address: "Taras Shevchenko ko'chasi 24/1, Oybek metro bekati yaqinida.",
        },
        {
          ...sharedBranches[6],
          id: "07",
          name: "Minor filiali",
          address: "Yunusobod tumani, Kiyev massivi 3A, Minor masjidi yaqinida.",
        },
      ],
    },
    team: {
      eyebrow: "Jamoa",
      title: "Founders va mentorlar: flagship tajribani yaratadigan asosiy odamlar",
      description:
        "Brendga ishonch kuchayishi uchun landing sahifada asoschilar va amaldagi ustozlar blokini saqlab, uni premium ko'rinishga olib chiqdik.",
      founders: [
        { ...sharedFounders[0], role: "Asoschi va CEO" },
        { ...sharedFounders[1], role: "Asoschi va COO" },
        { ...sharedFounders[2], role: "Asoschi va CTO" },
      ],
      teachersEyebrow: "Mentorlar",
      teachersTitle: "Darslarni professional mentorlar va amaliy developerlar olib boradi",
      teachers: [
        { ...sharedTeachers[0], role: "Front-End developer" },
        { ...sharedTeachers[1], role: "Front-End developer" },
        { ...sharedTeachers[2], role: "Back-End developer" },
        { ...sharedTeachers[3], role: "Back-End developer" },
      ],
    },
    testimonials: {
      eyebrow: "Ishonch va fikrlar",
      title: "Ota-onalar nimani qadrlaydi?",
      description:
        "Kuchli CTA oldidan ijtimoiy ishonch bloklarini ko'paytirish va natijalarni raqamlar bilan ko'rsatish konversiyaga ijobiy ta'sir qiladi.",
      roleLabel: "Mars IT ota-onasi",
      stats: [
        { value: "95%", label: "qayta tavsiya ko'rsatkichi" },
        { value: "24/7", label: "Telegram orqali aloqada bo'lish" },
        { value: "Oyma-oy", label: "progress hisobotlari" },
      ],
      items: [
        {
          name: "Munisa Fayzullayeva",
          quote: "Farzandim nafaqat darsga qatnayapti, balki endi uyda ham o'zi mustaqil narsa yaratishga harakat qilmoqda.",
          result: "Qiziqish amaliy natijaga aylangan",
        },
        {
          name: "Nazir Rixsiboev",
          quote: "Nabiramning o'ziga bo'lgan ishonchi oshdi, endi u kompyuter oldida faqat o'ynamaydi, nimadir yasaydi.",
          result: "Motivatsiya va tartib sezilarli oshgan",
        },
        {
          name: "Dilafruz Maksumova",
          quote: "Ota-ona sifatida menga eng yoqqani, natijani ko'rib turish va ustoz bilan tez bog'lana olish imkoniyati bo'ldi.",
          result: "Parent dashboard va aloqa ishonch bergan",
        },
      ],
    },
    faq: {
      eyebrow: "Savol-javob",
      title: "Ota-onalar ko'p beradigan savollarga aniq javoblar",
      description: "SEO uchun muhim bo'lgan matnli kontent va real savollarga qisqa, tushunarli javoblar.",
      items: [
        {
          question: "Mars IT kurslari oyiga qancha turadi?",
          answer:
            "Standart paket oyiga 1 090 000 so'm bo'lib, u 12 ta dars, platforma, coworking zona, mentor yordami va dars vaqtida noutbukdan foydalanishni o'z ichiga oladi.",
        },
        {
          question: "Farzandimda shaxsiy noutbuk bo'lmasa bo'ladimi?",
          answer: "Ha. Dars vaqtida foydalanish uchun markaz tomonidan noutbuk ajratiladi.",
        },
        {
          question: "Ota-ona farzand progressini qanday kuzatadi?",
          answer:
            "Space platformasi va oylik hisobotlar orqali uy vazifasi, attendance, qiziqish va o'sish ko'rsatkichlari ko'rinadi.",
        },
        {
          question: "Qaysi filialni tanlashim mumkin?",
          answer: "Tinchlik, Yunusobod, Chilonzor, Mirzo-Ulug'bek, Sergeli, Mirobod va Minor filiallari mavjud.",
        },
        {
          question: "Birinchi bosqichda farzandga qaysi yo'nalish mosligini bilsa bo'ladimi?",
          answer:
            "Ha. Bepul diagnostika va suhbat orqali bolaning qiziqishi hamda yoshiga mos dastur tavsiya qilinadi.",
        },
      ],
    },
    cta: {
      eyebrow: "Bepul diagnostika",
      title: "Farzandingiz uchun mos IT yo'nalishni birgalikda tanlaymiz",
      description:
        "Forma qisqa, mobilga mos va konversiya uchun silliq ishlaydi. Ma'lumotlaringiz yuborilgach, Mars IT jamoasi tez orada siz bilan bog'lanadi.",
      benefits: [
        "Farzandga mos trek va filial bo'yicha tavsiya",
        "Ota-ona uchun nazorat tizimi haqida qisqa tushuntirish",
        "Bepul dars yoki test uchun tezkor ro'yxatdan o'tish",
      ],
      formEyebrow: "Lead forma",
      formTitle: "Aloqa ma'lumotlaringizni qoldiring",
      formDescription: "Ism va telefon raqami kifoya. Qolgan ma'lumotlar avtomatik to'ldiriladi.",
      nameLabel: "Ismingiz",
      namePlaceholder: "Ismingiz",
      phoneLabel: "Telefon raqamingiz",
      phonePlaceholder: "+998 90 123 45 67",
      submit: "Yuborish",
      submitting: "Yuborilmoqda...",
      extraContact: "Qo'shimcha aloqa",
      telegramAsk: "Telegram orqali savol berish",
      success: "So'rovingiz yuborildi. Tez orada siz bilan bog'lanamiz.",
      error: "Xatolik yuz berdi. Iltimos, yana urinib ko'ring.",
      validation: {
        name: "Ismingizni kiriting.",
        phoneMissing: "Telefon raqamingizni kiriting.",
        phoneInvalid: "Telefon raqamini to'g'ri formatda kiriting.",
      },
    },
    footer: {
      description:
        "Toshkentdagi bolalar uchun marscha kayfiyatdagi zamonaviy IT maktab. Kuchli vizual, aniq kontent va ota-onaga qulay tizim bir sahifada birlashgan.",
      linksTitle: "Bo'limlar",
      contactTitle: "Aloqa",
      trustTitle: "Ishonch omillari",
      location: "Toshkent, O'zbekiston",
      trustItems: [
        "Bepul test, sinov darsi va tezkor maslahat mavjud.",
        "Filiallar, platforma va mentorlar bir ekotizimda ishlaydi.",
        "Ota-onalar uchun muntazam hisobot va aloqa kanali ochiq.",
      ],
      copyright: "Barcha huquqlar himoyalangan.",
      quickCta: "Hoziroq yozilish",
      courseLine: "Bolalar uchun zamonaviy dasturlash kurslari",
    },
  },
  ru: {
    seo: {
      title: "Mars IT School | Современная IT-школа для детей в Ташкенте",
      description:
        "Современные курсы программирования для детей 9-17 лет. Филиалы по Ташкенту, контроль для родителей, реальные проекты и бесплатная диагностика.",
      keywords: [
        "Mars IT School",
        "IT школа для детей Ташкент",
        "курсы программирования для детей",
        "game dev для подростков",
        "frontend и backend курсы",
        "контроль для родителей",
      ],
      locale: "ru_RU",
    },
    navbar: {
      brand: "Mars IT School",
      register: "Записаться на пробное занятие",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
      languages: "Язык",
      theme: "Тема",
      lightMode: "Светлая",
      darkMode: "Mars mode",
    },
    navItems: [
      { href: "#about", label: "Почему Mars" },
      { href: "#courses", label: "Курсы" },
      { href: "#roadmap", label: "Маршрут" },
      { href: "#branches", label: "Филиалы" },
      { href: "#faq", label: "Вопросы" },
    ],
    hero: {
      badge: "IT-школа в атмосфере Марса для детей 9-17 лет",
      title: "Запустите первую технологическую миссию ребенка",
      accent: "вместе с Mars IT",
      description:
        "Mars IT School помогает пройти путь от интереса к реальному навыку: практические проекты, прозрачный контроль для родителей, помощь менторов и удобные филиалы по Ташкенту в одной экосистеме.",
      primaryCta: "Записаться на бесплатную диагностику",
      secondaryCta: "Проконсультироваться по телефону",
      trustItems: [
        "Понятные отчеты о прогрессе для родителей",
        "Современные занятия с ноутбуками и платформой",
        "Яркая космическая атмосфера, которая нравится детям",
      ],
      metrics: [
        { value: "1000+", label: "учеников" },
        { value: "7", label: "филиалов в Ташкенте" },
        { value: "4+ года", label: "опыта" },
        { value: "95%", label: "родительских рекомендаций" },
      ],
      orbitLabel: "Что усиливает новый лендинг",
      orbitItems: ["AI-иллюстрации", "Campus navigator", "Parent trust UX"],
      imageAlt: "Иллюстрация в марсианском стиле с узбекской семьей и учениками",
    },
    about: {
      showcaseLabel: "Экосистема Mars",
      showcaseItems: [
        {
          ...sharedShowcase[0],
          alt: "Практическое занятие в Mars IT",
          title: "Уроки на основе реальных проектов",
        },
        {
          ...sharedShowcase[1],
          alt: "Командная учебная атмосфера в Mars IT",
          title: "Дружелюбная и управляемая среда",
        },
      ],
      eyebrow: "Почему Mars?",
      title: "Среда, которой доверяют родители и куда дети ходят с интересом",
      description:
        "В Mars IT обучение не заканчивается написанием кода. Ребенок сохраняет интерес, связь с преподавателем не теряется, а родители каждый месяц видят результат в понятных цифрах.",
      bullets: [
        "Каждому ученику подбирается понятный маршрут с учетом возраста и интересов.",
        "Практические задания помогают удерживать внимание и быстрее видеть результат.",
        "Через платформу Space родители следят за домашними заданиями, посещаемостью и прогрессом.",
      ],
      facts: [
        { value: "12", label: "уроков в месяц" },
        { value: "2 наставника", label: "основной и ассистент" },
        { value: "1 платформа", label: "для ребенка и родителя" },
      ],
      cta: "Подобрать направление для ребенка",
    },
    features: {
      eyebrow: "Преимущества",
      title: "Факторы доверия, которые реально влияют на конверсию",
      description:
        "На новом лендинге мы показываем не только красивый интерфейс, но и понятные для родителей аргументы, которые помогают быстрее принять решение.",
      items: [
        {
          icon: "gamepad",
          title: "Gamified learning",
          description: "Сложные темы превращаются в понятные миссии, задания и мини-игры.",
        },
        {
          icon: "users",
          title: "Сильные менторы",
          description: "Занятия ведут действующие разработчики и методисты с системным подходом.",
        },
        {
          icon: "laptop",
          title: "Готовая учебная среда",
          description: "Ноутбуки, интернет, материалы и цифровая платформа уже подготовлены.",
        },
        {
          icon: "dashboard",
          title: "Контроль для родителей",
          description: "После занятий родители видят посещаемость, задания и общую динамику.",
        },
        {
          icon: "check",
          title: "Ориентация на результат",
          description: "Каждый модуль заканчивается проектом, рекомендацией и понятным следующим шагом.",
        },
        {
          icon: "calendar",
          title: "Ритм круглый год",
          description: "Даже в каникулярный период обучение не распадается и поддерживает интерес ребенка.",
        },
      ],
    },
    courses: {
      eyebrow: "Курсы",
      title: "Подберите марсианское направление под интерес ребенка",
      description:
        "Есть треки как для тех, кто только знакомится с IT, так и для подростков, которые уже хотят выбрать будущую профессию.",
      price: "1 090 000 сум / месяц",
      priceNote: "12 уроков и платформа включены",
      register: "Записаться на курс",
      items: [
        {
          ...sharedCourseStyle[0],
          title: "Front-End",
          description: "HTML, CSS, JavaScript и React: от идеи до современного интерфейса.",
          level: "Начальный",
          age: "10-17 лет",
        },
        {
          ...sharedCourseStyle[1],
          title: "Back-End",
          description: "Node.js, API, базы данных и серверная логика как фундамент для будущих разработчиков.",
          level: "Средний",
          age: "13-17 лет",
        },
        {
          ...sharedCourseStyle[2],
          title: "Game Dev",
          description: "Scratch, Python и игровая логика как первый шаг в программирование.",
          level: "Начальный",
          age: "9-14 лет",
        },
        {
          ...sharedCourseStyle[3],
          title: "Mobile Dev",
          description: "Структура мобильных приложений, UX-мышление и работа с прототипами.",
          level: "Средний",
          age: "13-17 лет",
        },
      ],
      includedTitle: "Что входит в стоимость",
      includedItems: [
        "12 уроков и практические занятия",
        "Платформа Space и контроль для родителей",
        "Ноутбук и coworking-зона",
        "Ассистент-ментор и ежемесячный отчет",
        "События по выходным и мини-ивенты",
        "Сертификат и рекомендация по следующему этапу",
      ],
    },
    roadmap: {
      eyebrow: "Маршрут ученика",
      title: "Понятный student journey: от интереса к профессии",
      description:
        "Мы показываем родителям, как ребенок проходит путь шаг за шагом: это делает лендинг не только красивым, но и очень убедительным.",
      steps: [
        {
          stage: "01",
          title: "Диагностика и выбор интереса",
          description: "Бесплатный тест и короткое интервью помогают подобрать правильный трек.",
        },
        {
          stage: "02",
          title: "База и учебная дисциплина",
          description: "В первые недели формируются фундамент, ритм обучения и привычка к практике.",
        },
        {
          stage: "03",
          title: "Портфель мини-проектов",
          description: "Ребенок создает заметные результаты, которые можно показать семье и использовать как мотивацию.",
        },
        {
          stage: "04",
          title: "Выход на следующий трек",
          description: "После курса ученик получает персональную рекомендацию по дальнейшему развитию.",
        },
      ],
    },
    platform: {
      eyebrow: "Платформа и контроль",
      title: "4 инструмента, которые объединяют ученика и родителей",
      description:
        "Экосистема Mars IT удерживает прогресс и вне уроков: домашние задания, отчеты, поддержка ментора и индивидуальный план работают в связке.",
      helper: "Единая система, где удобно видеть прогресс, задавать вопросы и двигаться дальше",
      items: [
        {
          ...sharedPlatformItems[0],
          title: "Space платформа",
          description: "Домашние задания, coins, материалы и показатели успеваемости в одном кабинете.",
          badge: "Student + Parent UI",
        },
        {
          ...sharedPlatformItems[1],
          title: "Второй преподаватель",
          description: "Дополнительный наставник помогает с пропущенными уроками, домашкой и сложными темами.",
          badge: "Поддержка",
        },
        {
          ...sharedPlatformItems[2],
          title: "Личный план развития",
          description: "Каждый месяц фиксируется, куда движется ученик и что нужно усилить в ближайшем цикле.",
          badge: "Обновляется ежемесячно",
        },
        {
          ...sharedPlatformItems[3],
          title: "Ежемесячный отчет",
          description: "Родители получают удобный отчет о росте, интересе и дисциплине ребенка.",
          badge: "Блок доверия",
        },
      ],
    },
    projects: {
      eyebrow: "Student portfolio",
      title: "Каждое направление приводит к заметному проекту",
      description:
        "Показывать не только курсы, но и результат в виде проектов значит говорить с родителями на языке пользы и будущего портфолио.",
      illustrationAlt: "Иллюстрация с учениками, работающими над проектами в лаборатории Mars",
      items: [
        {
          title: "Mars Explorer Game",
          track: "Game Dev",
          age: "9-14 лет",
          description: "Своя игра на Scratch с персонажами, миссиями и планетами.",
        },
        {
          title: "Parent Progress Dashboard",
          track: "Front-End",
          age: "12-17 лет",
          description: "Современный веб-интерфейс с графиками, карточками и системой прогресса.",
        },
        {
          title: "Branch Booking API",
          track: "Back-End",
          age: "13-17 лет",
          description: "Мини-сервис для форм, выбора филиала и работы с заявками.",
        },
      ],
      cta: "Начать путь к портфолио",
    },
    campus: {
      eyebrow: "Campus navigator",
      title: "Филиалы, атмосфера и идея 3D-тура в одном интерактивном блоке",
      description:
        "Новый блок помогает родителям быстрее выбрать удобный филиал, увидеть среду и почувствовать уверенность еще до звонка.",
      tourBadge: "Новая возможность",
      tourTitle: "Interactive campus preview",
      tourDescription:
        "Карточки филиалов, визуальная карта и концепт будущего 3D-тура усиливают восприятие бренда как современного флагмана.",
      illustrationAlt: "Иллюстрация campus navigator в марсианском стиле",
      stats: [
        { value: "7", label: "активных филиалов" },
        { value: "360°", label: "готовая идея для виртуального тура" },
        { value: "1 день", label: "средняя скорость обратной связи" },
      ],
      highlights: [
        "Удобный выбор филиала от Тинчлик до Minor",
        "Светлые и безопасные учебные пространства",
        "Отдельный CTA и адрес для каждого филиала",
      ],
      register: "Записаться в филиал",
      branches: [
        {
          ...sharedBranches[0],
          id: "01",
          name: "Тинчлик",
          address: "Улица Беруний 35A, возле метро Тинчлик, рядом с рестораном Bursa.",
        },
        {
          ...sharedBranches[1],
          id: "02",
          name: "Юнусабад",
          address: "Юнусабадский район, Янгишахар 10, рядом с Mega Planet.",
        },
        {
          ...sharedBranches[2],
          id: "03",
          name: "Чиланзар",
          address: "Чиланзар, 8 квартал, дом 2, рядом с Rayxon milliy taomlari.",
        },
        {
          ...sharedBranches[3],
          id: "04",
          name: "Мирзо-Улугбек",
          address: "Буюк Ипак Йули 152/1, Soul cafe, 4 этаж.",
        },
        {
          ...sharedBranches[4],
          id: "05",
          name: "Сергели",
          address: "Массив Сугдиёна, напротив Besh Qozon.",
        },
        {
          ...sharedBranches[5],
          id: "06",
          name: "Мирабад",
          address: "Улица Тараса Шевченко 24/1, рядом с метро Ойбек.",
        },
        {
          ...sharedBranches[6],
          id: "07",
          name: "Minor",
          address: "Юнусабадский район, Киевский массив 3A, рядом с мечетью Minor.",
        },
      ],
    },
    team: {
      eyebrow: "Команда",
      title: "Фаундеры и менторы, которые создают флагманский опыт",
      description:
        "Чтобы усилить доверие, лендинг сохраняет сильный человеческий блок: основатели и преподаватели остаются важной частью истории бренда.",
      founders: [
        { ...sharedFounders[0], role: "Основатель и CEO" },
        { ...sharedFounders[1], role: "Основатель и COO" },
        { ...sharedFounders[2], role: "Основатель и CTO" },
      ],
      teachersEyebrow: "Менторы",
      teachersTitle: "Занятия ведут профессиональные наставники и действующие разработчики",
      teachers: [
        { ...sharedTeachers[0], role: "Front-End developer" },
        { ...sharedTeachers[1], role: "Front-End developer" },
        { ...sharedTeachers[2], role: "Back-End developer" },
        { ...sharedTeachers[3], role: "Back-End developer" },
      ],
    },
    testimonials: {
      eyebrow: "Доверие и отзывы",
      title: "Что особенно ценят родители?",
      description:
        "Перед финальным CTA важно показать и эмоцию, и рациональную причину доверия: именно поэтому мы усиливаем блок отзывов цифрами и результатами.",
      roleLabel: "Родитель Mars IT",
      stats: [
        { value: "95%", label: "готовы рекомендовать" },
        { value: "24/7", label: "связь через Telegram" },
        { value: "Ежемесячно", label: "отчеты о прогрессе" },
      ],
      items: [
        {
          name: "Munisa Fayzullayeva",
          quote: "Ребенок не просто ходит на занятия, а уже сам старается что-то создавать дома и рассказывает о своих идеях.",
          result: "Интерес превратился в заметный результат",
        },
        {
          name: "Nazir Rixsiboev",
          quote: "У внука выросла уверенность в себе: теперь компьютер для него не только игра, но и инструмент для создания.",
          result: "Сильно выросли мотивация и дисциплина",
        },
        {
          name: "Dilafruz Maksumova",
          quote: "Для меня как для родителя важнее всего была прозрачность: я вижу прогресс и могу быстро связаться с преподавателем.",
          result: "Платформа и обратная связь дали уверенность",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Короткие ответы на частые вопросы родителей",
      description: "Текстовый SEO-контент, который помогает и поисковикам, и родителям быстро найти нужную информацию.",
      items: [
        {
          question: "Сколько стоят курсы в Mars IT?",
          answer:
            "Базовый пакет стоит 1 090 000 сум в месяц. В него входят 12 занятий, платформа, coworking-зона, поддержка наставника и ноутбук на время уроков.",
        },
        {
          question: "Что делать, если у ребенка нет личного ноутбука?",
          answer: "Это не проблема: на время занятий центр предоставляет ноутбук.",
        },
        {
          question: "Как родители следят за прогрессом ребенка?",
          answer:
            "Через платформу Space и ежемесячные отчеты: доступны домашние задания, посещаемость, динамика и рекомендации.",
        },
        {
          question: "Какие филиалы доступны в Ташкенте?",
          answer:
            "Сейчас работают филиалы Тинчлик, Юнусабад, Чиланзар, Мирзо-Улугбек, Сергели, Мирабад и Minor.",
        },
        {
          question: "Можно ли заранее понять, какое направление подойдет ребенку?",
          answer:
            "Да. Для этого есть бесплатная диагностика и короткая консультация, после которой мы рекомендуем подходящий трек.",
        },
      ],
    },
    cta: {
      eyebrow: "Бесплатная диагностика",
      title: "Подберем ребенку подходящее IT-направление вместе",
      description:
        "Форма короткая, адаптирована под мобильные экраны и работает плавно. После отправки команда Mars IT свяжется с вами в ближайшее время.",
      benefits: [
        "Рекомендация по треку и ближайшему филиалу",
        "Краткое объяснение системы контроля для родителей",
        "Быстрая запись на бесплатный урок или тест",
      ],
      formEyebrow: "Lead form",
      formTitle: "Оставьте контактные данные",
      formDescription: "Достаточно имени и номера телефона. Остальное подтягивается автоматически.",
      nameLabel: "Ваше имя",
      namePlaceholder: "Ваше имя",
      phoneLabel: "Ваш номер телефона",
      phonePlaceholder: "+998 90 123 45 67",
      submit: "Отправить",
      submitting: "Отправляем...",
      extraContact: "Дополнительная связь",
      telegramAsk: "Задать вопрос в Telegram",
      success: "Заявка отправлена. Мы скоро свяжемся с вами.",
      error: "Что-то пошло не так. Пожалуйста, попробуйте еще раз.",
      validation: {
        name: "Введите ваше имя.",
        phoneMissing: "Введите номер телефона.",
        phoneInvalid: "Введите телефон в корректном формате.",
      },
    },
    footer: {
      description:
        "Современная IT-школа в Ташкенте с марсианской атмосферой, сильным визуалом, понятным контентом и удобной системой для родителей.",
      linksTitle: "Разделы",
      contactTitle: "Контакты",
      trustTitle: "Причины доверять",
      location: "Ташкент, Узбекистан",
      trustItems: [
        "Есть бесплатный тест, пробное занятие и быстрая консультация.",
        "Филиалы, платформа и наставники работают как единая экосистема.",
        "Для родителей открыт отдельный канал связи и регулярные отчеты.",
      ],
      copyright: "Все права защищены.",
      quickCta: "Записаться сейчас",
      courseLine: "Современные курсы программирования для детей",
    },
  },
  en: {
    seo: {
      title: "Mars IT School | A modern IT school for kids in Tashkent",
      description:
        "Modern coding courses for children aged 9 to 17 in Tashkent. Branches across the city, parent progress control, real projects, and a free diagnostics session.",
      keywords: [
        "Mars IT School",
        "coding school for kids in Tashkent",
        "IT classes for children",
        "game development for teens",
        "frontend and backend courses",
        "parent progress tracking",
      ],
      locale: "en_US",
    },
    navbar: {
      brand: "Mars IT School",
      register: "Book a trial",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      languages: "Language",
      theme: "Theme",
      lightMode: "Light",
      darkMode: "Mars mode",
    },
    navItems: [
      { href: "#about", label: "Why Mars" },
      { href: "#courses", label: "Courses" },
      { href: "#roadmap", label: "Roadmap" },
      { href: "#branches", label: "Branches" },
      { href: "#faq", label: "FAQ" },
    ],
    hero: {
      badge: "Mars-themed IT school for ages 9-17",
      title: "Launch your child's first technology mission",
      accent: "with Mars IT",
      description:
        "Mars IT School turns curiosity into real skill through hands-on projects, transparent parent monitoring, mentor support, and convenient branches across Tashkent inside one ecosystem.",
      primaryCta: "Book a free diagnostics session",
      secondaryCta: "Talk by phone",
      trustItems: [
        "Parent-friendly progress reports and monthly insights",
        "Modern classes with laptops, mentors, and a learning platform",
        "A bright Mars atmosphere that children genuinely enjoy",
      ],
      metrics: [
        { value: "1000+", label: "students" },
        { value: "7", label: "branches in Tashkent" },
        { value: "4+ years", label: "experience" },
        { value: "95%", label: "parent recommendation rate" },
      ],
      orbitLabel: "What powers the new flagship landing",
      orbitItems: ["AI illustrations", "Campus navigator", "Parent trust UX"],
      imageAlt: "Mars-themed illustration with Uzbek family, students, and futuristic learning atmosphere",
    },
    about: {
      showcaseLabel: "Mars ecosystem",
      showcaseItems: [
        {
          ...sharedShowcase[0],
          alt: "Hands-on class at Mars IT",
          title: "Project-based learning sessions",
        },
        {
          ...sharedShowcase[1],
          alt: "Collaborative classroom atmosphere at Mars IT",
          title: "Friendly and structured learning environment",
        },
      ],
      eyebrow: "Why Mars?",
      title: "A learning environment parents trust and children enjoy returning to",
      description:
        "At Mars IT, learning does not stop at writing code. Children keep their motivation, teacher communication stays active, and parents see clear monthly progress with numbers and guidance.",
      bullets: [
        "Each student gets an age-appropriate route matched to interest and level.",
        "Practical assignments keep momentum high and make progress easier to feel.",
        "Through the Space platform, parents can track homework, attendance, and growth.",
      ],
      facts: [
        { value: "12", label: "lessons per month" },
        { value: "2 mentors", label: "main teacher and assistant" },
        { value: "1 platform", label: "for both parent and child" },
      ],
      cta: "Choose the right track",
    },
    features: {
      eyebrow: "Advantages",
      title: "Trust signals that genuinely improve conversion",
      description:
        "The upgraded landing combines a premium visual style with the exact proof points parents need before they decide to contact the school.",
      items: [
        {
          icon: "gamepad",
          title: "Gamified learning",
          description: "Complex topics become engaging missions, mini-games, and practical exercises.",
        },
        {
          icon: "users",
          title: "Strong mentors",
          description: "Classes are led by active developers and methodologists with a structured approach.",
        },
        {
          icon: "laptop",
          title: "Ready-to-learn environment",
          description: "Laptops, internet, materials, and the digital platform are already prepared.",
        },
        {
          icon: "dashboard",
          title: "Parent dashboard",
          description: "Parents can review attendance, homework, and overall progress after classes.",
        },
        {
          icon: "check",
          title: "Outcome-focused",
          description: "Each module ends with a project, guidance, and a clear next learning step.",
        },
        {
          icon: "calendar",
          title: "Year-round rhythm",
          description: "Learning momentum stays consistent even during school breaks and holiday periods.",
        },
      ],
    },
    courses: {
      eyebrow: "Courses",
      title: "Pick the Mars track that fits your child's interests",
      description:
        "There are tracks both for children just discovering tech and for teenagers already thinking about a future IT profession.",
      price: "1,090,000 UZS / month",
      priceNote: "12 lessons and platform included",
      register: "Apply to a course",
      items: [
        {
          ...sharedCourseStyle[0],
          title: "Front-End",
          description: "HTML, CSS, JavaScript, and React to turn ideas into polished interfaces.",
          level: "Beginner",
          age: "10-17 years",
        },
        {
          ...sharedCourseStyle[1],
          title: "Back-End",
          description: "Node.js, APIs, databases, and server logic for strong technical foundations.",
          level: "Intermediate",
          age: "13-17 years",
        },
        {
          ...sharedCourseStyle[2],
          title: "Game Dev",
          description: "Scratch, Python, and game logic as a fun gateway into programming.",
          level: "Beginner",
          age: "9-14 years",
        },
        {
          ...sharedCourseStyle[3],
          title: "Mobile Dev",
          description: "Mobile app structure, UX thinking, and hands-on prototype building.",
          level: "Intermediate",
          age: "13-17 years",
        },
      ],
      includedTitle: "Included in the fee",
      includedItems: [
        "12 lessons and practical workshops",
        "Space platform with parent monitoring",
        "Laptop access and coworking zone",
        "Assistant mentor and monthly reports",
        "Weekend events and mini activities",
        "Certificate and next-step recommendation",
      ],
    },
    roadmap: {
      eyebrow: "Student journey",
      title: "A clear roadmap from curiosity to future career direction",
      description:
        "The redesigned landing shows parents exactly how a child progresses through the program, which makes the experience feel more transparent and premium.",
      steps: [
        {
          stage: "01",
          title: "Diagnostics and interest matching",
          description: "A free test and short consultation help us recommend the right learning track.",
        },
        {
          stage: "02",
          title: "Foundations and learning discipline",
          description: "The first weeks establish fundamentals, rhythm, and a habit of practical work.",
        },
        {
          stage: "03",
          title: "Portfolio-ready projects",
          description: "Students begin building visible outcomes they can proudly show to parents and peers.",
        },
        {
          stage: "04",
          title: "Next specialization route",
          description: "By the end of the course, each student gets guidance on the strongest next direction.",
        },
      ],
    },
    platform: {
      eyebrow: "Platform and control",
      title: "4 tools that connect students and parents in one ecosystem",
      description:
        "Mars IT keeps progress moving beyond the classroom through homework visibility, reports, mentor support, and a structured personal plan.",
      helper: "One clear system for tracking progress, asking questions, and staying aligned",
      items: [
        {
          ...sharedPlatformItems[0],
          title: "Space platform",
          description: "Homework, coins, materials, and performance indicators live inside one account.",
          badge: "Student + Parent UI",
        },
        {
          ...sharedPlatformItems[1],
          title: "Second teacher",
          description: "An extra mentor supports missed lessons, homework questions, and difficult topics.",
          badge: "Support layer",
        },
        {
          ...sharedPlatformItems[2],
          title: "Personal growth plan",
          description: "Every month we outline where the student is heading and what should be strengthened next.",
          badge: "Updated monthly",
        },
        {
          ...sharedPlatformItems[3],
          title: "Monthly report",
          description: "Parents receive a readable report on growth, motivation, and learning discipline.",
          badge: "Trust block",
        },
      ],
    },
    projects: {
      eyebrow: "Student portfolio",
      title: "Each track connects to a visible real-world mini project",
      description:
        "Showing project outcomes instead of only course descriptions makes the value more concrete for parents and more exciting for students.",
      illustrationAlt: "Illustration of students working on projects inside a Mars-inspired tech lab",
      items: [
        {
          title: "Mars Explorer Game",
          track: "Game Dev",
          age: "9-14 years",
          description: "A Scratch game with characters, planets, and missions designed by the student.",
        },
        {
          title: "Parent Progress Dashboard",
          track: "Front-End",
          age: "12-17 years",
          description: "A modern web dashboard with charts, cards, and progress indicators.",
        },
        {
          title: "Branch Booking API",
          track: "Back-End",
          age: "13-17 years",
          description: "A mini service for forms, branch selection, and lead flow logic.",
        },
      ],
      cta: "Start the portfolio path",
    },
    campus: {
      eyebrow: "Campus navigator",
      title: "Branches, atmosphere, and a future 3D tour concept inside one section",
      description:
        "This upgraded block helps parents choose the right branch faster, feel the environment, and trust the brand before they even speak to a manager.",
      tourBadge: "New experience",
      tourTitle: "Interactive campus preview",
      tourDescription:
        "Branch cards, a visual map concept, and a future-ready 3D tour idea make the landing feel like a true flagship experience.",
      illustrationAlt: "Mars-themed campus navigator illustration",
      stats: [
        { value: "7", label: "active branches" },
        { value: "360°", label: "future-ready virtual tour concept" },
        { value: "1 day", label: "average follow-up speed" },
      ],
      highlights: [
        "Convenient branch selection across Tashkent",
        "Bright, safe, and modern classrooms",
        "Dedicated CTA and address block for each branch",
      ],
      register: "Apply to this branch",
      branches: [
        {
          ...sharedBranches[0],
          id: "01",
          name: "Tinchlik",
          address: "Beruniy Street 35A, near Tinchlik metro, next to Bursa restaurant.",
        },
        {
          ...sharedBranches[1],
          id: "02",
          name: "Yunusobod",
          address: "Yangishahar 10, Yunusobod district, near Mega Planet.",
        },
        {
          ...sharedBranches[2],
          id: "03",
          name: "Chilonzor",
          address: "8th quarter, house 2, Chilonzor district, near Rayxon national cuisine.",
        },
        {
          ...sharedBranches[3],
          id: "04",
          name: "Mirzo-Ulugbek",
          address: "Buyuk Ipak Yoli 152/1, Soul cafe, 4th floor.",
        },
        {
          ...sharedBranches[4],
          id: "05",
          name: "Sergeli",
          address: "Sugdiyona neighborhood, opposite Besh Qozon.",
        },
        {
          ...sharedBranches[5],
          id: "06",
          name: "Mirobod",
          address: "Taras Shevchenko Street 24/1, near Oybek metro.",
        },
        {
          ...sharedBranches[6],
          id: "07",
          name: "Minor",
          address: "Kiyev residential area 3A, near Minor mosque.",
        },
      ],
    },
    team: {
      eyebrow: "Team",
      title: "Founders and mentors behind the flagship learning experience",
      description:
        "To strengthen trust, the landing keeps a strong human layer: founders and instructors remain a visible part of the brand story.",
      founders: [
        { ...sharedFounders[0], role: "Founder & CEO" },
        { ...sharedFounders[1], role: "Founder & COO" },
        { ...sharedFounders[2], role: "Founder & CTO" },
      ],
      teachersEyebrow: "Mentors",
      teachersTitle: "Lessons are led by professional mentors and active developers",
      teachers: [
        { ...sharedTeachers[0], role: "Front-End developer" },
        { ...sharedTeachers[1], role: "Front-End developer" },
        { ...sharedTeachers[2], role: "Back-End developer" },
        { ...sharedTeachers[3], role: "Back-End developer" },
      ],
    },
    testimonials: {
      eyebrow: "Trust and testimonials",
      title: "What do parents value most?",
      description:
        "Before the final CTA, the page combines emotional reassurance with measurable proof to support stronger conversion.",
      roleLabel: "Mars IT parent",
      stats: [
        { value: "95%", label: "would recommend us" },
        { value: "24/7", label: "Telegram communication" },
        { value: "Monthly", label: "progress reporting" },
      ],
      items: [
        {
          name: "Munisa Fayzullayeva",
          quote: "My child is not only attending classes now, but also trying to build things independently at home and talk about new ideas.",
          result: "Curiosity turned into visible output",
        },
        {
          name: "Nazir Rixsiboev",
          quote: "My grandson became much more confident. The computer is no longer just for games, it became a tool for creation.",
          result: "Motivation and discipline both improved",
        },
        {
          name: "Dilafruz Maksumova",
          quote: "What mattered most to me as a parent was transparency: I can see progress and quickly reach the teacher when needed.",
          result: "The platform and feedback built trust",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Clear answers to common parent questions",
      description: "Useful SEO text content that also helps parents quickly find the information they need.",
      items: [
        {
          question: "How much do Mars IT courses cost?",
          answer:
            "The standard package costs 1,090,000 UZS per month and includes 12 lessons, the learning platform, coworking access, mentor support, and laptop use during classes.",
        },
        {
          question: "What if my child does not have a personal laptop?",
          answer: "That is not a problem. A laptop is provided by the center during lessons.",
        },
        {
          question: "How can parents track their child's progress?",
          answer:
            "Through the Space platform and monthly reports, parents can view homework, attendance, progress, and teacher recommendations.",
        },
        {
          question: "Which branches are available in Tashkent?",
          answer:
            "Current branches include Tinchlik, Yunusobod, Chilonzor, Mirzo-Ulugbek, Sergeli, Mirobod, and Minor.",
        },
        {
          question: "Can we find the right track before enrolling?",
          answer:
            "Yes. A free diagnostics session and short consultation help us recommend the most suitable track for the child.",
        },
      ],
    },
    cta: {
      eyebrow: "Free diagnostics",
      title: "We will help you choose the right IT direction for your child",
      description:
        "The form is short, mobile-friendly, and optimized for smooth conversion. Once submitted, the Mars IT team will contact you soon.",
      benefits: [
        "Recommendation for the right track and nearest branch",
        "A quick explanation of the parent monitoring system",
        "Fast registration for a free lesson or diagnostics test",
      ],
      formEyebrow: "Lead form",
      formTitle: "Leave your contact details",
      formDescription: "A name and phone number are enough. The rest is captured automatically.",
      nameLabel: "Your name",
      namePlaceholder: "Your name",
      phoneLabel: "Your phone number",
      phonePlaceholder: "+998 90 123 45 67",
      submit: "Submit",
      submitting: "Submitting...",
      extraContact: "Extra contact",
      telegramAsk: "Ask via Telegram",
      success: "Your request has been sent. We will contact you soon.",
      error: "Something went wrong. Please try again.",
      validation: {
        name: "Please enter your name.",
        phoneMissing: "Please enter your phone number.",
        phoneInvalid: "Please enter a valid phone number.",
      },
    },
    footer: {
      description:
        "A modern IT school in Tashkent with a Mars atmosphere, strong visuals, conversion-focused content, and a parent-friendly system.",
      linksTitle: "Sections",
      contactTitle: "Contact",
      trustTitle: "Why parents trust us",
      location: "Tashkent, Uzbekistan",
      trustItems: [
        "Free diagnostics, a trial lesson, and fast consultation are available.",
        "Branches, platform, and mentors work together as one ecosystem.",
        "Parents get a dedicated communication channel and regular reporting.",
      ],
      copyright: "All rights reserved.",
      quickCta: "Apply now",
      courseLine: "Modern coding courses for children",
    },
  },
};
