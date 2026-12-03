import Link from 'next/link';
import { cities, getVenuesByCity, venues } from '@data/venues';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
import VenueQuiz from '@/components/VenueQuiz';
import { ImageBox } from '@/components/Site';

export const metadata = {
  title: { absolute: 'Browse Wedding Venues in India by City | Weddings Vibe' },
  description: 'Browse wedding venues across 8 cities in India, including Udaipur, Jaipur, Goa and Delhi NCR. Compare venues and get a shortlist from our planning team.',
  alternates: { canonical: 'https://weddingsvibe.com/venues' },
};

export default function VenuesPage() {
  return (
    <section className="sec">
      <div className="wrap">
        <p className="eyebrow">FIND YOUR PLACE</p>
        <h1 className="h2">Wedding venues made for your day.</h1>
        <p className="sub">Choose a city to explore venue spaces, capacity and starting prices.</p>
        <p className="sub">{venues.length} venues across {cities.length} destinations</p>
        <div className="grid venue-grid">
          {cities.map((city) => {
            const venueCount = getVenuesByCity(city.slug).length;
            return (
              <Link className="card city-venue-card" href={`/venues/${city.slug}`} key={city.slug}>
                <ImageBox image={city.image} alt={`Wedding venues in ${city.name}`} />
                <div className="cardbody">
                  <h2>{city.name}</h2>
                  <p>{venueCount} {venueCount === 1 ? 'venue' : 'venues'}</p>
                  <strong>Explore venues</strong>
                </div>
              </Link>
            );
          })}
        </div>
        <VenueQuiz source="venues-page" />
        <VenueInfiniteGrid venues={venues} />
      </div>
    </section>
  );
}
