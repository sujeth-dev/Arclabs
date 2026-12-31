/* Single source of truth for the Work section. scripts/site/build.mjs renders
   it into /work/. Only the fields here are published; anything unconfirmed
   belongs in TODO.md, never in this file.

   To add a client: add an entry, put its media in /media/work/<slug>/
   (scripts/media/work.mjs), then run `npm run build`.

   types   social | photo | digital | brand  (first one is the lead collection)
   sector  hospitality | retail | fitness | b2b
   status  Ongoing | In progress | Live | Ready for launch | Completed | Earlier work
   cover   { still } or { film } plus alt, ratio (grid crop) and span (columns)
   grid    client page in the client's own brand: six pictures or reels, no case study
   handle  Instagram name, only when confirmed
   screens website projects: one large screen, then a second screen beside a phone
*/

export const collections = [
  { type: "social", slug: "social-campaigns", name: "Social & Campaigns" },
  { type: "photo", slug: "photography-film", name: "Photography & Film" },
  { type: "digital", slug: "digital-experiences", name: "Digital Experiences" },
  { type: "brand", slug: "brand-identity", name: "Brand Identity" },
];
export const sectors = [
  { key: "hospitality", name: "Hospitality", line: "Cafes, restaurants and bars" },
  { key: "retail", name: "Retail and e-commerce", line: "Fashion, jewellery and online stores" },
  { key: "fitness", name: "Fitness and wellness", line: "Gyms, coaching and memberships" },
  { key: "b2b", name: "Professional services", line: "Interiors, leasing and business solutions" },
];

