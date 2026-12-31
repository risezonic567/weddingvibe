import { Children, cloneElement } from 'react';
import { Cormorant_Garamond } from 'next/font/google';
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

const rishikeshFaqs = [
  {
    question: 'How do I choose among Rishikesh wedding venues?',
    answer: 'Fix your guest count, rooms, meals and budget first. Then compare written quotes with the same inclusions, because the lowest starting price may not give the lowest final bill.',
  },
  {
    question: 'What is the cost of a destination wedding in Rishikesh?',
    answer: 'It varies with the venue, guest count, dates, rooms, food and décor. Ask for a complete quote with taxes before comparing options.',
  },
  {
    question: 'Which venues suit 100 guests?',
    answer: 'JuSTa Rasa Retreat & Spa, Taj Rishikesh Resort & Spa and Hotel Indira Nikunj have listed capacities that include 100 guests. Prices differ widely, so check each quote.',
  },
  {
    question: 'Can we serve non-vegetarian food or alcohol?',
    answer: 'Do not assume so. Many places in Rishikesh restrict both. Confirm the venue’s policy in writing before booking.',
  },
  {
    question: 'How early should we book?',
    answer: 'Try to start 6 to 10 months ahead, especially for popular muhurats and weekends.',
  },
  {
    question: 'Can you help arrange a venue visit?',
    answer: 'Yes. Share your dates and guest count in an enquiry, and our planning team can help coordinate a visit.',
  },
];

const jaipurFaqs = [
  {
    question: 'What are the best palace wedding venues in Jaipur?',
    answer: 'There is no single best one, because it really comes down to how many guests you are inviting and how much you want to spend. Rambagh Palace, The JaiBagh Palace, The Raj Palace, Bhanwar Singh Palace and Mundota Palace are the palaces we work with. If you tell us your dates and guest count, we can tell you which of them will actually be available and comfortable for your wedding.',
  },
  {
    question: 'How much does a destination wedding in Jaipur cost?',
    answer: 'For the venues listed on our site, planning starts at around Rs 10 lakh. Where you end up depends on how many rooms your guests need, how many days you are celebrating and how much décor you want. A three-day palace wedding with outstation guests will cost far more than a two-day wedding at a resort. Ask for a quote that spells out what is included before you compare anything.',
  },
  {
    question: 'Are heritage hotels in Jaipur a good choice for a wedding?',
    answer: 'Yes, if you want the royal look without the scale of a big palace. They suit small and medium guest lists really well, and the building itself saves you a lot on décor. One thing to check is how many people fit in each space, since the mandap lawn is often smaller than the hotel’s overall capacity.',
  },
  {
    question: 'Is Tonk road a good area for a wedding?',
    answer: 'Yes, it’s close to the airport so people arriving at different times can get there. Also the Anantara Jewel Bagh and Novotel Jaipur are on this stretch and both have enough space for big functions.',
  },
  {
    question: 'Can you arrange for us to visit a venue in Jaipur?',
    answer: 'Yes, that is a big part of what we do. Send us the dates you are considering and roughly how many guests are coming, and we will line up visits to two or three venues in a single trip so you are not running around the city for days.',
  },
];

const uttarakhandFaqs = [
  {
    question: 'Why is Uttarakhand popular for destination weddings?',
    answer: 'It’s within driving distance of Delhi NCR, the weather is cooler than the plains for much of the year, and the settings are very different from a city venue. You also get a mix of hill, river and forest locations in one state.',
  },
  {
    question: 'Which are the best Uttarakhand destination wedding venues?',
    answer: 'It depends on your guest count and the feel you want. Mussoorie suits hill views, Dehradun suits easy access, Rishikesh and Haridwar suit a riverside setting, and Jim Corbett suits a resort stay by the forest. Tell us your dates and we’ll narrow it down.',
  },
  {
    question: 'Are hill station wedding venues in Uttarakhand good for big weddings?',
    answer: 'They work best for small and mid-size guest lists. Road width and parking in places like Mussoorie limit how many vehicles can reach the venue. For a very large wedding, Dehradun or a Corbett resort with big lawns is usually easier.',
  },
  {
    question: 'Are wedding resorts in Uttarakhand suitable for multi-day functions?',
    answer: 'Yes. Most have rooms and event spaces on one property, so mehendi, sangeet and the wedding can happen in the same place. Check the room count against your guest list first.',
  },
  {
    question: 'What do Uttarakhand wedding packages include?',
    answer: 'It varies by resort. Packages usually cover the venue and rooms, and some add food, decor or event support. Always ask for the inclusions in writing before you compare prices.',
  },
];

const jaisalmerFaqs = [
  {
    question: 'How do I choose a wedding venue in Jaisalmer?',
    answer: "Fix your guest count and dates first, because that alone cuts the list down fast. After that it comes down to feel: a palace in the old city, a resort with everything under one roof, or a property out on the Sam road. Send us the basics and we'll narrow it to a few venues worth visiting.",
  },
  {
    question: 'Which Jaisalmer venues suit a desert-style wedding?',
    answer: 'Properties along the Jaisalmer–Sam–Dhanana Road, such as Suryagarh, Jaisalkot and Taj Gorbandh Palace, are popular for desert-style celebrations. They are a drive from the city centre, so think about guest transfers before you fall for the view.',
  },
  {
    question: 'Which resorts can handle a big guest list?',
    answer: 'SKK The Fern lists up to 3,000 guests, Jaisalmer Marriott Resort & Spa up to 2,000, and Chokhi Dhani The Palace Hotel up to 1,500. Ask about capacity for each function separately, since a seated dinner holds fewer people than a standing reception.',
  },
  {
    question: 'How much does a wedding in Jaisalmer cost?',
    answer: 'Venues here start from around Rs 10 lakh, but that is only the starting point. Room nights, decor, food and getting guests to Jaisalmer can change the total a lot, so ask for an itemised quote before you compare.',
  },
  {
    question: 'When should we plan the wedding?',
    answer: 'Between October and March. The weather is pleasant then, while summer heat makes outdoor events hard. Winter dates fill up early, so talk to venues a few months ahead.',
  },
  {
    question: 'Can you help us visit venues before booking?',
    answer: "We can. Share your dates and guest count, and we'll line up visits at the venues on your shortlist.",
  },
];

