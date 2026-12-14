import Link from 'next/link';
import { cities, getVenuesByCity, venues } from '@data/venues';
import { ImageBox } from '@/components/Site';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
import VenueQuiz from '@/components/VenueQuiz';

export const metadata = {
  title: { absolute: 'Wedding Venues in India with Prices | Weddings Vibe' },
  description: 'Compare 78 wedding venues across 8 destinations in India, with listed starting prices and guest capacities where available. Explore venues with Weddings Vibe.',
  alternates: { canonical: 'https://weddingsvibe.com/wedding-venues' },
};

const numericCapacities = venues
  .map((venue) => (venue.capacity.match(/[\d,]+/g) || []).map((value) => Number(value.replace(/,/g, ''))))
  .filter((capacity) => capacity.length >= 2);
const minimumCapacity = Math.min(...numericCapacities.map(([minimum]) => minimum));
const maximumCapacity = Math.max(...numericCapacities.map(([, maximum]) => maximum));
const venuesIn100To500Range = numericCapacities.filter(([minimum, maximum]) => minimum <= 500 && maximum >= 100).length;
const venuesStartingAt10Lakh = venues.filter((venue) => venue.startingPrice === 10).length;
const venuesOnRequest = venues.filter((venue) => !venue.startingPrice).length;

const capacityExamples = [
  ['The Den Corbett', 'jim-corbett'],
  ['Taj Corbett Resort & Spa, Uttarakhand', 'jim-corbett'],
  ['Shangri-La New Delhi', 'delhi-ncr'],
  ['Taj Amer', 'jaipur'],
  ['Raas Devigarh', 'udaipur'],
  ['Fateh Garh by Fateh Collection', 'udaipur'],
  ['Novotel Jaipur', 'jaipur'],
  ['Pullman and Novotel Aerocity', 'delhi-ncr'],
  ['Mundota Palace', 'jaipur'],
].map(([name, citySlug]) => venues.find((venue) => venue.name === name && venue.citySlug === citySlug));

const venueExamples = [
  ['Taj Lake Palace, Udaipur', 'udaipur'],
  ['The Oberoi Udaivilas', 'udaipur'],
  ['The Leela Palace Udaipur', 'udaipur'],
  ['Rambagh Palace Jaipur', 'jaipur'],
  ['The Imperial New Delhi', 'delhi-ncr'],
  ['Shangri-La New Delhi', 'delhi-ncr'],
  ['Taj Exotica Resort & Spa', 'goa'],
  ['ITC Grand Goa, a Luxury Collection Resort & Spa', 'goa'],
].map(([name, citySlug]) => venues.find((venue) => venue.name === name && venue.citySlug === citySlug));

