// Real client reviews, copied word for word from our public review profiles.
// Used by the home testimonials slider and the /reviews page.
//
// To add one: copy the reviewer's name and text exactly as posted (don't edit
// the wording), and set `source` + `url` so visitors can verify it.
// `partial: true` means only part of the review is quoted here; the card
// shows a "Read full review" link to the original. `fullQuote` (optional) is
// the complete text, shown in the on-site review dialog. `photo` (optional)
// is the reviewer's own picture; it takes priority over `logo`.

export const REVIEW_PROFILES = {
  trustpilot: {
    label: 'Trustpilot',
    url: 'https://www.trustpilot.com/review/squadtechsol.com',
    color: '#00B67A',
  },
  facebook: {
    label: 'Facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
    color: '#1877F2',
    summary: '100% recommend (9 reviews)',
  },
}

// Logos of clients who have reviewed us (public/Reviews/), shown on /reviews.
const reviewLogo = (file) => '/Reviews/' + encodeURIComponent(file)
export const reviewerLogos = [
  { name: 'Furniture Guy', logo: reviewLogo('Furniture Guy - Logo Design - 3.png') },
  { name: 'JJ AutoSales', logo: reviewLogo('JJ Auto Sales.jpg') },
  { name: 'Dexsora', logo: reviewLogo('Dexsora.jpg') },
  { name: 'Squad International', logo: reviewLogo('Squad International.jpg') },
  { name: 'Squad Medical Supply', logo: reviewLogo('Squad Medical Supply.jpg') },
  { name: 'S8 Medical', logo: reviewLogo('S8 Medical.jpg') },
  { name: 'Smart Billing', logo: reviewLogo('Smart Billing.jpg') },
  { name: 'Shinkyowa International', logo: reviewLogo('Shink Kyowa International.jpg') },
  { name: 'Reshape Equipment', logo: reviewLogo('Reshape Equipment.jpg') },
  { name: 'Wok Master', logo: reviewLogo('WOK MASTER.jpg') },
]

