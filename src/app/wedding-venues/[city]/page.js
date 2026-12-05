import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cities, getCityBySlug, getVenuesByCity } from '@data/venues';
import VenueInfiniteGrid from '@/components/VenueInfiniteGrid';
import VenueQuiz from '@/components/VenueQuiz';

const baseUrl = 'https://weddingsvibe.com';

const jimCorbettFaqs = [
  {
    question: 'How do I choose a wedding venue in Jim Corbett?',
    answer: 'Begin with three things: how many guests you expect, which dates work for your family and what you’re comfortable spending. Once you know those, shortlist two or three resorts and visit before you decide. We can help with both.',
  },
  {
    question: 'Can you help arrange a venue visit?',
    answer: 'Yes. Send us your dates and guest count in an enquiry, and our team can help set up visits to the resorts on your shortlist.',
  },
  {
    question: 'What is the Jim Corbett destination wedding cost?',
    answer: 'Venues listed on this page start from Rs 10 lakh. The final cost depends on guest count, number of rooms and nights, dates and inclusions such as catering and decor.',
  },
  {
    question: 'Which months are best for a wedding in Jim Corbett?',
    answer: 'Many couples plan between October and March, when days are pleasant and nights are cold. Summers are hot and the monsoon brings heavy rain.',
  },
  {
    question: 'What guest capacity do Jim Corbett wedding resorts offer?',
    answer: 'From 30 guests at the smallest to 1,000 at the largest on our list, with several in the 100 to 500 range.',
  },
  {
    question: 'Can I have a jungle themed wedding in Corbett?',
    answer: 'Yes, many resorts allow open-air setups. Rules on music, fireworks and decor vary, so check with each resort before you finalise the theme.',
  },
];

const jimCorbettVenueAreas = {
  'the-den-corbett': 'Kumeriya, Ranikhet Road',
  'golden-tusk': 'Dhela, Ramnagar',
  'lemon-tree-jim-corbett': 'Mohaan, Ranikhet Road',
  'acorn-hideaway': 'Dhela Road, Ramnagar',
  'the-banyan-retreat': 'Chhoi, Ramnagar',
  'infinity-resorts-jim-corbett': 'Dhikuli, Ranikhet Road',
  'taj-corbett-resort-and-spa-uttarakhand': 'Dhikuli, Ramnagar',
  'resorts-by-the-baagh': 'Patkot, near the national park',
  'winsome-resort-and-spa': 'Choi, near Dabka River',
  'forest-vines-by-dls-hotels': 'Jim Corbett, Nainital',
};

const udaipurFaqs = [
  {
    question: 'Which is the best royal Udaipur wedding venue?',
    answer: 'There is no single best one; the right choice depends on your guest count, dates and budget. For a lake setting, compare Taj Lake Palace, The Oberoi Udaivilas and The Leela Palace. For an intimate fort palace celebration, look at Raas Devigarh, listed for 80 to 150 guests.',
  },
  {
    question: 'How early should we book?',
    answer: 'Try to start 9 to 12 months ahead, especially for a winter date or a particular muhurat. Popular dates can fill early. If you have less time, keep two or three dates open and ask about weekdays.',
  },
  {
    question: 'Can we visit before booking?',
    answer: 'Yes. Share your dates and guest count, and our planning team can help coordinate a visit. During the visit, see the rooms, function spaces and rain backup, and ask for a written quote.',
  },
  {
    question: 'Can we plan a wedding in Udaipur under 15 lakh?',
    answer: 'It may be possible with a short guest list, fewer functions and a simpler property. Luxury palaces are likely to cost much more. Ask each venue for a full quote with rooms, meals, décor and taxes before deciding.',
  },
  {
    question: 'How many days do we need for a destination wedding?',
    answer: 'Two to three days work well for most plans. Two days suit a tight budget, while three give mehendi, haldi, sangeet and pheras more breathing room.',
  },
  {
    question: 'What should a wedding package include?',
    answer: 'Look for rooms, meals, function spaces and basic setup, each listed clearly. Check what costs extra, such as décor upgrades, outside vendors, boats, generators and taxes.',
  },
  {
    question: 'Which venues suit a small wedding?',
    answer: 'Raas Devigarh (80 to 150 guests) and Fateh Garh (50 to 250 guests) are good places to start. Confirm room availability for your dates.',
  },
];

const delhiNcrFaqs = [
  {
    question: 'How do I choose among 5 star hotel wedding venues in Delhi?',
    answer: 'Start with your guest count, dates, budget and where most guests will travel from. Then visit two or three venues and compare written quotes with the same inclusions.',
  },
  {
    question: 'Which area is best for guests flying in?',
    answer: 'Aerocity is the easiest choice because it sits beside the airport. Compare room availability and pickup terms before you decide.',
  },
  {
    question: 'Which venues suit a small wedding?',
    answer: 'The Leela Palace Chanakyapuri (25 to 350 guests), Crowne Plaza Rohini (35 to 500) and The Roseate Delhi (50 to 200) can be starting points. Confirm the minimum booking for your date.',
  },
  {
    question: 'How early should we book?',
    answer: 'Try to start 8 to 12 months ahead for winter dates or popular muhurats. With less time, stay flexible on dates and areas.',
  },
  {
    question: 'What should a hotel wedding quote include?',
    answer: 'Ask for plate price, minimum guarantee, rooms, hall timings, décor rules, outside vendor fees, parking, taxes and cancellation terms.',
  },
  {
    question: 'Can you help arrange a venue visit?',
    answer: 'Yes. Share your dates and guest count in an enquiry, and our planning team can help coordinate a visit.',
  },
];

