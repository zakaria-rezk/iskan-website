export const projects = [
  {
    slug: "ahya-star",
    featured: true,
    order: 1,
    name: { ar: "الأحياء ستار", en: "Ahya Star" },
    tagline: { ar: "أول صف على البحر", en: "First row on the sea" },
    location: {
      ar: "الأحياء، شارع الأمير ابن طلال، الغردقة",
      en: "Al Ahyaa, Prince Ibn Talal Street, Hurghada",
    },
    shortLocation: { ar: "الأحياء، الغردقة", en: "Al Ahyaa, Hurghada" },
    hero: "/projects/ahya-star/hero.jpg",
    heroSmall: "/projects/ahya-star/hero-sm.jpg",
    heroAlt: {
      ar: "واجهة مبنى الأحياء ستار في المساء",
      en: "Ahya Star building facade at dusk",
    },
    intro: {
      ar: "في أول صف على البحر، وفي قلب الأحياء، يقف الأحياء ستار: خمسة أدوار، خمس وحدات في كل دور، وإطلالة مباشرة على البحر من البلكونة. الدور الأرضي مرتفع حوالي متر ونصف، والوحدات بتشطيب ألترا سوبر لوكس، والتسليم يونيو 2028.",
      en: "On the first row of the sea, in the heart of Al Ahyaa, Ahya Star stands: five floors, five units per floor, and a direct sea view from the balcony. The ground floor is raised about 1.5 metres, units come with Ultra Super Lux finishes, and delivery is June 2028.",
    },
    highlights: [
      { icon: "sea", ar: "إطلالة مباشرة على البحر من البلكونة", en: "Direct sea view from the balcony" },
      { icon: "pool", ar: "حمام سباحة", en: "Swimming pool" },
      { icon: "lift", ar: "أسانسير", en: "Lift" },
      { icon: "road", ar: "على شارع رئيسي", en: "On a main street" },
      { icon: "hospital", ar: "مستشفيات وخدمات قريبة", en: "Hospitals and services nearby" },
    ],
    facts: [
      { label: { ar: "عدد الأدوار", en: "Floors" }, value: { ar: "5 أدوار", en: "5 floors" } },
      { label: { ar: "الوحدات", en: "Units" }, value: { ar: "5 وحدات في الدور", en: "5 units per floor" } },
      { label: { ar: "الدور الأرضي", en: "Ground floor" }, value: { ar: "4 وحدات، مرتفع 1.5 م", en: "4 units, raised 1.5 m" } },
      { label: { ar: "المساحات", en: "Sizes" }, value: { ar: "من 58 إلى 120 م²", en: "58 to 120 m²" } },
      { label: { ar: "التشطيب", en: "Finish" }, value: { ar: "ألترا سوبر لوكس", en: "Ultra Super Lux" } },
      { label: { ar: "التسليم", en: "Delivery" }, value: { ar: "يونيو 2028", en: "June 2028" } },
    ],
    sizes: [58, 65, 75, 90, 100, 110, 120],
    units: [
      {
        area: 58,
        plan: "/projects/ahya-star/plan-58.jpg",
        unitNo: "G-01",
        floor: { ar: "الدور الأرضي", en: "Ground floor" },
        layout: { ar: "غرفة نوم، ريسبشن، مطبخ، حمام", en: "1 bedroom, reception, kitchen, bathroom" },
      },
      {
        area: 75,
        plan: "/projects/ahya-star/plan-75.jpg",
        unitNo: "105، 205، 305، 405",
        floor: { ar: "من الأول للرابع", en: "Floors 1 to 4" },
        layout: { ar: "غرفتا نوم، ريسبشن، مطبخ، حمام", en: "2 bedrooms, reception, kitchen, bathroom" },
      },
    ],
    pricing: {
      tiers: [
        { key: { ar: "الدور الأرضي", en: "Ground floor" }, price: 32000 },
        { key: { ar: "الأدوار العليا", en: "Upper floors" }, price: 35000 },
      ],
    },
    payment: { down: 30, months: 30, every: 3 },
    nearby: [
      { icon: "sea", ar: "أول صف على البحر", en: "First row on the sea" },
      { icon: "road", ar: "على شارع الأمير ابن طلال", en: "On Prince Ibn Talal Street" },
      { icon: "hospital", ar: "مستشفيات وخدمات على مسافة قريبة", en: "Hospitals and services close by" },
    ],
    mapQuery: "Al Ahyaa, Hurghada, Egypt",
  },
  {
    slug: "najmet-el-ahya",
    featured: false,
    order: 2,
    name: { ar: "نجمة الأحياء", en: "Najmet El Ahya" },
    tagline: { ar: "خلف البنك الأهلي مباشرة", en: "Directly behind the National Bank" },
    location: {
      ar: "الأحياء، خلف البنك الأهلي مباشرة، الغردقة",
      en: "Al Ahyaa, directly behind the National Bank, Hurghada",
    },
    shortLocation: { ar: "الأحياء، الغردقة", en: "Al Ahyaa, Hurghada" },
    hero: "/projects/najmet-el-ahya/hero.jpg",
    heroSmall: "/projects/najmet-el-ahya/hero-sm.jpg",
    heroAlt: {
      ar: "واجهة مبنى نجمة الأحياء في المساء",
      en: "Najmet El Ahya building facade in the evening",
    },
    intro: {
      ar: "في الأحياء، خلف البنك الأهلي مباشرة، يقع نجمة الأحياء: أربعة أدوار، وكل الخدمات الأساسية على بعد خطوات. الموقع هو ميزته الأولى، وسعره أقل من المشروعات المجاورة. التشطيب نصف تشطيب على المحارة، والتسليم بعد تسعة شهور.",
      en: "In Al Ahyaa, directly behind the National Bank, Najmet El Ahya: four floors with every essential service steps away. The location is its first advantage, and it is priced below neighbouring projects. Finish is semi-finished plaster, delivery in nine months.",
    },
    highlights: [
      { icon: "bank", ar: "خلف البنك الأهلي مباشرة", en: "Directly behind the National Bank" },
      { icon: "services", ar: "كل الخدمات الأساسية قريبة", en: "All essential services close by" },
      { icon: "shop", ar: "محلات ومستشفيات حول المشروع", en: "Shops and hospitals around it" },
      { icon: "value", ar: "قيمة أفضل من المشروعات المجاورة", en: "Better value than neighbouring projects" },
    ],
    facts: [
      { label: { ar: "عدد الأدوار", en: "Floors" }, value: { ar: "4 أدوار", en: "4 floors" } },
      { label: { ar: "المساحات", en: "Sizes" }, value: { ar: "88، 92، 110 م²", en: "88, 92, 110 m²" } },
      { label: { ar: "التشطيب", en: "Finish" }, value: { ar: "نصف تشطيب على المحارة", en: "Semi-finished, plaster only" } },
      { label: { ar: "التسليم", en: "Delivery" }, value: { ar: "بعد 9 شهور", en: "9 months" } },
      { label: { ar: "السداد", en: "Payment" }, value: { ar: "50% مقدم والباقي على 18 شهر", en: "50% down, balance over 18 months" } },
    ],
    sizes: [88, 92, 110],
    units: [
      {
        area: 88,
        plan: "/projects/najmet-el-ahya/plan-88.jpg",
        unitNo: null,
        floor: null,
        layout: { ar: "غرفتان، ريسبشن، مطبخ، حمام", en: "2 rooms, living room, kitchen, bathroom" },
      },
      {
        area: 92,
        plan: "/projects/najmet-el-ahya/plan-92.jpg",
        unitNo: null,
        floor: null,
        layout: { ar: "غرفتان، ريسبشن، مطبخ، حمام", en: "2 rooms, living room, kitchen, bathroom" },
      },
      {
        area: 110,
        plan: "/projects/najmet-el-ahya/plan-110.jpg",
        unitNo: null,
        floor: null,
        layout: { ar: "ثلاث غرف، ريسبشن، مطبخ، حمام", en: "3 rooms, living room, kitchen, bathroom" },
      },
    ],
    pricing: {
      tiers: [
        { key: { ar: "الدور الأرضي المرتفع", en: "Raised ground floor" }, price: 21000 },
        { key: { ar: "الأدوار العليا", en: "Upper floors" }, price: 23000 },
      ],
    },
    payment: { down: 50, months: 18, every: 1 },
    nearby: [
      { icon: "bank", ar: "البنك الأهلي على بعد خطوات", en: "The National Bank, steps away" },
      { icon: "shop", ar: "محلات وخدمات أساسية", en: "Shops and essential services" },
      { icon: "hospital", ar: "مستشفيات قريبة", en: "Hospitals nearby" },
    ],
    mapQuery: "Al Ahyaa, Hurghada, Egypt",
  },
  {
    slug: "intercontinental",
    featured: false,
    order: 3,
    name: { ar: "مشروع الإنتركونتيننتال", en: "InterContinental Project" },
    tagline: { ar: "إطلالة مباشرة على حمام السباحة", en: "Direct pool view" },
    location: {
      ar: "منطقة الإنتركونتيننتال، الغردقة",
      en: "InterContinental area, Hurghada",
    },
    shortLocation: { ar: "الإنتركونتيننتال، الغردقة", en: "InterContinental, Hurghada" },
    hero: "/projects/intercontinental/hero.jpg",
    heroSmall: null,
    heroAlt: {
      ar: "واجهة مشروع الإنتركونتيننتال في المساء",
      en: "InterContinental project facade at dusk",
    },
    intro: {
      ar: "في واحدة من أرقى مناطق الغردقة، منطقة الإنتركونتيننتال، بإطلالة مباشرة على حمام السباحة. دقيقتان من الممشى السياحي، وخمس دقائق من مطار الغردقة، وخطوات من القنصلية الروسية. المشروع على ثلاثة شوارع بواجهات 15 و25 و40 متر.",
      en: "In one of the most upscale parts of Hurghada, the InterContinental area, with a direct pool view. Two minutes from the tourist promenade, five minutes from Hurghada airport, and steps from the Russian consulate. The project sits on three streets with frontages of 15, 25 and 40 metres.",
    },
    highlights: [
      { icon: "pool", ar: "إطلالة مباشرة على حمام السباحة", en: "Direct pool view" },
      { icon: "promenade", ar: "دقيقتان من الممشى السياحي", en: "2 minutes from the tourist promenade" },
      { icon: "airport", ar: "5 دقائق من مطار الغردقة", en: "5 minutes from Hurghada airport" },
      { icon: "consulate", ar: "خطوات من القنصلية الروسية", en: "Steps from the Russian consulate" },
    ],
    facts: [
      { label: { ar: "المساحات", en: "Sizes" }, value: { ar: "110، 115، 135 م²", en: "110, 115, 135 m²" } },
      { label: { ar: "الواجهات", en: "Frontages" }, value: { ar: "3 شوارع: 15، 25، 40 م", en: "3 streets: 15, 25, 40 m" } },
      { label: { ar: "التشطيب", en: "Finish" }, value: { ar: "هاي لوكس، فيف ستار", en: "High Lux, Five Star" } },
      { label: { ar: "التسليم", en: "Delivery" }, value: { ar: "بعد 7 شهور", en: "7 months" } },
      { label: { ar: "السداد", en: "Payment" }, value: { ar: "50% مقدم والباقي على 18 شهر", en: "50% down, balance over 18 months" } },
    ],
    sizes: [110, 115, 135],
    units: [
      {
        area: 110,
        plan: "/projects/intercontinental/plan-110.jpg",
        unitNo: "104، 204، 304",
        floor: null,
        layout: { ar: "غرفتا نوم، ريسبشن، مطبخ، حمام", en: "2 bedrooms, living room, kitchen, bathroom" },
      },
      {
        area: 115,
        plan: "/projects/intercontinental/plan-115.jpg",
        unitNo: "102، 202، 302",
        floor: null,
        layout: { ar: "غرفتا نوم، ريسبشن، مطبخ، حمام", en: "2 bedrooms, living room, kitchen, bathroom" },
      },
      {
        area: 135,
        plan: "/projects/intercontinental/plan-135.jpg",
        unitNo: "106، 206، 306",
        floor: null,
        layout: { ar: "ثلاث غرف، ريسبشن، مطبخ، حمام", en: "3 bedrooms, living room, kitchen, bathroom" },
      },
    ],
    pricing: {
      tiers: [{ key: { ar: "سعر موحد", en: "One price" }, price: 40000 }],
    },
    payment: { down: 50, months: 18, every: 1 },
    nearby: [
      { icon: "promenade", ar: "الممشى السياحي، دقيقتان", en: "Tourist promenade, 2 minutes" },
      { icon: "airport", ar: "مطار الغردقة، 5 دقائق", en: "Hurghada airport, 5 minutes" },
      { icon: "consulate", ar: "القنصلية الروسية على بعد خطوات", en: "Russian consulate, steps away" },
    ],
    mapQuery: "InterContinental Area, Hurghada, Egypt",
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const priceFrom = (p) =>
  Math.min(...p.sizes) * Math.min(...p.pricing.tiers.map((x) => x.price));
