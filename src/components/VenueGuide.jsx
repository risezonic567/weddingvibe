import Link from 'next/link';
import { cities, venues } from '@data/venues';

const ranges = venues
  .map((venue) => {
    const [min, max] = (venue.capacity.match(/[\d,]+/g) || []).map((n) => Number(n.replace(/,/g, '')));
    return { venue, min, max };
  })
  .filter((r) => r.max);
const lowest = Math.min(...ranges.map((r) => r.min));
const highest = Math.max(...ranges.map((r) => r.max));
const fits = ranges.filter((r) => r.min <= 500 && r.max >= 100);
const examples = fits.filter((r) => r.max <= 700).slice(0, 8);
const atTenLakh = venues.filter((v) => v.startingPrice === 10).length;
const onRequest = venues.filter((v) => !v.startingPrice).length;

const featured = [
  'Taj Lake Palace, Udaipur', 'The Oberoi Udaivilas', 'The Leela Palace Udaipur', 'Rambagh Palace Jaipur',
  'The Imperial New Delhi', 'Shangri-La New Delhi', 'Taj Exotica Resort & Spa',
  'ITC Grand Goa, a Luxury Collection Resort & Spa',
].filter((name) => venues.some((v) => v.name === name));

const checks = [
  'How will your guests travel, and how long will it take them?',
  'Are there enough rooms for out-of-town family?',
  'Is there an indoor option if it rains?',
  'Are outside caterers, decorators and DJs allowed?',
  'What are the music and end-time rules?',
  'Are there rules about vendors, timings or decor?',
];

const faqs = [
  ['How much do wedding venues in India cost?', `Current listings show Rs 10 lakh for ${atTenLakh} venues${onRequest ? `, and ${onRequest} marked price on request` : ''}. The final cost depends on guest count, dates, rooms and inclusions.`],
  ['What guest capacity do these venues cover?', `Listed capacities run from ${lowest.toLocaleString('en-IN')} to ${highest.toLocaleString('en-IN')} guests. Where none is shown, contact us to check.`],
  ['Which destinations do you cover?', `${cities.map((c) => c.name).join(', ')}.`],
  ['Can you help if I only have a rough budget?', 'Yes. Tell us your budget and guest count, and we’ll suggest venues that fit.'],
];

const h2 = 'mb-3 font-[family-name:var(--font-playfair)] text-2xl text-[#501021] md:text-3xl';
const chip = 'rounded-full border border-[#e3d3b4] bg-white px-4 py-2 text-sm';
const block = 'border-t border-[#eadfcb] py-10';

export default function VenueGuide() {
  return (
    <article className="text-[#4a433b] leading-7">
      <header className="max-w-3xl pb-10">
        <h2 className={h2}>Wedding venues in India with prices, capacity and details in one place</h2>
        <p>
          Choosing a venue usually means opening a dozen tabs and still not knowing what anything
          costs. Compare each venue’s location, starting price and listed capacity before you pick up
          the phone.
        </p>
      </header>

      <dl className="mb-10 grid gap-3 sm:grid-cols-3">
        {[
          [venues.length, 'venues listed'],
          [cities.length, 'destinations'],
          [`${lowest.toLocaleString('en-IN')} to ${highest.toLocaleString('en-IN')}`, 'guest capacity range'],
        ].map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse rounded-xl bg-[#501021] p-5 text-center text-[#fffaf4]">
            <dt className="text-sm">{label}</dt>
            <dd className="m-0 font-[family-name:var(--font-playfair)] text-3xl text-[#e8c98a]">{value}</dd>
          </div>
        ))}
      </dl>

      <section className={`${block} grid gap-6 md:grid-cols-2`}>
        <div>
          <h2 className={h2}>How wedding venue prices work</h2>
          <p>
            A starting price is only a starting point. The final cost depends on guests, dates, rooms
            and inclusions. Some places bundle catering and decor, while others let you bring your
            own vendors. We check what’s included and what costs extra, so there are no surprises.
          </p>
        </div>
        <div>
          <h2 className={h2}>Choosing for your budget</h2>
          <p>
            Compare starting prices with your guest count and room needs. Not sure where to begin?
            Use “Find the perfect venue for your budget” on this page and answer four quick
            questions.
          </p>
        </div>
      </section>

      <section className={block}>
        <h2 className={h2}>Wedding venues for 100 to 500 guests</h2>
        <p className="mb-5">
          {fits.length} of {venues.length} venues have a capacity range that overlaps 100 to 500
          guests. For example:
        </p>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {examples.map(({ venue }) => (
            <li key={`${venue.citySlug}-${venue.slug}`} className="flex items-center justify-between gap-4 rounded-lg border border-[#eadfcb] bg-white px-4 py-3">
              <span className="font-medium text-[#1f1b16]">{venue.name}</span>
              <span className="shrink-0 text-sm text-[#9a7428]">{venue.capacity}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={block}>
        <h2 className={h2}>Things to check before you choose</h2>
        <ul className="m-0 grid list-none gap-x-8 gap-y-3 p-0 md:grid-cols-2">
          {checks.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-[#9a7428]">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className={block}>
        <h2 className={h2}>Explore venues by city</h2>
        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <Link key={city.slug} href={`/wedding-venues/${city.slug}`} className={`${chip} hover:border-[#501021] hover:bg-[#501021] hover:text-white`}>
              {city.name}
            </Link>
          ))}
        </div>
        <p className="mt-5">Listings include {featured.join(', ')}.</p>
      </section>

      <section className="my-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#1e3d2b] p-7 text-[#f4efe2]">
        <div className="max-w-xl">
          <h2 className="mb-2 font-[family-name:var(--font-playfair)] text-2xl text-[#e8c98a]">Need help choosing?</h2>
          <p>
            Our team can shortlist venues for your guest count, budget and style. Read more about{' '}
            <Link href="/about" className="underline">how we work</Link>.
          </p>
        </div>
        <Link href="/contact" className="rounded-full bg-[#cba75f] px-6 py-3 font-semibold text-[#1f1b16]">Find my venue</Link>
      </section>

      <section className="pt-8">
        <h2 className={h2}>Frequently asked questions</h2>
        <div className="divide-y divide-[#eadfcb] border-y border-[#eadfcb]">
          {faqs.map(([q, a]) => (
            <details key={q} className="py-4">
              <summary className="cursor-pointer font-medium text-[#1f1b16]">{q}</summary>
              <p className="mt-2">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}