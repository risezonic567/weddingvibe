import ServicesCatalog from '@/components/ServicesCatalog';

export const metadata = {
  title: { absolute: 'Wedding Services in India: Decor & More | Weddings Vibe' },
  description: 'Book wedding services in one place: decor, photography, bridal makeup, catering, mehendi and DJ. Send one enquiry for a free planning call and shortlist.',
  alternates: { canonical: 'https://weddingsvibe.com/services' },
};

export default function Services() {
  return <ServicesCatalog />;
}
