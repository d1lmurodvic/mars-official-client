const toHighRes = (src: string) => src.replace("__-__resize__20x__", "__");

export const IMAGES = {
  logo: "https://img.hhcdn.ru/employer-logo-round/5922378.jpeg",
  hero: "https://marsit.uz/images/tild6130-3462-4966-a366-613961623962__group_1000004774.webp",
  rocketPromo: "/parents/rocket-ref.webp",
  parentStory1: "/parents/ref-01.webp",
  parentStory2: "/parents/ref-02.webp",
  parentStory3: "/parents/ref-03.webp",
  platformCard1: "/platform/platform-01.webp",
  platformCard2: "/platform/platform-02.webp",
  platformCard3: "/platform/platform-03.webp",
  platformCard4: "/platform/platform-04.webp",
  platformCard5: "/platform/platform-05.webp",
  platformCard6: "/platform/platform-06.webp",
  platformCard7: "/platform/platform-07.webp",
  platformCard8: "/platform/platform-08.webp",
  platformCard9: "/platform/platform-09.webp",
  platformCard10: "/platform/platform-10.webp",
  whoFor: "https://marsit.uz/images/tild6639-3230-4536-a461-323339393332__mars_itda_oqish_kiml.webp",
  classroom1: "https://marsit.uz/images/tild6533-3166-4531-a537-623432303863__group_1000004760.webp",
  classroom2: "https://marsit.uz/images/tild6132-3539-4038-b663-323630663061__group_1000004759.webp",
  classroom3: "https://marsit.uz/images/tild3235-3130-4264-a363-353166336265__oquv_markazimizda_0_.webp",
  onlinePlatform: "https://marsit.uz/images/tild3663-3162-4432-a562-346337643833___10000_imgs_mrs_1.webp",
  secondTeacher: "https://marsit.uz/images/tild6132-6164-4061-b730-333666323065___2_1.webp",
  personalPlan: "https://marsit.uz/images/tild3435-6166-4232-b236-353832346361__04.png",
  monthlyReport: "https://marsit.uz/images/tild3039-6535-4661-b732-613462356238__03mrs_1.png",
  kidGroup: toHighRes(
    "https://marsit.uz/images/tild3330-3839-4139-a631-633463373130__-__resize__20x__group_2865-min_2.webp",
  ),
  founder1: toHighRes(
    "https://marsit.uz/images/tild3934-3762-4661-b866-353561326238__-__resize__20x__atkham-3.webp",
  ),
  founder2: toHighRes(
    "https://marsit.uz/images/tild6130-3266-4461-a566-336230343031__-__resize__20x__jahongirr-2.webp",
  ),
  founder3: toHighRes(
    "https://marsit.uz/images/tild6136-6363-4338-b736-383265313761__-__resize__20x__ruslan-3.webp",
  ),
  teacherGroup: "https://marsit.uz/images/tild3661-3763-4637-b564-666137343465__jamoa.png",
  teacher1: toHighRes(
    "https://marsit.uz/images/tild3266-3339-4566-b437-363437366664__-__resize__20x__bunyodbek.webp",
  ),
  teacher2: toHighRes(
    "https://marsit.uz/images/tild3065-3938-4931-a664-343435336135__-__resize__20x__amirxon.webp",
  ),
  teacher3: toHighRes(
    "https://marsit.uz/images/tild3763-6432-4266-a362-313562363538__-__resize__20x__photo.webp",
  ),
  teacher4: toHighRes(
    "https://marsit.uz/images/tild6361-3065-4231-a230-343166316438__-__resize__20x__azamat.webp",
  ),
  branch1: toHighRes(
    "https://marsit.uz/images/tild3438-3331-4465-b734-306639386332__-__resize__20x__tinchliik-2.webp",
  ),
  branch2: toHighRes(
    "https://marsit.uz/images/tild6533-3561-4161-b739-313862646362__-__resize__20x__yunusaabad-2.webp",
  ),
  branch3: toHighRes(
    "https://marsit.uz/images/tild6362-3733-4434-b231-376530666135__-__resize__20x__chilonzorr-2.webp",
  ),
  branch4: toHighRes(
    "https://marsit.uz/images/tild6337-3966-4139-a365-303061633434__-__resize__20x__noroot.webp",
  ),
  branch5: "/branches/sergeli.webp",
  branch6: toHighRes(
    "https://marsit.uz/images/tild3039-3233-4138-b734-346336666662__-__resize__20x__tinchmrs_1.webp",
  ),
  branch7: toHighRes(
    "https://marsit.uz/images/tild3130-6537-4137-b630-623361656134__-__resize__20x__photo_2025-06-19_010.webp",
  ),
} as const;

