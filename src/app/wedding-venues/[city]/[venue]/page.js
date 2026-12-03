import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCityBySlug, getVenue, getVenuesByCity, venues } from '@data/venues';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
import VenueEnquiryForm from '@/components/VenueEnquiryForm';
import VenueGallery from '@/components/VenueGallery';
import VenueQuiz from '@/components/VenueQuiz';

const baseUrl = 'https://weddingsvibe.com';

const venueSeo = {
  'the-den-corbett': {
    title: 'The Den Corbett Wedding Venue, Corbett | Weddings Vibe',
    description: 'Planning a wedding at The Den Corbett in Jim Corbett? View details and send one enquiry to Weddings Vibe for a free planning call and venue visit help.',
  },
  'golden-tusk': {
    title: 'Golden Tusk Wedding Venue, Jim Corbett | Weddings Vibe',
    description: 'Planning a wedding at Golden Tusk in Jim Corbett? View venue details and send one enquiry to Weddings Vibe for a free planning call and venue visit help.',
  },
  'fateh-garh-by-fateh-collection': {
    title: 'Fateh Garh Wedding Venue in Udaipur | Weddings Vibe',
    description: 'Planning a wedding at Fateh Garh by Fateh Collection in Udaipur? View venue details and send one enquiry for a free planning call and venue visit help.',
  },
  'sarasiruham-resort': {
    title: 'Sarasiruham Resort Weddings, Udaipur | Weddings Vibe',
    description: 'Planning a wedding at Sarasiruham Resort in Udaipur? View details and send one enquiry to Weddings Vibe for a free planning call and venue visit help.',
  },
  'taj-lake-palace-udaipur': {
    title: 'Taj Lake Palace Wedding Venue, Udaipur | Weddings Vibe',
    description: 'Planning a wedding at Taj Lake Palace in Udaipur? View venue details and send one enquiry to Weddings Vibe for a free planning call and venue visit help.',
  },
  'the-leela-palace-udaipur': {
    title: 'The Leela Palace Udaipur Wedding Venue | Weddings Vibe',
    description: 'Planning a wedding at The Leela Palace Udaipur? View venue details and send one enquiry to Weddings Vibe for a free planning call and venue visit help.',
  },
  'rambagh-palace-jaipur': {
    title: 'Rambagh Palace Wedding Venue, Jaipur | Weddings Vibe',
    description: 'Planning a wedding at Rambagh Palace in Jaipur? View venue details and send one enquiry to Weddings Vibe for a free planning call and venue visit help.',
  },
  'itc-grand-goa': {
    title: 'ITC Grand Goa Wedding Venue, South Goa | Weddings Vibe',
    description: 'Planning a wedding at ITC Grand Goa in South Goa? View venue details and send one enquiry to Weddings Vibe for a free planning call and venue visit help.',
  },
};

// Build one venue page for every venue in the data file.
export function generateStaticParams() {
  return venues.map((venue) => ({ city: venue.citySlug, venue: venue.slug }));
}

// Use the saved title, description, and first venue image for search and sharing.
export async function generateMetadata({ params }) {
  const { city: citySlug, venue: venueSlug } = await params;
  const venue = getVenue(citySlug, venueSlug);
  if (!venue) return {};

  const seo = venueSeo[venueSlug];
  const city = getCityBySlug(citySlug);
  const cityName = city?.name || citySlug;
  const title = seo?.title || venue.meta?.title || `${venue.name} - 5 Star Wedding Venue in ${cityName}`;
  const description = seo?.description || venue.meta?.description || `Explore ${venue.name}, a 5-star wedding venue in ${cityName}. Enquire with Weddings Vibe for details and availability.`;
  const image = venue.images[0];
  const url = `${baseUrl}/wedding-venues/${citySlug}/${venueSlug}`;

  return {
    title: seo ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: image ? [image] : [] },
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
          <Link href="/">Home</Link> / <Link href="/venues">Venues</Link> / <Link href={`/venues/${city.slug}`}>{city.name}</Link> / {venue.name}
        </p>
        <p><Link className="btn btn-outline" href={`/venues/${city.slug}`}>← Back to {city.name}</Link></p>
        <VenueGallery images={venue.images} venueName={venue.name} />

        <div className="detail-layout">
          <article>
            <p className="eyebrow">{venue.location}</p>
            <h1 className="h2">{venue.name}</h1>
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

