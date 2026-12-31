import Link from 'next/link';
import { Cormorant_Garamond, Great_Vibes } from 'next/font/google';
import Image from 'next/image';
import { site } from '@/data/site';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'] });
const script = Great_Vibes({ subsets: ['latin'], weight: '400' });

const shell = 'mx-auto w-full max-w-[1100px] px-5 sm:px-8';
const dotted = 'bg-[#fbf1e6] bg-[radial-gradient(#e6c477_1px,transparent_1px)] bg-[size:18px_18px]';
const card = 'rounded-t-[22px] rounded-b-[10px] border border-[#deb65d] border-t-4 border-t-[#81283d] bg-[#fffaf1] p-[22px] text-left shadow-[0_10px_20px_#5b0c2110]';
const rupee = (n) => `₹${n.toLocaleString('en-IN')}`;

// **bold** aur [text](url)
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (!link) return part;
    const href = link[2].replace('https://weddingsvibe.com', '') || '/';
    return <Link key={i} href={href} className="underline">{link[1]}</Link>;
  });
}

function Heading({ title, eyebrow, light }) {
  return (
    <div className="mb-8 text-center">
      {eyebrow && <p className={`${script.className} text-3xl text-[#b88a2e]`}>{eyebrow}</p>}
      <h2 className={`${serif.className} text-3xl leading-tight sm:text-[2.6rem] ${light ? 'text-[#fff7ed]' : 'text-[#7f263b]'}`}>{title}</h2>
      <span aria-hidden="true" className="mt-2 block text-[#b88a2e]">◆</span>
    </div>
  );
}

// Global .ph CSS height ko override kar raha tha, isliye yahan seedha next/image + fixed aspect ratio
function Arch({ image, label, className = '' }) {
  const hasImage = typeof image === 'string' && (image.startsWith('/') || image.startsWith('https://'));
  return (
    <div className={`w-full rounded-t-full rounded-b-[8px] border border-[#d5a13d]/60 p-[7px] ${className}`}>
      <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-t-full border-2 border-[#d5a13d] bg-[#ebdbcd] p-4 text-center text-sm">
        {hasImage
          ? <Image src={image} alt={label} fill sizes="(max-width: 768px) 50vw, 360px" className="object-cover" />
          : <span>{label} photo</span>}
      </div>
    </div>
  );
}

function Block({ block, service }) {
  if (typeof block === 'string') return <p className="my-4 leading-7"><Rich text={block} /></p>;
  if (block.sub) return <h3 className="mb-3 mt-8 font-bold text-[#81283d]">{block.sub}</h3>;

  if (block.list) return (
    <ul className="my-4 list-disc space-y-1 pl-5 leading-7">
      {block.list.map((item) => <li key={item}><Rich text={item} /></li>)}
    </ul>
  );

  if (block.cards) return (
    <div className={`my-6 grid gap-5 ${block.cols === 1 ? '' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
      {block.cards.map(([title, body]) => (
        <article className={card} key={title}>
          <h3 className="mb-2 font-bold text-[#81283d]"><Rich text={title} /></h3>
          {Array.isArray(body)
            ? <ul className="list-disc space-y-1 pl-5">{body.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>
            : <p className="leading-relaxed"><Rich text={body} /></p>}
        </article>
      ))}
    </div>
  );

  if (block.arches) return (
    <div className={`my-6 grid grid-cols-2 gap-[14px] ${block.cols === 3 ? 'md:grid-cols-3' : block.arches.length === 5 ? 'md:grid-cols-5' : 'md:grid-cols-4'}`}>
      {block.arches.map(([label, desc, image]) => (
        <figure className="m-0 text-center" key={label}>
          <Arch label={label} image={image} />
          <figcaption className="mt-3">
            <strong className="text-[#81283d]">{label}</strong>
            {desc && <p className="mt-2 leading-relaxed"><Rich text={desc} /></p>}
          </figcaption>
        </figure>
      ))}
    </div>
  );

  if (block.packages) return (
    <Block service={service} block={{ cards: service.packages.map((p, i) => [`${p.name} · ${p.price ? `From ${rupee(p.price)}` : 'Custom quote'}`, block.packages[i]]) }} />
  );

  if (block.table) return (
    <div className="my-4 overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse bg-[#fffaf1] text-left">
        <thead className="bg-[#7b1f35] text-white">
          <tr>{['Guests', ...service.packages.map((p) => p.name)].map((h) => <th key={h} className="border border-[#deb65d] p-3">{h}</th>)}</tr>
        </thead>
        <tbody>
          {block.table.map((guests) => (
            <tr key={guests}>
              <td className="border border-[#deb65d] p-3">{guests}</td>
              {service.packages.map((p) => <td key={p.name} className="border border-[#deb65d] p-3">{rupee(p.price * guests)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (block.faqs) return block.faqs.map(([q, a]) => (
    <div key={q} className="mb-4">
      <h3 className="font-bold text-[#81283d]">{q}</h3>
      <p className="leading-relaxed"><Rich text={a} /></p>
    </div>
  ));

  return null;
}

// Default UI (Bridal design wala style): jis service ke paas apne sections nahi, wo yahan se banegi
function defaultSections(s) {
  return [
    { title: s.intro.title, blocks: [...s.intro.paragraphs, { cards: s.cards.items }] },
    { title: s.gallery.title, eyebrow: s.gallery.eyebrow, blocks: [{ arches: s.gallery.items.map(([label, image]) => [label, null, image]) }] },
    { title: `${s.name} packages`, tint: true, blocks: [s.packagesIntro, { packages: s.packages.map((p) => p.inclusions) }] },
    ...s.articles.map((a, i) => ({ title: a.title, tint: i % 2 === 1, blocks: [a.copy, ...(a.cards ? [{ cards: a.cards }] : [])] })),
    { title: `${s.name} FAQs`, tint: true, blocks: [{ faqs: s.faqs }] },
  ];
}

export default function ServiceDetailPage({ service }) {
  const { hero, name } = service;
  const sections = service.sections ?? defaultSections(service);
  const cta = service.cta ?? { title: 'Tell us your date and city', copy: 'Share your plans and a planner will call you back with options and packages.' };
  const button = 'inline-block rounded-full px-6 py-3 font-bold';

  return (
    <div className="bg-[#fffdf9] text-[#4b3d3d]">
      <section className="border-b-[6px] border-double border-[#cda047] bg-[#511022] py-16 text-[#fff7ed]">
        <div className={`${shell} grid items-center gap-10 lg:grid-cols-[1fr_.8fr] lg:gap-[72px]`}>
          <div>
            <p className="text-sm font-semibold"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {name}</p>
            <p className={`${script.className} mt-4 text-3xl text-[#e3b95a]`}>{hero.eyebrow}</p>
            <h1 className={`${serif.className} my-3 text-4xl leading-[1.05] sm:text-6xl`}>{hero.title}</h1>
            <p className="mb-5 max-w-[560px] leading-7"><Rich text={hero.copy} /></p>
            <Link href="/contact" className={`${button} bg-[#edc968] !text-[#531326]`}>Get a free quote</Link>
            <p className="mt-4 text-sm font-bold">{hero.price ?? `Starting from ${rupee(service.from)}`}</p>
          </div>
          <Arch label={hero.photoLabel ?? name} image={hero.image} className="mx-auto max-w-[360px]" />
        </div>
      </section>

      {sections.map((section) => (
        <section key={section.title} className={`py-14 sm:py-[76px] ${section.tint ? dotted : ''}`}>
          <div className={shell}>
            <Heading title={section.title} eyebrow={section.eyebrow} />
            {section.blocks.map((block, i) => <Block key={i} block={block} service={service} />)}
          </div>
        </section>
      ))}

      <section id="service-quote" className="border-b-[6px] border-double border-[#cda047] bg-[#511022] py-16 text-center text-[#fff7ed]">
        <div className={shell}>
          <Heading title={cta.title} light />
          <p className="mb-6">{cta.copy}</p>
          <Link href="/contact" className={`${button} ${cta.maroon ? 'bg-[#8f2a47] !text-white' : 'bg-[#edc968] !text-[#531326]'}`}>{cta.button ?? `Ask about ${name.toLowerCase().replace('dj', 'DJ')}`}</Link>
          {cta.phone && <p className="mt-4">Call <a className="underline" href={`tel:${site.phoneLink}`}>{site.phone}</a></p>}
        </div>
      </section>
    </div>
  );
}
// import Link from 'next/link';
// import { EnquiryForm, ImageBox } from '@/components/Site';

// const shell = 'mx-auto w-full max-w-[1100px] px-5 sm:px-8';
// const heading = 'mb-7 text-center font-[family-name:var(--font-playfair,Georgia,serif)] text-4xl leading-tight text-[#7f263b] sm:text-5xl';
// const grid = 'mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3';
// const card = 'rounded-t-[22px] rounded-b-[10px] border border-[#deb65d] border-t-[5px] border-t-[#81283d] bg-[#fffaf1] p-[22px] shadow-[0_10px_20px_#5b0c2110]';
// const dotted = 'bg-[#fff7eb] bg-[radial-gradient(#e6c477_1px,transparent_1px)] bg-[size:18px_18px]';

// function Cards({ items }) { return <div className={grid}>{items.map(([title, copy]) => <article className={card} key={title}><h3 className="mt-0 text-xl font-bold text-[#81283d]">{title}</h3><p className="leading-relaxed">{copy}</p></article>)}</div>; }

// export default function   ({ service }) {
//   const { hero, intro, cards, gallery, packages, packagesIntro, articles, faqs } = service;
//   return <main className="bg-[#fffdf9] text-[#4b3d3d]">
//     <section className="border-b-[6px] border-double border-[#cda047] bg-[#5b0c21] py-16 text-[#fff7ed] sm:py-[70px]"><div className={`${shell} grid items-center gap-9 lg:grid-cols-[1fr_.85fr] lg:gap-[72px]`}><div><p className="text-sm font-semibold"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}</p><p className="mt-4 font-serif text-2xl italic text-[#d8a83b]">{hero.eyebrow}</p><h1 className="my-4 max-w-[650px] font-[family-name:var(--font-playfair,Georgia,serif)] text-4xl leading-[1.04] sm:text-6xl">{hero.title}</h1><p className="max-w-[590px] text-[1.06rem] leading-relaxed">{hero.copy}</p><Link className="mt-3 inline-block rounded-full bg-[#edc968] px-6 py-[13px] font-extrabold text-[#531326]" href="#service-quote">Get a free quote</Link><small className="mt-4 block font-bold">Starting from ₹{service.from.toLocaleString('en-IN')}</small></div><ImageBox image={hero.image} alt={service.name} className="min-h-[360px] max-w-[440px] overflow-hidden rounded-t-[220px] border-2 border-[#ca9730] bg-[#f1ded1] sm:min-h-[480px] lg:max-w-none" /></div></section>
//     <section className="py-[76px]"><div className={shell}><h2 className={heading}>{intro.title}</h2>{intro.paragraphs.map((p) => <p className="mb-5 leading-7" key={p}>{p}</p>)}<Cards items={cards.items} /></div></section>
//     <section className="py-[76px] text-center"><div className={shell}><p className="font-serif text-2xl italic text-[#d8a83b]">{gallery.eyebrow}</p><h2 className={heading}>{gallery.title}</h2><div className="mt-8 grid grid-cols-2 gap-[18px] md:grid-cols-4">{gallery.items.map(([label, image]) => <figure className="m-0" key={label}><ImageBox image={image} alt={`${service.name} ${label}`} className="min-h-[220px] overflow-hidden rounded-t-[150px] border-2 border-[#d5a13d] sm:min-h-[290px]" /><figcaption className="mt-3 font-extrabold text-[#81283d]">{label}</figcaption></figure>)}</div></div></section>
//     <section className={`${dotted} py-[76px]`}><div className={shell}><h2 className={heading}>{service.name} packages</h2><p className="leading-7">{packagesIntro}</p><Cards items={packages.map((pack) => [`${pack.name} · From ₹${pack.price.toLocaleString('en-IN')}`, pack.inclusions.join(' · ')])} /></div></section>
//     {articles.map((article, index) => <section className={`${index % 2 ? dotted : ''} py-[76px]`} key={article.title}><div className={shell}><h2 className={heading}>{article.title}</h2><p className="leading-7">{article.copy}</p>{article.cards && <Cards items={article.cards} />}</div></section>)}
//     <section className={`${dotted} py-[76px]`}><div className={shell}><h2 className={heading}>{service.name} FAQs</h2>{faqs.map(([question, answer]) => <details className="border-b border-[#d8b76c] py-4" key={question}><summary className="cursor-pointer font-extrabold text-[#81283d]">{question}</summary><p className="leading-relaxed">{answer}</p></details>)}</div></section>
//     <section className="bg-[#5b0c21] py-[68px] text-center text-[#fff7ed]" id="service-quote"><div className={shell}><h2 className="mb-7 font-[family-name:var(--font-playfair,Georgia,serif)] text-4xl sm:text-5xl">Tell us your date and city</h2><p>Share your plans and a planner will call you back with options and packages.</p><div className="mt-7 text-left"><EnquiryForm type="service" subject={`Ask about ${service.name}`} slug={service.slug} compact /></div></div></section>
//   </main>;
// }
