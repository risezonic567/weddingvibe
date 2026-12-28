// One-time UI migration for city venue pages.
const fs = require('fs');
const file = process.argv[2];
if (!file) { console.log('page.js ka path do'); process.exit(1); }

const original = fs.readFileSync(file, 'utf8');
const crlf = original.includes('\r\n');
let code = original.replace(/\r\n/g, '\n');
if (code.includes('function Bands(')) { console.log('Ye file pehle hi update ho chuki hai. Kuch nahi badla.'); process.exit(1); }

function find(re, what) {
  const all = [...code.matchAll(new RegExp(re.source, 'g'))];
  if (all.length !== 1) { console.log(`STOP: "${what}" ${all.length} baar mila. File bilkul nahi badli.`); process.exit(1); }
  return all[0];
}

const imports = `import { Children, cloneElement } from 'react';
import { Cormorant_Garamond } from 'next/font/google';
`;

const helpers = `const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['600', '700'] });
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

`;

const top = `  return (
    <div className="bg-[#fffaf3] text-[#3d2b2f] [&_.py-10]:!bg-[#5e1830]">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\\\u003c') }}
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
            : \`Wedding venues in \${city.name}\`}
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
            : isGoa ? \`Planning a beach wedding in Goa? Here are \${cityVenues.length} Goa wedding venues across North and South Goa, with guest capacities from 14 to 2,000. Compare them below, then send one enquiry and our team will arrange a free planning call and a shortlist.\`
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
            afterFirstSix={<VenueQuiz source={\`destination-\${citySlug}\`} defaultCity={city.name} />}
          />
        ) : (
          <>
            <p className="mb-4 text-center">We are adding venues in this destination. Share your requirement and we will send options within 24 hours.</p>
            <VenueQuiz source={\`destination-\${citySlug}\`} defaultCity={city.name} />
          </>
        )}
        <div className="mt-8 rounded-lg border border-[#e6c477] bg-white p-6 text-center">
          <p className={serif.className + ' mb-3 text-2xl text-[#5e1830]'}>Looking for a smaller budget?</p>
          <Link href="/contact" className="inline-block rounded-full bg-[#8f2a47] px-6 py-3 font-bold !text-white">Tell us your budget, we&apos;ll suggest options</Link>
        </div>
      </div>

      <Bands>
`;

const bottom = `      </Bands>
      {cityVenues.length > 0 && (
        <div className={box + ' py-10'}>
          <VenueQuiz source={\`destination-\${citySlug}\`} defaultCity={city.name} />
        </div>
      )}
    </div>
  );
}
`;

const boxes = `
            <div className="my-5 grid gap-3 text-center sm:grid-cols-5">
              {[['Stay', 'Room tariff for family and guests.'], ['Food', 'Catering across every function.'], ['Decor', 'Mandap, stage and styling for each event.'], ['Entertainment', 'Music, DJ and performers.'], ['Travel', 'Cars or buses from Delhi or Pantnagar.']].map(([head, text]) => (
                <div key={head} className="rounded-lg border border-[#e6c477] bg-white p-3">
                  <strong className="text-[#5e1830]">{head}</strong>
                  <p>{text}</p>
                </div>
              ))}
            </div>`;

const start = find(/ {2}return \(\n\s*<section className="sec">/, 'return section');
const article = find(/[ \t]*\{isJimCorbett \? \(\n\s*<article/, 'isJimCorbett article');
const end = find(/[ \t]*\{cityVenues\.length > 0 && <VenueQuiz/, 'last VenueQuiz');
const fn = find(/export default async function CityVenuesPage/, 'CityVenuesPage');
const cost = find(/It helps to split the budget into five parts[\s\S]*?<\/p>/, 'cost paragraph');
const costEnd = cost.index + cost[0].length;

code = imports
  + code.slice(0, fn.index) + helpers
  + code.slice(fn.index, start.index) + top
  + code.slice(article.index, costEnd) + boxes
  + code.slice(costEnd, end.index) + bottom;

fs.writeFileSync(file + '.backup', original);
fs.writeFileSync(file, crlf ? code.replace(/\n/g, '\r\n') : code);
console.log('Ho gaya. Purani file yahan bachi hai: ' + file + '.backup');
