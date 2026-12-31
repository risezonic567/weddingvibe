import Link from 'next/link';
import { cities, getVenuesByCity, venues } from '@data/venues';
import { ImageBox } from '@/components/Site';
import VenueQuiz from '@/components/VenueQuiz';
import ShowMoreVenues from '@/components/ShowMoreVenues';
import VenueGuide from '@/components/VenueGuide';

export const metadata = {
  title: { absolute: 'Wedding Venues in India with Prices | Weddings Vibe' },
  description: `Compare ${venues.length} wedding venues across ${cities.length} destinations in India, with listed starting prices and guest capacities where available.`,
  alternates: { canonical: 'https://weddingsvibe.com/wedding-venues' },
};

export default function WeddingVenuesIndexPage() {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="mb-10 rounded-3xl border border-[#eadfcb] bg-white px-6 py-10 text-center shadow-sm md:px-12">
          <p className="eyebrow">FIND YOUR PLACE</p>
          <h1 className="h2">Wedding venues made for your day.</h1>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#6f685e]">
            Looking for wedding venues in India with prices you can actually compare? Pick a city
            below to see venue spaces, guest capacity and starting prices in one place.
          </p>
          <p className="mt-5 inline-block rounded-full bg-[#f8ebe2] px-5 py-2 text-sm font-semibold text-[#501021]">
            {venues.length} venues across {cities.length} destinations
          </p>
        </div>

        <div className="grid venue-grid">
          {cities.map((city) => {
            const venueCount = getVenuesByCity(city.slug).length;
            return (
              <Link className="card city-venue-card" href={`/wedding-venues/${city.slug}`} key={city.slug}>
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
        <ShowMoreVenues venues={venues} />

        <div className="mt-16 rounded-3xl border border-[#eadfcb] bg-[#fffdf8] px-5 py-8 shadow-sm md:px-10">
          <VenueGuide />
        </div>
      </div>
    </section>
  );
}