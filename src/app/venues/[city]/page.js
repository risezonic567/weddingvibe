// Keep /venues/:city available while the detailed route remains canonical under /wedding-venues/:city.
export {
  default,
  generateMetadata,
  generateStaticParams,
} from '../../wedding-venues/[city]/page.js';