export const parentStoryCards = [
  {
    src: IMAGES.parentStory1,
    alt: "Parents can see practical progress through real project learning visuals.",
  },
  {
    src: IMAGES.parentStory2,
    alt: "Parents can explore creative and technical learning paths for children.",
  },
  {
    src: IMAGES.parentStory3,
    alt: "Parents can track flexible blended learning visuals for their child.",
  },
] as const;

export const platformGalleryCards = [
  {
    src: IMAGES.platformCard1,
    alt: "A child completes tasks matched to their current level.",
  },
  {
    src: IMAGES.platformCard2,
    alt: "Career test card inside the Mars IT platform.",
  },
  {
    src: IMAGES.platformCard3,
    alt: "Personal study plan card inside the Mars IT platform.",
  },
  {
    src: IMAGES.platformCard4,
    alt: "Video explanations for lessons and assignments.",
  },
  {
    src: IMAGES.platformCard5,
    alt: "Mentor support through chat and platform help.",
  },
  {
    src: IMAGES.platformCard6,
    alt: "Mentors are available for communication every day.",
  },
  {
    src: IMAGES.platformCard7,
    alt: "Daily homework tasks are visible in the platform.",
  },
  {
    src: IMAGES.platformCard8,
    alt: "Internal points system that rewards progress.",
  },
  {
    src: IMAGES.platformCard10,
    alt: "Internal shop for spending collected points.",
  },
] as const;

export const platformGalleryBanner = {
  src: IMAGES.platformCard9,
  alt: "Mars IT consultation banner.",
} as const;

export const aboutShowcase = [
  {
    src: IMAGES.classroom1,
    alt: "Mars ITdagi amaliy mashg'ulot jarayoni",
    title: "Amaliy loyiha darslari",
    imageClassName: "object-cover object-center",
  },
  {
    src: IMAGES.classroom2,
    alt: "Mars ITdagi jamoaviy dars muhiti",
    title: "Jamoaviy va qiziqarli darslar",
    imageClassName: "object-cover object-center",
  },
] as const;

export const navItems = [
  { href: "#about", label: "Biz haqimizda" },
  { href: "#courses", label: "Kurslar" },
  { href: "#team", label: "Jamoa" },
  { href: "#branches", label: "Filiallar" },
  { href: "#faq", label: "Savol-javob" },
];

export const stats = [
  { value: "4+ yil", label: "tajriba" },
  { value: "7 ta", label: "filial" },
  { value: "1000+", label: "o'quvchi" },
  { value: "95%", label: "mamnunlik" },
];

