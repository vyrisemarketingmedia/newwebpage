export const siteConfig = {
  name: "Aureliya",
  legalName: "Aureliya Marketing Media",
  tagline: "Where Creativity Meets Strategy — and Brands Rise",
  description:
    "Aureliya Marketing Media helps brands grow through strategy, content, video production, influencer marketing, branding, performance campaigns, and premium digital experiences.",
  url: "https://aureliyamarketing.com",
  ogImage: "/content/Aureliya Logo with bg.jpeg",
  email: "founder@aureliyamarketing.com",
  phone: "+91 99866 75508",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+91 99866 75508",
  location: "Based in Bangalore",
  socialLinks: {
    instagram: "https://www.instagram.com/vyrise_media/",
    linkedin: "https://www.linkedin.com/company/vyrise-marketing-media/",
    youtube: "#",
  },
};

export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export const socialPlatforms = [
  { label: "Instagram", href: siteConfig.socialLinks.instagram },
  { label: "YouTube", href: siteConfig.socialLinks.youtube },
  { label: "LinkedIn", href: siteConfig.socialLinks.linkedin },
].filter((platform) => platform.href && platform.href !== "#");

export function buildWhatsAppHref(message = "Hello Aureliya, I would like to discuss a project.") {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return digits ? `https://wa.me/${digits}?text=${text}` : "/contact";
}

export const heroSlides = [
  {
    image: "/content/hero-slide1.png",
    eyebrow: "Build. Scale. Dominate.",
    title: "Your growth partner in marketing, media, and innovation.",
    description:
      "We help brands grow with strategy, content, video production, influencer collaborations, and performance marketing that deliver real results.",
    ctaPrimary: "Get Started",
    ctaSecondary: "Let's Grow Your Brand",
  },
  {
    image: "/content/hero-slide2.png",
    eyebrow: "Strategy + Creativity + Execution",
    title: "One integrated team for brand growth, paid media, and standout content.",
    description:
      "From growth strategy to ad creatives, podcast production, company branding, and funnel building, Aureliya handles the full system.",
    ctaPrimary: "Explore Services",
    ctaSecondary: "View Portfolio",
  },
  {
    image: "/content/hero-slide3.png",
    eyebrow: "End-to-end growth partner",
    title: "Clarity, content, and campaigns built to move brands forward.",
    description:
      "We work with startups, ambitious founders, and scaling businesses that need premium execution without juggling multiple vendors.",
    ctaPrimary: "Book Strategy Call",
    ctaSecondary: "Contact Us",
  },
];

export const heroStats = [
  { value: "10", label: "Service capabilities under one brand" },
  { value: "07", label: "Recognizable collaboration names from the deck" },
  { value: "01", label: "Growth partner from strategy to scaling" },
];

export const credibilityPillars = [
  {
    title: "Clarity over noise",
    description:
      "Aureliya was built because too many brands were stuck in random content, trend chasing, and strategies that looked active without actually driving growth.",
  },
  {
    title: "Creative that performs",
    description:
      "From reels and podcasts to websites and conversion campaigns, the work is designed to look premium while still moving people toward action.",
  },
  {
    title: "Execution without fragmentation",
    description:
      "Strategy, production, content, design, influencer coordination, funnels, and paid media sit inside one system instead of being split across vendors.",
  },
];

export const collaborations = [
  "Franck Provost",
  "Indian Tea Bar",
  "3M India",
  "Shell India",
  "Venesta",
  "Sharadha koota",
  "MotherHood",
];

export const testimonials = [
  {
    image: "/content/portfolio-franck-provost1.png",
    name: "Brand marketing lead",
    role: "Illustrative testimonial pending client approval",
    quote:
      "Aureliya helped us bring strategy, creative direction, and campaign execution into one cleaner system. The work looked more premium and the entire rollout felt much more coordinated.",
  },
  {
    image: "/content/portfolio-indian-tea-bar.png",
    name: "Founder-led hospitality team",
    role: "Illustrative testimonial pending client approval",
    quote:
      "What stood out most was the balance between presentation and performance. The brand finally felt polished without losing speed, clarity, or campaign focus.",
  },
  {
    image: "/content/portfolio-3m-india.png",
    name: "Enterprise collaboration team",
    role: "Illustrative testimonial pending client approval",
    quote:
      "The process was structured, collaborative, and far easier to manage than coordinating multiple external partners. Aureliya made the communication and delivery feel much more dependable.",
  },
];

