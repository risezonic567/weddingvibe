import Link from 'next/link';
import { EnquiryForm } from '@/components/Site';

export const metadata = {
  title: { absolute: 'Contact Weddings Vibe | Wedding Venue Enquiry in India' },
  description:
    'Contact Weddings Vibe for a wedding venue enquiry. Call, WhatsApp or send your city, date and guest count, and a planner will call you back.',
  alternates: { canonical: 'https://weddingsvibe.com/contact' },
};

const address =
  'RZ11/D, Upper Ground Floor, opposite Palam Metro Station Gate No. 3, Palam Dwarka Road, Delhi 110045';
const directions = 'https://maps.google.com/?q=RZ11%2FD%20Palam%20Dwarka%20Road%20Delhi%20110045';
const whatsapp = 'https://wa.me/919266730494';

const steps = [
  ['We call you', 'A planner rings to understand your dates, guest count, budget and the kind of celebration your family wants.'],
  ['You get a shortlist', 'We suggest venues that fit. If you want to see them in person, we can help set up visits.'],
  ['Quotes in writing', 'Before you pay anything, you see what is included and what costs extra.'],
];

const cities = [
  ['Jim Corbett', 'jim-corbett'], ['Udaipur', 'udaipur'], ['Delhi NCR', 'delhi-ncr'],
  ['Rishikesh', 'rishikesh'], ['Jaipur', 'jaipur'], ['Uttarakhand', 'uttarakhand'],
  ['Jaisalmer', 'jaisalmer'], ['Goa', 'goa'],
];

const link = 'font-medium underline underline-offset-4 hover:text-[#9a7428]';
const heading = 'font-serif text-3xl font-bold text-[#501021] md:text-4xl';
const wrap = 'mx-auto max-w-5xl px-5';

