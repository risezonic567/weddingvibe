import Link from 'next/link';
import { cities, getVenuesByCity } from '@data/venues';
import { VenueCardImage } from '@/components/Site';

const venueListings = cities.flatMap((city) => getVenuesByCity(city.slug).slice(0, 3));

export const metadata = {
  title: { absolute: 'Real Weddings: Couple Stories & Photos | Weddings Vibe' },
  description: 'Read real wedding stories and see photos from couples who planned with Weddings Vibe. Get ideas for your venue, decor and celebration, then start planning.',
  alternates: { canonical: 'https://weddingsvibe.com/real-weddings' },
};

export default function RealWeddings() {
  return (
    <section className="sec">
      <div className="wrap">
        <p className="eyebrow">VENUES FOR YOUR CELEBRATION</p>
        <h1 className="h2">Find a place for your wedding.</h1>
        <p className="sub">Explore our venue collection by location, guest capacity and starting price.</p>
        <div className="grid venue-grid">
          {venueListings.slice(0,10).map((venue) => {
            const city = cities.find((item) => item.slug === venue.citySlug);
            return (
              <Link
                className="card venue-card"
                href={`/wedding-venues/${venue.citySlug}/${venue.slug}`}
                key={`${venue.citySlug}-${venue.slug}`}
              >
                <VenueCardImage image={venue.images?.[0]} alt={venue.name} />
                <div className="cardbody">
                  <h2>{venue.name}</h2>
                  <p className="venue-location">{venue.location} · {city?.name}</p>
                  <p>{venue.capacity}</p>
                  <strong>{venue.startingPrice ? `Starting from Rs ${venue.startingPrice} Lakh` : 'Price on request'}</strong>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
