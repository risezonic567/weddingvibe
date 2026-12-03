import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cities, getCityBySlug, getVenuesByCity } from '@data/venues';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
import VenueQuiz from '@/components/VenueQuiz';

const baseUrl = 'https://weddingsvibe.com';

const citySeo = {
  'jim-corbett': {
    title: 'Wedding Venues in Jim Corbett | Resorts | Weddings Vibe',
    description: 'Explore wedding venues and resorts in Jim Corbett, Uttarakhand. Compare capacity and details, then send one enquiry for a free planning call and shortlist.',
  },
  udaipur: {
    title: 'Wedding Venues in Udaipur | Palaces | Weddings Vibe',
    description: 'Find wedding venues in Udaipur, from lake palaces to resorts. Compare details and send one enquiry to get a free planning call and a venue shortlist today.',
  },
  'delhi-ncr': {
    title: 'Wedding Venues in Delhi NCR | Hotels | Weddings Vibe',
    description: 'Explore wedding venues in Delhi NCR, including luxury hotels. Compare details and send one enquiry for a free planning call and a venue shortlist today.',
  },
  rishikesh: {
    title: 'Wedding Venues in Rishikesh | Resorts | Weddings Vibe',
    description: 'Discover wedding venues and resorts in Rishikesh, Uttarakhand. Compare details and send one enquiry to get a free planning call and a venue shortlist.',
  },
  jaipur: {
    title: 'Wedding Venues in Jaipur | Palaces | Weddings Vibe',
    description: 'Find wedding venues in Jaipur, from heritage palaces to luxury hotels. Compare details and send one enquiry for a free planning call and venue shortlist.',
  },
  uttarakhand: {
    title: 'Wedding Venues in Uttarakhand | Resorts | Weddings Vibe',
    description: 'Explore wedding venues in Uttarakhand, including Mussoorie, Haridwar and Dehradun. Compare details and send one enquiry for a free planning call today.',
  },
  jaisalmer: {
    title: 'Wedding Venues in Jaisalmer | Heritage | Weddings Vibe',
    description: 'Discover wedding venues in Jaisalmer, from fort hotels to desert resorts. Compare details and send one enquiry for a free planning call and shortlist.',
  },
  goa: {
    title: 'Wedding Venues in Goa | Beach Resorts | Weddings Vibe',
    description: 'Explore beach wedding venues and resorts in North and South Goa. Compare details and send one enquiry for a free planning call and a venue shortlist today.',
  },
};

// Build one city page for every city in the venue data file.
export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

// Use the city's saved search title, description, and image.
export async function generateMetadata({ params }) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return {};

  const seo = citySeo[citySlug];
  const title = seo?.title || city.meta?.title || `Wedding Venues in ${city.name} | Weddings Vibe`;
  const description = seo?.description || city.meta?.description || `Explore 5-star wedding venues in ${city.name}. Enquire with Weddings Vibe for help finding a venue for your celebration.`;
  const image = city.image;
  const url = `${baseUrl}/wedding-venues/${city.slug}`;

  return {
    title: seo ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: image ? [image] : [] },
  };
}

export default async function CityVenuesPage({ params }) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const cityVenues = getVenuesByCity(city.slug);

  return (
    <section className="sec">
      <div className="wrap">
        <p className="crumb"><Link href="/">Home</Link> / <Link href="/wedding-venues">Wedding Venues</Link> / {city.name}</p>
        <p><Link href="/wedding-venues" className="btn btn-outline">← Back to all venues</Link></p>
        <p className="eyebrow">WEDDING VENUES IN {city.name.toUpperCase()}</p>
        <h1 className="h2">Wedding venues in {city.name}</h1>
        <p className="sub">
          {cityVenues.length} wedding {cityVenues.length === 1 ? 'venue' : 'venues'} in {city.name}
        </p>
        <p className="sub">{city.intro}</p>

        {cityVenues.length ? (
          <>
            <VenueInfiniteGrid
              venues={cityVenues}
              cityName={city.name}
              variant="actions"
              afterFirstSix={<VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />}
            />
          </>
        ) : (
          <>
            <p className="sub">We are adding venues in this destination. Share your requirement and we will send options within 24 hours.</p>
            <VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />
          </>
        )}

        <div className="city-cta">
          <span>Looking for a smaller budget?</span>{' '}
          <Link className="btn btn-outline" href="/contact">Tell us your budget, we&apos;ll suggest options</Link>
        </div>

        <section className="seo-copy">
          <h2>Questions about wedding venues in {city.name}</h2>
          {city.faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>
        {cityVenues.length > 0 && <VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />}
      </div>
    </section>
  );
}
