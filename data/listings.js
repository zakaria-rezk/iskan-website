export const listings = [
  {
    slug: "al-qiyadat-studio",
    order: 1,
    name: { ar: "استوديو القيادات", en: "Al Qiyadat Studio" },
    badge: { ar: "وحدة واحدة، بيع كاش", en: "Single unit, cash sale" },
    location: {
      ar: "القيادات، تاني نمرة من الرئيسي، الغردقة",
      en: "Al Qiyadat, second street from the main road, Hurghada",
    },
    poster: "/listings/al-qiyadat/poster.jpg",
    posterAlt: {
      ar: "بوستر استوديو 80 متر في القيادات، بيع كاش",
      en: "Poster for the 80 m² studio in Al Qiyadat, cash sale",
    },
    area: 80,
    price: 800000,
    layout: { ar: "غرفة، ريسبشن، مطبخ، حمام", en: "Room, living room, kitchen, bathroom" },
    finish: { ar: "على الطوب، بدون تشطيب", en: "Unfinished, brick only" },
    terms: { ar: "بيع كاش", en: "Cash sale" },
    handover: { ar: "استلام فوري، من المالك مباشرة", en: "Immediate handover, direct from the owner" },
    facts: [
      { label: { ar: "النوع", en: "Type" }, value: { ar: "استوديو، دور بدروم", en: "Studio, basement level" } },
      { label: { ar: "المساحة", en: "Area" }, value: { ar: "80 م²", en: "80 m²" } },
      { label: { ar: "التقسيم", en: "Layout" }, value: { ar: "غرفة، ريسبشن، مطبخ، حمام", en: "Room, living room, kitchen, bathroom" } },
      { label: { ar: "التشطيب", en: "Finish" }, value: { ar: "على الطوب", en: "Brick only" } },
      { label: { ar: "البيع", en: "Sale" }, value: { ar: "كاش", en: "Cash" } },
      { label: { ar: "الاستلام", en: "Handover" }, value: { ar: "فوري، من المالك", en: "Immediate, from the owner" } },
    ],
    mapQuery: "Al Qiyadat, Hurghada, Egypt",
  },
];

export const getListing = (slug) => listings.find((l) => l.slug === slug);