export const services = [
  {
    slug: "brand-growth-strategy",
    image: "/content/service-brand-growth-strategy.png",
    shortLabel: "Growth Strategy",
    title: "Brand growth strategy built around positioning, planning, and scalable execution",
    summary:
      "We help brands grow with strategic direction across positioning, audience research, funnel planning, campaign structure, and founder visibility.",
    excerpt:
      "Strategy for businesses that need clarity before they scale content, paid media, and branding.",
    deliverables: [
      "Brand positioning and identity direction",
      "Target audience and competitor analysis",
      "Content and social media strategy",
      "Campaign planning and execution support",
      "Lead generation and funnel strategy",
      "Founder personal branding direction",
    ],
    outcomes: [
      "Clearer market positioning",
      "Stronger messaging across channels",
      "Smarter growth decisions before ad spend increases",
    ],
    mediaTitle: "Strategy decks, growth maps, and funnel frameworks",
    mediaDescription:
      "Use this section to showcase brand audits, growth plans, founder branding samples, and roadmap-style visuals.",
    featuredFormats: ["Brand audit snapshots", "Growth framework slides", "Funnel planning visuals"],
  },
  {
    slug: "performance-marketing",
    image: "/content/service-performance-marketing.png",
    shortLabel: "Performance Marketing",
    title: "Performance marketing focused on lead generation, conversion, and scalable ROI",
    summary:
      "We build Meta and Google campaigns with better targeting, stronger creative alignment, and performance-focused optimization from launch to scale.",
    excerpt:
      "Paid media systems for brands that need measurable growth, cleaner reporting, and more qualified leads.",
    deliverables: [
      "Meta Ads across Facebook and Instagram",
      "Google Ads for Search, Display, and YouTube",
      "Lead generation campaigns",
      "Audience targeting and retargeting",
      "Conversion-led ad planning",
      "ROI tracking and scaling support",
    ],
    outcomes: [
      "Stronger lead quality",
      "Better visibility across paid channels",
      "Clearer performance tracking and optimization",
    ],
    mediaTitle: "Campaign creative, reporting snapshots, and ad funnels",
    mediaDescription:
      "Place static ad creatives, dashboard screenshots, campaign snapshots, or before-and-after optimization breakdowns here.",
    featuredFormats: ["Meta ad creatives", "Google Ads preview", "Conversion funnel examples"],
  },
  {
    slug: "video-production",
    image: "/content/service-video-production.png",
    shortLabel: "Video Production",
    title: "End-to-end video production that gives your brand premium visual authority",
    summary:
      "From scripts to shoot execution, Aureliya creates high-quality brand videos, ad shoots, reels, podcasts, and YouTube content designed to drive recall and engagement.",
    excerpt:
      "High-impact video production for promos, campaigns, product launches, podcast setups, and social-first storytelling.",
    deliverables: [
      "Ad shoot production from concept to execution",
      "Commercial and brand video shoots",
      "Product and e-commerce shoot direction",
      "UGC and influencer-style production",
      "Podcast setup and production",
      "Reels and YouTube content production",
    ],
    outcomes: [
      "Stronger visual storytelling",
      "More premium brand perception",
      "More reusable assets across campaigns and social channels",
    ],
    mediaTitle: "Campaign reels, behind-the-scenes stills, and shoot showcases",
    mediaDescription:
      "This section is built to hold video embeds, thumbnails, still frames, and production snapshots from past brand work.",
    featuredFormats: ["Ad reel placeholder", "Shoot still gallery", "Podcast setup preview"],
  },
  {
    slug: "video-editing-design",
    image: "/content/service-video-editing-design.png",
    shortLabel: "Editing & Design",
    title: "AI-powered video editing and graphic design that sharpen every brand touchpoint",
    summary:
      "We handle post-production, short-form editing, motion graphics, podcast polishing, ad creatives, social visuals, and brand collateral design.",
    excerpt:
      "Creative post-production and design systems that make your content look more polished, current, and conversion-ready.",
    deliverables: [
      "Podcast editing and highlight creation",
      "Reels and short-form editing",
      "Ad creative editing",
      "YouTube long-form editing",
      "Motion graphics and animation",
      "Brand visuals, decks, and marketing collateral",
    ],
    outcomes: [
      "More polished campaign assets",
      "Higher content consistency",
      "Faster turnaround for creative variations",
    ],
    mediaTitle: "Before-and-after edits, motion frames, and design systems",
    mediaDescription:
      "Use these blocks to showcase transformed edits, animated graphics, campaign banners, and branded presentation decks.",
    featuredFormats: ["Motion graphic loop", "Ad creative set", "Pitch deck preview"],
  },
  {
    slug: "influencer-marketing",
    image: "/content/service-influencer-marketing.png",
    shortLabel: "Influencer Marketing",
    title: "Influencer marketing that aligns creators, content, and campaign goals",
    summary:
      "We source creators, structure collaborations, manage approvals, and track outcomes so influencer campaigns feel strategic instead of random.",
    excerpt:
      "Creator collaborations designed for reach, relevance, and better campaign coordination.",
    deliverables: [
      "Influencer sourcing and outreach",
      "Campaign planning and execution",
      "Content coordination and approvals",
      "UGC creator campaigns",
      "Performance tracking and reporting",
    ],
    outcomes: [
      "Stronger creator alignment",
      "Better campaign consistency",
      "More useful brand-led UGC for future marketing",
    ],
    mediaTitle: "Creator campaigns, UGC previews, and partnership highlights",
    mediaDescription:
      "Showcase influencer campaign moodboards, creator clips, UGC examples, and collaboration structures in this module.",
    featuredFormats: ["Creator campaign board", "UGC sample reel", "Collaboration summary"],
  },
  {
    slug: "company-branding",
    image: "/content/service-company-branding.png",
    shortLabel: "Company Branding",
    title: "Company branding systems that keep your business identity premium and consistent",
    summary:
      "We create logo systems, brand guidelines, stationery, kits, merchandise direction, and communication assets that help businesses feel more complete and established.",
    excerpt:
      "Brand identity work for companies that want consistency across digital, print, and physical touchpoints.",
    deliverables: [
      "Logo design and identity systems",
      "Brand guidelines and visual systems",
      "Business stationery and communication assets",
      "Welcome kits and onboarding kits",
      "Packaging, stickers, and merchandise direction",
      "Brochures, flyers, banners, and corporate assets",
    ],
    outcomes: [
      "Stronger brand consistency",
      "A more professional business presence",
      "Cleaner communication across every medium",
    ],
    mediaTitle: "Identity systems, welcome kits, and brand collateral",
    mediaDescription:
      "Show logo systems, stationery suites, brand guides, and packaging visuals in this visual section.",
    featuredFormats: ["Logo sheet", "Welcome kit mockup", "Brochure spread"],
  },
  {
    slug: "website-funnel-building",
    image: "/content/service-website-funnel-building.png",
    shortLabel: "Websites & Funnels",
    title: "Website and funnel building designed to convert attention into leads",
    summary:
      "We build business websites, landing pages, UI/UX-focused experiences, and sales funnels that support trust, performance marketing, and lead capture.",
    excerpt:
      "Conversion-oriented website and landing-page systems for businesses ready to grow online with more structure.",
    deliverables: [
      "Business websites and landing pages",
      "Sales funnels and lead generation systems",
      "UI/UX-focused design and development",
      "Technical setup across modern web stacks",
      "Hosting on Vercel, AWS, or Google Cloud",
    ],
    outcomes: [
      "Better inquiry flow",
      "Cleaner UX across devices",
      "Stronger alignment between traffic and conversion",
    ],
    mediaTitle: "Homepage visuals, funnel maps, and interaction showcases",
    mediaDescription:
      "Use this module for website screens, landing page captures, user flows, and funnel conversion diagrams.",
    featuredFormats: ["Website hero preview", "Landing page stack", "Lead funnel map"],
  },
  {
    slug: "content-writing",
    image: "/content/service-content-writing.png",
    shortLabel: "Content Writing",
    title: "Content writing that helps brands communicate clearly, emotionally, and persuasively",
    summary:
      "We create social captions, hooks, scripts, websites, blogs, ad copy, emails, and product messaging that connect with audiences and support conversion.",
    excerpt:
      "End-to-end content support for brands that need sharper language and more consistent communication.",
    deliverables: [
      "Social media captions, hooks, and scripts",
      "Ad copywriting",
      "Website content",
      "SEO blogs and articles",
      "Brand messaging and storytelling",
      "Email marketing and product descriptions",
    ],
    outcomes: [
      "More consistent brand messaging",
      "Stronger clarity across campaigns and websites",
      "Copy that supports both emotion and action",
    ],
    mediaTitle: "Messaging frameworks, web copy, and campaign writing samples",
    mediaDescription:
      "Display sample content frameworks, web sections, ad copy sets, blog layouts, or email sequences here.",
    featuredFormats: ["Content strategy board", "Website copy sample", "Email campaign preview"],
  },
  {
    slug: "technology-innovation",
    image: "/content/service-technology-innovation.png",
    shortLabel: "Technology",
    title: "Technology and innovation support for custom tools, applications, and digital systems",
    summary:
      "Aureliya also supports scalable digital tools, custom application thinking, and modern digital infrastructure that extends beyond content alone.",
    excerpt:
      "Technology-backed solutions for brands that want stronger digital systems, custom experiences, or podcast distribution support.",
    deliverables: [
      "Custom application development direction",
      "Scalable digital tool planning",
      "Podcast setup and distribution support",
      "Innovation-led solution recommendations",
    ],
    outcomes: [
      "More flexible business systems",
      "Better digital infrastructure support",
      "A stronger bridge between brand and technology",
    ],
    mediaTitle: "Product concepts, app flows, and digital tool previews",
    mediaDescription:
      "Use this area to present app prototypes, workflow diagrams, dashboard screens, or internal tool concepts.",
    featuredFormats: ["App concept frame", "Dashboard preview", "Workflow blueprint"],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Align",
    description:
      "We start by understanding your brand, growth bottlenecks, audience, and business goals so the work is built around what actually matters.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We shape the messaging, creative direction, channel strategy, and asset plan needed to give the brand a more premium and structured presence.",
  },
  {
    step: "03",
    title: "Execute",
    description:
      "Campaigns, content, video, branding, websites, and funnels move into production with clear ownership and cleaner execution speed.",
  },
  {
    step: "04",
    title: "Scale",
    description:
      "We optimize what is working, improve weak points, and help the business scale through performance, iteration, and sharper communication.",
  },
];

