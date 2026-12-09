/**
 * SELECTED PROJECTS
 *
 * Two kinds of project, labelled clearly on the site:
 * - `kind: 'live'`: real, deployed work, shown with screenshots of the live site.
 * - concepts (the default): designed and prototyped to demonstrate product
 *   thinking and engineering, with an interactive demo built into this site.
 *   They are not software delivered to real clients.
 * Add `links.github` / `links.live` when a repository or deployment exists and
 * the buttons appear automatically.
 */

export type Feature = { title: string; body: string }
export type ArchLayer = { name: string; items: string[] }
/** A screenshot of a live project. `url` is the address shown in the browser chrome. */
export type Shot = { id: string; label: string; src: string; width: number; height: number; url: string; device?: 'phone' }

export type Project = {
  slug: string
  index: string
  /** 'live' = real, deployed work. Omitted = portfolio concept. */
  kind?: 'live' | 'concept'
  /** Screenshots, used for live projects in place of a built-in demo. */
  shots?: Shot[]
  /** Overrides for the case-study header (defaults suit concepts). */
  role?: string
  status?: string
  /** Note shown under the overview. */
  note?: string
  /** Lead-in for the outcomes section. */
  outcomesIntro?: string
  name: string
  category: string
  platform: 'web' | 'mobile'
  tagline: string
  summary: string
  /** Hue used only inside the product's own UI preview. */
  hue: string
  stack: string[]
  links: { github?: string; live?: string }
  overview: string
  problem: string
  problemPoints: string[]
  solution: string
  features: Feature[]
  architecture: { layers: ArchLayer[]; notes: string[] }
  decisions: Feature[]
  challenges: Feature[]
  metrics: string[]
}

