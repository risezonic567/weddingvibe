import Link from 'next/link';
import { services, faqs } from '@/data/content';
import { ImageBox, EnquiryForm } from '@/components/Site';

const serviceDescriptions = {
  decor: 'Mandap and stage design, floral work, entry setups, table styling and lighting. We start with your theme and the venue’s layout, then build around the space, so the decor suits the room instead of fighting it.',
  'photography-film': 'Candid photography, cinematic films and pre-wedding shoots. You’ll see a vendor’s actual wedding work before you commit, not just a polished highlight reel.',
  'bridal-makeup': 'Trial sessions, the bridal look and on-the-day touch-ups. A trial matters more than most people think, because it’s where you find out whether the look holds up in photographs and through a long day.',
  catering: 'Menus, live counters and tasting before you book. Whether it’s a sit-down dinner for 80 or a large buffet with regional stations, you taste the food first.',
  'mehendi-artists': 'Bridal and guest mehendi in traditional and modern designs, planned around the function schedule so the bride isn’t rushed.',
  'dj-music': 'DJs, dhol, live bands and sangeet choreography. We match the sound to the crowd, which is a different job for a family sangeet than for a late-night reception.',
};

const packageDescriptions = {
  Essential: 'A simple start for couples who already have a clear plan. It includes a planning consultation, a personalised design or schedule, and upgrades to premium materials. A good fit for smaller or intimate functions.',
  Signature: 'The one most couples choose. It adds a professional team and priority support on top of the core service coverage. If your wedding is medium to large and you want someone keeping an eye on every detail, this is the practical pick.',
  Luxe: 'For weddings where you don’t want to worry about anything. It comes with a dedicated coordinator, edited delivery and on-day coordination. Large guest list or several functions, one team handles all of it.',
};

const facilities = [
  ['Free consultation', 'Talk to a planner by call or WhatsApp.'],
  ['Verified vendors', 'Each one is checked before we list them.'],
  ['Clear pricing', 'You get a written quote that says exactly what each rupee covers.'],
  ['Flexible payments', 'Pay in instalments as the planning moves along, instead of one big payment upfront.'],
  ['Day-of coordinator', 'Someone on site so you can enjoy the day.'],
  ['One point of contact', 'Venue and services handled together.'],
];

