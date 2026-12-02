// Service categories: used by the navbar mega menu, the home "Six Breakthrough
// Services" section, the /services page and the category pages at
// /services/<slug>. Each sub-service links to its section on the category page
// (/services/<slug>#<id>).
//
// `related` is the original service in data/services.js the category builds on:
// its process steps, pricing landing page (/lp/<related>) and the service name
// pre-filled on the /start form come from there.
import { FiCode, FiTrendingUp, FiMonitor, FiCpu, FiFeather, FiUsers } from 'react-icons/fi'
import { subServices } from './subServices'

const categories = [
  {
    title: 'Software Development',
    slug: 'software-development',
    related: 'custom-software-mobile-app-development',
    icon: FiCode,
    accentColor: '#e73103',
    description: 'Web, mobile and custom software built to connect your systems and scale with you.',
    tagline: 'Software that runs your business, not the other way around.',    intro:
      'From customer-facing web apps to the APIs and cloud infrastructure behind them, we design, build and maintain software around how your business actually works. You get working milestones to review along the way, clean documented code, and a team that stays on after launch.',
    items: [
      {
        id: 'web-app-development',
        label: 'Web App Development',
        desc: 'Fast, secure web applications, from customer portals and dashboards to full SaaS products.',
        points: ['React & Next.js front ends', 'User accounts, roles & payments', 'Responsive on every device'],
      },
      {
        id: 'backend-api-development',
        label: 'Backend & API Development',
        desc: 'Reliable backends and APIs that connect your apps, data and third-party tools.',
        points: ['REST & GraphQL APIs', 'Database design & migrations', 'Third-party integrations'],
      },
      {
        id: 'mobile-app-development',
        label: 'Mobile App Development',
        desc: 'iOS and Android apps your customers enjoy using, built from one shared codebase where it makes sense.',
        points: ['iOS & Android apps', 'Push notifications & offline mode', 'App Store & Play Store launch'],
      },
      {
        id: 'custom-software-development',
        label: 'Custom Software Development',
        desc: 'Internal tools and business systems built around your workflows instead of forcing you into off-the-shelf software.',
        points: ['CRMs, ERPs & internal tools', 'Workflow & process automation', 'Legacy system modernisation'],
      },
      {
        id: 'cloud-devops-services',
        label: 'Cloud & DevOps Services',
        desc: 'Cloud setup, deployment pipelines and monitoring that keep your software fast, secure and online.',
        points: ['AWS, Azure & Google Cloud', 'CI/CD pipelines', 'Monitoring, backups & scaling'],
      },
    ],
  },
  {
    title: 'Marketing',
    slug: 'marketing',
    related: 'seo-ppc',
    icon: FiTrendingUp,
    accentColor: '#f58e1e',
    description: 'Lead generation, SEO, ads and content that turn attention into revenue.',
    tagline: 'Marketing that fills your pipeline, not just your feed.',
    intro:
      'We run your growth as one connected system: search, paid ads, funnels, social media and content all working toward the same goal. Every channel is tracked back to leads and revenue, and you get clear reports on what is working and what we are changing.',
    items: [
      {
        id: 'lead-generation',
        label: 'Lead Generation',
        desc: 'Campaigns built to bring qualified prospects to your sales team every week.',
        points: ['Targeted outreach campaigns', 'Lead magnets & offers', 'CRM handoff & tracking'],
      },
      {
        id: 'seo',
        label: 'SEO',
        desc: 'Technical, on-page and content SEO that gets you found for the searches your buyers make.',
        points: ['Technical SEO audits', 'Keyword & content strategy', 'Local SEO & link building'],
      },
      {
        id: 'funnel-creation',
        label: 'Funnel Creation',
        desc: 'Landing pages, email sequences and offers that turn visitors into leads and customers.',
        points: ['High-converting landing pages', 'Email & SMS nurture sequences', 'A/B testing & optimisation'],
      },
      {
        id: 'ad-management',
        label: 'Ad Management',
        desc: 'Paid campaigns on Google, Meta, TikTok and LinkedIn, managed for return on ad spend.',
        points: ['Google & Bing search ads', 'Meta, TikTok & LinkedIn ads', 'Conversion tracking & reporting'],
      },
      {
        id: 'social-media-management',
        label: 'Social Media Management',
        desc: 'Day-to-day management of your social channels, from planning to posting to community replies.',
        points: ['Monthly content calendars', 'Posting & scheduling', 'Community & DM management'],
      },
      {
        id: 'content-creation',
        label: 'Content Creation',
        desc: 'Posts, graphics, blogs and copy that sound like your brand and give people a reason to act.',
        points: ['Social posts & carousels', 'Blog articles & website copy', 'Ad creatives & scripts'],
      },
      {
        id: 'video-editing',
        label: 'Video Editing',
        desc: 'Scroll-stopping short-form and long-form video edited for every platform.',
        points: ['Reels, TikToks & Shorts', 'YouTube & long-form edits', 'Captions, motion graphics & sound'],
      },
    ],
  },
  {
    title: 'Website Design',
    slug: 'website-design',
    related: 'web-development',
    icon: FiMonitor,
    accentColor: '#e73103',
    description: 'Fast, conversion-focused websites, with your homepage concept designed free.',
    tagline: 'Websites designed to win customers, with your homepage concept free.',
    intro:
      'We design and build custom websites with speed, conversions and your brand at the core. We design your homepage concept before any payment is needed, so you see exactly what you are getting. If you do not love it, you walk away at no cost.',
    items: [
      {
        id: 'landing-page',
        label: 'Landing Page',
        desc: 'Focused single pages built to convert ad and campaign traffic into leads or sales.',
        points: ['Conversion-focused layout', 'Fast load times', 'Forms, tracking & A/B tests'],
      },
      {
        id: 'animated-sites',
        label: 'Animated Sites',
        desc: 'Memorable websites with smooth motion and interactions that make your brand stand out.',
        points: ['Scroll & hover animations', 'Interactive sections', 'Smooth on mobile too'],
      },
      {
        id: 'custom-sites',
        label: 'Custom Sites',
        desc: 'Fully custom multi-page websites designed around your brand, with no templates.',
        points: ['Custom design in Figma', 'Easy-to-edit CMS', 'SEO-ready from launch'],
      },
      {
        id: 'e-commerce-stores',
        label: 'E-commerce Stores',
        desc: 'Online stores that are easy to shop and easy for you to manage.',
        points: ['Shopify & WooCommerce', 'Payments, shipping & tax setup', 'Product & checkout optimisation'],
      },
    ],
  },
  {
    title: 'AI Optimization',
    slug: 'ai-optimization',
    related: 'ai-development-workflow-automation',
    icon: FiCpu,
    accentColor: '#f58e1e',
    description: 'AI agents and automations that save hours, plus visibility in AI-powered search.',
    tagline: 'Put AI to work in your business and get found in AI search.',
    intro:
      'We help you use AI where it pays off: agents that handle conversations, automations that remove repetitive work, AI-assisted lead generation, and optimisation so your brand shows up in AI answers from ChatGPT, Google AI Overviews and Perplexity.',
    items: [
      {
        id: 'ai-agents',
        label: 'AI Agents',
        desc: 'AI assistants that answer customers, qualify leads and support your team, trained on your business.',
        points: ['Website & WhatsApp chat agents', 'Trained on your knowledge base', 'Human handoff when needed'],
      },
      {
        id: 'automations',
        label: 'Automations',
        desc: 'Connected workflows that remove repetitive admin and keep your tools in sync.',
        points: ['CRM, email & sheet automations', 'Document processing', 'Zapier, Make & n8n workflows'],
      },
      {
        id: 'ai-lead-generation',
        label: 'Lead Generation',
        desc: 'AI-assisted prospecting that finds, researches and reaches the right buyers at scale.',
        points: ['AI prospect research', 'Personalised outreach at scale', 'Automatic lead scoring'],
      },
      {
        id: 'aeo',
        label: 'AEO',
        desc: 'Answer Engine Optimisation: structure your content so assistants and search features quote your answers.',
        points: ['Question-focused content', 'Schema & structured data', 'Featured snippet targeting'],
      },
      {
        id: 'geo',
        label: 'GEO',
        desc: 'Generative Engine Optimisation: get your brand mentioned and recommended in AI-generated answers.',
        points: ['AI search visibility audit', 'Brand mention strategy', 'Content built for AI citations'],
      },
    ],
  },
  {
    title: 'Brand Development',
    slug: 'brand-development',
    related: 'brand-identity',
    icon: FiFeather,
    accentColor: '#e73103',
    description: 'Identities, logos and visual systems that make your business memorable.',
    tagline: 'A brand people remember and trust.',
    intro:
      'We build brand identities with strategic intent, from the logo and colours to the guidelines your team uses every day. Whether you are launching something new or refreshing what you have, you get a consistent, premium look across every touchpoint.',
    items: [
      {
        id: 'brand-identities',
        label: 'Brand Identities',
        desc: 'Complete visual identity systems with logo, colour, type and guidelines that scale with you.',
        points: ['Brand strategy & positioning', 'Colour & typography system', 'Brand guidelines document'],
      },
      {
        id: 'logo-design',
        label: 'Logo Design',
        desc: 'Distinctive logos designed to work everywhere, from favicon to billboard.',
        points: ['Multiple concept directions', 'Primary & secondary marks', 'All source & export files'],
      },
      {
        id: 'graphic-design',
        label: 'Graphic Design',
        desc: 'On-brand designs for marketing, print and digital, delivered fast.',
        points: ['Social & ad graphics', 'Brochures, decks & print', 'Packaging & merchandise'],
      },
      {
        id: 'rebranding',
        label: 'Rebranding',
        desc: 'A refreshed or fully new identity that fits where your business is going.',
        points: ['Brand audit & research', 'Refreshed visual identity', 'Rollout plan across channels'],
      },
    ],
  },
  {
    title: 'Dedicated Team',
    slug: 'dedicated-team',
    related: 'dedicated-remote-staff',
    icon: FiUsers,
    accentColor: '#f58e1e',
    description: 'Pre-vetted remote developers, marketers, designers and assistants on your team.',
    tagline: 'Add skilled remote people to your team without the hiring overhead.',
    intro:
      'Skip the long hiring cycle. Our pre-vetted developers, marketers, designers and virtual assistants work inside your tools and join your meetings like full-time colleagues. Every placement starts with a two-week trial, and we swap people quickly if the fit is not right.',
    items: [
      {
        id: 'graphics-designer',
        label: 'Graphics Designer',
        desc: 'A dedicated designer for your social posts, ads, print and brand assets, delivered on your schedule.',
        points: ['Social, ad & print design', 'Follows your brand guidelines', 'Adobe & Figma workflows'],
      },
      {
        id: 'social-media-manager',
        label: 'Social Media Manager',
        desc: 'Plans, publishes and grows your social channels so your brand stays active every day.',
        points: ['Content calendar & posting', 'Comments & DM replies', 'Monthly growth reports'],
      },
      {
        id: 'full-stack-developer',
        label: 'Full-stack Developer',
        desc: 'Builds front end and back end features end to end, working directly in your codebase.',
        points: ['React, Node, Laravel & more', 'Joins your standups & sprints', 'Full-time or part-time'],
      },
      {
        id: 'marketing-manager',
        label: 'Marketing Manager',
        desc: 'Owns your marketing plan, coordinates channels and keeps campaigns on track and on budget.',
        points: ['Strategy & campaign planning', 'Channel & budget management', 'KPI tracking & reporting'],
      },
      {
        id: 'video-editor',
        label: 'Video Editor',
        desc: 'Edits reels, ads, YouTube videos and brand films that keep viewers watching.',
        points: ['Short-form reels & ads', 'Long-form YouTube edits', 'Motion graphics & captions'],
      },
      {
        id: 'media-buyer',
        label: 'Media Buyer (Paid Ads)',
        desc: 'Runs and optimises your paid campaigns on Meta, Google, TikTok and more for the best return.',
        points: ['Meta, Google & TikTok ads', 'Audience & budget optimisation', 'ROAS-focused reporting'],
      },
      {
        id: 'software-engineer',
        label: 'Software Engineer',
        desc: 'Experienced engineers who design, build and maintain reliable software for your product.',
        points: ['Senior & mid-level engineers', 'Clean, tested, documented code', 'Works in your stack & tools'],
      },
      {
        id: 'human-resource',
        label: 'Human Resource',
        desc: 'Remote HR support for onboarding, policies, records and the day-to-day needs of your people.',
        points: ['Onboarding & offboarding', 'HR policies & records', 'Employee support'],
      },
      {
        id: 'recruiter',
        label: 'Recruiter',
        desc: 'Sources, screens and shortlists candidates so you only interview the right people.',
        points: ['Sourcing & job posting', 'Screening & shortlisting', 'Interview scheduling'],
      },
      {
        id: 'performance-marketer',
        label: 'Performance Marketer',
        desc: 'Focused on measurable growth: leads, sales and lower cost per acquisition across every channel.',
        points: ['Funnel & conversion optimisation', 'A/B testing', 'CPA & ROI tracking'],
      },
      {
        id: 'community-manager',
        label: 'Community Manager',
        desc: 'Builds and looks after your online community, keeping members engaged and loyal.',
        points: ['Groups, Discord & forums', 'Engagement & moderation', 'Community events & feedback'],
      },
      {
        id: 'project-manager',
        label: 'Project Manager',
        desc: 'Keeps your projects on time and on budget, with clear plans and regular updates.',
        points: ['Planning & timelines', 'Team coordination', 'Weekly status reports'],
      },
      {
        id: 'ui-ux-designer',
        label: 'UI/UX Designer',
        desc: 'Designs clear, easy-to-use interfaces for your website, web app or mobile app.',
        points: ['User research & wireframes', 'High-fidelity Figma designs', 'Prototypes & design systems'],
      },
      {
        id: 'illustrator-sketch-artist',
        label: 'Illustrator / Sketch Artist',
        desc: 'Custom illustrations, sketches and artwork that give your brand a unique look.',
        points: ['Digital & hand-drawn art', 'Characters & mascots', 'Book, packaging & web art'],
      },
      {
        id: 'content-writer',
        label: 'Content Writer',
        desc: 'Writes blogs, website copy, social captions and emails in your brand voice.',
        points: ['SEO blogs & articles', 'Website & ad copy', 'Emails & social captions'],
      },
      {
        id: 'devops-engineer',
        label: 'DevOps Engineer',
        desc: 'Sets up and runs your cloud, deployments and monitoring so releases are fast and safe.',
        points: ['CI/CD pipelines', 'AWS, Azure & GCP', 'Monitoring & uptime'],
      },
      {
        id: 'performance-engineer',
        label: 'Performance Engineer',
        desc: 'Finds and fixes what slows your app down, and makes sure it holds up under heavy traffic.',
        points: ['Load & stress testing', 'Speed & query optimisation', 'Scalability planning'],
      },
      {
        id: 'virtual-assistants',
        label: 'Virtual Assistants',
        desc: 'Reliable assistants for admin, scheduling, customer support and everyday operations.',
        points: ['Admin & inbox management', 'Customer support', 'Scheduling & data entry'],
      },
    ],
  },
]

// Sub-services with a detail page (data/subServices.js) link to it;
// the rest link to their section on the category page.
export const serviceMenu = categories.map((cat) => ({
  ...cat,
  href: `/services/${cat.slug}`,
  items: cat.items.map((item) => {
    const hasPage = Boolean(subServices[`${cat.slug}/${item.id}`])
    return {
      ...item,
      hasPage,
      href: hasPage ? `/services/${cat.slug}/${item.id}` : `/services/${cat.slug}#${item.id}`,
    }
  }),
}))

export const getCategory = (slug) => serviceMenu.find((c) => c.slug === slug)
