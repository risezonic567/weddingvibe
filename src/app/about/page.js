import Link from 'next/link';
import { site } from '@/data/site';
import { cities } from '@data/venues';

export const metadata = {
  title: { absolute: 'About Weddings Vibe | Wedding Venue Consultants in India' },
  description: 'Meet Weddings Vibe, a pan India wedding planning company. Our venue experts help couples shortlist venues, understand inclusions and decide with clarity.',
  alternates: { canonical: 'https://weddingsvibe.com/about' },
};

export default function About() {
  return (
    <section className="sec">
      <div className="wrap narrow">
        <p className="eyebrow">ABOUT US</p>
        <h1 className="h2">About Weddings Vibe</h1>

        <h2>Wedding Venue Consultants Who Listen Before They Suggest</h2>
        <p>
          Most wedding plans start with one question: where? Then the questions pile up. How many
          guests are coming? What&apos;s the budget? And does that quote really include everything,
          or only the part they told you about?
        </p>
        <p>
          That&apos;s the gap we work in. Weddings Vibe is a team of wedding venue consultants
          working across India. We don&apos;t hand you a giant list and wish you luck. We sit down
          with you, understand what you&apos;re picturing, and show you fewer venues that actually
          fit.
        </p>

        <h2>Why We Started Weddings Vibe</h2>
        <p>
          Planning a wedding in India often feels like running a small company. You call one person
          for the venue, another for decor, someone else for food, and every call ends with a
          different number and a slightly different story about what&apos;s included. Families get
          tired long before the real planning begins.
        </p>
        <p>
          We wanted to make that part easier. Weddings Vibe is a pan India wedding planning company
          built around one idea: you should be able to talk to a person who has seen the options,
          answers plainly, and doesn&apos;t disappear after the first call.
        </p>

        <h2>Where We Work</h2>
        <p>
          Right now we plan weddings in {cities.length} destinations:{' '}
          {cities.map((city, index) => (
            <span key={city.slug}>
              {index > 0 && (index === cities.length - 1 ? ' and ' : ', ')}
              {city.name}
            </span>
          ))}
          . Forest resorts, lake palaces, desert forts, beach stays, city hotels. Every destination
          has its own mood, and the best choice usually depends on your guests more than on the
          place itself. A venue that looks perfect in photos can be a headache if half your family
          has to travel eight hours to reach it.
        </p>
        <p>
          You can browse all of them on our{' '}
          <Link href="/wedding-venues">wedding venues page</Link>.
        </p>

        <h2>What Our Wedding Venue Shortlisting Service Looks Like</h2>
        <p>It&apos;s less complicated than it sounds.</p>
        <p>
          First, we talk. You tell us the rough guest count, the budget you&apos;re comfortable
          with, which destinations you&apos;re considering, and anything that&apos;s
          non-negotiable. Maybe it&apos;s a garden for the pheras, or rooms for all the out-of-town
          relatives.
        </p>
        <p>
          Then we shortlist. Instead of fifty tabs open on your phone, you get a handful of venues
          that match what you said.
        </p>
        <p>
          After that, we compare them with you, side by side. Capacity, location, what&apos;s
          included, what costs extra. If something doesn&apos;t add up, we ask the venue before you
          have to.
        </p>
        <p>
          And when you&apos;re close to deciding, we help with site visits and the questions people
          usually forget to ask until it&apos;s too late.
        </p>

        <h2>Beyond the Venue</h2>
        <p>
          Once the venue is sorted, the wedding starts to take shape, and most couples then need
          the people who&apos;ll bring it to life. Through us you can find teams for decor,
          photography and film, bridal makeup, catering, mehendi, and DJ and music. Some couples
          book several of these, some book just one, and some only want help with the venue. All of
          that is fine.
        </p>
        <p>
          The details are on our <Link href="/services">services page</Link>.
        </p>

        <h2>How We Like to Work</h2>
        <p>We keep a few simple rules, mostly because we&apos;ve seen what happens without them.</p>
        <p>
          We explain what&apos;s included before you decide, not after you&apos;ve paid. We
          don&apos;t push a venue just because it&apos;s free on your date. If a place isn&apos;t
          right for your wedding, we&apos;ll tell you, even if that means one less booking for us.
          And you&apos;ll deal with one planner, so you&apos;re never repeating your story to a new
          person.
        </p>
        <p>
          A wedding also isn&apos;t only about the couple. Parents have opinions, cousins have
          plans, and grandparents have needs that nobody thought of. We plan with the whole family
          in mind, because that&apos;s who shows up.
        </p>

        <h2>Talk to Us, Wherever You Are</h2>
        <p>
          You don&apos;t have to live in a particular city to plan with us. Call{' '}
          <a href={`tel:${site.phoneLink}`}>{site.phone}</a> or{' '}
          <a href={`tel:${site.phoneLink2}`}>{site.phone2}</a>, write to{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>, or message us on{' '}
          <a href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a>.
        </p>
        <p>
          If you&apos;d like to meet in person, our office is at {site.address}. We&apos;re open{' '}
          {site.hours}.
        </p>
        <p>Whether you have a date fixed or just a rough idea, we&apos;re happy to start from wherever you are.</p>
        <p>
          <Link className="btn" href="/contact">
            Talk to Our Venue Consultants
          </Link>
        </p>
        <p>With warm wishes,<br />Team Weddings Vibe</p>
      </div>
    </section>
  );
}