export const faqs = [
  {
    question: "What makes Aureliya different from a typical marketing agency?",
    answer:
      "Aureliya combines strategy, creativity, content, video production, influencer marketing, websites, and performance execution in one place, so brands do not have to coordinate multiple vendors.",
  },
  {
    question: "Do you work only with startups?",
    answer:
      "No. The service mix fits startups, founder-led businesses, scaling brands, and established companies that need a more modern and effective digital presence.",
  },
  {
    question: "Can you manage both content and performance marketing together?",
    answer:
      "Yes. That integrated approach is one of the strongest parts of the Aureliya model because it keeps messaging, visuals, and campaigns aligned.",
  },
  {
    question: "Do you support websites and funnels as well?",
    answer:
      "Yes. Aureliya offers business websites, landing pages, lead-generation systems, and UI/UX-focused digital experiences.",
  },
  {
    question: "Can this website later connect to a real AI chatbot and lead dashboard?",
    answer:
      "Yes. The current build includes a smaller chatbot shell, Supabase-ready lead storage, and a login/dashboard flow that can be secured and expanded later.",
  },
  {
    question: "How quickly can Aureliya start after the brief is shared?",
    answer:
      "Timelines depend on scope, but once the brief, goals, and approvals are clear, Aureliya is structured to move faster than fragmented multi-vendor setups.",
  },
  {
    question: "Can you support branding, content, ads, and websites together under one retainer?",
    answer:
      "Yes. That combined model is one of the strongest parts of Aureliya, because it keeps strategy, creative quality, campaign execution, and digital experience aligned under one system.",
  },
];