const citySeo = {
  'jim-corbett': {
    title: 'Jim Corbett Wedding Resorts | 10 Venues & Capacity',
    description: 'Compare 10 Jim Corbett wedding resorts by guest capacity, location and starting price. Venues across Ramnagar and Ranikhet Road for 30 to 1,000 guests.',
  },
  udaipur: {
    title: 'Royal Udaipur Wedding Venue Guide | Weddings Vibe',
    description: 'Find your royal Udaipur wedding venue. Compare lake view settings, resorts and small venues by guest count, then send one enquiry for a shortlist.',
  },
  'delhi-ncr': {
    title: '5 Star Hotel Wedding Venues in Delhi | Weddings Vibe',
    description: 'Compare 5 star hotel wedding venues in Delhi, from Aerocity to Vasant Kunj, plus South Delhi garden options. Send one enquiry for a shortlist.',
  },
  rishikesh: {
    title: 'Wedding Venues in Rishikesh | Resorts | Weddings Vibe',
    description: 'Discover wedding venues and resorts in Rishikesh, Uttarakhand. Compare details and send one enquiry to get a free planning call and a venue shortlist.',
  },
  jaipur: {
    title: 'Wedding Venues in Jaipur | Palaces | Weddings Vibe',
    description: 'Find wedding venues in Jaipur, from heritage palaces to luxury hotels. Compare details and send one enquiry for a free planning call and venue shortlist.',
  },
  uttarakhand: {
    title: 'Wedding Venues in Uttarakhand | Resorts | Weddings Vibe',
    description: 'Explore wedding venues in Uttarakhand, including Mussoorie, Haridwar and Dehradun. Compare details and send one enquiry for a free planning call today.',
  },
  jaisalmer: {
    title: 'Wedding Venues in Jaisalmer | Heritage | Weddings Vibe',
    description: 'Discover wedding venues in Jaisalmer, from fort hotels to desert resorts. Compare details and send one enquiry for a free planning call and shortlist.',
  },
  goa: {
    title: 'Wedding Venues in Goa | Beach Resorts | Weddings Vibe',
    description: 'Explore beach wedding venues and resorts in North and South Goa. Compare details and send one enquiry for a free planning call and a venue shortlist today.',
  },
};

// Build one city page for every city in the venue data file.
export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

// Use the city's saved search title, description, and image.
export async function generateMetadata({ params }) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) return {};

  const seo = citySeo[citySlug];
  const title = seo?.title || city.meta?.title || `Wedding Venues in ${city.name} | Weddings Vibe`;
  const description = seo?.description || city.meta?.description || `Explore 5-star wedding venues in ${city.name}. Enquire with Weddings Vibe for help finding a venue for your celebration.`;
  const image = city.image;
  const url = `${baseUrl}/wedding-venues/${city.slug}`;

  return {
    title: seo ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: image ? [image] : [] },
  };
}

