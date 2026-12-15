import { weddingImages } from './wedding-images';

// Keep service, story, blog, testimonial, and general FAQ content here.
const serviceInfo = [
  ['Decor', 'Stage, mandap, entry and table styling to match your theme.', 35000, weddingImages.decor, 'Thoughtful mandap, stage and tablescape styling.'],
  ['Photography & film', 'Candid photos, cinematic films and pre-wedding shoots.', 45000, weddingImages.couple, 'Candid photography and films that hold every moment.'],
  ['Bridal makeup', 'Trial session, bridal look and touch-ups on the day.', 18000, weddingImages.makeup, 'Bridal looks, trials and on-day touch-ups.'],
  ['Catering', 'Menus, live counters and tasting before you book.', 950, weddingImages.buffet, 'Menus and live counters your guests will remember.'],
  ['Mehendi artists', 'Bridal and guest mehendi, traditional and modern designs.', 12000, weddingImages.mehendi, 'Beautiful bridal and guest mehendi designs.'],
  ['DJ & music', 'DJ, dhol, live band and sangeet choreography.', 22000, weddingImages.music, 'DJs, dhol and live music for every celebration.'],
];

export const services = serviceInfo.map(([name, description, from, image, shortDescription], index) => ({
  name,
  slug: ['decor', 'photography-film', 'bridal-makeup', 'catering', 'mehendi-artists', 'dj-music'][index],
  description,
  shortDescription,
  from,
  image,
  packages: ['Essential', 'Signature', 'Luxe'].map((tier, tierIndex) => ({
    name: tier,
    price: from * (tierIndex + 1),
    inclusions: [
      ['Planning consultation', 'Core service coverage', 'Dedicated coordinator', 'Setup and teardown'][tierIndex % 4],
      ['Personalised design or schedule', 'Professional team', 'Edited delivery'][tierIndex % 3],
      ['Premium materials and upgrades', 'Priority support', 'On-day coordination'][tierIndex % 3],
    ],
  })),
  faqs: [
    ['Can I book this service without a venue?', 'Absolutely. Our team can help with a standalone service or coordinate it with your venue booking.'],
    ['Can I customise a package?', 'Yes. Share your plans and we will tailor the inclusions and quote.'],
    ['How early should I book?', 'Six to twelve months is ideal for popular dates; ask us about your date.'],
    ['Which cities do you cover?', 'We help couples in the cities listed on our wedding venue pages. Send us your city and we will confirm.'],
    ['Is a consultation included?', 'Yes, your first consultation and estimate are complimentary.'],
  ],
}));

// These sample stories are for the real weddings section, not venue listings.
export const weddings = [
  { slug: 'a-lakeside-udaipur-celebration', title: 'A lakeside celebration in Udaipur', couple: 'Aarav & Meera', images: [weddingImages.couple, weddingImages.haldi, weddingImages.ceremony, weddingImages.mehendi] },
  { slug: 'garden-wedding-in-goa', title: 'A garden wedding in Goa', couple: 'Kabir & Anya', images: [weddingImages.couple, weddingImages.haldi, weddingImages.ceremony, weddingImages.mehendi] },
  { slug: 'modern-jaipur-wedding', title: 'A modern Jaipur wedding', couple: 'Rohan & Diya', images: [weddingImages.couple, weddingImages.haldi, weddingImages.ceremony, weddingImages.mehendi] },
  { slug: 'delhi-courtyard-celebration', title: 'An intimate Delhi courtyard', couple: 'Arjun & Tara', images: [weddingImages.couple, weddingImages.haldi, weddingImages.ceremony, weddingImages.mehendi] },
  { slug: 'bengaluru-evening-vows', title: 'Evening vows in Bengaluru', couple: 'Dev & Nisha', images: [weddingImages.couple, weddingImages.haldi, weddingImages.ceremony, weddingImages.mehendi] },
  { slug: 'mumbai-rooftop-wedding', title: 'A rooftop wedding in Mumbai', couple: 'Ishaan & Rhea', images: [weddingImages.couple, weddingImages.haldi, weddingImages.ceremony, weddingImages.mehendi] },
];

const blogTitles = [
  'A practical guide to choosing your wedding venue',
  'How to plan a beautiful wedding on a budget',
  'Wedding decor ideas that feel personal',
  'Your wedding photography timeline, made simple',
  'A destination wedding planning guide',
  'Questions to ask before booking a caterer',
];

export const posts = blogTitles.map((title, index) => ({
  slug: ['choosing-your-wedding-venue', 'wedding-budget-planning', 'personal-wedding-decor', 'wedding-photography-timeline', 'destination-wedding-guide', 'questions-for-your-caterer'][index],
  title,
  excerpt: `Thoughtful advice from our planning team to make your ${['venue search', 'celebration budget', 'wedding decor', 'photo schedule', 'destination plans', 'menu tasting'][index]} easier.`,
  image: [weddingImages.mandap, weddingImages.couple, weddingImages.decor, weddingImages.bridal, weddingImages.ceremony, weddingImages.buffet][index],
  body: [
    'A wedding should feel like you. Start by listing the moments and people that matter most, then let your venue and vendor choices support those priorities.',
    'Set your date range, guest count and comfortable spending limit before you begin shortlisting. Ask vendors for clear written inclusions, and leave a little room for the unexpected.',
    'Visit in person when possible and picture the flow of your day. Our team can help compare options and connect the details.',
  ],
}));

export const testimonials = [
  { name: 'Aarav & Meera Sharma', quote: 'From our first call to the last dance, Weddingsvibe made planning feel easy. They understood exactly what we wanted for our engagement and handled the details so we could enjoy the day. Everything came together just the way we imagined, and the rose-petal shower as we walked beneath the flower-adorned entrance arch gave us goosebumps',image:'/images/testimonials/wedd1.png' },
  { name: 'Rohan & Aditi Malhotra',quote: 'What we loved most was how responsive and patient the team was. Every question got a clear answer, and when we changed the stage arrangement and seating layout at the last minute, they sorted it without any stress. Our families were impressed too.',image:'/images/testimonials/wedd2.png' },
  { name: 'Kabir & Nisha Kapoor', quote: 'The setup at our outdoor garden venue in Jaipur looked even better than wedding pictured. The floral stage backdrop with cascading white roses and warm golden lighting was beautiful, and our guests kept asking who did it. We will be looking at the photos and videos for years.',image:'/images/testimonials/wedd3.png' },
  { name: 'Vivaan & Priya Singh', quote: 'We had a budget in mind, and the team worked within it without cutting corners on the things that mattered to us. Our 180-guest wedding ran smoothly from morning to night. If you\'re planning a wedding in Jaipur, we\'d happily recommend them to friends and family.',image:'/images/testimonials/wedd4.png' },
];

export const faqs = [
  ['Can I enquire about a venue and services together?', "Yes. Share your city, date and guest count, and we'll look at venue and services together so the budget makes sense as a whole."],
  ['Do you help with venue visits?', 'Yes. We can shortlist venues and arrange visits, and a planner can join so you ask the right questions.'],
  ['Are the starting prices final?', 'No. The "from" price is a starting point. Your final quote depends on your guest count, city and the inclusions you pick, and it\'s always in writing before you pay anything.'],
  ['How do I get started?', "Fill in the quote form or message us on WhatsApp. A planner will call you back with options and prices."],
  ['Can I customise services?', 'Yes. Service packages are a starting point and can be tailored to your plans.'],
  ['Is the first consultation free?', 'Yes, the first consultation and shortlist are complimentary.'],
  ['How can venues join?', 'Use our List your venue form and our partnerships team will be in touch.'],
];
