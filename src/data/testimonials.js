// Real client reviews, copied word for word from our public review profiles.
// Used by the home testimonials slider and the /reviews page.
//
// To add one: copy the reviewer's name and text exactly as posted (don't edit
// the wording), and set `source` + `url` so visitors can verify it.
// `partial: true` means only part of the review is quoted here; the card
// shows a "Read full review" link to the original.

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
      'We have just had our website (furnitureguy.co.uk) completely revamped by Squad Tech Solution.',
    partial: true,
    title: 'Innovative website designers',
    name: 'Neil Talboys',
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
    url: 'https://www.trustpilot.com/review/squadtechsol.com',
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
]
