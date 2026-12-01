import VenueInfiniteGridClient from '@/components/VenueInfiniteGridClient';

export default function VenueInfiniteGrid({ venues, cityName, variant = 'compact', afterFirstSix }) {
  const cards = venues.map(({ slug, citySlug, name, location, capacity, startingPrice, images }) => ({
    slug,
    citySlug,
    name,
    location,
    capacity,
    startingPrice,
    images: images?.slice(0, 1) || [],
  }));

  return <VenueInfiniteGridClient venues={cards} cityName={cityName} variant={variant} afterFirstSix={afterFirstSix} />;
}
