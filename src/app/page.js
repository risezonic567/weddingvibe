import Link from 'next/link';
import { cities, getVenuesByCity, venues } from '@data/venues';
import { ImageBox, VenueCard, BudgetPlanner } from '@/components/Site';
import LocationThumb from '@/components/LocationThumb';
import { weddingImages } from '@/data/wedding-images';
import HeroLocationSlider from '@/components/HeroLocationSlider';
import About from '@/components/About';
import ServicesScroll from '@/components/ServicesScroll';
import VenueQuiz from '@/components/VenueQuiz';
import HowItWorks from '@/components/HowItWorks';
import { site } from '@/data/site';
import TestimonialCarousel from '@/components/TestimonialCarousel';


export const metadata = {
  title: { absolute: 'Weddings Vibe | Wedding Planner in India for Venues & Decor' },
  description: 'Explore wedding venues in Udaipur, Jaipur, Goa, Jim Corbett and more. Compare details and send one enquiry for a free planning call and venue shortlist.',
  alternates: { canonical: 'https://weddingsvibe.com/' },
};

const TRUST = [
  { value: String(venues.length), label: 'Venue options' },
  { value: String(cities.length), label: 'Cities listed' },
  { value: 'Free', label: 'Planning call' },
];

const WHY = [
  ['Starting prices on the page', 'See a venue’s starting price before you enquire. Final costs depend on your date, guest count and inclusions.'],
  ['One enquiry, many venues', 'Send one message and our team can contact venues for you.'],
  ['A planner by your side', 'One point of contact from the shortlist to the booking.'],
  ['Vendors in one place', 'Decor, photography, catering, mehendi and music can be arranged through our team.'],
  ['Support till the big day', 'We keep in touch as you plan the celebration.'],
];

const CITY_DESCRIPTIONS = {
  'jim-corbett': 'Resorts by the forest and river, suited to a smaller guest list and a weekend away.',
  udaipur: 'Lake views and palace courtyards for a destination wedding.',
  'delhi-ncr': 'Close to the airport and metro for guests travelling from out of town.',
  rishikesh: 'Venues near the river and foothills, for a quieter, smaller family wedding.',
  jaipur: 'Palaces and large resorts for a big family and a longer guest list.',
  uttarakhand: 'Mussoorie, Dehradun, Haridwar and Nainital, with cooler weather and mountain views.',
  jaisalmer: 'Fort hotels and desert stays for a celebration away from the city.',
  goa: 'Beach resorts for sunset ceremonies and relaxed sangeet nights.',
};

const HOME_FAQS = [
  ['How much does a wedding planner in India cost?', 'It depends on the city, the number of guests, the venue and which services you want. Tell us your plan and we’ll give you an estimate before you commit to anything.'],
  ['Can you plan a destination wedding?', 'Before you book, we go through how guests will reach the venue, the weather on your dates, and whether the venue is available.'],
  ['What do your complete wedding planning services include?', 'Venue shortlisting, decor, photography, catering, bridal makeup, mehendi, music and a coordinator on the day. You can take the full package or only the parts you need.'],
  ['Can I ask about a venue and services in one go?', 'One enquiry covers both, and our team handles the coordination.'],
  ['Can you take us for venue visits?', 'Tell us which venues you like and which weekends you’re free. We’ll book the visits, and someone from our team can come along if you want.'],
  ['Is the starting price what I’ll actually pay?', 'Not always. It’s the lowest price for that venue. What you pay depends on the date, how many guests you have, and what you add.'],
  ['How do I get started?', 'Send us your date, city and guest count. A planner will call you with a few options.'],
  ['Is the first consultation free?', 'Yes, the first consultation and the shortlist cost nothing.'],
  ['Can I plan my wedding from abroad?', 'We use calls, WhatsApp and shared plans, you approve each step online, and our team handles everything on the ground in India.'],
  ['How can venues join?', 'Fill in the “List your venue” form and our partnerships team will get in touch.'],
];

