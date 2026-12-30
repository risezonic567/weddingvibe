import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Cormorant_Garamond } from 'next/font/google';
import { getCityBySlug, getVenue, venues } from '@data/venues';
import VenueEnquiryForm from '@/components/VenueEnquiryForm';
import { venueSeoByRoute } from '@data/venueSeo';

const baseUrl = 'https://weddingsvibe.com';

// Build one venue page for every venue in the data file.
export function generateStaticParams() {
  return venues.map((venue) => ({ city: venue.citySlug, venue: venue.slug }));
}

// Use the saved title, description, and first venue image for search and sharing.
export async function generateMetadata({ params }) {
  const { city: citySlug, venue: venueSlug } = await params;
  const venue = getVenue(citySlug, venueSlug);
  if (!venue) return {};

  const seo = venueSeoByRoute[`${citySlug}/${venueSlug}`];
  const city = getCityBySlug(citySlug);
  const cityName = city?.name || citySlug;
  const title = seo?.title || venue.meta?.title || `${venue.name} - 5 Star Wedding Venue in ${cityName}`;
  const description = seo?.description || venue.meta?.description || `Explore ${venue.name}, a 5-star wedding venue in ${cityName}. Enquire with Weddings Vibe for details and availability.`;
  const image = venue.images[0];
  const url = `${baseUrl}/wedding-venues/${citySlug}/${venueSlug}`;
  const canonical = seo?.canonical || url;

  return {
    title: seo ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, images: image ? [image] : [] },
  };
}

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['600', '700'] });
const wide = 'mx-auto w-full max-w-[1100px] px-5 sm:px-8';
const narrow = 'mx-auto w-full max-w-[820px] px-5 sm:px-8';
const h2 = `${serif.className} mb-3 text-3xl leading-tight text-[#5e1830] sm:text-4xl`;
const h3 = `${serif.className} mb-1 text-2xl leading-tight text-[#5e1830]`;
const link = 'underline !text-[#8f2a47]';

// [text](url) ko link banata hai
function Rich({ text }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[(.+)\]\((.+)\)$/);
    return m ? <Link key={i} href={m[2]} className={link}>{m[1]}</Link> : part;
  });
}

function Photo({ src, alt, label }) {
  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#efe2d9] text-sm">
      {src
        ? <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 540px" className="object-cover" />
        : <span>{label} photo</span>}
    </div>
  );
}

