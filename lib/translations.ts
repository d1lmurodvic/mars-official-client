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
  };
  navItems: Array<{ href: string; label: string }>;
  hero: {
    ageBadge: string;
    titleLines: [string, string, string];
    description: string;
    primaryCta: string;
    freeTest: string;
    cardEyebrow: string;
    cardTitle: string;
    cardDescription: string;
    stats: Array<{ value: string; label: string }>;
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
    cta: string;
  };
  features: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{
      icon: "gamepad" | "users" | "laptop" | "dashboard" | "check" | "calendar";
      title: string;
      description: string;
    }>;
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
      visual: "screen" | "portrait" | "icon";
      frameClassName: string;
      imageClassName: string;
    }>;
    helper: string;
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
      icon: "globe" | "server" | "gamepad" | "sparkles";
    }>;
    includedTitle: string;
    includedItems: string[];
  };
  team: {
    eyebrow: string;
    title: string;
    description: string;
    founders: Array<{
      name: string;
      role: string;
      image: string;
      imageClassName: string;
    }>;
    teachersEyebrow: string;
    teacherTitles: {
      uz: string;
      ru: string;
      en: string;
    };
    teachers: Array<{
      name: string;
      role: string;
      image: string;
      imageClassName: string;
    }>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    description: string;
    roleLabel: string;
    items: Array<{
      name: string;
      quote: string;
    }>;
  };
  branches: {
    eyebrow: string;
    title: string;
    description: string;
    register: string;
    items: Array<{
      id: string;
      name: string;
      address: string;
      image: string;
      imageClassName: string;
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
    courseLine?: string;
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
      "bg-[linear-gradient(180deg,_#f8fbff_0%,_#e0f2fe_100%)] ring-1 ring-white/70 shadow-[0_30px_90px_-60px_rgba(37,99,235,0.55)]",
    imageClassName: "object-contain p-5 sm:p-7",
  },
  {
    image: IMAGES.secondTeacher,
    visual: "portrait" as const,
    frameClassName:
      "bg-[linear-gradient(180deg,_#eef6ff_0%,_#dbeafe_100%)] ring-1 ring-white/70 shadow-[0_30px_90px_-60px_rgba(59,130,246,0.55)]",
    imageClassName: "object-contain object-bottom p-6 sm:p-8",
  },
  {
    image: IMAGES.personalPlan,
    visual: "icon" as const,
    frameClassName:
      "bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.25),_transparent_42%),linear-gradient(180deg,_#ffffff_0%,_#eff6ff_100%)] ring-1 ring-blue-100 shadow-[0_30px_90px_-60px_rgba(37,99,235,0.4)]",
    imageClassName: "object-contain p-12 sm:p-16",
  },
  {
    image: IMAGES.monthlyReport,
    visual: "icon" as const,
    frameClassName:
      "bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_40%),linear-gradient(180deg,_#ffffff_0%,_#f0f9ff_100%)] ring-1 ring-sky-100 shadow-[0_30px_90px_-60px_rgba(14,165,233,0.38)]",
    imageClassName: "object-contain p-12 sm:p-16",
  },
] as const;

