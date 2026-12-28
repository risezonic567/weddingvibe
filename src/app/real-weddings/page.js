import Link from 'next/link';
import Image from 'next/image';
import { Cormorant_Garamond } from 'next/font/google';
import StoryEnquiryForm from './StoryEnquiryForm';
import { site } from '@/data/site';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['600'] });
const SITE = 'https://weddingsvibe.com';
const title = 'Real Destination Weddings in India | Weddings Vibe';
const description = 'Explore real destination weddings in India, with city-wise ideas for Udaipur, Jaipur, Goa, Corbett and Rishikesh, plus tips to plan your own.';

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE}/real-weddings` },
};

// TODO: asli couple ki details aur photo yahan bharo. Photo: image: '/images/real/udaipur.jpg'
const stories = [
  {
    city: 'Udaipur',
    couple: 'Riya & Arjun Mehta',
    meta: 'Fateh Garh by Fateh Collection Wedding · 185 Guests · February 2026',
    text: 'We chose Udaipur for its beautiful lake views and royal atmosphere. Our favourite part was the wedding ceremony overlooking the water, with every detail coming together beautifully. One tip we\'d share is to plan guest transportation well in advance, especially if your venue is away from the city.',
    image: '/images/realwedding/udaipur.jpeg',
  },
  {
    city: 'Jaipur',
    couple: 'Ananya & Karan Rathore',
    meta: 'Le Meridien Jaipur Wedding Venue · 220 Guests · April 2026',
    text: 'We always imagined a wedding surrounded by heritage architecture, so Jaipur felt like the perfect choice. The palace-inspired décor and traditional details made the celebration unforgettable. If we could change one thing, we\'d allow a little more time between functions to enjoy every moment with our guests.',
    image: '/images/realwedding/jaipur.jpeg',
  },
  {
    city: 'Goa',
    couple: 'Nisha & Aditya Kapoor',
    meta: 'Resort Rio Wedding Venue · 150 Guests · November 2026',
    text: 'We wanted a relaxed beachside celebration, and Goa gave us exactly the atmosphere we had hoped for. Our favourite moment was the sunset pheras, with the ocean as our backdrop. Our biggest tip would be to plan the ceremony timing carefully and arrange guest transfers beforehand.',
    image: '/images/realwedding/goa.jpeg',
  },
];
const checks = [
  ['Guest count', 'A mandap that looks magical with 80 people can feel lost on a lawn built for 800. Compare weddings close to your own list.'],
  ['Time of day', 'Those warm, golden pheras usually happen near sunset. If your muhurat is at noon or past midnight, your decor and lighting need a different plan.'],
  ['Month', 'An open courtyard that is lovely in December can be punishing in May. Ask when the wedding took place, not just where.'],
  ['Number of functions', 'Haldi, mehendi, sangeet, wedding and reception each need a space, a setup and time in between. A two-day plan looks very different from a three-day one.'],
];

const cityIdeas = [
  ['udaipur', 'Udaipur', 'lake and palace weddings', 'Lake views do much of the decorating. Keep florals light, hold pheras around sunset and check how guests will reach lakeside venues, since some need a boat or a narrow old-city drive.'],
  ['jaipur', 'Jaipur', 'royal courtyards', 'Carved arches and big courtyards suit a proper baraat and rich colour. October to March is the comfortable window. Jaipur is also an easy drive from Delhi for family travelling by road.'],
  ['jaisalmer', 'Jaisalmer', 'desert celebrations', 'Golden sandstone by day, a cold wind after dark in winter. Plan a folk music night, keep heaters ready and add travel time, because this is a long journey for most guests.'],
  ['goa', 'Goa', 'beach and lawn weddings', 'Think pastels, barefoot haldi and a sundowner. Sea breeze can topple tall decor, and beach ceremonies and late music need permissions, so ask the venue early.'],
  ['rishikesh', 'Rishikesh', 'weddings by the Ganga', 'Couples come here for calm: a Ganga aarti, a riverside mandap, mountain air. Many places have rules on alcohol, non-vegetarian food and loud music, so confirm them before booking.'],
  ['jim-corbett', 'Jim Corbett', 'forest resort weddings', 'A resort in the trees keeps everyone together for two or three days. Sound limits matter near the forest, so plan the loud part of the sangeet indoors or earlier.'],
  ['delhi-ncr', 'Delhi NCR', 'close to home', 'Farmhouses and hotels work well when most guests live nearby. You save on stay and travel and can put more into food and decor.'],
  ['uttarakhand', 'Uttarakhand', 'hill weddings', 'Mussoorie, Dehradun and nearby towns offer cool air and green views. Carry a backup plan for rain and allow extra time on hill roads.'],
];

const sizes = [
  ['Under 250 guests', ['Fateh Garh, Udaipur', 'udaipur/fateh-garh-by-fateh-collection', '50 to 250'], ['The Roseate, Delhi', 'delhi-ncr/the-roseate-delhi', '50 to 200']],
  ['Flexible mid-size', ['The Den Corbett', 'jim-corbett/the-den-corbett', '100 to 350'], ['Bamboosa Resort, Udaipur', 'udaipur/bamboosa-resort-and-spa', '60 to 600']],
  ['Large families', ['The Tivoli, Delhi', 'delhi-ncr/the-tivoli', '60 to 1,500'], ['Golden Tusk, Jim Corbett', 'jim-corbett/golden-tusk', '30 to 800']],
];

const tips = [
  ['Rooms before decor.', 'Count who needs to stay overnight. The room block can rule out a venue that looks perfect.'],
  ['Elders’ comfort.', 'Walk the route from rooms to mandap. Steps, gravel and long lawns are hard on grandparents.'],
  ['A second space.', 'Keep an indoor option for rain, heat or a sudden cold evening.'],
  ['One point of contact.', 'Choose a cousin or friend who can answer vendors, so the couple isn’t taking calls during mehendi.'],
];

const email = 'celebrate@weddingsvibe.com';
const faqs = [
  ['Which city is best for a destination wedding in India?', 'It depends on your guests and your season. Udaipur and Jaipur suit royal settings, Goa suits relaxed beach celebrations, and Rishikesh or Jim Corbett suit couples who want nature.'],
  ['How early should we book a destination wedding venue?', 'Aim for eight to twelve months ahead, and earlier for popular muhurat dates in the winter season.'],
  ['Can we plan an intimate destination wedding with under 100 guests?', 'Yes. Several venues start at 30 to 60 guests. Check the minimum room booking and minimum spend, which matter more than capacity for small weddings.'],
  ['Can we share our wedding story on this page?', `We'd love to see it. Send your city, venue, a few photos and your best advice to ${email}. We publish only with your permission.`],
];

