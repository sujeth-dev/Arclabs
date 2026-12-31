/* The seven services. Rendered to /services/ and one page each.
   `search` is the description shown in search results.
   `needs` are the enquiry values each service preselects on /contact/. */
export const pillars = [
  { name: "Design", line: "Give the idea its shape.", services: ["branding-creative-design", "photography-film"] },
  { name: "Build", line: "Make it real.", services: ["web-technology"] },
  { name: "Grow", line: "Put it in front of people.", services: ["social-media-marketing", "creators-rush", "performance-marketing", "google-setup-seo"] },
];

export const services = [
  {
    slug: "social-media-marketing", name: "Social Media Marketing", need: "social-media",
    search: "Social media management in Bengaluru: a monthly calendar, reels, posts, captions, publishing and a report in plain words. For cafes, shops and local brands.",
    line: "A page people want to follow, planned, made and posted for you.",
    helps: "You post when you remember to, and it shows. We give your page a clear idea, a regular schedule and work that looks like it came from one place.",
    deliverables: ["Audience and competitor research", "Content pillars and a monthly calendar", "Reels, posts, carousels and stories", "Creative direction and copy", "Publishing and community replies", "A monthly report in plain words"],
    supply: ["Access to your accounts", "One person who can approve work", "Time on site for shoots"],
    engagement: ["Ongoing", "Campaign"], examples: ["tesorio", "melukote-cafe", "quarter-stories"],
    note: "Follower growth depends on many things we don’t control, so we report what happened rather than promise a number.",
  },
  {
    slug: "creators-rush", name: "Creators Rush", need: "creators-rush", href: "/creators-rush/",
    line: "The right creators, briefed properly, from first message to final report.",
    engagement: ["Campaign", "Ongoing"], examples: [],
  },
  {
    slug: "performance-marketing", name: "Performance Marketing", need: "paid-ads",
    search: "Meta and Google ads managed in Bengaluru: audience and offer planning, ad design and copy, landing page direction, testing and conversion tracking.",
    line: "Meta and Google ads with a clear offer and somewhere good to land.",
    helps: "Boosting a post is not a campaign. We start with who you want, what you are offering and what they should do next, then build the ads around that.",
    deliverables: ["Meta and Google campaign setup", "Audience and offer planning", "Ad creative and copy", "Landing page direction", "Creative testing and retargeting", "Conversion tracking and reporting"],
    supply: ["An ad budget, paid directly to the platform", "Your offer and any limits on it", "Access to your ad accounts and website"],
    engagement: ["Campaign", "Ongoing"], examples: ["quarter-stories"], examplesTitle: "Campaign posters we made.",
    note: "Your ad spend is separate from our fee. We don’t guarantee a return; we do show you where the money went.",
  },
  {
    slug: "google-setup-seo", name: "Google Setup & SEO", need: "seo",
    search: "Google Business Profile, Maps and SEO for Bengaluru businesses: setup, hours and photos, help with reviews, and pages that answer what customers search for.",
    line: "Be there, and be right, when someone nearby is searching.",
    helps: "Before people visit or call, they search. We make sure your listing, your website and the facts about your business all agree.",
    deliverables: ["Google Business Profile setup and verification, with you as owner", "Hours, menu, services, categories and photos", "Maps and local search", "Help replying to reviews", "Technical and on-page SEO", "Search Console, analytics and content updates"],
    supply: ["Your business details and proof of address", "Access to your website and domain", "Photos, or a shoot with us"],
    engagement: ["Project", "Ongoing"], examples: ["zingara", "fitness-garage"], examplesTitle: "Local websites we built.",
    note: "Nobody can guarantee a Google ranking. We work on the things that are known to help and report what changes.",
    extra: "seo",
  },
  {
    slug: "photography-film", name: "Photography & Film", need: "art-film",
    search: "Food, menu, product and interior photography in Bengaluru, with reels and brand films. Shot on location and edited for your menu, website and social pages.",
    line: "Food, spaces and people, shot where they actually are.",
    hero: { still: "tesorio/table-wide", alt: "Garlic bread on a wooden board, surrounded by nine small pots of toppings" },
    helps: "One good shoot can feed your menu, your website and your posts. We plan it that way from the start.",
    deliverables: ["Menu and catalogue photography", "Food and drink", "Product and e-commerce", "Interiors", "Brand and campaign films", "Reels", "Retouching, editing and exports for every format"],
    supply: ["The space, the product and someone who knows both", "A shot list we agree together", "Permission from anyone who appears"],
    engagement: ["Project", "Ongoing"], examples: ["tesorio", "nook-43", "melukote-cafe", "quarter-stories"],
    note: "For catalogues we shoot on plain backgrounds with matching angles. For everything else, we prefer the real place.",
  },
  {
    slug: "branding-creative-design", name: "Branding & Creative Design", need: "branding-design",
    search: "Logo design, brand guidelines, menus, packaging and signage in Bengaluru. One identity that holds together everywhere people meet your business.",
    line: "An identity that holds together everywhere people meet it.",
    helps: "A logo is the start. We build the system around it, then make the things your customers actually hold, read and photograph.",
    deliverables: ["Brand strategy and identity", "Logo design and guidelines", "Menus, including QR menus", "Packaging and catalogues", "Signage and print", "Social and campaign creatives"],
    supply: ["Whatever you have today, good or bad", "Who you want to reach", "A decision-maker in the room"],
    engagement: ["Project"], examples: ["tesorio", "nook-43", "lmf"],
    more: [{ label: "Cub & Co and SanDune identities", url: "/work/brand-identity/" }],
  },
  {
    slug: "web-technology", name: "Web & Technology", need: "websites",
    search: "Website design, online stores, booking systems, client portals and automation in Bengaluru, designed and built by one team around how your business runs.",
    line: "Websites, stores and systems built around how the business runs.",
    helps: "Sometimes you need a page that explains what you do. Sometimes you need the tool that does it. We design and build both.",
    deliverables: ["Marketing websites", "E-commerce and payments", "Bookings and digital menus", "Client portals and internal tools", "CRM setup", "AI workflows and automation", "Analytics and maintenance"],
    supply: ["Your content, or time to make it with us", "Domain and hosting access", "A walk through how you work today"],
    engagement: ["Project", "Ongoing"], examples: ["the-possah", "velmont", "zingara", "fitness-garage"],
  },
];
export const serviceBySlug = (slug) => services.find((s) => s.slug === slug);
export const serviceHref = (s) => s.href || `/services/${s.slug}/`;
