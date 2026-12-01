'use client';

import { Fragment, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import InfiniteScroll from 'react-infinite-scroll-component';

const PAGE_SIZE = 9;

function VenueImage({ venue }) {
  const image = venue.images?.[0];

  return (
    <div className="venue-card-image">
      {image ? (
        <Image src={image} alt={venue.name} fill sizes="(max-width: 700px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
      ) : (
        <span className="venue-card-image-placeholder" aria-label={`${venue.name} photo unavailable`} />
      )}
    </div>
  );
}

function VenueActionCard({ venue, cityName }) {
  const href = `/wedding-venues/${venue.citySlug}/${venue.slug}`;

  return (
    <article className="card venue-card" key={`${venue.citySlug}-${venue.slug}`}>
      <Link className="venue-card-link" href={href} aria-label={`View ${venue.name} in ${cityName}`} />
      <VenueImage venue={venue} />
      <div className="cardbody">
        <h2>{venue.name}</h2>
        <p className="venue-location">{venue.location}</p>
        <p>{venue.capacity}</p>
        <strong>{venue.startingPrice ? `Starting from Rs ${venue.startingPrice} Lakh` : 'Price on request'}</strong>
      </div>
      <div className="venue-card-actions">
        <Link className="btn btn-outline venue-card-details" href={href}>View Details</Link>
        <Link className="btn venue-card-quote" href={`${href}#enquiry`}>Get Quote</Link>
      </div>
    </article>
  );
}

function SimilarVenueCard({ venue }) {
  const href = `/wedding-venues/${venue.citySlug}/${venue.slug}`;

  return (
    <article className="card" key={`${venue.citySlug}-${venue.slug}`}>
      <VenueImage venue={venue} />
      <div className="cardbody">
        <h3>{venue.name}</h3>
        <p>{venue.location} · {venue.capacity}</p>
        <strong>{venue.startingPrice ? `Starting from Rs ${venue.startingPrice} Lakh` : 'Price on request'}</strong>
      </div>
      <Link className="btn" href={href}>View venue</Link>
    </article>
  );
}

function CompactVenueCard({ venue }) {
  const href = `/wedding-venues/${venue.citySlug}/${venue.slug}`;

  return (
    <Link className="card venue-card" href={href}>
      <VenueImage venue={venue} />
      <div className="cardbody">
        <h3>{venue.name}</h3>
        <p className="venue-location">{venue.location} · {venue.capacity}</p>
        <strong>{venue.startingPrice ? `Starting from Rs ${venue.startingPrice} Lakh` : 'Price on request'}</strong>
      </div>
    </Link>
  );
}

export default function VenueInfiniteGrid({ venues, cityName, variant = 'compact', afterFirstSix }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visibleVenues = venues.slice(0, visibleCount);

  const renderVenue = (venue) => {
    if (variant === 'actions') return <VenueActionCard venue={venue} cityName={cityName} key={`${venue.citySlug}-${venue.slug}`} />;
    if (variant === 'similar') return <SimilarVenueCard venue={venue} key={`${venue.citySlug}-${venue.slug}`} />;
    return <CompactVenueCard venue={venue} key={`${venue.citySlug}-${venue.slug}`} />;
  };

  if (venues.length <= 6) {
    return (
      <>
        <div className="grid venue-grid">{venues.map(renderVenue)}</div>
        {afterFirstSix}
      </>
    );
  }

  return (
    <InfiniteScroll
      className="grid venue-grid"
      dataLength={visibleVenues.length}
      next={() => setVisibleCount((count) => Math.min(count + PAGE_SIZE, venues.length))}
      hasMore={visibleCount < venues.length}
      loader={<p className="venue-scroll-status" role="status">Loading more venues…</p>}
      endMessage={<p className="venue-scroll-status">You&apos;ve reached the end of the venues.</p>}
      hasChildren={visibleVenues.length > 0}
      scrollThreshold="300px"
    >
      {visibleVenues.map((venue, index) => (
        <Fragment key={`${venue.citySlug}-${venue.slug}`}>
          {renderVenue(venue)}
          {index === 5 && afterFirstSix ? <div className="col-span-full">{afterFirstSix}</div> : null}
        </Fragment>
      ))}
    </InfiniteScroll>
  );
}
