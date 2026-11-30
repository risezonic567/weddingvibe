import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cities, getCityBySlug, getVenuesByCity } from '@data/venues';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';

const baseUrl = 'https://weddingsvibe.com';

// Build one city page for every city in the venue data file.
export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

// Use the city's saved search title, description, and image.
export async function generateMetadata({ params }) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return {};

  const title = city.meta?.title || `Wedding Venues in ${city.name} | Weddings Vibe`;
  const description = city.meta?.description || `Explore 5-star wedding venues in ${city.name}. Enquire with Weddings Vibe for help finding a venue for your celebration.`;
  const image = city.image;
  const url = `${baseUrl}/wedding-venues/${city.slug}`;

  return {
    title,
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
        <p className="eyebrow">WEDDING VENUES IN {city.name.toUpperCase()}</p>
        <h1 className="h2">Wedding venues in {city.name}</h1>
        <p className="sub">
          {cityVenues.length} {cityVenues.length === 1 ? 'venue' : 'venues'}
        </p>
        <p className="sub">{city.intro}</p>

        <VenueInfiniteGrid venues={cityVenues} cityName={city.name} variant="actions" />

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
      </div>
    </section>
  );
}
