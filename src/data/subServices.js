// Detail pages for individual sub-services, at /services/<category>/<id>.
// Keys are "<category slug>/<sub-service id>" from data/serviceMenu.js.
// Any sub-service listed here gets its own page and the menu links to it;
// the rest link to their section on the category page.
//
// `priceFrom` (optional, e.g. '$3,000') shows a "Starting at" price on the
// project card. Leave it out to show "Custom quote".

export const subServices = {
  'software-development/web-app-development': {
    headline: 'Web apps your customers and team actually enjoy using',
    intro:
      'We design and build web applications from the first wireframe to launch: customer portals, dashboards, SaaS products and internal tools. You get a working staging link to review at every milestone, clean code you own, and support after go-live.',
    offerings: [
      { title: 'SaaS Product Development', desc: 'Multi-tenant SaaS platforms with subscriptions, user roles and an admin panel, ready to sell from day one.', tag: 'SaaS' },
      { title: 'Customer Portals', desc: 'Secure portals where your customers log in to track orders, download documents, pay invoices or book services.', tag: 'Portals' },
      { title: 'Dashboards & Analytics', desc: 'Real-time dashboards that turn your data into clear charts, reports and alerts your team can act on.', tag: 'Data' },
      { title: 'Marketplaces & Booking Platforms', desc: 'Two-sided platforms with listings, search, payments, reviews and messaging between buyers and sellers.', tag: 'Marketplace' },
      { title: 'MVP Development', desc: 'A focused first version of your idea, built fast so you can test with real users and raise or sell sooner.', tag: 'Startups' },
      { title: 'Web App Support & Upgrades', desc: 'Bug fixes, new features, performance tuning and framework upgrades for web apps you already have.', tag: 'Support' },
    ],
    deliverables: ['Product UI and core user flows', 'User accounts, roles and payments', 'Staging link, deployment and handoff docs'],
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Laravel', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'Stripe', 'Vercel'],
    faqs: [
      { q: 'How long does a web app take to build?', a: 'A focused MVP usually takes 4 to 8 weeks. Larger platforms are delivered in milestones, so you can start using core features while the rest is built.' },
      { q: 'Do I own the code?', a: 'Yes. Once the project is paid for, you own the full source code, designs and documentation, and we hand over all accounts and access.' },
      { q: 'Can you take over an app another team started?', a: 'Yes. We review the existing code first, tell you honestly what is worth keeping, and then fix, finish or extend it.' },
      { q: 'What happens after launch?', a: 'Every build includes a post-launch support window. After that you can move to a monthly plan for updates, fixes and new features.' },
    ],
  },

  'software-development/backend-api-development': {
    headline: 'Reliable backends and APIs that everything else depends on',
    intro:
      'We build the server side of your product: APIs, databases, background jobs and integrations. It is designed to stay fast and secure as your users grow, and documented so any developer can work with it.',
    offerings: [
      { title: 'REST & GraphQL APIs', desc: 'Well-structured, versioned APIs that power your web and mobile apps, with clear documentation for your team and partners.', tag: 'APIs' },
      { title: 'Database Design & Optimisation', desc: 'Data models, migrations and query tuning that keep your app fast, even with millions of records.', tag: 'Databases' },
      { title: 'Third-Party Integrations', desc: 'Connect payment gateways, CRMs, ERPs, shipping and messaging tools so your systems share data automatically.', tag: 'Integrations' },
      { title: 'Authentication & Security', desc: 'Secure login, roles and permissions, single sign-on and encryption that protect your users and your data.', tag: 'Security' },
      { title: 'Background Jobs & Automation', desc: 'Scheduled tasks, queues, emails and data syncs that run reliably in the background without slowing your app.', tag: 'Automation' },
      { title: 'Backend Rescue & Scaling', desc: 'We diagnose slow or unstable backends, fix the bottlenecks and prepare them for more traffic.', tag: 'Performance' },
    ],
    deliverables: ['Documented REST or GraphQL API', 'Database schema and migrations', 'Auth, background jobs and error handling'],
    tech: ['Node.js', 'Express', 'NestJS', 'Laravel', 'Python', 'GraphQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker'],
    faqs: [
      { q: 'Can you build an API for our existing app?', a: 'Yes. We can add an API to an existing system, or rebuild a messy one, without breaking the apps that already use it.' },
      { q: 'How do you keep the backend secure?', a: 'We follow security best practices by default: encrypted data, secure authentication, input validation, rate limiting and least-privilege access.' },
      { q: 'Will the API be documented?', a: 'Yes. Every API comes with clear documentation and example requests, so your team or partners can start using it right away.' },
      { q: 'Which integrations can you connect?', a: 'Most tools with an API: Stripe, PayPal, HubSpot, Salesforce, QuickBooks, Shopify, Twilio, Google Workspace and many more.' },
    ],
  },

  'software-development/mobile-app-development': {
    headline: 'iOS and Android apps people keep coming back to',
    intro:
      'We design and build mobile apps for iOS and Android, usually from one shared codebase to save you time and budget. We connect your app to your backend, add push notifications and payments, and handle the App Store and Google Play launch for you.',
    offerings: [
      { title: 'Cross-Platform Apps', desc: 'One codebase for iOS and Android with a native look and feel, so you launch on both stores faster.', tag: 'iOS & Android' },
      { title: 'Customer & Booking Apps', desc: 'Apps for ordering, booking, loyalty and account management that keep your customers engaged.', tag: 'Consumer' },
      { title: 'On-Demand & Delivery Apps', desc: 'Customer, driver and admin apps with live tracking, maps, payments and order management.', tag: 'On-Demand' },
      { title: 'Enterprise & Field Apps', desc: 'Internal apps for field teams, inspections and approvals that work offline and sync when back online.', tag: 'Enterprise' },
      { title: 'AI-Powered Apps', desc: 'Apps with voice, chat, image recognition or recommendations built in, like the AI tutors and scanners in our portfolio.', tag: 'AI' },
      { title: 'App Store Launch & Updates', desc: 'Store listings, review submissions, crash monitoring and regular updates after your app goes live.', tag: 'Launch' },
    ],
    deliverables: ['Cross-platform iOS and Android app', 'Login, push notifications and API integration', 'App Store and Google Play release'],
    tech: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo', 'Firebase', 'Supabase', 'OneSignal', 'Google Maps', 'RevenueCat'],
    faqs: [
      { q: 'Should I build native or cross-platform?', a: 'For most apps, cross-platform (React Native or Flutter) gives you both stores for close to the cost of one. We recommend native only when your app needs deep device features.' },
      { q: 'Do you publish the app to the stores?', a: 'Yes. We prepare your store listings, handle the submission and review process, and fix anything Apple or Google flag.' },
      { q: 'How long does a mobile app take?', a: 'A focused first version usually takes 6 to 10 weeks, depending on features. We share a test build with you every sprint.' },
      { q: 'Can you add features to my existing app?', a: 'Yes. We can take over an existing app, fix issues and keep adding features, whether it was built by us or another team.' },
    ],
  },

  'software-development/custom-software-development': {
    headline: 'Software built around how your business actually works',
    intro:
      'When off-the-shelf tools do not fit, we build software that does. From CRMs and ERPs to industry-specific platforms, we map your workflows first and then build a system that saves your team hours every week.',
    offerings: [
      { title: 'CRM & Sales Systems', desc: 'Custom CRMs that track leads, deals and customers exactly the way your sales process works.', tag: 'Sales' },
      { title: 'ERP & Operations Platforms', desc: 'Inventory, orders, purchasing and finance in one connected system instead of scattered spreadsheets.', tag: 'Operations' },
      { title: 'Healthcare Software', desc: 'Patient management, scheduling and medical supply systems built with privacy and compliance in mind.', tag: 'Healthcare' },
      { title: 'Real Estate & Property Software', desc: 'Property management, leasing, maintenance and investor reporting tools for owners and agencies.', tag: 'PropTech' },
      { title: 'EdTech & Learning Platforms', desc: 'Course platforms, student portals and learning apps with progress tracking and certificates.', tag: 'EdTech' },
      { title: 'Legacy System Modernisation', desc: 'Move old, slow or unsupported software to a modern, secure stack without losing your data.', tag: 'Modernisation' },
    ],
    deliverables: ['Discovery workshop and technical plan', 'Custom application build in milestones', 'Integrations, training and knowledge transfer'],
    tech: ['React', 'Next.js', 'Node.js', 'Laravel', '.NET', 'Python', 'PostgreSQL', 'SQL Server', 'AWS', 'Azure'],
    faqs: [
      { q: 'Why build custom instead of buying software?', a: 'Custom software fits your exact process, removes per-user licence fees and grows with you. We will tell you honestly if an existing tool would serve you better.' },
      { q: 'How do you understand our workflows?', a: 'We start with a discovery workshop with your team, map how work happens today and agree on the system before any code is written.' },
      { q: 'Can it connect to the tools we already use?', a: 'Yes. We integrate with your accounting, email, CRM, payment and other tools so data flows without double entry.' },
      { q: 'Will our team be trained?', a: 'Yes. Every project ends with training sessions and written guides, so your team is confident using the new system.' },
    ],
  },

  'software-development/cloud-devops-services': {
    headline: 'Cloud and DevOps that keep your software fast, safe and online',
    intro:
      'We set up and manage the infrastructure behind your product: cloud hosting, deployment pipelines, monitoring and backups. Releases become routine, downtime becomes rare, and you always know what is running and what it costs.',
    offerings: [
      { title: 'Cloud Setup & Migration', desc: 'Move your apps to AWS, Azure or Google Cloud, or set up a new environment the right way from the start.', tag: 'Cloud' },
      { title: 'CI/CD Pipelines', desc: 'Automated testing and deployments so every release is quick, repeatable and easy to roll back.', tag: 'Automation' },
      { title: 'Staging & Environments', desc: 'Separate development, staging and production environments with safe database changes and protected secrets.', tag: 'Environments' },
      { title: 'Monitoring & Alerts', desc: 'Uptime, performance and error monitoring with alerts that reach the right person before customers notice.', tag: 'Monitoring' },
      { title: 'Backups & Disaster Recovery', desc: 'Automated backups and a tested recovery plan, so a bad day never becomes a lost business.', tag: 'Resilience' },
      { title: 'Cost Optimisation', desc: 'We review your cloud bill, remove waste and right-size your servers to cut costs without losing performance.', tag: 'Savings' },
    ],
    deliverables: ['Cloud architecture and environments', 'CI/CD and release automation', 'Monitoring, alerting and runbooks'],
    tech: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Vercel', 'Cloudflare', 'Grafana'],
    faqs: [
      { q: 'Which cloud provider should we use?', a: 'It depends on your app, team and budget. We compare the options with you and recommend the simplest setup that meets your needs.' },
      { q: 'Will moving to the cloud cause downtime?', a: 'We plan migrations carefully, test everything in staging first and switch over at a quiet time, so downtime is minimal or none.' },
      { q: 'Can you manage our infrastructure monthly?', a: 'Yes. We offer ongoing DevOps support covering monitoring, updates, security patches, backups and on-call help.' },
      { q: 'Can you reduce our cloud costs?', a: 'Usually, yes. Most setups have unused or oversized resources. We audit your account and show you the savings before changing anything.' },
    ],
  },
}

export const getSubService = (categorySlug, id) => subServices[`${categorySlug}/${id}`]