const goaFaqs = [
  {
    question: 'How do I choose a wedding venue in Goa?',
    answer: "Start with your dates and guest count, then decide between North and South Goa. South is quieter and has most of the large resorts here, while North keeps you near the action. Share your plan with us and we'll shortlist a few venues worth visiting.",
  },
  {
    question: 'Which are the best beach wedding venues in Goa?',
    answer: "On this page, Novotel Goa Dona Sylvia Resort, Caravela Beach Resort, Royal Orchid Beach Resort & Spa and ITC Grand Goa have beach addresses in South Goa, and Resort Rio is near Baga Beach in the north. Always confirm whether the ceremony can happen on the sand or only on the venue's lawn.",
  },
  {
    question: 'Are North Goa wedding resorts good for big weddings?',
    answer: 'Some are. Resort Rio lists up to 1,600 guests and La Calypso up to 900, while Grand Hyatt Goa tops out at 600. For very large guest lists, check capacity for each function separately.',
  },
  {
    question: 'Why choose South Goa beach wedding venues?',
    answer: 'It is generally calmer than the north, and the resorts here have more room. Caravela Beach Resort goes up to 2,000 guests, and ITC Grand Goa and Taj Exotica suit smaller, more private weddings.',
  },
  {
    question: 'What do Goa destination wedding packages include?',
    answer: 'It depends on the resort. Some cover only venue and catering, others add rooms, decor and coordination. Ask for an itemised list so you can compare packages fairly.',
  },
  {
    question: 'When is the best time for a wedding in Goa?',
    answer: 'November to February. It is pleasant but busy, so book early. Monsoon, from June to September, is a poor time for outdoor events.',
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
    title: 'Rishikesh Wedding Venues | Weddings Vibe',
    description: 'Explore Rishikesh wedding venues, understand destination wedding costs and find options for 100 guests. Send one enquiry for a shortlist.',
  },
  jaipur: {
    title: 'Palace Wedding Venues in Jaipur | Weddings Vibe',
    description: 'Compare palace wedding venues in Jaipur, heritage hotels, Tonk Road resorts and Amer venues. Costs start from Rs 10 lakh. Get a free shortlist.',
  },
  uttarakhand: {
    title: 'Uttarakhand Destination Wedding Venues | Weddings Vibe',
    description: 'Compare Uttarakhand destination wedding venues in Mussoorie, Rishikesh, Dehradun, Haridwar and Corbett. Send one enquiry for a free shortlist.',
  },
  jaisalmer: {
    title: 'Jaisalmer Destination Wedding Venues | Weddings Vibe',
    description: 'Compare 15 Jaisalmer destination wedding venues, from palaces to desert resorts. Check guest capacity and send one enquiry for a free planning call.',
  },
  goa: {
    title: 'Beach Wedding Venues in Goa | Weddings Vibe',
    description: 'Compare 10 beach wedding venues in Goa across North and South Goa. Check guest capacity and send one enquiry for a free planning call and shortlist.',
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

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['600', '700'] });
const box = 'mx-auto w-full max-w-[1100px] px-5 sm:px-8';
const Ornament = () => <div aria-hidden="true" className="mb-2 text-center tracking-[1em] text-[#c9972f]">❖✿❖</div>;

const base = '[&_h2]:mb-4 [&_h2]:text-center [&_h2]:text-3xl [&_h2]:leading-tight [&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-center [&_h3]:text-xl [&_h3]:font-bold [&_p]:mb-4 [&_p]:leading-7 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2 [&_a]:underline';
const light = '[&_h2]:text-[#5e1830] [&_h3]:text-[#5e1830] [&_a]:!text-[#8f2a47]';
const dark = 'bg-[#1f3d2b] text-[#f4ecd8] [&_h2]:!text-[#f0d28a] [&_a]:!text-[#f0d28a]';
const extras = '[&_th]:!bg-[#8f2a47] [&_th]:!text-white [&_th]:p-3 [&_td]:border-b [&_td]:border-[#eadfd6] [&_td]:p-3 [&_table]:w-full [&_table]:bg-white [&_table]:text-left [&_details]:mb-3 [&_details]:rounded-xl [&_details]:border [&_details]:border-[#e6c477] [&_details]:bg-white [&_details]:p-4 [&_summary]:font-bold';

function Bands({ children }) {
  const groups = [];
  Children.toArray(children.props.children).forEach((el) => {
    if (el.type === 'h2' || !groups.length) groups.push([]);
    const props = el.type === 'h2' ? { className: serif.className } : el.type === 'details' ? { open: true } : null;
    groups.at(-1).push(props ? cloneElement(el, props) : el);
  });

  return (
    <article>
      {groups.map((group, i) => {
        const isDark = String(group[0].props?.children).includes('Jungle');
        const tone = isDark ? dark : (i % 2 ? 'bg-[#f8ebe2] ' : 'bg-[#fffaf3] ') + light;
        return (
          <section key={i} className={['py-12', base, extras, tone].join(' ')}>
            <div className="mx-auto w-full max-w-[860px] px-5">
              <Ornament />
              {group}
            </div>
          </section>
        );
      })}
    </article>
  );
}