export const work = [
  {
    slug: "melukote-cafe", name: "Melukote Cafe", types: ["social", "photo"], sector: "hospitality",
    kind: "South Indian cafe", status: "Ongoing",
    line: "The making of a dosa, close enough to feel the heat.",
    scope: ["Reels", "Food photography", "Social content"],
    description: "Reels, food photography and social content for Melukote Cafe, a South Indian cafe. Work by ARC Labs, Bengaluru.",
    cover: { still: "melukote/dosa-tawa", alt: "A masala dosa crisping on a black iron tawa at Melukote Cafe" },
    hero: { still: "melukote/leaf-meal", alt: "A full South Indian meal laid out on a banana leaf at Melukote Cafe" },
    handle: "melukotecafeofficial",
    grid: [
      { still: "melukote/cone-dosa", alt: "A cone dosa standing on a banana leaf with sambar and chutney" },
      { still: "melukote/coffee-cup", alt: "Filter coffee in a steel tumbler and davara" },
      { still: "melukote/gobi", alt: "Crisp fried starter on a banana leaf plate" },
      { film: "melukote/dosa-reel", title: "From batter to plate", alt: "Reel: a masala dosa made from start to finish" },
      { still: "melukote/leaf-meal", alt: "A full South Indian meal laid out on a banana leaf" },
      { still: "melukote/rice-bowl", alt: "Fried rice in a steel bowl on a wooden table" },
    ],
    links: [{ label: "Melukote Cafe on Instagram", url: "https://www.instagram.com/melukotecafeofficial/" }],
    services: ["social-media-marketing", "photography-film"],
  },
  {
    slug: "tesorio", name: "Tesorio", full: "Tesorio, The Sourdough Pizza Kitchen", types: ["social", "photo", "brand"], sector: "hospitality",
    kind: "Sourdough pizza kitchen", status: "Ongoing",
    line: "A garden, a brick oven and a pizza worth waiting for.",
    scope: ["Menu photography", "Campaign posters", "Social content", "Reels"],
    description: "Menu photography, campaign posters, social content and reels for Tesorio, a sourdough pizza kitchen. Work by ARC Labs, Bengaluru.",
    cover: { still: "tesorio/margherita", alt: "A margherita with basil on a dark wooden board" },
    hero: { still: "tesorio/table-wide", alt: "Garlic bread on a wooden board, surrounded by nine small pots of toppings" },
    handle: "tesorio_sourdoughpizzakitchen",
    grid: [
      { still: "tesorio/pepperoni", alt: "Pepperoni pizza on a round wooden board" },
      { still: "tesorio/poster-goat", alt: "Tesorio poster: a pizza on a yellow and red ground" },
      { still: "tesorio/dictionary-kannada", alt: "Tesorio dictionary post in Kannada" },
      { still: "tesorio/poster-shake", alt: "Tesorio poster: a cheesecake shake on pink" },
      { still: "tesorio/berry-mint", alt: "A deep pink berry drink with mint, garden behind" },
      { film: "tesorio/last-slice", title: "The last slice", alt: "Reel: hands compete for the last slice of pizza" },
    ],
    note: "Food in posters is styled artwork.",
    links: [{ label: "Tesorio on Instagram", url: "https://www.instagram.com/tesorio_sourdoughpizzakitchen/" }],
    services: ["social-media-marketing", "photography-film", "branding-creative-design"],
  },
  {
    slug: "nook-43", name: "Nook 43", types: ["social", "photo", "brand"], sector: "hospitality",
    kind: "Neighbourhood cafe", status: "Ongoing",
    line: "Lamps on, coffee poured, a corner that feels like yours.",
    scope: ["Brand kit", "Interior photography", "Campaign posters", "Menu design"],
    description: "Brand kit, interior and coffee photography, campaign posters and menu design for Nook 43, a neighbourhood cafe. Work by ARC Labs, Bengaluru.",
    cover: { still: "nook-43/arch-night", alt: "The lit #NookCafe arch at night, framed by plants" },
    hero: { still: "nook-43/garden-room", alt: "Nook 43's long dining room at night, lined with plants and warm lamps" },
    grid: [
      { still: "nook-43/poster-latte", alt: "Nook 43 poster: Charges my phone, charges me, with a latte" },
      { still: "nook-43/garden-room", alt: "The long dining room at night, lined with plants and warm lamps" },
      { still: "nook-43/croissant", alt: "A benne masala croissant on a ribbed plate" },
      { still: "nook-43/mural", alt: "A mosaic mural of a woman with red flowers in her hair" },
      { still: "nook-43/poster-corner", alt: "Nook 43 poster: a cozy corner cafe, with a croissant and a speaker" },
      { still: "nook-43/latte-check", alt: "A latte in window light on the cream Nook 43 check" },
    ],
    links: [], services: ["social-media-marketing", "photography-film", "branding-creative-design"],
  },
  {
    slug: "quarter-stories", name: "Quarter Stories", full: "Quarter Stories Bar & Kitchen", types: ["social", "photo", "brand"], sector: "hospitality",
    kind: "Bar and kitchen", status: "Ongoing",
    line: "A gold crest and a new poster for every occasion.",
    scope: ["Campaign posters", "Brand patterns", "Food and drink content"],
    description: "Seasonal campaign posters, brand patterns and food and drink content for Quarter Stories Bar & Kitchen. Work by ARC Labs, Bengaluru.",
    cover: { still: "quarter-stories/crest", alt: "The gold Quarter Stories crest on a maroon fan pattern" },
    hero: { still: "quarter-stories/crest", alt: "The gold Quarter Stories crest on a maroon fan pattern", next: "quarter-stories/spread" },
    grid: [
      { still: "quarter-stories/poster-ribbon", alt: "Christmas poster: a gold ribbon tree rising from a coupe glass" },
      { still: "quarter-stories/whiskypedia", alt: "The neon Whiskypedia sign over the bar" },
      { still: "quarter-stories/poster-2027", alt: "New Year 2027 poster with a mirror ball" },
      { still: "quarter-stories/spread", alt: "Shared plates and colourful drinks on a dark marble table" },
      { still: "quarter-stories/poster-hohoho", alt: "Christmas poster in red: Ho ho ho" },
      { still: "quarter-stories/poster-whisky", alt: "Christmas poster in green: a small tree in a whisky glass" },
    ],
    note: "Drinks in posters are styled artwork.",
    links: [], services: ["social-media-marketing", "branding-creative-design", "photography-film"],
  },
  {
    slug: "lmf", name: "LMF", full: "LMF, Leon Maestro de Fitness", types: ["digital", "brand"], sector: "fitness",
    kind: "Fitness brand and platform", status: "In progress",
    line: "A fitness brand and the platform to run it, designed together.",
    scope: ["Brand guidelines", "Interface design", "Fitness platform"],
    description: "Brand guidelines and platform design for LMF, Leon Maestro de Fitness. A project in progress at ARC Labs, Bengaluru.",
    cover: { still: "lmf/home", alt: "Design for the LMF website home page" },
    hero: { still: "lmf/home", alt: "Design for the LMF website home page" },
    screens: [
      { still: "lmf/home", alt: "Design for the LMF home page: Forge your strength" },
      { still: "lmf/board", alt: "LMF brand board with the lion badge, colours and lettering" },
      { still: "lmf/home-mobile", alt: "Design for the LMF home page on a phone" },
    ],
    note: "Design work in progress, not a live website yet.",
    links: [], services: ["web-technology", "branding-creative-design"],
  },
  {
    slug: "the-possah", legacy: "the-possah", name: "The Possah", types: ["digital"], sector: "retail",
    kind: "Fashion e-commerce", status: "Ready for launch",
    line: "Modern Indian fashion, made to be discovered.",
    scope: ["E-commerce", "Product storytelling", "Payments"],
    description: "E-commerce website for The Possah, a contemporary Indian fashion label. Work by ARC Labs, Bengaluru.",
    cover: { still: "the-possah/desktop-2", alt: "New arrivals on The Possah's online store" },
    screens: [
      { still: "the-possah/desktop", alt: "The Possah home page in deep green: she wants what she wants" },
      { still: "the-possah/desktop-2", alt: "New arrivals in The Possah store" },
      { still: "the-possah/mobile", alt: "The Possah store on a phone" },
    ],
    ground: "#1F3A2D",
    links: [{ label: "Visit thepossah.com", url: "https://thepossah.com" }], services: ["web-technology"],
  },
  {
    slug: "velmont", name: "Velmont Design", types: ["digital"], sector: "b2b",
    kind: "Commercial interiors", status: "Live",
    line: "Defining spaces. Delivering everything around them.",
    scope: ["Website design", "Portfolio structure", "Development"],
    description: "Portfolio-led website for Velmont Design, a turnkey commercial interiors company. Work by ARC Labs, Bengaluru.",
    cover: { still: "velmont/desktop", alt: "Velmont Design home page: Commercial interiors built to the highest standard" },
    screens: [
      { still: "velmont/desktop", alt: "Velmont Design home page: Commercial interiors built to the highest standard" },
      { still: "velmont/desktop-2", alt: "The studio section of the Velmont Design website" },
      { still: "velmont/mobile", alt: "The Velmont Design website on a phone" },
    ],
    ground: "#23211f",
    links: [{ label: "Visit velmontdesign.com", url: "https://www.velmontdesign.com" }], services: ["web-technology"],
  },
  {
    slug: "zingara", name: "Zingara", types: ["digital"], sector: "hospitality",
    kind: "Restaurant", status: "Live",
    line: "The art of white biryani.",
    scope: ["Website design", "Copy", "Ordering links"],
    description: "Restaurant website for Zingara, known for Mysore-style white biryani. Work by ARC Labs, Bengaluru.",
    cover: { still: "zingara/desktop", alt: "Zingara home page with a steaming pot of white biryani" },
    screens: [
      { still: "zingara/desktop", alt: "Zingara home page with a steaming pot of white biryani" },
      { still: "zingara/desktop-2", alt: "The story section of the Zingara website" },
      { still: "zingara/mobile", alt: "The Zingara website on a phone" },
    ],
    ground: "#1C1A18",
    links: [{ label: "Visit zingararestaurant.co.in", url: "https://www.zingararestaurant.co.in" }], services: ["web-technology"],
  },
  {
    slug: "assetly", name: "Assetly", types: ["digital"], sector: "b2b",
    kind: "Asset leasing", status: "Live",
    line: "Access assets. Preserve capital. Keep growing.",
    scope: ["Website design", "Content structure", "Development"],
    description: "Website for Assetly, a business asset-leasing company. Work by ARC Labs, Bengaluru.",
    cover: { still: "assetly/desktop-2", alt: "Assetly page comparing leasing, loans and purchase" },
    screens: [
      { still: "assetly/desktop", alt: "Assetly home page: The lighter balance sheet" },
      { still: "assetly/desktop-2", alt: "Assetly page comparing leasing, loans and purchase" },
      { still: "assetly/mobile", alt: "The Assetly website on a phone" },
    ],
    ground: "#dcd8c4",
    links: [{ label: "Visit assetly.lease", url: "https://assetly.lease" }], services: ["web-technology"],
  },
  {
    slug: "fitness-garage", name: "Fitness Garage", types: ["digital"], sector: "fitness",
    kind: "Gym", status: "Live",
    line: "Train better. Move stronger.",
    scope: ["Website design", "Trial booking", "Development"],
    description: "Website for Fitness Garage, a Bengaluru gym, with programs, plans and WhatsApp trial booking. Work by ARC Labs.",
    cover: { still: "fitness-garage/desktop", alt: "Fitness Garage Bengaluru home page with the gym floor in black and white" },
    screens: [
      { still: "fitness-garage/desktop", alt: "Fitness Garage home page with the gym floor in black and white" },
      { still: "fitness-garage/desktop-2", alt: "The welcome section of the Fitness Garage website" },
      { still: "fitness-garage/mobile", alt: "The Fitness Garage website on a phone" },
    ],
    ground: "#0c0c0c",
    links: [{ label: "Visit fitness-garage.in", url: "https://www.fitness-garage.in" }], services: ["web-technology"],
  },
  {
    slug: "aivora-india", name: "Aivora India", types: ["digital"], sector: "b2b",
    kind: "Business solutions", status: "Live",
    line: "Making everyday business workflows simpler.",
    scope: ["Website design", "Product catalogue", "Development"],
    description: "Website for Aivora India, a business and labelling solutions company. Work by ARC Labs, Bengaluru.",
    cover: { still: "aivora-india/desktop", alt: "Aivora India home page showing label printers" },
    screens: [
      { still: "aivora-india/desktop", alt: "Aivora India home page showing label printers" },
      { still: "aivora-india/desktop-2", alt: "Product categories on the Aivora India website" },
    ],
    ground: "#12467D",
    links: [{ label: "Visit aivoraindia.com", url: "https://www.aivoraindia.com" }], services: ["web-technology"],
  },
  {
    slug: "nuanse", name: "NUANSE Studio", types: ["digital"], sector: "b2b",
    kind: "Brand studio", status: "Live",
    line: "A considered presence for a studio built on detail.",
    scope: ["Website design", "Audit flow", "Development"],
    description: "Website for NUANSE Studio, a Bangalore brand studio, with an eight-question brand audit. Work by ARC Labs.",
    cover: { still: "nuanse/desktop", alt: "NUANSE Studio home page: We design websites for businesses that refuse to be ordinary" },
    screens: [
      { still: "nuanse/desktop", alt: "NUANSE Studio home page: We design websites for businesses that refuse to be ordinary" },
    ],
    ground: "#e4dccd",
    links: [{ label: "Visit thenuanse.com", url: "https://thenuanse.com/" }], services: ["web-technology"],
  },
];

