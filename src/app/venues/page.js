import Link from 'next/link';
import { cities, getVenuesByCity, venues } from '@data/venues';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
import VenueQuiz from '@/components/VenueQuiz';
import { ImageBox } from '@/components/Site';

export const metadata = {
  title: 'Wedding venues',
  description: 'Explore wedding venues by city and enquire with Weddings Vibe for help with your shortlist.',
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