export default async function CityVenuesPage({ params }) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) notFound();

  const cityVenues = getVenuesByCity(city.slug);
  const isJimCorbett = citySlug === 'jim-corbett';
  const isUdaipur = citySlug === 'udaipur';
  const isDelhiNcr = citySlug === 'delhi-ncr';
  const isRishikesh = citySlug === 'rishikesh';
  const isJaipur = citySlug === 'jaipur';
  const isUttarakhand = citySlug === 'uttarakhand';
  const isJaisalmer = citySlug === 'jaisalmer';
  const isGoa = citySlug === 'goa';
  const jimCorbettSeo = citySeo['jim-corbett'];
  const udaipurSeo = citySeo['udaipur'];
  const delhiNcrSeo = citySeo['delhi-ncr'];
  const rishikeshSeo = citySeo['rishikesh'];
  const jaipurSeo = citySeo.jaipur;
  const uttarakhandSeo = citySeo.uttarakhand;
  const jaisalmerSeo = citySeo.jaisalmer;
  const goaSeo = citySeo.goa;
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
      : isRishikesh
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
                '@id': `${baseUrl}/wedding-venues/rishikesh#webpage`,
                url: `${baseUrl}/wedding-venues/rishikesh`,
                name: rishikeshSeo.title,
                description: rishikeshSeo.description,
                inLanguage: 'en-IN',
                publisher: { '@id': `${baseUrl}/#organization` },
                breadcrumb: { '@id': `${baseUrl}/wedding-venues/rishikesh#breadcrumb` },
                mainEntity: { '@id': `${baseUrl}/wedding-venues/rishikesh#venues` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${baseUrl}/wedding-venues/rishikesh#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
                  { '@type': 'ListItem', position: 3, name: 'Rishikesh', item: `${baseUrl}/wedding-venues/rishikesh` },
                ],
              },
              {
                '@type': 'ItemList',
                '@id': `${baseUrl}/wedding-venues/rishikesh#venues`,
                name: 'Wedding venues in Rishikesh',
                numberOfItems: 5,
                itemListElement: [
                  ['justa-rasa-retreat-and-spa-rishikesh', 'JuSTa Rasa Retreat & Spa, Rishikesh', 'Mohan Chatti'],
                  ['taj-rishikesh-resort-and-spa-uttarakhand', 'Taj Rishikesh Resort & Spa, Uttarakhand', 'Singthali, near Pebble Beach, Byasi'],
                  ['hotel-indira-nikunj', 'Hotel Indira Nikunj', 'Unit No. 46, Sivananda Ashram Road, Shisham Jhari, Muni Ki Reti'],
                  ['the-grand-shiva-resort-and-spa', 'The Grand Shiva Resort and Spa', 'Shivpuri-Rishikesh Highway near GREEF Camp, Bawani, Badrinath Highway'],
                  ['the-westin-resort-and-spa-himalayas', 'The Westin Resort & Spa, Himalayas', 'Khasra No. 605, Narendra Nagar, Sakalana'],
                ].map(([slug, name, streetAddress], index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  item: {
                    '@type': 'EventVenue',
                    name,
                    url: `${baseUrl}/wedding-venues/rishikesh/${slug}`,
                    address: {
                      '@type': 'PostalAddress',
                      streetAddress,
                      addressLocality: 'Rishikesh',
                      addressRegion: 'Uttarakhand',
                      addressCountry: 'IN',
                    },
                  },
                })),
              },
              {
                '@type': 'FAQPage',
                '@id': `${baseUrl}/wedding-venues/rishikesh#faq`,
                mainEntity: rishikeshFaqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ],
          }
      : isJaipur
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${baseUrl}/wedding-venues/jaipur#webpage`,
                url: `${baseUrl}/wedding-venues/jaipur`,
                name: jaipurSeo.title,
                description: jaipurSeo.description,
                inLanguage: 'en-IN',
                isPartOf: { '@id': `${baseUrl}/#website` },
                about: { '@id': `${baseUrl}/#business` },
                breadcrumb: { '@id': `${baseUrl}/wedding-venues/jaipur#breadcrumb` },
                mainEntity: { '@id': `${baseUrl}/wedding-venues/jaipur#venues` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${baseUrl}/wedding-venues/jaipur#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
                  { '@type': 'ListItem', position: 3, name: 'Jaipur', item: `${baseUrl}/wedding-venues/jaipur` },
                ],
              },
              {
                '@type': 'ItemList',
                '@id': `${baseUrl}/wedding-venues/jaipur#venues`,
                name: 'Wedding venues in Jaipur',
                numberOfItems: cityVenues.length,
                itemListElement: cityVenues.map((venue, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: venue.name,
                  url: `${baseUrl}/wedding-venues/jaipur/${venue.slug}`,
                })),
              },
              {
                '@type': 'FAQPage',
                '@id': `${baseUrl}/wedding-venues/jaipur#faq`,
                mainEntity: jaipurFaqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ],
          }
      : isUttarakhand
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'CollectionPage',
                '@id': `${baseUrl}/wedding-venues/uttarakhand#webpage`,
                url: `${baseUrl}/wedding-venues/uttarakhand`,
                name: uttarakhandSeo.title,
                description: uttarakhandSeo.description,
                inLanguage: 'en-IN',
                isPartOf: { '@id': `${baseUrl}/#website` },
                about: { '@id': `${baseUrl}/#business` },
                breadcrumb: { '@id': `${baseUrl}/wedding-venues/uttarakhand#breadcrumb` },
                mainEntity: { '@id': `${baseUrl}/wedding-venues/uttarakhand#venues` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${baseUrl}/wedding-venues/uttarakhand#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
                  { '@type': 'ListItem', position: 3, name: 'Uttarakhand', item: `${baseUrl}/wedding-venues/uttarakhand` },
                ],
              },
              {
                '@type': 'ItemList',
                '@id': `${baseUrl}/wedding-venues/uttarakhand#venues`,
                name: 'Uttarakhand destination wedding venues',
                numberOfItems: cityVenues.length,
                itemListElement: cityVenues.map((venue, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: venue.name,
                  url: `${baseUrl}/wedding-venues/uttarakhand/${venue.slug}`,
                })),
              },
              {
                '@type': 'FAQPage',
                '@id': `${baseUrl}/wedding-venues/uttarakhand#faq`,
                mainEntity: uttarakhandFaqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ],
          }
      : isJaisalmer
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${baseUrl}/#organization`,
                name: 'Weddings Vibe',
                url: `${baseUrl}/`,
                logo: { '@type': 'ImageObject', url: `${baseUrl}/images/logo.png` },
                email: 'celebrate@weddingsvibe.com',
                telephone: '+91-9266730494',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road',
                  addressLocality: 'Delhi',
                  postalCode: '110045',
                  addressCountry: 'IN',
                },
                contactPoint: [
                  {
                    '@type': 'ContactPoint',
                    telephone: '+91-9266730494',
                    contactType: 'customer service',
                    areaServed: 'IN',
                    availableLanguage: ['English', 'Hindi'],
                  },
                  {
                    '@type': 'ContactPoint',
                    telephone: '+91-9310540905',
                    contactType: 'customer service',
                    areaServed: 'IN',
                    availableLanguage: ['English', 'Hindi'],
                  },
                ],
                sameAs: [
                  'https://instagram.com/weddingsvibe',
                  'https://www.facebook.com/weddingsvibee',
                  'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg',
                  'https://in.pinterest.com/weddingsvibe01',
                ],
              },
              {
                '@type': 'WebSite',
                '@id': `${baseUrl}/#website`,
                url: `${baseUrl}/`,
                name: 'Weddings Vibe',
                publisher: { '@id': `${baseUrl}/#organization` },
              },
              {
                '@type': 'CollectionPage',
                '@id': `${baseUrl}/wedding-venues/jaisalmer#webpage`,
                url: `${baseUrl}/wedding-venues/jaisalmer`,
                name: jaisalmerSeo.title,
                description: jaisalmerSeo.description,
                inLanguage: 'en-IN',
                isPartOf: { '@id': `${baseUrl}/#website` },
                about: { '@id': `${baseUrl}/#organization` },
                primaryImageOfPage: { '@type': 'ImageObject', url: `${baseUrl}/images/venues/jaisalmer.jpeg` },
                breadcrumb: { '@id': `${baseUrl}/wedding-venues/jaisalmer#breadcrumb` },
                mainEntity: { '@id': `${baseUrl}/wedding-venues/jaisalmer#venuelist` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${baseUrl}/wedding-venues/jaisalmer#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
                  { '@type': 'ListItem', position: 3, name: 'Jaisalmer', item: `${baseUrl}/wedding-venues/jaisalmer` },
                ],
              },
              {
                '@type': 'ItemList',
                '@id': `${baseUrl}/wedding-venues/jaisalmer#venuelist`,
                name: 'Jaisalmer destination wedding venues',
                numberOfItems: cityVenues.length,
                itemListOrder: 'https://schema.org/ItemListUnordered',
                itemListElement: cityVenues.map((venue, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: venue.name,
                  url: `${baseUrl}/wedding-venues/jaisalmer/${venue.slug}`,
                })),
              },
              {
                '@type': 'FAQPage',
                '@id': `${baseUrl}/wedding-venues/jaisalmer#faq`,
                isPartOf: { '@id': `${baseUrl}/wedding-venues/jaisalmer#webpage` },
                mainEntity: jaisalmerFaqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ],
          }
      : isGoa
        ? {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${baseUrl}/#organization`,
                name: 'Weddings Vibe',
                url: `${baseUrl}/`,
                logo: { '@type': 'ImageObject', url: `${baseUrl}/images/logo.png` },
                email: 'celebrate@weddingsvibe.com',
                telephone: '+91-9266730494',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road',
                  addressLocality: 'Delhi',
                  postalCode: '110045',
                  addressCountry: 'IN',
                },
                contactPoint: [
                  {
                    '@type': 'ContactPoint',
                    telephone: '+91-9266730494',
                    contactType: 'customer service',
                    areaServed: 'IN',
                    availableLanguage: ['English', 'Hindi'],
                  },
                  {
                    '@type': 'ContactPoint',
                    telephone: '+91-9310540905',
                    contactType: 'customer service',
                    areaServed: 'IN',
                    availableLanguage: ['English', 'Hindi'],
                  },
                ],
                sameAs: [
                  'https://instagram.com/weddingsvibe',
                  'https://www.facebook.com/weddingsvibee',
                  'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg',
                  'https://in.pinterest.com/weddingsvibe01',
                ],
              },
              {
                '@type': 'WebSite',
                '@id': `${baseUrl}/#website`,
                url: `${baseUrl}/`,
                name: 'Weddings Vibe',
                publisher: { '@id': `${baseUrl}/#organization` },
              },
              {
                '@type': 'CollectionPage',
                '@id': `${baseUrl}/wedding-venues/goa#webpage`,
                url: `${baseUrl}/wedding-venues/goa`,
                name: goaSeo.title,
                description: goaSeo.description,
                inLanguage: 'en-IN',
                isPartOf: { '@id': `${baseUrl}/#website` },
                about: { '@id': `${baseUrl}/#organization` },
                primaryImageOfPage: { '@type': 'ImageObject', url: `${baseUrl}/images/venues/goa.jpeg` },
                breadcrumb: { '@id': `${baseUrl}/wedding-venues/goa#breadcrumb` },
                mainEntity: { '@id': `${baseUrl}/wedding-venues/goa#venuelist` },
              },
              {
                '@type': 'BreadcrumbList',
                '@id': `${baseUrl}/wedding-venues/goa#breadcrumb`,
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
                  { '@type': 'ListItem', position: 2, name: 'Wedding Venues', item: `${baseUrl}/wedding-venues` },
                  { '@type': 'ListItem', position: 3, name: 'Goa', item: `${baseUrl}/wedding-venues/goa` },
                ],
              },
              {
                '@type': 'ItemList',
                '@id': `${baseUrl}/wedding-venues/goa#venuelist`,
                name: 'Beach wedding venues in Goa',
                numberOfItems: cityVenues.length,
                itemListOrder: 'https://schema.org/ItemListUnordered',
                itemListElement: cityVenues.map((venue, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: venue.name,
                  url: `${baseUrl}/wedding-venues/goa/${venue.slug}`,
                })),
              },
              {
                '@type': 'FAQPage',
                '@id': `${baseUrl}/wedding-venues/goa#faq`,
                isPartOf: { '@id': `${baseUrl}/wedding-venues/goa#webpage` },
                mainEntity: goaFaqs.map(({ question, answer }) => ({
                  '@type': 'Question',
                  name: question,
                  acceptedAnswer: { '@type': 'Answer', text: answer },
                })),
              },
            ],
          }
        : null;

  return (
    <div className="bg-[#fffaf3]">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      )}

      <header className="bg-[#511022] px-5 py-12 text-center text-[#fff7ed]">
        <p className="text-sm font-bold tracking-wide">WEDDING VENUES IN {city.name.toUpperCase()}</p>
        <h1 className={serif.className + ' mb-3 text-4xl !text-[#f0d28a] sm:text-5xl'}>
          {isUdaipur ? 'Find Your Royal Udaipur Wedding Venue'
            : isDelhiNcr ? '5 Star Hotel Wedding Venues in Delhi'
            : isRishikesh ? 'Rishikesh Wedding Venues in India'
            : isJaipur ? 'Palace Wedding Venues in Jaipur'
            : isUttarakhand ? 'Uttarakhand Destination Wedding Venues'
            : isJaisalmer ? 'Jaisalmer Destination Wedding Venues'
            : isGoa ? 'Beach Wedding Venues in Goa'
            : `Wedding venues in ${city.name}`}
        </h1>
        <Ornament />
        <p>{cityVenues.length} wedding {cityVenues.length === 1 ? 'venue' : 'venues'} in {city.name}</p>
        <p className="mx-auto mb-5 max-w-[640px] leading-7">
          {isJimCorbett ? 'Forest resorts, open lawns and celebrations at the edge of Corbett National Park. Pick a setting and tell our planning team what you have in mind.'
            : isUdaipur ? 'Picture your baraat arriving while the evening light turns the Aravalli hills soft gold. Find a royal setting that looks beautiful and works for your guest list.'
            : isDelhiNcr ? 'A Delhi wedding has its own clock. Find a venue that keeps rooms, food and function spaces together, so the celebration stays your focus.'
            : isRishikesh ? 'Explore riverside and resort settings in Rishikesh, compare listed capacities and tell our planning team what you have in mind.'
            : isJaipur ? 'Compare palace wedding venues, heritage hotels, Tonk Road resorts and Amer venues by guest capacity, budget and style.'
            : isUttarakhand ? 'Compare destination wedding venues across Mussoorie, Rishikesh, Dehradun, Haridwar and Jim Corbett.'
            : isJaisalmer ? 'Compare 15 Jaisalmer venues, from heritage palaces to desert resorts, by guest capacity and setting.'
            : isGoa ? `Planning a beach wedding in Goa? Here are ${cityVenues.length} Goa wedding venues across North and South Goa, with guest capacities from 14 to 2,000. Compare them below, then send one enquiry and our team will arrange a free planning call and a shortlist.`
            : city.intro}
        </p>
        <Link href="/contact" className="inline-block rounded-full bg-[#edc968] px-6 py-3 font-bold !text-[#511022]">Plan my wedding</Link>
      </header>

      <div className={box + ' py-12'}>
        {isJimCorbett && (
          <>
            <Ornament />
            <h2 className={serif.className + ' mb-6 text-center text-3xl !text-[#5e1830]'}>Choose your mandap by the forest</h2>
          </>
        )}
        {cityVenues.length ? (
          <VenueInfiniteGrid
            venues={cityVenues}
            cityName={city.name}
            variant="actions"
            afterFirstSix={<VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />}
          />
        ) : (
          <>
            <p className="mb-4 text-center">We are adding venues in this destination. Share your requirement and we will send options within 24 hours.</p>
            <VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />
          </>
        )}
        <div className="mt-8 rounded-lg border border-[#e6c477] bg-white p-6 text-center">
          <p className={serif.className + ' mb-3 text-2xl text-[#5e1830]'}>Looking for a smaller budget?</p>
          <Link href="/contact" className="inline-block rounded-full bg-[#8f2a47] px-6 py-3 font-bold !text-white">Tell us your budget, we&apos;ll suggest options</Link>
        </div>
      </div>

      <Bands>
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
            <div className="my-5 grid gap-3 text-center sm:grid-cols-5">
              {[['Stay', 'Room tariff for family and guests.'], ['Food', 'Catering across every function.'], ['Decor', 'Mandap, stage and styling for each event.'], ['Entertainment', 'Music, DJ and performers.'], ['Travel', 'Cars or buses from Delhi or Pantnagar.']].map(([head, text]) => (
                <div key={head} className="rounded-lg border border-[#e6c477] bg-white p-3">
                  <strong className="text-[#5e1830]">{head}</strong>
                  <p>{text}</p>
                </div>
              ))}
            </div>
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
        ) : isRishikesh ? (
          <article className="seo-copy rishikesh-seo">
            <p>
              Rishikesh is one of India&apos;s most magical wedding destinations, situated along the
              banks of the Ganges and cradled in the Himalayan foothills. It is a place of great
              beauty with a very spiritual feel and a number of luxury riverside resorts to choose
              from. It can be a dream destination for a wedding.
            </p>
            <p>
              Whether you are planning an intimate ceremony by the river, a luxury resort wedding
              or a multi-day destination wedding, Rishikesh has venues with different settings and
              capacities. It offers a mix of natural beauty and comfortable accommodation.
            </p>

            <h2>How to Choose Rishikesh Wedding Venues</h2>
            <p>
              The cheapest quote is not always the best one. A low room rate loses its charm if every
              guest needs a taxi, or if the rain backup costs extra. Judge each venue by the final
              bill, not the first number you hear.
            </p>
            <p>
              Before you call anyone, write down three things: how many people will stay overnight,
              how many meals you will serve and the one thing you will not compromise on. It may be
              the river, the food or simply keeping everyone together.
            </p>

            <h2>Ganga View Wedding Resort Rishikesh: Look Before You Book</h2>
            <p>
              Searching for a Ganga view wedding resort Rishikesh families will love? Remember that
              “near the Ganga” and “facing the Ganga” are two different promises.
            </p>
            <p>On your visit, stand exactly where the mandap will go and check:</p>
            <ul>
              <li>Can you see the river from this spot, sitting down?</li>
              <li>Which rooms face the water, and do they cost more?</li>
              <li>How many steps or slopes lie between the rooms and the lawn?</li>
              <li>What time does the light fade in your wedding month?</li>
              <li>Where do the pheras move if it rains or turns windy?</li>
            </ul>

            <h2>Wedding Venues in Rishikesh for 100 Guests</h2>
            <p>
              A hundred guests is a lovely number: big enough for a lively sangeet, small enough to
              greet everyone by name. These listed venues are good places to start:
            </p>
            <div className="venue-table-wrap" role="region" aria-label="Rishikesh wedding venues for 100 guests" tabIndex={0}>
              <table className="venue-table">
                <thead>
                  <tr>
                    <th scope="col">Venue</th>
                    <th scope="col">Area</th>
                    <th scope="col">Listed capacity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><Link href="/wedding-venues/rishikesh/justa-rasa-retreat-and-spa-rishikesh">JuSTa Rasa Retreat &amp; Spa</Link></td>
                    <td>Mohan Chatti</td>
                    <td>80 to 200 guests</td>
                  </tr>
                  <tr>
                    <td><Link href="/wedding-venues/rishikesh/taj-rishikesh-resort-and-spa-uttarakhand">Taj Rishikesh Resort &amp; Spa</Link></td>
                    <td>Singthali, Byasi</td>
                    <td>100 to 250 guests</td>
                  </tr>
                  <tr>
                    <td><Link href="/wedding-venues/rishikesh/hotel-indira-nikunj">Hotel Indira Nikunj</Link></td>
                    <td>Muni Ki Reti</td>
                    <td>100 to 500 guests</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Planning a slightly bigger list? <Link href="/wedding-venues/rishikesh/the-grand-shiva-resort-and-spa">The Grand Shiva Resort and Spa</Link>,
              near Shivpuri, is listed for 150 to 250 guests. For a very large celebration,{' '}
              <Link href="/wedding-venues/rishikesh/the-westin-resort-and-spa-himalayas">The Westin Resort &amp; Spa, Himalayas</Link>,
              is listed for 750 to 1,000 guests.
            </p>
            <p>Capacity is not the same as a comfortable stay. Ask how many rooms are actually available for your dates.</p>

            <h2>Destination Wedding in Rishikesh Cost</h2>
            <p>
              The cost of a destination wedding in Rishikesh depends mostly on rooms, meals, the
              property you choose and your dates. Here is a simple way to estimate food alone.
            </p>
            <p>
              Guests × meals × price per plate. For 100 guests, five meals and an example rate of
              ₹1,000 a plate, food comes to ₹5 lakh. This is only an illustration, not a venue
              quote, and taxes may be extra. Luxury resorts may charge several times this rate.
            </p>
            <p>Then add:</p>
            <ul>
              <li>Rooms for each night</li>
              <li>Décor, mandap, sound and lights</li>
              <li>Photography, makeup and entertainment</li>
              <li>Travel from Delhi, Dehradun or Haridwar</li>
              <li>Power backup, permissions and taxes</li>
              <li>A small cushion for last-minute needs</li>
            </ul>

            <h2>Smart Ways to Save Without Looking Like You Saved</h2>
            <ul>
              <li>Choose a weekday if your muhurat allows it.</li>
              <li>Hold two functions in one space with a quick change of décor.</li>
              <li>Let the hills and river be the backdrop, and spend less on tall sets.</li>
              <li>Serve a shorter menu that is cooked really well.</li>
              <li>Keep the guest list to people who truly know you both.</li>
            </ul>

            <h2>Know the Local Rules Early</h2>
            <p>
              Rishikesh is a holy town. Many venues serve only vegetarian food, and alcohol is
              restricted in many places. Policies can differ from property to property, so get the
              food, bar, music timing and fire rules in writing before paying an advance.
            </p>

            <h2>Getting Your Guests There</h2>
            <p>
              The nearest airport is Dehradun&apos;s Jolly Grant. Many families from Delhi NCR travel
              by road, and Haridwar is a handy railway stop. Resorts further up the hills take longer
              to reach, so try to bring guests in before dark.
            </p>

            <h2>A Two-Day Plan That Breathes</h2>
            <p>
              Day one: check in, a slow lunch, mehendi in the afternoon and a cosy sangeet after
              sunset.
            </p>
            <p>
              Day two: morning haldi, time to rest, then baraat, pheras and dinner around your
              muhurat.
            </p>
            <p>
              October to April is generally the more comfortable season, though winter nights are
              cold. During the monsoon, hill roads and outdoor plans can be disrupted.
            </p>

            <h2>Tell Us What Matters to You</h2>
            <p>
              Share your dates, guest count and budget with Weddings Vibe. Our planning team will
              help you shortlist venues and arrange visits. Start with one enquiry.
            </p>

            <h2>FAQs</h2>
            {rishikeshFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </article>
        ) : isJaipur ? (
          <article className="seo-copy jaipur-seo">
            <h2>Palace Wedding Venues in Jaipur</h2>
            <p>
              Jaipur is one of the few cities where the wedding venue itself becomes part of the
              story. Pink sandstone walls, carved courtyards, hilltop forts and a winter sky that
              stays clear for weeks. If you are looking at palace wedding venues in Jaipur, you are
              choosing from properties that were once royal residences and now host weddings of
              every size.
            </p>
            <p>
              Weddings Vibe works with {cityVenues.length} venues across the city, from full palaces
              to airport-side resorts. We help you compare them on guest capacity, budget and style,
              so you do not have to chase each hotel separately.
            </p>

            <h2>Palace Venues for a Royal Wedding</h2>
            <p>
              Rambagh Palace on Bhawani Singh Road is the one most couples dream about first.
              Beyond it, you have <Link href="/wedding-venues/jaipur/the-jaibagh-palace">The JaiBagh Palace</Link> and{' '}
              <Link href="/wedding-venues/jaipur/the-raj-palace-jaipur">The Raj Palace</Link> in the
              Amer belt, <Link href="/wedding-venues/jaipur/bhanwar-singh-palace-jaipur">Bhanwar Singh Palace</Link> in Bagru
              and <Link href="/wedding-venues/jaipur/mundota-palace">Mundota Palace</Link>, a short
              drive from the city.
            </p>
            <p>
              Each suits a different wedding. The JaiBagh Palace is listed for 150 to 1,800 guests,
              so it can host a very big celebration. Some of the others work better for a close
              family wedding where everyone stays on the property.
            </p>
            <p>
              What you get at a palace is more than scenery. It is a baraat entry, a courtyard for
              the pheras, lawns for the evening functions and rooms for the family, all in one place.
              What you should ask about is the fine print: fixed caterers, décor restrictions and
              music timings.
            </p>

            <h2>Why Couples Choose Jaipur</h2>
            <p>
              It is easy to reach. The city has a well-connected airport, and Delhi is a long but
              manageable drive. There is a deep supply of hotels, so a large wedding can usually
              stay together instead of being scattered across town.
            </p>
            <p>
              The weather helps too. October to March is mild and ideal for outdoor functions.
              Summers are very hot, and monsoon dates need an indoor backup, so most couples plan
              around winter.
            </p>

            <h2>Jaipur Destination Wedding Cost</h2>
            <p>
              Most couples ask about the Jaipur destination wedding cost before anything else. For
              the Jaipur venues we list, planning starts from around Rs 10 lakh, and the final figure
              depends on how big and how long the wedding is.
            </p>
            <p>Here is what moves the number:</p>
            <ul>
              <li>Guest count and room blocks. Stay is usually the biggest cost for multi-day weddings.</li>
              <li>Catering. Many palaces require their own caterer.</li>
              <li>Décor. A palace needs less styling than a plain banquet hall.</li>
              <li>Dates. Peak winter dates cost more than February or March.</li>
            </ul>
            <p>
              Always ask each venue what its quote includes. Two quotes that look alike can differ
              by lakhs once rooms, taxes and extras are added. We compare them line by line for you.
            </p>

            <h2>Heritage Hotels in Jaipur for Wedding Events</h2>
            <p>
              If you want the royal feel in a smaller package, heritage hotels in Jaipur for
              wedding celebrations are a good fit. Think jharokhas, courtyards and Rajasthani
              detailing, with a warmer, more personal atmosphere.
            </p>
            <p>
              <Link href="/wedding-venues/jaipur/mundota-palace">Mundota Palace</Link> and{' '}
              <Link href="/wedding-venues/jaipur/bhanwar-singh-palace-jaipur">Bhanwar Singh Palace</Link> suit weddings
              where the family wants to stay together for two or three days. One thing to check is
              capacity by function area. A property may host a large total number, but the mandap
              lawn or dining hall can be smaller, so ask for figures per space.
            </p>

            <h2>Wedding Resorts on Tonk Road Jaipur</h2>
            <p>
              For space and convenience, look at the wedding resorts on Tonk Road Jaipur, around
              Sitapura. The area is close to the airport, which helps when guests land on different
              flights through the day.
            </p>
            <p>
              <Link href="/wedding-venues/jaipur/anantara-jewel-bagh-jaipur">Anantara Jewel Bagh Jaipur</Link> takes
              30 to 1,200 guests and offers a modern luxury setting with Rajasthani touches.{' '}
              <Link href="/wedding-venues/jaipur/novotel-jaipur">Novotel Jaipur</Link> on NH 12 lists
              1,000 to 2,000 guests, which makes it one of the best options for very large weddings.
              Expect wide lawns, big banquet halls and easy parking, with more freedom on décor and
              vendors than at most palaces.
            </p>

            <h2>Wedding Venues in Amer Jaipur</h2>
            <p>
              Wedding venues in Amer Jaipur give you a setting at the foot of the hills, near Amer
              Fort. Sunset ceremonies here photograph beautifully.
            </p>
            <p>
              <Link href="/wedding-venues/jaipur/taj-amer">Taj Amer</Link> in Kunda hosts 150 to 700
              guests, and The JaiBagh Palace and The Raj Palace sit in the same area. It is quieter
              than the city centre, which is great for haldi, mehendi and open-air ceremonies. Plan
              guest transport carefully, as the drive from the airport takes time, and keep heaters
              or covered seating ready for cold winter nights.
            </p>

            <h2>City Hotels for Larger Weddings</h2>
            <p>
              When you need dependable service and big banquet spaces, Jaipur&apos;s city hotels do
              the job well. <Link href="/wedding-venues/jaipur/jaipur-marriott-hotel">Jaipur Marriott</Link> takes
              10 to 750 guests, <Link href="/wedding-venues/jaipur/holiday-inn-jaipur">Holiday Inn Jaipur</Link> and{' '}
              <Link href="/wedding-venues/jaipur/le-meridien-jaipur">Le Meridien Jaipur</Link> go up
              to 1,500, <Link href="/wedding-venues/jaipur/fairmont-jaipur">Fairmont Jaipur</Link>{' '}
              suits 500 to 700, and <Link href="/wedding-venues/jaipur/itc-rajputana">ITC Rajputana</Link>{' '}
              works for 250 to 500 guests.
            </p>

            <h2>Picking the Right Space for Each Function</h2>
            <p>
              Haldi and mehendi feel best in daylight gardens or courtyards. A sangeet needs a large
              stage and good sound. The pheras deserve your most beautiful space, and the reception
              can happen in any well-lit banquet hall.
            </p>
            <p>
              Many couples use two venues, a palace for the ceremony and a larger hotel for the
              reception. It adds a short drive but gives you the best of both.
            </p>

            <h2>Compare Venues with Weddings Vibe</h2>
            <p>
              We shortlist Jaipur venues by guest count, dates, budget and the look you want. We
              compare what each package includes, point out restrictions and help arrange visits.
              Share your details and we will send you a few right options instead of a long list.
            </p>
            <p>
              <Link className="btn btn-outline" href="/contact">Get a free venue shortlist</Link>
            </p>

            <h2>Frequently Asked Questions</h2>
            {jaipurFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </article>
        ) : isUttarakhand ? (
          <article className="seo-copy uttarakhand-seo">
            <h2>Uttarakhand Destination Wedding Venues</h2>
            <p>
              A lot of Delhi families land in Uttarakhand when they want a destination wedding
              without booking flights. Dehradun, Haridwar and Rishikesh are a few hours&apos; drive
              from Delhi NCR, and Mussoorie and Jim Corbett aren&apos;t much further. Once you get
              there, you have mountains, a river or forest around you instead of a city banquet hall.
            </p>
            <p>
              This page lists the Uttarakhand destination wedding venues we work with in Mussoorie,
              Rishikesh, Dehradun, Haridwar and Jim Corbett. Open any venue to see its guest capacity
              and starting price. Then send us one enquiry and we&apos;ll come back with a shortlist
              that fits your dates and guest count.
            </p>

            <h2>Which Part of Uttarakhand Suits Your Wedding?</h2>
            <h3>Mussoorie and the hills</h3>
            <p>
              If you want proper hill station wedding venues in Uttarakhand, this is where most
              people start. Evenings are cool and the valley views do half the decor work for you.
              The trade-off is narrow roads and limited parking, so it suits small and mid-size guest
              lists better than a 600-person baraat.{' '}
              <Link href="/wedding-venues/uttarakhand/hotel-highland-resort-by-dls-hotels">
                Hotel Highland Resort by DLS Hotels
              </Link>{' '}
              is one of the venues we list here.
            </p>

            <h3>Dehradun</h3>
            <p>
              This is the easiest to reach, since Jolly Grant airport is close and the train and
              road links are good. It also has the most hotels to choose from.{' '}
              <Link href="/wedding-venues/uttarakhand/hotel-elara">Hotel Elara</Link> in Rajpur and{' '}
              <Link href="/wedding-venues/uttarakhand/pebbles-resort">Pebbles Resort</Link> are two
              options on our list.
            </p>

            <h3>Rishikesh</h3>
            <p>
              This is best for a quieter wedding by the Ganga, with close family and fewer
              functions. Check the rules before you plan the menu and the music. Parts of Rishikesh
              have restrictions on liquor and non-veg food, and venues differ.
            </p>

            <h3>Haridwar</h3>
            <p>
              Choose it if the religious setting matters to your family. Haridwar is a vegetarian,
              no-liquor town in practice, so confirm what the venue allows before you plan your
              sangeet and cocktail evening.{' '}
              <Link href="/wedding-venues/uttarakhand/dls-park-grace-haridwar">DLS Park Grace</Link>{' '}
              is our Haridwar listing.
            </p>

            <h3>Jim Corbett</h3>
            <p>
              This is the resort-by-the-forest option, and it works well as a weekend-away wedding.{' '}
              <Link href="/wedding-venues/uttarakhand/forest-vines-by-dls-hotels">
                Forest Vines by DLS Hotels
              </Link>{' '}
              and{' '}
              <Link href="/wedding-venues/uttarakhand/trideus-the-wild-fraser-corbett">
                Trideus The Wild Fraser Corbett
              </Link>{' '}
              are listed with us. Ask about night music and sound limits, because rules near the
              national park are stricter than in a city.
            </p>

            <h2>Wedding Resorts in Uttarakhand: Why Most Couples Pick One</h2>
            <p>
              Most families end up choosing from the wedding resorts in Uttarakhand, and the reason
              is simple. Rooms, lawns, banquet hall and food are on one property. Nobody has to be
              shuttled between a hotel and a venue on a hill road at midnight, which matters a lot
              when your guests include grandparents.
            </p>
            <p>Before you shortlist a resort, ask these:</p>
            <ul>
              <li>How many rooms does it have, and how many guests can stay on site?</li>
              <li>Can you bring your own decorator and caterer, or is it in-house only?</li>
              <li>What is the indoor backup if it rains or turns cold?</li>
              <li>What are the music and baraat timing limits?</li>
            </ul>

            <h2>Uttarakhand Wedding Packages</h2>
            <p>
              Packages vary a lot from one resort to another. Some include only the venue and rooms,
              while others add food and basic decor. So compare what&apos;s inside each package, not
              just the headline price. If a package leaves out decor, photography, mehendi or music,
              we can arrange those through our team, so you don&apos;t have to hunt for vendors in a
              city you don&apos;t know.
            </p>

            <h2>When to Plan Your Wedding</h2>
            <p>
              October, November, March and April are the safest months, with pleasant weather and
              open roads. December and January are cold, so evening functions need heaters and a
              covered backup. Avoid July to September if you can, because monsoon landslides can
              block roads and delay guests. May and June are comfortable in the hills, but
              they&apos;re peak tourist months, so expect traffic.
            </p>

            <h2>What to Sort Out Before You Book</h2>
            <ul>
              <li>Guest travel: Check the road time for elderly guests, and whether buses can reach the venue.</li>
              <li>Room count: Confirm how many rooms you actually get at the quoted price.</li>
              <li>Weather backup: Ask where the ceremony moves if it rains.</li>
              <li>Local permissions: Check the rules on music, fireworks and open flames.</li>
            </ul>

            <h2>How Weddings Vibe Helps</h2>
            <p>
              You tell us your city, dates, guest count and budget. We contact venues for you, share
              the details and can set up site visits for your shortlist. The first call is free, and
              you have one point of contact from shortlist to booking. Tell us what you have in mind
              and we&apos;ll take it from there.
            </p>
            <p>
              <Link className="btn btn-outline" href="/contact">Get a free venue shortlist</Link>
            </p>

            <h2>Frequently Asked Questions</h2>
            {uttarakhandFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </article>
        ) : isJaisalmer ? (
          <article className="seo-copy jaisalmer-seo">
            <h2>Jaisalmer Destination Wedding Venues</h2>
            <p>
              Planning a Jaisalmer destination wedding? Here are 15 venues across the old city and
              the Sam road, from heritage palaces to large resorts, with guest capacities ranging
              from 35 to 3,000. Compare them below, then send one enquiry and our team will set up
              a free planning call and a shortlist.
            </p>

            <h2>How to Shortlist Jaisalmer Destination Wedding Venues</h2>
            <p>
              Start with your guest count, because it removes half the list immediately. For an
              intimate wedding, <Link href="/wedding-venues/jaisalmer/hotel-heritage-inn-jaisalmer">Hotel Heritage Inn</Link> (50 to 150 guests)
              is the most compact option here, while <Link href="/wedding-venues/jaisalmer/taj-gorbandh-palace">Taj Gorbandh Palace</Link> (35 to 1,500)
              and <Link href="/wedding-venues/jaisalmer/himmatgarh-palace-heritage-boutique-hotel">Himmatgarh Palace Heritage Boutique Hotel</Link> (70 to 1,000)
              work well for smaller or mid-sized gatherings. If your list crosses a thousand, look at{' '}
              <Link href="/wedding-venues/jaisalmer/jaisalmer-marriott-resort-and-spa">Jaisalmer Marriott Resort &amp; Spa</Link> (180 to 2,000)
              or <Link href="/wedding-venues/jaisalmer/skk-the-fern-jaisalmer">SKK The Fern</Link> (150 to 3,000).
            </p>
            <p>
              Then decide what you want the setting to feel like. Palace and fort properties such
              as <Link href="/wedding-venues/jaisalmer/welcomheritage-mandir-palace">WelcomHeritage Mandir Palace</Link> and{' '}
              <Link href="/wedding-venues/jaisalmer/hotel-lal-garh-fort-and-palace">Hotel Lal Garh Fort and Palace</Link>{' '}
              suit couples who want the old-city atmosphere. Resorts along the highway suit families
              who want everything on one campus.
            </p>

            <h2>Desert Wedding Venues in Jaisalmer</h2>
            <p>
              Several venues sit along the Jaisalmer–Sam–Dhanana Road, where the landscape opens
              up into the Thar. <Link href="/wedding-venues/jaisalmer/suryagarh-jaisalmer">Suryagarh</Link> (Kahala Phata),{' '}
              <Link href="/wedding-venues/jaisalmer/jaisalkot">Jaisalkot</Link> (Kuldhara turn) and{' '}
              <Link href="/wedding-venues/jaisalmer/taj-gorbandh-palace">Taj Gorbandh Palace</Link> (near Ram Kund)
              are among the options on that stretch. If a sunset ceremony with open sky behind you
              is the picture in your head, this is the area to focus on.
            </p>
            <p>
              A few practical points. These venues are outside the main town, so plan guest
              transfers and keep the gap between events realistic. Winter nights get cold, so
              arrange warm layers or heaters for the evening functions. And ask each venue about a
              covered backup for the ceremony, since desert wind can be unpredictable.
            </p>

            <h2>Jaisalmer Wedding Resorts for Multi-Day Weddings</h2>
            <p>
              If your wedding runs over two or three days, a resort keeps everything in one place:
              rooms, banquet space, lawns and catering.{' '}
              <Link href="/wedding-venues/jaisalmer/chokhi-dhani-the-palace-hotel-jaisalmer">Chokhi Dhani The Palace Hotel</Link> (100 to 1,500 guests),{' '}
              Jaisalmer Marriott Resort &amp; Spa, <Link href="/wedding-venues/jaisalmer/storii-by-itc-hotels-jaisalmer">Storii by ITC Hotels</Link> and{' '}
              <Link href="/wedding-venues/jaisalmer/club-mahindra-jaisalmer">Club Mahindra</Link> are worth comparing here.
            </p>
            <p>
              Before you shortlist, ask how many rooms are actually available for your dates,
              whether outside decor teams and caterers are allowed, and what the music timings are
              for outdoor events. Those answers decide more than the brochure does.
            </p>

            <h2>Jaisalmer Wedding Cost</h2>
            <p>
              Venues on this page start from around Rs 10 lakh, but the final figure depends on what
              you add to it. The biggest drivers are guest count, number of room nights, season,
              decor, catering and the cost of getting guests to Jaisalmer. A heritage palace and a
              large resort will price very differently even for the same guest list.
            </p>
            <p>
              When you compare quotes, ask for them itemised. A package that looks cheaper often
              leaves out rooms, decor or power backup. Our team can ask venues for like-for-like
              quotes so the comparison is fair. You can also look at our{' '}
              <Link href="/services/decor">decor</Link>,{' '}
              <Link href="/services/catering">catering</Link> and{' '}
              <Link href="/services/photography-film">photography and film</Link> services to plan
              the rest of the budget.
            </p>

            <h2>When to Plan Your Jaisalmer Wedding</h2>
            <p>
              October to March is the comfortable season, with pleasant days and cool evenings.
              Summers are very hot, so most couples avoid them. Good dates in winter go early, so
              start talking to venues several months ahead. Jaisalmer is also far from most big
              cities, so check current flight and train options for your guests while you fix dates.
            </p>

            <h2>Not Sure Which Venue Fits?</h2>
            <p>
              Tell us your dates, guest count and budget through one enquiry. We will suggest the
              venues that actually fit, arrange visits and help you compare them side by side.
            </p>
            <p>
              <Link className="btn btn-outline" href="/contact">Plan my wedding</Link>
            </p>

            <h2>FAQs</h2>
            {jaisalmerFaqs.map((faq) => (
              <details className="faq-item" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </article>
        ) : isGoa ? (
          <article className="seo-copy goa-seo">
            <h2>North Goa or South Goa: Which Side Suits Your Wedding?</h2>
            <p>
              Most of the venues on this page sit in South Goa.{' '}
              <Link href="/wedding-venues/goa/novotel-goa-dona-sylvia-resort">Novotel Goa Dona Sylvia Resort</Link> (Cavelossim),{' '}
              <Link href="/wedding-venues/goa/caravela-beach-resort">Caravela Beach Resort</Link> (Varca),{' '}
              <Link href="/wedding-venues/goa/kenilworth-resort-and-spa">Kenilworth Resort &amp; Spa</Link> and{' '}
              <Link href="/wedding-venues/goa/royal-orchid-beach-resort-and-spa">Royal Orchid Beach Resort &amp; Spa</Link> (both Utorda),{' '}
              <Link href="/wedding-venues/goa/itc-grand-goa">ITC Grand Goa</Link> (Arossim),{' '}
              <Link href="/wedding-venues/goa/taj-exotica-resort-and-spa">Taj Exotica Resort &amp; Spa</Link> (Benaulim) and{' '}
              <Link href="/wedding-venues/goa/alila-diwa-goa">Alila Diwa Goa</Link> (Majorda) cover a quieter stretch of coast.
              That doesn&apos;t mean small weddings only. Caravela lists up to 2,000 guests, and
              Novotel and Kenilworth go up to 1,500. If you want South Goa beach wedding venues
              with room to spread out, this is where to look.
            </p>
            <p>
              North Goa is the livelier side. <Link href="/wedding-venues/goa/resort-rio">Resort Rio</Link> near Baga Beach
              (30 to 1,600 guests) and <Link href="/wedding-venues/goa/la-calypso">La Calypso</Link> on Baga Road in Calangute
              (50 to 900) put you close to the nightlife, which suits a sangeet or cocktail night
              that people will want to continue afterwards. <Link href="/wedding-venues/goa/grand-hyatt-goa">Grand Hyatt Goa</Link> at
              Bambolim (30 to 600) is not a beach address, so it fits couples who care more about
              the resort setting than sand underfoot. These North Goa wedding resorts are busier,
              and traffic around Baga and Calangute can slow guest movement.
            </p>
            <p>
              One practical point: moving a wedding party between North and South Goa can easily
              take more than an hour each way. Pick a side and stay on it.
            </p>

            <h2>Beach Wedding Venues in Goa: What to Check Before You Book</h2>
            <p>
              Several addresses here are on or beside the beach, including Cavelossim, Varca,
              Utorda, Arossim and Baga. But &quot;beachfront&quot; can mean three different things: a
              lawn overlooking the sand, a deck at the water&apos;s edge, or a ceremony on the sand
              itself. Ask which one your venue offers, and whether a sand ceremony needs extra
              permission or has timing limits.
            </p>
            <p>
              Goa&apos;s coast faces west, so a late-afternoon ceremony catches the light over the
              Arabian Sea. Check the sunset time for your month and plan the vows around it. Keep a
              covered or indoor backup ready, because wind and a sudden shower can happen outside
              peak winter. And ask about music cut-off times early, since they decide how your
              sangeet and reception are planned.
            </p>

            <h2>Goa Destination Wedding Packages: Read What&apos;s Inside</h2>
            <p>
              Many resorts offer wedding packages, but the contents differ a lot. One may cover
              only the venue and food, another may add rooms, decor and coordination. When you
              compare Goa destination wedding packages, go line by line: number of room nights,
              minimum guest guarantee, whether outside decorators, caterers and photographers are
              allowed, and what happens to the price if the guest count changes.
            </p>
            <p>
              We can request like-for-like quotes from the venues on your shortlist. If you want one
              team handling the rest, our <Link href="/services/decor">decor</Link>,{' '}
              <Link href="/services/catering">catering</Link>,{' '}
              <Link href="/services/photography-film">photography and film</Link> and{' '}
              <Link href="/services/dj-music">DJ and music</Link> services can be added.
            </p>

            <h2>What a Wedding in Goa Costs</h2>
            <p>
              Venues on this page start from around Rs 10 lakh, and that is a starting point, not a
              final figure. Guest count, room nights, season, decor and catering move the total. The
              weeks around Christmas and New Year are the most expensive and the hardest to book.
              If your budget is tighter, tell us. Different dates or a smaller guest list can open
              up more options.
            </p>

            <h2>When to Plan a Goa Wedding</h2>
            <p>
              November to February is the most comfortable stretch and also the busiest. From March
              it turns hot and humid, and the monsoon between June and September brings heavy rain
              that makes beach events impractical. Goa has two airports, Dabolim in the south and
              Mopa in the north, so check which one is closer to your venue and book guest flights
              early for peak dates.
            </p>

            <h2>Not Sure Where to Start?</h2>
            <p>
              Tell us your dates, guest count and budget in one enquiry. We will suggest the venues
              that fit, arrange visits and compare them with you.
            </p>
            <p>
              <Link className="btn btn-outline" href="/contact">Plan my wedding</Link>
            </p>

            <h2>FAQs</h2>
            {goaFaqs.map((faq) => (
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
      </Bands>
      {cityVenues.length > 0 && (
        <div className={box + ' py-10'}>
          <VenueQuiz source={`destination-${citySlug}`} defaultCity={city.name} />
        </div>
      )}
    </div>
  );
}