export const projects: Project[] = [
  {
    slug: 'restaurant-os',
    index: '01',
    kind: 'live',
    name: 'RestaurantOS',
    category: 'Restaurant & Hospitality ERP + CRM',
    platform: 'web',
    tagline: 'Run the whole restaurant (floor, kitchen, stock and guests) from one system.',
    summary:
      'A multi-role restaurant ERP + CRM: POS, kitchen display, floor plan, reservations, inventory, purchasing, CRM and finance, plus guest sites for booking, QR ordering and payment. Live as a frontend prototype with simulated data.',
    hue: '#1f6f5a',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand', 'React Router', 'Recharts', 'Framer Motion'],
    links: { live: 'https://restaurant-hospitality-erp-crm-saas.vercel.app/' },
    role: 'Product design & frontend development',
    status: 'Live frontend prototype',
    note: 'This is a working frontend prototype, live on Vercel. The restaurant (Ristorante Bella Vista, Brescia), its staff and guests are fictional, there is no backend, and no real payments are processed.',
    outcomesIntro:
      'The prototype has not been used by a real restaurant yet, so there are no production results to report, and I won’t invent any. These are the measures I would track in a pilot:',
    shots: [
      { id: 'dashboard', label: 'Owner dashboard', src: '/images/work/restaurantos/dashboard.webp', width: 1800, height: 1125, url: 'restaurant-hospitality-erp-crm-saas.vercel.app/app/overview' },
      { id: 'pos', label: 'Point of sale', src: '/images/work/restaurantos/pos.webp', width: 1800, height: 1125, url: 'restaurant-hospitality-erp-crm-saas.vercel.app/app/sales' },
      { id: 'kitchen', label: 'Kitchen display', src: '/images/work/restaurantos/kitchen.webp', width: 1800, height: 1125, url: 'restaurant-hospitality-erp-crm-saas.vercel.app/app/kitchen' },
      { id: 'floor', label: 'Floor plan', src: '/images/work/restaurantos/floor.webp', width: 1800, height: 1125, url: 'restaurant-hospitality-erp-crm-saas.vercel.app/app/floor' },
      { id: 'crm', label: 'Guest CRM', src: '/images/work/restaurantos/crm.webp', width: 1800, height: 1125, url: 'restaurant-hospitality-erp-crm-saas.vercel.app/app/customers' },
      { id: 'guest', label: 'QR ordering (guest)', src: '/images/work/restaurantos/guest.webp', width: 780, height: 1688, url: 'restaurant-hospitality-erp-crm-saas.vercel.app/guest/order/T2', device: 'phone' },
    ],
    overview:
      'RestaurantOS is a fully interactive prototype of a restaurant management SaaS, shown with the fictional Ristorante Bella Vista in Brescia. It is two websites that share one codebase: a staff site for the owner, managers, waiters, cashier and kitchen, and a guest site for booking a table, ordering from a table QR code and paying the bill. Every screen works against one shared store, so an order sent from a table appears on the kitchen display, updates the waiter’s table and, once paid, deducts stock through the recipes, updates the guest’s CRM profile and posts a finance entry.',
    problem:
      'Independent restaurants often run service on a patchwork of tools: a till, paper tickets for the kitchen, a booking book or app, spreadsheets for stock and suppliers, and nothing that remembers the guest. Information is re-keyed between them, and the owner sees the night’s numbers only after closing.',
    problemPoints: [
      'Orders reach the kitchen on paper, so timing and priority get lost in a rush.',
      'Stock is counted by hand and reorders happen when something runs out.',
      'Bookings, walk-ins and table status live in different places.',
      'Guest history, preferences and loyalty are not captured anywhere.',
    ],
    solution:
      'One system where every role works on the same live data. Owner, manager, waiter, cashier and kitchen each sign in to their own screens and permissions, and guests use public pages with no app or account. The table-service loop is connected end to end: QR order → kitchen queue → waiter pick-up → bill → payment → stock, CRM and finance.',
    features: [
      { title: 'Role-based workspaces', body: 'Owner, manager, waiter, cashier and kitchen roles, each with its own navigation, home screen and permissions.' },
      { title: 'Point of sale', body: 'Dine-in, takeaway and delivery orders with modifiers, discounts, VAT, service charge, split bills and tips (payments simulated).' },
      { title: 'Kitchen display', body: 'Tablet-first, high-contrast ticket board with timers, priority, item check-off and a call to the waiter when food is ready.' },
      { title: 'Floor plan & waiter sections', body: '15 tables across three areas with live status; managers assign tables to waiters, who see only their own section.' },
      { title: 'Reservations', body: 'Timeline, list and calendar views with conflict warnings, table assignment and check-in.' },
      { title: 'Inventory & purchasing', body: 'Recipe-based stock deduction, waste log and valuation; low stock opens a pre-filled purchase order.' },
      { title: 'Guest CRM & loyalty', body: 'Segments, loyalty tiers and points, visit history, favourite dishes and predicted lifetime value.' },
      { title: 'Finance & reports', body: 'Simulated P&L, VAT position and cost breakdown, plus ten ready-made reports with CSV export and print.' },
      { title: 'QR ordering & live status', body: 'Guests scan the table code, order from their phone, follow each round from kitchen to table, call the waiter and pay.' },
    ],
    architecture: {
      layers: [
        { name: 'Staff site', items: ['React 19 + TypeScript (strict)', 'Lazy-loaded route per module', 'Role-based navigation & permissions'] },
        { name: 'Guest site', items: ['Separate Vite app under /guest/', 'Booking, order-at-table & pay pages', 'Mobile-first, no sign-up'] },
        { name: 'Shared package', items: ['Data model & fictional seed data', 'UI kit & design tokens', 'VAT and food-cost calculations'] },
        { name: 'State', items: ['Zustand + immer store', 'Persisted in localStorage', 'Cross-tab sync via storage events'] },
      ],
      notes: [
        'The two sites are built separately (neither bundle contains the other’s pages) and deployed side by side on one Vercel address.',
        'Sharing one address lets them share browser storage, so a guest order shows up on the kitchen display straight away.',
        'Historical sales come from a deterministic simulator seeded by date, blended with the orders you actually take in the prototype.',
        'Responsive from 360 px to wide desktop, with a ⌘K command palette, keyboard focus styles, reduced-motion support and print styles for receipts.',
      ],
    },
    decisions: [
      { title: 'A home screen per role', body: 'Each role lands where its work is: the owner on KPIs, the waiter on their tables, the kitchen on the ticket queue, the cashier on bill requests.' },
      { title: 'Readable from across the kitchen', body: 'The kitchen display uses large type, high contrast and colour-coded timers, so cooks can read it at a glance from the pass.' },
      { title: 'No app for guests', body: 'The table QR code opens a mobile menu with allergens, live order status, a call-the-waiter button and payment, with no download or account.' },
    ],
    challenges: [
      { title: 'Keeping every screen in sync without a backend', body: 'All roles read and write one persisted store, and storage events push changes to other open tabs, so the kitchen, waiter, cashier and guest views update together. Concurrent edits are last-write-wins, which is a documented limitation.' },
      { title: 'Modelling the full service loop', body: 'An order moves through queued → cooking → ready → picked up → served → bill → paid, and each step is visible to the right people: the guest’s phone, the kitchen display, the waiter and the cashier.' },
      { title: 'Demo data that stays believable', body: 'Sales history is generated deterministically from the date and the demo re-seeds on a new day, so times such as “seated 25 min ago” always look right.' },
    ],
    metrics: [
      'Average kitchen ticket time.',
      'Table turn time during peak service.',
      'Food cost as a share of sales against target.',
      'Repeat-guest rate from the CRM.',
    ],
  },
  {
    slug: 'guzo',
    index: '02',
    kind: 'live',
    name: 'GUZO',
    category: 'Company Website · Delivery Platform',
    platform: 'web',
    tagline: 'The website for Ethiopia’s everyday delivery app.',
    summary:
      'A multilingual company website for GUZO, a food and package delivery platform live in Adama, with service pages, a delivery-area checker and sign-up forms for restaurants, shops and riders.',
    hue: '#e8590c',
    stack: ['HTML', 'CSS', 'JavaScript', 'JSON-LD', 'Vercel'],
    links: { live: 'https://guzo-group.com/' },
    role: 'Full-stack & mobile development',
    status: 'Live at guzo-group.com',
    note: 'This is a live website. The screenshots on this page were taken from guzo-group.com.',
    outcomesIntro:
      'I don’t have traffic or conversion figures to share for this site, so I won’t quote any. These are the measures I would use to judge it:',
    shots: [
      { id: 'home', label: 'Home', src: '/images/work/guzo/home.webp', width: 1800, height: 1125, url: 'guzo-group.com' },
      { id: 'services', label: 'Services', src: '/images/work/guzo/services.webp', width: 1800, height: 1125, url: 'guzo-group.com/#services' },
      { id: 'partners', label: 'Partners & riders', src: '/images/work/guzo/partners.webp', width: 1800, height: 1125, url: 'guzo-group.com/#partners-riders' },
      { id: 'cities', label: 'Cities & payments', src: '/images/work/guzo/cities.webp', width: 1800, height: 1125, url: 'guzo-group.com/#cities' },
      { id: 'amharic', label: 'Amharic (mobile)', src: '/images/work/guzo/mobile-amharic.webp', width: 780, height: 1688, url: 'guzo-group.com/am', device: 'phone' },
    ],
    overview:
      'GUZO (ጉዞ, “journey” in Amharic) is a delivery and transport platform made for Ethiopia: food and package delivery are live in Adama, with rides and more cities on the way. I built the GUZO platform (customer and courier mobile apps, web platforms for merchants and administrators) and this website, its public face. The site explains the services to customers, recruits restaurants, shops and riders, and works in five languages.',
    problem:
      'A new delivery service has to earn trust with people used to phone calls and cash. Its website has to explain several services at once, speak to customers, businesses and riders, and work for visitors who read Amharic, Afaan Oromo, Tigrinya, Somali or English.',
    problemPoints: [
      'Three audiences (customers, merchants and riders) each need their own path.',
      'English alone would leave out much of the audience.',
      'Availability differs by city, so visitors need to know quickly whether GUZO delivers to them.',
      'Some services are live and others are coming soon, and the difference has to be obvious.',
    ],
    solution:
      'A hand-built static site in five languages. Each audience gets a clear path (get the app, register as a partner, apply to ride), a city checker in the hero answers “do you deliver here?”, and the partner and rider forms submit to the GUZO platform’s registration API.',
    features: [
      { title: 'Five languages', body: 'English, Amharic, Afaan Oromo, Tigrinya and Somali, each at its own URL with hreflang alternates.' },
      { title: 'Delivery-area checker', body: 'Visitors enter a city or address in the hero to see whether GUZO delivers there yet.' },
      { title: 'Service pages', body: 'Food and package delivery marked live; rides and large-item moves clearly marked as coming soon.' },
      { title: 'Partner & rider sign-up', body: 'Validated registration forms for merchants and riders that submit to the GUZO platform.' },
      { title: 'Business services', body: 'Sections for restaurants and shops, hotels and guest houses, and company travel.' },
      { title: 'Local payments', body: 'A section showing the Ethiopian wallets and gateways customers already use, plus cash on delivery.' },
      { title: 'Light & dark themes', body: 'A theme toggle in the header, with both themes styled throughout.' },
      { title: 'Search & sharing', body: 'Per-language titles and descriptions, Open Graph tags and JSON-LD structured data.' },
    ],
    architecture: {
      layers: [
        { name: 'Pages', items: ['Static HTML per language', '/, /am, /om, /ti, /so', 'Semantic sections & skip link'] },
        { name: 'Styling', items: ['Hand-written CSS', 'Light and dark themes', 'Noto Sans Ethiopic for Ge’ez script'] },
        { name: 'Behaviour', items: ['Vanilla JavaScript', 'Language switch & city checker', 'Form validation'] },
        { name: 'Platform', items: ['Forms post to GUZO’s registration API', 'Hosted on Vercel', 'Custom domain'] },
      ],
      notes: [
        'No framework: the pages ship as plain HTML, CSS and JavaScript.',
        'Ethiopic text uses Noto Sans Ethiopic alongside Outfit and Plus Jakarta Sans for Latin text.',
        'Each language has its own URL with hreflang alternates, so search engines can serve the right version.',
        'JSON-LD structured data and Open Graph tags describe the business for search results and link previews.',
      ],
    },
    decisions: [
      { title: 'Answer the first question first', body: 'The first thing most visitors want to know is whether GUZO delivers to them, so the city checker sits in the hero.' },
      { title: 'One path per audience', body: 'Customers, merchants and riders each get their own call to action and section, instead of one generic sign-up.' },
      { title: 'Local by default', body: 'Five languages, Ethiopic typography and familiar payment methods make the service feel built for Ethiopia, not translated for it.' },
    ],
    challenges: [
      { title: 'Five languages, two scripts', body: 'Ge’ez and Latin text differ in shape and line length, so the layout and type have to hold up in every language, not just English.' },
      { title: 'Live versus coming soon', body: 'Services and cities launch at different times, so every card carries a clear Live or Coming soon label.' },
      { title: 'Forms that hand off to the platform', body: 'Partner and rider applications are validated in the browser before they are sent to the GUZO platform’s API.' },
    ],
    metrics: [
      'App downloads that start from the website.',
      'Partner and rider applications submitted.',
      'Visits per language, to guide translation work.',
      'City-checker searches for areas GUZO doesn’t serve yet, as a demand signal.',
    ],
  },
  {
    slug: 'shemeta',
    index: '03',
    kind: 'live',
    name: 'Shemeta',
    category: 'E-commerce Marketplace · Web & Mobile',
    platform: 'web',
    tagline: 'A second-hand marketplace built for Ethiopia.',
    summary:
      'Shemeta (ሸመታ) is a buy-and-sell marketplace for Ethiopia: listings, real-time chat with sellers, offers, checkout with local payment methods, a bilingual AI assistant, and web, admin and mobile clients on one shared API.',
    hue: '#5d7430',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Node.js', 'Express', 'Socket.io', 'Supabase', 'React Native'],
    links: { live: 'https://shemeta.et/' },
    role: 'Full-stack design & development',
    status: 'Live at shemeta.et',
    note: 'This is a live product. The screenshots on this page were taken from shemeta.et.',
    outcomesIntro:
      'I don’t have usage or sales figures to share for Shemeta, so I won’t quote any. These are the measures I would use to judge it:',
    shots: [
      { id: 'home', label: 'Home', src: '/images/work/shemeta/home.webp', width: 1800, height: 975, url: 'shemeta.et' },
      { id: 'amharic', label: 'Amharic', src: '/images/work/shemeta/home-am.webp', width: 1800, height: 975, url: 'shemeta.et' },
      { id: 'assistant', label: 'ShemetaBot', src: '/images/work/shemeta/bot.webp', width: 1800, height: 1125, url: 'shemeta.et' },
      { id: 'login', label: 'Sign in', src: '/images/work/shemeta/login.webp', width: 1800, height: 1125, url: 'shemeta.et/login' },
      { id: 'register', label: 'Create account', src: '/images/work/shemeta/register.webp', width: 1800, height: 1125, url: 'shemeta.et/register' },
      { id: 'mobile', label: 'Mobile (Amharic)', src: '/images/work/shemeta/mobile-am.webp', width: 780, height: 1328, url: 'shemeta.et', device: 'phone' },
    ],
    overview:
      'Shemeta (ሸመታ, “shopping” in Amharic) is a marketplace where people in Ethiopia buy and sell second-hand goods: electronics, cars, property, furniture, fashion, services and jobs. It is a monorepo with one Express and Socket.io API behind four clients: the marketplace website, a separate admin website, an Expo mobile app and a courier app for deliveries.',
    problem:
      'Buying second-hand in Ethiopia usually happens through social media groups and phone calls. Listings are hard to search, prices are hard to compare, it is hard to know whether a seller can be trusted, and payment and delivery are arranged by hand.',
    problemPoints: [
      'Listings scattered across chats and groups, with no search or categories.',
      'No way to check a seller before meeting them.',
      'Payment and delivery agreed one conversation at a time.',
      'Most tools are in English only.',
    ],
    solution:
      'One marketplace with structured listings, search and categories, seller profiles and identity verification, chat and offers in real time, and a checkout that covers delivery and the payment methods people already use. The interface works in English, Amharic, Afaan Oromo and Tigrinya, on the web and on phones.',
    features: [
      { title: 'Listings by category', body: 'Dedicated listing flows for goods, cars, property, services and jobs, with photos stored in Supabase Storage.' },
      { title: 'Real-time chat', body: 'Buyers and sellers message each other over Socket.io, with read receipts and notifications.' },
      { title: 'Offers', body: 'Buyers make an offer on a listing; the seller accepts or declines it.' },
      { title: 'Checkout & local payments', body: 'A delivery step and a payment step, with Telebirr, CBE Birr and Chapa among the options.' },
      { title: 'Trust & verification', body: 'Seller profiles, ratings and an identity-verification flow, plus reporting for admins to review.' },
      { title: 'ShemetaBot', body: 'An AI shopping assistant that answers in Amharic or English, backed by Hugging Face and Groq with an offline Amharic fallback.' },
      { title: 'Four languages', body: 'English, Amharic, Afaan Oromo and Tigrinya through i18next, switchable from the header.' },
      { title: 'Sign-in options', body: 'Passkeys, Google and Apple sign-in, or email and password, with JWT access and refresh tokens.' },
      { title: 'Seller tools', body: 'Sales, purchases, statistics, wallet, favourites and notifications pages for each account.' },
    ],
    architecture: {
      layers: [
        { name: 'Clients', items: ['Marketplace web (React + Vite)', 'Admin website (separate deploy)', 'Expo mobile & courier apps'] },
        { name: 'API', items: ['Node.js + Express', 'Socket.io for chat', 'Zod validation, Helmet, rate limiting'] },
        { name: 'Data', items: ['Supabase PostgreSQL', 'Supabase Storage for images', 'SQL schema & migrations'] },
        { name: 'Hosting', items: ['Web on Vercel (shemeta.et)', 'API on Render', 'Email and SMS notifications'] },
      ],
      notes: [
        'Every client talks to the same REST API, so web, admin and mobile share one set of rules for listings, chat and orders.',
        'The admin website is its own Vercel project, kept out of the public marketplace bundle.',
        'Routes are lazy-loaded and server data is cached with TanStack Query.',
        'The Amharic assistant tries hosted models first and falls back to an offline responder, so it always answers.',
      ],
    },
    decisions: [
      { title: 'One API, many clients', body: 'A single backend serves the website, admin site and mobile apps, so a rule changed once applies everywhere.' },
      { title: 'Local first', body: 'Amharic and other Ethiopian languages, Ethiopic typography and local payment methods are part of the core product, not add-ons.' },
      { title: 'Trust built into the flow', body: 'Verification, ratings, offers and in-app chat keep the whole deal on the platform instead of in private messages.' },
    ],
    challenges: [
      { title: 'Several clients, one data model', body: 'The web, admin and mobile apps all read and write the same listings, chats and orders, so changes to the API have to keep every client working.' },
      { title: 'Amharic AI', body: 'Good Amharic language models are scarce, so the assistant chains several providers and keeps an offline fallback.' },
      { title: 'Real-time at small scale', body: 'Chat, offers and notifications have to arrive instantly without a large infrastructure budget.' },
    ],
    metrics: [
      'Listings created per week, by category.',
      'Share of chats that lead to an offer or order.',
      'Repeat buyers and sellers.',
      'Use of each language and of ShemetaBot.',
    ],
  },
  {
    slug: 'evangadi-forum',
    index: '04',
    kind: 'live',
    name: 'Evangadi Forum',
    category: 'Q&A Community Platform · Full-stack',
    platform: 'web',
    tagline: 'A question-and-answer forum for developers, with an AI assistant.',
    summary:
      'A full-stack Q&A forum where developers ask questions, answer each other and join topic groups, with an AI assistant powered by Google Gemini built into every signed-in page.',
    hue: '#1d4ed8',
    stack: ['React', 'React Router', 'Axios', 'CSS Modules', 'Node.js', 'Express', 'MySQL', 'JWT', 'Gemini API'],
    links: { live: 'https://evangadi-forum-ten-iota.vercel.app/', github: 'https://github.com/zebibu/Evangadi-Forum' },
    role: 'Full-stack development',
    status: 'Live on Vercel',
    note: 'This is a live project. The screenshots were taken from the deployed site; the signed-in screens show sample questions and answers.',
    outcomesIntro:
      'I don’t have usage figures to share for this forum, so I won’t quote any. These are the measures I would use to judge it:',
    shots: [
      { id: 'home', label: 'Questions', src: '/images/work/evangadi/home.webp', width: 1800, height: 1125, url: 'evangadi-forum-ten-iota.vercel.app' },
      { id: 'answer', label: 'Question & answers', src: '/images/work/evangadi/answer.webp', width: 1800, height: 1125, url: 'evangadi-forum-ten-iota.vercel.app/home/answers' },
      { id: 'ai', label: 'AI assistant', src: '/images/work/evangadi/ai.webp', width: 1800, height: 1125, url: 'evangadi-forum-ten-iota.vercel.app' },
      { id: 'ask', label: 'Ask a question', src: '/images/work/evangadi/ask.webp', width: 1800, height: 1125, url: 'evangadi-forum-ten-iota.vercel.app/question' },
      { id: 'login', label: 'Sign in', src: '/images/work/evangadi/login.webp', width: 1800, height: 1125, url: 'evangadi-forum-ten-iota.vercel.app/login' },
      { id: 'mobile', label: 'Mobile', src: '/images/work/evangadi/mobile.webp', width: 780, height: 1328, url: 'evangadi-forum-ten-iota.vercel.app', device: 'phone' },
    ],
    overview:
      'Evangadi Forum is a community Q&A site for developers and students, in the spirit of Stack Overflow. Members sign up, post questions, answer other people’s questions and join topic groups. A Gemini-powered assistant sits in a side panel on every signed-in page, so people can get a quick explanation before, or instead of, posting publicly.',
    problem:
      'People learning to code get stuck often and need answers quickly. General forums are noisy and intimidating for beginners, and waiting hours for a reply breaks the flow of learning.',
    problemPoints: [
      'Beginners hesitate to post questions in large public forums.',
      'Waiting for a human reply slows learning down.',
      'Answers to common questions get scattered and repeated.',
      'Learners need a simple place to find peers with the same interests.',
    ],
    solution:
      'A focused forum with a clean ask-and-answer flow, guidance on writing a good question, searchable question lists and topic groups, plus an AI assistant that answers instantly in a side panel. Accounts are protected with hashed passwords and JWT sessions, and members can reset a forgotten password by email.',
    features: [
      { title: 'Accounts & sessions', body: 'Sign-up and login with bcrypt-hashed passwords and JWT tokens; protected routes redirect signed-out visitors to the login page.' },
      { title: 'Ask a question', body: 'A question form with a title and description, plus tips on writing a good question.' },
      { title: 'Answers', body: 'Each question has its own page listing community answers, with a form to add one.' },
      { title: 'Search', body: 'Filter the question list by title as you type.' },
      { title: 'AI assistant', body: 'A chat panel that sends prompts to Google Gemini through the API and shows the reply with a copy button.' },
      { title: 'Community groups', body: 'Browse topic groups and join or leave them, with member counts.' },
      { title: 'Password reset', body: 'Forgot-password and reset-password flows that send a reset link by email with Nodemailer.' },
      { title: 'Responsive layout', body: 'A mobile menu and single-column layout for phones.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + Vite', 'React Router with protected routes', 'Axios API client'] },
        { name: 'API', items: ['Node.js + Express REST API', 'JWT auth middleware', 'Gemini AI endpoint'] },
        { name: 'Data', items: ['MySQL (users, questions, answers, groups)', 'SSL connection to a hosted database', 'SQL schema & install route'] },
        { name: 'Hosting', items: ['Client on Vercel', 'API on Render', 'Email via Nodemailer'] },
      ],
      notes: [
        'The client and server live in separate folders and deploy separately.',
        'Every protected API route checks the JWT in the Authorization header.',
        'The AI key stays on the server: the browser only talks to the forum’s own /ai/ask endpoint.',
        'The schema covers users, questions, answers, groups and group membership.',
      ],
    },
    decisions: [
      { title: 'AI next to the community, not instead of it', body: 'The assistant gives a quick first answer, while questions and answers from people stay the heart of the forum.' },
      { title: 'Keep secrets on the server', body: 'The Gemini key and database credentials never reach the browser; the client calls the forum API only.' },
      { title: 'Help people ask better questions', body: 'The ask page explains how to write a clear question, which leads to better answers.' },
    ],
    challenges: [
      { title: 'Session handling', body: 'Keeping users signed in across pages with a stored token, and sending them to login when it is missing or invalid.' },
      { title: 'Relational data', body: 'Linking users, questions, answers and group memberships cleanly in MySQL.' },
      { title: 'Calling an AI model safely', body: 'Proxying prompts through the API, handling failures gracefully and showing a clear message when the AI is unavailable.' },
    ],
    metrics: [
      'Questions asked and share that receive an answer.',
      'Time to first answer.',
      'How often the AI assistant is used before posting.',
      'Group joins and returning members.',
    ],
  },
  {
    slug: 'nexus-erp',
    index: '05',
    name: 'NexusERP',
    category: 'Enterprise Resource Planning',
    platform: 'web',
    tagline: 'One operational source of truth for growing businesses.',
    summary:
      'An ERP platform that unifies inventory, purchasing, sales, suppliers, people and finance behind role-based access and a live executive dashboard.',
    hue: '#7090ff',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker'],
    links: {},
    overview:
      'NexusERP is designed for small and mid-sized companies that have outgrown spreadsheets but find enterprise suites too heavy. It brings every operational module into one workspace with a consistent data model, so a purchase order, the stock it replenishes and the invoice it produces are all connected.',
    problem:
      'Growing companies typically run operations across disconnected spreadsheets and point tools. Stock counts drift from reality, purchasing happens reactively, and management only sees performance at month-end.',
    problemPoints: [
      'Inventory, sales and finance live in separate files with no shared identifiers.',
      'Reorders are triggered by someone noticing an empty shelf.',
      'Leadership waits for manual reports to understand margins and cash position.',
      'Everyone can edit everything — there is no audit trail or permission model.',
    ],
    solution:
      'A modular ERP built around a single relational schema. Every module writes to the same ledger of business events, which powers real-time KPIs, low-stock alerts, and an audit log. Role-based access control scopes both the navigation and the API.',
    features: [
      { title: 'Executive dashboard', body: 'Revenue, gross margin, open orders and cash KPIs with period comparison and drill-downs.' },
      { title: 'Inventory management', body: 'Multi-warehouse stock levels, reorder points, batch tracking and stock movement history.' },
      { title: 'Purchase orders', body: 'Draft → approve → receive workflow with partial receipts and supplier lead-time tracking.' },
      { title: 'Sales management', body: 'Quotes, orders and invoices with automatic stock reservation on confirmation.' },
      { title: 'Supplier management', body: 'Supplier profiles, price lists, performance scoring and on-time delivery rates.' },
      { title: 'Employee management', body: 'Departments, roles and an employee directory linked to approval permissions.' },
      { title: 'Financial overview', body: 'Receivables, payables and margin by product line, derived from operational data.' },
      { title: 'Reports & analytics', body: 'Saved, filterable reports with CSV export and scheduled email delivery.' },
      { title: 'Role-based access control', body: 'Granular permissions enforced on both UI routes and API endpoints.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript SPA', 'TanStack Query for server state', 'Route-level code splitting', 'Permission-aware navigation'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Zod request validation', 'JWT access + refresh tokens', 'RBAC middleware per route'] },
        { name: 'Domain', items: ['Inventory, Purchasing, Sales, Finance modules', 'Domain events for stock movements', 'Transactional services'] },
        { name: 'Data', items: ['PostgreSQL with Prisma ORM', 'Row-level audit log table', 'Materialised views for KPIs', 'Nightly backups'] },
      ],
      notes: [
        'Stock is never edited directly: every change is a movement record, so balances are always explainable.',
        'KPI queries read from materialised views refreshed on write, keeping the dashboard fast as data grows.',
      ],
    },
    decisions: [
      { title: 'Information density without noise', body: 'Operators scan tables all day, so rows are compact, numbers are tabular-aligned, and colour is reserved for status — never decoration.' },
      { title: 'Filters that persist', body: 'Filters live in the URL so a filtered view can be bookmarked or shared with a colleague.' },
      { title: 'Progressive disclosure', body: 'The dashboard answers “are we OK?” in five seconds; detail is one click away in each module.' },
    ],
    challenges: [
      { title: 'Concurrent stock updates', body: 'Two orders reserving the last units at once must not oversell. Reservations run inside a serialisable transaction with a row lock on the stock record.' },
      { title: 'Permission model that scales', body: 'Instead of hard-coding roles, permissions are resource:action pairs grouped into roles, so new roles require no code changes.' },
      { title: 'Fast dashboards on growing data', body: 'Aggregations are pre-computed in materialised views and refreshed incrementally rather than calculated per request.' },
    ],
    metrics: [
      'Time to answer “what is our stock value today?” — target: under 10 seconds.',
      'Stockout incidents per month after automated reorder alerts.',
      'Hours spent on manual month-end reporting.',
    ],
  },
  {
    slug: 'clientflow',
    index: '06',
    name: 'ClientFlow',
    category: 'Customer Relationship Management',
    platform: 'web',
    tagline: 'A CRM sales teams actually want to open.',
    summary:
      'A CRM with a drag-and-drop pipeline, customer timelines, follow-up reminders and team performance analytics — built for speed of daily use.',
    hue: '#a78bff',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'dnd-kit'],
    links: {},
    overview:
      'ClientFlow focuses on the moments that matter to a salesperson: knowing who to call today, seeing the full history of a customer in one place, and moving deals forward with as little data entry as possible.',
    problem:
      'Sales teams often abandon their CRM because updating it feels like admin work. Data goes stale, follow-ups are missed, and managers lose visibility into the real pipeline.',
    problemPoints: [
      'Follow-ups depend on personal memory or sticky notes.',
      'Customer history is scattered across inboxes and chat threads.',
      'Pipeline forecasts are guesses because deal stages are rarely updated.',
    ],
    solution:
      'A pipeline-first interface where moving a card is the update. Every interaction is logged to a unified activity timeline, reminders are generated from deal stage rules, and analytics are derived automatically from that activity.',
    features: [
      { title: 'Sales pipeline', body: 'Customisable stages with weighted deal values and a drag-and-drop Kanban board.' },
      { title: 'Lead management', body: 'Capture, qualify and assign leads with source tracking and duplicate detection.' },
      { title: 'Customer profiles', body: 'Company and contact records with deals, notes, files and lifetime value.' },
      { title: 'Activity timeline', body: 'Calls, emails, meetings and stage changes in one chronological feed.' },
      { title: 'Follow-up reminders', body: 'Automatic tasks when a deal sits too long in a stage, plus manual reminders.' },
      { title: 'Contact management', body: 'Search, segment and tag contacts; import from CSV.' },
      { title: 'Sales analytics', body: 'Win rate, cycle length, pipeline velocity and forecast by month.' },
      { title: 'Team performance', body: 'Leaderboard and per-rep activity metrics for managers.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['Next.js App Router', 'Optimistic UI for pipeline moves', 'dnd-kit accessible drag and drop'] },
        { name: 'API', items: ['Route handlers + service layer', 'Server-side validation', 'Session auth with team scoping'] },
        { name: 'Jobs', items: ['Scheduled reminder generation', 'Stale-deal detection', 'Daily digest emails'] },
        { name: 'Data', items: ['PostgreSQL', 'Activity table as the event log', 'Full-text search on contacts'] },
      ],
      notes: [
        'Drag-and-drop moves update the UI instantly and reconcile with the server, rolling back on failure.',
        'All analytics are computed from the activity log, so reports never disagree with the timeline.',
      ],
    },
    decisions: [
      { title: 'The board is the form', body: 'Moving a deal between columns replaces a multi-field edit form — the most common update becomes a single gesture.' },
      { title: 'Keyboard-first', body: 'A command palette and keyboard shortcuts for logging calls and creating deals, because power users live in the CRM.' },
      { title: 'Calm colour', body: 'Each stage has a muted tint; only overdue items use strong colour so attention goes where it is needed.' },
    ],
    challenges: [
      { title: 'Accessible drag and drop', body: 'Pipeline moves also work via keyboard and screen readers using dnd-kit sensors and live-region announcements.' },
      { title: 'Ordering within columns', body: 'Fractional indexing keeps card order stable without rewriting every row on each move.' },
    ],
    metrics: [
      'Percentage of deals with an activity logged in the last 7 days.',
      'Missed follow-ups per rep per month.',
      'Forecast accuracy versus closed revenue.',
    ],
  },
  {
    slug: 'factory-os',
    index: '07',
    name: 'FactoryOS',
    category: 'Manufacturing & Production',
    platform: 'web',
    tagline: 'Real-time visibility from raw material to finished goods.',
    summary:
      'A manufacturing execution dashboard for production planning, machine status, material tracking and quality control — informed by hands-on experience on a production line.',
    hue: '#f5b84b',
    stack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL', 'TimescaleDB', 'Tailwind CSS'],
    links: {},
    overview:
      'FactoryOS gives production managers and line supervisors a live view of the plant: what is being made, which machines are running, where materials are short, and how quality is trending.',
    problem:
      'On many production floors, status lives on whiteboards and in operators’ heads. Downtime is discovered late, material shortages stop lines unexpectedly, and quality issues are spotted after batches are complete.',
    problemPoints: [
      'No single view of which machines are running, idle or down.',
      'Production schedules are rebuilt by hand whenever an order changes.',
      'Quality checks are recorded on paper and analysed weeks later.',
    ],
    solution:
      'A real-time dashboard fed by machine telemetry over WebSockets, combined with a production planner, material requirements tracking and digital quality checks that flag deviations immediately.',
    features: [
      { title: 'Production planning', body: 'Plan manufacturing orders against line capacity with a drag-to-reschedule timeline.' },
      { title: 'Manufacturing orders', body: 'Bill of materials, routing steps and progress per order.' },
      { title: 'Production schedules', body: 'Shift-based schedules with changeover time built in.' },
      { title: 'Raw material tracking', body: 'Material consumption against BOM with shortage forecasts.' },
      { title: 'Inventory monitoring', body: 'Work-in-progress and finished goods by location.' },
      { title: 'Machine status', body: 'Live running / idle / down state, OEE and downtime reasons per machine.' },
      { title: 'Quality control', body: 'Digital checklists, tolerance limits and SPC charts with out-of-range alerts.' },
      { title: 'Production analytics', body: 'Throughput, yield, scrap rate and OEE trends by line and shift.' },
      { title: 'Workflow monitoring', body: 'Step-by-step order progress with bottleneck highlighting.' },
    ],
    architecture: {
      layers: [
        { name: 'Edge', items: ['Machine telemetry gateway (simulated)', 'MQTT → WebSocket bridge'] },
        { name: 'Client', items: ['React dashboard', 'WebSocket subscription per line', 'Virtualised tables'] },
        { name: 'API', items: ['Node.js REST + WebSocket server', 'Event-driven status updates', 'Role-based access'] },
        { name: 'Data', items: ['PostgreSQL for orders & BOM', 'TimescaleDB for time-series telemetry', 'Continuous aggregates for OEE'] },
      ],
      notes: [
        'Telemetry is stored as time-series data with continuous aggregates, so OEE over any window is a cheap query.',
        'The UI subscribes only to the lines on screen to keep socket traffic low.',
      ],
    },
    decisions: [
      { title: 'Readable from across the room', body: 'Large status tiles and a high-contrast palette so the dashboard works on a wall-mounted screen.' },
      { title: 'Status is shape + colour', body: 'Running, idle and down use distinct icons as well as colour for colour-blind operators.' },
      { title: 'Alerts with context', body: 'Every alert links to the machine, order and last quality check involved.' },
    ],
    challenges: [
      { title: 'High-frequency updates', body: 'Machine events are batched client-side into animation frames so the UI stays smooth under load.' },
      { title: 'Accurate OEE', body: 'Availability, performance and quality are computed from raw events with planned downtime excluded.' },
    ],
    metrics: [
      'Mean time to detect machine downtime.',
      'Overall Equipment Effectiveness (OEE) by line.',
      'Scrap rate before and after digital quality checks.',
    ],
  },
  {
    slug: 'marketly',
    index: '08',
    name: 'Marketly',
    category: 'E-commerce & Marketplace',
    platform: 'web',
    tagline: 'A storefront and admin built for conversion.',
    summary:
      'A complete commerce platform — fast storefront, faceted search, cart and checkout, customer accounts and an admin dashboard with sales analytics.',
    hue: '#3ecf8e',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Redux Toolkit'],
    links: {},
    overview:
      'Marketly builds on my earlier e-commerce clone work and takes it to product level: a storefront optimised for speed and conversion, plus the operational back office a real store needs.',
    problem:
      'Small retailers lose sales to slow pages and clumsy checkouts, and then manage orders through a patchwork of email and spreadsheets.',
    problemPoints: [
      'Product pages are slow on mobile, increasing bounce rate.',
      'Search returns poor results and filters are limited.',
      'Checkout requires account creation and too many steps.',
      'Order status is tracked manually.',
    ],
    solution:
      'A statically optimised storefront with faceted search, a persistent cart, guest checkout in three steps, and an admin dashboard for catalogue, orders and customers.',
    features: [
      { title: 'Modern storefront', body: 'Statically generated category and product pages with optimised images.' },
      { title: 'Product catalogue', body: 'Variants, inventory per variant, collections and rich media.' },
      { title: 'Search & filtering', body: 'Faceted filters by category, price, rating and availability with instant results.' },
      { title: 'Shopping cart', body: 'Persistent cart synced across devices for signed-in users.' },
      { title: 'Checkout', body: 'Guest checkout, address validation and Stripe payments.' },
      { title: 'Order management', body: 'Fulfilment status, refunds and customer notifications.' },
      { title: 'Customer accounts', body: 'Order history, saved addresses and wishlists.' },
      { title: 'Admin dashboard', body: 'Catalogue editing, order queue and customer lookup.' },
      { title: 'Sales analytics', body: 'Revenue, average order value, conversion funnel and top products.' },
    ],
    architecture: {
      layers: [
        { name: 'Storefront', items: ['Next.js static generation + ISR', 'Image optimisation', 'Client cart state'] },
        { name: 'API', items: ['REST endpoints for cart, orders, catalogue', 'Stripe webhooks for payment events', 'Idempotent order creation'] },
        { name: 'Admin', items: ['Protected dashboard routes', 'Role-based staff permissions'] },
        { name: 'Data', items: ['PostgreSQL', 'Inventory reservations with expiry', 'Search index on products'] },
      ],
      notes: [
        'Orders are created from Stripe webhook events with idempotency keys, so a retried webhook never duplicates an order.',
        'Product pages revalidate on catalogue change rather than on a timer.',
      ],
    },
    decisions: [
      { title: 'Product first', body: 'Large imagery, clear price and a single primary action on every product card.' },
      { title: 'Three-step checkout', body: 'Contact → shipping → payment, with a persistent order summary to reduce anxiety.' },
      { title: 'Trust signals, not clutter', body: 'Delivery estimate and return policy beside the buy button instead of pop-ups.' },
    ],
    challenges: [
      { title: 'Inventory race conditions', body: 'Stock is reserved at checkout start with a timed hold and released if payment does not complete.' },
      { title: 'Fast filtering', body: 'Facet counts are computed in a single grouped query and cached per filter combination.' },
    ],
    metrics: [
      'Largest Contentful Paint on product pages — target: under 2.0s on mobile.',
      'Checkout completion rate.',
      'Average order value.',
    ],
  },
  {
    slug: 'workspace',
    index: '09',
    name: 'WorkSpace',
    category: 'Project & Workforce Management',
    platform: 'web',
    tagline: 'Plan, track and ship — together.',
    summary:
      'A project management platform with Kanban boards, assignments, calendars, file attachments, notifications and team performance analytics.',
    hue: '#ff8a65',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    links: {},
    overview:
      'WorkSpace helps small teams keep projects on track without the configuration overhead of enterprise tools. Real-time collaboration means everyone sees the same board, instantly.',
    problem:
      'Teams coordinate work across chat, email and spreadsheets. Ownership is unclear, deadlines slip silently, and managers spend time chasing status updates.',
    problemPoints: [
      'Nobody is sure who owns a task or when it is due.',
      'Status meetings exist only to find out what is happening.',
      'Files related to a task are buried in chat history.',
    ],
    solution:
      'Project boards with clear ownership and due dates, real-time updates over WebSockets, a shared calendar and a notification system that surfaces only what each person needs to act on.',
    features: [
      { title: 'Project dashboard', body: 'Progress, upcoming deadlines and workload across all projects.' },
      { title: 'Kanban tasks', body: 'Columns, priorities, labels, subtasks and checklists.' },
      { title: 'Team collaboration', body: 'Comments with mentions and live presence on boards.' },
      { title: 'Task assignment', body: 'Assignees, watchers and workload balancing.' },
      { title: 'Deadlines & calendar', body: 'Calendar view of due dates with drag-to-reschedule.' },
      { title: 'Progress tracking', body: 'Milestones and burndown per project.' },
      { title: 'File attachments', body: 'Upload files to tasks with previews.' },
      { title: 'Notifications', body: 'In-app and email notifications with per-project preferences.' },
      { title: 'Performance analytics', body: 'Cycle time, throughput and on-time completion rate.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React SPA', 'Socket.IO client for live updates', 'Optimistic task edits'] },
        { name: 'API', items: ['Express REST API', 'Socket.IO rooms per project', 'JWT authentication'] },
        { name: 'Services', items: ['Notification fan-out', 'File storage via signed URLs'] },
        { name: 'Data', items: ['MongoDB with project-scoped collections', 'Indexes on assignee + due date'] },
      ],
      notes: [
        'Each project is a Socket.IO room, so updates are broadcast only to people viewing that project.',
        'Files upload directly to object storage with signed URLs, keeping the API stateless.',
      ],
    },
    decisions: [
      { title: 'My Work view', body: 'A personal view of tasks across projects sorted by due date — the screen most people open first.' },
      { title: 'Quiet notifications', body: 'Only mentions, assignments and due-soon items notify by default.' },
    ],
    challenges: [
      { title: 'Conflicting edits', body: 'Last-write-wins per field with version checks prevents one user silently overwriting another’s changes.' },
      { title: 'Presence at scale', body: 'Presence heartbeats are throttled and aggregated per room.' },
    ],
    metrics: [
      'On-time task completion rate.',
      'Average cycle time from “In progress” to “Done”.',
      'Time spent in status meetings.',
    ],
  },
  {
    slug: 'logitrack',
    index: '10',
    name: 'LogiTrack',
    category: 'Logistics & Warehouse',
    platform: 'web',
    tagline: 'Every shipment, every pallet, in real time.',
    summary:
      'A logistics and warehouse management app with stock control, order processing, live shipment tracking, fleet overview and delivery analytics.',
    hue: '#38c6e8',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'PostGIS', 'WebSockets', 'Mapbox GL'],
    links: {},
    overview:
      'LogiTrack connects the warehouse floor with the road. Operators process orders and manage stock while dispatchers follow every vehicle and delivery from a single screen.',
    problem:
      'Logistics teams juggle phone calls, spreadsheets and carrier portals to answer the most common question from customers: “where is my order?”',
    problemPoints: [
      'Shipment status is checked manually across carriers.',
      'Pick lists are printed and errors are discovered at delivery.',
      'Fleet utilisation is unknown until the end of the week.',
    ],
    solution:
      'A unified operations dashboard with live shipment status, map-based fleet tracking, digital pick-and-pack workflows and analytics on delivery performance.',
    features: [
      { title: 'Warehouse dashboard', body: 'Inbound, outbound, capacity and pick rate at a glance.' },
      { title: 'Stock management', body: 'Bin locations, cycle counts and stock transfers.' },
      { title: 'Shipment tracking', body: 'Status timeline from dispatch to proof of delivery.' },
      { title: 'Delivery management', body: 'Route assignment, ETAs and delivery exceptions.' },
      { title: 'Order processing', body: 'Pick, pack and ship workflow with barcode verification.' },
      { title: 'Fleet overview', body: 'Vehicle positions, status and utilisation on a live map.' },
      { title: 'Real-time simulation', body: 'Simulated GPS feed to demonstrate live updates.' },
      { title: 'Logistics analytics', body: 'On-time delivery rate, cost per delivery and lane performance.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React dashboard', 'Mapbox GL fleet map', 'WebSocket position stream'] },
        { name: 'API', items: ['Express REST API', 'WebSocket gateway', 'Carrier adapter interface'] },
        { name: 'Simulation', items: ['GPS route simulator', 'Event generator for status changes'] },
        { name: 'Data', items: ['PostgreSQL + PostGIS for geospatial queries', 'Shipment event log'] },
      ],
      notes: [
        'PostGIS answers “which vehicles are within 5 km of this depot?” directly in SQL.',
        'Shipment status is an append-only event log, giving a complete, auditable timeline.',
      ],
    },
    decisions: [
      { title: 'Exceptions first', body: 'Delayed and failed deliveries are pinned to the top — the happy path needs no attention.' },
      { title: 'Map + list together', body: 'Selecting a shipment in the list focuses it on the map, and vice versa.' },
    ],
    challenges: [
      { title: 'Smooth vehicle motion', body: 'Positions arrive every few seconds; the map interpolates between points so vehicles glide instead of jumping.' },
      { title: 'Carrier differences', body: 'An adapter layer normalises each carrier’s status codes to a common set.' },
    ],
    metrics: [
      'On-time delivery rate.',
      'Pick accuracy (orders shipped without error).',
      'Customer “where is my order?” enquiries per week.',
    ],
  },
  {
    slug: 'fittrack',
    index: '11',
    name: 'FitTrack',
    category: 'Mobile Application',
    platform: 'mobile',
    tagline: 'Health and fitness tracking that keeps you going.',
    summary:
      'A mobile-first fitness app with onboarding, a personal dashboard, activity tracking, workout plans, progress charts and achievements.',
    hue: '#c6f432',
    stack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'MongoDB', 'React Query'],
    links: {},
    overview:
      'FitTrack is a mobile application concept that turns daily activity data into motivation: clear goals, visible progress and small wins that build habits.',
    problem:
      'Most people stop using fitness apps within weeks. Dashboards overwhelm with data, goals feel abstract, and progress is hard to see day to day.',
    problemPoints: [
      'Onboarding asks too much before showing any value.',
      'Metrics are presented without context or meaning.',
      'There is no sense of momentum or reward.',
    ],
    solution:
      'A focused mobile experience: a 60-second onboarding that sets one primary goal, a dashboard built around activity rings, simple workout plans and achievements that reward consistency over intensity.',
    features: [
      { title: 'Onboarding', body: 'Goal selection, profile basics and permissions in under a minute.' },
      { title: 'Personal dashboard', body: 'Daily rings for movement, exercise and steps with streaks.' },
      { title: 'Activity tracking', body: 'Steps, distance, calories and heart-rate zones per session.' },
      { title: 'Workout planning', body: 'Weekly plans with guided sessions and rest days.' },
      { title: 'Progress charts', body: 'Weekly and monthly trends with personal bests.' },
      { title: 'Goals & achievements', body: 'Badges for streaks and milestones.' },
      { title: 'User profile', body: 'Body metrics, preferences and connected devices.' },
      { title: 'Mobile navigation', body: 'Thumb-friendly bottom tab bar with haptic feedback.' },
    ],
    architecture: {
      layers: [
        { name: 'App', items: ['React Native + Expo', 'React Navigation tabs', 'Offline-first local storage'] },
        { name: 'Sync', items: ['React Query with background sync', 'HealthKit / Health Connect adapters'] },
        { name: 'API', items: ['Node.js REST API', 'JWT auth', 'Push notifications'] },
        { name: 'Data', items: ['MongoDB time-bucketed activity documents'] },
      ],
      notes: [
        'The app works offline and syncs in the background, so logging a workout never waits for the network.',
      ],
    },
    decisions: [
      { title: 'One-handed use', body: 'Primary actions sit in the bottom third of the screen within thumb reach.' },
      { title: 'Celebrate small wins', body: 'Closing a ring triggers a subtle animation and haptic, reinforcing the habit.' },
      { title: 'High-contrast data', body: 'A dark UI with a single vivid accent makes charts readable outdoors.' },
    ],
    challenges: [
      { title: 'Offline sync conflicts', body: 'Activity is append-only, so offline entries merge without conflicts.' },
      { title: 'Battery impact', body: 'Health data is read in batches from the OS rather than tracked continuously by the app.' },
    ],
    metrics: [
      'Day-30 retention.',
      'Onboarding completion rate.',
      'Average weekly active days per user.',
    ],
  },
  {
    slug: 'buildora',
    index: '12',
    name: 'Buildora',
    category: 'Corporate Website & Platform',
    platform: 'web',
    tagline: 'A corporate presence that wins trust and leads.',
    summary:
      'A premium corporate website for a fictional engineering and construction-tech company — CMS-ready, SEO-structured and designed to convert visitors into enquiries.',
    hue: '#e8e1d4',
    stack: ['Next.js', 'TypeScript', 'Headless CMS', 'Tailwind CSS', 'Motion', 'Vercel'],
    links: {},
    overview:
      'Buildora is a fictional company that builds smart infrastructure. The website presents its services, products and case studies with editorial typography and refined motion, while giving the marketing team full control through a headless CMS.',
    problem:
      'Industrial and B2B companies often have outdated websites that undersell their capabilities, rank poorly in search and depend on developers for every content change.',
    problemPoints: [
      'Content updates require a developer.',
      'Pages load slowly and rank poorly.',
      'There is no clear path from visitor to qualified enquiry.',
    ],
    solution:
      'A statically generated website with structured content models, semantic markup and schema.org data, editorial design that communicates quality, and a contact flow that qualifies leads.',
    features: [
      { title: 'Landing page', body: 'Narrative hero, proof points and clear calls to action.' },
      { title: 'Services & solutions', body: 'Service pages generated from CMS content models.' },
      { title: 'Company information', body: 'About, leadership and careers pages.' },
      { title: 'Product presentation', body: 'Product pages with specs, media and downloads.' },
      { title: 'Case studies', body: 'Filterable case studies by industry and service.' },
      { title: 'Contact forms', body: 'Validated, spam-protected forms routed to the right team.' },
      { title: 'CMS-ready', body: 'Content modelled in a headless CMS with live preview.' },
      { title: 'SEO structure', body: 'Semantic HTML, metadata, sitemaps and structured data.' },
      { title: 'Responsive design', body: 'Editorial layouts that adapt gracefully to every screen.' },
    ],
    architecture: {
      layers: [
        { name: 'Frontend', items: ['Next.js static generation', 'Motion for scroll-linked animation', 'next/image optimisation'] },
        { name: 'Content', items: ['Headless CMS content models', 'Webhook-triggered revalidation', 'Draft preview mode'] },
        { name: 'Forms', items: ['Server action with validation', 'Spam protection', 'CRM / email routing'] },
        { name: 'Delivery', items: ['Vercel edge network', 'Automatic sitemap + robots'] },
      ],
      notes: [
        'Content changes trigger on-demand revalidation of only the affected pages.',
        'Animations respect prefers-reduced-motion and never block content from rendering.',
      ],
    },
    decisions: [
      { title: 'Editorial typography', body: 'Large, confident type and generous whitespace signal a premium brand.' },
      { title: 'Motion with purpose', body: 'Scroll-linked reveals guide the story; nothing animates just to decorate.' },
    ],
    challenges: [
      { title: 'Performance with rich motion', body: 'Animations use transform and opacity only, and heavy sections are lazy-loaded.' },
      { title: 'Flexible content', body: 'Page sections are modular CMS blocks, so marketing can compose new pages without code.' },
    ],
    metrics: [
      'Lighthouse performance and SEO score — target: 95+.',
      'Organic search impressions.',
      'Enquiry form conversion rate.',
    ],
  },
  {
    slug: 'gymdesk',
    index: '13',
    name: 'GymDesk',
    category: 'Gym & Membership Management',
    platform: 'web',
    tagline: 'From sign-up to renewal, every membership under control.',
    summary:
      'A gym management platform: member registration, plans and payments, automatic expiry control, QR check-in at the front desk and WhatsApp renewal reminders before a membership runs out.',
    hue: '#0f766e',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'WhatsApp Cloud API', 'Tailwind CSS'],
    links: {},
    overview:
      'GymDesk is designed for independent gyms and fitness studios that still track memberships in a notebook or spreadsheet. Staff register a member in under a minute, the expiry date is set from the plan, and from then on the system watches every membership: it reminds members before they expire, blocks expired members at check-in and makes renewal one click.',
    problem:
      'Small gyms lose money quietly. Memberships expire without anyone noticing, members keep training for weeks without paying, and the front desk has no quick way to check who is allowed in.',
    problemPoints: [
      'Expiry dates live in a notebook or spreadsheet that nobody checks daily.',
      'Expired members keep coming in because the desk cannot verify them quickly.',
      'Renewal reminders depend on staff remembering to call or text.',
      'The owner has no clear view of active members, churn or monthly revenue.',
    ],
    solution:
      'A single system for the whole membership lifecycle. Registration creates the member, takes payment and sets the expiry date from the plan. A nightly job recalculates every status (active, expiring, expired), sends WhatsApp reminders at 7, 3 and 1 days before expiry, and the QR check-in screen grants or denies access instantly with a renew button for staff.',
    features: [
      { title: 'Member registration', body: 'Name, phone and plan in one form; payment by card, cash or transfer; a welcome message with the member’s QR code on WhatsApp.' },
      { title: 'Plans & pricing', body: 'Monthly, quarterly, annual and class-pack plans, each with its own duration and price.' },
      { title: 'Automatic expiry control', body: 'Every membership is recalculated nightly into active, expiring or expired, with the number of days left.' },
      { title: 'QR check-in', body: 'Members scan their code at the desk; the screen shows access granted or denied, with the reason and a renew button.' },
      { title: 'Renewal reminders', body: 'WhatsApp messages with a payment link at 7, 3 and 1 days before expiry, plus a one-click manual reminder.' },
      { title: 'One-click renewal', body: 'Renewing extends the membership from today or from the current expiry date, whichever is later.' },
      { title: 'Owner dashboard', body: 'Active members, memberships expiring this week, expired and not renewed, revenue and check-ins by hour.' },
      { title: 'Classes & trainers', body: 'Class timetable, capacity and bookings, with class packs deducted on attendance.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript staff app', 'Front-desk check-in screen (tablet)', 'Member QR code page'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Role-based access: owner, staff, trainer', 'Payment provider webhooks'] },
        { name: 'Jobs', items: ['Nightly expiry recalculation', 'Reminder scheduler (7 / 3 / 1 days)', 'WhatsApp Cloud API message templates'] },
        { name: 'Data', items: ['PostgreSQL: members, plans, memberships, payments, check-ins', 'Audit log of renewals and overrides'] },
      ],
      notes: [
        'A membership is a record with a start and end date, never a flag: renewals add a new period, so the full payment history is kept.',
        'Check-in reads a single indexed query (member → latest membership end date), so it answers in milliseconds even at the morning rush.',
      ],
    },
    decisions: [
      { title: 'Traffic-light status everywhere', body: 'Active, expiring and expired use the same three colours on every screen, so staff read a member’s state at a glance.' },
      { title: 'The desk screen does one job', body: 'Check-in shows a huge green tick or red cross with the name, readable from across the room.' },
      { title: 'Renew where the problem appears', body: 'Renew buttons sit on the dashboard, the member list and the check-in screen, so staff never hunt for the payment flow.' },
    ],
    challenges: [
      { title: 'Renewing early without losing days', body: 'A member who renews 5 days before expiry keeps those days: the new period starts at the current end date, not today.' },
      { title: 'Reminders that do not spam', body: 'Each reminder is stored with the membership period it belongs to, so a member never receives the same reminder twice.' },
      { title: 'Class packs vs. time plans', body: 'Class packs expire on whichever comes first, the date or the last class, so both are tracked on the same membership record.' },
    ],
    metrics: [
      'Share of memberships renewed before they expire.',
      'Number of check-ins by expired members (target: zero).',
      'Front-desk time to register a new member (target: under one minute).',
    ],
  },
  {
    slug: 'garageline',
    index: '14',
    name: 'GarageLine',
    category: 'Garage Website & Workshop Management',
    platform: 'web',
    tagline: 'A garage website that books the job and runs the workshop behind it.',
    summary:
      'A car repair garage website with online booking, connected to a workshop system: job board, digital inspection with photos, estimates approved on WhatsApp, and invoices.',
    hue: '#c2410c',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'WhatsApp Cloud API', 'Tailwind CSS'],
    links: {},
    overview:
      'GarageLine combines the two things an independent garage needs: a website that turns visitors into bookings, and a simple system to run the work. A booking made online lands straight on the workshop board, every step sends the customer an update, and the estimate is approved from a WhatsApp link before any work starts.',
    problem:
      'Most small garages take bookings by phone, write jobs on paper and call customers back to ask for approval. The phone rings all day, customers do not know when their car will be ready, and extra work is hard to justify without proof.',
    problemPoints: [
      'Bookings come only by phone, during opening hours.',
      'Job status lives on a whiteboard or in the mechanic’s head.',
      'Customers call repeatedly to ask whether the car is ready.',
      'Extra work is approved over the phone, with no record or photos.',
    ],
    solution:
      'A fast website with fixed-price services and live time slots, and a workshop app behind it. Each booking becomes a job card that moves across the board (booked, inspection, waiting for parts, in repair, ready). Mechanics record a digital inspection with photos, the estimate goes to the customer on WhatsApp, and the approved job card becomes the invoice.',
    features: [
      { title: 'Garage website', body: 'Services with fixed prices, reviews, warranty and contact details, built to load fast on phones.' },
      { title: 'Online booking', body: 'Pick a service and an available time slot, enter the number plate; confirmation and reminder on WhatsApp.' },
      { title: 'Workshop board', body: 'Every car as a card moving through booked → inspection → waiting parts → in repair → ready.' },
      { title: 'Digital inspection', body: 'A checklist (OK, advise, replace) with notes and photos that the customer can see.' },
      { title: 'Estimate approval on WhatsApp', body: 'The customer opens a link, sees parts, labour and photos, and approves; the approval is stored with the job.' },
      { title: 'Customer updates', body: 'Automatic WhatsApp messages when the car is inspected, repaired and ready to collect.' },
      { title: 'Invoices & payments', body: 'Invoices generated from approved job cards with VAT, plus paid, unpaid and overdue tracking.' },
      { title: 'Vehicle history', body: 'Every job, inspection and invoice stored per number plate for the next visit.' },
    ],
    architecture: {
      layers: [
        { name: 'Website', items: ['Prerendered marketing pages for SEO', 'Booking widget with live slots', 'Estimate approval page'] },
        { name: 'Workshop app', items: ['React + TypeScript', 'Board, job card and invoice screens', 'Tablet-friendly inspection form with photo upload'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Slot availability per bay and service duration', 'WhatsApp Cloud API notifications'] },
        { name: 'Data', items: ['PostgreSQL: customers, vehicles, jobs, inspections, invoices', 'Object storage for inspection photos'] },
      ],
      notes: [
        'Slots are computed from bay capacity and service duration, so the website never offers a time the workshop cannot handle.',
        'The estimate link is signed and single-purpose: it shows one job and records who approved it and when.',
      ],
    },
    decisions: [
      { title: 'Prices up front', body: 'Fixed “from” prices on the website remove the main reason customers call before booking.' },
      { title: 'Number plate as the key', body: 'Mechanics search by plate, not by customer name, because that is how they identify cars.' },
      { title: 'Big touch targets in the workshop', body: 'The board and inspection form are designed for a tablet used with dirty hands: large buttons, few fields.' },
    ],
    challenges: [
      { title: 'Double bookings', body: 'Two customers booking the last slot at once are handled with a short reservation hold and a unique constraint per bay and time.' },
      { title: 'Approval you can prove', body: 'Each approval stores the estimate version, timestamp and channel, so there is no dispute about what was agreed.' },
      { title: 'Parts delays', body: 'Jobs waiting for parts keep their place on the board with an expected date, and the customer is told about the delay automatically.' },
    ],
    metrics: [
      'Share of bookings made online instead of by phone.',
      'Phone calls asking “is my car ready?” per week.',
      'Average time from estimate sent to customer approval.',
    ],
  },
  {
    slug: 'shoppilot',
    index: '15',
    name: 'ShopPilot',
    category: 'Retail · AI Automation · WhatsApp & Telegram',
    platform: 'web',
    tagline: 'Sell and support customers on WhatsApp and Telegram, with AI doing the routine work.',
    summary:
      'A store platform with one inbox for WhatsApp and Telegram, an AI assistant that answers from the catalogue, stock and policies, orders and payment links created from chat, and automations for carts, order updates and stock alerts.',
    hue: '#4338ca',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'WhatsApp Cloud API', 'Telegram Bot API', 'LLM API'],
    links: {},
    overview:
      'ShopPilot is designed for shops whose customers already message them on WhatsApp and Telegram. Every conversation arrives in one inbox, the AI assistant answers routine questions about products, stock, delivery and returns using the shop’s own data, and staff turn a conversation into an order with a payment link in one click. Automations take care of abandoned carts, order updates and low-stock alerts.',
    problem:
      'Small shops sell more and more through chat, but the work is manual. Staff answer the same questions all day across several apps, orders taken in chat are copied by hand, and messages that arrive after closing wait until morning.',
    problemPoints: [
      'WhatsApp and Telegram messages are handled on separate phones and apps.',
      'The same questions (stock, sizes, delivery, returns) are answered by hand.',
      'Orders agreed in chat are re-typed into the shop system.',
      'Customers who message at night wait hours for a reply.',
    ],
    solution:
      'One inbox for both channels, an AI assistant grounded in the shop’s catalogue, stock levels and policies, and order creation from chat. The assistant answers instantly or suggests a reply for staff to send, and hands the conversation to a person when it is unsure. Automations run in the background: cart reminders, order status updates on the customer’s channel, low-stock alerts and a daily sales summary to the owner’s Telegram.',
    features: [
      { title: 'Unified inbox', body: 'WhatsApp and Telegram conversations in one list, with channel badges, unread counts and customer history.' },
      { title: 'AI assistant', body: 'Answers product, stock, delivery and return questions from the shop’s own data; suggests replies and hands over when unsure.' },
      { title: 'Orders from chat', body: 'The assistant detects buying intent; staff create the order and send a payment link without leaving the conversation.' },
      { title: 'Order management', body: 'Orders from the website, WhatsApp and Telegram in one list, filterable by channel and status.' },
      { title: 'Automations', body: 'Abandoned cart reminders, order status updates, review requests and a daily sales summary, each one a switchable rule.' },
      { title: 'Telegram staff bot', body: 'Low-stock alerts and daily summaries delivered to the owner and staff on Telegram.' },
      { title: 'AI insights', body: 'Trends spotted in conversations and sales, such as sizes customers ask for that are out of stock.' },
      { title: 'Human in control', body: 'Every AI reply is labelled, logged and editable; sensitive topics always go to a person.' },
    ],
    architecture: {
      layers: [
        { name: 'Channels', items: ['WhatsApp Cloud API webhooks', 'Telegram Bot API webhooks', 'Website chat widget'] },
        { name: 'API', items: ['Node.js + Express', 'Message router and conversation store', 'Payment links and order service'] },
        { name: 'AI', items: ['LLM with retrieval over catalogue, stock and policies', 'Intent detection (question, buy, order status, return)', 'Confidence threshold for human hand-over'] },
        { name: 'Automation', items: ['Event-driven rules (cart idle, order shipped, stock low)', 'Scheduled jobs (daily summary)', 'PostgreSQL + job queue'] },
      ],
      notes: [
        'The assistant only answers from retrieved shop data, and prices and stock come from the database at reply time, never from the model.',
        'Every outbound message goes through one queue that respects each channel’s rate limits and WhatsApp’s 24-hour messaging window.',
      ],
    },
    decisions: [
      { title: 'Suggest first, then automate', body: 'Shops start with AI suggestions that staff approve, and switch rules to fully automatic once they trust them.' },
      { title: 'Clear AI labelling', body: 'AI replies are marked in the inbox so staff always know what the assistant said on their behalf.' },
      { title: 'Rules in plain language', body: 'Each automation reads as “When … then …”, so the owner understands it without technical help.' },
    ],
    challenges: [
      { title: 'Grounded answers', body: 'Retrieval plus live database lookups keep the assistant from inventing prices, stock or policies.' },
      { title: 'Two channels, one customer', body: 'Customers are matched across WhatsApp and Telegram by phone number and order history, so the history follows the person.' },
      { title: 'WhatsApp messaging rules', body: 'Messages outside the 24-hour window use pre-approved templates, handled automatically by the queue.' },
    ],
    metrics: [
      'Share of customer questions answered by the AI without staff.',
      'Median first-reply time on WhatsApp and Telegram.',
      'Revenue from orders created in chat and recovered abandoned carts.',
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