export const trustHighlights = [
  "Strategy, content, media, branding, and technology under one roof",
  "Collaborations listed with Franck Provost, 3M India, Shell India, and more",
  "Built for startups, ambitious brands, and scaling businesses",
];

export const aboutPrinciples = [
  {
    title: "No fluff, no jargon",
    description:
      "The brand voice from the client document is direct on purpose: clear ideas, strong execution, and real outcomes without unnecessary complexity.",
  },
  {
    title: "Purpose before presence",
    description:
      "Aureliya focuses on marketing that helps brands grow with purpose, not just look busy online.",
  },
  {
    title: "Smart work, not just hard work",
    description:
      "The logo story and brand philosophy are rooted in growth, clarity, smart systems, and step-by-step brand progress.",
  },
];

export const industries = [
  "Startups and emerging brands",
  "Beauty and lifestyle businesses",
  "Hospitality and food concepts",
  "Healthcare and wellness brands",
  "Retail and product-led businesses",
  "Enterprise and corporate teams",
];

export const contactDetails = [
  {
    label: "Business email",
    value: siteConfig.email,
    hint: "Use this for detailed briefs, proposal requests, and structured project onboarding conversations.",
  },
  {
    label: "Phone / WhatsApp",
    value: siteConfig.phone,
    hint: "Best for faster qualification, direct follow-ups, and WhatsApp-first conversations.",
  },
  {
    label: "Location",
    value: siteConfig.location,
    hint: "Aureliya is positioned from Bangalore while supporting premium brands, founders, and growing businesses beyond the city.",
  },
];

