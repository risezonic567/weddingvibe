import { DM_Serif_Display, Poppins } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
// import ForceReload from '@/components/ForceReload';
import './globals.css';
import './enhancements.css';
import './responsive.css';
import { Shell } from '@/components/Site';
import { site } from '@/data/site';

const playfair = DM_Serif_Display({
  variable: '--font-playfair', 
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});
const poppins = Poppins({ variable: '--font-poppins', subsets: ['latin'], weight: ['400', '500', '600', '700'] });
export const metadata = { metadataBase: new URL('https://weddingsvibe.com'), title: { default: 'Weddings Vibe | Find your wedding venue and team', template: '%s | Weddings Vibe' }, description: 'Discover beautiful wedding venues and trusted wedding services across India. One enquiry brings your celebration together.', verification: { google: '2y37xBSznfS2CrDa0Rd4Fk5Ggdqyx4wODZQeMil54-c' }, openGraph: { siteName: 'Weddings Vibe', type: 'website', locale: 'en_IN' } };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://weddingsvibe.com/#business',
      name: site.name,
      url: 'https://weddingsvibe.com/',
      logo: 'https://weddingsvibe.com/images/logo.png',
      image: 'https://weddingsvibe.com/images/logo.png',
      description: 'Explore wedding venues across India, compare starting prices and connect with a planning team for a personalised shortlist.',
      telephone: site.phone.replace(/\s+/g, '-'),
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road',
        addressLocality: 'Delhi',
        addressRegion: 'Delhi',
        postalCode: '110045',
        addressCountry: 'IN',
      },
      openingHours: 'Mo-Sa 10:00-19:00',
      areaServed: { '@type': 'Country', name: 'India' },
      sameAs: [site.socials.instagram],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://weddingsvibe.com/#website',
      url: 'https://weddingsvibe.com/',
      name: site.name,
      inLanguage: 'en-IN',
      publisher: { '@id': 'https://weddingsvibe.com/#business' },
    },
  ],
};

export default function RootLayout({ children }) {
    return <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
        <body id="top" suppressHydrationWarning>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
            {/* <ForceReload /> */}
            <Shell>{children}</Shell>
        </body>
        {process.env.NODE_ENV === 'production' && <GoogleAnalytics gaId="G-YCS8T6WYW5" />}
    </html>;
}
