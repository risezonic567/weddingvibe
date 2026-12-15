import Link from 'next/link';
import { cities } from '@data/venues';
import { services } from '@/data/content';
import { weddingImages } from '@/data/wedding-images';
import { EnquiryForm, ImageBox } from '@/components/Site';
import { site } from '@/data/site';

const baseUrl = 'https://weddingsvibe.com';
const decorService = services.find((service) => service.slug === 'decor');
const decorImage = weddingImages.decor;

const decorIdeas = [
  {
    name: 'Fresh floral mandap',
    description: 'Marigold, rose, tuberose and jasmine, built up in layers. It smells wonderful and photographs warm, which is why it suits daytime and traditional ceremonies so well.',
  },
  {
    name: 'Palace-inspired mandap',
    description: 'Carved pillars, heavy drapes and brass or gold accents. It belongs in heritage venues, especially in Udaipur and Jaipur, where the building already sets the mood.',
  },
  {
    name: 'Pastel and minimal',
    description: 'Soft white, blush and sage with clean lines. A good choice for smaller guest lists and morning ceremonies.',
  },
  {
    name: 'Garden and greenery',
    description: 'Foliage, hanging greens and lanterns. It works best on lawns, like the ones you’ll find in Uttarakhand and around Jim Corbett.',
  },
  {
    name: 'Beachfront mandap',
    description: 'Light fabric, bamboo or driftwood frames and flowers that can handle sea wind. This is the Goa classic.',
  },
  {
    name: 'Chandelier and crystal',
    description: 'Made for evening ceremonies indoors, where the lighting does half the work.',
  },
  {
    name: 'Temple-style mandap',
    description: 'Carved frames and traditional pillars for families who want the ceremony to feel rooted in ritual.',
  },
];

const destinationNotes = [
  ['Goa', 'Open-air setups need to handle wind, so the structure matters as much as the flowers.'],
  ['Udaipur and Jaipur', 'Palace and heritage venues already have strong character, so decor works with the architecture instead of covering it.'],
  ['Jaisalmer', 'Daytime heat and evening dust shape the material choices, and warm lighting after sunset does a lot.'],
  ['Rishikesh, Jim Corbett and Uttarakhand', 'Natural settings suit greenery and softer palettes, and the real planning is getting materials to the site.'],
];

const functionDecor = [
  ['Haldi', 'Marigold, yellow tones and relaxed seating.'],
  ['Mehendi', 'Low seating, bright cushions and colourful drapes.'],
  ['Sangeet', 'Stage design, lighting and dance floor styling.'],
  ['Ceremony', 'The mandap, aisle and entrance.'],
  ['Reception', 'The stage, photo backdrop and table styling.'],
];

const processSteps = [
  'Tell us your city, date and guest count.',
  'We hold a design consultation and share theme ideas.',
  'You get a written quote that lists every inclusion.',
  'Our team handles setup and breakdown, and a coordinator is available on the wedding day.',
];

