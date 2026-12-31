import { notFound } from 'next/navigation';
import { serviceDetails } from '@/data/services';
import ServiceDetailPage from '@/components/ServiceDetailPage';

export function generateStaticParams() {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const seo = serviceDetails[slug]?.seo;
  if (!seo) return { title: 'Wedding services' };
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `https://weddingsvibe.com/services/${slug}` },
  };
}

export default async function ServiceCategoryPage({ params }) {
  const { slug } = await params;
  const service = serviceDetails[slug];
  if (!service) notFound();
  return (
    <>
      {service.schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service.schema).replace(/</g, '\\u003c') }} />
      )}
      <ServiceDetailPage service={service} />
    </>
  );
}

// import { notFound } from 'next/navigation';
// import { services, serviceDetails, getService } from '@/data/services';
// import ServicesCatalog from '@/components/ServicesCatalog';
// import ServiceDetailPage from '@/components/ServiceDetailPage';

// const serviceSeo = {
//   decor: {
//     title: 'Wedding Mandap Decoration Ideas & Decor in India | Weddings Vibe',
//     description: 'Explore wedding mandap decoration ideas, floral decor and stage design across India. Weddings Vibe plans decor around your venue and quotes in writing.',
//   },
//   'photography-film': {
//     title: 'Candid Wedding Photographer for Destination Weddings | Weddings Vibe',
//     description: 'Book a candid wedding photographer for your destination wedding in India. Films, pre-wedding shoots and written quotes, all planned by Weddings Vibe.',
//   },
//   'bridal-makeup': {
//     title: 'Bridal Makeup Artists for Weddings | Weddings Vibe',
//     description: 'Book bridal makeup with trial session, bridal look and on-day touch-ups. Share your date and city with Weddings Vibe and get a free planning call today.',
//   },
//   catering: {
//     title: 'Wedding Catering Services and Menus | Weddings Vibe',
//     description: 'Explore wedding catering with menus, live counters and tasting before you book. Send one enquiry to Weddings Vibe for a free planning call and shortlist.',
//   },
//   'mehendi-artists': {
//     title: 'Bridal Mehendi Artists for Weddings | Weddings Vibe',
//     description: 'Book mehendi artists for bridal and guest mehendi in traditional and modern designs. Share your date and city with Weddings Vibe for a free planning call.',
//   },
//   'dj-music': {
//     title: 'Wedding DJ, Dhol & Live Music Services | Weddings Vibe',
//     description: 'Book a wedding DJ, dhol, live band and sangeet choreography. Send one enquiry to Weddings Vibe and get a free planning call and a shortlist for your event.',
//   },
// };

// export function generateStaticParams() {
//   return services.map((service) => ({ slug: service.slug }));
// }

// export async function generateMetadata({ params }) {
//   const { slug } = await params;
//   const service = getService(slug);
//   if (!service) return { title: 'Wedding services' };
//   const seo = serviceDetails[slug]?.seo || serviceSeo[slug];
//   return {
//     title: seo ? { absolute: seo.title } : `${service.name} services`,
//     description: seo?.description || service.description,
//     alternates: { canonical: `https://weddingsvibe.com/services/${slug}` },
//   };
// }

// export default async function ServiceCategoryPage({ params }) {
//   const { slug } = await params;
//   if (!services.some((service) => service.slug === slug)) notFound();
//   if (serviceDetails[slug]) return <ServiceDetailPage service={serviceDetails[slug]} />;
//   return <ServicesCatalog activeSlug={slug} />;
// }
