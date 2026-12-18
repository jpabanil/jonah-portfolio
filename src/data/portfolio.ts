export interface Stat {
  value: string
  label: string
}

export interface SkillGroup {
  id: string
  name: string
  items: string[]
}

export interface ExperienceItem {
  company: string
  role: string
  dates: string
  /** Shows a badge beside the dates, e.g. Inactive or Maintenance. */
  status?: 'Inactive' | 'Maintenance'
  bullets: string[]
}

export type ProjectCategory = 'web' | 'mobile' | 'automation'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  summary: string
  /** Capability lines under the summary, for a project that needs more than one paragraph. */
  details?: string[]
  tags: string[]
  /** Drives the Web / Mobile / Automation filters. A build can sit in more than one. Leave this empty while the category is still unknown. */
  categories: ProjectCategory[]
  /** Visible placeholder when `categories` is still undecided. */
  categoryNote?: string
  featured: boolean
  inProgress: boolean
  /** Shows a Finished label. Shipped client work leaves this unset. */
  finished?: boolean
  /** Set to a path such as /images/projects/enrg.webp. TODO values render the gradient placeholder. */
  image: string
  /** Extra screenshots, shown as thumbnails when the card is expanded. Each opens full size. */
  gallery?: ProjectShot[]
  links: ProjectLink[]
}

export interface ProjectShot {
  src: string
  caption: string
}

export interface Portfolio {
  name: string
  title: string
  role: string
  location: string
  tagline: string
  yearsExperience: number
  email: string
  phone: string
  whatsapp: string
  linkedin: string
  github: string
  resumeUrl: string
  resumeNote: string
  photo: string
  availability: string
  status: string
  openToWork: string
  stats: Stat[]
  about: string[]
  skills: SkillGroup[]
  /** Newest first. Re-sort by real dates once the TODO dates are filled in. */
  experience: ExperienceItem[]
  projects: Project[]
  contact: {
    heading: string
    subtext: string
    timezone: string
  }
}

const yearsExperience = 16

