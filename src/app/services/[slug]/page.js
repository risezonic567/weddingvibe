import { notFound } from 'next/navigation';
import { services } from '@/data/content';
import ServicesCatalog from '@/components/ServicesCatalog';
import DecorServicePage from '@/components/DecorServicePage';
import PhotographyServicePage from '@/components/PhotographyServicePage';

const serviceSeo = {
  decor: {
    title: 'Wedding Mandap Decoration Ideas & Decor in India | Weddings Vibe',
    description: 'Explore wedding mandap decoration ideas, floral decor and stage design across India. Weddings Vibe plans decor around your venue and quotes in writing.',
  },
  'photography-film': {
    title: 'Candid Wedding Photographer for Destination Weddings | Weddings Vibe',
    description: 'Book a candid wedding photographer for your destination wedding in India. Films, pre-wedding shoots and written quotes, all planned by Weddings Vibe.',
  },
  'bridal-makeup': {
    title: 'Bridal Makeup Artists for Weddings | Weddings Vibe',
    description: 'Book bridal makeup with trial session, bridal look and on-day touch-ups. Share your date and city with Weddings Vibe and get a free planning call today.',
  },
  catering: {
    title: 'Wedding Catering Services and Menus | Weddings Vibe',
    description: 'Explore wedding catering with menus, live counters and tasting before you book. Send one enquiry to Weddings Vibe for a free planning call and shortlist.',
  },
  'mehendi-artists': {
    title: 'Bridal Mehendi Artists for Weddings | Weddings Vibe',
    description: 'Book mehendi artists for bridal and guest mehendi in traditional and modern designs. Share your date and city with Weddings Vibe for a free planning call.',
  },
  'dj-music': {
    title: 'Wedding DJ, Dhol & Live Music Services | Weddings Vibe',
    description: 'Book a wedding DJ, dhol, live band and sangeet choreography. Send one enquiry to Weddings Vibe and get a free planning call and a shortlist for your event.',
  },
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: 'Wedding services' };
  const seo = serviceSeo[slug];
  return {
    title: seo ? { absolute: seo.title } : `${service.name} services`,
    description: seo?.description || service.description,
    alternates: { canonical: `https://weddingsvibe.com/services/${slug}` },
  };
}

export default async function ServiceCategoryPage({ params }) {
  const { slug } = await params;
  if (!services.some((service) => service.slug === slug)) notFound();
  if (slug === 'decor') return <DecorServicePage />;
  if (slug === 'photography-film') return <PhotographyServicePage />;
  return <ServicesCatalog activeSlug={slug} />;
}
