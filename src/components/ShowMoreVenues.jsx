'use client';
import { useState } from 'react';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';

export default function ShowMoreVenues({ venues }) {
  const [count, setCount] = useState(12);

  return (
    <div>
      <VenueInfiniteGrid venues={venues.slice(0, count)} />
      {count < venues.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setCount((c) => c + 12)}
            className="cursor-pointer rounded-full bg-[#501021] px-8 py-3 font-semibold text-white hover:bg-[#7a1f38]"
          >
            Show more venues ({venues.length - count} left)
          </button>
        </div>
      )}
    </div>
  );
}