const org = `${SITE}/#organization`;
const page = `${SITE}/real-weddings`;
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': org, name: 'Weddings Vibe', url: `${SITE}/`, logo: `${SITE}/images/logo.png`, email,
      telephone: ['+91-92667-30494', '+91-93105-40905'],
      address: { '@type': 'PostalAddress', streetAddress: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road', addressLocality: 'Delhi', postalCode: '110045', addressCountry: 'IN' },
      sameAs: ['https://www.instagram.com/weddingsvibee/', 'https://www.facebook.com/weddingsvibee', 'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg', 'https://in.pinterest.com/weddingsvibe01'],
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Weddings Vibe', publisher: { '@id': org } },
    { '@type': 'CollectionPage', '@id': `${page}#webpage`, url: page, name: title, headline: 'Real Destination Weddings in India: Couple Stories, Venues and Ideas', description, inLanguage: 'en-IN', isPartOf: { '@id': `${SITE}/#website` }, breadcrumb: { '@id': `${page}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${page}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Real Weddings', item: page }] },
    { '@type': 'FAQPage', '@id': `${page}#faq`, mainEntity: faqs.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) },
  ],
};

const narrow = 'mx-auto w-full max-w-[820px] px-5 sm:px-8';
const wide = 'mx-auto w-full max-w-[1100px] px-5 sm:px-8';
const h2 = `${serif.className} mb-5 text-3xl leading-tight text-[#5e1830] sm:text-4xl`;
const h3 = `${serif.className} mb-1 text-xl leading-tight text-[#3d1a22]`;
const link = 'underline !text-[#8f2a47]';
const button = 'inline-block rounded-md border border-[#7b1f3f] px-5 py-3 text-sm font-bold';

export default function RealWeddings() {
  return (
    <div className="bg-white leading-7 text-[#3d2b2f]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      <section className="bg-[#f8ebe2] py-12 sm:py-16">
        <div className={narrow}>
          <p className="mb-4 text-sm"><Link href="/" className={link}>Home</Link> / Real Weddings</p>
          <h1 className={`${serif.className} mb-5 text-4xl leading-tight text-[#5e1830] sm:text-5xl`}>Real Destination Weddings in India: Couple Stories, Venues and Ideas</h1>
          <p className="mb-4">A venue photo shows you an empty lawn. It doesn’t tell you where the baraat gathered, how the grandparents managed the walk to the mandap, or what happened when the sangeet ran an hour late.</p>
          <p className="mb-6">That is what this page is for. Here you can see how couples put their celebrations together in Udaipur, Jaipur, Goa, Jim Corbett, Rishikesh and more, then borrow what suits your family and skip what doesn’t.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#stories" className={`${button} bg-[#7b1f3f] !text-white`}>See wedding stories</a>
            <Link href="/contact" className={`${button} !text-[#7b1f3f]`}>Plan my wedding</Link>
          </div>
        </div>
      </section>

      <section id="stories" className="bg-[#fdf8f3] py-14">
        <div className={wide}>
          <h2 className={h2}>Real Wedding Stories From Our Couples</h2>
          <p className="mb-7">Every story follows the same format, so you can compare one wedding with another: the city, the venue, the guest count, the functions and one thing the couple would tell you.</p>
          <div className="grid gap-5 md:grid-cols-3">
            {stories.map((s) => (
              <article key={s.city} className="rounded-lg border border-[#eadfd6] bg-white p-4">
                <div className="relative mb-3 flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#efe2d9] text-sm">
                  {s.image ? <Image src={s.image} alt={`${s.city} couple`} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" /> : `${s.city} couple photo`}
                </div>
                <h3 className={h3}>{s.city}: {s.couple}</h3>
                <p className="mb-2 text-sm">{s.meta}</p>
                <p className="text-sm">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className={narrow}>
          <h2 className={h2}>What to Notice in a Real Wedding Story</h2>
          <p className="mb-5">It is easy to scroll through lehengas and floral arches and come away with nothing you can use. Before you save a photo, check four things.</p>
          {checks.map(([head, text]) => (
            <div key={head} className="mb-4">
              <h3 className={h3}>{head}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#fdf8f3] py-14">
        <div className={wide}>
          <h2 className={h2}>Destination Wedding Ideas, City by City</h2>
          <p className="mb-7">Each city asks for its own kind of planning. Start with the one that feels closest to the wedding you have in your head.</p>
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {cityIdeas.map(([slug, city, tag, text]) => (
              <div key={slug}>
                <h3 className={h3}>{city}: {tag}</h3>
                <p>{text} <Link href={`/wedding-venues/${slug}`} className={link}>{city} wedding venues</Link></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8ebe2] py-14">
        <div className={narrow}>
          <h2 className={h2}>Planning an Intimate Wedding or a Big One?</h2>
          <p className="mb-4">Your guest list decides more than your Pinterest board does. A few venues from our collection show the range.</p>
          {sizes.map(([label, ...venues]) => (
            <p key={label} className="mb-4">
              <strong>{label}:</strong>{' '}
              {venues.map(([name, path, guests], i) => (
                <span key={path}>{i > 0 && ' and '}<Link href={`/wedding-venues/${path}`} className={link}>{name}</Link> ({guests} guests)</span>
              ))}.
            </p>
          ))}
          <p>Listed venue prices start from Rs 10 lakh. Your final figure depends on dates, rooms, functions, food and decor, so ask for a written quote.</p>
        </div>
      </section>

      <section className="bg-[#fdf8f3] py-14">
        <div className={narrow}>
          <h2 className={h2}>Small Things Couples Often Think About Late</h2>
          {tips.map(([head, text]) => <p key={head} className="mb-4"><strong>{head}</strong> {text}</p>)}
          <p className="mb-4"><strong>Time for photos.</strong> Block twenty quiet minutes for portraits. Our <Link href="/services/photography-film" className={link}>photography and film</Link> team can plan it with you.</p>
          <p>Also see our <Link href="/services/decor" className={link}>wedding decor</Link>, <Link href="/services/catering" className={link}>catering</Link> and <Link href="/services/dj-music" className={link}>DJ and music</Link> services.</p>
        </div>
      </section>

      <section className="py-14">
        <div className={narrow}>
          <h2 className={h2}>Frequently Asked Questions</h2>
          {faqs.map(([q, a]) => {
            const [before, after] = a.split(email);
            return (
              <div key={q} className="mb-5">
                <h3 className={h3}>{q}</h3>
                <p>{before}{after !== undefined && <><a href={`mailto:${email}`} className={link}>{email}</a>{after}</>}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#5e1830] py-14 text-white">
        <div className="mx-auto w-full max-w-[600px] px-5">
          <h2 className={`${serif.className} mb-3 text-3xl !text-white sm:text-4xl`}>Your Story Could Be Next</h2>
          <p className="mb-5">Tell us your city, date and guest count. A planner will call you back with venue options.</p>
          <StoryEnquiryForm />
          <p className="mt-4 text-sm">Or call <a href={`tel:${site.phoneLink}`} className="underline !text-white">{site.phone}</a></p>
        </div>
      </section>
    </div>
  );
}

// import Link from 'next/link';
// import { cities, getVenuesByCity } from '@data/venues';
// import { VenueCardImage } from '@/components/Site';

// const venueListings = cities.flatMap((city) => getVenuesByCity(city.slug).slice(0, 3));

// export const metadata = {
//   title: { absolute: 'Real Weddings: Couple Stories & Photos | Weddings Vibe' },
//   description: 'Read real wedding stories and see photos from couples who planned with Weddings Vibe. Get ideas for your venue, decor and celebration, then start planning.',
//   alternates: { canonical: 'https://weddingsvibe.com/real-weddings' },
// };

// export default function RealWeddings() {
//   return (
//     <section className="sec">
//       <div className="wrap">
//         <p className="eyebrow">VENUES FOR YOUR CELEBRATION</p>
//         <h1 className="h2">Find a place for your wedding.</h1>
//         <p className="sub">Explore our venue collection by location, guest capacity and starting price.</p>
//         <div className="grid venue-grid">
//           {venueListings.slice(0,10).map((venue) => {
//             const city = cities.find((item) => item.slug === venue.citySlug);
//             return (
//               <Link
//                 className="card venue-card"
//                 href={`/wedding-venues/${venue.citySlug}/${venue.slug}`}
//                 key={`${venue.citySlug}-${venue.slug}`}
//               >
//                 <VenueCardImage image={venue.images?.[0]} alt={venue.name} />
//                 <div className="cardbody">
//                   <h2>{venue.name}</h2>
//                   <p className="venue-location">{venue.location} · {city?.name}</p>
//                   <p>{venue.capacity}</p>
//                   <strong>{venue.startingPrice ? `Starting from Rs ${venue.startingPrice} Lakh` : 'Price on request'}</strong>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }
