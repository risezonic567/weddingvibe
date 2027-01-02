'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Cormorant_Garamond } from 'next/font/google';
import { services, faqs } from '@/data/content';
import { EnquiryForm } from '@/components/Site';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['700'] });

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

const included = [
  'A design consultation and theme ideas',
  'A written quote that lists every inclusion',
  'Verified vendors, with past work you can look at',
  'Setup and breakdown handled by our team',
  'A coordinator available on the wedding day',
];

// Design wali photos. File na mile to service.image dikhegi.
const photos = {
  decor: '/images/service/decor/banner.jpeg',
  'photography-film': '/images/service/photography/photography.jpeg',
  'bridal-makeup': '/images/service/bridalmakeup/Realbride.jpeg',
  catering: '/images/service/Catering/banner.jpeg',
  'mehendi-artists': '/images/service/bridalmakeup/mehendi.jpeg',
  'dj-music': '/images/service/Djmusic/Real%20dance%20floor.jpeg',
};

// Kis function mein kaunsi service highlight hogi
const functions = {
  All: null,
  Mehendi: ['decor', 'photography-film', 'catering', 'mehendi-artists', 'dj-music'],
  Haldi: ['decor', 'photography-film', 'catering', 'dj-music'],
  Sangeet: ['decor', 'photography-film', 'catering', 'dj-music'],
  'Wedding day': ['decor', 'photography-film', 'bridal-makeup', 'catering'],
  Reception: ['decor', 'photography-film', 'bridal-makeup', 'catering', 'dj-music'],
};

const wrap = 'mx-auto w-full max-w-[1040px] px-5';
const goldButton = 'inline-block rounded-full bg-[#cba75f] px-6 py-2.5 text-xs font-semibold !text-[#1f1b16]';
const lineButton = 'inline-block rounded-full border border-[#1f1b16] bg-white px-5 py-2 text-xs font-semibold !text-[#1f1b16]';
const box = 'rounded-[14px] border bg-white p-6 text-[#1f1b16]';

function Arch({ slug, alt }) {
  const fallback = services.find((s) => s.slug === slug)?.image;
  const [src, setSrc] = useState(photos[slug] || fallback);

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-[14px] border border-[#c4a05a] bg-[#e9dfca] outline outline-1 outline-offset-[6px] outline-[#c4a05a]">
      <Image src={src} alt={alt} fill sizes="(max-width: 780px) 100vw, 400px" className="object-cover" onError={() => setSrc(fallback)} />
    </div>
  );
}

function Band({ title, tone = '', children }) {
  const green = tone === 'green';
  const bg = green ? 'bg-[#1e3d2b] text-[#f4efe2]' : tone === 'blush' ? 'bg-[#f8ebe2]' : '';

  return (
    <section className={`pb-11 pt-2 ${bg}`}>
      <div className={wrap}>
        <div aria-hidden="true" className="mb-2 mt-7 text-center tracking-[8px] text-[#c4a05a]">❖✿❖</div>
        {title && <h2 className={`${serif.className} mb-4 text-center text-[30px] leading-tight ${green ? '!text-[#e8c98a]' : '!text-[#3a1a1f]'}`}>{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export default function ServicesCatalog({ activeSlug = null }) {
  const [activeFunction, setActiveFunction] = useState('All');
  const visibleServices = activeSlug ? services.filter((s) => s.slug === activeSlug) : services;
  const highlighted = functions[activeFunction];

  return (
    <div className="bg-[#fffaf4] text-sm leading-7 text-[#1f1b16]">
      <section className="bg-[#501021] pb-10 pt-9 text-[#fffaf4]">
        <div className={`${wrap} grid items-center gap-11 md:grid-cols-[1.2fr_1fr]`}>
          <div>
            <p className="text-[11px] font-semibold tracking-[3px] text-[#cba75f]"><Link href="/">HOME</Link> / <Link href="/services">SERVICES</Link></p>
            <h1 className={`${serif.className} my-3 text-4xl leading-tight !text-[#e8c98a] sm:text-5xl`}>Wedding Services in India, Handled by One Team</h1>
            <p>Ask any couple how their planning began and the story is usually alike. A cousin recommends a decorator, a friend knows a photographer, and someone else has a caterer’s number saved from another event. Within a week you’re managing five different chats, five different quotes and five different ideas of what “included” means.</p>
            <p className="my-3">Weddings Vibe was set up to stop that. We bring wedding vendors in one place, and a single planner coordinates all of them with you. You tell us the city, the date and roughly what you want. We come back with options, written quotes and vendors whose work we’ve seen.</p>
            <a className={goldButton} href="#quote">Get a free quote</a>
          </div>
          <div className="mx-auto w-full max-w-[300px] md:max-w-none"><Arch slug="decor" alt="Indian wedding decor and mandap" /></div>
        </div>
      </section>

      <Band title="Our wedding services">
        <p className="text-center">Pick what you need, or ask for the lot. Each service has its own page with packages and past work.</p>
        <p className="mb-2 mt-3 text-center font-bold">Which function are you planning?</p>
        <div className="mb-7 flex flex-wrap justify-center gap-2">
          {Object.keys(functions).map((name) => (
            <button key={name} type="button" aria-pressed={activeFunction === name} onClick={() => setActiveFunction(name)}
              className={`cursor-pointer rounded-full border border-[#eadfcb] px-4 py-1.5 text-xs font-medium ${activeFunction === name ? 'bg-[#0f2e17] text-white' : 'bg-white text-[#1f1b16]'}`}>
              {name}
            </button>
          ))}
        </div>
        <div className="grid gap-7 md:grid-cols-3">
          {visibleServices.map((service, index) => (
            <article key={service.slug} className={`text-center transition-opacity ${index % 3 === 1 ? 'md:mt-11' : ''} ${highlighted && !highlighted.includes(service.slug) ? 'opacity-30' : ''}`}>
              <div className="mb-5"><Arch slug={service.slug} alt={service.name} /></div>
              <h3 className="text-[17px] font-medium">{service.name}</h3>
              <p>{serviceDescriptions[service.slug]}</p>
              <strong className="my-1.5 block text-[#9a7428]">From ₹{service.from.toLocaleString('en-IN')}{service.slug === 'catering' ? ' / plate' : ''}</strong>
              <Link className={lineButton} href={`/services/${service.slug}`}>View details</Link>
            </article>
          ))}
        </div>
      </Band>

      {!activeSlug && (
        <>
          <Band tone="blush">
            <div className="grid items-center gap-11 md:grid-cols-[1.2fr_1fr]">
              <div>
                <h2 className={`${serif.className} mb-4 text-[30px] leading-tight !text-[#3a1a1f]`}>What You Get With Every Service</h2>
                <p>Each service page spells out what’s included, so nothing surprises you later.</p>
                <ul className="list-disc pl-5">{included.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div className="mx-auto w-full max-w-[300px] md:max-w-none"><Arch slug="decor" alt="Wedding decor setup" /></div>
            </div>
          </Band>

          <Band title="Packages">
            <p className="text-center">Every service comes in three levels. Pick the one that fits your budget and the size of your wedding, or tell us what you need and we’ll customise it.</p>
            <div className="my-5 grid gap-7 md:grid-cols-3">
              {services[0].packages.map((pack, index) => (
                <article key={pack.name} className={`${box} ${index === 1 ? 'border-2 border-[#7a1f38]' : 'border-[#eadfcb]'}`}>
                  <h3 className={`${serif.className} text-2xl`}>{pack.name}</h3>
                  {index === 1 && <p className="text-[11px] font-semibold tracking-[3px] text-[#9a7428]">MOST BOOKED</p>}
                  <p>{packageDescriptions[pack.name]}</p>
                  <p className="font-bold">From ₹{pack.price.toLocaleString('en-IN')}</p>
                  <ul className="mb-3 list-disc pl-5">{pack.inclusions.map((item) => <li key={item}>{item}</li>)}</ul>
                  <Link className={lineButton} href="/contact">Choose {pack.name}</Link>
                </article>
              ))}
            </div>
            <p className="text-center">Not sure which package suits you? Fill in the quote form or message us on WhatsApp. We’ll look at your city, date and guest count and suggest the right option.</p>
            <p className="text-center">Prices shown are starting rates. Your final quote depends on your city, guest count and the inclusions you choose, and it’s always in writing before you pay.</p>
          </Band>

          <Band title="Facilities That Make Booking Easy" tone="green">
            <div className="grid gap-7 md:grid-cols-3">
              {facilities.map(([title, text]) => (
                <article key={title} className={`${box} border-[#eadfcb]`}>
                  <h3 className={`${serif.className} text-2xl`}>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </Band>

          <Band title="Our Work">
            <p className="text-center">A look at recent weddings and setups.</p>
            <div className="mt-6 grid gap-7 sm:grid-cols-3">
              {['decor', 'bridal-makeup', 'mehendi-artists'].map((slug) => <Arch key={slug} slug={slug} alt="Weddings Vibe work" />)}
            </div>
          </Band>

          <Band title="Why Couples Book Wedding Decor, Photography and Catering Services Together" tone="blush">
            <p>Decor, photography and catering depend on each other more than people expect. The decorator’s lighting changes how photos turn out. The caterer’s counters need floor space the decor plan must leave free. When one team coordinates all three, those clashes get fixed on paper instead of on the wedding day. That’s the reason we plan wedding decor, photography and catering services together, and it’s also why many couples save money, since fewer last-minute changes means fewer extra charges.</p>
          </Band>

          <Band title="Wedding Services Across India">
            <p className="text-center">We work with couples across India, from city weddings to destination celebrations. Tell us where you’re getting married and we’ll suggest vendors who already know the venue.</p>
          </Band>

          <Band title="Frequently Asked Questions" tone="blush">
            {faqs.slice(0, 4).map(([question, answer]) => (
              <details key={question} className="group mb-2.5 rounded-[14px] border border-[#eadfcb] bg-white px-5 py-4">
                <summary className="flex cursor-pointer list-none justify-between gap-3 font-medium [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden="true" className="grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-[#cba75f] leading-none">
                    <span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span>
                  </span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </Band>

          <Band>
            <div id="quote" className="grid items-center gap-11 md:grid-cols-[1.2fr_1fr]">
              <div>
                <h2 className={`${serif.className} mb-4 text-[30px] leading-tight !text-[#3a1a1f]`}>Get a Free Quote</h2>
                <p className="mb-3">Tell us what you need and we’ll call you back with options and prices.</p>
                <a className={lineButton} href="https://wa.me/919266730494">Chat on WhatsApp</a>
              </div>
              <EnquiryForm type="service" subject="Request a service quote" />
            </div>
          </Band>
        </>
      )}
    </div>
  );
}