/* Work without its own case page. It lives in full on a collection page. */
export const records = [
  { slug: "cub-and-co", name: "Cub & Co", types: ["brand"], sector: "retail", kind: "Kidswear", status: "Completed", line: "A full identity in thirteen colourways, from swing tag to storefront.", href: "/work/brand-identity/#cub-and-co", image: { src: "/assets/brand-kits/cub-preview.webp", alt: "Cub & Co brand identity applications" } },
  { slug: "sandune", name: "SanDune", types: ["brand"], sector: "retail", kind: "Fashion", status: "Completed", line: "A line system that runs from the logo to the packaging.", href: "/work/brand-identity/#sandune", image: { src: "/assets/brand-kits/sandune-preview.webp", alt: "SanDune brand identity applications" } },
  { slug: "svojas", name: "Svojas", types: ["social"], sector: "retail", kind: "Jewellery", status: "Earlier work", line: "Jewellery seen up close, then worn and styled.", href: "/work/social-campaigns/#svojas", image: { src: "/assets/growth/svojas-posts.webp", alt: "Three Svojas posts: a quote card, a model wearing gold earrings and an arm cuff, and the brand sign" } },
  { slug: "iconic-bengaluru", name: "Iconic Bengaluru", types: ["social"], sector: "hospitality", kind: "City discovery page", status: "Earlier work", line: "Local places, food and city life.", href: "/work/social-campaigns/#iconic-bengaluru", image: { src: "/assets/growth/iconic-bengaluru-posts.webp", alt: "Three Iconic Bengaluru posts: a video offer, a sleeper train and a cafe in JP Nagar" } },
  { slug: "the-shallot-kitchen", name: "The Shallot Kitchen", types: ["social"], sector: "hospitality", kind: "Restaurant", status: "Earlier work", line: "Short food videos for a Bengaluru restaurant.", href: "/work/social-campaigns/#the-shallot-kitchen", image: { src: "/assets/growth/the-shallot-kitchen-posts.webp", alt: "Three posts by The Shallot Kitchen showing the outlet and plates of biryani" } },
];

export const bySlug = (slug) => work.find((w) => w.slug === slug);
export const countFor = (type) => [...work, ...records].filter((w) => !type || w.types.includes(type)).length;