export default async function VenueDetailsPage({ params }) {
  const { city: citySlug, venue: venueSlug } = await params;
  const city = getCityBySlug(citySlug);
  const venue = getVenue(citySlug, venueSlug);
  if (!city || !venue) notFound();

  // venues.js mein story ho to poora design, nahi ho to maujooda data dikhega
  const story = venue.story ?? {};
  const title = story.title ?? venueSeoByRoute[`${citySlug}/${venueSlug}`]?.h1 ?? venue.name;
  const know = story.know ?? [
    ['Available spaces', venue.spaces.join(' · ')],
    ['Includes', venue.priceIncludes.join(' · ')],
  ];

  return (
    <div className="bg-white leading-7 text-[#3d2b2f]">
      <section className="bg-[#f8ebe2] py-8">
        <div className={`${wide} grid items-center gap-8 md:grid-cols-2`}>
          <div>
            <p className="mb-4 text-sm">{venue.name} · <Link href={`/wedding-venues/${city.slug}`} className={link}>{city.name}</Link></p>
            <h1 className={`${serif.className} mb-4 text-4xl leading-tight text-[#5e1830] sm:text-5xl`}>{title}</h1>
            <p className="mb-4"><Rich text={story.intro ?? venue.location} /></p>
            <p className="mb-5 font-bold">{story.facts ?? `${venue.capacity} · From Rs ${venue.startingPrice} Lakh`}</p>
            <a href="#check-date" className="inline-block rounded-md bg-[#7b1f3f] px-5 py-3 font-bold !text-white">Check your date</a>
          </div>
          <Photo src={venue.images[0]} alt={story.heroAlt ?? venue.name} label="Venue" />
        </div>
      </section>

      {story.functions && (
        <section className="bg-[#fdf8f3] py-12">
          <div className={wide}>
            <h2 className={h2}>{story.functionsTitle}</h2>
            <p className="mb-8 max-w-[600px]"><Rich text={story.functionsIntro} /></p>
            <div className="space-y-8">
              {story.functions.map((f, i) => (
                <div key={f.title} className="grid items-center gap-5 md:grid-cols-2">
                  <div className={i % 2 ? 'md:order-2' : ''}><Photo src={f.image} alt={f.alt} label={f.label} /></div>
                  <div>
                    <h3 className={h3}>{f.title}</h3>
                    <p className="mb-2 text-sm font-bold">{f.meta}</p>
                    <p><Rich text={f.text} /></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12">
        <div className={wide}>
          <h2 className={h2}>{story.knowTitle ?? venue.name}</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {know.map(([title, text]) => (
              <article key={title} className="rounded-lg border border-[#eadfd6] p-5">
                <h3 className={h3}>{title}</h3>
                <p><Rich text={text} /></p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {story.faqs && (
        <section className="bg-[#fdf8f3] py-12">
          <div className={narrow}>
            <h2 className={h2}>{story.faqTitle}</h2>
            {story.faqs.map(([q, a]) => (
              <div key={q} className="mb-4">
                <h3 className={h3}>{q}</h3>
                <p><Rich text={a} /></p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section id="check-date" className="bg-[#5e1830] py-12 text-white">
        <div className="mx-auto w-full max-w-[600px] px-5">
          <h2 className={`${serif.className} mb-3 text-3xl !text-white sm:text-4xl`}>{story.ctaTitle ?? 'Get a quote'}</h2>
          <p className="mb-5 [&_a]:!text-white"><Rich text={story.ctaText ?? ''} /></p>
          <div className="rounded-lg bg-white p-4 text-[#3d2b2f]">
            <VenueEnquiryForm venue={venue} city={city} />
          </div>
        </div>
      </section>
    </div>
  );
}

// import Link from 'next/link';
// import { notFound } from 'next/navigation';
// import { getCityBySlug, getVenue, getVenuesByCity, venues } from '@data/venues';
// import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
// import VenueEnquiryForm from '@/components/VenueEnquiryForm';
// import VenueGallery from '@/components/VenueGallery';
// import VenueQuiz from '@/components/VenueQuiz';
// import { venueSeoByRoute } from '@data/venueSeo';

// const baseUrl = 'https://weddingsvibe.com';

// // Build one venue page for every venue in the data file.
// export function generateStaticParams() {
//   return venues.map((venue) => ({ city: venue.citySlug, venue: venue.slug }));
// }

// // Use the saved title, description, and first venue image for search and sharing.
// export async function generateMetadata({ params }) {
//   const { city: citySlug, venue: venueSlug } = await params;
//   const venue = getVenue(citySlug, venueSlug);
//   if (!venue) return {};

//   const seo = venueSeoByRoute[`${citySlug}/${venueSlug}`];
//   const city = getCityBySlug(citySlug);
//   const cityName = city?.name || citySlug;
//   const title = seo?.title || venue.meta?.title || `${venue.name} - 5 Star Wedding Venue in ${cityName}`;
//   const description = seo?.description || venue.meta?.description || `Explore ${venue.name}, a 5-star wedding venue in ${cityName}. Enquire with Weddings Vibe for details and availability.`;
//   const image = venue.images[0];
//   const url = `${baseUrl}/wedding-venues/${citySlug}/${venueSlug}`;
//   const canonical = seo?.canonical || url;

//   return {
//     title: seo ? { absolute: title } : title,
//     description,
//     alternates: { canonical },
//     openGraph: { title, description, url: canonical, images: image ? [image] : [] },
//   };
// }

// export default async function VenueDetailsPage({ params }) {
//   const { city: citySlug, venue: venueSlug } = await params;
//   const city = getCityBySlug(citySlug);
//   const venue = getVenue(citySlug, venueSlug);
//   if (!city || !venue) notFound();

//   const similarVenues = getVenuesByCity(citySlug).filter((item) => item.slug !== venue.slug);

//   return (
//     <section className="sec">
//       <div className="wrap">
//         <p className="crumb">
//           <Link href="/">Home</Link> / <Link href="/wedding-venues">Wedding Venues</Link> / <Link href={`/wedding-venues/${city.slug}`}>{city.name}</Link> / {venue.name}
//         </p>
//         <p><Link className="btn btn-outline" href={`/wedding-venues/${city.slug}`}>← Back to {city.name}</Link></p>
//         <VenueGallery images={venue.images} venueName={venue.name} />

//         <div className="detail-layout">
//           <article>
//             <p className="eyebrow">{venue.location}</p>
//             <h1 className="h2">{venueSeoByRoute[`${citySlug}/${venueSlug}`]?.h1 || venue.name}</h1>
//             <Link className="btn" href="#venue-quiz">Get a quote</Link>
//             <p>{venue.capacity}</p>
//             <h2>Available spaces</h2>
//             <ul className="check-list">
//               {venue.spaces.map((space) => <li key={space}>{space}</li>)}
//             </ul>
//             <div className="sticky-card">
//               <h2>Starting price</h2>
//               <p>Starting from Rs {venue.startingPrice} Lakh for {venue.startingPriceGuests} guests</p>
//               <h3>Includes:</h3>
//               <ul className="check-list">
//                 {venue.priceIncludes.map((item) => <li key={item}>{item}</li>)}
//               </ul>
//             </div>
//           </article>
//           <aside>
//             <VenueEnquiryForm venue={venue} city={city} />
//           </aside>
//         </div>

//         {similarVenues.length > 0 && (
//           <section className="seo-copy">
//             <h2>More wedding venues in {city.name}</h2>
//             <VenueInfiniteGrid venues={similarVenues} variant="similar" />
//           </section>
//         )}
//         <section className="seo-copy">
//           <h2>Not sure about this venue? Tell us what you need and we will suggest similar options.</h2>
//           <div id="venue-quiz" className="venue-quiz-anchor">
//             <VenueQuiz source={`venue-${venueSlug}`} defaultCity={city.name} />
//           </div>
//         </section>
//       </div>
//     </section>
//   );
// }