export const portfolio: Portfolio = {
  name: 'Jonah Pacas-Abanil',
  title: 'Engr. Jonah Pacas-Abanil, CpE',
  role: 'Senior Full-Stack Developer & Architect',
  location: 'Cagayan de Oro, Philippines · Open to remote, or relocation to Manila',
  tagline: 'I build web, mobile and backend systems end to end — from database to App Store.',
  yearsExperience,
  email: 'jonahpacas87@gmail.com',
  phone: 'TODO (optional)',
  whatsapp: 'https://wa.link/v02ui1',
  linkedin: 'https://linkedin.com/in/jonah87',
  github: 'https://github.com/jpabanil',
  resumeUrl: 'https://drive.google.com/uc?export=download&id=1LVdCv60xCcR9hTaHDilnHOStan4tXwPK',
  resumeNote: '',
  photo: '/images/jonah.jpeg',
  availability: 'Available for remote contracts and full-time roles',
  status: 'Available for work',
  openToWork: 'Open to work',
  stats: [
    { value: `${yearsExperience}+`, label: 'Years experience' },
    { value: '6', label: 'Years with one client (nSmarTrac)' },
    { value: 'iOS · Android · Web', label: 'Platforms shipped' },
    { value: 'US · UK · IL', label: 'Client regions' },
  ],
  about: [
    "I'm a Computer Engineer and senior full-stack developer with more than 16 years of remote, client-facing work for companies in the US, UK and Israel. I run an independent consulting practice and work across the whole stack — Laravel/PHP backends, Vue and React frontends, native iOS (SwiftUI) and Android (Kotlin), Flutter and React Native, plus the AWS/Linux infrastructure underneath.",
    "I've rebuilt legacy platforms into modern apps, shipped enterprise CRM and field-service software with native mobile clients, and built e-commerce stores from scratch. I own projects end to end: architecture, build, CI/CD, store releases, and long-term maintenance.",
    "I'm currently leading a small backend team and building workflow automations that help businesses find and convert leads. I care about clean architecture, honest estimates, and software that's still easy to work on years later.",
  ],
  skills: [
    {
      id: 'backend',
      name: 'Backend',
      items: ['Laravel', 'PHP', 'Livewire', 'Java', 'Python', 'Node.js', 'REST APIs'],
    },
    {
      id: 'frontend',
      name: 'Frontend',
      items: ['React', 'Next.js', 'Vue.js', 'Inertia.js', 'Tailwind CSS', 'TypeScript'],
    },
    {
      id: 'mobile',
      name: 'Mobile',
      items: ['Flutter', 'Swift / SwiftUI (iOS)', 'Kotlin (Android)', 'React Native'],
    },
    {
      id: 'data',
      name: 'Data',
      items: ['MySQL', 'MongoDB'],
    },
    {
      id: 'devops',
      name: 'DevOps & Cloud',
      items: ['AWS', 'Linux', 'CI/CD', 'Firebase App Distribution', 'App Store / Play Store releases'],
    },
    {
      id: 'automation',
      name: 'Automation',
      items: ['n8n', 'Make.com', 'Zapier', 'Notion'],
    },
    {
      id: 'other',
      name: 'Other',
      items: ['Shopify plugin development', 'Google Maps SDK & real-time GPS tracking', 'Hebrew/RTL interfaces'],
    },
    {
      id: 'tools',
      name: 'Tools',
      items: [
        'Git',
        'GitHub',
        'GitLab',
        'Jira',
        'Trello',
        'Azure DevOps',
        'Asana',
        'Monday.com',
        'ClickUp.com',
        'Slack',
        'MS Teams',
        'VS Code',
        'Cursor',
        'Xcode',
        'Android Studio',
        'Claude Code',
        'Grok Build',
      ],
    },
  ],
  experience: [
    {
      company: 'GTI',
      role: 'Full-Stack & Mobile Developer',
      dates: 'Oct 2026 – Present',
      status: 'Maintenance',
      bullets: [
        'Building the Elite Ace Trading business system: Laravel web desks and a Flutter app.',
      ],
    },
    {
      company: 'Josh Bauer Team',
      role: 'Mobile/Web Developer',
      dates: 'Jan 2026 – Present',
      status: 'Inactive',
      bullets: ['Created the Josh Bauer iOS app.', 'Created websites for clients.'],
    },
    {
      company: 'ENRG Inc.',
      role: 'Full-Stack & Mobile Developer (consulting)',
      dates: 'Jan 2026 – Present',
      status: 'Maintenance',
      bullets: [
        "Migrated and modernized ENRG's systems: Laravel + Livewire web app, plus a Laravel + Next.js version.",
        'Built and maintain the ENRG Flutter app; handle build automation and distribution (Firebase, Play Store, App Store).',
        'Building campaign automations (n8n, Make.com, Notion) that find business leads, send outreach, and book calls, surfaced in the superadmin and licensee dashboards.',
      ],
    },
    {
      company: 'Envoc',
      role: 'Mobile Developer (consulting)',
      dates: 'Jan 2026 – Oct 2026',
      bullets: [
        'Builds native iOS (SwiftUI) and Android (Kotlin) applications.',
        'Built FaceLock Authenticator, an iOS app for liveness-based MFA on Microsoft Entra ID, and FaceLock Reader, an iOS app that checks a FaceLock QR credential and the person’s face.',
      ],
    },
    {
      company: 'nSmarTrac LLC',
      role: 'Full-Stack & Mobile Developer',
      dates: 'May 2020 – Nov 2025',
      bullets: [
        'Completed the nSmarTrac CRM, including its native mobile app; later converted the app to Flutter.',
        'Real-time technician location tracking with GPS and Google Maps SDK.',
      ],
    },
    {
      company: 'HRPayPortal',
      role: 'Senior Mobile App Developer',
      dates: 'Jan 2024 – Nov 2024',
      bullets: ['Mobile development for the HIRS Platform.'],
    },
    {
      company: 'Cazamio',
      role: 'iOS App Developer',
      dates: 'Dec 2017 – Jun 2018',
      bullets: [
        'iOS development for Apply by Cazamio, a rental application app for New York City agents.',
        'Tenants apply, upload documents, and pay for a credit report. The agent downloads a landlord-ready package at no cost.',
      ],
    },
    {
      company: 'DocHQ',
      role: 'Mobile App Developer',
      dates: 'Jan 2018 – Mar 2018',
      bullets: [
        'Mobile app development for DocHQ, a digital physiotherapy platform for muscle and joint care.',
        'Remote chartered physios, motion tracking, prevention plans, and fitness programs.',
      ],
    },
    {
      company: 'FlexBooker',
      role: 'iOS and Android App Developer',
      dates: 'Jan 2017 – Nov 2017',
      bullets: [
        'Online booking and scheduling software. Customers book from the website or phone, and the system confirms the appointment and sends email and text reminders.',
        'Booking pages, intake forms, waitlists, online payments, and calendar sync with Google, Microsoft 365, Outlook, and Apple.',
      ],
    },
    {
      company: 'Web2Application',
      role: 'Developer',
      dates: 'Jun 2018 – May 2025',
      bullets: [
        'Developed Shopify plugins; implemented maps/geolocation features; Hebrew/RTL development; handled Level 1–5 support escalations.',
      ],
    },
    {
      company: 'ConfigureTerminal',
      role: 'Developer',
      dates: 'Sep 2010 – Nov 2018',
      bullets: ['Handled Level 1–5 support escalations; Jira-based workflow.'],
    },
    {
      company: 'Clean Water Store',
      role: 'Web Developer',
      dates: '~2014 – ~2017',
      bullets: ['Built cleanwaterstore.com from scratch; backend and frontend development for ~3 years.'],
    },
  ],
  projects: [
    {
      id: 'beeanca',
      title: 'Beeanca',
      summary:
        'A services marketplace that connects customers with approved local providers, starting with a pilot in Madrid. Customers find a provider by service, location, and language, book an open slot, and pay up front. A Laravel API on MySQL serves a React admin panel and a React Native app for iOS, Android, and the web.',
      details: [
        'Services are organised as category, subcategory, and service, and providers can submit an "Other" service for review. Availability drives automatic booking confirmation with double-booking protection.',
        'Payment is taken in full at booking through Stripe Connect. Beeanca keeps 15%, and the provider is paid once the customer confirms the job or 24 hours after completion. Cancellation refunds follow fixed rules, and a reported problem pauses the payout for admin review.',
        'Admins approve providers, review problem reports, and moderate verified reviews. Customers sign in with Google or Apple, and push and email notifications cover every booking step.',
      ],
      tags: ['Laravel', 'React', 'React Native', 'Expo', 'TypeScript', 'MySQL', 'Stripe Connect'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/beeanca.webp',
      links: [{ label: 'getbeeanca.com', href: 'https://getbeeanca.com' }],
    },
    {
      id: 'pancake-bot',
      title: 'Pancake Bot',
      summary:
        'A chatbot and marketing-automation platform for Messenger pages. Businesses build reply flows visually, capture subscribers, and send broadcasts. Laravel with React and Inertia on MySQL, with Redis, Horizon, and Reverb for queues and real-time updates.',
      details: [
        'The flow editor is a canvas of Message, Condition, Action, and Smart Delay steps, with platform message limits enforced and a preview phone that runs the flow before it is published.',
        'Automation covers the main menu, ice breakers, welcome message, default reply, ordered keywords, sequences, and comment auto-replies. Live Chat lets an agent take over a conversation and hand it back to the bot.',
        'Broadcasts target subscribers by tag with exclusions, a recipient limit, scheduling, and throttling. The home dashboard shows subscriber growth, flows sent, and breakdowns by gender, source, and tag.',
      ],
      tags: ['Laravel', 'React', 'Inertia', 'TypeScript', 'MySQL', 'Redis', 'Tailwind CSS'],
      categories: ['web', 'automation'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/pancake-bot.webp',
      links: [],
    },
    {
      id: 'pancake-crm',
      title: 'Pancake CRM',
      summary:
        'A multi-workspace CRM for service businesses. Leads come in from chat, ad lead forms, landing pages, and web forms, and move through to contacts, deals, orders, and payments. Laravel with React and Inertia on MySQL, with Redis, Horizon, and Reverb.',
      details: [
        'Leads run on a pipeline or a table: drag between statuses, convert with contact matching, flag duplicates and merge them, or move a lead to the unqualified zone with a reason.',
        'Contacts have a full record page with activities, deals, orders, notes, calls, history, and debts. Deals carry product lines and expected revenue and turn into orders with eight statuses and printable receipts.',
        'A calendar handles appointments with check-in and checkout, and a public booking page feeds it. Tickets, tasks with call reminders, customer ratings, automations, permissions, and reports round it out.',
      ],
      tags: ['Laravel', 'React', 'Inertia', 'TypeScript', 'MySQL', 'Redis', 'Tailwind CSS'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/pancake-crm.webp',
      links: [],
    },
    {
      id: 'pancake-web',
      title: 'Pancake Web',
      summary:
        'A landing page and storefront builder. Owners pick a template, edit it on a drag-and-drop canvas, and publish it to their own domain, and form submissions become orders. Laravel with React and Inertia on MySQL, styled with Tailwind CSS.',
      details: [
        'The builder has an Add panel, drag and resize on the canvas, a quick toolbar, and a properties panel for design, events, and tracking, with undo and redo, auto-save, version history, and desktop and mobile views.',
        'The landing dashboard lists every page with traffic, orders, and conversion rate, plus tags, bulk actions, orders, integrations, domains, and organization switching. Published pages are responsive and report their own statistics.',
      ],
      tags: ['Laravel', 'React', 'Inertia', 'TypeScript', 'MySQL', 'Tailwind CSS'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/pancake-web.webp',
      links: [],
    },
    {
      id: 'pancake-pos',
      title: 'Pancake POS',
      summary:
        'Multi-channel point of sale: counter sales, the shop’s own website, and marketplace orders share one stock count and one cash book. A Laravel API on MySQL serves a React and TypeScript back office, the POS counter, an online shop, and a staff app.',
      details: [
        'The counter opens a shift with a float, sells from a product grid with held carts and discounts, and takes cash, GCash, or card. Online and marketplace orders move through confirmed, packing, shipped, and delivered.',
        'The back office shows revenue and orders by channel, a live order feed, products, warehouse stock, customers, finance, and analytics. Staff clock in, pick and pack orders, and correct stock counts from their phone.',
      ],
      tags: ['Laravel', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/pancake-pos.webp',
      links: [],
    },
    {
      id: 'bookease',
      title: 'BookEase',
      summary:
        'Bookkeeping support for micro enterprises in Manila, such as sari-sari stores and carinderias, built for a City of Manila feasibility study. Owners record sales and expenses by hand, by spreadsheet, from bank statements, or from receipt photos, and BookEase turns each one into a journal entry after a person approves it. Next.js and Node.js on MySQL, styled with Tailwind CSS, hosted on a Hostinger VPS.',
      details: [
        'Every item goes through the same steps: received, checked for missing fields, closed periods, and duplicates, then matched by a saved mapping or a standard Taglish keyword list. Anything still unknown goes to an external interpretation service that sees only the description and the business’s own accounts. Nothing posts until the owner or bookkeeper approves it.',
        'Approved items post to the Cash Receipts, Cash Disbursements, or General Journal, then flow to the General Ledger, the Trial Balance, and an income summary. Owners get a mobile-first app in English or Filipino with plain-language notes such as how sales compare with the same days last month.',
        'One posting service is the only code that writes the ledger. It locks the fiscal period, checks that debits equal credits, every amount is above zero, and each account is active and belongs to the business. Posted entries are never edited; mistakes are fixed with reversing entries, and MySQL privileges and triggers block changes to posted rows.',
        'Spreadsheet uploads have column mapping and a row error report. Bank and GCash statements are imported, matched, and reconciled. Payroll computes SSS, PhilHealth, Pag-IBIG, and withholding tax from dated tables and posts the payroll entry. BIR forms 2551Q, 1601-C, 1701Q, and 1701A are prepared for review, never submitted automatically.',
        'Each business’s data is isolated by a business-scoped data layer, composite foreign keys that include the business, and an automated isolation test suite. Sign-in requires two-factor codes, the audit log is hash-chained, and a nightly integrity job re-checks every balance. Production runs on a Hostinger VPS behind Cloudflare with a MySQL replica in a second data centre.',
      ],
      tags: ['Next.js', 'Node.js', 'TypeScript', 'MySQL', 'Tailwind CSS', 'Hostinger'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/bookease.webp',
      gallery: [
        { src: '/images/projects/bookease/owner_home.webp', caption: 'Owner app home with plain-language notes' },
        { src: '/images/projects/bookease/owner_add.webp', caption: 'Recording an expense' },
        { src: '/images/projects/bookease/owner_review.webp', caption: 'Suggested accounts waiting for approval' },
        { src: '/images/projects/bookease/owner_summary.webp', caption: 'Monthly income summary' },
        { src: '/images/projects/bookease/books_queue.webp', caption: 'Bookkeeper review queue' },
        { src: '/images/projects/bookease/books_upload.webp', caption: 'Spreadsheet upload with row error report' },
        { src: '/images/projects/bookease/books_journals.webp', caption: 'Cash Receipts Journal' },
        { src: '/images/projects/bookease/books_ledger.webp', caption: 'General Ledger' },
        { src: '/images/projects/bookease/books_tb.webp', caption: 'Trial Balance' },
        { src: '/images/projects/bookease/books_bank.webp', caption: 'GCash statement reconciliation' },
        { src: '/images/projects/bookease/books_periods.webp', caption: 'Fiscal period closing and locking' },
        { src: '/images/projects/bookease/payroll.webp', caption: 'Payroll register and payslips' },
        { src: '/images/projects/bookease/bir.webp', caption: 'BIR forms prepared for review' },
        { src: '/images/projects/bookease/control_isolation.webp', caption: 'Cross-business access attempts, all refused' },
        { src: '/images/projects/bookease/control_audit.webp', caption: 'Hash-chained audit log and integrity check' },
        { src: '/images/projects/bookease/control_service.webp', caption: 'External interpretation service controls' },
        { src: '/images/projects/bookease/control_hosting.webp', caption: 'Hostinger production setup and cost' },
      ],
      links: [],
    },
    {
      id: 'hatid',
      title: 'Hatid',
      summary:
        'A Philippine super app for rides, deliveries, and payments, laid out like Grab. One Node.js and Express API on MySQL serves Next.js portals for merchants and admins and two React Native apps for customers and drivers, all in TypeScript with shared Zod schemas.',
      details: [
        'Customers book a Moto, a 4-seat car, or a 6-seat car now or up to 7 days ahead, send same-day parcels with Express, and order from restaurants and grocery stores with Food and Mart. Pabili sends a driver to buy a shopping list with his own cash, with a budget cap, banned items, and substitute rules. Coins, Gifts, Load & Bills, Finance, Hotels, and Insurance run through the HatidPay wallet and licensed partners.',
        'Drivers go online and get offers that move to the next driver when the timer runs out. They see each job step, tick off Pabili items, photograph the receipt, collect cash, and track earnings. Commission comes out of the driver wallet, and a negative balance blocks cash jobs until the driver cashes in.',
        'Merchants run a live orders board with a sound alert. They accept or reject orders, mark them ready, hand over with a pickup code, and switch items to sold out. Admins watch a live map of drivers and orders, handle SOS alerts, set fare rules per vehicle, maintain banned items, and approve cash-ins.',
        'Rides include SOS, share-trip links, and in-order chat. Locations and service areas are MySQL spatial columns with spatial indexes. A worker claims due jobs with SELECT … FOR UPDATE SKIP LOCKED, so dispatch, merchant, and approval timeouts survive a restart. Money is stored as integer centavos.',
      ],
      tags: ['Next.js', 'Node.js', 'Express', 'React Native', 'TypeScript', 'MySQL', 'Tailwind CSS'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/hatid.webp',
      gallery: [
        { src: '/images/projects/hatid/customer_home.webp', caption: 'Customer home with every service' },
        { src: '/images/projects/hatid/ride_book.webp', caption: 'Booking a ride by vehicle type' },
        { src: '/images/projects/hatid/ride_tracking.webp', caption: 'Live ride with SOS and share trip' },
        { src: '/images/projects/hatid/food_list.webp', caption: 'Food restaurants' },
        { src: '/images/projects/hatid/food_menu.webp', caption: 'Restaurant menu' },
        { src: '/images/projects/hatid/food_checkout.webp', caption: 'Food checkout' },
        { src: '/images/projects/hatid/food_tracking.webp', caption: 'Food order tracking with pickup code' },
        { src: '/images/projects/hatid/driver.webp', caption: 'Driver app' },
        { src: '/images/projects/hatid/merchant.webp', caption: 'Merchant live orders board' },
        { src: '/images/projects/hatid/admin.webp', caption: 'Admin live map of drivers and orders' },
        { src: '/images/projects/hatid/admin_orders.webp', caption: 'Admin orders' },
        { src: '/images/projects/hatid/admin_fares.webp', caption: 'Fare rules per vehicle' },
        { src: '/images/projects/hatid/admin_wallets.webp', caption: 'Driver wallets and cash-in approvals' },
      ],
      links: [],
    },
    {
      id: 'rideco',
      title: 'RIDECO',
      summary:
        'Last-mile food delivery with insulated, sensor-tracked vaults, built for a 10-vehicle pilot in Davao City. One Laravel API on MySQL serves the staff Command Hub, a Merchant Portal, and three React Native apps for customers, merchants, and riders.',
      details: [
        'Customers sign in with a text-message code, order from an open store, and pay cash on delivery or online with GCash, Maya, a card, online banking, or QR Ph. The order screen shows each step with its time, and a push notice goes out at every step.',
        'Merchants run a live orders board that rings on a new order. They accept it, set a preparation time, and mark it ready. They also manage the menu, opening hours, temporary closures, and stock, and download weekly statements as PDF or CSV.',
        'Riders go online and get offers with the store, distance, and any cash to collect. An offer moves to the next rider after 30 seconds. At pickup the rider scans the vault QR code to seal the food, then takes a proof-of-delivery photo. Earnings show pay per delivery and cash still to hand in.',
        'Each motorcycle has a GPS gateway and temperature tags in its vaults. Traccar decodes the trackers and forwards positions to the API. The Live Map shows every vehicle and vault temperature. Alarms cover heat and humidity breaches, offline devices, and vehicles outside the service area, and staff can send a gateway a status or restart command.',
        'Money is stored as integer centavos on a double-entry ledger that is never edited, and the trial balance must stay at zero. Settlements for merchants and riders are drafted every Monday, approved, and marked paid with the bank reference. Reports export to CSV or Excel, and an audit log records every change. The API follows one OpenAPI contract and runs on AWS.',
      ],
      tags: ['Laravel', 'React', 'React Native', 'MySQL', 'Redis', 'Traccar', 'AWS'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/rideco.webp',
      gallery: [
        { src: '/images/projects/rideco/hub_vaults.webp', caption: 'Vaults with temperature limits per vehicle' },
        { src: '/images/projects/rideco/hub.webp', caption: 'Command Hub dashboard' },
        { src: '/images/projects/rideco/hub_devices.webp', caption: 'GPS gateways and temperature tags' },
        { src: '/images/projects/rideco/hub_orders.webp', caption: 'Orders' },
        { src: '/images/projects/rideco/hub_riders.webp', caption: 'Riders' },
        { src: '/images/projects/rideco/hub_finance.webp', caption: 'Financial dashboard' },
        { src: '/images/projects/rideco/hub_finance_journal.webp', caption: 'Journal and trial balance' },
        { src: '/images/projects/rideco/hub_settlements.webp', caption: 'Weekly settlements' },
        { src: '/images/projects/rideco/hub_settings.webp', caption: 'Pricing, rider pay, dispatch, and geofence settings' },
        { src: '/images/projects/rideco/merchant_menu.webp', caption: 'Merchant Portal menu editor' },
        { src: '/images/projects/rideco/merchant_store.webp', caption: 'Merchant store settings' },
        { src: '/images/projects/rideco/merchant_reports.webp', caption: 'Merchant reports' },
        { src: '/images/projects/rideco/merchant_settlements.webp', caption: 'Merchant settlement statements' },
      ],
      links: [],
    },
    {
      id: 'wny-pos',
      title: 'WNY POS System',
      summary:
        "Point of sale and commerce back office for Why Not Yan's. Counter sales, orders, inventory, customers, and finance share one workspace. A Laravel API and a React and TypeScript web app run on their own MySQL database, and one sign-in covers several companies.",
      details: [
        'The POS manages companies, user accounts, branches, employees, and clock-ins itself. Each company has branches with stores and warehouses, and staff see only their assigned locations. Commissions are approved and marked paid, and staff purchases charged to salary stay open until a manager settles them. Transfers between companies are recorded as a linked sale and purchase.',
        'The terminal opens a shift with a float, sells by search, barcode, or category, and keeps held carts. Payment takes cash, card, bank transfer, QR Ph, GCash, or Maya, with split payments and sales on credit. It keeps selling offline and syncs when the connection returns. Returns and shift close-outs are on the same screen.',
        'The order hub covers POS and online orders: a status workflow with stock reservation, a timeline, bulk actions, split and merge, returns, draft orders, and Excel import and export. Marketplace orders get pick lists and airway bills. The CRM holds profiles, group pricing, dynamic segments, and duplicate merge.',
        'Inventory tracks stock per warehouse with stock cards, transfers, stocktakes, lots, purchase orders, and suppliers. Finance has a cash book, receivables, payables, payment reconciliation, and e-invoices. Each store has a dashboard compared with the previous period, and reports cover sales by store, staff, channel, product, and category.',
        'The interface uses a frosted-glass design in light and dark themes, with a lighter performance mode. Staff can sign in with a passkey or an authenticator code. New orders and stock alerts arrive in real time through Laravel Reverb.',
      ],
      tags: ['Laravel', 'React', 'TypeScript', 'MySQL', 'Tailwind CSS'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/wny-pos.webp',
      gallery: [
        { src: '/images/projects/wny-pos/terminal.webp', caption: 'POS terminal' },
        { src: '/images/projects/wny-pos/payment.webp', caption: 'Payment methods' },
        { src: '/images/projects/wny-pos/overview.webp', caption: 'Store overview' },
        { src: '/images/projects/wny-pos/stores.webp', caption: 'Stores across companies' },
        { src: '/images/projects/wny-pos/orders.webp', caption: 'Order hub' },
        { src: '/images/projects/wny-pos/order_detail.webp', caption: 'Order detail' },
        { src: '/images/projects/wny-pos/products.webp', caption: 'Products and combos' },
        { src: '/images/projects/wny-pos/inventory.webp', caption: 'Multi-warehouse inventory' },
        { src: '/images/projects/wny-pos/customers.webp', caption: 'Customers' },
        { src: '/images/projects/wny-pos/finance.webp', caption: 'Cash book' },
        { src: '/images/projects/wny-pos/analytics.webp', caption: 'Reports' },
      ],
      links: [],
    },
    {
      id: 'elite-erp',
      title: 'GTI',
      summary:
        'Business system for Elite Ace Trading. One Laravel API and one MySQL database serve the web desks and a Flutter app for Android and iOS. This phase covers CRM, sales, inventory, requisitions, people and payroll, projects, and chat. The finance ledger follows.',
      details: [
        'A company has branches and warehouses. People see only the companies they belong to. A sales officer sees only their own pipeline, clients, and invoices. The lead pool stays shared. Salary is limited to the employee, HR, payroll, and authorized finance roles.',
        'CRM is a shared lead pool and a private 15-stage pipeline, with queues, appointments, and daily targets. Booking a lead opens the client and a draft proforma. Sales then takes a signature and records payment. Bookkeeper, Finance Head, and President approve that payment in order. A release order prints only when the invoice is approved, paid in full, and verified.',
        'Inventory counts stock from movements and turns low items into a requisition. Requisitions pass approval, then a voucher and a disbursement. Payroll approval opens a funding request for the net pay. Project stages are owned by departments. Document numbers are never reused.',
        'Chat, the approvals inbox, and email notices are in this phase. Management, finance, and HR use an authenticator at login. The phone covers leads, cash payments, approvals, stock lookup, leave, payslips, and chat.',
      ],
      tags: ['Laravel', 'Livewire', 'Flutter', 'MySQL'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: true,
      image: '/images/projects/elite-erp.webp',
      links: [{ label: 'armoredcarsph.com', href: 'https://armoredcarsph.com' }],
    },
    {
      id: 'renta',
      title: 'RENTA',
      summary:
        'Rental marketplace for the Philippines, starting in Cebu. Renters and owners share one React Native app. Super Admins use a Next.js portal. A Java API and PostgreSQL keep listings, bookings, payments, and the rental record.',
      details: [
        'One account switches between renting and listing. Search covers cameras, cars, motorcycles, properties, equipment, events, and sports, in English or Filipino. A listing can set hourly, daily, weekly, monthly, and package prices, plus a long-term discount. The owner approves a request. The renter then pays with GCash, Maya, or a card.',
        'Payment confirms the booking only after a signed webhook. Both sides accept a rental agreement. At pickup the renter scans the owner\'s handover code. Returns use the same check, with condition photos. A renter can ask for more days and pay the difference. Deposits, claims, and disputes settle after the inspection.',
        'Chat stays on RENTA. Phone numbers, emails, links, and requests to pay outside the app are masked or blocked. Super Admins review those events, identity checks, listing documents, payouts, and support. Owners see commission and net pay. Payouts go to GCash, Maya, or a bank account.',
        'Amounts are Philippine pesos. The phone keeps My Rentals for reading offline and sends queued chat when the connection returns. Super Admins sign in with an authenticator.',
      ],
      tags: ['Java', 'Spring Boot', 'PostgreSQL', 'Next.js', 'React Native'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: true,
      image: '/images/projects/renta.webp',
      links: [{ label: '3-25-58-152.sslip.io', href: 'https://3-25-58-152.sslip.io' }],
    },
    {
      id: 'enrg',
      title: 'ENRG Platform Modernization',
      summary:
        'Membership site for the Executive Networking Referral Group: find a group, find a professional, or start a group. Rebuilt as a Laravel app with a Flutter companion and automated store releases.',
      tags: ['Laravel', 'Livewire', 'Next.js', 'Flutter', 'Firebase'],
      categories: ['web', 'mobile'],
      featured: true,
      inProgress: false,
      image: '/images/projects/enrg.webp',
      links: [{ label: 'new-live.enrg.pro', href: 'https://new-live.enrg.pro' }],
    },
    {
      id: 'enrg-ios',
      title: 'ENRG Connect',
      summary:
        'iOS app for ENRG members to pass and track referrals, open the member directory, and follow mastermind work. Login is limited to active members.',
      tags: ['iOS', 'Referrals', 'Networking'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/enrg-ios.webp',
      links: [{ label: 'App Store', href: 'https://apps.apple.com/app/enrg-connect/id6788059346' }],
    },
    {
      id: 'enrg-android',
      title: 'ENRG Android',
      summary:
        'Android app for ENRG members to pass and track referrals, open the member directory, and follow mastermind work. Login is limited to active members.',
      tags: ['Android', 'Referrals', 'Networking'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/enrg-android.webp',
      links: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=pro.enrg.mobile' }],
    },
    {
      id: 'nsmartrac',
      title: 'nSmarTrac CRM & Field App',
      summary:
        'Field-service CRM for scheduling, estimates, invoices, payments, inventory, and eSign, with GPS tracking. Native iOS and Android apps were later moved to Flutter.',
      tags: ['Laravel', 'iOS', 'Android', 'Flutter', 'Google Maps SDK'],
      categories: ['web', 'mobile'],
      featured: true,
      inProgress: false,
      image: '/images/projects/nsmartrac.webp',
      links: [{ label: 'nsmartrac.com', href: 'https://nsmartrac.com' }],
    },
    {
      id: 'nsmartrac-ios',
      title: 'nSmarTrac iOS',
      summary:
        'iOS field app for the nSmarTrac CRM. Techs collect payments, accept appointments, and write estimates, invoices, and inventory updates on site.',
      tags: ['iOS', 'CRM', 'Field service'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/nsmartrac-ios.webp',
      links: [{ label: 'App Store', href: 'https://apps.apple.com/app/nsmartrac/id1517179104' }],
    },
    {
      id: 'lead-gen',
      title: 'Lead-Gen Automation for ENRG',
      summary:
        'Finds small-business leads by industry, sends outreach, and books calls, with a dashboard inside the admin panel.',
      tags: ['n8n', 'Make.com', 'Notion'],
      categories: ['automation'],
      featured: false,
      inProgress: false,
      image: '/images/projects/lead-gen.webp',
      links: [{ label: 'new-live.enrg.pro', href: 'https://new-live.enrg.pro' }],
    },
    {
      id: 'facelock-authenticator',
      title: 'FaceLock Authenticator',
      summary:
        'iOS app for liveness-based multi-factor authentication on Microsoft Entra ID. A 3D face scan and a push challenge confirm the person is present.',
      tags: ['iOS', 'FaceTec', 'Microsoft Entra ID'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/facelock-authenticator.webp',
      links: [{ label: 'App Store', href: 'https://apps.apple.com/app/facelock-authenticator/id6771837274' }],
    },
    {
      id: 'facelock-authenticator-android',
      title: 'FaceLock Authenticator Android',
      summary:
        'Android app for liveness-based MFA on Microsoft Entra ID. A 3D face scan and a push challenge confirm the person is present.',
      tags: ['Android', 'FaceTec', 'Microsoft Entra ID'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/facelock-authenticator-android.webp',
      links: [
        {
          label: 'Google Play',
          href: 'https://play.google.com/store/apps/details?id=id.facelock.authenticator',
        },
      ],
    },
    {
      id: 'facelock-reader',
      title: 'FaceLock Reader',
      summary:
        'iOS app that scans a FaceLock QR code, on screen or printed, and checks that the credential is genuine and the face matches. Validation works offline.',
      tags: ['iOS', 'QR', 'Biometrics'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/facelock-reader.webp',
      links: [{ label: 'App Store', href: 'https://apps.apple.com/app/facelock-reader/id6757082971' }],
    },
    {
      id: 'facelock-reader-android',
      title: 'FaceLock Reader Android',
      summary:
        'Android app that scans a FaceLock QR code, on screen or printed, and checks that the credential is genuine and the face matches. Validation works offline.',
      tags: ['Android', 'QR', 'Biometrics'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/facelock-reader-android.webp',
      links: [{ label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=id.facelock.reader' }],
    },
    {
      id: 'web2application',
      title: 'Web2Application',
      summary:
        'Turns a mobile-friendly website into Android and iOS apps with native shells, push notifications, and deep links. Work here included a Shopify plugin, maps, and Hebrew/RTL.',
      tags: ['Android', 'iOS', 'Shopify', 'Hebrew/RTL'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      image: '/images/projects/web2application.webp',
      links: [{ label: 'web2application.com', href: 'https://web2application.com/' }],
    },
    {
      id: 'configureterminal',
      title: 'ConfigureTerminal',
      summary:
        'On-demand IT training site for networking professionals, with self-paced Cisco, Linux, Python, and Ansible courses.',
      tags: ['IT Training', 'Cisco', 'Python'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      image: '/images/projects/configureterminal.webp',
      links: [{ label: 'configureterminal.com', href: 'https://www.configureterminal.com/' }],
    },
    {
      id: 'flexbooker',
      title: 'FlexBooker',
      summary:
        'Online appointment scheduling. Customers book on the web or phone, get reminders, pay online, and sync with Google, Microsoft, or Apple calendars.',
      tags: ['Scheduling', 'Payments', 'Calendar'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      image: '/images/projects/flexbooker.webp',
      links: [{ label: 'flexbooker.com', href: 'https://flexbooker.com/' }],
    },
    {
      id: 'dochq',
      title: 'DocHQ',
      summary:
        'Digital physiotherapy for muscle and joint care. Remote chartered physios, motion tracking, prevention plans, and fitness programs.',
      tags: ['Health', 'Physiotherapy', 'Motion tracking'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      image: '/images/projects/dochq.webp',
      links: [{ label: 'dochq.co.uk', href: 'https://dochq.co.uk/' }],
    },
    {
      id: 'cazamio',
      title: 'Apply by Cazamio',
      summary:
        'Android app for New York City agents. Tenants apply, upload documents, and pay for a credit report. The agent downloads a landlord-ready package at no cost.',
      tags: ['Android', 'Rentals', 'NYC'],
      categories: ['mobile'],
      featured: false,
      inProgress: false,
      image: '/images/projects/cazamio.webp',
      links: [
        {
          label: 'Google Play',
          href: 'https://play.google.com/store/apps/details?id=com.cazamio.apply',
        },
        { label: 'applybycazamio.com', href: 'https://applybycazamio.com/' },
      ],
    },
    {
      id: 'cleanwaterstore',
      title: 'cleanwaterstore.com',
      summary:
        'Store for whole-home water treatment: well and city filters, softeners, test kits, and a treatment quiz. Built from scratch over about three years.',
      tags: ['PHP', 'MySQL', 'JavaScript'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      image: '/images/projects/cleanwaterstore.webp',
      links: [{ label: 'cleanwaterstore.com', href: 'https://cleanwaterstore.com' }],
    },
    {
      id: 'buyisrael',
      title: 'buyinisrael.co.il',
      summary:
        'Hebrew marketplace where shoppers buy from verified Israeli stores and get an extra discount at checkout. Built from scratch with a right-to-left interface.',
      tags: ['PHP', 'MySQL', 'JavaScript', 'Hebrew/RTL'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      image: '/images/projects/buyisrael.webp',
      links: [{ label: 'buyinisrael.co.il', href: 'https://buyinisrael.co.il' }],
    },
    {
      id: 'benefact',
      title: 'Benefact Financial',
      summary:
        'Independent insurance brokerage site for individual health, Medicare, life, supplemental, and employer benefits, with online quote forms.',
      tags: ['Insurance', 'Medicare', 'Benefits'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      image: '/images/projects/benefact.webp',
      links: [{ label: 'benefactfinancial.com', href: 'https://www.benefactfinancial.com/' }],
    },
    {
      id: 'school',
      title: 'School Management System',
      summary:
        'School management for a Philippine private K-12 school. Staff, parents, and students use a Laravel and React web app, and parents and teachers also have a Flutter app. Students, grades, attendance, and fees for each school are stored in MongoDB.',
      details: [
        'The seats are super admin, school admin, registrar, teacher, finance, parent, and student. The admin opens a school year and sets grade levels, sections, and subjects. The registrar enrolls learners and records transfers. Teachers mark attendance, enter grades, and message families.',
        'Parents and students open grades, attendance, the class schedule, and the balance still due. Finance sees who still owes and records payments taken at the cashier. Online payment is optional. When it is turned off, families pay at the desk.',
        'Report cards print as DepEd SF9 and SF10. Learner records export for the Learner Information System. The screens are available in English and Filipino.',
        'The phone app uses the same API. A teacher can save attendance with no signal, and the app sends that queue when the connection returns.',
      ],
      tags: ['Laravel', 'Inertia', 'React', 'MongoDB', 'Flutter'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: '/images/projects/school.webp',
      gallery: [
        { src: '/images/projects/school/admin.webp', caption: 'Admin dashboard' },
        { src: '/images/projects/school/students.webp', caption: 'Student list with attendance and balance' },
        { src: '/images/projects/school/timetable.webp', caption: 'Class timetables with clash check' },
        { src: '/images/projects/school/fees.webp', caption: 'Fee balances and fee plan' },
        { src: '/images/projects/school/reportcards.webp', caption: 'Registrar releasing Q2 report cards' },
        { src: '/images/projects/school/attendance.webp', caption: 'Teacher app attendance' },
        { src: '/images/projects/school/grades.webp', caption: 'Teacher app grades' },
        { src: '/images/projects/school/parent.webp', caption: 'Parent app home' },
        { src: '/images/projects/school/parent_pay.webp', caption: 'Parent app amount due' },
      ],
      links: [],
    },
    {
      id: 'clinic',
      title: 'Clinic Patient Records App',
      summary:
        'Patient records for a small clinic with one doctor and one secretary. Both share the roster, the schedule, and billing. Only the doctor opens the clinical chart. The web app is Laravel and Livewire on MongoDB, with a Flutter app for visits away from the desk.',
      details: [
        'The doctor writes the visit on one screen: the SOAP note, the prescription, and the next step. Allergies and current medicines stay pinned above the note. Prescriptions, medical certificates, invoices, and numbered receipts print from the chart. The secretary uploads lab files and does not see diagnoses or visit notes.',
        'Both seats book, move, and cancel appointments. Patients can book online and pay a deposit by GCash, Maya, or bank transfer. The desk matches the payment reference. The secretary runs check-in. The doctor flags recalls, including the next vaccine dose.',
        'Invoices take cash, GCash, Maya, or a bank transfer, recorded by hand. A paid booking deposit is applied to the consultation bill. Revenue stays on the doctor seat. An audit log records who opened a chart, and staff can turn on two-factor sign-in.',
        'Patients sign in to a portal with a code sent by email. They see the summary, prescription, and lab file the doctor chose to share. The SOAP note stays on the clinic side. The phone keeps the last schedule and opened charts for reading offline. A new note waits until the server accepts it.',
      ],
      tags: ['Laravel', 'Livewire', 'MongoDB', 'Flutter'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: 'TODO: /images/projects/clinic.webp',
      links: [],
    },
    {
      id: 'hris',
      title: 'HRIS',
      summary:
        'Human resource system for Philippine employers that run more than one company. It follows an employee from hiring through payroll, separation, and year-end filings. A Python API and MongoDB serve a React admin console and an employee portal.',
      details: [
        'The record covers the org chart, the 201 file, company assets, and documents. Government IDs, bank accounts, and salary history are encrypted. Hiring starts from a manpower request and a public careers page, then an offer and an onboarding checklist.',
        'Timekeeping uses schedules, shifts, and holidays, including a holiday for one city. Staff clock in from the portal, a kiosk, or an imported biometric log. Leave starts from Philippine defaults, and each company can change the entitlement, accrual, and conversion to cash.',
        'Payroll runs weekly, semi-monthly, or monthly. A run computes basic pay, allowances, overtime, night differential, SSS, PhilHealth, Pag-IBIG, withholding tax, loans, and cash advances. The person who computes a run cannot approve it. Year-end work produces BIR Form 2316, the alphalist, 13th-month pay, and a remittance record per agency.',
        'The same approval inbox covers leave, overtime, claims, and payroll. Offboarding runs clearance, an exit interview, and final pay. After the account closes, the portal still serves payslips and Form 2316. Privacy requests follow the Data Privacy Act, and an auditor role is read-only.',
      ],
      tags: ['Python', 'React', 'MongoDB'],
      categories: ['web'],
      featured: false,
      inProgress: false,
      finished: true,
      image: 'TODO: /images/projects/hris.webp',
      links: [],
    },
    {
      id: 'loan-monitoring-system',
      title: 'Loan Monitoring System',
      summary:
        'Lending system for a lending company. Members use a React Native app to see loans, balances, schedules, and payments, and to apply. Staff run applications, release, collections, and reports on a Next.js admin. One Fastify API and PostgreSQL keep the ledger.',
      details: [
        'The seats are member, loan officer, manager, cashier, auditor, and admin. The officer who encodes an application cannot approve it. The person who approves cannot release the loan. A cashier posts payments and prints receipts, and cannot waive a penalty or void a payment.',
        'Money is stored as integer centavos. Disbursements, payments, interest, penalties, fees, waivers, and reversals are written only by the ledger service. The ledger only appends rows. A void writes a reversing entry. A nightly job recomputes balances from the ledger and alerts on a mismatch.',
        'A loan product sets the interest method, rate, term, grace period, penalty, and the order a payment is applied. Each loan keeps the product version from release, so a later edit does not change it. The repayment schedule is created once, at disbursement.',
        'Staff sign in with an authenticator. A member sees only their own loans. The admin covers members and KYC, applications, loan release, payments, overdue accounts, and reports.',
      ],
      tags: ['TypeScript', 'Fastify', 'PostgreSQL', 'Next.js', 'React Native'],
      categories: ['web', 'mobile'],
      featured: false,
      inProgress: false,
      finished: true,
      image: 'TODO: /images/projects/loan-monitoring-system.webp',
      links: [],
    },
  ],
  contact: {
    heading: "Let's build something.",
    subtext:
      'Have a project, a role, or a system that needs fixing? Send a message — I usually reply within one business day.',
    timezone: 'Asia/Manila (UTC+8)',
  },
}

/*
Fill this in when you have permission to publish a quote. Do not invent testimonials.

export interface Testimonial {
  quote: string
  name: string
  role: string
}

export const testimonials: Testimonial[] = [
  { quote: '', name: '', role: '' },
]
*/