export default function ServicesCatalog({ activeSlug = null }) {
  const visibleServices = activeSlug ? services.filter((service) => service.slug === activeSlug) : services;

  return (
    <div className="services-page">
      <section className="service-hero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link>
            {activeSlug ? ` / ${visibleServices[0]?.name || ''}` : ''}
          </p>
          <h1>
            {activeSlug
              ? 'Everything your wedding needs, in one place.'
              : 'Wedding Services in India, Handled by One Team'}
          </h1>
          {activeSlug ? (
            <p>Decor, photography, makeup, catering and more. Book the venue and the team together, with one point of contact.</p>
          ) : (
            <>
              <p>
                Ask any couple how their planning began and the story is usually alike. A cousin
                recommends a decorator, a friend knows a photographer, and someone else has a
                caterer&apos;s number saved from another event. Within a week you&apos;re managing
                five different chats, five different quotes and five different ideas of what
                &quot;included&quot; means.
              </p>
              <p>
                Weddings Vibe was set up to stop that. We bring wedding vendors in one place, and a
                single planner coordinates all of them with you. You tell us the city, the date and
                roughly what you want. We come back with options, written quotes and vendors whose
                work we&apos;ve seen.
              </p>
            </>
          )}
          <Link className="btn" href="/contact">Get a free quote</Link>
        </div>
      </section>

      <div className="service-chips">
        <div className="wrap">
          <Link className={`chip${activeSlug === null ? ' active' : ''}`} href="/services" aria-current={activeSlug === null ? 'page' : undefined}>
            All services
          </Link>
          {services.map((service) => (
            <Link
              className={`chip${activeSlug === service.slug ? ' active' : ''}`}
              href={`/services/${service.slug}`}
              key={service.slug}
              aria-current={activeSlug === service.slug ? 'page' : undefined}
            >
              {service.name}
            </Link>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <h2 className="h2">{activeSlug ? visibleServices[0]?.name : 'Our wedding services'}</h2>
          <p className="sub">
            Pick what you need, or ask for the lot. Each service has its own page with packages and past work.
          </p>
          <div className="grid service-grid">
            {visibleServices.map((service) => (
              <article className="card" key={service.slug}>
                <ImageBox image={service.image} alt={service.name} />
                <div className="cardbody">
                  <h3>{service.name}</h3>
                  <p>{activeSlug ? service.description : serviceDescriptions[service.slug]}</p>
                  <div className="row">
                    <strong>
                      From ₹{service.from.toLocaleString('en-IN')}
                      {service.slug === 'catering' ? ' / plate' : ''}
                    </strong>
                    <Link href={`/services/${service.slug}/details`}>View details</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {!activeSlug && (
        <>
          <section className="sec">
            <div className="wrap detail-split">
              <ImageBox image={services[0].image} alt="Indian wedding decor and mandap" />
              <div>
                <p className="eyebrow">EXAMPLE: DECOR</p>
                <h2 className="h2">What You Get With Every Service</h2>
                <p className="sub">Each service page spells out what&apos;s included, so nothing surprises you later.</p>
                {[
                  'A design consultation and theme ideas',
                  'A written quote that lists every inclusion',
                  'Verified vendors, with past work you can look at',
                  'Setup and breakdown handled by our team',
                  'A coordinator available on the wedding day',
                ].map((item) => <p className="tick" key={item}>{item}</p>)}
              </div>
            </div>
          </section>

          <section className="sec">
            <div className="wrap">
              <h2 className="h2 center">Packages</h2>
              <p className="sub center">
                Every service comes in three levels. Pick the one that fits your budget and the size of your wedding, or tell us what you need and we&apos;ll customise it.
              </p>
              <div className="grid packages">
                {services[0].packages.map((pack, index) => (
                  <article className={`card package ${index === 1 ? 'popular' : ''}`} key={pack.name}>
                    {index === 1 && <p className="eyebrow">MOST BOOKED</p>}
                    <h3>{pack.name}</h3>
                    <p>{packageDescriptions[pack.name]}</p>
                    <p>From ₹{pack.price.toLocaleString('en-IN')}</p>
                    {pack.inclusions.map((item) => <p className="tick" key={item}>{item}</p>)}
                    <Link className="btn" href="/contact">Choose {pack.name}</Link>
                  </article>
                ))}
              </div>
              <p className="sub center">
                Not sure which package suits you? Fill in the quote form or message us on WhatsApp.
                We&apos;ll look at your city, date and guest count and suggest the right option.
              </p>
              <p className="sub center">
                Prices shown are starting rates. Your final quote depends on your city, guest count
                and the inclusions you choose, and it&apos;s always in writing before you pay.
              </p>
            </div>
          </section>

          <section className="sec facilities">
            <div className="wrap">
              <h2 className="h2">Facilities That Make Booking Easy</h2>
              <div className="grid facility-grid">
                {facilities.map(([title, description]) => (
                  <article className="card" key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="sec">
            <div className="wrap">
              <h2 className="h2">Our Work</h2>
              <p className="sub">A look at recent weddings and setups.</p>
              <div className="portfolio">
                {[services[0].image, services[1].image, services[2].image, services[4].image].map((image) => (
                  <ImageBox image={image} key={image} />
                ))}
              </div>
            </div>
          </section>

          <section className="sec">
            <div className="wrap narrow">
              <h2 className="h2">Why Couples Book Wedding Decor, Photography and Catering Services Together</h2>
              <p>
                Decor, photography and catering depend on each other more than people expect. The
                decorator&apos;s lighting changes how photos turn out. The caterer&apos;s counters
                need floor space the decor plan must leave free. When one team coordinates all
                three, those clashes get fixed on paper instead of on the wedding day. That&apos;s
                the reason we plan wedding decor, photography and catering services together, and
                it&apos;s also why many couples save money, since fewer last-minute changes means
                fewer extra charges.
              </p>
            </div>
          </section>

          <section className="sec">
            <div className="wrap narrow">
              <h2 className="h2">Wedding Services Across India</h2>
              <p>
                We work with couples across India, from city weddings to destination celebrations.
                Tell us where you&apos;re getting married and we&apos;ll suggest vendors who already
                know the venue.
              </p>
            </div>
          </section>

          <section className="sec">
            <div className="wrap narrow">
              <h2 className="h2">Frequently Asked Questions</h2>
              {faqs.slice(0, 4).map(([question, answer]) => (
                <details className="faq" key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="sec service-enquiry">
            <div className="wrap detail-split">
              <div>
                <h2 className="h2">Get a Free Quote</h2>
                <p className="sub">Tell us what you need and we&apos;ll call you back with options and prices.</p>
                <a className="btn" href="https://wa.me/919266730494">Chat on WhatsApp</a>
              </div>
              <EnquiryForm type="service" subject="Request a service quote" />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
