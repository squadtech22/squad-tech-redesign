// Resources mega menu in the navbar, grouped into columns.
import {
  FiStar, FiAward, FiEdit3, FiBriefcase, FiTool, FiLayout, FiPenTool,
  FiHelpCircle, FiTag, FiShield, FiUsers,
} from 'react-icons/fi'

export const resourceGroups = [
  {
    title: 'Highlights',
    color: '#e73103',
    items: [
      { label: 'Reviews', desc: 'Real 5-star reviews from our clients', href: '/reviews#reviews', icon: FiStar },
      { label: 'Success Stories', desc: 'The work behind the results', href: '/reviews#success-stories', icon: FiAward },
    ],
  },
  {
    title: "What's New",
    color: '#f58e1e',
    items: [
      { label: 'Blogs', desc: 'Guides, insights & growth tips', href: '/blogs', icon: FiEdit3 },
      { label: 'Careers', desc: 'Join our fully remote team', href: '/careers', icon: FiBriefcase },
    ],
  },
  {
    title: 'Resources',
    color: '#e73103',
    items: [
      { label: 'Free Tools & Templates', desc: 'Free checklists, frameworks & templates', href: '/resources', icon: FiTool },
      { label: 'Free Themes', desc: 'Browse our theme directory', href: '/themes', icon: FiLayout },
      { label: 'Write For Us', desc: 'Share your expertise as a guest writer', href: '/write-for-us', icon: FiPenTool },
    ],
  },
  {
    title: 'Information',
    color: '#f58e1e',
    items: [
      { label: 'FAQs', desc: 'Answers to common questions', href: '/faq', icon: FiHelpCircle },
      { label: 'Pricing', desc: 'Clear packages, no surprises', href: '/pricing', icon: FiTag },
      { label: 'Our Guarantee', desc: 'See the work before you pay', href: '/guarantee', icon: FiShield },
      { label: 'Partner Program', desc: 'Partner with us, get paid in services', href: '/partners', icon: FiUsers },
    ],
  },
]

export const resourcePaths = [
  '/reviews', '/blogs', '/careers', '/resources', '/themes', '/write-for-us',
  '/writers', '/faq', '/pricing', '/guarantee', '/partners',
]
