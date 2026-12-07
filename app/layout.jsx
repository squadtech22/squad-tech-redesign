import { Analytics } from '@vercel/analytics/react'
import { Poppins } from 'next/font/google'
import Script from 'next/script'
import '../src/index.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const SITE_URL = 'https://squadtechsol.com'

// Brevo Conversations chat widget ID (Brevo → Conversations → Settings → Install).
// Set NEXT_PUBLIC_BREVO_CONVERSATIONS_ID to switch the site from Tawk.to to Brevo.
const BREVO_CONVERSATIONS_ID = process.env.NEXT_PUBLIC_BREVO_CONVERSATIONS_ID

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Squad Tech Solution | Creative Digital Agency',
    template: '%s | Squad Tech Solution',
  },
  description:
    'Squadtech Solution delivers software & app development, marketing, website design, AI optimization, brand development, and dedicated teams.',
  applicationName: 'Squad Tech Solution',
  keywords: [
    'digital agency',
    'software development',
    'mobile app development',
    'digital marketing agency',
    'SEO agency',
    'website design',
    'AI automation',
    'brand development',
    'dedicated development team',
  ],
  authors: [{ name: 'Squad Tech Solution', url: SITE_URL }],
  creator: 'Squad Tech Solution',
  publisher: 'Squad Tech Solution',
  // OG/Twitter images are generated as real PNGs by app/opengraph-image.jsx —
  // never point these at .avif, social crawlers can't render it.
  openGraph: {
    siteName: 'Squad Tech Solution',
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
  },
  twitter: {
    card: 'summary_large_image',
    site: '@squadtechsol',
    creator: '@squadtechsol',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: { icon: '/favicon.ico' },
  // Google Search Console HTML-tag verification. Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  // to the content="..." value Search Console gives you (Settings → Ownership verification → HTML tag).
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
  other: {
    'p:domain_verify': 'd8ddec08aec37ad75d9ff36608286077',
  },
}

export const viewport = {
  themeColor: '#060606',
}

const SOCIAL_PROFILES = [
  'https://www.linkedin.com/company/squadtechsolution',
  'https://www.instagram.com/squadtechsolution',
  'https://www.facebook.com/squadtechsolution',
  'https://www.youtube.com/@SquadTechSolution',
  'https://www.tiktok.com/@squadtechsolution',
  'https://x.com/squadtechsol',
  'https://www.pinterest.com/SquadTechSolution',
  'https://www.behance.net/squadtechsolution',
]

// ProfessionalService is a LocalBusiness subtype — better for local/agency SEO
// than a bare Organization, and it supports address, hours, and area served.
const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: 'Squad Tech Solution',
  alternateName: 'Squadtech Solution',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.avif`,
  image: `${SITE_URL}/opengraph-image`,
  description:
    'Full-service digital agency delivering software & app development, marketing, website design, AI optimization, brand development, and dedicated teams.',
  email: 'inquiry@squadtechsol.com',
  telephone: '+1-850-308-0763',
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '971 US Highway Suite 202N',
    addressLocality: 'Branchburg',
    addressRegion: 'NJ',
    postalCode: '08876',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'Germany' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-850-308-0763',
    email: 'inquiry@squadtechsol.com',
    contactType: 'sales',
    availableLanguage: ['English'],
  },
  sameAs: SOCIAL_PROFILES,
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'Squad Tech Solution',
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en-US',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KKFQK7DB"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
        <Analytics />

        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-KKFQK7DB');`}
        </Script>

        {/* GA4 (G-1CR8BPPT0B) is loaded through the GTM container above —
            don't add gtag.js here too, or page views get counted twice. */}

        {/* Meta Pixel */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '999808529451496');
            fbq('track', 'PageView');`}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=999808529451496&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {/* TrustBox */}
        <Script src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js" strategy="lazyOnload" />

        {/* Live chat: Brevo Conversations when its ID is set, otherwise Tawk.to.
            Only one widget ever loads. */}
        {BREVO_CONVERSATIONS_ID ? (
          <Script id="brevo-chat" strategy="lazyOnload">
            {`
              (function(d, w, c) {
                w.BrevoConversationsID = ${JSON.stringify(BREVO_CONVERSATIONS_ID)};
                w[c] = w[c] || function() {
                  (w[c].q = w[c].q || []).push(arguments);
                };
                var s = d.createElement('script');
                s.async = true;
                s.src = 'https://conversations-widget.brevo.com/brevo-conversations.js';
                if (d.head) d.head.appendChild(s);
              })(document, window, 'BrevoConversations');
            `}
          </Script>
        ) : (
          <Script id="tawk-chat" strategy="lazyOnload">
            {`
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='/tawk_to.js';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `}
          </Script>
        )}
      </body>
    </html>
  )
}
