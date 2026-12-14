import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCityBySlug, getVenue, getVenuesByCity, venues } from '@data/venues';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
import VenueEnquiryForm from '@/components/VenueEnquiryForm';
import VenueGallery from '@/components/VenueGallery';
import VenueQuiz from '@/components/VenueQuiz';
import { venueSeoByRoute } from '@data/venueSeo';

const baseUrl = 'https://weddingsvibe.com';

// Build one venue page for every venue in the data file.
export function generateStaticParams() {
  return venues.map((venue) => ({ city: venue.citySlug, venue: venue.slug }));
}

// Use the saved title, description, and first venue image for search and sharing.
export async function generateMetadata({ params }) {
  const { city: citySlug, venue: venueSlug } = await params;
  const venue = getVenue(citySlug, venueSlug);
  if (!venue) return {};

  const seo = venueSeoByRoute[`${citySlug}/${venueSlug}`];
  const city = getCityBySlug(citySlug);
  const cityName = city?.name || citySlug;
  const title = seo?.title || venue.meta?.title || `${venue.name} - 5 Star Wedding Venue in ${cityName}`;
  const description = seo?.description || venue.meta?.description || `Explore ${venue.name}, a 5-star wedding venue in ${cityName}. Enquire with Weddings Vibe for details and availability.`;
  const image = venue.images[0];
  const url = `${baseUrl}/wedding-venues/${citySlug}/${venueSlug}`;
  const canonical = seo?.canonical || url;

  return {
    title: seo ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, images: image ? [image] : [] },
  };
}

export default async function VenueDetailsPage({ params }) {
  const { city: citySlug, venue: venueSlug } = await params;
  const city = getCityBySlug(citySlug);
  const venue = getVenue(citySlug, venueSlug);
  if (!city || !venue) notFound();

  const similarVenues = getVenuesByCity(citySlug).filter((item) => item.slug !== venue.slug);

  return (
    <section className="sec">
      <div className="wrap">
        <p className="crumb">
          <Link href="/">Home</Link> / <Link href="/wedding-venues">Wedding Venues</Link> / <Link href={`/wedding-venues/${city.slug}`}>{city.name}</Link> / {venue.name}
        </p>
        <p><Link className="btn btn-outline" href={`/wedding-venues/${city.slug}`}>← Back to {city.name}</Link></p>
        <VenueGallery images={venue.images} venueName={venue.name} />

        <div className="detail-layout">
          <article>
            <p className="eyebrow">{venue.location}</p>
            <h1 className="h2">{venueSeoByRoute[`${citySlug}/${venueSlug}`]?.h1 || venue.name}</h1>
            <Link className="btn" href="#venue-quiz">Get a quote</Link>
            <p>{venue.capacity}</p>
            <h2>Available spaces</h2>
            <ul className="check-list">
              {venue.spaces.map((space) => <li key={space}>{space}</li>)}
            </ul>
            <div className="sticky-card">
              <h2>Starting price</h2>
              <p>Starting from Rs {venue.startingPrice} Lakh for {venue.startingPriceGuests} guests</p>
              <h3>Includes:</h3>
              <ul className="check-list">
                {venue.priceIncludes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
          <aside>
            <VenueEnquiryForm venue={venue} city={city} />
          </aside>
        </div>

        {similarVenues.length > 0 && (
          <section className="seo-copy">
            <h2>More wedding venues in {city.name}</h2>
            <VenueInfiniteGrid venues={similarVenues} variant="similar" />
          </section>
        )}
        <section className="seo-copy">
          <h2>Not sure about this venue? Tell us what you need and we will suggest similar options.</h2>
          <div id="venue-quiz" className="venue-quiz-anchor">
            <VenueQuiz source={`venue-${venueSlug}`} defaultCity={city.name} />
          </div>
        </section>
      </div>
    </section>
  );
}

