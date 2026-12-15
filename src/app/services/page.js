import ServicesCatalog from '@/components/ServicesCatalog';
import { faqs, services } from '@/data/content';

export const metadata = {
  title: { absolute: 'Wedding Services in India | Decor, Photography, Catering | Weddings Vibe' },
  description: 'Looking for wedding services in India? Weddings Vibe puts decor, photography, makeup, catering, mehendi and music under one planner, with written quotes before you pay.',
  alternates: { canonical: 'https://weddingsvibe.com/services' },
};

const baseUrl = 'https://weddingsvibe.com';

const serviceSchemaDetails = {
  decor: {
    name: 'Wedding Decor',
    serviceType: 'Wedding decor',
    description: "Mandap and stage design, floral work, entry setups, table styling and lighting, planned around your theme and the venue's layout.",
  },
  'photography-film': {
    name: 'Wedding Photography and Film',
    serviceType: 'Wedding photography and videography',
    description: "Candid photography, cinematic wedding films and pre-wedding shoots, with vendor work you can see before you book.",
  },
  'bridal-makeup': {
    name: 'Bridal Makeup',
    serviceType: 'Bridal makeup',
    description: 'Trial sessions, the bridal look and on-the-day touch-ups.',
  },
  catering: {
    name: 'Wedding Catering',
    serviceType: 'Wedding catering',
    description: 'Menu planning, live counters and tasting before you book, for sit-down dinners and large buffets.',
  },
  'mehendi-artists': {
    name: 'Mehendi Artists',
    serviceType: 'Wedding mehendi',
    description: 'Bridal and guest mehendi in traditional and modern designs, planned around the function schedule.',
  },
  'dj-music': {
    name: 'DJ and Music',
    serviceType: 'Wedding entertainment',
    description: 'DJs, dhol, live bands and sangeet choreography matched to your guests and your function.',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': `${baseUrl}/services#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
      ],
    },
    {
      '@type': 'WebPage',
      '@id': `${baseUrl}/services#webpage`,
      url: `${baseUrl}/services`,
      name: 'Wedding Services in India | Decor, Photography, Catering | Weddings Vibe',
      description: 'Looking for wedding services in India? Weddings Vibe puts decor, photography, makeup, catering, mehendi and music under one planner, with written quotes before you pay.',
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${baseUrl}/#website` },
      about: { '@id': `${baseUrl}/#business` },
      breadcrumb: { '@id': `${baseUrl}/services#breadcrumb` },
      mainEntity: { '@id': `${baseUrl}/services#service-list` },
    },
    {
      '@type': 'ItemList',
      '@id': `${baseUrl}/services#service-list`,
      name: 'Wedding services offered by Weddings Vibe',
      numberOfItems: services.length,
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: { '@id': `${baseUrl}/services#${service.slug}` },
      })),
    },
    ...services.map((service) => {
      const details = serviceSchemaDetails[service.slug];
      return {
        '@type': 'Service',
        '@id': `${baseUrl}/services#${service.slug}`,
        name: details.name,
        serviceType: details.serviceType,
        description: details.description,
        provider: { '@id': `${baseUrl}/#business` },
        areaServed: { '@type': 'Country', name: 'India' },
      };
    }),
    {
      '@type': 'FAQPage',
      '@id': `${baseUrl}/services#faq`,
      mainEntity: faqs.slice(0, 4).map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

export default function Services() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <ServicesCatalog />
    </>
  );
}