export default function Home() {
  return (
    <>
      <HeroLocationSlider />

      {/* Trust strip */}
      <section className="trust-strip" aria-label="Planning at a glance">
        <div className="wrap trust-strip-row">
          {TRUST.map((t) => (
            <div className="trust-item" key={t.label}>
              <strong>{t.value}</strong>
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Cities and venue links */}
      <section className="sec">
        <div className="wrap center">
          <h2 className="h2">Any location in mind?</h2>
          <p className="sub">Hills, lakes, palaces or a beach. Pick the city you’re dreaming about and see the venues we list there.</p>
          <div className="arches">
            {cities.map((c) => (
              <Link className="arch-item" href={`/wedding-venues/${c.slug}`} key={c.slug}>
                <span className="arch">
                  <LocationThumb cityName={c.name} className="arch-photo" />
                </span>
                <strong>{c.name}</strong>
                {/* <small>
                  {getVenuesByCity(c.slug).length}{' '}
                  {getVenuesByCity(c.slug).length === 1 ? 'venue' : 'venues'}
                </small>
                <span className="mt-2 max-w-44 text-xs leading-relaxed text-neutral-600">
                  {CITY_DESCRIPTIONS[c.slug]}
                </span> */}
              </Link>
            ))}
          </div>

          <div className="home-types">
            <p>Or explore venues by city</p>
            <div className="type-chips">
              {cities.map((city) => <Link className="chip" href={`/wedding-venues/${city.slug}`} key={city.slug}>{city.name}</Link>)}
            </div>
          </div>

          <Link className="btn btn-outline city-cta" href="/wedding-venues">
            View all cities
          </Link>
        </div>
      </section>
      <div id="venue-quiz" className="home-venue-quiz">
        <VenueQuiz
          heading="Not sure about your budget?"
          description="Answer four quick questions and we’ll suggest venues that fit your guest count and spend."
        />
      </div>
      

      {/* Featured venues */}
      <section className="sec ">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 className="h2">Featured venues</h2>
              <p className="sub" style={{ marginBottom: 0 }}>
                A few places to start with. Check the guest capacity and starting price.
              </p>
            </div>
            <Link className="text-link" href="/wedding-venues">
              View all venues
            </Link>
          </div>
          <div className="grid venue-grid" style={{ marginTop: 32 }}>
            {venues.slice(0, 3).map((v) => (
                <VenueCard
                  venue={v}
                  key={`${v.citySlug}-${v.slug}`}
                />
              ))}
          </div>
        </div>
      </section>

      <About />

      {/* <section className="sec">
        <div className="wrap">
          <p className="eyebrow">DESTINATION WEDDING PLANNING</p>
          <h2 className="h2">A destination wedding needs more than a nice backdrop</h2>
          <p className="sub">
            A beautiful lake or fort means little if your grandparents need two connecting flights and a
            four-hour drive to reach it. We look at how guests will travel, the weather on your dates,
            and whether the venue is available before we talk about flowers.
          </p>
        </div>
      </section> */}

      <ServicesScroll />

      <HowItWorks />

      {/* Why us */}
      <section className="sec ">
        <div className="wrap">
          <div className="center">
            <h2 className="h2">
              Why couples choose <em className="gold-em">Weddings Vibe</em>
            </h2>
            <p className="sub">Fewer calls, clearer prices, one team.</p>
          </div>
          <div className="why-us">
            {WHY.map(([title, text], i) => (
              <article className="why-us-card" key={title}>
                <span className="why-us-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec budget-section">
        <div className="wrap budget">
          <div className="budget-story">
            <div className="budget-collage" aria-label="Wedding celebrations and details">
              <ImageBox image="/images/wedding/Photography%20%26%20film.jpg.jpeg" className="budget-collage-main" alt="Wedding photography for your budget planner" />
              <ImageBox image={weddingImages.couple} className="budget-collage-couple" alt="A couple celebrating their wedding" />
              <ImageBox image={weddingImages.decor} className="budget-collage-detail" alt="Wedding flowers and decor" />
              <svg className="budget-mandala" viewBox="0 0 120 120" aria-hidden="true">
                <g fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="60" cy="60" r="8" />
                  <circle cx="60" cy="60" r="22" />
                  <circle cx="60" cy="60" r="38" />
                  <circle cx="60" cy="60" r="54" />
                  {Array.from({ length: 12 }, (_, i) => (
                    <path key={i} d="M60 6C75 22 75 38 60 60 45 38 45 22 60 6Z" transform={`rotate(${i * 30} 60 60)`} />
                  ))}
                </g>
              </svg>
            </div>
            <p className="eyebrow budget-eyebrow">WEDDING BUDGET PLANNER</p>
            <h2 className="h2 budget-heading">
              What will your <em>wedding cost?</em>
            </h2>
            <p className="budget-copy">
              Enter your guest count, budget and preferred city for a rough planning breakdown. We can work out the exact numbers on a call.
            </p>
            <div className="budget-trust">
              <span><i aria-hidden="true">✦</i>The planning call is free</span>
              <span><i aria-hidden="true">✦</i>Venues show a starting price</span>
              <span><i aria-hidden="true">✦</i>Final quote after we talk</span>
            </div>
          </div>
          <div className="budget-card">
            <BudgetPlanner />
            <p className="mt-4 text-sm text-neutral-500">
              This is a starting breakdown, not a quote. Your final costs can vary with your date, venue and choices.
            </p>
          </div>
        </div>
      </section>
                <TestimonialCarousel/>
      {/* FAQ */}
      <section className="sec ">
        <div className="wrap">
          <div className="center">
            <p className="eyebrow rv-eyebrow">FAQ</p>
            <h2 className="h2">
              Questions, <em className="gold-em">answered</em>
            </h2>
            <p className="sub">Quick answers before you plan.</p>
          </div>

          <div className="faq-list">
            {HOME_FAQS.map(([question, answer], i) => (
              <details className="faq-item" key={i}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
              
          <p className="faq-more">
            Still have a question? <Link className="text-link" href="/contact">Talk to us</Link>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="wrap">
          <h2 className="h2">Ready when you are</h2>
          <p>
            Send us your city and wedding date. We’ll come back with a few venues worth visiting. Decor,
            photography and catering can wait until you’ve picked one. Call{' '}
            <a href={`tel:${site.phoneLink}`}>{site.phone}</a>, or message us on WhatsApp, {site.hours}.
          </p>
          <div className="actions">
            <Link className="btn" href="/contact">Start planning</Link>
            <a className="btn btn-light" href="https://wa.me/919266730494">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
