/* Single source of truth for the Work section. scripts/site/build.mjs renders
   it into /work/. Only the fields here are published; anything unconfirmed
   belongs in TODO.md, never in this file.

   To add a client: add an entry, put its media in /media/work/<slug>/
   (scripts/media/work.mjs), then run `npm run build`.

   types   social | photo | digital | brand  (first one is the lead collection)
   sector  hospitality | retail | fitness | b2b
   status  Ongoing | In progress | Live | Ready for launch | Completed | Earlier work
   cover   { still } or { film } plus alt, ratio (grid crop) and span (columns)
   story   blocks: wide, pair, trio, reels, posters, screens, words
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
    brief: "People already love the food at Melukote Cafe. The content needed to make you hungry before you had read a word.",
    approach: "We film in the kitchen while it works: batter hitting the tawa, vadas turning in hot oil, a leaf meal filling up one spoon at a time. The camera stays on hands and food, and the edit follows the cooking.",
    story: [
      { pair: [
        { still: "melukote/cone-dosa", alt: "A cone dosa standing on a banana leaf with sambar and chutney" },
        { still: "melukote/rice-bowl", alt: "Fried rice in a steel bowl on a wooden table" },
      ] },
      { reels: [
        { film: "melukote/dosa-reel", title: "From batter to plate", alt: "Reel: a masala dosa made from start to finish" },
        { film: "melukote/leaf-reel", title: "The leaf meal", alt: "Reel: a banana leaf meal being served and eaten" },
      ], note: "Two reels, shot and cut by ARC Labs." },
      { wide: { still: "melukote/spread", alt: "Starters, noodles and rice shared across a wooden table" } },
      { trio: [
        { still: "melukote/gobi", alt: "Crisp fried starter on a banana leaf plate" },
        { still: "melukote/coffee-cup", alt: "Filter coffee in a steel tumbler and davara" },
        { still: "melukote/noodles", alt: "Noodles in a hammered steel bowl" },
      ] },
    ],
    deliverables: ["Instagram reels, filmed in the kitchen", "Dish photography", "Editing and colour", "Social content planning"],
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
    brief: "Tesorio has an open-air garden and a wood-fired oven, and a long menu to introduce. Every post had to feel like sitting at that table.",
    approach: "We photographed the menu where it is eaten, on the dark wood tables with the garden behind. Around the photographs we built the posters: loud colour for launches, quieter ones for the story of the dough.",
    story: [
      { posters: [
        { still: "tesorio/poster-goat", alt: "Campaign poster for Tesorio: a pizza on a yellow and red ground" },
        { still: "tesorio/poster-fizz", alt: "Campaign poster for Tesorio: Pick your fizz, three kombucha bottles" },
        { still: "tesorio/poster-shake", alt: "Campaign poster for Tesorio: a cheesecake shake on pink" },
        { still: "tesorio/poster-first-slice", alt: "New Year poster for Tesorio: the first slice of 2027" },
      ], ground: "#7a1a12", note: "New menu and New Year campaign posters. Food in posters is styled artwork." },
      { trio: [
        { still: "tesorio/pepperoni", alt: "Pepperoni pizza on a round wooden board" },
        { still: "tesorio/burrata", alt: "Burrata salad on a wooden table in the garden" },
        { still: "tesorio/berry-mint", alt: "A deep pink berry drink with mint and pomegranate, garden behind" },
      ] },
      { wide: { still: "tesorio/brownie-wide", alt: "A brownie with ice cream and chocolate sauce in a cast-iron pan" } },
      { posters: [
        { still: "tesorio/dictionary-english", alt: "Tesorio dictionary post in English" },
        { still: "tesorio/dictionary-kannada", alt: "Tesorio dictionary post in Kannada" },
        { still: "tesorio/dictionary-italian", alt: "Tesorio dictionary post in Italian" },
      ], ground: "#c98a2b", note: "One word, three languages." },
      { trio: [
        { still: "tesorio/coffee", alt: "A cappuccino with a chocolate pattern and coffee beans" },
        { still: "tesorio/cannelloni", alt: "Baked cannelloni with toast on a white plate" },
        { still: "tesorio/kiwi", alt: "A tall kiwi cooler in the garden" },
      ] },
      { posters: [
        { still: "tesorio/poster-48", alt: "Carousel cover for Tesorio: 48 hours, one perfect slice" },
        { still: "tesorio/poster-mix", alt: "Carousel slide: The mix, it starts with four ingredients" },
        { still: "tesorio/poster-rest", alt: "Carousel slide: The rest, dough at 0, 12, 24 and 48 hours" },
        { still: "tesorio/poster-making", alt: "Carousel slide: The making, a pizza topped in four stages" },
      ], ground: "#24110a", note: "The sourdough story, a four-part carousel. Styled artwork, not menu photography." },
    ],
    deliverables: ["Menu and dish photography", "Instagram reels and carousels", "New menu campaign", "Poster and standee design"],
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
    brief: "A new cafe has one chance to feel familiar. Nook 43 opened with a mosaic wall, a room full of plants and very good lamps. People needed to see it before they visited.",
    approach: "We shot the room after dark, when it looks its best, and kept every colour warm. Menus change with the hour: a light one for the day, a dark one for the evening. A wavy check runs under everything, cream by day and rust after dark.",
    story: [
      { posters: [
        { still: "nook-43/ig-lamps", alt: "Instagram post for Nook 43: lamps on, kaapi poured" },
        { still: "nook-43/poster-corner", alt: "Nook 43 poster: A cozy corner cafe, with a croissant and a speaker" },
        { still: "nook-43/poster-tres-leches", alt: "Nook 43 poster: rose milk tres leches" },
      ], ground: "#3a1d10", pattern: "nook-43/check-rust", note: "Campaign posters on the evening check." },
      { pair: [
        { still: "nook-43/mural", alt: "A mosaic mural of a woman with red flowers in her hair" },
        { still: "nook-43/latte-check", alt: "A latte in window light on the cream Nook 43 check" },
      ] },
      { wide: { still: "nook-43/bar-lamps", alt: "The Nook 43 bar at night, with warm lamps on slatted wood" } },
      { trio: [
        { still: "nook-43/croissant", alt: "A benne masala croissant at Nook 43" },
        { still: "nook-43/tres-leches", alt: "Rose milk tres leches at Nook 43" },
        { still: "nook-43/latte-cookies", alt: "A latte served with cookies at Nook 43" },
      ] },
      { posters: [
        { still: "nook-43/swirl-cup", alt: "Campaign artwork: latte art stretched into a cream and coffee swirl" },
        { still: "nook-43/ig-corner", alt: "Instagram post for Nook 43: It started with a corner" },
        { still: "nook-43/ig-pincode", alt: "Instagram post for Nook 43: And the 43? 560043" },
        { still: "nook-43/swirl-crema", alt: "Campaign artwork: latte art stretched into an orange crema swirl" },
      ], ground: "#e6d6b8", pattern: "nook-43/check-brass", note: "Coffee artwork and launch posts." },
      { trio: [
        { still: "nook-43/logo-espresso", alt: "Nook 43 logo in brass on espresso" },
        { still: "nook-43/logo-rust", alt: "Nook 43 logo in cream on rust" },
        { still: "nook-43/logo-cream", alt: "Nook 43 logo in espresso on cream" },
      ], note: "Brand colourways." },
    ],
    deliverables: ["Brand kit and patterns", "Interior and coffee photography", "Campaign posters and social posts", "Day and evening menu design", "Launch reels"],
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
    brief: "A new bar and kitchen opening just before Christmas needed to look established from day one, with a different reason to visit each week.",
    approach: "The crest was already strong, so we built around it: a maroon and gold world with its own fan and lattice patterns. Each occasion then got one poster with one idea, big enough to read from across the street.",
    story: [
      { posters: [
        { still: "quarter-stories/poster-hohoho", alt: "Christmas poster for Quarter Stories in red: Ho ho ho" },
        { still: "quarter-stories/poster-ribbon", alt: "Christmas poster for Quarter Stories: a gold ribbon tree rising from a coupe glass" },
        { still: "quarter-stories/poster-whisky", alt: "Christmas poster for Quarter Stories in green" },
      ], ground: "#3a0a12", pattern: "quarter-stories/pattern-lattice", tile: 300, note: "Christmas posters on the brand lattice. Drinks shown are illustrative." },
      { wide: { still: "quarter-stories/spread", alt: "A dark marble table covered in shared plates and colourful drinks at Quarter Stories" } },
      { pair: [
        { still: "quarter-stories/poster-2027", alt: "New Year 2027 poster for Quarter Stories with a mirror ball" },
        { still: "quarter-stories/poster-martini", alt: "Black and gold New Year 2027 poster for Quarter Stories" },
      ], note: "New Year’s Eve." },
      { pair: [
        { still: "quarter-stories/whiskypedia", alt: "The neon Whiskypedia sign over the bar" },
        { still: "quarter-stories/blue", alt: "A blue cocktail with lime on a bar mat" },
      ] },
    ],
    deliverables: ["Christmas and New Year posters", "Brand patterns and lockups", "Food, drink and interior shoots", "Social content"],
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
    brief: "LMF is building a coaching business that lives online. It needs one identity and one place where people can find a plan, sign up and train.",
    approach: "We are designing the brand and the product side by side, so the type, colour and tone on the first page carry through to the training screens.",
    story: [
      { wide: { still: "lmf/board", alt: "LMF brand board showing logo, type and colour" } },
      { pair: [
        { still: "lmf/pattern-plate", alt: "LMF brand pattern: brushed steel plates with a red line" },
        { still: "lmf/pattern-compass", alt: "LMF brand pattern: a slanted grid with rings, ticks and red bars" },
      ], note: "Two patterns from the brand kit." },
      { words: "This project is still being built. What you see here is design work, not a live website." },
    ],
    deliverables: ["Brand guidelines", "Website and mobile interface design", "Platform planning"],
    links: [], services: ["web-technology", "branding-creative-design"],
  },
  {
    slug: "the-possah", legacy: "the-possah", name: "The Possah", types: ["digital"], sector: "retail",
    kind: "Fashion e-commerce", status: "Ready for launch",
    line: "Modern Indian fashion, made to be discovered.",
    scope: ["E-commerce", "Product storytelling", "Payments"],
    description: "E-commerce website for The Possah, a contemporary Indian fashion label. Work by ARC Labs, Bengaluru.",
    cover: { still: "the-possah/desktop-2", alt: "New arrivals on The Possah's online store" },
    brief: "A contemporary Indian fashion label needed a store where products are discovered, not just listed.",
    approach: "Shoppers browse by mood and occasion, so the store does too. Category navigation, product stories and a made-to-measure flow lead to a short checkout.",
    ground: "#1F3A2D",
    deliverables: ["Online store design and build", "Category and product pages", "Made-to-measure flow", "Payments"],
    links: [{ label: "Visit thepossah.com", url: "https://thepossah.com" }], services: ["web-technology"],
  },
  {
    slug: "velmont", name: "Velmont Design", types: ["digital"], sector: "b2b",
    kind: "Commercial interiors", status: "Live",
    line: "Defining spaces. Delivering everything around them.",
    scope: ["Website design", "Portfolio structure", "Development"],
    description: "Portfolio-led website for Velmont Design, a turnkey commercial interiors company. Work by ARC Labs, Bengaluru.",
    cover: { still: "velmont/desktop", alt: "Velmont Design home page: Commercial interiors built to the highest standard" },
    brief: "A turnkey interiors company working across workplace, healthcare and hospitality needed a site that shows its full scope before a client ever calls.",
    approach: "The work comes first, then the scope, then one step to enquire. A quiet stone and charcoal palette and large type leave the talking to the photography.",
    ground: "#23211f",
    deliverables: ["Website design and build", "Project portfolio", "Enquiry path on every page"],
    links: [{ label: "Visit velmontdesign.com", url: "https://www.velmontdesign.com" }], services: ["web-technology"],
  },
  {
    slug: "zingara", name: "Zingara", types: ["digital"], sector: "hospitality",
    kind: "Restaurant", status: "Live",
    line: "The art of white biryani.",
    scope: ["Website design", "Copy", "Ordering links"],
    description: "Restaurant website for Zingara, known for Mysore-style white biryani. Work by ARC Labs, Bengaluru.",
    cover: { still: "zingara/desktop", alt: "Zingara home page with a steaming pot of white biryani" },
    brief: "A restaurant with a rare dish, Mysore-style white biryani, needed a site as distinctive as its food.",
    approach: "The site leads with the dish and its history, then the menu. Ordering on Swiggy, Zomato or WhatsApp is always one tap away.",
    ground: "#1C1A18",
    deliverables: ["Website design and build", "Heritage-led copy", "Menu presentation", "Swiggy, Zomato and WhatsApp ordering"],
    links: [{ label: "Visit zingararestaurant.co.in", url: "https://www.zingararestaurant.co.in" }], services: ["web-technology"],
  },
  {
    slug: "assetly", name: "Assetly", types: ["digital"], sector: "b2b",
    kind: "Asset leasing", status: "Live",
    line: "Access assets. Preserve capital. Keep growing.",
    scope: ["Website design", "Content structure", "Development"],
    description: "Website for Assetly, a business asset-leasing company. Work by ARC Labs, Bengaluru.",
    cover: { still: "assetly/desktop-2", alt: "Assetly page comparing leasing, loans and purchase" },
    brief: "An asset-leasing company needed to explain a financial idea simply: get equipment without tying up capital.",
    approach: "The benefit comes first and the process second. Lease, loan and purchase sit side by side, so the difference is visible before it is explained.",
    ground: "#dcd8c4",
    deliverables: ["Website design and build", "Plain-language content", "Comparison views", "Enquiry flow"],
    links: [{ label: "Visit assetly.lease", url: "https://assetly.lease" }], services: ["web-technology"],
  },
  {
    slug: "fitness-garage", name: "Fitness Garage", types: ["digital"], sector: "fitness",
    kind: "Gym", status: "Live",
    line: "Train better. Move stronger.",
    scope: ["Website design", "Trial booking", "Development"],
    description: "Website for Fitness Garage, a Bengaluru gym, with programs, plans and WhatsApp trial booking. Work by ARC Labs.",
    cover: { still: "fitness-garage/desktop", alt: "Fitness Garage Bengaluru home page with the gym floor in black and white" },
    brief: "A Bengaluru gym needed its programs, memberships and enquiries in one place.",
    approach: "People choose a gym quickly, on their phone. One page shows every program and plan, and books a free trial over WhatsApp.",
    ground: "#0c0c0c",
    deliverables: ["Website design and build", "Program and membership pages", "WhatsApp trial booking", "Google reviews"],
    links: [{ label: "Visit fitness-garage.in", url: "https://www.fitness-garage.in" }], services: ["web-technology"],
  },
  {
    slug: "aivora-india", name: "Aivora India", types: ["digital"], sector: "b2b",
    kind: "Business solutions", status: "Live",
    line: "Making everyday business workflows simpler.",
    scope: ["Website design", "Product catalogue", "Development"],
    description: "Website for Aivora India, a business and labelling solutions company. Work by ARC Labs, Bengaluru.",
    cover: { still: "aivora-india/desktop", alt: "Aivora India home page showing label printers" },
    brief: "A business-solutions company needed to explain its offering clearly and make the next step easy.",
    approach: "Buyers arrive knowing the job, not the model number. Products are grouped by use, with one clear message and one clear action on each page.",
    ground: "#12467D",
    deliverables: ["Website design and build", "Product categories", "Enquiry path"],
    links: [{ label: "Visit aivoraindia.com", url: "https://www.aivoraindia.com" }], services: ["web-technology"],
  },
  {
    slug: "nuanse", name: "NUANSE Studio", types: ["digital"], sector: "b2b",
    kind: "Brand studio", status: "Live",
    line: "A considered presence for a studio built on detail.",
    scope: ["Website design", "Audit flow", "Development"],
    description: "Website for NUANSE Studio, a Bangalore brand studio, with an eight-question brand audit. Work by ARC Labs.",
    cover: { still: "nuanse/desktop", alt: "NUANSE Studio home page: We design websites for businesses that refuse to be ordinary" },
    brief: "A brand studio working across strategy, identity, websites, content and film needed one clear place to bring it all together.",
    approach: "The work leads. Services and approach follow, and an eight-question brand audit turns interest into a conversation.",
    ground: "#e4dccd",
    deliverables: ["Website design and build", "Selected projects", "Brand audit flow"],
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