export const portfolioProjects = [
  {
    image: "/content/portfolio-franck-provost1.png",
    name: "Franck Provost",
    category: "Beauty / Premium salon brand",
    summary:
      "Brand-facing content, premium media direction, and polished campaign storytelling suitable for a high-end consumer audience.",
  },
  {
    image: "/content/portfolio-indian-tea-bar.png",
    name: "Indian Tea Bar",
    category: "Food & beverage",
    summary:
      "Creative support for a consumer-facing hospitality brand that benefits from stronger visual recall and social-first storytelling.",
  },
  {
    image: "/content/portfolio-3m-india.png",
    name: "3M India",
    category: "Enterprise / corporate",
    summary:
      "A credibility-building collaboration name that strengthens trust positioning for large-format brand and communication work.",
  },
  {
    image: "/content/portfolio-shell-india.png",
    name: "Shell India",
    category: "Enterprise / corporate",
    summary:
      "Shows ability to support recognizable brands with more structured communication, campaign, or creative requirements.",
  },
  {
    image: "/content/portfolio-venesta.png",
    name: "Venesta",
    category: "Brand collaboration",
    summary:
      "Included as part of the client collaboration list and represented in the portfolio system for future case-study expansion.",
  },
  {
    image: "/content/portfolio-sharadha-koota.png",
    name: "Sharadha koota",
    category: "Institution / community brand",
    summary:
      "Suitable for showcasing brand communication, digital storytelling, or community-facing content in future case studies.",
  },
  {
    image: "/content/portfolio-motherhood.png",
    name: "MotherHood",
    category: "Healthcare / wellness",
    summary:
      "Adds category breadth and trust for audiences evaluating Aureliya across multiple business verticals.",
  },
];

export const quickQuestions = [
  "I need help scaling my brand",
  "Can you handle ads and content together?",
  "We need a website and funnel",
  "I want influencer marketing support",
];

export const footerLinks = {
  company: navigationLinks,
  services: services.map((service) => ({
    href: `/services/${service.slug}`,
    label: service.shortLabel,
  })),
};