export default async function CityVenuesPage({ params }) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const cityVenues = getVenuesByCity(city.slug);
  const isJimCorbett = citySlug === 'jim-corbett';
  const isUdaipur = citySlug === 'udaipur';
  const isDelhiNcr = citySlug === 'delhi-ncr';
  const jimCorbettSeo = citySeo['jim-corbett'];
  const udaipurSeo = citySeo['udaipur'];
  const delhiNcrSeo = citySeo['delhi-ncr'];
  const structuredData = isJimCorbett
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${baseUrl}/wedding-venues/jim-corbett#webpage`,
            url: `${baseUrl}/wedding-venues/jim-corbett`,
            name: jimCorbettSeo.title,
            description: jimCorbettSeo.description,
            inLanguage: 'en-IN',
            image: new URL(city.image, baseUrl).toString(),
            breadcrumb: { '@id': `${baseUrl}/wedding-venues/jim-corbett#breadcrumb` },
            mainEntity: { '@id': `${baseUrl}/wedding-venues/jim-corbett#venues` },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${baseUrl}/wedding-venues/jim-corbett#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
              { '@type': 'ListItem', position: 3, name: 'Jim Corbett', item: `${baseUrl}/wedding-venues/jim-corbett` },
            ],
          },
          {
            '@type': 'ItemList',
            '@id': `${baseUrl}/wedding-venues/jim-corbett#venues`,
            name: 'Jim Corbett wedding resorts',
            numberOfItems: cityVenues.length,
            itemListElement: cityVenues.map((venue, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: venue.name,
              url: `${baseUrl}/wedding-venues/jim-corbett/${venue.slug}`,
            })),
          },
          {
            '@type': 'FAQPage',
            '@id': `${baseUrl}/wedding-venues/jim-corbett#faq`,
            isPartOf: { '@id': `${baseUrl}/wedding-venues/jim-corbett#webpage` },
            mainEntity: jimCorbettFaqs.map(({ question, answer }) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          },
        ],
      }
    : isUdaipur
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${baseUrl}/#organization`,
              name: 'Weddings Vibe',
              url: `${baseUrl}/`,
              logo: `${baseUrl}/images/logo.png`,
              email: 'celebrate@weddingsvibe.com',
              telephone: '+91-92667-30494',
              sameAs: [
                'https://instagram.com/weddingsvibe',
                'https://www.facebook.com/weddingsvibee',
                'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg',
                'https://in.pinterest.com/weddingsvibe01',
              ],
            },
            {
              '@type': 'CollectionPage',
              '@id': `${baseUrl}/wedding-venues/udaipur#webpage`,
              url: `${baseUrl}/wedding-venues/udaipur`,
              name: udaipurSeo.title,
              description: udaipurSeo.description,
              inLanguage: 'en-IN',
              publisher: { '@id': `${baseUrl}/#organization` },
              breadcrumb: { '@id': `${baseUrl}/wedding-venues/udaipur#breadcrumb` },
              mainEntity: { '@id': `${baseUrl}/wedding-venues/udaipur#venues` },
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${baseUrl}/wedding-venues/udaipur#breadcrumb`,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
                { '@type': 'ListItem', position: 3, name: 'Udaipur', item: `${baseUrl}/wedding-venues/udaipur` },
              ],
            },
            {
              '@type': 'ItemList',
              '@id': `${baseUrl}/wedding-venues/udaipur#venues`,
              name: 'Wedding venues in Udaipur',
              numberOfItems: cityVenues.length,
              itemListElement: cityVenues.map((venue, index) => {
                const streetAddress = venue.location
                  .replace(/, Udaipur$/, '')
                  .replace(/^(.+), Udaipur$/, '$1');
                return {
                  '@type': 'ListItem',
                  position: index + 1,
                  item: {
                    '@type': 'EventVenue',
                    name: venue.name,
                    url: `${baseUrl}/wedding-venues/udaipur/${venue.slug}`,
                    address: {
                      '@type': 'PostalAddress',
                      streetAddress,
                      addressLocality: 'Udaipur',
                      addressRegion: 'Rajasthan',
                      addressCountry: 'IN',
                    },
                  },
                };
              }),
            },
            {
              '@type': 'FAQPage',
              '@id': `${baseUrl}/wedding-venues/udaipur#faq`,
              mainEntity: udaipurFaqs.map(({ question, answer }) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            },
          ],
        }
      : isDelhiNcr
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${baseUrl}/#organization`,
                name: 'Weddings Vibe',
                url: `${baseUrl}/`,
                logo: `${baseUrl}/images/logo.png`,
                email: 'celebrate@weddingsvibe.com',
                telephone: '+91-92667-30494',
                sameAs: [
                  'https://instagram.com/weddingsvibe',
                  'https://www.facebook.com/weddingsvibee',
                  'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg',
                  'https://in.pinterest.com/weddingsvibe01',
                ],
              },
              {
                '@type': 'CollectionPage',
                '@id': `${baseUrl}/wedding-venues/delhi-ncr#webpage`,
                url: `${baseUrl}/wedding-venues/delhi-ncr`,
                name: delhiNcrSeo.title,
                description: delhiNcrSeo.description,
                inLanguage: 'en-IN',
                publisher: { '@id': `${baseUrl}/#organization` },
                breadcrumb: { '@id': `${baseUrl}/wedding-venues/delhi-ncr#breadcrumb` },
                mainEntity: { '@id': `${baseUrl}/wedding-venues/delhi-ncr#venues` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${baseUrl}/wedding-venues/delhi-ncr#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
                  { '@type': 'ListItem', position: 3, name: 'Delhi NCR', item: `${baseUrl}/wedding-venues/delhi-ncr` },
                ],
              },
              {
                '@type': 'ItemList',
                '@id': `${baseUrl}/wedding-venues/delhi-ncr#venues`,
                name: 'Wedding venues in Delhi NCR',
                numberOfItems: 9,
                itemListElement: [
                  ['the-imperial-new-delhi', 'The Imperial New Delhi', 'Janpath, Connaught Place'],
                  ['shangri-la-eros-new-delhi', 'Shangri-La New Delhi', 'Ashoka Road, Connaught Place'],
                  ['the-leela-palace-chanakyapuri', 'The Leela Palace Chanakyapuri', 'Diplomatic Enclave, Chanakyapuri'],
                  ['crowne-plaza-rohini', 'Crowne Plaza Rohini', 'Sector 10, Rohini'],
                  ['pullman-and-novotel-aerocity', 'Pullman and Novotel Aerocity', 'Aerocity, near Delhi Airport'],
                  ['roseate-house-aerocity', 'Roseate House', 'Hospitality District, Aerocity'],
                  ['the-roseate-delhi', 'The Roseate Delhi', 'NH 8, Samalkha'],
                  ['the-grand-vasant-kunj', 'The Grand Vasant Kunj', 'Nelson Mandela Marg, Vasant Kunj'],
                  ['the-tivoli', 'The Tivoli', 'Chhatarpur Mandir Road, Mehrauli'],
                ].map(([slug, name, streetAddress], index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  item: {
                    '@type': 'EventVenue',
                    name,
                    url: `${baseUrl}/wedding-venues/delhi-ncr/${slug}`,
                    address: {
                      '@type': 'PostalAddress',
                      streetAddress,
                      addressLocality: 'New Delhi',
                      addressRegion: 'Delhi',
                      addressCountry: 'IN',
                    },
                  },
                })),
              },
              {
                '@type': 'FAQPage',
                '@id': `${baseUrl}/wedding-venues/delhi-ncr#faq`,
                mainEntity: delhiNcrFaqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ],
          }
        : null;

  return (
    <section className="sec">
      <div className="wrap">
        {structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
          />
        )}
        <p className="crumb"><Link href="/">Home</Link> / <Link href="/wedding-venues">Wedding Venues</Link> / {city.name}</p>
        <p><Link href="/wedding-venues" className="btn btn-outline">← Back to all venues</Link></p>
        <p className="eyebrow">WEDDING VENUES IN {city.name.toUpperCase()}</p>
        <h1 className="h2">
          {isUdaipur
            ? 'Find Your Royal Udaipur Wedding Venue'
            : isDelhiNcr
              ? '5 Star Hotel Wedding Venues in Delhi'
              : `Wedding venues in ${city.name}`}
        </h1>
        <p className="sub">
          {cityVenues.length} wedding {cityVenues.length === 1 ? 'venue' : 'venues'} in {city.name}
        </p>
        <p className="sub">
          {isJimCorbett
            ? 'Forest resorts, open lawns and celebrations at the edge of Corbett National Park. Pick a setting and tell our planning team what you have in mind.'
            : isUdaipur
            ? 'Picture your baraat arriving while the evening light turns the Aravalli hills soft gold. Find a royal setting that looks beautiful and works for your guest list.'
            : isDelhiNcr
            ? 'A Delhi wedding has its own clock. Find a venue that keeps rooms, food and function spaces together, so the celebration stays your focus.'
            : city.intro}
        </p>

        {cityVenues.length ? (
          <>
            <VenueInfiniteGrid
              venues={cityVenues}
              cityName={city.name}
              variant="actions"
              afterFirstSix={<VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />}
            />
          </>
        ) : (
          <>
            <p className="sub">We are adding venues in this destination. Share your requirement and we will send options within 24 hours.</p>
            <VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />
          </>
        )}

        <div className="city-cta">
          <span>Looking for a smaller budget?</span>{' '}
          <Link className="btn btn-outline" href="/contact">Tell us your budget, we&apos;ll suggest options</Link>
        </div>

        {isJimCorbett ? (
          <article className="seo-copy jim-corbett-seo">
            <h2>Jim Corbett Wedding Resorts for Every Kind of Celebration</h2>
            <p>
              Nobody ends up in Jim Corbett by accident. Couples pick it because they want the
              wedding to feel different from the banquet halls and hotel ballrooms they&apos;ve
              already been to a hundred times. Here the mornings start with mist over the trees,
              the lawns run right up to the forest edge, and the evening sky has far fewer city
              lights in it.
            </p>
            <p>
              This page lists {cityVenues.length} Jim Corbett wedding resorts, from places that
              work for a 30-guest family wedding to resorts that can host a thousand people. Each
              listing shows its location, guest range and starting price, so you can compare before
              you pick up the phone. <Link href="/wedding-venues/jim-corbett/golden-tusk">Golden Tusk</Link>,
              for example, takes 30 to 800 guests, while{' '}
              <Link href="/wedding-venues/jim-corbett/the-den-corbett">The Den Corbett</Link> suits
              100 to 350.
            </p>

            <h2>Why Couples Choose Jim Corbett for a Destination Wedding</h2>
            <p>
              Corbett is in Uttarakhand and is home to India&apos;s oldest national park. Most
              wedding resorts sit in the villages and forest edges around it, in places like
              Dhikuli, Dhela, Mohaan, Patkot and Choi.
            </p>
            <p>
              For families coming from Delhi, the distance is workable. From Delhi it&apos;s roughly
              250 to 270 km, which usually works out to five to seven hours by road depending on
              traffic, so many guests simply drive in. Others take a train to Ramnagar, which has
              its own railway station, or fly into Pantnagar and drive on for about two hours.
            </p>
            <p>
              Season matters more than people expect. Winter days are pleasant and the nights are
              properly cold, which is why many couples plan between October and March. Summers get
              hot, and the monsoon brings heavy rain, so dates outside winter need a stronger backup
              plan. Whatever the month, tell your guests to pack warm clothes for the evenings.
            </p>
            <p>
              The setting is also a gift for photographers. Forest light, open lawns and long
              evening shadows make pre-wedding shoots and portraits look natural without much
              effort.
            </p>

            <h2>Ramnagar Wedding Venues: Where Most Corbett Weddings Happen</h2>
            <p>
              Ramnagar is the gateway town to the national park, and it&apos;s where much of the
              practical side of a Corbett wedding gets sorted. The railway station is here, the
              markets are here, and so are a lot of the day-to-day supplies a wedding needs.
            </p>
            <p>
              Several Ramnagar wedding venues on our list sit within a short drive of town.{' '}
              <Link href="/wedding-venues/jim-corbett/golden-tusk">Golden Tusk</Link> and{' '}
              <Link href="/wedding-venues/jim-corbett/acorn-hideaway">Acorn Hideaway</Link> are on
              the Dhela side, <Link href="/wedding-venues/jim-corbett/the-banyan-retreat">The Banyan Retreat</Link>{' '}
              is near Chhoi, and <Link href="/wedding-venues/jim-corbett/infinity-resorts-jim-corbett">Infinity Resorts</Link>{' '}
              and <Link href="/wedding-venues/jim-corbett/taj-corbett-resort-and-spa-uttarakhand">Taj Corbett Resort &amp; Spa</Link>{' '}
              are around Dhikuli. Further along Ranikhet Road,{' '}
              <Link href="/wedding-venues/jim-corbett/the-den-corbett">The Den Corbett</Link> and{' '}
              <Link href="/wedding-venues/jim-corbett/lemon-tree-jim-corbett">Lemon Tree</Link> sit
              closer to the forest itself.
            </p>
            <p>
              Staying near town makes arrivals, deliveries and last-minute errands easier. Staying
              deeper in the forest gives you the atmosphere. Neither is wrong, but it helps to
              decide which matters more to your family before you start visiting.
            </p>

            <h2>Resorts Near Corbett for Wedding Functions</h2>
            <p>
              A wedding in Corbett is rarely a one-day affair. Guests usually arrive the day before,
              and then the mehendi, haldi, sangeet, pheras and reception can stretch across two or
              three days. That&apos;s why most families look for resorts near Corbett for wedding
              functions that can host everyone under one roof instead of moving guests between
              places.
            </p>
            <p>
              The guest range on each listing makes shortlisting quick. For roughly 150 to 300
              guests, The Den Corbett, The Banyan Retreat and Taj Corbett Resort &amp; Spa all fit
              well. For 400 to 500, Lemon Tree and Acorn Hideaway have room. For very large
              celebrations, <Link href="/wedding-venues/jim-corbett/resorts-by-the-baagh">Resorts By The Baagh</Link>,{' '}
              <Link href="/wedding-venues/jim-corbett/winsome-resort-and-spa">Winsome Resort &amp; Spa</Link> and{' '}
              <Link href="/wedding-venues/jim-corbett/forest-vines-by-dls-hotels">Forest Vines by DLS Hotels</Link>{' '}
              are listed for up to 1,000 guests.
            </p>
            <p>
              One thing the guest range doesn&apos;t tell you is the number of rooms, and that&apos;s
              the figure that decides whether your out-of-town relatives can actually stay on site.
              Ask for it early.
            </p>

            <h3>Venues at a Glance</h3>
            <div className="venue-table-wrap" role="region" aria-label="Jim Corbett wedding venues at a glance" tabIndex={0}>
              <table className="venue-table">
                <thead>
                  <tr>
                    <th scope="col">Venue</th>
                    <th scope="col">Area</th>
                    <th scope="col">Guest range</th>
                  </tr>
                </thead>
                <tbody>
                  {cityVenues.map((venue) => (
                    <tr key={venue.slug}>
                      <td>{venue.name}</td>
                      <td>{jimCorbettVenueAreas[venue.slug]}</td>
                      <td>{venue.capacity.replace(' guests', '')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Jungle Theme Wedding Venues in Corbett</h2>
            <p>
              When couples ask for jungle theme wedding venues in Corbett, they usually mean one
              thing: they want the forest to be part of the wedding, not hidden behind a stage. That
              means an open-air mandap under real trees, natural wood and greenery, earthy colours,
              warm lanterns and long outdoor dining tables instead of a hall with a backdrop.
            </p>
            <p>
              It works well here because the setting does half the job. Good decor in Corbett is
              mostly about framing what&apos;s already there, not covering it up.
            </p>
            <p>
              There are ground rules, though. Properties near the forest often have stricter rules
              on loud music, fireworks and late-night noise, and some prefer decor that avoids
              plastic and heavy lighting. Ask each resort what&apos;s allowed before you fall in
              love with a concept. Check the lighting and seating plan after dark too, since the
              forest is right there. Our{' '}
              <Link href="/services/decor">decor</Link> and{' '}
              <Link href="/services/photography-film">photography and film</Link> teams can help you
              build a theme that works within those rules.
            </p>

            <h2>Jim Corbett Destination Wedding Cost: What You&apos;ll Actually Budget For</h2>
            <p>
              Listings on this page start from Rs 10 lakh, and that figure is only a starting
              point. The final Jim Corbett destination wedding cost depends on how many guests you
              invite, how many nights you stay and which dates you choose. A winter weekend can
              cost more than a weekday in a quieter month.
            </p>
            <p>
              It helps to split the budget into five parts: stay, food, decor, entertainment and
              travel. Stay is the room tariff for family and guests. Food is catering across every
              function. Decor covers the mandap, stage and styling for each event. Entertainment is
              music, DJ and performers. And travel is the part people forget, meaning the cars or
              buses that bring guests from Delhi or Pantnagar.
            </p>
            <p>
              Before you compare quotes, ask every resort the same few questions. Are rooms
              included or charged separately? Is there a minimum room booking? Can you bring your
              own decorators and caterers, and is there a fee for outside vendors? Two resorts with
              the same starting price can end up far apart once the answers come in. If you already
              have a number in mind, we&apos;ll suggest the resorts that fit it.
            </p>

            <h2>How to Compare Corbett Wedding Resorts Before You Visit</h2>
            <p>A few questions save a lot of regret later:</p>
            <ul>
              <li>Does the guest range match your real list, including the relatives who &quot;might come&quot;?</li>
              <li>How many rooms does the property have, and how many can be held for you?</li>
              <li>What is the plan if it rains or turns very cold?</li>
              <li>What are the music and end-time rules?</li>
              <li>How far is it from Ramnagar, and from the nearest station or airport?</li>
              <li>Are outside caterers and decorators allowed?</li>
              <li>Can you see the lawn at the hour your ceremony will actually happen?</li>
            </ul>
            <p>
              That last one is easy to forget. A lawn that looks perfect at noon can feel completely
              different at seven in the evening. If you can&apos;t visit, ask for a video walkthrough
              taken at the same time of day.
            </p>

            <h2>Plan Your Corbett Wedding With Weddings Vibe</h2>
            <p>
              Choosing between ten good resorts is harder than choosing between two. If you&apos;d
              like a second opinion, share your dates, guest count and rough budget with our
              planning team, and we&apos;ll shortlist the Jim Corbett wedding resorts that fit. We
              can also help coordinate venue visits, and connect you with{' '}
              <Link href="/services/decor">decor</Link>,{' '}
              <Link href="/services/photography-film">photography</Link> and{' '}
              <Link href="/services/catering">catering</Link> teams once the venue is fixed.
            </p>

            <h2>Questions About Wedding Venues in Jim Corbett</h2>
            {jimCorbettFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </article>
        ) : isUdaipur ? (
          <article className="seo-copy udaipur-seo">
            <p>
              Picture your baraat arriving while the evening light turns the Aravalli hills soft
              gold. Your nani has found the best chair, the dhol has started, and nobody wants to go
              indoors. That is the feeling people come to Udaipur for.
            </p>
            <p>
              But a beautiful photo cannot tell you whether 300 guests will fit, or where they will
              go if it rains. The right royal Udaipur wedding venue has to look good and work well.
              Start with your guest list, then fall in love with the view.
            </p>

            <h2>Why Couples Choose Udaipur</h2>
            <p>
              Udaipur lets the setting do half the decorating. Lake Pichola and Fateh Sagar give you
              water, the Aravallis give you a skyline, and the old city adds ghats, arches and
              narrow lanes full of colour. Your photos look like Rajasthan without a single prop.
            </p>
            <p>
              It is also a practical choice. Guests can fly into Maharana Pratap Airport, arrive by
              train at Udaipur City station or drive in. Share arrival times early, so pickups can
              be grouped and no mama ji is left waiting with three suitcases.
            </p>
            <p>
              October to March is the busy wedding season, with pleasant days and cool evenings.
              Summer is very hot, while the monsoon brings green hills and a real chance of rain.
              Whichever you pick, keep an indoor backup.
            </p>

            <h2>Lake View Wedding Venues in Udaipur</h2>
            <p>Some couples want the water right there in their pheras photos. If that is you, look first at Lake Pichola.</p>
            <ul>
              <li><Link href="/wedding-venues/udaipur/taj-lake-palace-udaipur">Taj Lake Palace</Link> sits in the middle of Lake Pichola, so arriving by boat becomes part of the celebration. Listed capacity: 50 to 500 guests.</li>
              <li><Link href="/wedding-venues/udaipur/the-oberoi-udaivilas">The Oberoi Udaivilas</Link> is on the bank of Pichola, at Haridas Ji Ki Magri. Listed capacity: 25 to 800 guests.</li>
              <li><Link href="/wedding-venues/udaipur/the-leela-palace-udaipur">The Leela Palace Udaipur</Link> is on Lake Pichola, outside Chandpole. Listed capacity: 10 to 750 guests.</li>
              <li><Link href="/wedding-venues/udaipur/sarasiruham-resort">Sarasiruham Resort</Link> offers a quieter address by Lake Bagela, near Eklingji. Listed capacity: 250 to 500 guests.</li>
            </ul>
            <p>Before you book, ask which spaces actually face the water. A lake address does not promise a lake view from every lawn or room.</p>

            <h2>Small Wedding Venues in Udaipur</h2>
            <p>A smaller wedding gives you time to sit with your cousins, eat your own wedding food and remember who came. Among small wedding venues in Udaipur, two are worth a close look.</p>
            <ul>
              <li><Link href="/wedding-venues/udaipur/raas-devigarh">Raas Devigarh</Link>, an 18th-century fort palace in Delwara, is listed for 80 to 150 guests.</li>
              <li><Link href="/wedding-venues/udaipur/fateh-garh-by-fateh-collection">Fateh Garh by Fateh Collection</Link>, on Sisarma Road, is listed for 50 to 250 guests.</li>
            </ul>
            <p>Ask how many rooms you can block. A venue may hold your guests for dinner but not for the night.</p>

            <h2>Resorts in Udaipur for Wedding Celebrations</h2>
            <p>Haldi at eleven, a nap at two, sangeet at eight. When everyone stays in one place, this kind of day becomes much easier. That is why families look at resorts in Udaipur for wedding functions spread over two or three days.</p>
            <ul>
              <li><Link href="/wedding-venues/udaipur/bamboosa-resort-and-spa">Bamboosa Resort and Spa</Link>, near Sajjangarh Bio Park: 60 to 600 guests.</li>
              <li><Link href="/wedding-venues/udaipur/ramee-royal-resort-and-spa">Ramee Royal Resort &amp; Spa</Link>, on the Udaipur-Ahmedabad Highway: 500 to 800 guests.</li>
            </ul>
            <p>Planning a very big guest list? <Link href="/wedding-venues/udaipur/holymont">Holymont</Link>, on NH 8, is listed for 1,250 to 1,500 guests.</p>

            <h2>Udaipur Destination Wedding Packages</h2>
            <p>Two packages with the same price can include very different things. When you compare Udaipur destination wedding packages, ask for each of these in writing:</p>
            <ul>
              <li>Number of rooms, nights and guests per room</li>
              <li>Meals covered, and the price for every extra plate</li>
              <li>Which lawns, halls or terraces you get, and for how many hours</li>
              <li>What décor, sound and lighting are included</li>
              <li>Charges for outside vendors, generators and boats</li>
              <li>Music timings, taxes, deposit and cancellation terms</li>
            </ul>

            <h2>Planning a Wedding Under 15 Lakh?</h2>
            <p>Be honest with the budget from day one. A 15 lakh plan usually calls for a short guest list, fewer functions and a simpler property. It is unlikely to cover a large celebration at a luxury lake palace.</p>
            <p>Three choices can help: pick a date outside the peak winter season, hold two functions in the same space, and keep the décor close to what the venue already offers. Then ask for a full quote, taxes included.</p>

            <h2>How to Shortlist Your Venue</h2>
            <ol>
              <li>Count your people. Separate the guests staying overnight from those coming for one function.</li>
              <li>Fix two or three dates. Flexibility gives you more venues to choose from.</li>
              <li>Set the full budget. Include rooms, food, décor, travel, taxes and a cushion for surprises.</li>
              <li>Visit at the right hour. A lawn that feels lovely at sunset may be harsh at noon.</li>
              <li>Walk like your eldest guest. Check steps, ramps, washrooms and the distance from room to mandap.</li>
              <li>Ask for plan B. See the indoor space yourself and confirm whether it costs extra.</li>
            </ol>

            <h2>A Sample Three-Day Wedding Plan</h2>
            <p>Day one: arrive and unwind. Welcome guests with a light lunch. Keep the mehendi relaxed, with folk music and plenty of seating, then end with an easy family dinner.</p>
            <p>Day two: colour and dancing. Begin with haldi in the morning sun. Leave the afternoon free for rest, and save everyone&apos;s energy for the sangeet.</p>
            <p>Day three: the big day. Start slowly. Plan the baraat, pheras and reception around your muhurat, and keep a quiet room where the couple can eat and breathe.</p>
            <p>This is only a starting point. Your family rituals should shape the schedule, not the other way round.</p>

            <h2>Give Every Function Its Own Mood</h2>
            <ul>
              <li>Mehendi: a shaded courtyard where guests can sit for hours</li>
              <li>Haldi: an open lawn that is easy to clean</li>
              <li>Sangeet: an indoor hall or a terrace with clear music timings</li>
              <li>Pheras: a spot checked at the same hour as your muhurat</li>
              <li>Reception: space for food, family photos and slow-walking elders</li>
            </ul>

            <h2>Tell Us Your Plan</h2>
            <p>Share your dates, guest count and budget with Weddings Vibe. Our planning team will help you compare venues, arrange a visit and work out what fits. One enquiry is enough to start.</p>

            <h2>FAQs</h2>
            {udaipurFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </article>
        ) : isDelhiNcr ? (
          <article className="seo-copy delhi-ncr-seo">
            <p>
              A Delhi wedding has its own clock. The Bua is stuck on the Ring Road, the cousins from
              Toronto have just landed, the dholwala is early and someone is already asking when
              dinner opens. A good venue keeps all of this from turning into your problem.
            </p>
            <p>
              That is why many families look at 5 star hotel wedding venues in Delhi. Rooms, food
              and function spaces can sit under one roof, so the couple spends less time making calls
              and more time being at their own wedding.
            </p>

            <h2>5 Star Hotel Wedding Venues in Delhi: Central and North</h2>
            <p>Want your wedding close to the heart of the capital? Begin here.</p>
            <ul>
              <li><Link href="/wedding-venues/delhi-ncr/the-imperial-new-delhi">The Imperial New Delhi</Link>, Janpath, Connaught Place: for families who love old-world character. Listed capacity: 150 to 1,000 guests.</li>
              <li><Link href="/wedding-venues/delhi-ncr/shangri-la-eros-new-delhi">Shangri-La New Delhi</Link>, Ashoka Road, Connaught Place: a central address that is handy for city guests. Listed capacity: 180 to 600 guests.</li>
              <li><Link href="/wedding-venues/delhi-ncr/the-leela-palace-chanakyapuri">The Leela Palace Chanakyapuri</Link>, Diplomatic Enclave: worth a look for anything from a close-knit ceremony to a mid-sized reception. Listed capacity: 25 to 350 guests.</li>
              <li><Link href="/wedding-venues/delhi-ncr/crowne-plaza-rohini">Crowne Plaza Rohini</Link>, Sector 10: useful when most of your family lives in North or West Delhi. Listed capacity: 35 to 500 guests.</li>
            </ul>

            <h2>Aerocity Wedding Venues</h2>
            <p>Aerocity suits the family whose guest list reads like a flight board. It sits beside Indira Gandhi International Airport, so out-of-town guests can reach their rooms without crossing the city.</p>
            <ul>
              <li><Link href="/wedding-venues/delhi-ncr/pullman-and-novotel-aerocity">Pullman and Novotel Aerocity</Link>: put it on your shortlist if the numbers are big. Listed capacity: 700 to 1,500 guests.</li>
              <li><Link href="/wedding-venues/delhi-ncr/roseate-house-aerocity">Roseate House</Link>: a better size for a tighter list. Listed capacity: 200 to 300 guests.</li>
            </ul>
            <p>Ask Aerocity wedding venues about baraat space early. Where the ghodi starts, how long the route is and whether fireworks are allowed should never be a last-day surprise.</p>

            <h2>Wedding Hotels Near Delhi Airport</h2>
            <p>Besides Aerocity, look at <Link href="/wedding-venues/delhi-ncr/the-roseate-delhi">The Roseate Delhi</Link> on NH 8, Samalkha. With a listed capacity of 50 to 200 guests, it fits couples who want a quieter, smaller celebration.</p>
            <p>When comparing wedding hotels near Delhi airport, check three things: which terminal your guests will use, whether pickups are included, and what early check-in costs. A 6 am arrival with no room ready can sour anyone&apos;s mood.</p>

            <h2>Wedding Venues in Vasant Kunj</h2>
            <p>Vasant Kunj works well when your people are spread between South Delhi and Gurugram. <Link href="/wedding-venues/delhi-ncr/the-grand-vasant-kunj">The Grand Vasant Kunj</Link>, on Nelson Mandela Marg, is listed for 70 to 1,000 guests, which leaves room for both a small function and a large reception.</p>
            <p>While comparing wedding venues in Vasant Kunj, visit around your function time. You will learn more about traffic, parking and entry queues in one evening than from any brochure.</p>

            <h2>Farmhouse Wedding Venues in South Delhi</h2>
            <p>Some families want open sky, long lawns and a mandap with space to breathe. For that mood, explore farmhouse wedding venues in South Delhi, especially around Chhatarpur and Mehrauli.</p>
            <p><Link href="/wedding-venues/delhi-ncr/the-tivoli">The Tivoli</Link>, on Chhatarpur Mandir Road, is a venue in this belt to consider, listed for 60 to 1,500 guests.</p>
            <p>Before booking any farmhouse, ask:</p>
            <ul>
              <li>Does it have valid permission to host weddings?</li>
              <li>How many cars can park, and is valet included?</li>
              <li>Is the power backup enough for lights, heaters and sound?</li>
              <li>Where will everyone go if it rains?</li>
              <li>When must outdoor music stop?</li>
            </ul>

            <h2>Hotel or Farmhouse: Which Feels Like You?</h2>
            <div className="venue-table-wrap" role="region" aria-label="Hotel and farmhouse wedding comparison" tabIndex={0}>
              <table className="venue-table">
                <thead>
                  <tr>
                    <th scope="col">What matters</th>
                    <th scope="col">5 star hotel</th>
                    <th scope="col">Farmhouse</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Guest stay</td><td>Rooms on site</td><td>Often needs separate rooms</td></tr>
                  <tr><td>Weather</td><td>Indoor halls available at many</td><td>Needs a covered backup</td></tr>
                  <tr><td>Vendors</td><td>May limit outside vendors</td><td>Often more freedom</td></tr>
                  <tr><td>Mood</td><td>Polished and managed</td><td>Open and customised</td></tr>
                </tbody>
              </table>
            </div>
            <p>These are general patterns. Confirm each point with the venue.</p>

            <h2>Plan Around Delhi&apos;s Seasons</h2>
            <p>Winter is the favorite, but December and January evenings get cold, and fog can delay flights. Keep heaters ready and ask guests not to land at the last minute. Air quality can also be poor in early winter, so think of elders and children before planning everything outdoors. From April to June, choose indoor halls or late evenings.</p>

            <h2>Give Each Function a Home</h2>
            <ul>
              <li>Mehendi: comfortable seats, good light and snacks within reach</li>
              <li>Haldi: a lawn or terrace where nobody worries about yellow stains</li>
              <li>Sangeet: a ballroom with a proper stage and rehearsal time</li>
              <li>Pheras: a calm corner that matches your muhurat</li>
              <li>Reception: easy entry, spread-out food counters and space for photos</li>
            </ul>

            <h2>Tell Us Your Guest List</h2>
            <p>Share your dates, headcount, area and budget with Weddings Vibe. Our planning team will help you shortlist venues and arrange visits. One enquiry is all it takes to begin.</p>

            <h2>FAQs</h2>
            {delhiNcrFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </article>
        ) : (
          <section className="seo-copy">
            <h2>Questions about wedding venues in {city.name}</h2>
            {city.faqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </section>
        )}
        {cityVenues.length > 0 && <VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />}
      </div>
    </section>
  );
}
