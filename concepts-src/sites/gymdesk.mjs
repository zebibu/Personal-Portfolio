const check = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.5l2.5 2.5L11 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const bell = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 2a3.5 3.5 0 00-3.5 3.5V8L2.5 10h9l-1-2V5.5A3.5 3.5 0 007 2zM5.8 11.5a1.3 1.3 0 002.4 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'
const euro = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M10.5 3.5a4 4 0 100 7M2.5 6h6M2.5 8h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'

export default {
  slug: 'gymdesk',
  code: 'GYM/DESK',
  name: 'GymDesk',
  word: 'gymdesk',
  url: 'app.gymdesk.demo/overview',
  tagline: 'From sign-up to renewal, every membership under control.',
  summary: 'A gym management platform: member registration, plans and payments, automatic expiry control, QR check-in at the front desk and WhatsApp renewal reminders before a membership runs out.',
  kicker: 'Gym & membership management',
  fictional: 'Iron Valley Gym',
  bg: 'beams',
  overlap: 0.3,
  heroTilt: 18,
  pinZoom: 1.9,
  fontFiles: ['unbounded-latin-wght-normal.woff2'],
  fontCredit: 'Unbounded, Manrope, Geist Mono',
  theme: {
    '--bg': '#07090a', '--bg-2': '#0d1112', '--fg': '#eef3ef', '--muted': '#97a39c', '--line': 'rgba(220,255,230,.11)',
    '--surface': 'rgba(220,255,230,.04)', '--glass': 'rgba(12,16,15,.58)',
    '--accent': '#bdf35c', '--accent-ink': '#0c1206', '--accent-2': '#14b8a6',
    '--display': "'Unbounded', system-ui, sans-serif", '--body': "'Manrope', system-ui, sans-serif",
    '--display-weight': '700', '--display-track': '-0.045em',
  },
  css: '.wordmark{font-weight:800}.h2,.cta .display{font-weight:600}.tour-step h3,.card h3,.step h3,.panel h3{font-weight:600}',
  chips: [
    { pos: 'left:-4%;top:22%', icon: check, b: 'Access granted', s: 'Davide R. · 3 days left' },
    { pos: 'right:-5%;top:12%', icon: bell, b: 'WhatsApp reminder sent', s: 'Matteo G. · expires tomorrow' },
    { pos: 'right:-3%;top:58%', icon: euro, b: '€6,840 this month', s: 'Revenue · demo data' },
  ],
  now: {
    kicker: 'Now showing',
    title: 'Iron Valley Gym',
    sub: 'Owner dashboard · Brescia (demo)',
    chips: ['QR check-in', 'Auto expiry', 'WhatsApp reminders'],
    foot: '4 screens · working prototype',
  },
  intro: 'Memberships that renew themselves: register in a minute, check in with a QR code, and let WhatsApp remind members 7, 3 and 1 days before they expire.',
  marquee: [
    ['Member registration', 'QR check-in', 'Automatic expiry', 'WhatsApp reminders', 'One-click renewal'],
    ['Plans & pricing', 'Owner dashboard', 'Classes & trainers', 'Access granted', 'No more notebooks'],
  ],
  statement: 'Small gyms lose money *quietly.* Memberships expire without anyone noticing, members keep training for weeks *without paying,* and the front desk has no quick way to check *who is allowed in.*',
  views: [
    {
      id: 'overview', label: 'Overview',
      pins: [
        { x: 44, y: 28, t: 'Membership health at a glance', d: 'Active members, memberships expiring in 7 days, expired and not renewed, and revenue this month.' },
        { x: 47, y: 50, t: 'Check-ins by hour', d: 'See when the floor is busiest, so the desk and trainers are staffed for the evening peak.' },
        { x: 80, y: 45, t: 'Expiring soon', d: 'Every membership close to its end date, with Remind and Renew right next to the name.' },
      ],
    },
    {
      id: 'members', label: 'Members',
      pins: [
        { x: 89, y: 15, t: 'Filter by status', d: 'All, active, expiring or expired: the list is recalculated every night.' },
        { x: 59, y: 36, t: 'Days left, always current', d: 'Each member shows the days left on their plan, or how long ago it expired.' },
        { x: 94, y: 36, t: 'Renew from the list', d: 'Renew appears only where it is needed: on expiring and expired members.' },
      ],
    },
    {
      id: 'checkin', label: 'Check-in',
      pins: [
        { x: 30, y: 22, t: 'Scan or pick a member', d: 'Members scan their QR code at the desk, or staff pick them from the list.' },
        { x: 28, y: 65, t: 'Access granted or denied', d: 'A big green tick or red cross with the reason, readable from across the room.' },
        { x: 77, y: 22, t: "Today's log", d: 'Every check-in of the day with the time, newest first.' },
      ],
    },
    {
      id: 'register', label: 'New member',
      pins: [
        { x: 40, y: 38, t: 'Pick a plan', d: 'Monthly, quarterly, annual or a class pack, each with its own price and duration.' },
        { x: 27, y: 59, t: 'Register and take payment', d: 'Card, cash or bank transfer, and the member gets a welcome message with their QR code.' },
        { x: 86, y: 22, t: 'Live summary', d: 'Plan, duration, price and payment method, updated as the form is filled in.' },
      ],
    },
  ],
  tour: [
    { v: 0, x: 50, y: 50, s: 1, t: 'The whole gym on one screen', d: 'The owner opens GymDesk and sees how many members are active, who is about to expire and what came in this month.' },
    { v: 0, x: 44, y: 27, s: 2.1, t: 'Four numbers that matter', d: 'Active, expiring in 7 days, expired and not renewed, revenue. Recalculated every night, no spreadsheet.' },
    { v: 0, x: 81, y: 45, s: 2.2, t: 'Renew before it lapses', d: 'Members close to expiry are listed with a WhatsApp reminder and a one-click renewal.' },
    { v: 2, x: 27, y: 64, s: 2.2, t: 'The desk answers in a second', d: 'At check-in, a valid QR code shows a green tick. An expired one shows why, with a renew button for staff.' },
    { v: 3, x: 40, y: 40, s: 1.9, t: 'New member in under a minute', d: 'Name, phone, plan and payment in one form. The expiry date is set from the plan automatically.' },
  ],
  screensTitle: 'Four screens. Tap a pin.',
  screensLede: 'The owner dashboard, the member list, the front-desk check-in and registration. Each pin explains one part of the screen.',
  featuresTitle: 'Everything a membership needs.',
  features: [
    { title: 'Member registration', body: 'Name, phone and plan in one form; payment by card, cash or transfer; a welcome message with the member’s QR code on WhatsApp.', wide: true },
    { title: 'Plans & pricing', body: 'Monthly, quarterly, annual and class-pack plans, each with its own duration and price.' },
    { title: 'Automatic expiry control', body: 'Every membership is recalculated nightly into active, expiring or expired, with the number of days left.' },
    { title: 'QR check-in', body: 'Members scan their code at the desk; the screen shows access granted or denied, with the reason and a renew button.' },
    { title: 'Renewal reminders', body: 'WhatsApp messages with a payment link at 7, 3 and 1 days before expiry, plus a one-click manual reminder.' },
    { title: 'One-click renewal', body: 'Renewing extends the membership from today or from the current expiry date, whichever is later.' },
    { title: 'Owner dashboard', body: 'Active members, memberships expiring this week, expired and not renewed, revenue and check-ins by hour.', wide: false },
    { title: 'Classes & trainers', body: 'Class timetable, capacity and bookings, with class packs deducted on attendance.', wide: true },
  ],
  flowTitle: 'One membership, start to renewal.',
  flow: [
    { t: 'Register', d: 'Staff enter name, phone and plan. The expiry date is set from the plan, and payment is taken in the same step.' },
    { t: 'Welcome on WhatsApp', d: 'The member receives a welcome message with their personal QR code.' },
    { t: 'Check in', d: 'At the desk, the QR code is scanned and access is granted or denied in a second.' },
    { t: 'Remind', d: 'A nightly job recalculates every status and sends reminders 7, 3 and 1 days before expiry.' },
    { t: 'Renew', d: 'One click renews from the current end date, so a member who renews early never loses days.' },
  ],
  stackTitle: 'Simple parts, done well.',
  stackLede: 'A planned architecture for the product. The screens above come from a working front-end prototype with demo data.',
  stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'WhatsApp Cloud API', 'Tailwind CSS'],
  layers: [
    { name: 'Client', items: ['React + TypeScript staff app', 'Front-desk check-in screen (tablet)', 'Member QR code page'] },
    { name: 'API', items: ['Node.js + Express REST API', 'Role-based access: owner, staff, trainer', 'Payment provider webhooks'] },
    { name: 'Jobs', items: ['Nightly expiry recalculation', 'Reminder scheduler (7 / 3 / 1 days)', 'WhatsApp Cloud API message templates'] },
    { name: 'Data', items: ['PostgreSQL: members, plans, memberships, payments, check-ins', 'Audit log of renewals and overrides'] },
  ],
  cta: 'Run the gym, *not* the spreadsheet.',
}
