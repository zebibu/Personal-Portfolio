/**
 * SELECTED PROJECTS — eight product concepts.
 *
 * These are portfolio concepts: designed and prototyped to demonstrate
 * product thinking and engineering, not software delivered to real clients.
 * The site labels them clearly as such. Add `links.github` / `links.live`
 * when a repository or deployment exists and the buttons appear automatically.
 */

export type Feature = { title: string; body: string }
export type ArchLayer = { name: string; items: string[] }

export type Project = {
  slug: string
  index: string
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
    slug: 'nexus-erp',
    index: '01',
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
    index: '02',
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
    index: '03',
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
      'FactoryOS gives production managers and line supervisors a live view of the plant: what is being made, which machines are running, where materials are short, and how quality is trending. The concept draws on my time in machine control at a beverage plant, where downtime and quality drift were daily concerns.',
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
    index: '04',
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
    index: '05',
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
    index: '06',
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
    index: '07',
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
    index: '08',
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
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