export default function Contact() {
  const faqs = [
    ['What should I share in my first enquiry?', 'Your preferred city, a likely date, the number of guests and a rough budget. If you’re unsure about any of these, just say so.'],
    ['Can I enquire if we haven’t fixed a date?', 'Yes. Tell us the month or season you’re thinking about and we’ll work from there.'],
    ['Can I ask only for decor, photography or catering?', (
      <>
        Of course. Pick what you need: <Link className={link} href="/services/decor">decor</Link>,{' '}
        <Link className={link} href="/services/photography-film">photography</Link>,{' '}
        <Link className={link} href="/services/catering">catering</Link>,{' '}
        <Link className={link} href="/services/bridal-makeup">bridal makeup</Link>,{' '}
        <Link className={link} href="/services/mehendi-artists">mehendi</Link> or{' '}
        <Link className={link} href="/services/dj-music">music</Link>.
      </>
    )],
    ['Will I know the costs before paying?', 'Yes. You get a written quote first. The final amount depends on your guest count, city, dates and inclusions.'],
  ];

  return (
    <div className="bg-[#fffaf4] text-[#1f1b16]">
      {/* Hero: intro + form */}
      <section className="bg-[#501021] py-12 text-[#fffaf4] md:py-16">
        <div className={`${wrap} grid items-start gap-10 md:grid-cols-2`}>
          <div>
            <p className="text-sm font-semibold text-[#e8c98a]">Contact Weddings Vibe</p>
            <h1 className="mt-2 font-serif text-4xl font-bold leading-tight md:text-5xl">
              Tell us about the wedding you have in mind
            </h1>
            <p className="mt-5 leading-7">
              Maybe you’ve picked the city and date. Maybe all you know is that Nani wants a proper
              mandap and your friends want a{' '}
              <Link className="underline underline-offset-4" href="/services/dj-music">long sangeet night</Link>.
              Either is a fine place to start.
            </p>
            <p className="mt-3 leading-7">
              Send us a rough guest count and budget. A planner will call you and help narrow down
              the <Link className="underline underline-offset-4" href="/wedding-venues">venues</Link> and{' '}
              <Link className="underline underline-offset-4" href="/services">services</Link> worth your time.
            </p>
            <a href="tel:+919266730494" className="mt-6 inline-block rounded-full bg-[#cba75f] px-7 py-3 font-semibold text-[#1f1b16] hover:bg-[#e8c98a]">
              Call +91 92667 30494
            </a>
          </div>
          <div className="rounded-2xl bg-white p-5 text-[#1f1b16] shadow-xl">
            <p className="mb-3 text-sm text-[#6f685e]">Takes 30 seconds. A planner will call you back.</p>
            <EnquiryForm type="contact" subject="Send us an enquiry" />
          </div>
        </div>
      </section>

      {/* Contact options */}
      <section className={`${wrap} py-14`}>
        <h2 className={`${heading} text-center`}>Reach us your way</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#eadfcb]">
          <div className="text-center md:px-6">
            <h3 className="text-lg font-semibold">Call us</h3>
            <a className="mt-3 block hover:underline" href="tel:+919266730494">+91 92667 30494</a>
            <a className="block hover:underline" href="tel:+919310540905">+91 93105 40905</a>
            <p className="mt-2 text-sm text-[#6f685e]">Monday to Saturday, 10 am to 7 pm</p>
          </div>
          <div className="text-center md:px-6">
            <h3 className="text-lg font-semibold">WhatsApp or email</h3>
            <p className="mt-3 text-sm text-[#6f685e]">Send photos, a guest list estimate or that decor reel you keep replaying.</p>
            <a className={`${link} mt-3 block`} href={whatsapp}>Chat on WhatsApp</a>
            <a className="mt-1 block hover:underline" href="mailto:celebrate@weddingsvibe.com">celebrate@weddingsvibe.com</a>
          </div>
          <div className="text-center md:px-6">
            <h3 className="text-lg font-semibold">Our Delhi office</h3>
            <address className="mt-3 text-sm not-italic leading-6 text-[#6f685e]">{address}</address>
            <a className={`${link} mt-3 inline-block`} href={directions} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>
        <iframe
          title="Weddings Vibe Delhi office map"
          src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
          loading="lazy"
          className="mt-10 h-72 w-full rounded-2xl border border-[#eadfcb]"
        />
      </section>

      {/* Steps */}
      <section className="bg-[#f8ebe2] py-14">
        <div className={wrap}>
          <h2 className={`${heading} text-center`}>What happens after your enquiry</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-[#cba75f] pt-4">
                <h3 className="text-lg font-semibold">{i + 1}. {title}</h3>
                <p className="mt-2 text-sm leading-6">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Other cities */}
      <section className="bg-[#1e3d2b] py-14 text-[#f4efe2]">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#e8c98a] md:text-4xl">
            Planning from another city?
          </h2>
          <p className="mt-4 leading-7">
            Our office is in Delhi, but your wedding doesn’t have to be. We help couples plan in eight
            destinations, and the first conversation can happen over phone or WhatsApp. So if you’re
            in Pune or Dubai and dreaming of{' '}
            <Link className="underline underline-offset-4" href="/wedding-venues/udaipur">a lake view in Udaipur</Link>,
            you don’t need to book a flight to ask a question.
          </p>
          <p className="mt-3 leading-7">
            Keep two or three possible dates handy, how many guests may stay overnight, and the one
            thing you won’t compromise on.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {cities.map(([name, slug]) => (
              <Link key={slug} href={`/wedding-venues/${slug}`} className="rounded-full border border-[#cba75f] px-5 py-2 text-sm hover:bg-[#cba75f] hover:text-[#1f1b16]">
                {name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className={`${heading} text-center`}>Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-[#eadfcb] border-y border-[#eadfcb]">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none justify-between gap-4 font-medium">
                {q}
                <span className="text-xl leading-none text-[#9a7428] group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm leading-6 text-[#6f685e]">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center">
          Still have a question? <a className={link} href={whatsapp}>Message us on WhatsApp</a> at any time.
        </p>
      </section>
    </div>
  );
}