const decorFaqs = [
  {
    question: 'What are the latest wedding mandap decoration ideas in India?',
    answer: 'Floral mandaps, palace-inspired designs, pastel minimal setups, garden themes, beach mandaps and chandelier designs are the ones couples ask for most. The right one depends on your venue and the time of your ceremony.',
  },
  {
    question: 'Do you provide destination wedding decor across India?',
    answer: 'Yes. We plan decor in Goa, Udaipur, Jaipur, Jaisalmer, Rishikesh, Jim Corbett, Uttarakhand and Delhi NCR.',
  },
  {
    question: 'What decides the floral wedding decor price?',
    answer: 'The type of flowers, how much is installed, venue size and the season. Local seasonal flowers cost less than imported ones, and a full setup with an entrance and aisle costs more than a mandap alone.',
  },
  {
    question: 'What decides the wedding stage decoration cost?',
    answer: 'Stage size, backdrop material, lighting, furniture and any customisation. We list each item in your written quote so you can see where the money goes.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': `${baseUrl}/services/decor#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
        { '@type': 'ListItem', position: 3, name: 'Decor', item: `${baseUrl}/services/decor` },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${baseUrl}/services/decor#webpage`,
      url: `${baseUrl}/services/decor`,
      name: 'Wedding Mandap Decoration Ideas & Decor in India | Weddings Vibe',
      description: 'Explore wedding mandap decoration ideas, floral decor and stage design across India. Weddings Vibe plans decor around your venue and quotes in writing.',
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${baseUrl}/#website` },
      breadcrumb: { '@id': `${baseUrl}/services/decor#breadcrumb` },
      about: { '@id': `${baseUrl}/#business` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${baseUrl}${decorImage}` },
    },
    {
      '@type': 'Article',
      '@id': `${baseUrl}/services/decor#article`,
      headline: 'Wedding Mandap Decoration Ideas, Planned Around Your Venue',
      description: 'Wedding mandap decoration ideas, floral decor price factors, stage decoration cost and destination wedding decor in India, explained by Weddings Vibe.',
      image: `${baseUrl}${decorImage}`,
      datePublished: '2026-12-15',
      dateModified: '2026-12-15',
      inLanguage: 'en-IN',
      author: {
        '@type': 'Organization',
        name: 'Weddings Vibe',
        url: `${baseUrl}/`,
      },
      publisher: { '@id': `${baseUrl}/#business` },
      mainEntityOfPage: { '@id': `${baseUrl}/services/decor#webpage` },
      keywords: 'wedding mandap decoration ideas, destination wedding decor india, floral wedding decor price, wedding stage decoration cost',
    },
    {
      '@type': 'FAQPage',
      '@id': `${baseUrl}/services/decor#faq`,
      mainEntity: decorFaqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

export default function DecorServicePage() {
  return (
    <div className="services-page decor-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <section className="service-hero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / Decor
          </p>
          <h1>Wedding Mandap Decoration Ideas, Planned Around Your Venue</h1>
          <p>Decor starts from ₹{decorService.from.toLocaleString('en-IN')}. Written quote before you commit.</p>
          <div className="decor-hero-actions">
            <Link className="btn" href="#decor-quote">Get a free quote</Link>
            <a className="btn" href={`https://wa.me/${site.whatsapp}`}>Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <nav className="service-chips" aria-label="Wedding services">
        <div className="wrap">
          <Link className="chip" href="/services">All services</Link>
          {services.map((service) => (
            <Link
              className={`chip${service.slug === 'decor' ? ' active' : ''}`}
              href={`/services/${service.slug}`}
              aria-current={service.slug === 'decor' ? 'page' : undefined}
              key={service.slug}
            >
              {service.name}
            </Link>
          ))}
        </div>
      </nav>

      <section className="sec decor-ideas-section">
        <div className="wrap">
          <p>
            The mandap is where the pheras happen and where most of your photographs will be taken,
            so it&apos;s the one piece of decor nobody wants to get wrong. The tricky part is that a
            design that looks perfect on Pinterest can look flat in a courtyard in Jaipur, or get
            lost on a big lawn in Rishikesh.
          </p>
          <p>
            At Weddings Vibe, we start with the venue, the guest count and the time of the ceremony,
            and only then pick a mandap that suits all three.
          </p>

          <h2 className="h2">Wedding Mandap Decoration Ideas We&apos;re Asked for Most</h2>
          <p className="sub">The styles couples ask for most.</p>
          <div className="decor-ideas-grid">
            {decorIdeas.map((idea) => (
              <article className="card decor-idea-card" key={idea.name}>
                <ImageBox image={decorImage} alt="Wedding decor inspiration" />
                <div className="cardbody">
                  <h3>{idea.name}</h3>
                  <p>{idea.description}</p>
                </div>
              </article>
            ))}
            <a className="decor-idea-cta" href={`https://wa.me/${site.whatsapp}`}>
              <strong>Not sure which?</strong>
              <span>Ask us on WhatsApp</span>
            </a>
          </div>
          <p className="decor-pick-tip">
            Not sure which one to pick? Ask yourself three things. What time is the muhurat, day or
            night? How many guests need a clear view of the pheras? And what&apos;s behind the
            mandap, a lake, a wall or an open sky? The answers usually narrow the choice quickly.
          </p>
        </div>
      </section>

      <section className="sec decor-cost-section">
        <div className="wrap">
          <div className="decor-cost-grid">
            <article className="card decor-cost-card">
              <h2>Floral Wedding Decor Price</h2>
              <p>We can&apos;t give an honest figure without seeing your venue, but we can tell you what moves the price:</p>
              <ul>
                <li>The flowers themselves. Seasonal marigold and local blooms cost far less than orchids, lilies or flowers brought in from another city.</li>
                <li>How much is installed. A floral mandap alone is one budget. Add an entrance arch, an aisle, hanging installations and a photo backdrop, and it&apos;s another.</li>
                <li>Venue size and ceiling height. A tall hall needs more material and more labour hours than a compact lawn.</li>
                <li>Season and location. Peak wedding dates and festival weeks push flower rates up, and destination weddings add transport and stay for the decor team.</li>
              </ul>
            </article>
            <article className="card decor-cost-card">
              <h2>Wedding Stage Decoration Cost</h2>
              <p>The stage is where the couple sits for photos, so it gets the most attention at the reception and sangeet. Its cost depends mostly on:</p>
              <ul>
                <li>Size and height of the stage</li>
                <li>The backdrop, whether fabric, flowers, an LED panel or mirror work</li>
                <li>Lighting, which often costs more than people expect</li>
                <li>Furniture, such as a sofa or a throne-style seat</li>
                <li>Customisation, like name signs or a themed entrance</li>
              </ul>
              <p>A reception stage and a sangeet stage are different jobs, so ask for them to be quoted separately. A good quote lists each of these items, and ours does.</p>
            </article>
          </div>
          <p className="decor-pick-tip">
            One tip: spend where guests actually look. The mandap, the entrance and the photo
            backdrop do most of the work. Table styling can stay simple without anyone noticing.
          </p>
        </div>
      </section>

      <section className="sec decor-destination-section">
        <div className="wrap">
          <h2 className="h2">Destination Wedding Decor in India</h2>
          <p className="sub">Every location asks something different from decor.</p>
          <div className="decor-city-chips">
            {cities.map((city) => (
              <Link className="chip" href={`/wedding-venues/${city.slug}`} key={city.slug}>
                {city.name}
              </Link>
            ))}
          </div>
          <p>
            Tell us the city and the venue, and we&apos;ll plan the decor around what that place
            demands.
          </p>
          <ul className="decor-destination-notes">
            {destinationNotes.map(([place, note]) => (
              <li key={place}><strong>{place}:</strong> {note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec decor-functions-section">
        <div className="wrap">
          <h2 className="h2">Decor for Every Function</h2>
          <div className="decor-functions-grid">
            {functionDecor.map(([name, description]) => (
              <article className="card" key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec decor-process-section">
        <div className="wrap">
          <h2 className="h2">How Decor Works With Weddings Vibe</h2>
          <ol className="decor-process-grid">
            {processSteps.map((step, index) => (
              <li className="card" key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap narrow">
          <h2 className="h2">Frequently Asked Questions</h2>
          {decorFaqs.map((faq) => (
            <details className="faq" key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sec service-enquiry" id="decor-quote">
        <div className="wrap detail-split">
          <div>
            <h2 className="h2">Get a Free Quote</h2>
            <p className="sub">Tell us your city, date and the look you have in mind, and we&apos;ll call you back with options and prices.</p>
          </div>
          <EnquiryForm type="service" subject="Request a decor quote" slug="decor" />
        </div>
      </section>
    </div>
  );
}
