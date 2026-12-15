import Link from 'next/link';
import { cities } from '@data/venues';
import { services } from '@/data/content';
import { EnquiryForm, ImageBox } from '@/components/Site';
import ScrollReveal from '@/components/ScrollReveal';
import { site } from '@/data/site';

const baseUrl = 'https://weddingsvibe.com';
const photographyImage = '/images/wedding/Photography%20%26%20film.jpg.jpeg';

const photographyReasons = [
  {
    title: 'They stay in the background',
    description: 'The best candid photographers are good at being present without being noticed, so people forget the camera is there.',
  },
  {
    title: 'They know the light',
    description: 'Jaisalmer sandstone in late afternoon and a Goa beach at sunset need very different handling.',
  },
  {
    title: 'They still cover the formal photos',
    description: 'Candid doesn’t mean skipping the family portraits. Give your photographer a short list of must-have group shots, and the rest of the day stays relaxed.',
  },
];

const destinationNotes = [
  ['Udaipur and Jaipur', 'Palaces, courtyards and carved stone. Photographers here work with strong architecture and soft evening light.'],
  ['Jaisalmer', 'Golden sandstone and open sky. Timing matters, because the best light is short.'],
  ['Goa', 'Sea wind, bright sun and fast sunsets. Early and late slots work better than midday.'],
  ['Rishikesh, Jim Corbett and Uttarakhand', 'Rivers, forest and hills. These settings reward patience and a photographer who is happy to walk.'],
  ['Delhi NCR', 'Farmhouses, hotels and banquet venues, often with several functions over a few days.'],
];

const filmPackageDetails = [
  ['Highlight film', 'A short edit of the best moments, usually the one people share with family.'],
  ['Teaser', 'A short clip for social media or to send out soon after the wedding.'],
  ['Full ceremony film', 'The complete pheras, vows and rituals, shot with more than one camera so nothing is missed.'],
  ['Drone coverage', 'Useful for palaces, lakes, beaches and desert settings. Some venues restrict drones, so check before you plan for it.'],
  ['Audio', 'Ask whether speeches, vows and the pandit’s mantras are recorded properly. This is easy to overlook and hard to fix later.'],
];

const udaipurLocations = [
  ['Lake Pichola and its ghats', 'Soft light at sunrise and a calm backdrop.'],
  ['Fateh Sagar Lake', 'Open water views and a relaxed feel, especially in the evening.'],
  ['City Palace surroundings', 'Carved balconies and heritage architecture.'],
  ['Heritage hotels and haveli courtyards', 'Good for traditional outfits and close portraits.'],
  ['Gardens and old stone lanes', 'Quieter, and good for candid couple shots.'],
];

const priceFactors = [
  ['Team size', 'One photographer, or a photographer plus a second shooter and an assistant.'],
  ['Hours of coverage', 'A single evening is very different from a full day.'],
  ['Number of functions', 'Delhi NCR weddings often include a mehendi, sangeet, wedding and reception.'],
  ['Film and drone', 'Adding a cinematic film or aerial shots changes the budget.'],
  ['Albums and editing', 'Printed albums, extra edits and fast delivery all add to the cost.'],
  ['Travel', 'A destination wedding adds travel and stay for the team.'],
];

const processSteps = [
  'Tell us your city, dates and the functions you want covered.',
  'We share photographers and filmmakers whose past work suits your style.',
  'You get a written quote that lists every inclusion.',
  'Your coordinator stays in touch until the wedding.',
];

