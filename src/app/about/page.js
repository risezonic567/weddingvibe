import Link from 'next/link';
import { site } from '@/data/site';
import { cities } from '@data/venues';

export const metadata = {
  title: { absolute: 'About Weddings Vibe | Wedding Venue Consultants in India' },
  description: 'Meet Weddings Vibe, a pan India wedding planning company. Our venue experts help couples shortlist venues, understand inclusions and decide with clarity.',
  alternates: { canonical: 'https://weddingsvibe.com/about' },
};

const steps = [
  ['We talk', 'You tell us the rough guest count, your budget, the destinations you’re considering and anything non-negotiable, like a garden for the pheras or rooms for out-of-town relatives.'],
  ['We shortlist', 'Instead of fifty tabs open on your phone, you get a handful of venues that match what you said.'],
  ['We compare', 'Capacity, location, what’s included and what costs extra, side by side. If something doesn’t add up, we ask the venue before you have to.'],
  ['We visit', 'When you’re close to deciding, we help with site visits and the questions people usually forget to ask.'],
];

const rules = [
  ['Clear inclusions', 'We explain what’s included before you decide, not after you’ve paid.'],
  ['No pushing', 'If a place isn’t right for your wedding, we’ll tell you, even if that means one less booking for us.'],
  ['One planner', 'You’re never repeating your story to a new person.'],
  ['Whole family', 'Parents have opinions, cousins have plans and grandparents have needs. We plan with all of them in mind.'],
];

const h2 = 'font-[family-name:var(--font-playfair)] text-3xl text-[#501021] md:text-4xl';
const wrap = 'mx-auto max-w-5xl px-5';
const card = 'rounded-2xl border border-[#eadfcb] bg-white p-6';

export default function About() {
  return (
    <div className="bg-[#fffaf4] leading-7 text-[#4a433b]">
      <section className="bg-[#501021] px-5 py-16 text-center text-[#fffaf4]">
        <p className="text-sm font-semibold text-[#e8c98a]">About Weddings Vibe</p>
        <h1 className="mx-auto mt-3 max-w-3xl font-[family-name:var(--font-playfair)] text-4xl leading-tight md:text-5xl">
          Wedding venue consultants who listen before they suggest
        </h1>
        <p className="mx-auto mt-5 max-w-2xl">
          Most wedding plans start with one question: where? Then come guests, budget and whether
          that quote really includes everything.
        </p>
      </section>

      <section className={`${wrap} grid gap-8 py-14 md:grid-cols-2`}>
        <div>
          <h2 className={h2}>That’s the gap we work in</h2>
          <p className="mt-4">
            We’re a team of wedding venue consultants working across India. We don’t hand you a
            giant list and wish you luck. We understand what you’re picturing and show you fewer
            venues that actually fit.
          </p>
        </div>
        <div className={card}>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#501021]">Why we started</h2>
          <p className="mt-3">
            Planning a wedding in India often feels like running a small company. Every call ends
            with a different number and a different story about what’s included. We wanted you to
            talk to a person who has seen the options, answers plainly and doesn’t disappear after
            the first call.
          </p>
        </div>
      </section>

      <section className="bg-[#f8ebe2] py-14">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>How our shortlisting works</h2>
          <ol className="m-0 mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className={card}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#501021] font-semibold text-[#e8c98a]">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-[#1f1b16]">{title}</h3>
                <p className="mt-2 text-sm leading-6">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#1e3d2b] py-14 text-[#f4efe2]">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-[#e8c98a] md:text-4xl">Where we work</h2>
          <p className="mt-4">
            Forest resorts, lake palaces, desert forts, beach stays and city hotels across{' '}
            {cities.length} destinations. A venue that looks perfect in photos can be a headache if
            half your family has to travel eight hours to reach it.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <Link key={city.slug} href={`/wedding-venues/${city.slug}`} className="rounded-full border border-[#cba75f] px-5 py-2 text-sm hover:bg-[#cba75f] hover:text-[#1f1b16]">
                {city.name}
              </Link>
            ))}
          </div>
          <Link href="/wedding-venues" className="mt-6 inline-block underline underline-offset-4">Browse all wedding venues</Link>
        </div>
      </section>

      <section className={`${wrap} py-14`}>
        <h2 className={`${h2} text-center`}>How we like to work</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {rules.map(([title, text]) => (
            <div key={title} className={`${card} border-l-4 border-l-[#cba75f]`}>
              <h3 className="text-lg font-semibold text-[#1f1b16]">{title}</h3>
              <p className="mt-2">{text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center">
          Beyond the venue, we can connect you with teams for decor, photography and film, bridal
          makeup, catering, mehendi, DJ and music. Book one, several or only the venue.{' '}
          <Link href="/services" className="font-semibold underline underline-offset-4">See our services</Link>
        </p>
      </section>

      <section className={`${wrap} pb-16`}>
        <div className="rounded-3xl bg-[#501021] px-6 py-10 text-center text-[#fffaf4]">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl text-[#e8c98a]">Talk to us, wherever you are</h2>
          <p className="mt-4">
            <a href={`tel:${site.phoneLink}`} className="underline">{site.phone}</a>
            {' · '}
            <a href={`tel:${site.phoneLink2}`} className="underline">{site.phone2}</a>
            {' · '}
            <a href={`mailto:${site.email}`} className="break-all underline">{site.email}</a>
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm">{site.address}. Open {site.hours}.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="rounded-full bg-[#cba75f] px-6 py-3 font-semibold text-[#1f1b16]">Talk to our venue consultants</Link>
            <a href={`https://wa.me/${site.whatsapp}`} className="rounded-full border border-[#cba75f] px-6 py-3 font-semibold">WhatsApp us</a>
          </div>
          <p className="mt-6 text-sm">With warm wishes, Team Weddings Vibe</p>
        </div>
      </section>
    </div>
  );
}