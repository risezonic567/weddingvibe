import { DM_Serif_Display, Poppins } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';
import './enhancements.css';
import './responsive.css';
import { Shell } from '@/components/Site';
import { site } from '@/data/site';

const playfair = DM_Serif_Display({
  variable: '--font-playfair', // naam wahi rakha, taaki CSS na badalna pade
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});
const poppins = Poppins({ variable: '--font-poppins', subsets: ['latin'], weight: ['400', '500', '600', '700'] });
export const metadata = { metadataBase: new URL('https://weddingsvibe.com'), title: { default: 'Weddings Vibe | Find your wedding venue and team', template: '%s | Weddings Vibe' }, description: 'Discover beautiful wedding venues and trusted wedding services across India. One enquiry brings your celebration together.', verification: { google: '2y37xBSznfS2CrDa0Rd4Fk5Ggdqyx4wODZQeMil54-c' }, openGraph: { siteName: 'Weddings Vibe', type: 'website', locale: 'en_IN' } };

export default function RootLayout({ children }) {
    return <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
        <body id="top" suppressHydrationWarning>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: 'https://weddingsvibe.com', email: site.email, telephone: site.phone, sameAs: Object.values(site.socials) }) }} />
            <Shell>{children}</Shell>
        </body>
        {process.env.NODE_ENV === 'production' && <GoogleAnalytics gaId="G-YCS8T6WYW5" />}
    </html>;
}
