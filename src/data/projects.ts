/**
 * Single source of truth for Orbit Dev Studios' shipped projects.
 *
 * Consumed by the Portfolio grid, the homepage Featured Projects section and
 * the Case Studies index + detail pages. Every fact here comes from the
 * project data that already existed in the codebase (industry, category,
 * description, tech stack, live URL, screenshots). Case-study copy is written
 * from those facts only. Anything that needs real client data (names,
 * metrics, testimonials) is left `undefined` and rendered as a visible
 * placeholder by the case-study UI, never filled with made-up values.
 */

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface CaseStudyContent {
  /** One-line summary used on cards, hero and meta description. */
  summary: string;
  /** Client name or a short, true description of the client. Hidden on the page when unknown. */
  client?: string;
  /** A real quote from the client. The feedback section is hidden until one exists. */
  testimonial?: { quote: string; author: string; role?: string };
  services: string[];
  challenge: string;
  objective: string;
  approach: string[];
  design: string;
  development: string;
  /** Qualitative, factual list of what was shipped. No numbers. */
  delivered: string[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  industry: string;
  /** Portfolio filter bucket. */
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  /** Brand mark shown on white in the Portfolio grid. */
  logo?: ProjectImage;
  /** Real site screenshot from /public/projects. */
  screenshot?: ProjectImage;
  /** Homepage "Featured Project" presentation (split title + long description). */
  featured?: {
    titleLead: string;
    titleAccent: string;
    description: string;
  };
  caseStudy: CaseStudyContent;
}

/** Shared `.chip-*` accent palette cycled across tech badges. */
export const TECH_CHIP_COLORS = ['amber', 'blue', 'purple', 'green', 'cyan'] as const;
export type TechChipColor = (typeof TECH_CHIP_COLORS)[number];

/** Portfolio grid filter buttons (order is part of the existing UI). */
export const PORTFOLIO_CATEGORIES = ['All', 'Architecture', 'Healthcare', 'Corporate', 'E-commerce', 'Wedding', 'Industrial', 'Education', 'AI & SaaS'];

const logo = (src: string, size: number, title: string): ProjectImage => ({
  src,
  width: size,
  height: size,
  alt: `${title} logo`,
});

export const projects: Project[] = [
  {
    id: 16,
    slug: 'netraiq',
    title: 'NetraIQ',
    industry: 'AI Video Analytics',
    category: 'AI & SaaS',
    description: 'Edge-AI video analytics that turns an ordinary office CCTV camera into a smart workspace sensor: people, visits, posture, objects and tables, analysed on a Raspberry Pi 5.',
    technologies: ['Python', 'YOLO11', 'Raspberry Pi 5', 'Next.js', 'Supabase'],
    // No public link: the live dashboard shows a real office.
    liveUrl: '',
    logo: { src: '/projects/netraiq-logo.webp', width: 900, height: 300, alt: 'NetraIQ logo' },
    caseStudy: {
      summary: 'Edge-AI video analytics that turns an existing CCTV camera into live occupancy, visit, activity and asset data, without cloud AI or a GPU.',
      services: ['AI & Computer Vision', 'Edge / IoT Development', 'Full-Stack Web Development', 'Dashboard Design'],
      challenge:
        'Most offices, cafeterias and shop floors already have cameras, but the footage is only watched after something goes wrong. Nobody knows how full a room really is, how long people stay, how tables and cabins are used or which equipment is in the room, unless someone counts by hand.',
      objective:
        'Turn a standard IP camera into a sensor that watches for you: analyse video on a small device in the room, send only counts and events to the cloud, and show managers the room live from any browser.',
      approach: [
        'Read the camera over RTSP and run all video analysis on a Raspberry Pi 5 in the room, with no cloud AI and no GPU.',
        'Detected people and objects with YOLO11 and tracked them with ByteTrack, so every person keeps an ID through the scene.',
        'Kept the same number for a person who leaves and returns, using body and clothing appearance, and the face when it is visible.',
        'Added pose-based posture and activity checks (sitting, standing, working on a laptop, using a phone), PPE checks and clothing descriptions.',
        'Built a smart-table mode that follows table state, seats and meal start and finish.',
        'Sent only counts and events to a Supabase database, and streamed live and raw video through a secure tunnel with no open ports on site.',
      ],
      design:
        'The dashboard leads with the numbers a manager asks first: who is in the room now, visitors today and peak occupancy. Visit logs, table states, room inventory and history charts sit one step below, with online/offline status always visible.',
      development:
        'Python on the edge device runs YOLO11 object and pose models, ByteTrack tracking, person re-identification and table monitoring, on a Raspberry Pi 5 connected to a standard Dahua IP camera. Results go to Supabase with real-time updates, and a Next.js dashboard on Vercel shows them on any device. On the Pi’s CPU alone it runs at about 1–2 frames per second, which suits occupancy and activity; an AI accelerator is the next step for real-time speed.',
      delivered: [
        'Working live installation: Raspberry Pi 5 with a Dahua IP camera',
        'Live occupancy, visitors today, peak occupancy and a visit log with entry/exit times and CSV export',
        'Returning-person recognition and total time per person per day',
        'Posture, activity, PPE and clothing description per person',
        'Room inventory counts and an object activity log',
        'Smart-table mode for seats, food and meal start/finish',
        'Camera-moved alert, live and raw video feeds and one-click recording on the device',
        'Live web dashboard with hourly and 30-day history',
      ],
    },
  },
  {
    id: 15,
    slug: 'dineiq',
    title: 'DineIQ',
    industry: 'Restaurant Analytics',
    category: 'AI & SaaS',
    description: 'AI restaurant analytics on the CCTV cameras a restaurant already has: visitor counts, table status, food detection and meal timing on one live dashboard.',
    technologies: ['Python', 'YOLO11', 'Computer Vision', 'Next.js', 'Supabase'],
    // Shown through a recorded demo; there is no public live site.
    liveUrl: '',
    logo: { src: '/projects/dineiq-logo.webp', width: 900, height: 507, alt: 'DineIQ logo: Smarter Restaurant Analytics' },
    caseStudy: {
      summary: 'Restaurant analytics that turns existing CCTV into live table, guest and meal data, without facial recognition.',
      services: ['AI & Computer Vision', 'Custom Model Training', 'Full-Stack Web Development', 'Dashboard Design'],
      challenge:
        'Restaurant managers run the floor on guesswork. They find out a table needs clearing when a guest complains, staff to a hunch about peak hours, and have no real data on how long meals take or how quickly tables turn over, even though cameras already see the whole dining hall.',
      objective:
        'Give restaurants live insight from the cameras they already have, with no new hardware and no extra staff: who is in, which tables are free, occupied or waiting to be cleared, and how long each meal lasts.',
      approach: [
        'Detected and counted guests in real time from a fixed CCTV view of the dining hall.',
        'Followed each table through its states: empty, person present, person with food, food present and items left on the table.',
        'Fine-tuned our own model for table items: plates, bowls, cups, food, cutlery and bottles.',
        'Detected when a meal starts and ends from food on the table and eating activity, to measure meal duration and dwell time.',
        'Recognised returning guests from clothing and appearance only, with no facial recognition.',
        'Recognised eating, sitting, standing and idle activity, and logged every event to a live dashboard.',
      ],
      design:
        'Each table is a colour-coded status on the dashboard, so a manager can see at a glance which tables are free, which have food waiting and which need clearing. Visitor counts, occupied tables and an activity log sit alongside.',
      development:
        'Built on the same edge-AI platform as NetraIQ: YOLO11 detection with a custom model fine-tuned for table items, tracking and appearance-based re-identification, and pose-based eating detection, with results in Supabase and a Next.js dashboard. It connects to existing IP cameras over RTSP.',
      delivered: [
        'Real-time people detection and visitor counting',
        'Table occupancy tracking: empty, occupied, food served, items left and cleared',
        'Food and dish detection with a custom-trained model',
        'Meal tracking: when a meal starts, when it ends and how long guests stay',
        'Eating, sitting, standing and idle activity recognition',
        'Returning-guest recognition from clothing and appearance, with no facial recognition',
        'Live web dashboard on any device, plus a recorded product demo',
      ],
    },
  },
  {
    id: 20,
    slug: 'florevia',
    title: 'Florévia',
    industry: 'Artificial Flowers & Wedding Décor',
    category: 'Wedding',
    description: 'A premium website for a supplier of artificial flowers, wedding garlands and event décor, with a filterable catalogue, an enquiry shortlist, occasion-by-occasion décor pages and a WhatsApp-ready quote form.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Motion'],
    liveUrl: 'https://florevia-tau.vercel.app/',
    logo: { src: '/projects/florevia-logo.webp', width: 900, height: 382, alt: 'Florévia logo: Every Celebration in Bloom' },
    screenshot: {
      src: '/projects/florevia.webp',
      width: 1440,
      height: 900,
      alt: 'Florévia homepage with the headline "Flowers That Make Every Celebration Unforgettable." beside an arched photo of a floral wedding aisle',
    },
    caseStudy: {
      summary: 'A website for an artificial flower and wedding décor supplier that turns browsing into bulk quote requests.',
      services: ['UI/UX Design', 'Frontend Development', 'Motion Design', 'SEO'],
      challenge:
        'Couples, planners and decorators buying artificial flowers in bulk need to trust that they look real, see what is available and ask for a quote for their exact event. A product list alone does not show how the flowers look at a mandap, a haldi or a reception, and quote requests sent without event details lead to slow back-and-forth.',
      objective:
        'Build an elegant website that shows the range and the finished décor, collects everything needed for a quote in one step, and never loses an enquiry, even before a CRM is connected.',
      approach: [
        'Planned the site around how buyers decide: Home, Collections, Weddings & Events, Gallery, About and Contact.',
        'Built a catalogue of 20 products in 10 categories (roses, orchids, marigolds, jasmine, garlands, bouquets, hanging décor, backdrops, strings and custom) with search, category filters kept in the URL and minimum order quantities on every card.',
        'Added an enquiry shortlist, so visitors can collect products while browsing and send them with their quote request.',
        'Gave each of eight occasions, from wedding ceremonies and mandaps to haldi, birthdays and corporate events, its own editorial chapter on the décor page, followed by the working process.',
        'Built a quote form validated with Zod on both the browser and the server. It forwards each enquiry to a webhook (Zapier, Make, a CRM) and, when none is set up, offers a WhatsApp message with every detail filled in.',
      ],
      design:
        'Ivory, blush and champagne with deep wine accents, Cormorant Garamond headlines with an italic gold word and Manrope for body text. Arched photo frames, drifting petals, a scrolling marquee and a pinned horizontal collections section give the site a calm, editorial feel.',
      development:
        'Next.js 16 with the App Router and Cache Components, React 19, TypeScript and Tailwind CSS v4. GSAP ScrollTrigger drives parallax, pinning and scrubbing, Motion handles masked word and image reveals, and Lenis provides smooth scrolling, all using one shared ease and all turned off for visitors who prefer reduced motion. Business details live in one config file, photos are static imports with blur placeholders, and the site generates its own sitemap and robots rules.',
      delivered: [
        'Live website at florevia-tau.vercel.app',
        'Catalogue of 20 products with search, category filters and an enquiry shortlist',
        'Weddings & Events page with eight occasion chapters and the décor process',
        'Filterable masonry gallery with a keyboard- and swipe-friendly lightbox',
        'Quote request form with webhook delivery and a pre-filled WhatsApp fallback',
        'Floating WhatsApp button and a photography credits page',
        'SEO set-up: per-page metadata, sitemap and robots rules',
      ],
    },
  },
  {
    id: 19,
    slug: 'navira-international-school',
    title: 'Navira International School',
    industry: 'Education',
    category: 'Education',
    description: 'A 22-page school website with an orbit-themed design, six learning-stage pages, an admissions enquiry flow backed by a database and a protected admin area for the admissions office.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'GSAP'],
    liveUrl: 'https://navira-international-school.vercel.app/',
    logo: { src: '/projects/navira-logo.webp', width: 900, height: 602, alt: 'Navira International School logo' },
    screenshot: {
      src: '/projects/navira.webp',
      width: 1440,
      height: 900,
      alt: 'Navira International School homepage with the headline "Where Curiosity Becomes a Journey." and orbit rings',
    },
    caseStudy: {
      summary: 'A multi-page school website with online admissions enquiries, a database-backed admin area and an animated orbit-themed design.',
      client: 'Concept build for a new school',
      services: ['UI/UX Design', 'Full-Stack Web Development', 'Motion Design', 'SEO'],
      challenge:
        'Parents choose a school online long before they visit. They want to understand each stage of schooling, the campus and life beyond the classroom, and they want an easy way to enquire. The admissions office, in turn, needs every enquiry in one place instead of scattered across phone calls and inboxes.',
      objective:
        'Build a premium school website that explains every stage from toddler to Grade 12, turns interest into admissions enquiries and gives the admissions office a secure place to review them, without publishing any detail the school has not yet confirmed.',
      approach: [
        'Planned 22 public pages across About, Academics, Campus, Beyond Academics, Life at Navira, Admissions, News, Contact and FAQs.',
        'Gave each of the six learning stages its own page with focus areas, teaching approach, the move to the next stage and an enquiry call-to-action.',
        'Built validated admissions and contact forms with shared client and server schemas, rate limiting and a honeypot, saving every enquiry to PostgreSQL.',
        'Added an admin area behind Auth.js sign-in where the admissions office lists and reviews enquiries and contact messages.',
        'Kept unconfirmed facts (board, fees, address, leadership names, results) as "To be announced" in one config file, and labelled sample news and stock photography clearly.',
      ],
      design:
        'An orbit theme drawn from the school\'s emblem: midnight navy, royal blue and gold, orbit rings, sparkles and arch-framed photography, with Sora headings and the Sanskrit motto in Devanagari. The homepage hero shows a planet travelling its orbit, and an Academics mega menu previews every stage.',
      development:
        'Next.js 16 with the App Router and Partial Prerendering, TypeScript, Tailwind CSS v4 and shadcn/ui. Motion handles scroll reveals and menus, and GSAP drives the hero orbit; all animation respects reduced-motion settings. Enquiries are stored through Prisma 7 in PostgreSQL, the admin uses Auth.js v5, and Sentry is ready for monitoring. The site generates its own sitemap, robots rules, Open Graph images and School structured data.',
      delivered: [
        'Live website at navira-international-school.vercel.app',
        '22 public pages, including six learning-stage pages from toddler to Grade 12',
        'Admissions enquiry and contact forms saved to a PostgreSQL database',
        'Protected admin area for the admissions office',
        'Animated orbit hero, learning-journey timeline, filterable gallery with lightbox and events calendar',
        'SEO set-up: sitemap, robots rules, structured data and per-page metadata',
        'Keyboard-accessible menus, tabs, accordions and forms',
      ],
    },
  },
  {
    id: 18,
    slug: 'greenscape',
    title: 'GreenScape',
    industry: 'Plant Nursery & Landscaping',
    category: 'Corporate',
    description: 'A premium website for a plant nursery and landscape company, covering nursery collections, landscape services, green technology, projects and plant-care guides on one page.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React Hook Form', 'Zod'],
    liveUrl: 'https://greenscape-xeum.vercel.app/',
    logo: { src: '/projects/greenscape-logo.webp', width: 900, height: 217, alt: 'GreenScape logo' },
    screenshot: {
      src: '/projects/greenscape.webp',
      width: 1440,
      height: 900,
      alt: 'GreenScape homepage with the headline "Grown in our nursery. Rooted in your landscape." over tropical foliage',
    },
    caseStudy: {
      summary: 'A website for a plant nursery and landscape company that takes visitors from the plants it grows to the landscapes it builds.',
      client: 'Demonstration project',
      services: ['Brand Identity', 'UI/UX Design', 'Frontend Development', 'SEO'],
      challenge:
        'A business that grows its own plants, designs landscapes and installs greenhouses and irrigation does a lot of different things. Visitors need to understand all of it quickly, see real work and get in touch, without wading through a dozen disconnected pages.',
      objective:
        'Present the nursery, landscape services and green technology as one clear story, from healthy stock to finished landscape, and make it easy to ask for a quote.',
      approach: [
        'Created the brand system first: a leaf logo cut by contour lines, a deep green and electric lime palette, and contour-line textures for dark sections.',
        'Organised twelve offerings into three groups: Nursery, Landscape & Garden, and Green Technology.',
        'Laid out the page as a journey: nursery collections, services, gallery, projects, process, sustainability, facts, testimonials, plant-care guides, FAQ and contact.',
        'Let projects and plant-care guides open in place from shareable links, so visitors never lose their spot on the page.',
        'Built an enquiry form validated with Zod that hands the message to WhatsApp or email, so no server or database is needed.',
      ],
      design:
        'Space Grotesk headings with an italic Playfair accent word, numbered section labels and a scrolling plant ticker. Electric lime is kept for calls to action on dark backgrounds, and small text on light backgrounds uses darker shades that meet WCAG AA contrast.',
      development:
        'Next.js 16 with the App Router and static prerendering, strict TypeScript and Tailwind CSS v4 design tokens. All business details live in one config file and all copy in typed data files, so a real client\'s content can replace the sample content without touching layout code. Photography is served through next/image as AVIF and WebP.',
      delivered: [
        'Live website at greenscape-xeum.vercel.app, with clearly labelled sample content',
        'Brand identity: logo, palette, typography and contour pattern',
        'Nursery collections, twelve services in three groups and a projects carousel with detail views',
        'Animated process timeline, sustainability section, facts and testimonials',
        'Plant-care guides that open in place',
        'WhatsApp and email enquiry form with validation',
        'SEO set-up: metadata, structured data, sitemap and robots rules',
      ],
    },
  },
  {
    id: 17,
    slug: 'verdant-x',
    title: 'VERDANT-X',
    industry: 'Flower Nursery',
    category: 'Corporate',
    description: 'A single-page website for a boutique flower nursery, with an editorial layout, a featured-flower index, a photo gallery with lightbox and soft, petal-led motion.',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Motion'],
    liveUrl: 'https://verdant-x.vercel.app/',
    logo: { src: '/projects/verdant-x-logo.webp', width: 900, height: 584, alt: 'VERDANT-X logo' },
    screenshot: {
      src: '/projects/verdant-x.webp',
      width: 1440,
      height: 900,
      alt: 'VERDANT-X homepage with the headline "Let Life Bloom Beautifully." beside an arched photo of a rose bouquet',
    },
    caseStudy: {
      summary: 'A single-page website for a boutique flower nursery that shows its blooms with an editorial layout and gentle motion.',
      client: 'Demonstration project',
      services: ['UI/UX Design', 'Frontend Development', 'Motion Design'],
      challenge:
        'Flowers are bought on feeling. A boutique nursery needs a website that feels as fresh as its blooms and still tells visitors quickly what it grows, what it is known for and how to get in touch.',
      objective:
        'Create a soft, premium single page that shows the collections and featured flowers, brings the garden to life and leads to a clear call to visit or contact.',
      approach: [
        'Structured the page as a short visit: hero, collections, featured flowers, the garden experience, why VERDANT-X, gallery and a final call to action.',
        'Presented six collections (roses, tulips, orchids, sunflowers, peonies and seasonal blooms) as a photo grid.',
        'Built a featured-flower index that swaps the photo and details as visitors move through the list.',
        'Added a gallery with a lightbox built on the native dialog element, with arrow-key and Escape support.',
        'Kept all copy, contact details and photos in one content file, so the nursery can update the site without touching the sections.',
      ],
      design:
        'Ivory and blush pink with a deeper berry rose for accent text, so it meets contrast. Large serif headlines with an italic word, arched photo frames, drifting petals, botanical line drawings and a scrolling marquee give it a calm, editorial feel.',
      development:
        'Next.js 16 with the App Router, React 19, Tailwind CSS v4 and Motion. Photography is self-hosted and served through next/image with blur placeholders. Every animation, including the CSS petals and marquee, turns off for visitors who prefer reduced motion, and the page includes SEO metadata, JSON-LD and generated social images.',
      delivered: [
        'Live website at verdant-x.vercel.app',
        'Brand logo and mark prepared for web, favicon and social previews',
        'Collections grid, featured-flower index and garden experience section',
        'Gallery with an accessible, keyboard-operable lightbox',
        'Reveal, mask and petal animations that respect reduced-motion settings',
        'Skip link, semantic landmarks and a keyboard-operable mobile menu',
      ],
    },
  },
  {
    id: 14,
    slug: 'ravantra',
    title: 'RAVANTRA',
    industry: 'Fashion, Beauty & Lifestyle',
    category: 'E-commerce',
    description: 'A premium women\'s lifestyle platform that brings fashion, beauty, salon & spa and lifestyle under one account, one cart and one central admin.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Razorpay'],
    liveUrl: 'https://ravantra.vercel.app/',
    logo: logo('/projects/ravantra-logo.webp', 900, 'RAVANTRA'),
    screenshot: {
      src: '/projects/ravantra.webp',
      width: 1440,
      height: 900,
      alt: 'RAVANTRA homepage with the headline "Everything that makes you, you." and links to fashion, beauty, salon and lifestyle',
    },
    caseStudy: {
      summary: 'A multi-business women\'s lifestyle platform with shopping, salon bookings and a central admin, all on one account.',
      services: ['UI/UX Design', 'Full-Stack Web Development', 'E-commerce Development', 'AI Integration'],
      challenge:
        'A brand that sells fashion and beauty products and also runs a salon and spa usually ends up with a separate shop, booking tool and admin for each business. Customers juggle several accounts, and staff cannot see orders, stock and appointments in one place.',
      objective:
        'Build one platform where a customer shops every division and books salon appointments with a single account and cart, and where staff run every division from one admin with access limited to their role.',
      approach: [
        'Organised the store into divisions (Fashion, Beauty & Care, Salon & Spa, Lifestyle), so a new division added in the admin gets its own page, navigation, filters and reports without code changes.',
        'Re-priced every cart on the server and verified Razorpay payments by signature, a server-side fetch and a webhook backup, so prices are never trusted from the browser.',
        'Built a six-step salon booking wizard with live availability in IST, and blocked double bookings at the database level.',
        'Enforced role-based access with Postgres row-level security and re-checked it in server actions, with scoped manager roles for each division.',
        'Added an admin AI assistant that summarises and answers questions about live data, limited to what the signed-in role can see.',
      ],
      design:
        'A "Modern Heritage" look: a midnight palette with antique gold and mauve accents, serif display type and editorial photography. The homepage leads into the four divisions, and search opens from anywhere with / or Ctrl+K.',
      development:
        'Next.js 16 with the App Router, React 19 and TypeScript, styled with Tailwind CSS v4 and Radix-based components. Data lives in Neon Postgres, where every money and stock change runs through security-definer functions. Catalogue pages use ISR, and payments, email and the admin AI run through Razorpay, Resend and OpenRouter.',
      delivered: [
        'Live storefront at ravantra.vercel.app, with fictional demo data',
        'Division pages with filters, sorting, instant search, wishlist and product variants',
        'Shared cart and checkout with coupons and Razorpay payments',
        'Salon & spa booking with live availability, rescheduling and calendar export',
        'Customer accounts with order tracking, appointments and saved addresses',
        'Central admin for divisions, products, inventory, orders, bookings, marketing, reports and staff roles',
        'Role-scoped AI assistant for admins',
      ],
    },
  },
  {
    id: 12,
    slug: 'probuild-erp',
    title: 'ProBuild ERP',
    industry: 'Construction',
    category: 'Industrial',
    description: 'A construction ERP for contractors in the Philippines that follows materials and money from purchase request to warehouse to project cost.',
    technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'TypeScript'],
    liveUrl: 'https://probuild-erp-seven.vercel.app/',
    logo: logo('/projects/probuild-logo.webp', 1254, 'ProBuild ERP'),
    screenshot: {
      src: '/projects/probuild.webp',
      width: 1440,
      height: 900,
      alt: 'ProBuild ERP homepage with a project budget, committed and actual cost dashboard',
    },
    caseStudy: {
      summary: 'A construction ERP for Philippine contractors that tracks every peso and every bag of cement from purchase request to project cost.',
      client: 'Construction contractor, Philippines',
      services: ['ERP Development', 'Full-Stack Web Development', 'Backend Architecture'],
      challenge:
        'Construction contractors run several sites at once, often from more than one branch. Purchase requests, supplier quotes, deliveries, warehouse stock and site issues usually live in separate spreadsheets, so nobody can say what a project has really spent on materials until long after the money is gone.',
      objective:
        'Put the whole procure-to-site chain in one system, with approvals that scale with the amount and stock and cost records that cannot be quietly edited, so budget, committed and actual cost on every project can be trusted.',
      approach: [
        'Mapped the full chain: purchase request, approval, RFQ and quotation comparison, purchase order, goods receipt with QC, warehouse stock, material request and material issue to the project.',
        'Built amount-based approval routes in PHP, so larger purchase requests, orders and stock adjustments need more sign-offs.',
        'Made stock, project cost, journal and audit ledgers append-only at the database level, with corrections posted as reversing entries.',
        'Set up projects with customers, BOQ, WBS, cost codes and teams so every issued material lands on the right cost bucket.',
        'Added role-based access for project managers, procurement, finance, warehouse and site staff, with Asia/Manila dates and accounting periods that lock once closed.',
      ],
      design:
        'Each menu item is one step of the buying-and-using story, and the dashboard shows what is waiting on the signed-in user today. Project pages split overview, financials, BOQ, WBS, procurement, materials and team into tabs, so budget against actual is a click away.',
      development:
        'A pnpm and Turborepo monorepo with a NestJS API holding all business logic, PostgreSQL through Prisma, shared Zod schemas, and a typed API client generated from the OpenAPI document for the Next.js front end. Demo data is loaded through the real API, so numbering, approvals, stock and project costs behave exactly as in live use.',
      delivered: [
        'Live demo workspace at probuild-erp-seven.vercel.app, with fictional demo data',
        'Purchase requests, RFQs with side-by-side quote comparison, and purchase orders',
        'Goods receipts with QC inspection, batch, expiry and serial-number tracking',
        'Multi-warehouse stock, transfers, adjustments, cycle counts and a full movement ledger',
        'Material requests and issues that post cost to the project',
        'Project budget vs committed vs actual cost, with BOQ, WBS and cost codes',
        'Amount-based multi-step approval workflows and role-based access',
      ],
    },
  },
  {
    id: 11,
    slug: 'orbit-food',
    title: 'Orbit Food',
    industry: 'Food & Hospitality',
    category: 'E-commerce',
    description: 'A modern food ordering platform built for fast, reliable delivery experiences — from browsing menus to real-time order tracking.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    liveUrl: 'https://food-z09x.onrender.com',
    logo: logo('/projects/orbitfood-logo.webp', 432, 'Orbit Food'),
    screenshot: {
      src: '/projects/orbitfood.webp',
      width: 1440,
      height: 900,
      alt: 'Orbit Food restaurant workspace sign-in screen',
    },
    caseStudy: {
      summary: 'A food ordering platform that covers the full journey, from browsing menus to tracking an order in real time.',
      services: ['UI/UX Design', 'Full-Stack Web Development', 'E-commerce Development'],
      challenge:
        'Food ordering depends on speed and clarity. Customers expect to browse a menu, build an order and follow its progress without friction. Behind the scenes, the platform has to keep menu, order and status data consistent from the moment an order is placed until it arrives.',
      objective:
        'Deliver a fast, reliable ordering experience that takes a customer from browsing menus to tracking their order in real time, on a stack that is straightforward to extend.',
      approach: [
        'Mapped the core ordering journey: browse, select, order, track.',
        'Defined the data model for menus, orders and order status in MongoDB.',
        'Built the API layer in Node.js and the customer-facing interface in React.',
        'Connected order status updates to a tracking view so customers can follow progress live.',
      ],
      design:
        'The interface follows the ordering journey, so the menu, the order and its status are always one step away. The Orbit Food brand mark anchors a clean layout that keeps attention on the menu.',
      development:
        "A React front end talks to a Node.js API backed by MongoDB. MongoDB's document model suits menus and orders whose shape varies. The same backend tracks order status and feeds the real-time tracking view.",
      delivered: [
        'Live food ordering web app at food-z09x.onrender.com',
        'Menu browsing and order placement flow',
        'Real-time order tracking view',
        'Node.js and MongoDB backend for menus, orders and status',
      ],
    },
  },
  {
    id: 10,
    slug: 'hirenova',
    title: 'HireNova',
    industry: 'AI & Recruitment',
    category: 'AI & SaaS',
    description: 'An AI hiring platform for admins, companies and students that parses resumes, scores every applicant against the job, ranks a clear shortlist and runs AI voice interviews.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AI'],
    liveUrl: 'https://hire-nova-six.vercel.app/',
    logo: logo('/projects/hirenova-logo.webp', 512, 'HireNova'),
    caseStudy: {
      summary: 'An AI recruitment platform that scores every applicant against the job and ranks them into a clear, filterable shortlist.',
      services: ['AI Integration', 'Full-Stack Web Development', 'SaaS Product Development'],
      challenge:
        "Screening every resume by hand against a job's requirements is slow and inconsistent, and a qualified candidate can easily get buried in the pile. Back-and-forth interview scheduling then takes up even more of a recruiter's week.",
      objective:
        'Turn an unsorted resume pile into a ranked, explainable shortlist, and let shortlisted candidates book their own interview without recruiter back-and-forth.',
      approach: [
        'Extract structured requirements (skills, experience, education) directly from the job post.',
        "Combine deterministic rule checks with an LLM's semantic read of each resume to score and rank applicants.",
        'Remove gender and name from everything sent to the model.',
        'Add self-serve interview booking, including a fully automated AI voice interview over LiveKit.',
      ],
      design:
        'The recruiter view is built around the shortlist. Candidates are ranked, filterable and actionable in bulk, so shortlisting or rejecting a group is one action, not a page of clicks.',
      development:
        'A React front end and Node.js backend, with PostgreSQL storing applicants, scores and interview slots. Scoring pairs an LLM (via OpenRouter) with rule-based checks. Slot booking is race-safe so two candidates can never book the same interview time, and candidate emails go out automatically.',
      delivered: [
        'Live platform at hire-nova-six.vercel.app',
        'Automatic requirement extraction from job posts',
        'Hybrid rule-based and LLM applicant scoring and ranking',
        'Bulk shortlist and reject actions with automatic candidate emails',
        'Self-serve, race-safe interview slot booking',
        'Automated AI voice interviews over LiveKit',
        'Three role-based areas: platform admin, companies (admin, HR, employees with per-person permissions) and students',
      ],
    },
  },
  {
    id: 9,
    slug: 'knowledgevoice',
    title: 'KnowledgeVoice',
    industry: 'AI & Knowledge Management',
    category: 'AI & SaaS',
    description: 'An AI-powered knowledge base assistant with a full-stack RAG pipeline that answers questions grounded in your own uploaded documents.',
    technologies: ['React', 'Node.js', 'MongoDB', 'OpenRouter AI'],
    liveUrl: 'https://w24-knowledge-agent.vercel.app/',
    logo: logo('/projects/knowledgevoice-logo.webp', 1254, 'KnowledgeVoice'),
    screenshot: {
      src: '/projects/knowledgevoice.webp',
      width: 1440,
      height: 636,
      alt: 'KnowledgeVoice app showing the document-grounded AI assistant interface',
    },
    featured: {
      titleLead: 'Knowledge',
      titleAccent: 'Voice',
      description:
        'An AI-powered knowledge base assistant that turns documents into an assistant that actually knows them. Upload PDFs, Word docs, and text files, then ask questions by typing or speaking, and get accurate answers grounded in your own content — with every answer citing exactly which document it came from.',
    },
    caseStudy: {
      summary: 'An AI knowledge base assistant that answers typed or spoken questions from your own documents, citing the source each time.',
      services: ['AI Integration', 'RAG Pipeline Engineering', 'Full-Stack Web Development'],
      challenge:
        'The answers teams need are buried inside long PDFs, handbooks and reports that are slow to search and easy to misremember. Digging for one paragraph costs time, every time.',
      objective:
        'Give people accurate, source-cited answers from their own documents in seconds, by typing or speaking, instead of scrolling through them.',
      approach: [
        'Accept PDFs, Word documents and text files uploaded by each user.',
        'Read, chunk and embed every document into a private, per-user knowledge base.',
        'Retrieve the most relevant passages for each question and ground the answer in them.',
        'Cite the source document on every answer and save conversations for later.',
      ],
      design:
        'A chat-first interface that takes typed or spoken questions and shows exactly which document each answer came from, so users can check what they read.',
      development:
        'A React front end and Node.js backend, with MongoDB storing users, documents and conversation history. Model calls go through OpenRouter AI, and the full RAG pipeline (parsing, chunking, embedding and retrieval) was built as part of the project.',
      delivered: [
        'Live app at w24-knowledge-agent.vercel.app',
        'Document upload for PDF, Word and text files',
        'Private, per-user knowledge base',
        'Typed and spoken question input',
        'Answers that cite their source document',
        'Saved, searchable conversation history',
      ],
    },
  },
  {
    id: 8,
    slug: 'bookverse',
    title: 'BookVerse',
    industry: 'E-Commerce & Education',
    category: 'E-commerce',
    description: 'A scalable e-commerce backend for a digital bookstore, architected as microservices to handle secure auth and transactional workflows.',
    technologies: ['Node.js', 'Express', 'React', 'MongoDB'],
    liveUrl: 'https://online-book-store-three-tan.vercel.app/',
    logo: logo('/projects/bookverse-logo.webp', 1254, 'BookVerse'),
    screenshot: {
      src: '/projects/bookverse.webp',
      width: 1440,
      height: 900,
      alt: 'BookVerse online bookstore homepage with book search',
    },
    caseStudy: {
      summary: 'A microservices e-commerce backend for a digital bookstore, built for secure authentication and transactional workflows.',
      services: ['Backend Architecture', 'API Development', 'E-commerce Development'],
      challenge:
        'A bookstore backend has to handle accounts, catalog data and purchases without one concern slowing down or breaking another. Authentication must be secure, and transactional workflows like placing an order need to stay consistent as features grow.',
      objective:
        'Architect a scalable backend that separates responsibilities into services, secures authentication and keeps transactional workflows reliable.',
      approach: [
        'Split the bookstore domain into independent microservices.',
        'Treated authentication as its own, security-focused concern.',
        'Modelled catalog and order data in MongoDB.',
        'Exposed functionality through Express APIs consumed by a React client.',
      ],
      design:
        'The design work here is mostly architectural: clear service boundaries and predictable API contracts, so the storefront can evolve without reworking the backend.',
      development:
        'Node.js and Express services with MongoDB for persistence, structured as microservices so each part of the store can be scaled and maintained on its own. React is used on the client side.',
      delivered: [
        'Live bookstore at online-book-store-three-tan.vercel.app',
        'Microservices architecture for the bookstore domain',
        'Secure authentication flow',
        'Transactional order workflows',
        'Express APIs for a React client',
      ],
    },
  },
  {
    id: 4,
    slug: 'elegant-wedding',
    title: 'Elegant Wedding',
    industry: 'Personal Branding',
    category: 'Wedding',
    description: 'A bespoke personal branding and digital invitation platform, engineered around immersive animation and state-driven storytelling.',
    technologies: ['React', 'Framer Motion', 'Tailwind CSS'],
    liveUrl: 'https://wedding-portfolio-lilac.vercel.app/',
    screenshot: {
      src: '/projects/wedding.webp',
      width: 1440,
      height: 690,
      alt: 'Elegant Wedding digital invitation site homepage',
    },
    caseStudy: {
      summary: 'A bespoke personal branding and digital invitation site, told through immersive animation.',
      services: ['UI/UX Design', 'Motion Design', 'Frontend Development'],
      challenge:
        'A digital invitation has to feel personal and memorable, not like a template. It needs to tell a story and carry emotion through motion, while still behaving well on whatever device a guest opens it on.',
      objective:
        'Create a bespoke invitation and personal branding experience that tells the story through animation and stays smooth and responsive.',
      approach: [
        'Structured the content as a story, section by section.',
        'Designed motion as part of the narrative rather than decoration.',
        'Drove transitions from application state so the story unfolds in order.',
        'Built responsive layouts with Tailwind CSS.',
      ],
      design:
        'A bespoke, elegant visual direction in which immersive animation guides the visitor through the story.',
      development:
        'Built in React, with Framer Motion handling animation and Tailwind CSS handling styling. State-driven storytelling keeps every scene in sequence.',
      delivered: [
        'Live invitation site at wedding-portfolio-lilac.vercel.app',
        'Bespoke, animation-led storytelling experience',
        'State-driven scene transitions',
        'Responsive layouts across screen sizes',
      ],
    },
  },
  {
    id: 13,
    slug: 'royal-wedding-invitation',
    title: 'Royal Wedding Invitation',
    industry: 'Weddings & Events',
    category: 'Wedding',
    description: 'A mobile-first digital wedding invitation with palace doors that open on a wax seal, a scratch-to-reveal date, a live countdown and a complete RSVP flow.',
    technologies: ['React', 'Vite', 'CSS', 'Playwright'],
    liveUrl: 'https://wedding-card-orbitdevstudio.vercel.app/',
    screenshot: {
      src: '/projects/wedding-card.webp',
      width: 1440,
      height: 900,
      alt: 'Digital wedding invitation opening screen with emerald palace doors and a gold wax seal',
    },
    caseStudy: {
      summary: 'A digital wedding invitation in an Indian royal style, from palace doors that open on a wax seal to a guest RSVP.',
      services: ['UI/UX Design', 'Motion Design', 'Frontend Development'],
      challenge:
        'A printed card cannot tell guests which events to attend, what to wear, how to get there or when to reply, and chasing RSVPs over WhatsApp is slow. A digital invitation has to do all of that while still feeling as special as a printed card, mostly on phones.',
      objective:
        'Create one invitation link that feels ceremonial to open and gives every guest the dates, venue, events, dress codes, travel details and RSVP in one place.',
      approach: [
        'Opened with a moment: guests tap a gold wax seal and two carved palace doors swing open in 3D as the music fades in.',
        'Turned the date into an interaction with a gold-foil scratch card, plus a button for keyboard and screen-reader users.',
        'Grouped the celebrations by day, each with time, place and a dress code shown as colour swatches.',
        'Built a validated RSVP flow with party size, event selection and a note to the couple, plus personalised links that greet each guest by name.',
        'Kept every detail about the couple in one config file so the invitation can be reused for another wedding.',
      ],
      design:
        'An Indian royal design language: jharokha arches, a marigold toran, mandalas and a line-art lake palace in emerald, ivory and antique gold. Petals drift down the page, and all motion switches off for guests who prefer reduced motion.',
      development:
        'React 18 and Vite with plain CSS and self-hosted fonts, under 70 KB of JavaScript (gzip), with AVIF and WebP photos and lazy-loaded gallery and music. Tested from 320 px phones to 1920 px desktops, with Playwright and axe-core accessibility checks.',
      delivered: [
        'Live invitation at wedding-card-orbitdevstudio.vercel.app',
        'Palace-door opening with wax seal and background music',
        'Scratch-to-reveal date, live countdown and calendar export',
        'Events with dress codes, venue map, gallery lightbox and travel guide',
        'RSVP flow with personalised guest links and WhatsApp sharing',
        'Responsive, accessible build checked with axe-core',
      ],
    },
  },
  {
    id: 7,
    slug: 'shivedlife-medicare',
    title: 'ShivedLife Medicare',
    industry: 'Healthcare',
    category: 'Healthcare',
    description: 'A secure, mobile-first platform for a regional healthcare provider, built for compliant patient navigation under strict performance budgets.',
    technologies: ['React', 'Next.js', 'TypeScript'],
    liveUrl: 'https://shivedlifemedicare.vercel.app/',
    screenshot: {
      src: '/projects/shivedlife.webp',
      width: 1440,
      height: 900,
      alt: 'ShivedLife Medicare homepage for its pharmaceutical contract manufacturing services',
    },
    caseStudy: {
      summary: 'A secure, mobile-first platform for a regional healthcare provider, built to strict performance budgets.',
      client: 'ShivedLife Medicare',
      services: ['UI/UX Design', 'Web Development', 'Performance Optimization'],
      challenge:
        'Patients often reach a healthcare site at a stressful moment, and frequently on mobile. The provider needed patient navigation that is clear, secure and compliant, without heavy pages that slow people down.',
      objective:
        'Deliver a secure, mobile-first site that helps patients find what they need quickly, within strict performance budgets.',
      approach: [
        'Designed for small screens first, then scaled up.',
        'Set performance budgets up front and built within them.',
        'Organized content around patient navigation.',
        'Used TypeScript throughout for safer, more maintainable code.',
      ],
      design:
        'A calm, clean interface that puts patient tasks first, designed for small screens before large ones.',
      development:
        'Built with Next.js and React in TypeScript. Next.js rendering supports the performance budget, and typed code reduces errors in a domain where accuracy matters.',
      delivered: [
        'Live site at shivedlifemedicare.vercel.app',
        'Mobile-first patient navigation',
        'Next.js and TypeScript codebase',
        'Built to strict performance budgets',
      ],
    },
  },
  {
    id: 3,
    slug: 'novacure-pharma',
    title: 'NovaCure Pharma',
    industry: 'Healthcare & Pharma',
    category: 'Healthcare',
    description: 'A multi-page corporate website for a pharmaceutical company, with a searchable catalogue of 23 products, generated PDF datasheets, R&D and manufacturing pages and an interactive global network map.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://pharmaceutical-demo.vercel.app/',
    logo: logo('/projects/novacure-logo.webp', 256, 'NovaCure Pharma'),
    screenshot: {
      src: '/projects/novacure.webp',
      width: 1440,
      height: 900,
      alt: 'NovaCure Pharma homepage with the headline "Engineering the Future of Pharmaceutical Science." beside a laboratory photograph',
    },
    caseStudy: {
      summary: 'A corporate website for a pharmaceutical company, with a filterable product catalogue, downloadable datasheets and clear R&D and manufacturing pages.',
      client: 'Demonstration project (fictional company)',
      services: ['UI/UX Design', 'Corporate Website Development', 'Motion Design', 'SEO'],
      challenge:
        'Pharmaceutical buyers, partners and distributors want to find a product, check its details and download its documentation quickly, and they judge a manufacturer by how clearly it explains its research, manufacturing and quality systems. Many pharma websites bury this in PDFs and long pages, or overstate certifications they cannot back up.',
      objective:
        'Show a modern, accessible pharma corporate website where visitors can browse and filter the product range, download datasheets, understand R&D and manufacturing, and send a pre-filled enquiry, while stating clearly that all content is fictional.',
      approach: [
        'Planned the site around what visitors look for: company, products, research, manufacturing, global presence, insights and contact.',
        'Built a catalogue of 23 products in 7 categories with search, filters for category, dosage form and therapeutic area, sorting, removable filter chips and shareable category links.',
        'Gave every product its own page with identification, packaging and storage tables, related products and an enquiry form pre-filled with the product.',
        'Generated a real PDF datasheet for every product with a small built-in writer, so no extra library was needed.',
        'Explained R&D, the development lifecycle, manufacturing, quality and testing in plain language, with a section on certifications that claims nothing the company does not hold.',
      ],
      design:
        'A clinical blue-to-teal palette on white and navy, Inter type with large editorial headings, and rounded cards. The homepage hero pairs a laboratory photograph with drawn molecules, a DNA helix and an orbit ring, and each therapeutic area has its own colour on product packs and tags.',
      development:
        'Next.js 16 with the App Router, React 19, TypeScript and Tailwind CSS v4, with all pages statically generated from typed data files. Framer Motion drives headline reveals, count-up statistics, a scroll-driven milestone timeline and the animated product grid, all respecting reduced-motion settings. The sitemap, robots rules and Open Graph tags are generated from the same data.',
      delivered: [
        'Live website at pharmaceutical-demo.vercel.app, with clearly labelled fictional content',
        'Product catalogue of 23 products with search, filters, sorting and product detail pages',
        'Downloadable PDF datasheet for every product',
        'About, Research, Manufacturing and Insights pages, with leadership profiles and a milestone timeline',
        'Interactive global network map with offices and supply network views',
        'Enquiry forms pre-filled from the product or topic',
        'SEO set-up: per-page metadata, sitemap, robots rules and Open Graph images',
      ],
    },
  },
  {
    id: 1,
    slug: 'aura-design-studio',
    title: 'Aura Design Studio',
    industry: 'Interior Design',
    category: 'Architecture',
    description: 'A highly performant portfolio platform for a premium interior design firm, built for high-resolution media delivery without compromising load times.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://auradesignstudio.netlify.app/',
    screenshot: {
      src: '/projects/aura.webp',
      width: 1440,
      height: 900,
      alt: 'Aura Design Studio homepage with a full-screen interior photograph',
    },
    caseStudy: {
      summary: 'A high-performance portfolio for a premium interior design firm, serving high-resolution media without slow load times.',
      client: 'Aura Design Studio',
      services: ['UI/UX Design', 'Frontend Development', 'Performance Optimization'],
      challenge:
        "Interior design is sold visually, so the portfolio has to show the work in high resolution. Large images are also the fastest way to make a site slow, and a slow portfolio undercuts a premium brand.",
      objective:
        "Show the firm's work in high resolution while keeping load times fast.",
      approach: [
        'Planned the site around the portfolio imagery.',
        'Optimized how high-resolution media is delivered.',
        'Used Next.js for performant page rendering.',
        'Added restrained motion with Framer Motion.',
      ],
      design:
        "A premium, image-led layout that gives the firm's work room to breathe, with motion used to guide rather than distract.",
      development:
        'Built with Next.js and React, styled with Tailwind CSS and animated with Framer Motion, with media delivery tuned so high-resolution work does not compromise load times.',
      delivered: [
        'Live portfolio at auradesignstudio.netlify.app',
        'Image-led portfolio for high-resolution work',
        'Optimized media delivery',
        'Subtle motion with Framer Motion',
      ],
    },
  },
  {
    id: 2,
    slug: 'designerss-creative',
    title: 'Designerss Creative',
    industry: 'Architecture & Interior',
    category: 'Architecture',
    description: 'A sophisticated digital catalog for a boutique architectural firm, letting the client manage complex project portfolios through a fast, accessible interface.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://designerss.netlify.app/',
    screenshot: {
      src: '/projects/designerss.webp',
      width: 1440,
      height: 690,
      alt: 'Designerss Creative architectural portfolio catalog homepage',
    },
    caseStudy: {
      summary: 'A digital catalog for a boutique architectural firm that keeps complex project portfolios fast and accessible.',
      client: 'Designerss Creative',
      services: ['UI/UX Design', 'Frontend Development', 'Accessibility'],
      challenge:
        'A boutique architectural firm builds up a complex portfolio of projects. Presenting it clearly, and letting the firm manage it without friction, is hard to do with a generic template.',
      objective:
        'Give the client a fast, accessible catalog for managing and presenting complex project portfolios.',
      approach: [
        "Structured the catalog around the firm's projects.",
        'Made accessibility a priority in the interface.',
        'Built in TypeScript for a maintainable codebase.',
        'Kept the UI fast and lightweight.',
      ],
      design:
        'A sophisticated, restrained catalog design that lets the architecture lead, with an accessible interface for browsing projects.',
      development:
        'React and TypeScript with Tailwind CSS. Typed components keep the catalog consistent as new projects are added.',
      delivered: [
        'Live catalog at designerss.netlify.app',
        "Digital catalog for the firm's project portfolio",
        'Fast, accessible interface',
        'React and TypeScript codebase',
      ],
    },
  },
  {
    id: 5,
    slug: 'navnidhi-trading',
    title: 'Navnidhi Trading',
    industry: 'Corporate & Industrial',
    category: 'Corporate',
    description: 'A comprehensive, SEO-optimized corporate portal for an industrial trading enterprise, serving as a digital storefront for B2B clients.',
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    liveUrl: 'https://navnidhitrading.netlify.app/',
    screenshot: {
      src: '/projects/navnidhi.webp',
      width: 1022,
      height: 862,
      alt: 'Navnidhi Trading corporate website homepage',
    },
    caseStudy: {
      summary: "An SEO-optimized corporate portal that acts as a digital storefront for an industrial trading enterprise's B2B clients.",
      client: 'Navnidhi Trading',
      services: ['Corporate Website Development', 'SEO', 'UI/UX Design'],
      challenge:
        'B2B buyers research suppliers online before they get in touch. An industrial trading enterprise needs a credible, discoverable web presence that clearly presents what it offers to business clients.',
      objective:
        'Build a comprehensive, SEO-optimized corporate portal that works as a digital storefront for B2B clients.',
      approach: [
        'Organized content around what B2B clients need to evaluate the business.',
        'Built SEO foundations into the site structure from the start.',
        'Used Next.js for search-friendly rendering.',
        'Styled with Tailwind CSS for a consistent corporate look.',
      ],
      design:
        "A professional, corporate presentation that makes the company's offering easy for business visitors to scan.",
      development:
        'Next.js and React with Tailwind CSS. Next.js rendering supports search visibility, which matters for a portal meant to be found by B2B buyers.',
      delivered: [
        'Live portal at navnidhitrading.netlify.app',
        'SEO-optimized corporate website',
        'Digital storefront presenting the business to B2B clients',
        'Next.js and Tailwind CSS codebase',
      ],
    },
  },
];

export function getProjectBySlug(slug: string | undefined): Project | undefined {
  if (!slug) return undefined;
  return projects.find((p) => p.slug === slug.toLowerCase());
}

/** Previous / next project in list order, wrapping around. */
export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

/** Best image for previews: real screenshot first, then brand logo. */
export function getPrimaryImage(project: Project): ProjectImage | undefined {
  return project.screenshot ?? project.logo;
}

export const caseStudyPath = (slug: string) => `/case-studies/${slug}`;