export const testimonials = [
  {
    quote:
      'We have just had our website (furnitureguy.co.uk) completely revamped by Squad Tech Solution. … I can honestly say that Alex and his team did a terrific job.',
    partial: true,
    // Full review shown in the "Read full review" dialog on the site.
    // TODO(content): replace with Neil's complete review, copied word for word
    // from https://www.trustpilot.com/reviews/6aff5a3bf846e7550b88638e
    // (only the sentences below are confirmed verbatim; "…" marks the gaps).
    fullQuote:
      'We have just had our website (furnitureguy.co.uk) completely revamped by Squad Tech Solution. … I can honestly say that Alex and his team did a terrific job. … If you get the opportunity to work with them, I would thoroughly recommend that you do.',
    title: 'Innovative website designers',
    name: 'Neil Talboys',
    // Neil's own photo. Drop a square image at public/Reviews/Neil Talboys.jpg;
    // until it exists the card falls back to the Furniture Guy logo.
    photo: reviewLogo('Neil Talboys.jpg'),
    logo: reviewLogo('Furniture Guy - Logo Design - 3.png'),
    role: 'Client',
    company: 'Furniture Guy',
    country: 'United Kingdom',
    tag: 'Trustpilot',
    initials: 'NT',
    color: '#e73103',
    service: 'Website Design',
    rating: 5,
    date: 'Nov 2026',
    source: 'trustpilot',
    url: 'https://www.trustpilot.com/reviews/6aff5a3bf846e7550b88638e',
    projectUrl: 'https://www.furnitureguy.co.uk/',
  },
  {
    quote:
      'Squad Tech built our website a while back and completely set up our corporate branding and digital presence. They are real tech entrepreneurs who deliver solid results without any of the typical agency hype. Highly recommend them if you want your business built the right way.',
    name: 'JJ AutoSales',
    logo: reviewLogo('JJ Auto Sales.jpg'),
    role: 'Client',
    company: 'JJ AutoSales',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'JJ',
    color: '#f58e1e',
    service: 'Website & Branding',
    rating: 5,
    date: 'Jul 2026',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote: 'Thanks guys. Helped me a lot to achieve more customer through your social media marketing skills',
    title: 'Thanks guys',
    name: 'Haider Ali',
    logo: reviewLogo('Haider Ali.png'),
    role: 'Client',
    company: 'Social Media Growth',
    country: 'Pakistan',
    tag: 'Trustpilot',
    initials: 'HA',
    color: '#e73103',
    service: 'Social Media Marketing',
    rating: 5,
    date: 'May 2026',
    source: 'trustpilot',
    url: 'https://www.trustpilot.com/review/squadtechsol.com',
  },
  {
    quote:
      'Dexsora is a specialized DME CRM engineered and deployed in the US by the brilliant team at Squad Tech Solution. As their own product, they didn\'t just build our core software architecture; they also established our entire digital presence, corporate branding, and print marketing assets like pamphlets and brochures.',
    name: 'Dexsora',
    logo: reviewLogo('Dexsora.jpg'),
    role: 'Client',
    company: 'Dexsora',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'DX',
    color: '#0f8a6c',
    service: 'CRM Software & Branding',
    rating: 5,
    date: 'Jul 2026',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote:
      'Having their dedicated team support our daily operations made the building phase effortless, and our polished new setup reflects exactly who we are as a company. They are sharp, reliable, and entirely focused on delivering top-tier operational systems. If you need an agency to build your brand the right way, they are an excellent partner.',
    name: 'S8 Medical Equipment',
    logo: reviewLogo('S8 Medical.jpg'),
    role: 'Client',
    company: 'S8 Medical Equipment',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'S8',
    color: '#2e9e4f',
    service: 'Remote Staff & Operations',
    rating: 5,
    date: 'Jul 2026',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote:
      'We chose Squad Tech Solution to overhaul our corporate branding and take charge of our Search Engine Marketing. The inbound traffic and visibility they generated through search campaigns completely shifted our growth track. Beyond the strategy, having a dedicated support team consistently managing our operations has been a massive asset.',
    name: 'Squad Medical Supplies',
    logo: reviewLogo('Squad Medical Supply.jpg'),
    role: 'Client',
    company: 'Squad Medical Supplies',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'SM',
    color: '#1d4f91',
    service: 'Branding & Search Marketing',
    rating: 5,
    date: 'Jul 2026',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote:
      'In the medical manufacturing sector, building credibility online is critical. We partnered with them to completely build our corporate identity and launch our digital footprint from the ground up.',
    name: 'Reshape Equipment',
    logo: reviewLogo('Reshape Equipment.jpg'),
    role: 'Client',
    company: 'Reshape Equipment',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'RE',
    color: '#2e8b57',
    service: 'Corporate Identity & Web',
    rating: 5,
    date: 'Jul 2026',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote:
      'Squad Tech Solution is not a typical marketing agency that relies on flashy promises. We position ourselves as premium digital architects. We are an elite group of creators and technical builders who merge high-end aesthetics with complex development.',
    name: 'Smart Billing',
    logo: reviewLogo('Smart Billing.jpg'),
    role: 'Client',
    company: 'Smart Billing',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'SB',
    color: '#1a73c9',
    service: 'Design & Development',
    rating: 5,
    date: 'Jul 2026',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote:
      'Their team completely transformed our digital presence. They are a growing IT company run by motivated tech entrepreneurs, and they handle everything from high-end design, animation, and web development to full-scale social marketing. They even provided us with dedicated remote staff to keep our daily operations running smoothly. If you want a premier agency that focuses on raw execution rather than empty promises, I highly recommend them.',
    name: 'Squad International',
    logo: reviewLogo('Squad International.jpg'),
    role: 'Client',
    company: 'Squad International',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'SI',
    color: '#333333',
    service: 'Web, Animation & Remote Staff',
    rating: 5,
    date: 'Jul 2026',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote:
      'The customer service is off the charts!! I recommend Squad Tech Solution to anyone who is trying to grow their business!',
    name: 'WOK Master',
    logo: reviewLogo('WOK MASTER.jpg'),
    role: 'Client',
    company: 'WOK Master',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'WM',
    color: '#c62828',
    service: 'Digital Marketing',
    rating: 5,
    date: 'Aug 2023',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
  {
    quote:
      'I highly recommend Squad Tech Solution for their exceptional web development services. Their team of skilled developers and designers delivered outstanding results, paying attention to detail and ensuring a flawless website. Their professionalism, communication, and customer service were exemplary. I was thoroughly impressed by their expertise and the positive reviews from other satisfied clients. Choose Squad Tech Solution for top-notch web development.',
    name: 'Shinkyowa International',
    logo: reviewLogo('Shink Kyowa International.jpg'),
    role: 'Client',
    company: 'Shinkyowa International',
    country: 'Facebook review',
    tag: 'Facebook',
    initials: 'SK',
    color: '#1b2a4a',
    service: 'Web Development',
    rating: 5,
    date: 'Jun 2023',
    source: 'facebook',
    url: 'https://www.facebook.com/squadtechsolution/reviews',
  },
]