export const features = [
  {
    icon: "gamepad",
    title: "O'yin orqali o'rganish",
    description: "Dasturlashni bolalar uchun qiziqarli va tushunarli amaliy jarayonga aylantiramiz.",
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
];

export const platformItems = [
  {
    title: "Onlayn platforma",
    description:
      "Space platformasida uy vazifalari, coin'lar, dars materiallari va o'zlashtirish ko'rsatkichlari jamlangan.",
    image: IMAGES.onlinePlatform,
    badge: "Space platformasi",
    visual: "screen",
    frameClassName:
      "bg-[linear-gradient(180deg,_#f8fbff_0%,_#e0f2fe_100%)] ring-1 ring-white/70 shadow-[0_30px_90px_-60px_rgba(37,99,235,0.55)]",
    imageClassName: "object-contain p-5 sm:p-7",
  },
  {
    title: "Ikkinchi o'qituvchi",
    description:
      "Uy vazifasi, tushunilmagan mavzu yoki qoldirilgan darslarda yordam beradigan qo'shimcha mentor mavjud.",
    image: IMAGES.secondTeacher,
    badge: "Doimiy yordam",
    visual: "portrait",
    frameClassName:
      "bg-[linear-gradient(180deg,_#eef6ff_0%,_#dbeafe_100%)] ring-1 ring-white/70 shadow-[0_30px_90px_-60px_rgba(59,130,246,0.55)]",
    imageClassName: "object-contain object-bottom p-6 sm:p-8",
  },
  {
    title: "Shaxsiy reja",
    description:
      "Har oy o'quvchining natijasi va keyingi bosqichi bo'yicha individual rivojlanish rejasi tuziladi.",
    image: IMAGES.personalPlan,
    badge: "Har oy yangilanadi",
    visual: "icon",
    frameClassName:
      "bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.25),_transparent_42%),linear-gradient(180deg,_#ffffff_0%,_#eff6ff_100%)] ring-1 ring-blue-100 shadow-[0_30px_90px_-60px_rgba(37,99,235,0.4)]",
    imageClassName: "object-contain p-12 sm:p-16",
  },
  {
    title: "Oylik hisobot",
    description:
      "Ota-onalar farzandining o'sishi, kuchli tomoni va ishlash kerak bo'lgan nuqtalari haqida hisobot oladi.",
    image: IMAGES.monthlyReport,
    badge: "Ota-onalar uchun",
    visual: "icon",
    frameClassName:
      "bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_40%),linear-gradient(180deg,_#ffffff_0%,_#f0f9ff_100%)] ring-1 ring-sky-100 shadow-[0_30px_90px_-60px_rgba(14,165,233,0.38)]",
    imageClassName: "object-contain p-12 sm:p-16",
  },
];

export const courses = [
  {
    title: "Front-End",
    description: "HTML, CSS, JavaScript va React asoslari.",
    level: "Boshlang'ich",
    age: "10-17 yosh",
    accent: "from-blue-600 to-sky-500",
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    icon: "globe",
  },
  {
    title: "Back-End",
    description: "Node.js, API, ma'lumotlar bazasi va server mantig'i.",
    level: "O'rta daraja",
    age: "13-17 yosh",
    accent: "from-cyan-600 to-teal-500",
    badge: "bg-cyan-50 text-cyan-700 ring-cyan-200",
    icon: "server",
  },
  {
    title: "Game Dev",
    description: "Scratch, Python va o'yin logikasiga kirish.",
    level: "Boshlang'ich",
    age: "9-14 yosh",
    accent: "from-emerald-600 to-lime-500",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    icon: "gamepad",
  },
  {
    title: "Mobile Dev",
    description: "Mobil ilovalar tuzilmasi va real loyiha asoslari.",
    level: "O'rta daraja",
    age: "13-17 yosh",
    accent: "from-orange-500 to-amber-400",
    badge: "bg-orange-50 text-orange-700 ring-orange-200",
    icon: "sparkles",
  },
];

export const includedItems = [
  "12 ta dars",
  "Onlayn platforma",
  "Bepul Wi-Fi",
  "Yordamchi o'qituvchi",
  "Yakshanba tadbirlari",
  "Dars vaqtida noutbuk",
];

export const founders = [
  {
    name: "Atxam",
    role: "Asoschi va CEO",
    image: IMAGES.founder1,
    imageClassName: "object-contain object-top p-5 sm:p-6",
  },
  {
    name: "Jahongir",
    role: "Asoschi va COO",
    image: IMAGES.founder2,
    imageClassName: "object-contain object-top p-5 sm:p-6",
  },
  {
    name: "Ruslan",
    role: "Asoschi va CTO",
    image: IMAGES.founder3,
    imageClassName: "object-contain object-top p-5 sm:p-6",
  },
];

export const teachers = [
  {
    name: "Bunyodbek Bekmuxammedov",
    role: "Front-End developer",
    image: IMAGES.teacher1,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
  {
    name: "Amirxon Ibaydillayev",
    role: "Front-End developer",
    image: IMAGES.teacher2,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
  {
    name: "Sharifjon Mo'minov",
    role: "Back-End developer",
    image: IMAGES.teacher3,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
  {
    name: "Azamat Azamatov",
    role: "Back-End developer",
    image: IMAGES.teacher4,
    imageClassName: "object-contain object-top p-4 sm:p-5",
  },
];

export const testimonials = [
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
];

export const branches = [
  {
    id: "1-filial",
    name: "Tinchlik filiali",
    address: 'Beruniy ko\'chasi 35A, Tinchlik metro bekati, "Bursa" restorani yonida.',
    image: IMAGES.branch1,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    id: "2-filial",
    name: "Yunusobod filiali",
    address: 'Yunusobod tumani, Yangishahar 10, "Mega Planet" yaqinida.',
    image: IMAGES.branch2,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    id: "3-filial",
    name: "Chilonzor filiali",
    address: 'Chilonzor tumani, 8-kvartal, 2-uy, "Rayxon" milliy taomlari yaqinida.',
    image: IMAGES.branch3,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    id: "4-filial",
    name: "Mirzo-Ulug'bek",
    address: 'Buyuk Ipak yo\'li, 152/1, "Soul" cafe, 4-etaj.',
    image: IMAGES.branch4,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    id: "5-filial",
    name: "Sergeli filiali",
    address: 'Sergeli tumani, Sug\'diyona mahallasi, "Besh Qozon" ro\'parasida.',
    image: IMAGES.branch5,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    id: "6-filial",
    name: "Mirobod filiali",
    address: 'Taras Shevchenko ko\'chasi, 24/1, "Oybek" metro bekati yaqinida.',
    image: IMAGES.branch6,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
  {
    id: "7-filial",
    name: "Minor filiali",
    address: 'Yunusobod tumani, Kiyev massivi, 3A, "Minor" masjidi yaqinida.',
    image: IMAGES.branch7,
    imageClassName: "object-cover object-center transition duration-700 group-hover:scale-105",
  },
];

export const faqItems = [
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
];
