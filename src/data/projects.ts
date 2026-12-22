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
export type Shot = { id: string; label: string; src: string; width: number; height: number; url: string; device?: 'phone'; /** A second phone shown beside the first. */ src2?: string }

export type Project = {
  slug: string
  index: string
  /** 'live' = real, deployed work. 'template' = a concept site built by customising a licensed template, shown with screenshots. Omitted = portfolio concept. */
  kind?: 'live' | 'concept' | 'template'
  /** Screenshots, used for live projects in place of a built-in demo. */
  shots?: Shot[]
  /** A concept website for this product: its cover replaces the demo on cards and the case-study header. */
  site?: Shot
  /** Overrides for the case-study header (defaults suit concepts). */
  role?: string
  status?: string
  /** Note shown under the overview. */
  note?: string
  /** Lead-in for the outcomes section. */
  outcomesIntro?: string
  /** Label for the main live link (default: “Visit live site”). */
  liveLabel?: string
  /** Further links, e.g. a second app store listing. */
  moreLinks?: { label: string; href: string }[]
  /** Intro for the screenshots section of a live project. */
  shotsIntro?: string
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
    slug: 'guzo-apps',
    index: '03',
    kind: 'live',
    name: 'GUZO Apps',
    category: 'Mobile Apps · Customer, Rider & Ride',
    platform: 'mobile',
    tagline: 'Order, deliver and ride: the GUZO apps for Android.',
    summary:
      'The GUZO mobile apps: a customer app for food, groceries and packages with live tracking, and a rider app for accepting jobs, navigating and tracking earnings, both on Google Play. GUZO Ride, for booking a car or tuktuk, is coming soon.',
    hue: '#e8590c',
    stack: ['React Native', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
    links: { live: 'https://play.google.com/store/apps/details?id=com.guzo.app' },
    liveLabel: 'Customer app on Google Play',
    moreLinks: [{ label: 'Rider app on Google Play', href: 'https://play.google.com/store/apps/details?id=com.guzo.rider' }],
    role: 'Full-stack & mobile development',
    status: 'Customer & rider apps live on Google Play · GUZO Ride coming soon',
    note: 'The customer and rider apps are live on Google Play. GUZO Ride (passenger rides by car or tuktuk) is announced on guzo-group.com as coming soon, so there are no screens of it here yet. The screens on this page are the app images published on guzo-group.com.',
    shotsIntro: 'App screens as published on guzo-group.com. Install the apps from Google Play to try them.',
    outcomesIntro:
      'I don’t have download, order or retention figures to share for the apps, so I won’t quote any. These are the measures I would use to judge them:',
    shots: [
      { id: 'both', label: 'Customer & rider apps', src: '/images/work/guzo-apps/customer-home.webp', src2: '/images/work/guzo-apps/rider-online.webp', width: 350, height: 736, url: 'GUZO apps', device: 'phone' },
      { id: 'customer', label: 'Customer app', src: '/images/work/guzo-apps/customer-home.webp', width: 350, height: 736, url: 'GUZO customer app', device: 'phone' },
      { id: 'rider', label: 'Rider app', src: '/images/work/guzo-apps/rider-online.webp', width: 338, height: 725, url: 'GUZO rider app', device: 'phone' },
    ],
    overview:
      'GUZO (ጉዞ, “journey” in Amharic) is a delivery and transport platform made for Ethiopia, live in Adama. I built its mobile apps alongside the merchant and admin web platforms. GUZO Delivery is the customer app: order from restaurants, groceries and shops, send a package across the city, follow the rider live and pay with cash or mobile money. GUZO Rider is the app for riders and drivers: go online, accept nearby jobs with one tap, navigate to pickup and drop-off and track earnings. GUZO Ride, for passengers booking a car or a tuktuk, is the next app on the way.',
    problem:
      'Delivery in Ethiopian cities runs on phone calls and cash. Customers can’t see where their order is, riders wait for calls instead of getting jobs nearby, and businesses have no way to manage the flow.',
    problemPoints: [
      'Customers have no visibility once an order leaves the restaurant or shop.',
      'Riders lose time between jobs and have no clear record of their earnings.',
      'Most customers pay with cash or mobile money, not cards.',
      'Food, groceries, packages and rides each need a slightly different flow.',
    ],
    solution:
      'Two Android apps on one shared backend. The customer app starts with what people need today (everyday orders or sending a package) and keeps the order live on a map until it arrives. The rider app is built around an online switch and a job feed: new orders nearby arrive as notifications, and accepting one starts navigation to the pickup.',
    features: [
      { title: 'Everyday orders', body: 'Customer app: restaurants, groceries and everyday shops near you, with categories and order again.' },
      { title: 'Send a package', body: 'A rider picks up a parcel and delivers it across the city, same day, with a pickup code.' },
      { title: 'Live tracking', body: 'Customers follow the order and the rider on a live map from pickup to the door.' },
      { title: 'Cash or mobile money', body: 'Pay on delivery or with Ethiopian mobile money; no card needed.' },
      { title: 'Rider job feed', body: 'Rider app: an online switch, nearby orders as notifications and one-tap accept.' },
      { title: 'Navigation & earnings', body: 'Turn-by-turn navigation to pickup and drop-off, and an earnings tracker.' },
      { title: 'Order management', body: 'Delivery assignment, rider management and notifications shared with the merchant and admin platforms.' },
      { title: 'GUZO Ride (coming soon)', body: 'Passengers request a car or a tuktuk and follow the trip live.' },
    ],
    architecture: {
      layers: [
        { name: 'Apps', items: ['GUZO Delivery (customer)', 'GUZO Rider (riders & drivers)', 'GUZO Ride (coming soon)'] },
        { name: 'Mobile', items: ['React Native', 'Live map tracking', 'Push notifications'] },
        { name: 'Backend', items: ['Node.js + Express API', 'Order, delivery and rider services', 'Merchant & admin web platforms'] },
        { name: 'Data', items: ['PostgreSQL', 'Supabase'] },
      ],
      notes: [
        'The customer and rider apps share one backend with the merchant and admin web platforms, so an order placed in the customer app reaches the merchant and a nearby rider without anyone re-entering it.',
      ],
    },
    decisions: [
      { title: 'Start from the task', body: 'The customer home screen asks “what do you need today?” and leads with everyday orders and sending a package.' },
      { title: 'Online means available', body: 'Riders get jobs only while their online switch is on, so dispatch only offers orders to riders who are ready.' },
      { title: 'Local payments first', body: 'Cash on delivery and mobile money are first-class, because that is how most customers pay.' },
    ],
    challenges: [
      { title: 'Live positions', body: 'Rider locations update on the customer’s map while the order is on its way.' },
      { title: 'Two apps, one platform', body: 'Customer, rider, merchant and admin views all act on the same orders, so every status change has to reach each of them.' },
    ],
    metrics: [
      'Orders completed and delivery time from pickup to door.',
      'Time from an order being placed to a rider accepting it.',
      'Rider earnings and jobs per online hour.',
      'Repeat customers (“order again”).',
    ],
  },
  {
    slug: 'shemeta',
    index: '04',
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
    index: '05',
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
    slug: 'kiray',
    index: '06',
    kind: 'live',
    name: 'Kiray (ኪራይ)',
    category: 'Rental management platform',
    platform: 'web',
    tagline: 'Homes, cars and shops: every rental an owner has, in one calm place.',
    summary:
      'A rental management platform for Ethiopia, for property, vehicle and commercial rentals, with an owner app, a renter app and an admin console in English, Amharic, Afaan Oromo and Somali. The design foundation is approved and live as an interactive design preview with demo data; the remaining pages and the backend are still to be built.',
    hue: '#0B5D63',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide icons'],
    links: { live: 'https://kiray-design-preview.vercel.app/' },
    liveLabel: 'Open the design preview',
    role: 'Product design & frontend development',
    status: 'In design · Stage 1 approved',
    note: 'Kiray is being built design-first. What is live today is an interactive design preview: the brand, the design system, the landing page, the navigation map and the owner, renter and admin screens, all with demo data (Ethiopian names, cities and birr). There is no backend, sign-in or real payment yet; those start only once the full design has been approved.',
    outcomesIntro:
      'Kiray has no users yet, so there are no results to report, and I won’t invent any. These are the measures I would track once it launches:',
    shotsIntro: 'Screenshots taken from the deployed design preview. Switch between them with the tabs, or open the preview to try the screens yourself.',
    shots: [
      { id: 'landing', label: 'Landing page', src: '/images/work/kiray/landing.webp', width: 1800, height: 1125, url: 'kiray-design-preview.vercel.app/#landing' },
      { id: 'owner', label: 'Owner dashboard', src: '/images/work/kiray/owner.webp', width: 1800, height: 1125, url: 'kiray-design-preview.vercel.app/#owner' },
      { id: 'renter', label: 'Renter app', src: '/images/work/kiray/renter.webp', width: 740, height: 1426, url: 'kiray-design-preview.vercel.app/#renter', device: 'phone' },
      { id: 'admin', label: 'Admin console', src: '/images/work/kiray/admin.webp', width: 1800, height: 1125, url: 'kiray-design-preview.vercel.app/#admin' },
      { id: 'brand', label: 'Brand & logo', src: '/images/work/kiray/brand.webp', width: 1800, height: 1125, url: 'kiray-design-preview.vercel.app/#brand' },
      { id: 'design-system', label: 'Design system', src: '/images/work/kiray/design-system.webp', width: 1800, height: 1125, url: 'kiray-design-preview.vercel.app/#design-system' },
    ],
    overview:
      'Kiray (ኪራይ, Amharic for “rent”) brings landlords, property managers, vehicle owners and renters onto one platform: listings, leases, rent, documents, repairs and messages. It is planned as three apps: an owner app and a renter app for phones, and a web console for platform staff. I am building it design-first, so the first milestone is a complete, clickable design of every screen with realistic demo data, reviewed and approved stage by stage before any backend work begins.',
    problem:
      'Owners in Ethiopia who rent out apartments, cars or shops usually manage them with phone calls, paper receipts and notebooks. Rent is chased by hand, deposits and documents are easy to lose track of, and renters have no single place to pay, see their lease or report a problem.',
    problemPoints: [
      'Rent is collected and recorded by hand, so late and partial payments are easy to miss.',
      'Insurance, inspections and lease end dates are tracked from memory.',
      'Repair requests arrive by phone, with no record of what was agreed.',
      'Renters have no single place to see what they owe, pay it and keep the receipt.',
    ],
    solution:
      'One product with a separate experience for each audience. Owners land on what needs attention today: rent due, overdue payments and expiring documents. Renters see their next payment and a single Pay button first. Admin staff get a verification queue, platform KPIs and an audit log. Everything is in four languages and shows money in birr, with other currencies alongside.',
    features: [
      { title: 'Owner dashboard', body: 'Rent collected, deposits held, occupancy and overdue totals; a rent-due list with Remind and Record payment actions; income for the last six months; expiring documents.' },
      { title: 'Renter app', body: 'Next rent and a Pay button on the home screen, lease progress, messages from the landlord, an Explore tab to save listings, and repair requests. Paying, saving and reporting all work in the preview.' },
      { title: 'Admin console', body: 'Platform KPIs, an identity verification queue with risk levels and Approve or Request info actions, bookings by country and an audit log.' },
      { title: 'One platform for every rental type', body: 'Homes and apartments, cars and vans, and shops and offices share the same listings, leases and payment patterns.' },
      { title: 'Four languages', body: 'English, Amharic, Afaan Oromo and Somali, with a language switch on the landing page and Amharic set in Noto Sans Ethiopic.' },
      { title: 'Brand and design system', body: 'A logo, colour palette, type scale and a set of working components (buttons, fields, badges, tables, dialogs, toasts, empty states) with light and dark values.' },
    ],
    architecture: {
      layers: [
        { name: 'Design preview (built)', items: ['React 19 + TypeScript', 'Vite + Tailwind CSS v4', 'Static, hash-routed pages on Vercel'] },
        { name: 'Shared design', items: ['Colour, spacing and radius tokens', 'Reusable UI components', 'Demo data and translations in one place'] },
        { name: 'Planned apps', items: ['Owner and renter apps (Expo / React Native)', 'Admin console (Next.js)'] },
      ],
      notes: [
        'The preview is a monorepo workspace, so the later owner, renter and admin apps can share its tokens and types.',
        'It is a static site with hash routes, so it can be hosted anywhere and reviewed from a phone or a laptop with one link.',
        'A review screen lists every page with a checklist, and each stage is recorded in an approval log in the repository.',
        'The backend architecture is written up as a proposal only; nothing server-side has been built yet.',
      ],
    },
    decisions: [
      { title: 'Design first, then backend', body: 'Every screen is designed and approved with realistic demo data before any server code is written, so the data model follows the product rather than the other way round.' },
      { title: 'Money first for renters', body: 'The next payment and one Pay button are the first thing a renter sees, and coral is reserved for that money moment across the product.' },
      { title: 'Local by default', body: 'Ethiopian names, cities and birr in the demo data, four local languages, and a name that means “rent” in Amharic and is close to the word in Afaan Oromo and Somali.' },
    ],
    challenges: [
      { title: 'Two scripts, one product', body: 'Amharic is written in Ge’ez script and the other three languages in Latin script, so Amharic text is set in Noto Sans Ethiopic automatically through the page language, while the rest uses Inter.' },
      { title: 'Making a design review useful', body: 'Static mockups hide problems, so the preview is interactive: buttons, dialogs, payments and filters respond, and reviewers can tick off each screen as they go.' },
      { title: 'One product for very different rentals', body: 'A car rented by the day and an office rented by the year need the same core flows (listing, lease, payment, documents) with different details, without three separate apps.' },
    ],
    metrics: [
      'Share of rent paid on time.',
      'Time from a repair request to the job being closed.',
      'Documents renewed before they expire.',
      'Owners who add a second rental.',
    ],
  },
  {
    slug: 'nexus-erp',
    index: '07',
    name: 'NexusERP',
    category: 'Enterprise Resource Planning',
    platform: 'web',
    tagline: 'One operational source of truth for growing businesses.',
    summary:
      'An ERP platform that unifies inventory, purchasing, sales, suppliers, people and finance behind role-based access and a live executive dashboard.',
    hue: '#7090ff',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker'],
    links: { live: 'https://zebibub.com/concepts/nexus-erp/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/nexus-erp/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/nexus-erp' },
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
    index: '08',
    name: 'ClientFlow',
    category: 'Customer Relationship Management',
    platform: 'web',
    tagline: 'A CRM sales teams actually want to open.',
    summary:
      'A CRM with a drag-and-drop pipeline, customer timelines, follow-up reminders and team performance analytics — built for speed of daily use.',
    hue: '#a78bff',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'dnd-kit'],
    links: { live: 'https://zebibub.com/concepts/clientflow/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/clientflow/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/clientflow' },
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
    index: '09',
    name: 'FactoryOS',
    category: 'Manufacturing & Production',
    platform: 'web',
    tagline: 'Real-time visibility from raw material to finished goods.',
    summary:
      'A manufacturing execution dashboard for production planning, machine status, material tracking and quality control — informed by hands-on experience on a production line.',
    hue: '#f5b84b',
    stack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL', 'TimescaleDB', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/factory-os/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/factory-os/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/factory-os' },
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
    index: '10',
    name: 'Marketly',
    category: 'E-commerce & Marketplace',
    platform: 'web',
    tagline: 'A storefront and admin built for conversion.',
    summary:
      'A complete commerce platform — fast storefront, faceted search, cart and checkout, customer accounts and an admin dashboard with sales analytics.',
    hue: '#3ecf8e',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Redux Toolkit'],
    links: { live: 'https://zebibub.com/concepts/marketly/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/marketly/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/marketly' },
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
    index: '11',
    name: 'WorkSpace',
    category: 'Project & Workforce Management',
    platform: 'web',
    tagline: 'Plan, track and ship — together.',
    summary:
      'A project management platform with Kanban boards, assignments, calendars, file attachments, notifications and team performance analytics.',
    hue: '#ff8a65',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/workspace/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/workspace/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/workspace' },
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
    index: '12',
    name: 'LogiTrack',
    category: 'Logistics & Warehouse',
    platform: 'web',
    tagline: 'Every shipment, every pallet, in real time.',
    summary:
      'A logistics and warehouse management app with a live road map of vans, pickups and trucks, fleet records, loading docks, shipment tracking and delivery analytics.',
    hue: '#38c6e8',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'PostGIS', 'WebSockets', 'Mapbox GL'],
    links: { live: 'https://zebibub.com/concepts/logitrack/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/logitrack/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/logitrack' },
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
      { title: 'Dispatch & docks', body: 'Loading docks show which vehicle is at each bay; a loaded van is dispatched and appears on the map.' },
      { title: 'Order processing', body: 'Pick, pack and ship workflow with barcode verification.' },
      { title: 'Live road map', body: 'Vans, pickups and box trucks move along the motorways, with traffic queues, the selected route and ETAs.' },
      { title: 'Fleet records', body: 'Each vehicle with plate, driver, payload, fuel or battery, odometer and next service.' },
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
    index: '13',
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
    index: '14',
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
    index: '15',
    name: 'GymDesk',
    category: 'Gym & Membership Management',
    platform: 'web',
    tagline: 'From sign-up to renewal, every membership under control.',
    summary:
      'A gym management platform: member registration, plans and payments, automatic expiry control, QR check-in at the front desk and WhatsApp renewal reminders before a membership runs out.',
    hue: '#0f766e',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'WhatsApp Cloud API', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/gymdesk/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/gymdesk/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/gymdesk' },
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
    index: '16',
    name: 'GarageLine',
    category: 'Garage Website & Workshop Management',
    platform: 'web',
    tagline: 'A garage website that books the job and runs the workshop behind it.',
    summary:
      'A car repair garage website with online booking, connected to a workshop system: job board, digital inspection with photos, estimates approved on WhatsApp, and invoices.',
    hue: '#c2410c',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'WhatsApp Cloud API', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/garageline/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/garageline/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/garageline' },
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
    index: '17',
    name: 'ShopPilot',
    category: 'Retail · AI Automation · WhatsApp & Telegram',
    platform: 'web',
    tagline: 'Sell and support customers on WhatsApp and Telegram, with AI doing the routine work.',
    summary:
      'A store platform with one inbox for WhatsApp and Telegram, an AI assistant that answers from the catalogue, stock and policies, orders and payment links created from chat, and automations for carts, order updates and stock alerts.',
    hue: '#4338ca',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'WhatsApp Cloud API', 'Telegram Bot API', 'LLM API'],
    links: { live: 'https://zebibub.com/concepts/shoppilot/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/shoppilot/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/shoppilot' },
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
  {
    slug: 'edunest',
    index: '18',
    name: 'EduNest',
    category: 'Online School Platform',
    platform: 'web',
    tagline: 'One platform for lessons, grades, attendance and school fees.',
    summary:
      'An online school platform: live and recorded lessons, assignments with grading, a weighted gradebook with report cards for parents, attendance, and term fees paid by mobile money with automatic reminders.',
    hue: '#6d28d9',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Telegram Bot API', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/edunest/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/edunest/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/edunest' },
    overview:
      'EduNest is designed for private primary and secondary schools that run a mix of classroom and online teaching. Teachers run live lessons and set assignments in one place, grades flow straight into a weighted gradebook, and parents follow attendance, report cards and fees from their phone instead of waiting for a printed letter.',
    problem:
      'Many schools manage teaching, marks and fees with separate tools: video calls in one app, marks in spreadsheets, fees in a paper ledger. Nothing is connected, and parents hear about problems late.',
    problemPoints: [
      'Online lessons, recordings and assignments are scattered across chat groups and video apps.',
      'Teachers calculate weighted averages by hand at the end of every term.',
      'Parents only learn about poor attendance or low marks at report-card time.',
      'Fee collection relies on phone calls and a paper ledger.',
    ],
    solution:
      'One platform for the school day. Lessons are scheduled with live and recorded sessions, assignments are submitted and graded online, and every mark lands in a gradebook that calculates weighted averages and letter grades. Parents get report cards, attendance alerts and fee reminders by SMS or Telegram, and pay with Telebirr or CBE Birr.',
    features: [
      { title: 'Online classroom', body: 'Live lessons with slides and attendance, saved recordings, and a timetable for every class.' },
      { title: 'Assignments', body: 'Students submit work online; teachers grade with one click and late submissions are flagged.' },
      { title: 'Weighted gradebook', body: 'Quizzes, exams and projects with their own weights; averages and letter grades update as marks change.' },
      { title: 'Report cards', body: 'Published to parents in one step, with students below the pass mark flagged for support.' },
      { title: 'Attendance', body: 'Daily attendance by grade; parents of students absent three or more days are notified automatically.' },
      { title: 'Fees & payments', body: 'Term fees per student, partial payments, Telebirr / CBE Birr receipts and SMS or Telegram reminders.' },
      { title: 'Parent portal', body: 'Parents see marks, attendance, timetable and fee balance for each child.' },
      { title: 'Roles', body: 'Admin, teacher, student and parent accounts, each with its own home screen.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript web app for staff, students and parents', 'Mobile-friendly parent portal'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Socket.IO for live lesson presence and chat', 'Role-based access per school'] },
        { name: 'Jobs', items: ['Attendance and fee reminder scheduler', 'SMS gateway and Telegram bot notifications', 'Mobile money payment callbacks'] },
        { name: 'Data', items: ['PostgreSQL: students, classes, lessons, submissions, marks, fees, payments'] },
      ],
      notes: [
        'Marks are stored per assessment with their weight, so averages are always recalculated, never typed in.',
        'Each school is a tenant with its own terms, grading scale and fee structure.',
      ],
    },
    decisions: [
      { title: 'Parents first on mobile', body: 'Most parents use a phone, often on slow data, so the parent portal is light and reminders go by SMS or Telegram.' },
      { title: 'Grade in place', body: 'Teachers grade submissions where they read them, and the gradebook updates without a separate step.' },
      { title: 'Money and marks together', body: 'The admin sees academics and fees side by side, because both affect whether a student stays enrolled.' },
    ],
    challenges: [
      { title: 'Different grading scales', body: 'Schools weight exams differently, so weights and letter-grade boundaries are configurable per school and subject.' },
      { title: 'Partial fee payments', body: 'Families often pay in instalments, so each fee keeps a list of payments and a running balance.' },
      { title: 'Low-bandwidth lessons', body: 'Recordings and slides are kept separate from live video, so students on weak connections can still follow the lesson.' },
    ],
    metrics: [
      'Share of term fees collected on time.',
      'Teacher time spent on end-of-term grading.',
      'Attendance rate after automatic parent notifications.',
    ],
  },
  {
    slug: 'herdbook',
    index: '19',
    name: 'HerdBook',
    category: 'Livestock & Farm Management',
    platform: 'web',
    tagline: 'Cattle, sheep and poultry records, health and production in one book.',
    summary:
      'A farm management system for mixed livestock farms: animal and flock records, a vaccination and treatment schedule, daily milk and egg logs, and feed stock that warns before it runs out.',
    hue: '#3f6212',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'SMS gateway', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/herdbook/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/herdbook/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/herdbook' },
    overview:
      'HerdBook is designed for small and medium mixed farms with dairy cattle, sheep and poultry. It replaces the exercise book and the farmer’s memory with one record of every animal or flock, a health calendar that tells the farm manager what is due today, and daily production logs that keep feed stock and sales in step.',
    problem:
      'Livestock farms lose money through missed vaccinations, untracked treatments and feed that runs out without warning, and most records are kept on paper or not at all.',
    problemPoints: [
      'Vaccination dates are remembered, not scheduled, so some are missed.',
      'Milk from animals under antibiotic treatment can end up in sales by mistake.',
      'Feed runs out suddenly and is bought in a hurry at a higher price.',
      'The owner cannot see milk, egg and growth trends over time.',
    ],
    solution:
      'One record per cow and one per flock or poultry house. A health schedule is generated from each species’ vaccine calendar and the vet’s treatment plans, with an SMS to the manager each morning. Daily milk and egg logs deduct the feed ration from stock, and the system shows how many days of each feed are left and drafts a purchase order.',
    features: [
      { title: 'Animal & flock register', body: 'Ear-tagged cattle with breed, age, weight and status; sheep by flock and poultry by house.' },
      { title: 'Health & vaccines', body: 'Vaccination and treatment schedule per species, with overdue items highlighted and one-tap completion.' },
      { title: 'Treatment records', body: 'Diagnosis, vet, medicine and milk withdrawal period, so treated milk is excluded from sales.' },
      { title: 'Daily production', body: 'Milk litres and egg counts logged in seconds, with 7-day trends.' },
      { title: 'Feed stock', body: 'Daily ration per feed, days of stock left and a two-week reorder with its cost.' },
      { title: 'Breeding calendar', body: 'Pregnancies, expected calving dates and reminders to move animals to the calving pen.' },
      { title: 'Morning alerts', body: 'An SMS each morning with overdue vaccines, low feed and upcoming births.' },
      { title: 'Sales', body: 'Milk, eggs and animals sold, with monthly revenue.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript web app', 'Phone-sized screens for logging in the barn'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Owner, manager and worker roles'] },
        { name: 'Jobs', items: ['Vaccine calendar generator per species', 'Morning SMS digest', 'Feed days-left calculation'] },
        { name: 'Data', items: ['PostgreSQL: animals, flocks, health events, production logs, feed, sales'] },
      ],
      notes: [
        'Cattle are tracked individually while sheep and poultry are tracked as groups, because that is how farmers manage them.',
        'Withdrawal periods are stored on each treatment, so sales queries exclude affected milk automatically.',
      ],
    },
    decisions: [
      { title: 'One screen per daily job', body: 'Logging milk and eggs is a two-number form with large buttons, usable with dirty hands on a phone.' },
      { title: 'Tell the farmer what is due', body: 'The health page is a to-do list for today, not a calendar to search through.' },
      { title: 'Days, not kilograms', body: 'Feed stock is shown as days left, the number that decides when to buy.' },
    ],
    challenges: [
      { title: 'Individuals and groups', body: 'A cow, a flock of 42 ewes and a house of 1,200 layers need different records but one health schedule.' },
      { title: 'Treated milk', body: 'Milk from a cow under treatment must be discarded for a set period, which the sales totals have to respect.' },
      { title: 'Offline barns', body: 'Logging must still work with a weak signal, then sync when the phone reconnects.' },
    ],
    metrics: [
      'Vaccinations given on schedule (target: no overdue items).',
      'Feed emergencies (stock running out) per quarter.',
      'Milk per cow and lay rate over time.',
    ],
  },
  {
    slug: 'agrilink',
    index: '20',
    name: 'AgriLink',
    category: 'Farm-to-City Marketplace & Logistics',
    platform: 'web',
    tagline: 'Rural harvests to city buyers, with the trucks in between.',
    summary:
      'An agricultural marketplace that connects rural farmers and cooperatives with shops, restaurants and households in the city: harvest offers, a city storefront, collection and delivery logistics, and mobile-money payouts to farmers.',
    hue: '#a16207',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Telebirr / Chapa', 'SMS gateway', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/agrilink/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/agrilink/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/agrilink' },
    overview:
      'AgriLink is designed for the journey food takes from a village to a city table. Farmers and cooperatives offer their harvest, AgriLink buys it at a transparent price, trucks collect it from rural hubs, and city customers order it from a storefront that shows exactly where each product comes from. Farmers are paid to their mobile wallet once the warehouse confirms the delivery.',
    problem:
      'Farmers sell through several middlemen and receive a small share of the city price, while city buyers pay more for produce that has travelled slowly and lost quality.',
    problemPoints: [
      'Farmers rarely know the city price of what they grow.',
      'Produce changes hands several times, and each step adds cost and delay.',
      'Collection from rural areas is unplanned, so trucks run half empty.',
      'Farmers wait days or weeks to be paid in cash.',
    ],
    solution:
      'A marketplace with logistics built in. Farmers offer a harvest by SMS or through their cooperative and see the farm-gate price next to the city price. Accepted offers join the next collection run from the nearest hub, trucks report each step from the driver’s phone, and city customers buy from a storefront with origin labels. The warehouse confirms weight and quality, then the farmer is paid to Telebirr or CBE Birr.',
    features: [
      { title: 'City storefront', body: 'Produce by category with the cooperative and village on every product, and payment by Telebirr.' },
      { title: 'Harvest offers', body: 'Farmers offer crop, quantity and price; staff accept and book a pickup or decline, and the farmer gets an SMS.' },
      { title: 'Fair-price view', body: 'Each offer shows the farmer’s price, the city price and the farmer’s share.' },
      { title: 'Collection runs', body: 'Accepted offers are grouped by hub into truck runs from the village to the city warehouse.' },
      { title: 'Delivery tracking', body: 'Five stages from hub to customer, updated by drivers, with an ETA for each trip.' },
      { title: 'Farmer payouts', body: 'Mobile-money payouts after the warehouse confirms weight and quality, with payment history.' },
      { title: 'Collection hubs', body: 'Rural hubs where farmers drop produce, with opening days and capacity.' },
      { title: 'Price index', body: 'Daily prices per crop, shared with farmers by SMS.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript storefront and operations app', 'Driver screens for trip updates'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Socket.IO for live trip status', 'Payment gateway callbacks'] },
        { name: 'Jobs', items: ['Offer-to-collection-run grouping by hub', 'SMS offers, confirmations and price index', 'Payout batch after warehouse check'] },
        { name: 'Data', items: ['PostgreSQL: farmers, hubs, offers, lots, trips, orders, payouts'] },
      ],
      notes: [
        'Every lot keeps its farmer and hub from purchase to sale, which is what powers the origin labels.',
        'Farmers interact by SMS, so the platform works for people without smartphones.',
      ],
    },
    decisions: [
      { title: 'Origin on every product', body: 'Showing the village and cooperative builds trust with city buyers and credit for farmers.' },
      { title: 'Show the farmer’s share', body: 'The farm-gate and city prices sit side by side, so pricing stays transparent.' },
      { title: 'Pay after confirmation', body: 'Farmers are paid as soon as weight and quality are confirmed, not at the end of the month.' },
    ],
    challenges: [
      { title: 'Perishable stock', body: 'Tomatoes and avocados lose value daily, so collection runs prioritise perishable lots.' },
      { title: 'Partial loads', body: 'Small farmers offer small quantities, so offers are grouped by hub to fill trucks.' },
      { title: 'Feature-phone farmers', body: 'Offers, confirmations and prices all have to work by SMS, not only in the app.' },
    ],
    metrics: [
      'Farmer share of the final city price.',
      'Hours from farm collection to customer delivery.',
      'Days from delivery to farmer payout.',
    ],
  },
  {
    slug: 'plantcore',
    index: '21',
    name: 'PlantCore',
    category: 'Industrial ERP',
    platform: 'web',
    tagline: 'Plants, materials, maintenance and costs for a multi-plant manufacturer.',
    summary:
      'An industrial ERP for a group with several plants: group operations overview, material requirements planning from the production plan, maintenance work orders and standard product costing.',
    hue: '#9f1239',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/plantcore/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/plantcore/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/plantcore' },
    overview:
      'PlantCore is designed for an industrial group running several plants, such as steel profiles, packaging and paints. Management sees every plant on one screen, planners know which materials will run short before the line stops, maintenance teams work from one list of work orders, and finance sees the real cost and margin of every product.',
    problem:
      'Multi-plant manufacturers often run each plant on its own spreadsheets. Shortages of imported materials are found too late, breakdowns are tracked on paper, and product costs are months out of date.',
    problemPoints: [
      'No single view of output, efficiency and late orders across plants.',
      'Material shortages are discovered when the line stops, not weeks before.',
      'Breakdowns and preventive maintenance are tracked on paper or not at all.',
      'Product costs do not follow supplier price changes, so margins are guessed.',
    ],
    solution:
      'One ERP across all plants. The production plan and bills of materials drive material requirements, showing what is on hand, on order and short, with a requisition one click away. Maintenance work orders come from operators and from machine hours. Standard costs are built from material prices, labour, energy and overhead, and re-costed when a supplier price changes.',
    features: [
      { title: 'Group overview', body: 'Revenue, open and late production orders, OEE, output and energy for each plant.' },
      { title: 'Material planning (MRP)', body: 'Requirements from the production plan and BOMs, against stock and open orders, with shortages first.' },
      { title: 'Purchase requisitions', body: 'Raised from a shortage line with the supplier, lead time and value filled in.' },
      { title: 'Maintenance', body: 'Breakdown, preventive and inspection work orders, assigned to technicians and closed with downtime recorded.' },
      { title: 'Product costing', body: 'Unit cost by material, labour, energy and overhead, with gross margin per product.' },
      { title: 'Margin alerts', body: 'Products below a 20% margin are flagged to finance after a price change.' },
      { title: 'Procurement & finance', body: 'Suppliers, purchase orders and cost centres linked to plants and assets.' },
      { title: 'HR & shifts', body: 'Shift rosters per plant feeding labour cost.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript ERP web app', 'Role-based modules per department'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Modules: production, MRP, procurement, maintenance, costing'] },
        { name: 'Jobs', items: ['Nightly MRP run from the plan and BOMs', 'Preventive maintenance from machine hours', 'Re-costing on supplier price change'] },
        { name: 'Data', items: ['PostgreSQL: plants, items, BOMs, stock, orders, assets, work orders, cost rates'] },
      ],
      notes: [
        'Every record belongs to a plant, so reports can be shown per plant or for the whole group.',
        'Lead times sit on supplier items, so imported materials with long lead times surface first.',
      ],
    },
    decisions: [
      { title: 'Shortages before stock', body: 'The planning screen leads with what will be short, because that is what stops production.' },
      { title: 'One click from problem to action', body: 'A shortage becomes a requisition and a breakdown becomes an assigned work order without leaving the screen.' },
      { title: 'Costs that follow prices', body: 'Product costs recalculate when inputs change, so margins reflect today’s prices.' },
    ],
    challenges: [
      { title: 'Multi-level BOMs', body: 'Finished goods contain sub-assemblies, so requirements are exploded level by level.' },
      { title: 'Import lead times', body: 'Some materials take over a month to arrive, so the planning horizon has to cover them.' },
      { title: 'Shared assets and costs', body: 'Energy and overhead are shared across lines and have to be allocated fairly to products.' },
    ],
    metrics: [
      'Production stops caused by material shortages.',
      'Unplanned downtime hours per plant per month.',
      'Gap between standard and actual product cost.',
    ],
  },
  {
    slug: 'homefix',
    index: '22',
    name: 'HomeFix',
    category: 'Hardware Store & Home Maintenance',
    platform: 'web',
    tagline: 'Sell the materials, send the technician, keep the shelves full.',
    summary:
      'A system for a hardware and home-supplies store that also offers repair and maintenance services: counter sales with VAT, repair requests dispatched to technicians, and stock with reorder alerts.',
    hue: '#0f5f8a',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Telegram Bot API', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/homefix/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/homefix/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/homefix' },
    overview:
      'HomeFix is designed for a neighbourhood hardware store that sells paint, plumbing, electrical and building materials, and also sends plumbers, electricians, painters and carpenters to customers’ homes. The counter, the service team and the stock room share one system, so a repair job can use materials from the shelf and the shelf is restocked before it runs empty.',
    problem:
      'Hardware stores that also do repairs usually run the shop and the service work separately, with sales in a cash book, jobs in a phone, and stock counted by eye.',
    problemPoints: [
      'Repair requests arrive by phone and are easy to forget or double-book.',
      'Materials used on jobs are not deducted from stock.',
      'Fast-moving items such as pipes and cable run out without warning.',
      'The owner cannot see how much the service side earns.',
    ],
    solution:
      'One system for the counter and the service team. Sales are rung up with VAT and update stock immediately. Repair requests from phone, Telegram or the website go into one list, are dispatched to the right technician and invoiced when done. Items below their minimum level appear with a suggested reorder quantity.',
    features: [
      { title: 'Counter sale', body: 'Product grid by category, quantities, 15% VAT, receipt and instant stock update.' },
      { title: 'Repair requests', body: 'Plumbing, electrical, painting and carpentry jobs with address, time and quote.' },
      { title: 'Technician dispatch', body: 'One click sends the right technician and notifies the customer by SMS.' },
      { title: 'Job completion', body: 'Completed jobs are invoiced and the materials used are taken from stock.' },
      { title: 'Stock & reorder', body: 'Minimum levels per item, low-stock highlighting and a suggested reorder quantity.' },
      { title: 'Installation add-on', body: 'Add an installation job to a counter sale, such as fitting a tap bought in store.' },
      { title: 'Customers & suppliers', body: 'Customer history of purchases and jobs, and suppliers per item.' },
      { title: 'Reports', body: 'Sales and service revenue, best sellers and technician workload.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript POS and back-office app', 'Technician job view on phone'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Telegram bot for repair requests'] },
        { name: 'Jobs', items: ['Low-stock check and reorder suggestions', 'SMS confirmations to customers'] },
        { name: 'Data', items: ['PostgreSQL: items, stock movements, sales, jobs, technicians, suppliers'] },
      ],
      notes: [
        'Every stock change, from a sale, a job or a delivery, is a movement record, so stock can always be traced.',
        'Jobs and sales share the same customer record, so the history shows both.',
      ],
    },
    decisions: [
      { title: 'Tap to sell', body: 'The counter screen is a grid of large product buttons, fast for staff at a busy counter.' },
      { title: 'Right technician by trade', body: 'Each job type maps to a trade, so dispatch is one click instead of a phone round.' },
      { title: 'Shop and service together', body: 'A customer buying a tap can book its installation in the same visit.' },
    ],
    challenges: [
      { title: 'Different units', body: 'Cable is sold by the roll, cement by the bag and pipes by the piece, so units are per item.' },
      { title: 'Materials on jobs', body: 'Technicians take stock to jobs, so materials are reserved at dispatch and confirmed at completion.' },
      { title: 'Quotes that change', body: 'A repair can turn out bigger on site, so quotes can be revised and re-approved.' },
    ],
    metrics: [
      'Stock-outs of fast-moving items per month.',
      'Time from repair request to technician dispatch.',
      'Share of revenue from services.',
    ],
  },
  {
    slug: 'martcircle',
    index: '23',
    name: 'MartCircle',
    category: 'Mini Supermarket CRM',
    platform: 'web',
    tagline: 'Know your regulars, reward them, and keep credit under control.',
    summary:
      'A CRM for mini supermarkets and neighbourhood shops: customer profiles and loyalty points by phone number, a checkout that earns points, customer credit with limits and reminders, and SMS or Telegram offers to customer groups.',
    hue: '#be185d',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Telegram Bot API', 'SMS gateway', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/martcircle/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/martcircle/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/martcircle' },
    overview:
      'MartCircle is designed for mini markets where the owner knows many customers by name but has no record of what they buy or owe. Customers are identified by phone number at the till, earn points on every basket, can buy on credit up to a limit, and receive offers that match what they actually buy.',
    problem:
      'Small supermarkets compete with bigger stores on relationships, but those relationships live in the owner’s head and in a credit notebook.',
    problemPoints: [
      'No record of who the regular customers are or what they buy.',
      'Credit is tracked in a notebook, with no limits and slow repayment.',
      'Promotions are posters in the window, not messages to the right people.',
      'Customers who stop coming are not noticed.',
    ],
    solution:
      'A light CRM attached to the till. Every sale can be linked to a phone number, which builds a profile with spend, visits, favourite products and points. Credit sales respect a limit per customer and balances are visible with one-click reminders. Customer groups such as lapsed shoppers or Gold members receive targeted offers by SMS or Telegram.',
    features: [
      { title: 'Customer profiles', body: 'Phone number, tier, points, spend, visits, average basket and favourite products.' },
      { title: 'Loyalty points', body: 'Points earned at checkout, with Gold, Silver and New tiers.' },
      { title: 'Checkout', body: 'Tap or scan items, attach the customer and pay by cash, Telebirr or credit.' },
      { title: 'Customer credit', body: 'Credit limit per customer, over-limit warnings at the till, payments and SMS reminders.' },
      { title: 'Customer groups', body: 'Lapsed customers, Gold members and buyers of specific products, updated automatically.' },
      { title: 'Offers by SMS & Telegram', body: 'Send a message to a group and see who came back.' },
      { title: 'SMS receipts', body: 'Digital receipts with the points balance.' },
      { title: 'Reports', body: 'Repeat-customer rate, credit outstanding and campaign results.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript till and back-office app'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Customer lookup by phone number'] },
        { name: 'Jobs', items: ['Segment refresh', 'SMS gateway and Telegram bot campaigns', 'Credit reminders'] },
        { name: 'Data', items: ['PostgreSQL: customers, sales, sale lines, points ledger, credit ledger, campaigns'] },
      ],
      notes: [
        'Points and credit are ledgers of entries, not single numbers, so every balance can be explained.',
        'Segments are saved queries, so group sizes update as customers shop.',
      ],
    },
    decisions: [
      { title: 'Phone number as the loyalty card', body: 'No plastic cards or app downloads: customers give their number at the till.' },
      { title: 'Credit limits at the till', body: 'The cashier sees the customer’s balance and limit before adding to credit.' },
      { title: 'Offers people can use', body: 'Messages target what a group actually buys, not the whole contact list.' },
    ],
    challenges: [
      { title: 'Speed at the till', body: 'Looking up a customer and earning points must not slow down a queue.' },
      { title: 'Shared phone numbers', body: 'Families often share one number, so a profile can have several names.' },
      { title: 'Message consent', body: 'Customers opt in to offers and can stop them by replying, as SMS rules require.' },
    ],
    metrics: [
      'Repeat-customer rate.',
      'Credit outstanding and average days to repay.',
      'Customers returning after an offer.',
    ],
  },
  {
    slug: 'medlink',
    index: '24',
    name: 'MedLink',
    category: 'Hospital, Telemedicine & Pharmacy',
    platform: 'web',
    tagline: 'Appointments, online consultations, patient records and the pharmacy, connected.',
    summary:
      'A healthcare platform for a hospital or clinic: appointment booking and a patient queue, online consultations by chat, voice or video, electronic patient records, and a pharmacy that receives e-prescriptions, dispenses them for pickup or delivery and tracks stock and expiry.',
    hue: '#0e7490',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Telebirr / Chapa', 'SMS gateway', 'Tailwind CSS'],
    links: { live: 'https://zebibub.com/concepts/medlink/' },
    liveLabel: 'Concept website',
    site: { id: 'site', label: 'Concept website', src: '/images/work/medlink/site.webp', width: 1800, height: 1125, url: 'zebibub.com/concepts/medlink' },
    overview:
      'MedLink is designed for a private hospital or a group of clinics with its own pharmacy. Patients book in person or online, reception runs the queue, doctors see the full record and can consult remotely, and every prescription goes straight to the pharmacy, which prepares it for pickup or sends it with a rider. One patient record ties the visit, the consultation, the lab results and the medicine together.',
    problem:
      'Many hospitals still run on paper cards, phone bookings and handwritten prescriptions. Patients wait for hours, doctors lack history, and the pharmacy cannot read or anticipate what is coming.',
    problemPoints: [
      'Appointments are booked by phone and the waiting room has no visible queue.',
      'Patient history, lab results and allergies sit in paper folders that are often missing.',
      'Patients who live far away travel for a short follow-up that could be done remotely.',
      'Handwritten prescriptions cause errors, and the pharmacy runs out of common medicines.',
    ],
    solution:
      'One platform from booking to medicine. Patients book a doctor and time, in person or online, and get an SMS confirmation. Reception checks them in and doctors call them from a live queue. Online consultations happen by chat, voice or video inside the platform. Doctors work from an electronic record with vitals, conditions, allergies, labs and visit history, and send e-prescriptions to the pharmacy, which verifies, prepares and hands them over or delivers them, with stock and expiry tracked.',
    features: [
      { title: 'Appointment booking', body: 'Doctor, department, time slot and in-person or online visit, with the fee shown and an SMS confirmation.' },
      { title: 'Patient queue', body: 'Booked → waiting → with doctor → done, visible to reception and doctors.' },
      { title: 'Online consultation', body: 'Secure chat with quick replies, plus voice and video calls, for follow-ups and remote patients.' },
      { title: 'e-Prescriptions', body: 'Doctors pick medicines with standard doses and send them to the pharmacy in one step.' },
      { title: 'Electronic patient record', body: 'Vitals with out-of-range highlighting, conditions, allergies, current medication, lab results and visit history.' },
      { title: 'Pharmacy queue', body: 'Prescriptions from the clinic and online consultations, verified, prepared, then collected or delivered.' },
      { title: 'Stock & expiry', body: 'Medicine stock with minimum levels, expiry dates and one-click reorder.' },
      { title: 'Hospital overview', body: 'Appointments, waiting patients, online consultations, doctors on duty, wait time and bed occupancy.' },
    ],
    architecture: {
      layers: [
        { name: 'Client', items: ['React + TypeScript staff app (reception, doctors, pharmacy)', 'Patient web app for booking and consultations'] },
        { name: 'API', items: ['Node.js + Express REST API', 'Socket.IO for the live queue and consultation chat', 'WebRTC for voice and video calls'] },
        { name: 'Jobs', items: ['SMS confirmations and reminders', 'Payment gateway callbacks', 'Low-stock and expiry alerts'] },
        { name: 'Data', items: ['PostgreSQL: patients, appointments, encounters, vitals, labs, prescriptions, medicines, stock'] },
      ],
      notes: [
        'Every visit, consultation and prescription is linked to one patient record, so history is complete wherever care happens.',
        'Access is role-based and every view of a patient record is logged, because medical data is sensitive.',
      ],
    },
    decisions: [
      { title: 'One record, every channel', body: 'An online consultation writes to the same record as an in-person visit, so the next doctor sees both.' },
      { title: 'Prescriptions never on paper', body: 'Doctors choose from the pharmacy’s own list with standard doses, which removes handwriting errors and shows stock at the same time.' },
      { title: 'A queue everyone can see', body: 'Reception, doctors and the waiting room share one live queue, which shortens waits and calls.' },
    ],
    challenges: [
      { title: 'Privacy and access', body: 'Patient data needs strict roles, audit logs and encryption, and remote consultations must stay inside the platform.' },
      { title: 'Safe prescribing', body: 'Allergies and weight-based doses must be visible to both the doctor and the pharmacist before anything is dispensed.' },
      { title: 'Weak connections', body: 'Consultations fall back from video to voice to chat, so patients on slow networks can still be seen.' },
    ],
    metrics: [
      'Average waiting time from check-in to doctor.',
      'Share of follow-ups done online instead of in person.',
      'Prescription errors and medicine stock-outs per month.',
    ],
  },
  {
    slug: 'adeyo',
    index: '25',
    kind: 'template',
    name: 'Adeyo',
    category: 'Real estate website',
    platform: 'web',
    tagline: 'A villa listing in Addis Ababa, priced in birr, with a scroll-driven walkthrough.',
    summary:
      'A luxury real estate landing page for a fictional Addis Ababa agency, rebranded from the licensed HorizonX “Altura” template: layered depth hero, liquid-glass navigation, a featured villa card and a scroll-scrubbed walkthrough of the home.',
    hue: '#2f5d8a',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: { live: 'https://adeyo-villa-concept.vercel.app/' },
    liveLabel: 'Visit live site',
    role: 'Template customisation & rebrand',
    status: 'Live concept, built on a licensed template',
    note: 'This is a portfolio concept built on the HorizonX “Altura Coastal Residences” template, which I licensed. The layout, motion, code structure and imagery come from the template; my work was the rebrand, the local content and the checks. Adeyo, Villa Entoto and the listing are fictional, and nothing here is for sale.',
    shotsIntro:
      'Screenshots taken from the live site. Open it to scroll through the full walkthrough of the villa.',
    outcomesIntro: 'This concept has no users or sales, so there are no results to report. In a real agency site I would track:',
    shots: [
      { id: 'hero', label: 'Hero', src: '/images/work/adeyo/hero.webp', width: 1800, height: 1125, url: 'adeyo-villa-concept.vercel.app' },
      { id: 'tour', label: 'Walkthrough', src: '/images/work/adeyo/tour.webp', width: 1800, height: 1125, url: 'adeyo-villa-concept.vercel.app/#tour' },
      { id: 'mobile', label: 'Mobile', src: '/images/work/adeyo/mobile.webp', width: 780, height: 1688, url: 'adeyo-villa-concept.vercel.app', device: 'phone' },
    ],
    overview:
      'Adeyo shows how a premium template can be turned into a believable local brand. The original template sells a beach house in California in dollars. I rebranded it as an Addis Ababa agency featuring Villa Entoto in Shiro Meda, with prices in birr, sizes in square metres, local copy for each room of the walkthrough, and a clear notice that the listing is fictional.',
    problem:
      'Premium real estate templates are written for the US market. Used as they are in Ethiopia, the brand, currency, units and copy all feel foreign.',
    problemPoints: [
      'Prices in dollars and sizes in square feet mean little to buyers in Addis Ababa.',
      'Copy about the Pacific and pine trees does not match a home in the city.',
      'A demo listing can be mistaken for a real one unless it says it is fictional.',
    ],
    solution:
      'Keep the template’s layout, motion and accessibility work, and change everything a local buyer reads: brand and wordmark, featured home, location, price in birr, size in m², collections, and the captions of the walkthrough. Then add a visible concept notice and record the changes in the credits file.',
    features: [
      { title: 'Depth hero', body: 'A giant wordmark sits between the sky and the house, so the villa stands in front of the brand name.' },
      { title: 'Liquid-glass navigation', body: 'Frosted nav, collection tags and a featured-villa card that stay readable over the photo.' },
      { title: 'Featured villa card', body: 'Villa Entoto in Shiro Meda: 5 bed, 6 bath, 596 m², ETB 98,500,000.' },
      { title: 'Scroll walkthrough', body: 'A camera move through the home, scrubbed by scroll, with a caption for each room.' },
      { title: 'Reduced motion', body: 'Visitors who turn off animation get the same content without the camera move.' },
      { title: 'Concept notice', body: 'A footer that says plainly the brand and listing are fictional.' },
    ],
    architecture: {
      layers: [
        { name: 'Page', items: ['Static HTML, no build step', 'CSS variables for colours, glass and spacing'] },
        { name: 'Scripts', items: ['Hero geometry and wordmark placement', 'Glass refraction effect', 'Scroll-driven walkthrough on a canvas'] },
      ],
      notes: ['The site stays static, as the template’s own rules ask, so it can be hosted anywhere.'],
    },
    decisions: [
      { title: 'Change the words, keep the craft', body: 'The template’s motion and layout already work; the value was in making the content feel local.' },
      { title: 'Birr and m²', body: 'Prices and sizes use the units Ethiopian buyers use.' },
      { title: 'Say it is fictional', body: 'A notice on the page and in the credits prevents the listing being taken as real.' },
    ],
    challenges: [
      { title: 'Licence limits', body: 'The template’s source cannot be shared publicly, so the code lives in a private repository and only the built site is published.' },
      { title: 'Captions versus footage', body: 'Room captions must match frames that were made for a different house.' },
    ],
    metrics: ['Viewing requests per listing.', 'Share of visitors who scroll through the whole walkthrough.', 'Time from first visit to a booked viewing.'],
  },
  {
    slug: 'arada',
    index: '26',
    kind: 'template',
    name: 'Arada',
    category: 'Fashion e-commerce',
    platform: 'web',
    tagline: 'A shoppable runway for an Addis Ababa streetwear label, priced in birr.',
    summary:
      'A shoppable runway section for a fictional Addis Ababa streetwear label, rebranded from the licensed HorizonX “Meridian Runway” template: six looks, numbered pins on every piece, a camera push-in, an “In this look” panel with sizes, a full-look bundle and a bag.',
    hue: '#2b3038',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: { live: 'https://arada-runway-concept.vercel.app/' },
    liveLabel: 'Visit live site',
    role: 'Template customisation & rebrand',
    status: 'Live concept, built on a licensed template',
    note: 'This is a portfolio concept built on the HorizonX “Meridian Runway” template, which I licensed. The layout, interactions and code structure come from the template; my work was the rebrand, a new logo, birr pricing across the page, catalogue and bag, and the checks. Arada, Drop 01, the looks and the prices are fictional, and nothing here is for sale.',
    shotsIntro:
      'Screenshots taken from the live site. Open it to tap the pins, zoom in on a piece and fill the bag.',
    outcomesIntro: 'This concept has no customers or sales, so there are no results to report. In a real store I would track:',
    shots: [
      { id: 'runway', label: 'Runway', src: '/images/work/arada/runway.webp', width: 1800, height: 1125, url: 'arada-runway-concept.vercel.app' },
      { id: 'mobile', label: 'Mobile', src: '/images/work/arada/mobile.webp', width: 780, height: 1688, url: 'arada-runway-concept.vercel.app', device: 'phone' },
    ],
    overview:
      'Arada turns a premium runway template into a local streetwear brand. The original is a fictional label priced in dollars. I renamed it Arada, after the old Addis Ababa district and the slang for street-smart, drew a new logo, renamed the collection Drop 01, and moved every price to birr: on the product cards, in the full-look bundle, in the catalogue data and in the bag totals.',
    problem:
      'Fashion templates are built for Western stores. An Ethiopian label needs its own name and identity, prices in birr, and totals that stay consistent everywhere they appear.',
    problemPoints: [
      'Prices appear in three places (page, catalogue file and bag) and must always agree.',
      'The bundle discount has to recalculate correctly in the new currency.',
      'A demo store can be mistaken for a real shop unless it says it is fictional.',
    ],
    solution:
      'Rebrand the section as Arada with an original logo, convert all prices to birr in the page, the catalogue and the bag’s currency formatting, keep the template’s interactions and accessibility unchanged, and add a concept notice to the bag and the footer.',
    features: [
      { title: 'Runway of six looks', body: 'The active model stands in front while the others blur behind, with arrows, progress ticks and autoplay.' },
      { title: 'Numbered pins', body: 'Each piece has a pin, and hovering a product card highlights its pin.' },
      { title: 'Camera push-in', body: 'Tapping a pin zooms in on that piece, about 2.3× on desktop and 2× on phones.' },
      { title: 'In this look', body: 'Each piece with colour, name, price in birr, size picker and add button.' },
      { title: 'Full-look bundle', body: 'Add all three pieces with a 10% saving, for example ETB 49,000 down to ETB 44,100.' },
      { title: 'Bag', body: 'A shortlist with a birr subtotal. It is a front-end demo: no order or payment is taken.' },
    ],
    architecture: {
      layers: [
        { name: 'Page', items: ['Static HTML with a runway-section custom element', 'Catalogue in a JSON file'] },
        { name: 'Scripts', items: ['Look carousel, pins, size pickers, bundle and bag', 'Camera push-in add-on', 'Bag saved in the browser'] },
      ],
      notes: ['Pins, product cards and the catalogue stay in step, as the template requires.'],
    },
    decisions: [
      { title: 'One currency everywhere', body: 'Birr formatting is set once in the script, and the page and catalogue use the same prices.' },
      { title: 'An original mark', body: 'The diamond logo nods to woven tibeb borders and replaces the template’s brand.' },
      { title: 'Say it is fictional', body: 'The bag and footer both state that the brand and products are not real.' },
    ],
    challenges: [
      { title: 'Licence limits', body: 'The template’s source cannot be shared publicly, so the code lives in a private repository and only the built site is published.' },
      { title: 'Keeping data in step', body: 'Every price change had to match across markup, catalogue and bag totals.' },
    ],
    metrics: ['Full-look bundle take-up.', 'Pins tapped per visit.', 'Bag-to-checkout rate in a real store.'],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