const photographyFaqs = [
  {
    question: 'Why should I book a candid wedding photographer for a destination wedding?',
    answer: 'Candid photography captures real moments as they happen, along with the setting around them. For a destination wedding, that gives you an album that feels personal instead of staged.',
  },
  {
    question: 'What is included in wedding cinematography packages in India?',
    answer: 'It depends on the package, but most include a highlight film and coverage of the main ceremony. Some add a teaser, drone shots, multi-camera coverage and a longer film. Your written quote lists exactly what’s included.',
  },
  {
    question: 'What are the best pre-wedding shoot locations in Udaipur?',
    answer: 'Lake Pichola, Fateh Sagar Lake, the area around City Palace, heritage hotels and haveli courtyards are among the most popular. Early morning usually works best for light and fewer crowds.',
  },
  {
    question: 'What affects the wedding photographer in Delhi NCR price?',
    answer: 'Team size, hours of coverage, number of functions, film and drone add-ons, albums and travel. Share your plan and we’ll put the details in a written quote.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': `${baseUrl}/services/photography-film#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
        { '@type': 'ListItem', position: 3, name: 'Photography & Film', item: `${baseUrl}/services/photography-film` },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${baseUrl}/services/photography-film#webpage`,
      url: `${baseUrl}/services/photography-film`,
      name: 'Candid Wedding Photographer for Destination Weddings | Weddings Vibe',
      description: 'Book a candid wedding photographer for your destination wedding in India. Films, pre-wedding shoots and written quotes, all planned by Weddings Vibe.',
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${baseUrl}/#website` },
      breadcrumb: { '@id': `${baseUrl}/services/photography-film#breadcrumb` },
      about: { '@id': `${baseUrl}/#business` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${baseUrl}${photographyImage}` },
    },
    {
      '@type': 'Article',
      '@id': `${baseUrl}/services/photography-film#article`,
      headline: 'Candid Wedding Photography and Films for Destination Weddings',
      description: 'Candid wedding photography, cinematography packages, pre-wedding shoot locations in Udaipur and photographer price factors for Delhi NCR weddings, explained by Weddings Vibe.',
      image: `${baseUrl}${photographyImage}`,
      datePublished: '2026-12-15',
      dateModified: '2026-12-15',
      inLanguage: 'en-IN',
      author: {
        '@type': 'Organization',
        name: 'Weddings Vibe',
        url: `${baseUrl}/`,
      },
      publisher: { '@id': `${baseUrl}/#business` },
      mainEntityOfPage: { '@id': `${baseUrl}/services/photography-film#webpage` },
      keywords: 'candid wedding photographer for destination wedding, wedding cinematography packages india, pre wedding shoot locations udaipur, wedding photographer in delhi ncr price',
    },
    {
      '@type': 'FAQPage',
      '@id': `${baseUrl}/services/photography-film#faq`,
      mainEntity: photographyFaqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

export default function PhotographyServicePage() {
  const photographyService = services.find((service) => service.slug === 'photography-film');

  return (
    <div className="services-page photography-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />

      <section className="service-hero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / Photography &amp; Film
          </p>
          <h1>Candid Wedding Photography and Films for Destination Weddings</h1>
          <p>Photography and film start from ₹{photographyService.from.toLocaleString('en-IN')}. Written quote before you commit.</p>
          <div className="photography-hero-actions">
            <Link className="btn" href="#photography-quote">Get a free quote</Link>
            <a className="btn" href={`https://wa.me/${site.whatsapp}`}>Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <nav className="service-chips" aria-label="Wedding services">
        <div className="wrap">
          <Link className="chip" href="/services">All services</Link>
          {services.map((service) => (
            <Link
              className={`chip${service.slug === 'photography-film' ? ' active' : ''}`}
              href={`/services/${service.slug}`}
              aria-current={service.slug === 'photography-film' ? 'page' : undefined}
              key={service.slug}
            >
              {service.name}
            </Link>
          ))}
        </div>
      </nav>

      <ScrollReveal className="photography-content">
        <section className="sec photography-intro-section">
          <div className="wrap photography-intro-grid">
            <div className="photography-intro-copy">
              <p>
                Most couples can tell within ten seconds whether a wedding album is posed or real.
                The posed ones look the same from one wedding to the next. The real ones have a
                cousin wiping her eyes during the vidaai, or a groom laughing at something nobody
                else heard.
              </p>
              <p>
                That&apos;s the kind of coverage we help you find. Weddings Vibe puts together
                photographers and filmmakers for weddings across India, from a lakeside ceremony
                in Udaipur to a beach wedding in Goa. Photography and film with us start from
                ₹{photographyService.from.toLocaleString('en-IN')}, and you get a written quote
                before you commit.
              </p>
            </div>
            <div className="card photography-lead-image">
              <ImageBox image={photographyImage} alt="Wedding photography and film coverage" />
            </div>
          </div>
        </section>

        <section className="sec photography-why-section">
          <div className="wrap">
            <h2 className="h2">Why a Candid Photographer Suits a Destination Wedding</h2>
            <p className="sub">
              A destination wedding has more moving parts than a local one. Guests arrive in
              batches, functions spread across two or three days, and the light changes from one
              venue to the next. A candid photographer works with all of that instead of stopping
              the day to arrange poses.
            </p>
            <h3 className="photography-section-label">Here&apos;s what usually makes the difference</h3>
            <div className="photography-card-grid photography-reasons-grid">
              {photographyReasons.map(({ title, description }) => (
                <article className="card photography-info-card reveal-item" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <p className="photography-tip">
              A good habit is to do your pre-wedding shoot with the same photographer. By the
              wedding day you&apos;re used to each other, and it shows in the pictures.
            </p>
          </div>
        </section>

        <section className="sec photography-destination-section">
          <div className="wrap">
            <h2 className="h2">Where We Plan Destination Wedding Photography</h2>
            <p className="sub">Every location needs a different approach.</p>
            <div className="photography-city-chips">
              {cities.map((city) => (
                <Link className="chip" href={`/wedding-venues/${city.slug}`} key={city.slug}>
                  {city.name}
                </Link>
              ))}
            </div>
            <div className="photography-card-grid photography-destinations-grid">
              {destinationNotes.map(([place, note]) => (
                <article className="card photography-info-card reveal-item" key={place}>
                  <h3>{place}</h3>
                  <p>{note}</p>
                </article>
              ))}
            </div>
            <p className="photography-tip">
              Tell us your city and venue, and we&apos;ll help you find a photographer who suits
              that setting.
            </p>
          </div>
        </section>

        <section className="sec photography-film-section">
          <div className="wrap">
            <h2 className="h2">Wedding Cinematography Packages in India: What to Look For</h2>
            <p className="sub">
              A wedding film is a different job from photography. It needs sound, movement and
              editing, so it&apos;s worth knowing what you&apos;re paying for. Packages typically
              differ on these points:
            </p>
            <div className="photography-card-grid photography-film-grid">
              {filmPackageDetails.map(([title, description]) => (
                <article className="card photography-info-card reveal-item" key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <p className="photography-tip">
              When you compare wedding cinematography packages, ask how many cameras are used,
              how long the final film runs and how many revisions are included. Your written quote
              from us lists these so you can compare like with like.
            </p>
          </div>
        </section>

        <section className="sec photography-udaipur-section">
          <div className="wrap">
            <h2 className="h2">Pre-wedding Shoot Locations in Udaipur</h2>
            <p className="sub">
              Udaipur is one of the most requested cities for pre-wedding shoots, and the setting
              does half the work. Popular spots include:
            </p>
            <div className="photography-card-grid photography-udaipur-grid">
              {udaipurLocations.map(([place, detail]) => (
                <article className="card photography-info-card reveal-item" key={place}>
                  <h3>{place}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
            <p className="photography-tip">
              Some locations need permission, and popular places get crowded after mid-morning.
              Early starts usually give you cleaner pictures and a calmer shoot. Besides Udaipur,
              pre-wedding shoots can be planned in Jaipur, Goa, Jaisalmer, Delhi NCR and Rishikesh.
            </p>
          </div>
        </section>

        <section className="sec photography-price-section">
          <div className="wrap">
            <h2 className="h2">Wedding Photographer in Delhi NCR Price: What Changes the Number</h2>
            <p className="sub">
              We can&apos;t give an honest figure without knowing your wedding, but these are the
              things that move the price:
            </p>
            <div className="photography-card-grid photography-price-grid">
              {priceFactors.map(([title, detail]) => (
                <article className="card photography-info-card reveal-item" key={title}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
            <p className="photography-tip">
              A practical tip: decide which functions matter most for photos. Many couples put
              the full team on the wedding and reception, and use a lighter setup for the smaller
              ones.
            </p>
          </div>
        </section>

        <section className="sec photography-process-section">
          <div className="wrap">
            <h2 className="h2">How It Works With Weddings Vibe</h2>
            <ol className="photography-process-grid">
              {processSteps.map((step, index) => (
                <li className="card photography-process-card reveal-item" key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec photography-faq-section">
          <div className="wrap narrow">
            <h2 className="h2">Frequently Asked Questions</h2>
            {photographyFaqs.map((faq) => (
              <details className="faq" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="sec service-enquiry" id="photography-quote">
          <div className="wrap detail-split">
            <div>
              <h2 className="h2">Get a Free Quote</h2>
              <p className="sub">
                Tell us your city, dates and the kind of photos you have in mind, and we&apos;ll call
                you back with options and prices.
              </p>
            </div>
            <EnquiryForm type="service" subject="Request a photography quote" slug="photography-film" />
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