const sharedCourses = [
  {
    accent: "from-blue-600 to-sky-500",
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    icon: "globe" as const,
  },
  {
    accent: "from-cyan-600 to-teal-500",
    badge: "bg-cyan-50 text-cyan-700 ring-cyan-200",
    icon: "server" as const,
  },
  {
    accent: "from-emerald-600 to-lime-500",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    icon: "gamepad" as const,
  },
  {
    accent: "from-orange-500 to-amber-400",
    badge: "bg-orange-50 text-orange-700 ring-orange-200",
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
      title: "Mars IT School | Bolalar uchun dasturlash kurslari Toshkentda",
      description:
        "9 yoshdan 17 yoshgacha bolalar uchun zamonaviy dasturlash kurslari. Toshkent bo'ylab 7 ta filial va bepul proforientatsion test.",
      keywords: [
        "Mars IT",
        "Mars IT School",
        "dasturlash kurslari",
        "bolalar uchun IT",
        "Toshkent",
        "coding for kids",
      ],
      locale: "uz_UZ",
    },
    navbar: {
      brand: "Mars IT School",
      register: "Ro'yxatdan o'tish",
      menuOpen: "Menyuni ochish",
      menuClose: "Menyuni yopish",
      languages: "Til",
    },
    navItems: [
      { href: "#about", label: "Biz haqimizda" },
      { href: "#courses", label: "Kurslar" },
      { href: "#team", label: "Jamoa" },
      { href: "#branches", label: "Filiallar" },
      { href: "#faq", label: "Savol-javob" },
    ],
    hero: {
      ageBadge: "9 yoshdan 17 yoshgacha",
      titleLines: ["Farzandingizni", "IT mutaxassisi", "sifatida tayyorlang"],
      description:
        "Bolalar uchun zamonaviy dasturlash kurslari. O'yin orqali o'rganish, real loyihalar, ota-onalar nazorati va professional o'qituvchilar bitta ekotizimda.",
      primaryCta: "Bepul darsga yoziling",
      freeTest: "Proforientatsion test bepul",
      cardEyebrow: "Nega biz",
      cardTitle: "1000+ o'quvchi va 7 ta filial",
      cardDescription:
        "Dars sifati, nazorat tizimi va kuchli jamoa tufayli ota-onalar bizni tanlaydi.",
      stats: [
        { value: "4+ yil", label: "tajriba" },
        { value: "7 ta", label: "filial" },
        { value: "1000+", label: "o'quvchi" },
        { value: "95%", label: "mamnunlik" },
      ],
      imageAlt: "Mars IT School asosiy qahramon rasmi",
    },
    about: {
      showcaseLabel: "Kim uchun",
      showcaseItems: [
        {
          ...sharedShowcase[0],
          alt: "Mars ITdagi amaliy mashg'ulot jarayoni",
          title: "Amaliy loyiha darslari",
        },
        {
          ...sharedShowcase[1],
          alt: "Mars ITdagi jamoaviy dars muhiti",
          title: "Jamoaviy va qiziqarli darslar",
        },
      ],
      eyebrow: "Kim uchun?",
      title: "Mars ITda o'qish kimlar uchun?",
      description:
        "Darslar 9 yoshdan 17 yoshgacha bo'lgan bolalar uchun mo'ljallangan. Ayniqsa kompyuterga qiziqadigan, o'yinlardan ilhom oladigan va kelajak kasbini erta topmoqchi bo'lgan o'quvchilar uchun juda mos.",
      bullets: [
        "Qiziqishni bilimga aylantiradigan amaliy darslar.",
        "Boshlang'ich va o'rta darajadagi yo'nalishlar.",
        "Yoshga mos metodika va muntazam nazorat.",
      ],
      cta: "Sinov darsiga yozilish",
    },
    features: {
      eyebrow: "Afzalliklar",
      title: "Nima uchun Mars IT?",
      description:
        "Kursning kuchli tomoni faqat dars emas, balki natijaga olib boradigan to'liq o'quv muhiti ekanida.",
      items: [
        {
          icon: "gamepad",
          title: "O'yin orqali o'rganish",
          description:
            "Dasturlashni bolalar uchun qiziqarli va tushunarli amaliy jarayonga aylantiramiz.",
        },
        {
          icon: "users",
          title: "Tajribali ustozlar",
          description: "Darslarni kamida 5 yillik tajribaga ega amaldagi mutaxassislar olib boradi.",
        },
        {
          icon: "laptop",
          title: "Noutbuk taqdim etiladi",
          description: "O'quvchida shaxsiy noutbuk bo'lmasa ham darsni boshlash mumkin.",
        },
        {
          icon: "dashboard",
          title: "Ota-onalar nazorati",
          description: "Bolangizning uy vazifalari, coin'lari va davomati bitta joyda ko'rinadi.",
        },
        {
          icon: "check",
          title: "Sertifikat",
          description: "Kursni muvaffaqiyatli yakunlagan o'quvchilarga rasmiy sertifikat beriladi.",
        },
        {
          icon: "calendar",
          title: "Yil davomida darslar",
          description: "Mashg'ulotlar yozda ham, qishda ham davom etadi va ritm yo'qolmaydi.",
        },
      ],
    },
    platform: {
      eyebrow: "Texnologiyalar",
      title: "4 ta kuchli vosita bilan nazorat",
      description:
        "O'quvchi va ota-onalar uchun alohida qulaylik yaratadigan vositalar dars sifatini yanada barqaror qiladi.",
      helper: "Ota-onalar va o'quvchi uchun tushunarli nazorat tizimi",
      items: [
        {
          ...sharedPlatformItems[0],
          title: "Onlayn platforma",
          description:
            "Space platformasida uy vazifalari, coin'lar, dars materiallari va o'zlashtirish ko'rsatkichlari jamlangan.",
          badge: "Space platformasi",
        },
        {
          ...sharedPlatformItems[1],
          title: "Ikkinchi o'qituvchi",
          description:
            "Uy vazifasi, tushunilmagan mavzu yoki qoldirilgan darslarda yordam beradigan qo'shimcha mentor mavjud.",
          badge: "Doimiy yordam",
        },
        {
          ...sharedPlatformItems[2],
          title: "Shaxsiy reja",
          description:
            "Har oy o'quvchining natijasi va keyingi bosqichi bo'yicha individual rivojlanish rejasi tuziladi.",
          badge: "Har oy yangilanadi",
        },
        {
          ...sharedPlatformItems[3],
          title: "Oylik hisobot",
          description:
            "Ota-onalar farzandining o'sishi, kuchli tomoni va ishlash kerak bo'lgan nuqtalari haqida hisobot oladi.",
          badge: "Ota-onalar uchun",
        },
      ],
    },
    courses: {
      eyebrow: "Kurslar",
      title: "Yo'nalishlarimiz",
      description: "O'quvchi yoshiga, qiziqishiga va tayyorgarlik darajasiga mos kursni tanlash mumkin.",
      price: "1 090 000 so'm / oy",
      priceNote: "12 ta dars ichida",
      register: "Yozilish",
      items: [
        {
          ...sharedCourses[0],
          title: "Front-End",
          description: "HTML, CSS, JavaScript va React asoslari.",
          level: "Boshlang'ich",
          age: "10-17 yosh",
        },
        {
          ...sharedCourses[1],
          title: "Back-End",
          description: "Node.js, API, ma'lumotlar bazasi va server mantig'i.",
          level: "O'rta daraja",
          age: "13-17 yosh",
        },
        {
          ...sharedCourses[2],
          title: "Game Dev",
          description: "Scratch, Python va o'yin logikasiga kirish.",
          level: "Boshlang'ich",
          age: "9-14 yosh",
        },
        {
          ...sharedCourses[3],
          title: "Mobile Dev",
          description: "Mobil ilovalar tuzilmasi va real loyiha asoslari.",
          level: "O'rta daraja",
          age: "13-17 yosh",
        },
      ],
      includedTitle: "Narxga nimalar kiradi?",
      includedItems: [
        "12 ta dars",
        "Onlayn platforma",
        "Bepul Wi-Fi",
        "Yordamchi o'qituvchi",
        "Yakshanba tadbirlari",
        "Dars vaqtida noutbuk",
      ],
    },
    team: {
      eyebrow: "Jamoa",
      title: "Asosiy founderlar",
      description: "Ta'lim sohasidagi tajribali tadbirkorlar va amaldagi developerlar bilan ishlaymiz.",
      founders: [
        { ...sharedFounders[0], role: "Asoschi va CEO" },
        { ...sharedFounders[1], role: "Asoschi va COO" },
        { ...sharedFounders[2], role: "Asoschi va CTO" },
      ],
      teachersEyebrow: "Ustozlar",
      teacherTitles: {
        uz: "Darslarni professional ustozlar o'tadi",
        ru: "Уроки проводят профессиональные преподаватели",
        en: "Lessons are taught by professional instructors",
      },
      teachers: [
        { ...sharedTeachers[0], role: "Front-End developer" },
        { ...sharedTeachers[1], role: "Front-End developer" },
        { ...sharedTeachers[2], role: "Back-End developer" },
        { ...sharedTeachers[3], role: "Back-End developer" },
      ],
    },
    testimonials: {
      eyebrow: "Fikrlar",
      title: "Ota-onalar nima deydi?",
      description: "Natija faqat kurs dasturida emas, balki o'quvchi qiziqishi va intizomida ham seziladi.",
      roleLabel: "Mars IT School ota-onasi",
      items: [
        {
          name: "Munisa Fayzullayeva",
          quote: "Kelajakda farzandim qaysi kasbni tanlamasin, IT'ni bilishi kerak deb o'ylayman.",
        },
        {
          name: "Nazir Rixsiboev",
          quote: "Bu davrda nabiramning qiziqishi oshdi va ko'proq bilim olishni boshladi.",
        },
        {
          name: "Baxrom Abduqayumov",
          quote: "Bu yerda bolalarga alohida e'tibor beriladi, shuning uchun farzandlarimni ishonib topshirdim.",
        },
        {
          name: "Dilafruz Maksumova",
          quote: "Farzandim olayotgan bilimlaridan mamnunman, o'qituvchilar ham juda yaxshi.",
        },
        {
          name: "Saodat Umarova",
          quote: "Birinchi darsning o'zidayoq farzandimga bu markaz yoqib qoldi va natijasi sezildi.",
        },
        {
          name: "Mohidil Soipova",
          quote: "O'g'lim Mars ITga kelgandan keyin dasturchi bo'lishni jiddiy xohlab qoldi.",
        },
      ],
    },
    branches: {
      eyebrow: "Filiallar",
      title: "Sizga yaqin filialni tanlang",
      description:
        "Toshkent bo'ylab joylashgan filiallarimiz orqali farzandingiz uchun qulay manzilni topishingiz mumkin.",
      register: "Filialga yozilish",
      items: [
        {
          ...sharedBranches[0],
          id: "1-filial",
          name: "Tinchlik filiali",
          address: 'Beruniy ko\'chasi 35A, Tinchlik metro bekati, "Bursa" restorani yonida.',
        },
        {
          ...sharedBranches[1],
          id: "2-filial",
          name: "Yunusobod filiali",
          address: 'Yunusobod tumani, Yangishahar 10, "Mega Planet" yaqinida.',
        },
        {
          ...sharedBranches[2],
          id: "3-filial",
          name: "Chilonzor filiali",
          address: 'Chilonzor tumani, 8-kvartal, 2-uy, "Rayxon" milliy taomlari yaqinida.',
        },
        {
          ...sharedBranches[3],
          id: "4-filial",
          name: "Mirzo-Ulug'bek",
          address: 'Buyuk Ipak yo\'li, 152/1, "Soul" cafe, 4-etaj.',
        },
        {
          ...sharedBranches[4],
          id: "5-filial",
          name: "Sergeli filiali",
          address: 'Sergeli tumani, Sug\'diyona mahallasi, "Besh Qozon" ro\'parasida.',
        },
        {
          ...sharedBranches[5],
          id: "6-filial",
          name: "Mirobod filiali",
          address: 'Taras Shevchenko ko\'chasi, 24/1, "Oybek" metro bekati yaqinida.',
        },
        {
          ...sharedBranches[6],
          id: "7-filial",
          name: "Minor filiali",
          address: 'Yunusobod tumani, Kiyev massivi, 3A, "Minor" masjidi yaqinida.',
        },
      ],
    },
    faq: {
      eyebrow: "Savol-javob",
      title: "Ko'p so'raladigan savollar",
      description: "Eng ko'p beriladigan savollarga qisqa va tushunarli javoblar.",
      items: [
        {
          question: "O'qish narxi qancha?",
          answer:
            "Kurs narxi oyiga 1 090 000 so'm. Narx ichiga 12 ta dars, onlayn platforma, coworking zona, yordamchi o'qituvchi va dars payti noutbuk kiradi.",
        },
        {
          question: "Darslar uchun nimalar kerak bo'ladi?",
          answer:
            "O'quvchiga noutbuk kerak bo'ladi, lekin markaz tomonidan ham taqdim etilishi mumkin. Birinchi darsda barcha kerakli dasturlar o'rnatib beriladi.",
        },
        {
          question: "Farzandimning noutbuki bo'lmasa nima bo'ladi?",
          answer: "Muammo emas, dars vaqtida foydalanish uchun markazimiz noutbuk ajratadi.",
        },
        {
          question: "Darslar yozda ham davom etadimi?",
          answer: "Ha, Mars IT Schoolda darslar yil davomida to'xtamasdan olib boriladi.",
        },
        {
          question: "Bola qiziqishini yo'qotib qo'ymaydimi?",
          answer:
            "Yo'q, chunki biz darslarni amaliy topshiriqlar, o'yin elementlari va tez natija beradigan mashg'ulotlar bilan olib boramiz.",
        },
        {
          question: "Kurs yakunida sertifikat beriladimi?",
          answer: "Ha, kursni muvaffaqiyatli tugatgan o'quvchilarga sertifikat beriladi.",
        },
      ],
    },
    cta: {
      eyebrow: "Bepul test",
      title: "Farzandingizni IT dunyosiga olib kiring",
      description:
        "Proforientatsion test uchun ma'lumot qoldiring. Mutaxassislarimiz siz bilan bog'lanib, bolangiz uchun eng mos yo'nalishni tavsiya qiladi.",
      benefits: [
        "Boshlang'ichdan amaliy yo'nalishgacha to'liq yo'l xaritasi.",
        "Ota-ona uchun aniq va muntazam nazorat tizimi.",
        "Har oy tushunarli hisobot va shaxsiy tavsiyalar.",
      ],
      formEyebrow: "Ro'yxatdan o'tish",
      formTitle: "Tafsilotlaringizni qoldiring",
      formDescription:
        "Forma mobil ekranda ham qulay ishlashi uchun soddalashtirildi va to'liq kenglikda joylashtirildi.",
      nameLabel: "Ismingiz",
      namePlaceholder: "Ismingiz",
      phoneLabel: "Telefon raqamingiz",
      phonePlaceholder: "+998 90 123 45 67",
      submit: "Yozilish",
      submitting: "Yuborilmoqda...",
      extraContact: "Qo'shimcha aloqa",
      telegramAsk: "Telegram orqali savol bering",
      success: "So'rovingiz yuborildi. Tez orada siz bilan bog'lanamiz.",
      error: "Xatolik yuz berdi. Iltimos, qayta urinib ko'ring.",
      validation: {
        name: "Ismingizni kiriting.",
        phoneMissing: "Telefon raqamingizni kiriting.",
        phoneInvalid: "Telefon raqamini to'g'ri formatda kiriting.",
      },
    },
    footer: {
      description:
        "9 yoshdan 17 yoshgacha bo'lgan o'quvchilar uchun interaktiv, amaliy va natijaga yo'naltirilgan IT ta'lim muhiti.",
      linksTitle: "Havolalar",
      contactTitle: "Aloqa",
      trustTitle: "Ishonch",
      location: "Toshkent, O'zbekiston",
      trustItems: [
        "Sinov darsi va proforientatsion test mavjud.",
        "Ota-onalar uchun nazorat va hisobot tizimi bor.",
        "Telegram orqali tezkor savol-javob qilish mumkin.",
      ],
      copyright: "Barcha huquqlar himoyalangan.",
      quickCta: "Hoziroq yozilish"
    },
  },
  ru: {
    seo: {
      title: "Mars IT School | Курсы программирования для детей в Ташкенте",
      description:
        "Современные IT-курсы для детей от 9 до 17 лет. 7 филиалов по Ташкенту и бесплатный профориентационный тест.",
      keywords: [
        "Mars IT",
        "Mars IT School",
        "курсы программирования для детей",
        "IT для детей",
        "Ташкент",
        "coding for kids",
      ],
      locale: "ru_RU",
    },
    navbar: {
      brand: "Mars IT School",
      register: "Записаться",
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
      languages: "Язык",
    },
    navItems: [
      { href: "#about", label: "О нас" },
      { href: "#courses", label: "Курсы" },
      { href: "#team", label: "Команда" },
      { href: "#branches", label: "Филиалы" },
      { href: "#faq", label: "Вопросы" },
    ],
    hero: {
      ageBadge: "От 9 до 17 лет",
      titleLines: ["Подготовьте ребенка", "к IT-профессии", "уже сегодня"],
      description:
        "Современные курсы программирования для детей. Игровое обучение, реальные проекты, контроль для родителей и сильные преподаватели в одной экосистеме.",
      primaryCta: "Записаться на бесплатный урок",
      freeTest: "Профориентационный тест бесплатно",
      cardEyebrow: "Почему мы",
      cardTitle: "1000+ учеников и 7 филиалов",
      cardDescription: "Родители выбирают нас за качество обучения, систему контроля и сильную команду.",
      stats: [
        { value: "4+ года", label: "опыта" },
        { value: "7", label: "филиалов" },
        { value: "1000+", label: "учеников" },
        { value: "95%", label: "довольных родителей" },
      ],
      imageAlt: "Главное изображение Mars IT School",
    },
    about: {
      showcaseLabel: "Для кого",
      showcaseItems: [
        {
          ...sharedShowcase[0],
          alt: "Практическое занятие в Mars IT",
          title: "Практические проектные занятия",
        },
        {
          ...sharedShowcase[1],
          alt: "Командная атмосфера на уроках Mars IT",
          title: "Командные и интересные уроки",
        },
      ],
      eyebrow: "Для кого?",
      title: "Кому подходит обучение в Mars IT?",
      description:
        "Программа рассчитана на детей от 9 до 17 лет. Особенно подойдет тем, кто интересуется компьютерами, вдохновляется играми и хочет заранее найти профессию будущего.",
      bullets: [
        "Практические уроки, превращающие интерес в реальные навыки.",
        "Направления для начинающих и для среднего уровня.",
        "Возрастная методика и регулярный контроль прогресса.",
      ],
      cta: "Записаться на пробный урок",
    },
    features: {
      eyebrow: "Преимущества",
      title: "Почему именно Mars IT?",
      description:
        "Сильная сторона курса не только в уроках, но и в полноценной образовательной среде, которая приводит к результату.",
      items: [
        {
          icon: "gamepad",
          title: "Обучение через игру",
          description: "Мы превращаем программирование в интересный и понятный практический процесс для детей.",
        },
        {
          icon: "users",
          title: "Опытные преподаватели",
          description: "Занятия ведут действующие специалисты с опытом не менее 5 лет.",
        },
        {
          icon: "laptop",
          title: "Ноутбук предоставляется",
          description: "Даже если у ученика нет личного ноутбука, можно сразу начать обучение.",
        },
        {
          icon: "dashboard",
          title: "Контроль для родителей",
          description: "Домашние задания, коины и посещаемость ребенка видны в одном месте.",
        },
        {
          icon: "check",
          title: "Сертификат",
          description: "После успешного окончания курса ученики получают официальный сертификат.",
        },
        {
          icon: "calendar",
          title: "Занятия круглый год",
          description: "Обучение продолжается и летом, и зимой, без потери темпа.",
        },
      ],
    },
    platform: {
      eyebrow: "Технологии",
      title: "4 сильных инструмента контроля",
      description:
        "Инструменты для ученика и родителей делают качество обучения более стабильным и прозрачным.",
      helper: "Понятная система контроля для ученика и родителей",
      items: [
        {
          ...sharedPlatformItems[0],
          title: "Онлайн-платформа",
          description:
            "На платформе Space собраны домашние задания, коины, материалы уроков и показатели успеваемости.",
          badge: "Платформа Space",
        },
        {
          ...sharedPlatformItems[1],
          title: "Второй преподаватель",
          description:
            "Дополнительный ментор помогает с домашними заданиями, непонятыми темами и пропущенными уроками.",
          badge: "Постоянная поддержка",
        },
        {
          ...sharedPlatformItems[2],
          title: "Индивидуальный план",
          description:
            "Каждый месяц формируется персональный план развития ученика на основе его результатов.",
          badge: "Обновляется ежемесячно",
        },
        {
          ...sharedPlatformItems[3],
          title: "Ежемесячный отчет",
          description:
            "Родители получают понятный отчет о росте ребенка, его сильных сторонах и точках развития.",
          badge: "Для родителей",
        },
      ],
    },
    courses: {
      eyebrow: "Курсы",
      title: "Наши направления",
      description: "Можно подобрать курс под возраст, интересы и уровень подготовки ученика.",
      price: "1 090 000 сум / месяц",
      priceNote: "включает 12 занятий",
      register: "Записаться",
      items: [
        {
          ...sharedCourses[0],
          title: "Front-End",
          description: "Основы HTML, CSS, JavaScript и React.",
          level: "Начальный",
          age: "10-17 лет",
        },
        {
          ...sharedCourses[1],
          title: "Back-End",
          description: "Node.js, API, базы данных и серверная логика.",
          level: "Средний",
          age: "13-17 лет",
        },
        {
          ...sharedCourses[2],
          title: "Game Dev",
          description: "Введение в Scratch, Python и игровую логику.",
          level: "Начальный",
          age: "9-14 лет",
        },
        {
          ...sharedCourses[3],
          title: "Mobile Dev",
          description: "Структура мобильных приложений и основы реальных проектов.",
          level: "Средний",
          age: "13-17 лет",
        },
      ],
      includedTitle: "Что входит в стоимость?",
      includedItems: [
        "12 занятий",
        "Онлайн-платформа",
        "Бесплатный Wi-Fi",
        "Помощник преподавателя",
        "Воскресные мероприятия",
        "Ноутбук на занятиях",
      ],
    },
    team: {
      eyebrow: "Команда",
      title: "Основатели",
      description: "Мы работаем с опытными предпринимателями в образовании и действующими разработчиками.",
      founders: [
        { ...sharedFounders[0], role: "Основатель и CEO" },
        { ...sharedFounders[1], role: "Основатель и COO" },
        { ...sharedFounders[2], role: "Основатель и CTO" },
      ],
      teachersEyebrow: "Преподаватели",
      teacherTitles: {
        uz: "Darslarni professional ustozlar o'tadi",
        ru: "Уроки проводят профессиональные преподаватели",
        en: "Lessons are taught by professional instructors",
      },
      teachers: [
        { ...sharedTeachers[0], role: "Front-End разработчик" },
        { ...sharedTeachers[1], role: "Front-End разработчик" },
        { ...sharedTeachers[2], role: "Back-End разработчик" },
        { ...sharedTeachers[3], role: "Back-End разработчик" },
      ],
    },
    testimonials: {
      eyebrow: "Отзывы",
      title: "Что говорят родители?",
      description: "Результат заметен не только в программе курса, но и в интересе и дисциплине ребенка.",
      roleLabel: "Родитель ученика Mars IT School",
      items: [
        {
          name: "Munisa Fayzullayeva",
          quote: "Какую бы профессию мой ребенок ни выбрал в будущем, я считаю, что IT он должен знать обязательно.",
        },
        {
          name: "Nazir Rixsiboev",
          quote: "За это время интерес моего внука заметно вырос, и он начал стремиться к новым знаниям.",
        },
        {
          name: "Baxrom Abduqayumov",
          quote: "Здесь детям уделяют особое внимание, поэтому я спокойно доверил сюда своих детей.",
        },
        {
          name: "Dilafruz Maksumova",
          quote: "Я довольна тем, какие знания получает мой ребенок, и преподаватели здесь действительно сильные.",
        },
        {
          name: "Saodat Umarova",
          quote: "Уже после первого занятия центр понравился моему ребенку, и результат стал заметен довольно быстро.",
        },
        {
          name: "Mohidil Soipova",
          quote: "После прихода в Mars IT мой сын всерьез захотел стать программистом.",
        },
      ],
    },
    branches: {
      eyebrow: "Филиалы",
      title: "Выберите ближайший филиал",
      description: "Наши филиалы по всему Ташкенту помогут выбрать удобную локацию для вашего ребенка.",
      register: "Записаться в филиал",
      items: [
        {
          ...sharedBranches[0],
          id: "1 филиал",
          name: "Тинчлик",
          address: 'Улица Беруний 35A, у метро "Тинчлик", рядом с рестораном "Bursa".',
        },
        {
          ...sharedBranches[1],
          id: "2 филиал",
          name: "Юнусабад",
          address: 'Юнусабадский район, Янгишахар 10, рядом с "Mega Planet".',
        },
        {
          ...sharedBranches[2],
          id: "3 филиал",
          name: "Чиланзар",
          address: 'Чиланзар, 8 квартал, дом 2, рядом с кафе национальной кухни "Rayxon".',
        },
        {
          ...sharedBranches[3],
          id: "4 филиал",
          name: "Мирзо-Улугбек",
          address: 'Буюк Ипак Йули, 152/1, кафе "Soul", 4 этаж.',
        },
        {
          ...sharedBranches[4],
          id: "5 филиал",
          name: "Сергели",
          address: 'Сергели, махалля Сугдиёна, напротив "Besh Qozon".',
        },
        {
          ...sharedBranches[5],
          id: "6 филиал",
          name: "Мирабад",
          address: 'Улица Тараса Шевченко, 24/1, рядом со станцией метро "Oybek".',
        },
        {
          ...sharedBranches[6],
          id: "7 филиал",
          name: "Минор",
          address: 'Юнусабадский район, массив Киев, 3A, рядом с мечетью "Minor".',
        },
      ],
    },
    faq: {
      eyebrow: "Вопросы и ответы",
      title: "Часто задаваемые вопросы",
      description: "Короткие и понятные ответы на самые популярные вопросы.",
      items: [
        {
          question: "Сколько стоит обучение?",
          answer:
            "Стоимость курса составляет 1 090 000 сум в месяц. В цену входят 12 занятий, онлайн-платформа, coworking-зона, помощник преподавателя и ноутбук на время урока.",
        },
        {
          question: "Что нужно для занятий?",
          answer:
            "Ученику нужен ноутбук, но при необходимости его предоставляет центр. На первом занятии мы поможем установить все нужные программы.",
        },
        {
          question: "Что делать, если у ребенка нет ноутбука?",
          answer: "Это не проблема: на время занятий наш центр предоставляет ноутбук.",
        },
        {
          question: "Занятия идут и летом?",
          answer: "Да, в Mars IT School обучение продолжается круглый год без перерывов.",
        },
        {
          question: "Ребенок не потеряет интерес?",
          answer:
            "Нет, потому что мы строим занятия вокруг практических заданий, игровых элементов и быстрых ощутимых результатов.",
        },
        {
          question: "Выдается ли сертификат после курса?",
          answer: "Да, после успешного окончания курса ученики получают сертификат.",
        },
      ],
    },
    cta: {
      eyebrow: "Бесплатный тест",
      title: "Откройте ребенку путь в IT",
      description:
        "Оставьте данные для профориентационного теста. Наши специалисты свяжутся с вами и подскажут наиболее подходящее направление для ребенка.",
      benefits: [
        "Полная дорожная карта: от базового уровня до практического направления.",
        "Понятная и регулярная система контроля для родителей.",
        "Ежемесячные отчеты и персональные рекомендации.",
      ],
      formEyebrow: "Запись",
      formTitle: "Оставьте свои данные",
      formDescription: "Форма оптимизирована для мобильных экранов и удобно работает на полной ширине.",
      nameLabel: "Ваше имя",
      namePlaceholder: "Ваше имя",
      phoneLabel: "Ваш номер телефона",
      phonePlaceholder: "+998 90 123 45 67",
      submit: "Отправить",
      submitting: "Отправляем...",
      extraContact: "Дополнительная связь",
      telegramAsk: "Задать вопрос в Telegram",
      success: "Заявка отправлена. Мы свяжемся с вами в ближайшее время.",
      error: "Произошла ошибка. Пожалуйста, попробуйте еще раз.",
      validation: {
        name: "Введите ваше имя.",
        phoneMissing: "Введите номер телефона.",
        phoneInvalid: "Введите номер телефона в корректном формате.",
      },
    },
    footer: {
      description:
        "Интерактивная, практическая и ориентированная на результат IT-среда для учеников от 9 до 17 лет.",
      linksTitle: "Ссылки",
      contactTitle: "Контакты",
      trustTitle: "Надежность",
      location: "Ташкент, Узбекистан",
      trustItems: [
        "Есть пробный урок и профориентационный тест.",
        "Для родителей доступна система контроля и отчетов.",
        "Можно быстро получить ответ через Telegram.",
      ],
      copyright: "Все права защищены.",
      quickCta: "Записаться сейчас",
    },
  },
  en: {
    seo: {
      title: "Mars IT School | Coding Courses for Kids in Tashkent",
      description:
        "Modern IT courses for children aged 9 to 17. 7 branches across Tashkent and a free career-orientation test.",
      keywords: [
        "Mars IT",
        "Mars IT School",
        "coding courses for kids",
        "IT for children",
        "Tashkent",
        "kids programming school",
      ],
      locale: "en_US",
    },
    navbar: {
      brand: "Mars IT School",
      register: "Apply now",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      languages: "Language",
    },
    navItems: [
      { href: "#about", label: "About" },
      { href: "#courses", label: "Courses" },
      { href: "#team", label: "Team" },
      { href: "#branches", label: "Branches" },
      { href: "#faq", label: "FAQ" },
    ],
    hero: {
      ageBadge: "Ages 9 to 17",
      titleLines: ["Prepare your child", "for an IT career", "from an early age"],
      description:
        "Modern coding courses for kids. Game-based learning, real projects, parent monitoring, and professional teachers inside one ecosystem.",
      primaryCta: "Book a free lesson",
      freeTest: "Free career-orientation test",
      cardEyebrow: "Why us",
      cardTitle: "1000+ students and 7 branches",
      cardDescription: "Parents choose us for teaching quality, transparent monitoring, and a strong team.",
      stats: [
        { value: "4+ years", label: "experience" },
        { value: "7", label: "branches" },
        { value: "1000+", label: "students" },
        { value: "95%", label: "satisfaction" },
      ],
      imageAlt: "Main hero visual of Mars IT School",
    },
    about: {
      showcaseLabel: "Who is it for",
      showcaseItems: [
        {
          ...sharedShowcase[0],
          alt: "Hands-on lesson at Mars IT",
          title: "Hands-on project classes",
        },
        {
          ...sharedShowcase[1],
          alt: "Collaborative classroom atmosphere at Mars IT",
          title: "Collaborative and engaging lessons",
        },
      ],
      eyebrow: "Who is it for?",
      title: "Who should study at Mars IT?",
      description:
        "The program is designed for children aged 9 to 17. It is especially suitable for students who are curious about computers, inspired by games, and eager to discover a future profession early.",
      bullets: [
        "Practical classes that turn curiosity into real skills.",
        "Tracks for beginners as well as intermediate learners.",
        "Age-appropriate methodology with regular progress tracking.",
      ],
      cta: "Join a trial lesson",
    },
    features: {
      eyebrow: "Advantages",
      title: "Why Mars IT?",
      description:
        "The strength of the program is not only the lessons themselves, but the full learning environment that drives measurable progress.",
      items: [
        {
          icon: "gamepad",
          title: "Learning through play",
          description: "We turn coding into an engaging and easy-to-understand practical process for children.",
        },
        {
          icon: "users",
          title: "Experienced teachers",
          description: "Classes are taught by active specialists with at least five years of experience.",
        },
        {
          icon: "laptop",
          title: "Laptop provided",
          description: "Students can start even if they do not have a personal laptop.",
        },
        {
          icon: "dashboard",
          title: "Parent monitoring",
          description: "Homework, coins, and attendance are visible in one place for parents.",
        },
        {
          icon: "check",
          title: "Certificate",
          description: "Students receive an official certificate after successfully completing the course.",
        },
        {
          icon: "calendar",
          title: "Classes all year round",
          description: "Learning continues in both summer and winter without losing momentum.",
        },
      ],
    },
    platform: {
      eyebrow: "Technology",
      title: "4 strong tools for learning control",
      description:
        "Dedicated tools for students and parents make the learning experience more transparent and consistent.",
      helper: "A clear monitoring system for both students and parents",
      items: [
        {
          ...sharedPlatformItems[0],
          title: "Online platform",
          description:
            "The Space platform brings together homework, coins, lesson materials, and learning progress in one place.",
          badge: "Space platform",
        },
        {
          ...sharedPlatformItems[1],
          title: "Second teacher",
          description: "An additional mentor helps with homework, unclear topics, and missed lessons.",
          badge: "Ongoing support",
        },
        {
          ...sharedPlatformItems[2],
          title: "Personal plan",
          description:
            "Each month, an individual development plan is created based on the student's results and next stage.",
          badge: "Updated monthly",
        },
        {
          ...sharedPlatformItems[3],
          title: "Monthly report",
          description:
            "Parents receive a clear report on the child's growth, strengths, and areas that need more work.",
          badge: "For parents",
        },
      ],
    },
    courses: {
      eyebrow: "Courses",
      title: "Our learning tracks",
      description: "Choose a course that matches the student's age, interests, and current level.",
      price: "1,090,000 UZS / month",
      priceNote: "includes 12 lessons",
      register: "Apply",
      items: [
        {
          ...sharedCourses[0],
          title: "Front-End",
          description: "Foundations of HTML, CSS, JavaScript, and React.",
          level: "Beginner",
          age: "10-17 years",
        },
        {
          ...sharedCourses[1],
          title: "Back-End",
          description: "Node.js, APIs, databases, and server-side logic.",
          level: "Intermediate",
          age: "13-17 years",
        },
        {
          ...sharedCourses[2],
          title: "Game Dev",
          description: "Introduction to Scratch, Python, and game logic.",
          level: "Beginner",
          age: "9-14 years",
        },
        {
          ...sharedCourses[3],
          title: "Mobile Dev",
          description: "Mobile app structure and real-project fundamentals.",
          level: "Intermediate",
          age: "13-17 years",
        },
      ],
      includedTitle: "What is included in the price?",
      includedItems: [
        "12 lessons",
        "Online platform",
        "Free Wi-Fi",
        "Assistant teacher",
        "Sunday events",
        "Laptop during class",
      ],
    },
    team: {
      eyebrow: "Team",
      title: "Founders",
      description: "We work with experienced education entrepreneurs and active developers.",
      founders: [
        { ...sharedFounders[0], role: "Founder & CEO" },
        { ...sharedFounders[1], role: "Founder & COO" },
        { ...sharedFounders[2], role: "Founder & CTO" },
      ],
      teachersEyebrow: "Teachers",
      teacherTitles: {
        uz: "Darslarni professional ustozlar o'tadi",
        ru: "Уроки проводят профессиональные преподаватели",
        en: "Lessons are taught by professional instructors",
      },
      teachers: [
        { ...sharedTeachers[0], role: "Front-End developer" },
        { ...sharedTeachers[1], role: "Front-End developer" },
        { ...sharedTeachers[2], role: "Back-End developer" },
        { ...sharedTeachers[3], role: "Back-End developer" },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "What do parents say?",
      description: "The impact is visible not only in coursework, but also in the child's curiosity and discipline.",
      roleLabel: "Parent at Mars IT School",
      items: [
        {
          name: "Munisa Fayzullayeva",
          quote: "No matter which profession my child chooses in the future, I believe IT literacy is essential.",
        },
        {
          name: "Nazir Rixsiboev",
          quote: "During this time, my grandson's interest grew noticeably and he became much more eager to learn.",
        },
        {
          name: "Baxrom Abduqayumov",
          quote: "Children receive special attention here, which is why I confidently entrusted my kids to this school.",
        },
        {
          name: "Dilafruz Maksumova",
          quote: "I am very satisfied with the knowledge my child is getting, and the teachers are truly strong.",
        },
        {
          name: "Saodat Umarova",
          quote: "My child liked the center from the very first lesson, and the results started to show quickly.",
        },
        {
          name: "Mohidil Soipova",
          quote: "After joining Mars IT, my son seriously started wanting to become a programmer.",
        },
      ],
    },
    branches: {
      eyebrow: "Branches",
      title: "Choose the branch closest to you",
      description: "Our branches across Tashkent make it easy to find the most convenient location for your child.",
      register: "Apply to this branch",
      items: [
        {
          ...sharedBranches[0],
          id: "Branch 1",
          name: "Tinchlik",
          address: 'Beruniy Street 35A, near Tinchlik metro station, next to "Bursa" restaurant.',
        },
        {
          ...sharedBranches[1],
          id: "Branch 2",
          name: "Yunusobod",
          address: 'Yunusobod district, Yangishahar 10, near "Mega Planet".',
        },
        {
          ...sharedBranches[2],
          id: "Branch 3",
          name: "Chilonzor",
          address: 'Chilonzor district, 8th quarter, house 2, near "Rayxon" national cuisine.',
        },
        {
          ...sharedBranches[3],
          id: "Branch 4",
          name: "Mirzo-Ulugbek",
          address: 'Buyuk Ipak Yoli 152/1, "Soul" cafe, 4th floor.',
        },
        {
          ...sharedBranches[4],
          id: "Branch 5",
          name: "Sergeli",
          address: 'Sergeli district, Sug\'diyona neighborhood, opposite "Besh Qozon".',
        },
        {
          ...sharedBranches[5],
          id: "Branch 6",
          name: "Mirobod",
          address: 'Taras Shevchenko Street 24/1, near "Oybek" metro station.',
        },
        {
          ...sharedBranches[6],
          id: "Branch 7",
          name: "Minor",
          address: 'Yunusobod district, Kiyev residential area 3A, near "Minor" mosque.',
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      description: "Short and clear answers to the questions parents ask most often.",
      items: [
        {
          question: "How much does it cost?",
          answer:
            "The course fee is 1,090,000 UZS per month. This includes 12 lessons, the online platform, coworking zone, assistant teacher, and a laptop during class.",
        },
        {
          question: "What is needed for classes?",
          answer:
            "A student ideally needs a laptop, but the center can provide one if necessary. During the first lesson we help install all required software.",
        },
        {
          question: "What if my child does not have a laptop?",
          answer: "That is not a problem. Our center provides a laptop during lessons.",
        },
        {
          question: "Do classes continue in summer?",
          answer: "Yes, learning at Mars IT School continues all year round without stopping.",
        },
        {
          question: "Will my child lose interest?",
          answer:
            "No. We structure classes around practical tasks, game elements, and visible quick wins that keep motivation high.",
        },
        {
          question: "Is a certificate provided after the course?",
          answer: "Yes, students receive a certificate after successfully completing the course.",
        },
      ],
    },
    cta: {
      eyebrow: "Free test",
      title: "Open the door to IT for your child",
      description:
        "Leave your details for a career-orientation test. Our specialists will contact you and recommend the most suitable track for your child.",
      benefits: [
        "A complete roadmap from beginner level to applied specialisation.",
        "A clear and regular monitoring system for parents.",
        "Monthly reports and personal recommendations.",
      ],
      formEyebrow: "Registration",
      formTitle: "Leave your details",
      formDescription: "The form is optimized for mobile screens and works comfortably at full width.",
      nameLabel: "Your name",
      namePlaceholder: "Your name",
      phoneLabel: "Your phone number",
      phonePlaceholder: "+998 90 123 45 67",
      submit: "Submit",
      submitting: "Submitting...",
      extraContact: "Extra contact",
      telegramAsk: "Ask a question via Telegram",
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
        "An interactive, practical, and results-driven IT learning environment for students aged 9 to 17.",
      linksTitle: "Links",
      contactTitle: "Contact",
      trustTitle: "Trust",
      location: "Tashkent, Uzbekistan",
      trustItems: [
        "Trial lesson and career-orientation test are available.",
        "A parent monitoring and reporting system is included.",
        "Quick Q&A is available through Telegram.",
      ],
      copyright: "All rights reserved.",
      quickCta: "Apply now",
    },
  },
};