export default function WeddingVenuesIndexPage() {
  return (
    <section className="sec">
      <div className="wrap">
        <p className="eyebrow">FIND YOUR PLACE</p>
        <h1 className="h2">Wedding venues made for your day.</h1>
        <p className="sub">
          Looking for wedding venues in India with prices you can actually compare? Pick a city
          below to see venue spaces, guest capacity and starting prices in one place.
        </p>
        <p className="sub">{venues.length} venues across {cities.length} destinations</p>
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
        <VenueInfiniteGrid venues={venues} />

        <article className="seo-copy">
          <h2>Wedding Venues in India With Prices, Capacity and Details in One Place</h2>
          <p>
            Choosing a wedding venue usually means opening a dozen tabs and still not knowing what
            anything costs. Listings here show each venue&apos;s location and starting price, with
            guest capacity shown where it is available, so you can compare before you pick up the
            phone.
          </p>
          <p>
            Right now there are {venues.length} venues across {cities.length} destinations. The
            numeric capacity ranges run from {minimumCapacity.toLocaleString('en-IN')} to{' '}
            {maximumCapacity.toLocaleString('en-IN')} guests. One venue currently asks you to
            contact it for capacity.
          </p>

          <h2>How Wedding Venue Prices Work</h2>
          <p>
            A starting price is a starting point. Current listings show Rs 10 lakh for{' '}
            {venuesStartingAt10Lakh} venues{venuesOnRequest > 0 ? `, with ${venuesOnRequest} marked price on request` : ''}.
            The final cost can depend on the number of guests, your dates, how many rooms you need
            and what the venue includes. Some places bundle catering and decor rules into the
            rental, while others let you bring your own vendors. Two venues with the same headline
            number can end up very different once you read the fine print.
          </p>
          <p>
            Before you decide, we check what&apos;s included and what costs extra, so there are no
            surprises later.
          </p>

          <h2>Wedding Venues Across Destinations</h2>
          <p>
            The venue listings include names such as{' '}
            {venueExamples.filter(Boolean).map((venue, index, list) => (
              <span key={venue.slug}>
                {index > 0 && (index === list.length - 1 ? ' and ' : ', ')}
                {venue.name}
              </span>
            ))}
            . Check each listing for its location, available spaces, capacity and starting price.
          </p>
          <p>
            Hotels and resorts may have rules about vendors, timings and decor. Ask about these
            details early, since they can affect the plans for your celebration.
          </p>

          <h2>Choosing a Wedding Venue for Your Budget</h2>
          <p>
            Compare the listed starting prices with your guest count, dates, room requirements and
            the inclusions that matter to you. Tell us the budget you have in mind and we can
            suggest venues to consider.
          </p>
          <p>
            Not sure where to begin? Use the &quot;Find the perfect venue for your budget&quot;
            option on this page. Answer four quick questions and we&apos;ll suggest options.
          </p>

          <h2>Wedding Venues for 100 to 500 Guests</h2>
          <p>
            {venuesIn100To500Range} of the {venues.length} venue records have a listed capacity
            range that overlaps 100 to 500 guests. For example:
          </p>
          <ul>
            {capacityExamples.slice(0, 8).filter(Boolean).map((venue) => (
              <li key={`${venue.citySlug}-${venue.slug}`}>
                {venue.name}: {venue.capacity}
              </li>
            ))}
            <li>
              {capacityExamples[8]?.name}: {capacityExamples[8]?.capacity}
            </li>
          </ul>
          <p>
            Check the capacity against your guest list, including relatives who might attend. It
            can help you choose a venue that fits your plans.
          </p>

          <h2>Things to Check Before You Choose a Venue</h2>
          <ul>
            <li>How will your guests travel, and how long will it take them to get there?</li>
            <li>Does the venue have enough rooms for out-of-town family?</li>
            <li>Is there an indoor option if it rains?</li>
            <li>Are outside caterers, decorators and DJs allowed?</li>
            <li>What are the music and end-time rules?</li>
          </ul>

          <h2>Explore Wedding Venues by City</h2>
          <p>
            Browse the destinations and their venue listings:{' '}
            {cities.map((city, index) => (
              <span key={city.slug}>
                {index > 0 && (index === cities.length - 1 ? ' and ' : ', ')}
                <Link href={`/wedding-venues/${city.slug}`}>{city.name}</Link>
              </span>
            ))}
            .
          </p>

          <h2>Need Help Choosing?</h2>
          <p>
            If you&apos;d like a second opinion, our team can listen to what you want and shortlist
            venues that fit your guest count, budget and style. Read more about{' '}
            <Link href="/about">how we work</Link>.
          </p>
          <p>
            <Link className="btn" href="/contact">Find My Venue</Link>
          </p>

          <h2>Frequently Asked Questions</h2>
          <details className="faq-item">
            <summary>How much do wedding venues in India cost?</summary>
            <p>
              Current listings show Rs 10 lakh for {venuesStartingAt10Lakh} venues
              {venuesOnRequest > 0 ? `, and ${venuesOnRequest} marked price on request` : ''}. The
              final cost can depend on guest count, dates, rooms and inclusions.
            </p>
          </details>
          <details className="faq-item">
            <summary>What guest capacity do these venues cover?</summary>
            <p>
              Numeric capacity ranges currently run from {minimumCapacity.toLocaleString('en-IN')}{' '}
              to {maximumCapacity.toLocaleString('en-IN')} guests. One venue asks you to contact
              it for capacity.
            </p>
          </details>
          <details className="faq-item">
            <summary>Which destinations do you cover?</summary>
            <p>
              {cities.map((city, index) => (
                <span key={city.slug}>
                  {index > 0 && (index === cities.length - 1 ? ' and ' : ', ')}
                  {city.name}
                </span>
              ))}
              .
            </p>
          </details>
          <details className="faq-item">
            <summary>Can you help if I only have a rough budget?</summary>
            <p>Yes. Tell us your budget and guest count, and we&apos;ll suggest venues that fit.</p>
          </details>
        </article>
      </div>
    </section>
  );
}
