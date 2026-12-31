import { weddingImages } from './wedding-images';

const serviceInfo = [
  ['Decor', 'decor', 'Stage, mandap, entry and table styling to match your theme.', 35000, weddingImages.decor, 'Thoughtful mandap, stage and tablescape styling.'],
  ['Photography & film', 'photography-film', 'Candid photos, cinematic films and pre-wedding shoots.', 45000, weddingImages.couple, 'Candid photography and films that hold every moment.'],
  ['Bridal makeup', 'bridal-makeup', 'Trial session, bridal look and touch-ups on the day.', 18000, weddingImages.makeup, 'Bridal looks, trials and on-day touch-ups.'],
  ['Catering', 'catering', 'Menus, live counters and tasting before you book.', 950, weddingImages.buffet, 'Menus and live counters your guests will remember.'],
  ['Mehendi artists', 'mehendi-artists', 'Bridal and guest mehendi, traditional and modern designs.', 12000, weddingImages.mehendi, 'Beautiful bridal and guest mehendi designs.'],
  ['DJ & music', 'dj-music', 'DJ, dhol, live band and sangeet choreography.', 22000, weddingImages.music, 'DJs, dhol and live music for every celebration.'],
];

export const services = serviceInfo.map(([name, slug, description, from, image, shortDescription]) => ({
  name, slug, description, from, image, shortDescription,
  packages: ['Essential', 'Signature', 'Luxe'].map((name, index) => ({
    name, price: from * (index + 1),
    inclusions: [['Planning consultation', 'Core service coverage'], ['Personalised design or schedule', 'Professional team'], ['Premium materials and upgrades', 'On-day coordination']][index],
  })),
  faqs: [
    ['Can I book this service without a venue?', 'Absolutely. Our team can help with a standalone service or coordinate it with your venue booking.'],
    ['Can I customise a package?', 'Yes. Share your plans and we will tailor the inclusions and quote.'],
    ['How early should I book?', 'Six to twelve months is ideal for popular dates; ask us about your date.'],
  ],
}));

const detail = (slug, content) => ({ ...services.find((service) => service.slug === slug), ...content });

export const serviceDetails = {
};

export const getService = (slug) => services.find((service) => service.slug === slug);


// ===== Is poore block ko services.js ke END mein paste karo =====
const sec = (title, blocks, extra = {}) => ({ title, blocks, ...extra });
const tint = { tint: true };

Object.assign(serviceDetails, {
  decor: detail('decor', {
    seo: { title: 'Wedding Mandap Decoration Ideas in India | Weddings Vibe', description: 'Wedding mandap decoration ideas in India with floral, palace and beach styles. Destination wedding decor planned around your venue, quoted in writing.' },
    hero: { eyebrow: 'Shubh Mandap', title: 'Wedding Mandap Decoration Ideas in India', photoLabel: 'Mandap', price: 'Decor from ₹35,000', image: weddingImages.decor, copy: 'You will take your pheras under it, and it will sit behind you in half your photos. We plan the mandap around your venue, muhurat and guest list, and give you a written quote before you commit.' },
    packages: [{ name: 'Essential', price: 35000 }, { name: 'Signature' }, { name: 'Luxe' }],
    sections: [
      sec('Start with the venue, not the picture', [
        'A mandap that looks grand in a saved photo can disappear on a wide lawn, or swallow a small courtyard. Before choosing a style, stand where your guests will sit and look at what is behind the pheras: a lake, a plain wall, a parking lot or open sky. That view decides how tall, how open and how full the structure should be.',
        'Then check the clock. A morning muhurat gets its colour from daylight, so fabric and fresh flowers do the work. After dark, the same mandap needs warm light from the front and sides, or faces fall into shadow.',
      ]),
      sec('Mandap styles couples ask us for', [{ cols: 3, arches: [
        ['Fresh floral', 'Marigold, rose, tuberose and jasmine in layers. Warm in photos and lovely for traditional day ceremonies.', weddingImages.floral],
        ['Palace-inspired', 'Carved pillars, deep drapes and brass accents. At home in the heritage venues of Udaipur and Jaipur.',weddingImages.Palaceinspired],
        ['Pastel and minimal', 'Ivory, blush and sage with clean lines. Good for intimate morning weddings.',weddingImages.Pastelandminimalphoto],
        ['Garden and greenery', 'Foliage, hanging greens and lanterns for lawns around Jim Corbett and Uttarakhand.',weddingImages.Gardenandgreeneryphoto],
        ['Beachfront', 'Light fabric, a firmly anchored frame and hardy flowers that can take a Goa breeze.',weddingImages.Beachfrontphoto],
        ['Chandelier and temple style', 'Crystal for indoor evenings, or carved frames for families who want a ritual-led look.',weddingImages.Chandelierandtemplestylephoto],
      ] }], tint),
      sec('Small details that make a mandap work', [{ list: [
        '**Room for the rituals.** Count the couple, pandit and both sets of parents, with space to walk around the fire.',
        '**Clear sightlines.** Slim front pillars and no tall arrangements at seated eye level.',
        '**Fire safety.** Keep drapes and dry décor well away from the havan kund, and ask for an extinguisher nearby.',
        '**Comfort.** Shade for noon ceremonies, fans in humid places, heaters where winter nights turn cold.',
        '**Venue rules.** Ask about open flame, drilling, setup hours, outside decorators and when everything must come down.',
      ] }]),
      sec('Floral wedding decor price: what changes it', [
        'Our decor starts from ₹35,000. The final floral wedding decor price depends on four things.',
        { cards: [['Which flowers', 'Local marigold and seasonal blooms cost far less than orchids, lilies or flowers flown in.'], ['How much is covered', 'A mandap alone is one budget. An arch, aisle, hangings and backdrop add to it.'], ['Venue height and size', 'Tall halls and long lawns need more material and labour.'], ['Date and location', 'Peak dates push flower rates up. Destination weddings add transport and team stay.']] },
        'On a tight budget, put flowers on the mandap, entrance and photo backdrop. Keep table styling simple, and ask whether haldi or mehendi pieces can be reused.',
      ], tint),
      sec('Wedding stage decoration cost: check before you budget', [
        'The reception stage is where hundreds of guests come up for photos, so plan it for people, not only for looks. Wedding stage decoration cost moves with:',
        { list: ['Stage size, height and steps, ideally with separate ways up and down', 'Backdrop material: fabric, flowers, LED panel or mirror work', 'Lighting, which often costs more than families expect', 'Seating, name signs and themed entrances'] },
        'Ask for the sangeet and reception stages to be quoted separately, and coordinate the sangeet one with your [DJ and dance floor](https://weddingsvibe.com/services/dj-music).',
      ]),
      sec('Wedding decor packages', [
        { packages: [['Design consultation', 'Mandap decor', 'Setup and takedown'], ['Mandap and entrance', 'Reception stage and backdrop', 'Lighting plan'], ['Decor across all functions', 'Aisle, tables and photo corners', 'On-day coordinator']] },
        'Every written quote lists each item, so you know what is included.',
      ]),
      sec('Destination wedding decor in India', [
        { cards: [['[Goa](https://weddingsvibe.com/wedding-venues/goa)', 'Wind and humidity. The structure matters as much as the flowers.'], ['[Udaipur](https://weddingsvibe.com/wedding-venues/udaipur) and [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur)', 'Let the architecture show. Frame it, don’t cover it.'], ['[Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer)', 'Heat and dust by day, warm lighting after sunset.'], ['[Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett) and [Rishikesh](https://weddingsvibe.com/wedding-venues/rishikesh)', 'Soft, natural palettes. Plan early how materials will reach the site.']] },
        'We also plan decor in [Uttarakhand](https://weddingsvibe.com/wedding-venues/uttarakhand) and [Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr).',
      ], tint),
      sec('Decor for every function', [{ list: [
        '**Haldi:** yellow tones, washable seating, shade.',
        '**Mehendi:** low seats with back support and good light for artists. See our [mehendi artists](https://weddingsvibe.com/services/mehendi-artists).',
        '**Sangeet:** stage, lighting and dance floor.',
        '**Ceremony:** mandap, aisle and entrance.',
        '**Reception:** stage, backdrop and tables, planned with your [catering layout](https://weddingsvibe.com/services/catering).',
      ] }]),
      sec('How we work', ['Send us your city, date and guest count. We hold a design consultation, share theme ideas and send a written quote with every inclusion. Our team sets up and takes down, and a coordinator is available on the wedding day.']),
      sec('Wedding decor FAQs', [{ faqs: [
        ['Which mandap style suits a day wedding?', 'Fresh floral, pastel or garden styles usually look their best in daylight.'],
        ['How early should we book decor?', 'Six to twelve months is ideal for popular dates. For a closer date, ask us and we will check.'],
        ['Can we bring our own reference photos?', 'Please do. We adapt them to your venue size, season and budget.'],
        ['Can we book decor without a venue?', 'Yes. Decor can be booked on its own or with your [wedding venue](https://weddingsvibe.com/wedding-venues).'],
        ['Do you plan destination wedding decor across India?', 'We plan it in Goa, Udaipur, Jaipur, Jaisalmer, Rishikesh, Jim Corbett, Uttarakhand and Delhi NCR.'],
      ] }], tint),
    ],
    cta: { title: 'Tell us about your venue', copy: 'Share your city, date and the look you have in mind. A planner will call you back with options.', button: 'Request a decor quote' },
  }),

  'photography-film': detail('photography-film', {
    seo: { title: 'Candid Wedding Photographer for Destination Weddings | Weddings Vibe', description: 'Book a candid wedding photographer for your destination wedding in India. Films, pre-wedding shoots and written quotes, all planned by Weddings Vibe.' },
    hero: { eyebrow: 'Yaadein', title: 'Candid Wedding Photography and Films for Destination Weddings', photoLabel: 'Couple', price: 'From ₹45,000', image: weddingImages.photography, copy: 'Your mother fixing your dupatta. Your father pretending he is not crying. Weddings Vibe helps you book a team that catches these, with a written quote before you commit.' },
    packages: [{ name: 'Essential', price: 45000 }, { name: 'Signature' }, { name: 'Luxe' }],
    sections: [
      sec('A candid wedding photographer for your destination wedding', [
        'A destination wedding rarely runs like a studio shoot. Guests land at different times, functions spill over two or three days and nobody wants to stop dancing for a pose. A candid wedding photographer for a destination wedding follows the day as it moves, and still sets aside time for family portraits.',
        'Before you book, ask to see one complete wedding, not only a highlight reel. Ten beautiful frames are easy. Six hundred consistent ones, including a dim sangeet and a harsh noon haldi, tell you far more.',
        'Then give your team a short list: grandparents, the gift from your late aunt, the friend flying in from abroad. A photographer cannot guess who matters most.',
      ]),
      sec('Wedding cinematography packages India: what to compare', [
        { arches: [['Highlight film', 'The short edit you will replay. Ask its length.',weddingImages.highlightedfilm], ['Teaser', 'A quick clip to share. Ask when it arrives.',weddingImages.teaser], ['Ceremony film', 'Pheras and rituals in full. Ask how many cameras.',weddingImages.ceremonyfilm], ['Drone shots', 'Check venue rules and the Digital Sky airspace map.',weddingImages.droneshot]] },
        'Ask about sound too. A lapel or recorder near the mandap saves the mantras and vows, which a camera microphone often loses under music.',
      ], tint),
      sec('Questions to settle before you pay', [{ list: [
        'Who will actually shoot on your date?',
        'How many edited photos, and by when will photos, album and film arrive?',
        'Do you get raw files, and is there an extra charge?',
        'How are footage and photos backed up after each function?',
        'May the team publish your pictures, or do you want them kept private?',
        'Who pays for travel, stay, extra hours and revisions?',
      ] }]),
      sec('Pre wedding shoot locations Udaipur couples love', [{ cards: [['Lake Pichola ghats', 'Soft sunrise light and water behind you.'], ['Fateh Sagar Lake', 'Open views and an easy evening mood.'], ['City Palace area', 'Carved balconies and old stone.'], ['Haveli courtyards', 'Lovely for traditional outfits and close portraits.'], ['Old city lanes', 'Colourful doors and candid walking shots.'], ['Before you go', 'Confirm permission and fees, start early and carry comfortable footwear.']] }], tint),
      sec('Light and timing by city', [{ list: [
        '[Udaipur](https://weddingsvibe.com/wedding-venues/udaipur) and [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur): palaces and courtyards suit soft evening light.',
        '[Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer): plan portraits for the golden hour before sunset.',
        '[Goa](https://weddingsvibe.com/wedding-venues/goa): avoid harsh midday sun and allow for sea wind.',
        '[Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett), [Rishikesh](https://weddingsvibe.com/wedding-venues/rishikesh) and [Uttarakhand](https://weddingsvibe.com/wedding-venues/uttarakhand): hills and trees lose light early.',
        '[Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr): winter haze and short days call for an earlier couple shoot.',
      ] }]),
      sec('Wedding photographer in Delhi NCR price and packages', [
        'The wedding photographer in Delhi NCR price depends on team size, hours, number of functions, film, drone, albums and travel. If the budget is tight, keep the full team for the wedding and a lighter one for smaller functions.',
        { packages: [['Planning consultation', 'Candid photography', 'Edited photo set'], ['Photo and video team', 'Highlight film and teaser', 'Wedding album'], ['Multiple functions', 'Full ceremony film and drone, where allowed', 'Pre-wedding shoot']] },
      ], tint),
      sec('Photography FAQs', [{ faqs: [
        ['Is candid photography enough on its own?', 'Most families want both. Candid covers moments, and a short posed session covers the people.'],
        ['Should we do a pre-wedding shoot with the same team?', 'It helps. You get used to the camera, and they learn how you two are together.'],
        ['How early should we book?', 'Six to twelve months is ideal for popular dates. For a closer date, ask us and we will check.'],
        ['Can we book without a venue?', 'Yes. Book it alone or with your [wedding venue](https://weddingsvibe.com/wedding-venues).'],
        ['What else helps the photos?', 'Good [bridal makeup](https://weddingsvibe.com/services/bridal-makeup) and well-lit [mandap decor](https://weddingsvibe.com/services/decor).'],
      ] }]),
    ],
    cta: { title: 'Tell us your dates and city', copy: 'Share the functions you want covered. A planner will call you back with options.', button: 'Request a photography quote' },
  }),
  'bridal-makeup': detail('bridal-makeup', {
    seo: { title: 'Bridal Makeup Artist in India | Weddings Vibe', description: 'Find a bridal makeup artist in India with Weddings Vibe. Get trial sessions, HD bridal makeup packages and destination wedding makeup support.' },
    hero: { eyebrow: 'Shubh Vivah', title: 'Bridal Makeup Artist in India for Your Wedding Day', photoLabel: 'Real bride', image: weddingImages.Realbride, copy: 'You will see these photos for the rest of your life, and you will wear this face for ten hours or more. Weddings Vibe helps you find a bridal makeup artist who can manage both, with a trial, a written quote and touch-ups on the day.' },
    sections: [
      sec('Makeup that still looks like you', [
        'A good bridal look does not start with a shade card. It starts with questions. What colour is your lehenga? Is the ceremony at noon under open sky or at night under warm lights? Does your skin turn oily by afternoon, or feel tight in winter? Do you usually wear kajal and little else?',
        'The answers change the base, the lip colour, the eye work and even the hairstyle. So before we suggest anyone, we build a short brief with you: your functions, city, outfits, skin concerns, budget and a few reference photos. You then see work from artists who suit that brief.',
        { cards: [['Wedding day bridal look', 'Traditional or contemporary, with hair, lashes, dupatta setting and saree or lehenga draping.'], ['Engagement and reception', 'Softer for a daytime ring ceremony, more definition and shine for an evening reception.'], ['Haldi, mehendi and sangeet', 'Light, sweat-friendly looks that survive turmeric, long sitting hours and dancing.'], ['Family, bridesmaids and groom', 'Party makeup, hairstyling and groom grooming, scheduled so nobody delays the bride.']] },
      ]),
      sec('Bridal looks for every function', [{ arches: [['Haldi',null, weddingImages.haldi], ['Mehendi', null, weddingImages.mehendi], ['Wedding', null, weddingImages.wedding], ['Reception', null, weddingImages.reception]] }], { eyebrow: 'Har rasam, ek naya roop' }),
      sec('HD bridal makeup packages', [
        'HD makeup uses finely milled products applied in thin layers, so skin still looks like skin in close-up photos and video. Airbrush is a different method: foundation is sprayed on as a fine mist. It often suits long, humid functions, though very dry or flaky skin may need extra preparation. Your trial is the place to decide.',
        { packages: [['Consultation and trial session', 'HD bridal look with lashes and hair', 'Dupatta setting and draping', 'Touch-ups on the day'], ['Everything in Essential', 'Choice of HD or airbrush', 'Premium products', 'A second function look'], ['Everything in Signature', 'Engagement or reception look', 'Artist on site for outfit change', 'Day-of coordination']] },
        'Every quote lists what is included. Ask about travel, stay, early-start charges, extra looks and family makeup before you confirm, because these move the final bill most.',
      ], tint),
      sec('Bridal makeup trial price and what to check', [
        'The bridal makeup trial price depends on the artist, the products, whether you visit a studio or the artist comes to you, and how many looks you try. Some artists include it in a package, others bill it separately and may adjust the fee on booking. Get that in writing.',
        'Book the trial about four to eight weeks ahead. Then make it work for you:',
        { list: ['Wear a top close to your outfit colour and carry your jewellery, or clear photos of it.', 'Check the face in daylight and take pictures with flash and without.', 'Keep the makeup on for five or six hours. Notice creasing under the eyes, shine and transfer.', 'Mention allergies and sensitive skin, and ask for a patch test for lash glue or new products.', 'Say what you dislike. “Less shimmer” is far more useful than a polite nod.'] },
      ]),
      sec('Destination wedding makeup artist', [
        'Away from home, you cannot walk into your usual salon if something goes wrong. A destination wedding makeup artist travels with a full kit, plans around your function timings and stays close for touch-ups. Weather matters too:',
        { cards: [['Goa', 'Humidity and sea breeze call for a long-wear base and hair that holds.'], ['Jaisalmer, Jaipur, Udaipur', 'Dry air and bright sun need good hydration under makeup and SPF before day events.'], ['Rishikesh, Jim Corbett, Uttarakhand', 'Cool mornings and outdoor mandaps mean rich skin prep and pinned, wind-proof draping.']] },
        'We also help couples in Delhi NCR. If you are still choosing a location, see our [wedding venues](/wedding-venues).',
      ], tint),
      sec('Plan your wedding morning backwards', [
        'Start from the time you must be at the mandap, not the time you want to wake up. Bridal makeup, hair and draping usually need about two and a half to three hours. Add 30 minutes of buffer and time for solo portraits. Eat before the artist begins, wear a front-open top, and keep safety pins, bindis, lip colour and blotting paper with one trusted person.',
        'With Weddings Vibe, your makeup team, photographer, decor and venue can share one schedule and one point of contact.',
      ]),
      sec('Bridal makeup FAQs', [{ faqs: [
        ['How do I choose a bridal makeup artist in India?', 'Look at recent brides with a skin tone like yours, in unfiltered photos and video. Confirm who will actually do your face, which products are used and what the quote covers.'],
        ['What do HD bridal makeup packages include?', 'Usually skin prep, HD base, eye makeup, lashes, contouring, hair and draping. Inclusions differ, so check your written quote.'],
        ['Is HD makeup better than regular makeup?', 'It tends to look finer on camera. Skill, skin prep and the right shade matter just as much as the label.'],
        ['How early should I book?', 'Six to twelve months ahead is ideal for popular wedding dates. For a closer date, send it to us and we will check.'],
        ['Can I book makeup without booking a venue?', 'Yes. Makeup can be booked on its own or along with your venue.'],
      ] }], tint),
    ],
    cta: { title: 'Tell us your date and city', copy: 'Share your functions and the look you have in mind. A planner will call you back about artists and packages.', maroon: true },
  }),

  catering: detail('catering', {
    seo: { title: 'Wedding Catering Services in India | Weddings Vibe', description: 'Wedding catering services in India with menu ideas, live counters and tasting before you book. Share your date and guest count for a free quote.' },
    hero: { eyebrow: 'Atithi Devo Bhava', title: 'Wedding Catering Services in India', photoLabel: 'Wedding feast',image: weddingImages.cateringbanner, price: 'From ₹950 per plate', copy: 'Guests may forget the colour of the drapes. They will not forget cold paneer or a twenty-minute wait for a roti. Weddings Vibe helps you plan the menu, taste it before you book and get it served on time.' },
    sections: [
      sec('Food planned around your guests', [
        'A good caterer starts by asking who is coming. How many elders eat early and light? Are there Jain guests? Will the baraat arrive hungry at 9 pm or at midnight? Is the pheras muhurat late enough that close family needs a second round of chai and snacks?',
        'These details matter more than the length of the menu card. Our wedding catering services in India begin with your functions, city, guest count, food habits and budget. You then get a written quote with inclusions, and a tasting before anything is final. Planning the rest of the celebration too? Explore our [wedding services](https://weddingsvibe.com/services), or start with [mandap decoration ideas](https://weddingsvibe.com/services/decor).',
      ]),
      sec('Wedding menu ideas India families love', [
        'Pick food that suits the season, the hour and your family. A menu with a clear character is remembered longer than one with a little of everything.',
        { cards: [['North Indian winter wedding', 'Tomato shorba, paneer tikka, dal makhani, sarson da saag with makki roti, gajar halwa and hot jalebi.'], ['Summer day function', 'Aam panna, dahi bhalla, light paneer gravy, jeera rice, phulka, mango kulfi and plenty of chaas.'], ['Rajasthani flavours', 'Dal baati churma, gatte ki sabzi, ker sangri, bajra roti and malpua. A lovely fit for [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur) or [Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer).'], ['South Indian celebration', 'Banana-leaf service with sambar, rasam, avial, poriyal, curd rice, payasam and filter coffee.'], ['Jain and satvik', 'Dishes without onion, garlic or root vegetables, cooked and served with separate utensils and clear labels.'], ['Mixed guest list', 'Familiar Indian mains with one Asian or Italian corner for the younger crowd. One corner is enough.']] },
        'A balanced starting point: three or four starters, two or three gravies, one dal, one rice, two or three breads and three desserts. Share allergies early, and label dishes with nuts or dairy.',
      ], tint),
      sec('Live counters wedding catering', [
        'Food made in front of guests tastes better because it arrives hot. It also gives people something to gather around between rituals.',
        { arches: [['Chaat and golgappa', 'Always busy, so give it room.',weddingImages.chaat], ['Tandoor', 'Fresh rotis, tikkas and kebabs.',weddingImages.tandoor], ['Dosa and appam', 'A light, filling choice for all ages.',weddingImages.dosa], ['Jalebi and rabri', 'Best near the end of dinner.',weddingImages.jalebi]] },
        'Five well-run counters beat twelve rushed ones. Keep them away from the entrance and stage, leave space for a queue, and check that the venue allows open flame, charcoal or extra power load.',
      ]),
      sec('Wedding catering cost per plate', [
        'Our catering packages start at ₹950 per plate. The final rate moves with your city, date, menu, number of live counters, non-vegetarian dishes and the style of service. See what each of our [catering packages](https://weddingsvibe.com/services/catering/details) includes.',
        { packages: [['Planning consultation', 'Vegetarian buffet menu', 'Basic service staff and crockery'], ['Menu tasting', 'Wider menu with live counters', 'Uniformed service team'], ['Dedicated coordinator', 'Premium menu and counters', 'On-day coordination']] },
        { sub: 'What the starting rates add up to, per meal' },
        { table: [200, 300, 500] },
        'These are simple multiplications of starting rates, not a quote. Before you sign, ask about GST, fuel, transport, crockery, water, extra plates and overtime. Also ask how guests are counted: by plates used, or by a fixed minimum.',
      ], tint),
      sec('Before you book: a tasting checklist', [{ list: ['Taste the dishes you will actually serve, especially dal, paneer, bread and one dessert.', 'Bring one elder and one fussy eater. Their feedback is useful.', 'Ask who will cook on the day and how many servers and buffet lines are planned.', "Check the caterer’s FSSAI licence or registration and ask what water is used for cooking and ice.", 'Agree on what happens if more guests arrive, and who handles leftover food.', 'Write the final menu, timings and counts into the agreement.'] }]),
      sec('Wedding catering FAQs', [{ faqs: [
        ['How early should we book?', 'Six to twelve months is ideal for popular dates. For a closer date, send it to us and we will check.'],
        ['Can we book catering without a venue?', 'Yes. First confirm that your venue allows outside caterers, as many hotels do not.'],
        ['Can we change a package?', 'Yes. Add or drop dishes and counters, and we will revise the written quote.'],
        ['Are vegetarian and non-vegetarian food kept apart?', 'Ask for separate cooking areas, counters, utensils and servers, and have it written into the quote.'],
        ['Which cities do you cover?', '[Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), Delhi NCR, Rishikesh, Jaipur, Uttarakhand, Jaisalmer and [Goa](https://weddingsvibe.com/wedding-venues/goa). Also see our [wedding venues](https://weddingsvibe.com/wedding-venues).'],
      ] }], tint),
    ],
    cta: { title: 'Let’s plan your wedding feast', copy: 'Share your date, city and guest count. A planner will call you back about menus and tasting.' },
  }),

  'mehendi-artists': detail('mehendi-artists', {
    seo: { title: 'Bridal Mehendi Artist in India | Weddings Vibe', description: 'Find a bridal mehendi artist in India with Weddings Vibe. Arabic and traditional designs, wedding booking and guest artists for sangeet.' },
    hero: { eyebrow: 'Mehendi ki Raat', title: 'Bridal Mehendi Artist in India for Your Wedding', photoLabel: 'Bridal hands', image:weddingImages.mehendibanner, price: 'From ₹12,000', copy: 'You will sit still for hours, then look at your hands for days. Weddings Vibe helps you find a bridal mehendi artist whose lines you love, with a written quote and timings agreed before the first cone opens.' },
    sections: [
      sec('Choosing your bridal mehendi artist', [
        'Look past the first photo in a portfolio. Zoom in. Are the fine lines separate, or have they bled into each other? Are both hands equally neat? Ask for a picture of the stain two days later, because that is the colour your guests will actually see.',
        'Then talk about yourself. Your lehenga, your jewellery, how long you can sit, whether you want your partner’s name, a baraat scene or your pet tucked into the palm. A good artist plans coverage around these, not around a fixed catalogue. For the paste, ask what goes into it. Natural henna stains orange first and deepens to reddish brown over a day or two. Avoid “black mehendi”: it may contain a hair-dye chemical called PPD, which can burn or scar skin.',
      ]),
      sec('Arabic bridal mehendi designs and other styles', [
        { arches: [['Arabic', 'Bold vines running diagonally, with open skin between. Quicker to apply.',weddingImages.Arabic], ['Traditional', 'Dense paisleys, peacocks and jaal up to the elbows. Needs the most time.',weddingImages.Traditional], ['Indo-Arabic', 'Flowing outlines with detailed filling. A good middle path.',weddingImages.Indo], ['Minimal', 'A mandala or fine finger work, for light outfits and day weddings.',weddingImages.Minimal]] },
        'Saved a design online? Bring it, but let the artist adjust it. A pattern drawn on a long palm can look crowded on a small one.',
      ], tint),
      sec('Mehendi artist for wedding booking: plan it right', [
        'Book six to twelve months ahead for popular dates. Keep your mehendi one or two days before the wedding so the colour has time to deepen. Full bridal hands and feet can take four to seven hours, depending on detail. Before you confirm, settle these:',
        { list: ['Date, start time, venue and the city, with travel and stay if the artist is coming from outside.', 'Coverage for hands and feet, and the name of the artist who will do the bride’s work.', 'Guest count, number of assisting artists and the hours they will stay.', 'Advance, balance, overtime and what happens if the date moves.', 'A patch test a few days before if your skin is sensitive.'] },
      ]),
      sec('Guest mehendi artists for sangeet and family functions', [
        'Guest mehendi works best when nobody has to choose between their turn and the dance floor. A simple palm or back-of-hand design takes about ten minutes. If 60 guests want one hand each, that is roughly ten hours of work, so three artists need a little over three hours.',
        'Seat the artists away from speakers and food counters, give them bright light and chairs with arm support, and keep tissues nearby. Start early with elders, so they are done before dinner. Planning the food too? See our [wedding catering services](/services/catering), and for the setting, [mandap and function decor](/services/decor).',
      ], tint),
      sec('Mehendi packages', [
        { packages: [['Design consultation', 'Bridal mehendi on hands', 'Aftercare guidance'], ['Detailed bridal hands and feet', 'Personalised motifs', 'Guest mehendi support'], ['Lead bridal artist and team', 'Guest mehendi counter', 'Dedicated coordination']] },
        'Your [mehendi package](https://weddingsvibe.com/services/mehendi-artists/details) quote lists coverage, artists and hours, so you know what is included.',
      ]),
      sec('Aftercare for a darker stain', [{ list: ['Leave the paste on for six hours or more if your skin is comfortable.', 'Dab lemon and sugar lightly once it starts drying. Skip it if it stings.', 'Scrape the paste off. Keep water away for as long as you can, ideally 12 hours.', 'Apply a little mustard or coconut oil, and keep your hands warm.', 'Finish waxing and manicure before mehendi day, not after.'] }], tint),
      sec('Mehendi FAQs', [{ faqs: [
        ['How much does a bridal mehendi artist cost?', 'Our packages start at ₹12,000. Coverage, detail, city, travel and guest count change the final quote.'],
        ['Can I book mehendi without booking a venue?', 'Yes. Book it on its own or along with your venue.'],
        ['Are Arabic designs suitable for brides?', 'Yes. Ask for fuller filling on the palms if you want a richer bridal look.'],
        ['Which cities do you cover?', 'Couples in [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), [Goa](https://weddingsvibe.com/wedding-venues/goa), [Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr), Jim Corbett, Rishikesh, Jaisalmer and Uttarakhand can enquire. See all [wedding venues](/wedding-venues).'],
        ['Who else can you arrange?', 'You can add [bridal makeup](/services/bridal-makeup) and other [wedding services](/services).'],
      ] }]),
    ],
    cta: { title: 'Tell us your date and style', copy: 'Share your city, functions and guest count. A planner will call you back about artists and packages.' },
  }),

  'dj-music': detail('dj-music', {
    seo: { title: 'Wedding DJ in India | Dhol & Live Band – Weddings Vibe', description: 'Book a wedding DJ in India with dhol players, a live band and sangeet choreography. Plan your music with Weddings Vibe and get a free quote.' },
    hero: { eyebrow: 'Shaadi ki dhun', title: 'Wedding DJ in India for Every Function, from Haldi to the Last Dance', photoLabel: 'Real dance floor' ,image:weddingImages.real , copy: "Ask your guests a year later what they remember. Someone will bring up the song that finally got Nani dancing. If you are looking for a wedding DJ in India, [Weddings Vibe](https://weddingsvibe.com/) can also line up the dhol, the singers and the sangeet choreographer, so you explain your wedding once and not four times." },
    sections: [
      sec('Music that reads the room', [
        "You already have a playlist. What it cannot do is notice that the floor has just emptied, or that your mama is walking up with a request and a very hopeful face. That part is the DJ's job.",
        "So before we suggest anyone, we ask about your people. Is it a Punjabi side marrying a Tamil side? Do the elders love Kishore Kumar? Is there a song that was played at your parents' wedding? Is there one that must never, ever come on? Ten minutes of this tells a DJ more than a form with a tick box for \"Bollywood\".",
        { cards: [['Wedding DJ', 'Sound, mixing and crowd reading for sangeet, cocktail, reception and after-party.'], ['Dhol players', 'Baraat, groom and bride entries, mehendi and that unplanned bhangra circle.'], ['Live band or singers', 'Sufi, retro Bollywood, acoustic or instrumental sets for slower hours.'], ['Sangeet choreography', 'Routines for the couple, parents, cousins and friends, including people who say they cannot dance.']] },
      ]),
      sec('A sound for every function', [
        { arches: [['Haldi',null,weddingImages.Haldi], ['Mehendi',null,weddingImages.Mehendi], ['Sangeet',null,weddingImages.sangeet], ['Reception',null,weddingImages.Reception]] },
        // 'Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help.',
        { cards: [['Haldi: light and playful', 'Folk songs, a dholki and upbeat old numbers. Keep speakers away from the turmeric and water.'], ['Mehendi: relaxed', 'Hands are busy for hours, so choose acoustic sets, folk singers or a mellow playlist. Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help.'], ['Sangeet: the big night', 'Family performances first, open floor after. Your DJ needs every track in final, cut form.'], ['Reception: warm, then loud', 'Instrumental while guests greet you, then dance music once the stage photos are done.']] },
      ], { eyebrow: 'Har rasam ka apna sur', tint: true }),
      sec('How to choose your wedding DJ', [
        "One quote says ₹25,000 and another says ₹70,000, and both just say \"DJ with sound\". Before you decide either is cheap or costly, ask what is inside it:",
        { list: ['**Who is actually playing?** Get the name of the DJ, not only the company.', '**Can we see a full video?** A 20 second reel shows the best moment. Ten minutes shows how they hold a floor.', '**What equipment is included?** Speakers, console, microphones, lights, LED wall and generator are often priced separately.', '**Is there a backup?** A spare laptop, spare microphone and a copy of your tracks.', '**How many hours, and what is overtime?** Get both in writing.', '**Are travel and stay extra?** This matters most for destination weddings.'] },
        "Once you book, send two lists. One has ten songs you really want. The other has the songs you don't, whether that is an ex's favourite or a track the family is simply tired of. Also write down who is allowed to give requests, or the DJ will be taking them from every eight year old at the venue.",
        { cols: 1, cards: [['Plan around the 10 pm rule', "Under India's Noise Pollution Rules, 2000, loudspeakers are generally not allowed between 10 pm and 6 am in open areas. States can relax this up to midnight on a limited number of festive days, so do not assume your wedding is covered. Ask the venue what it permits, whether an indoor hall is available afterwards, and who arranges permissions. Then put your best dance set before the cut-off."]] },
      ]),
      sec('Dhol players for wedding baraats and entries', [
        "Nobody needs to be told the baraat has started once the dhol begins. The shy friends are suddenly dancing, and the groom is wondering if he will reach the gate before the muhurat. A little planning keeps the fun and saves the timing.",
        { cards: [['How many players?', 'Two is a sensible minimum for a long baraat, so one can rest without the rhythm stopping. A very large procession may need more.'], ['Which route?', 'Share the start point, the distance and the milni timing. A walk through a hotel driveway is not the same as a lane through a colony.'], ['When to build up?', "Start easy, save the fastest beats for the gate. Grandparents and the groom's mare will both thank you."]] },
        "The dhol is not only for the groom. It can bring in the bride with her brothers, open the mehendi or welcome the couple to the reception. Just decide who signals the players to stop. Otherwise the pandit starts the mantras and the drum carries on.",
      ], tint),
      sec('Sangeet choreographer near me: what to look for', [
        "Searching \"sangeet choreographer near me\" usually starts after the first family meeting, when everyone has agreed to perform and nobody has agreed to practise. Papa says he will only clap. The cousins live in three cities.",
        "A good choreographer has seen all of this. Parents get a few easy steps they can do while smiling at each other. The cousins who want to show off get something harder. The couple gets a number they can finish without counting under their breath.",
        { cards: [['6 weeks before', 'Fix the list of performances and songs. Name one family member to chase attendance.'], ['4 to 5 weeks before', 'Start practice. Living rooms and video lessons work for relatives in other cities.'], ['2 weeks before', 'Send the DJ the final edited tracks, named by performance order.'], ['On the day', 'Do one run on the actual stage, checking entry side, shoes and microphone.']] },
        "Try to keep each act near three minutes and the full show under an hour. Even loving relatives start checking the dinner counter after that, and you want them with energy left for the open floor.",
        { sub: 'A sample sangeet running order' },
        'Use this as a starting point and move the timings to suit your venue. It assumes an outdoor function where loud music has to end by 10 pm.',
        { list: ["**6:30 pm:** Sound check is over. Soft music as guests arrive.", "**7:15 pm:** Welcome by the host or anchor, kept short.", "**7:20 pm:** Family performances. Open with a confident group, not the most nervous one.", "**8:15 pm:** The couple's number, while everyone is still watching.", "**8:30 pm:** Open floor, with dinner served alongside.", "**9:30 pm:** The biggest songs of the night.", "**9:55 pm:** Last track. Move indoors if the venue has a permitted space.",] },
        'Put every performance track in one folder and number the files in order. Carry a copy on a pen drive too, because venue internet has a habit of giving up at the wrong moment.',
      ]),
      sec('Live band for wedding evenings', [
        "Picture dinner under the lights and a singer who sees your grandmother humming, so she sings the chorus once more. That is what a live band for wedding evenings gives you. It works best when people are seated, eating and talking.",
        { cards: [['Choose a band when', ['Conversation matters as much as dancing', 'You love Sufi, ghazal or retro sets', 'The venue has room for a stage']], ['Choose a DJ when', ['The floor is the main event', 'Your list jumps across languages and decades', 'Space or budget is tight']], ['Book both when', ['The evening is long', 'You want a soft opening and a loud finish', 'Both teams can sound check early']]] },
        "Ask how many musicians will actually come, how long each set runs, what plays during their break and how much stage space they need. Video from a real event tells you more than a studio recording.",
      ], tint),
      sec('Music packages and prices', [
        { packages: [['Planning consultation', 'Music brief and song list', 'Good for one smaller function'], ['Core service coverage', 'Professional team', 'Priority support'], ['Dedicated coordinator', 'On-day coordination', 'Good for multi-function weddings']] },
        "Treat these as starting points. A two hour haldi in Delhi and a three day wedding in Jaisalmer are very different jobs. City, date, hours, equipment and travel all move the figure, and your written quote shows what you are paying for. See [DJ and music package details](https://weddingsvibe.com/services/dj-music/details).",
      ]),
      sec('Destination wedding music across India', [
        'Away from home, small things matter: how far the sound team travels, where they stay and whether the venue has power backup. We help couples plan music in these locations.',
        { cards: [['[Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr)', 'Farmhouse lawns and banquet halls need very different speaker setups.'], ['[Jaipur](https://weddingsvibe.com/wedding-venues/jaipur), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), [Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer)', 'Rajasthani folk artists suit a welcome dinner beautifully. Ask early about courtyard sound limits.'], ['[Goa](https://weddingsvibe.com/wedding-venues/goa)', 'Beach breeze and open sand affect sound. Confirm local timing rules and cover for equipment.'], ['[Rishikesh](https://weddingsvibe.com/wedding-venues/rishikesh), [Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett), [Uttarakhand](https://weddingsvibe.com/wedding-venues/uttarakhand)', 'Riverside and forest properties can have stricter limits. Check before you book a late set.']] },
      ], tint),
      sec('One team, one running order', [
        "On the wedding day, everyone needs to know something from someone else. The DJ wants the final tracks, the dhol players want the baraat time and the photographer wants a warning before the couple enters. With Weddings Vibe, this can sit on one running order with one person to call, and that person does not have to be you or your sister.",
        'You can book music on its own, or plan it with your [wedding venue](https://weddingsvibe.com/wedding-venues), [decor](/services/decor) and [photography and film](/services/photography-film).',
        'You can also add [bridal makeup](https://weddingsvibe.com/services/bridal-makeup) and [wedding catering](https://weddingsvibe.com/services/catering), or browse [real weddings](https://weddingsvibe.com/real-weddings) for ideas.',
      ]),
      sec('Wedding DJ and music FAQs', [{ faqs: [
        ['How much does a wedding DJ in India cost?', 'Weddings Vibe music packages start from ₹22,000. City, hours, equipment and the number of functions change the total, so compare written quotes line by line.'],
        ['How early should I book?', 'Six to twelve months ahead is ideal for popular dates. If your wedding is sooner, send us the date and we will check.'],
        ['Can the DJ play after 10 pm?', 'Loud outdoor sound is generally restricted after 10 pm. What is possible depends on your state, venue and permissions, so confirm it before booking.'],
        ['Can I book only dhol players or only a choreographer?', 'Yes. Tell us what you need and we will quote for that alone.'],
        ['Can we share our own playlist?', 'Please do. Mark the must-play songs, the never-play songs and the track for each entry.'],
        ['Can I book music without booking a venue?', 'Yes. We can help with music on its own or coordinate it with your venue.'],
      ] }], tint),
    ],
    cta: { title: 'Tell us your date, city and first-dance song', copy: 'No song yet? That is fine too. A planner will call you back about DJs, dhol, bands and choreography.', maroon: true, phone: true },
  }),
});

// ----- JSON-LD schema (FAQ aur price page ke data se hi bante hain) -----
const SITE = 'https://weddingsvibe.com';
const cityNames = ['Jim Corbett', 'Udaipur', 'Delhi NCR', 'Rishikesh', 'Jaipur', 'Uttarakhand', 'Jaisalmer', 'Goa'];

function buildSchema(slug, { name, serviceType, local, unitText, single, crumb }) {
  const s = serviceDetails[slug];
  const url = `${SITE}/services/${slug}`;
  const bizId = `${SITE}/#${local ? 'business' : 'organization'}`;
  const faqs = s.sections.flatMap((x) => x.blocks).find((b) => b.faqs).faqs;
  const offers = s.packages.map((p) => ({
    '@type': 'Offer', name: p.name, ...(!local && { url: `${url}/details` }),
    priceSpecification: { '@type': unitText ? 'UnitPriceSpecification' : 'PriceSpecification', minPrice: p.price, priceCurrency: 'INR', ...(unitText && { unitText }) },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': local ? 'LocalBusiness' : 'Organization', '@id': bizId, name: 'Weddings Vibe', url: `${SITE}/`,
        logo: `${SITE}/images/logo.png`, ...(local && { image: `${SITE}/images/logo.png` }),
        email: 'celebrate@weddingsvibe.com', telephone: ['+91-92667-30494', '+91-93105-40905'],
        address: { '@type': 'PostalAddress', streetAddress: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road', addressLocality: local ? 'New Delhi' : 'Delhi', ...(local && { addressRegion: 'Delhi' }), postalCode: '110045', addressCountry: 'IN' },
        ...(local && { openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' } }),
        sameAs: ['https://instagram.com/weddingsvibe', 'https://www.facebook.com/weddingsvibee', 'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg', 'https://in.pinterest.com/weddingsvibe01'],
      },
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: s.seo.title, description: s.seo.description, inLanguage: 'en-IN', breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#service` } },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [['Home', `${SITE}/`], ['Services', `${SITE}/services`], [crumb ?? s.name, url]].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) },
      {
        '@type': 'Service', '@id': `${url}#service`, name, serviceType, url, provider: { '@id': bizId },
        areaServed: local ? { '@type': 'Country', name: 'India' } : cityNames,
        ...(local ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Music packages', itemListElement: offers } } : { offers: single ? { ...offers[0], url } : offers }),
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })) },
    ],
  };
}

serviceDetails.catering.schema = buildSchema('catering', { name: 'Wedding Catering Services in India', serviceType: 'Wedding catering', unitText: 'per plate' });
serviceDetails['mehendi-artists'].schema = buildSchema('mehendi-artists', { name: 'Bridal Mehendi Artist in India', serviceType: 'Bridal and guest mehendi' });
serviceDetails['dj-music'].schema = buildSchema('dj-music', { name: 'Wedding DJ and Music Services', serviceType: 'Wedding DJ, dhol players, live band and sangeet choreography', local: true });
serviceDetails.decor.schema = buildSchema('decor', { name: 'Wedding Mandap and Decor Services in India', serviceType: 'Wedding decoration', single: true });
serviceDetails['photography-film'].schema = buildSchema('photography-film', { name: 'Candid Wedding Photography and Films for Destination Weddings', serviceType: 'Wedding photography and videography', single: true, crumb: 'Photography & Film' });

// little old 
// import { weddingImages } from './wedding-images';

// const serviceInfo = [
//   ['Decor', 'decor', 'Stage, mandap, entry and table styling to match your theme.', 35000, weddingImages.decor, 'Thoughtful mandap, stage and tablescape styling.'],
//   ['Photography & film', 'photography-film', 'Candid photos, cinematic films and pre-wedding shoots.', 45000, weddingImages.couple, 'Candid photography and films that hold every moment.'],
//   ['Bridal makeup', 'bridal-makeup', 'Trial session, bridal look and touch-ups on the day.', 18000, weddingImages.makeup, 'Bridal looks, trials and on-day touch-ups.'],
//   ['Catering', 'catering', 'Menus, live counters and tasting before you book.', 950, weddingImages.buffet, 'Menus and live counters your guests will remember.'],
//   ['Mehendi artists', 'mehendi-artists', 'Bridal and guest mehendi, traditional and modern designs.', 12000, weddingImages.mehendi, 'Beautiful bridal and guest mehendi designs.'],
//   ['DJ & music', 'dj-music', 'DJ, dhol, live band and sangeet choreography.', 22000, weddingImages.music, 'DJs, dhol and live music for every celebration.'],
// ];

// export const services = serviceInfo.map(([name, slug, description, from, image, shortDescription]) => ({
//   name, slug, description, from, image, shortDescription,
//   packages: ['Essential', 'Signature', 'Luxe'].map((name, index) => ({
//     name, price: from * (index + 1),
//     inclusions: [['Planning consultation', 'Core service coverage'], ['Personalised design or schedule', 'Professional team'], ['Premium materials and upgrades', 'On-day coordination']][index],
//   })),
//   faqs: [
//     ['Can I book this service without a venue?', 'Absolutely. Our team can help with a standalone service or coordinate it with your venue booking.'],
//     ['Can I customise a package?', 'Yes. Share your plans and we will tailor the inclusions and quote.'],
//     ['How early should I book?', 'Six to twelve months is ideal for popular dates; ask us about your date.'],
//   ],
// }));

// const detail = (slug, content) => ({ ...services.find((service) => service.slug === slug), ...content });

// export const serviceDetails = {
//   decor: detail('decor', {
//     seo: { title: 'Wedding Mandap Decoration Ideas & Decor in India | Weddings Vibe', description: 'Explore wedding mandap decoration ideas, floral decor and stage design across India. Weddings Vibe plans decor around your venue and quotes in writing.' },
//     hero: { eyebrow: 'Shubh Vivah', title: 'Wedding Mandap Decoration Ideas, Planned Around Your Venue', copy: 'Decor starts with your venue, guest count and ceremony timing. We shape the mandap, stage and every detail around all three.', image: weddingImages.decor },
//     intro: { title: 'Decor that feels like your celebration', paragraphs: ['The mandap is where the pheras happen and where most of your photographs will be taken, so it is the one piece of decor nobody wants to get wrong.', 'At Weddings Vibe, we start with the venue, the guest count and the time of the ceremony, and only then pick a design that suits all three.'] },
//     cards: { title: 'Wedding mandap decoration ideas', items: [['Fresh floral mandap', 'Marigold, rose, tuberose and jasmine in warm, layered arrangements.'], ['Palace-inspired mandap', 'Carved pillars, heavy drapes and brass accents for heritage venues.'], ['Pastel and minimal', 'Soft white, blush and sage with clean lines for daytime ceremonies.'], ['Garden and greenery', 'Foliage, hanging greens and lanterns for open lawns.'], ['Beachfront mandap', 'Light fabric, bamboo or driftwood frames and flowers that can handle sea wind.'], ['Chandelier and crystal', 'Made for evening ceremonies indoors, where the lighting does half the work.'], ['Temple-style mandap', 'Carved frames and traditional pillars for families who want the ceremony to feel rooted in ritual.']] },
//     gallery: { eyebrow: 'Har rasam, ek naya roop', title: 'Decor for every function', items: [['Haldi', weddingImages.haldi], ['Mehendi', weddingImages.mehendi], ['Sangeet', weddingImages.ceremony], ['Ceremony', weddingImages.decor], ['Reception', weddingImages.couple]] },
//     packagesIntro: 'Every quote lists what is included, so you can compare ideas and costs clearly before you confirm.',
//     articles: [{ title: 'Floral wedding decor price and stage cost', copy: 'Flower type, how much is installed, venue size, ceiling height, season, lighting and destination logistics shape the final number. We list every inclusion in your written quote.' }, { title: 'Destination wedding decor in India', copy: 'Open-air setups need the right structure as much as the right flowers. Palace, beach, desert and forest venues each need a different approach.', cards: [['Goa', 'Wind-ready structures, lighter fabrics and flowers that hold in sea air.'], ['Udaipur and Jaipur', 'Decor that works with palace architecture instead of covering it.'], ['Jaisalmer', 'Daytime heat and evening dust shape material choices.'], ['Rishikesh, Jim Corbett and Uttarakhand', 'Natural settings suit greenery and softer palettes.']] }, { title: 'How decor works with Weddings Vibe', copy: 'Tell us your city, date and guest count. We hold a design consultation, share ideas, give a written quote and coordinate setup and breakdown on the day.' }],
//     faqs: [['What are the latest wedding mandap decoration ideas in India?', 'Floral mandaps, palace-inspired designs, pastel minimal setups, garden themes and chandelier designs are the styles couples ask for most.'], ['Do you provide destination wedding decor across India?', 'Yes. We plan decor for destination weddings across India.'], ['What decides the floral wedding decor price?', 'Flower type, quantity, venue size, season and destination logistics all affect the final quote.']],
//   }),
//   'photography-film': detail('photography-film', {
//     seo: { title: 'Candid Wedding Photographer for Destination Weddings | Weddings Vibe', description: 'Book a candid wedding photographer for your destination wedding in India. Films, pre-wedding shoots and written quotes, all planned by Weddings Vibe.' },
//     hero: { eyebrow: 'Shubh Vivah', title: 'Candid Wedding Photography and Films for Destination Weddings', copy: 'Real moments, beautifully documented. Find photographers and filmmakers whose work suits your celebration, with a written quote before you commit.', image: '/images/wedding/Photography%20%26%20film.jpg.jpeg' },
//     intro: { title: 'Photos that still feel like you', paragraphs: ['Most couples can tell within ten seconds whether a wedding album is posed or real. The real ones hold the moments you did not have to stop and arrange.', 'We put together photographers and filmmakers for celebrations across India, from a lakeside ceremony in Udaipur to a beach wedding in Goa.'] },
//     cards: { title: 'What makes candid coverage different', items: [['They stay in the background', 'People forget the camera is there, so the moments feel natural.'], ['They know the light', 'Every setting, from sandstone to a beach sunset, needs different handling.'], ['They cover the formal photos too', 'A short must-have list keeps family portraits easy and the rest relaxed.']] },
//     gallery: { eyebrow: 'Har rasam, ek naya roop', title: 'Stories from every function', items: [['Haldi', weddingImages.haldi], ['Mehendi', weddingImages.mehendi], ['Wedding', weddingImages.ceremony], ['Reception', weddingImages.couple]] },
//     packagesIntro: 'Your quote can cover stills, films, drone coverage, albums and each function separately—so the final scope is clear.',
//     articles: [{ title: 'Wedding cinematography packages in India', copy: 'Ask what is included: a highlight film, teaser, full ceremony edit, drone coverage and clean audio. Small details like audio are difficult to repair later.', cards: [['Highlight film', 'A short edit of the best moments for sharing with family.'], ['Teaser', 'A short clip for social media or soon after the wedding.'], ['Full ceremony film', 'The pheras, vows and rituals covered with more than one camera.'], ['Drone coverage', 'Useful for palaces, lakes, beaches and desert settings.'], ['Audio', 'Confirm speeches, vows and mantras are recorded properly.']] }, { title: 'Pre-wedding shoot locations in Udaipur', copy: 'Lake Pichola, Fateh Sagar Lake, City Palace surroundings, heritage courtyards, gardens and old stone lanes all offer different light and character.' }, { title: 'Wedding photographer price: what changes the number', copy: 'Team size, hours of coverage, number of functions, film and drone, albums, editing and travel all affect the final quote.' }, { title: 'Destination wedding photography', copy: 'A destination wedding has more moving parts, changing light and functions across multiple days. The right team plans for all of it before the wedding day.', cards: [['Udaipur and Jaipur', 'Heritage architecture and soft evening light.'], ['Goa', 'Sea wind, bright sun and quick sunsets reward early and late shoots.'], ['Rishikesh and Jim Corbett', 'Rivers, forests and hills reward a patient team.']] }, { title: 'How it works with Weddings Vibe', copy: 'Tell us your city, dates and functions. We share teams whose past work suits your style, give a written quote and coordinate through the wedding.' }],
//     faqs: [['Why should I book a candid wedding photographer for a destination wedding?', 'Candid photography captures real moments as they happen, along with the setting around them.'], ['What is included in wedding cinematography packages in India?', 'Most include a highlight film and main-ceremony coverage; some add teaser, drone and multi-camera coverage.'], ['What affects wedding photographer price?', 'Team size, coverage hours, functions, film, albums, editing and travel change the price.']],
//   }),
// };

// export const getService = (slug) => services.find((service) => service.slug === slug);


// // ===== Is poore block ko services.js ke END mein paste karo =====
// const sec = (title, blocks, extra = {}) => ({ title, blocks, ...extra });
// const tint = { tint: true };

// Object.assign(serviceDetails, {
//   'bridal-makeup': detail('bridal-makeup', {
//     seo: { title: 'Bridal Makeup Artist in India | Weddings Vibe', description: 'Find a bridal makeup artist in India with Weddings Vibe. Get trial sessions, HD bridal makeup packages and destination wedding makeup support.' },
//     hero: { eyebrow: 'Shubh Vivah', title: 'Bridal Makeup Artist in India for Your Wedding Day', photoLabel: 'Real bride', copy: 'You will see these photos for the rest of your life, and you will wear this face for ten hours or more. Weddings Vibe helps you find a bridal makeup artist who can manage both, with a trial, a written quote and touch-ups on the day.' },
//     sections: [
//       sec('Makeup that still looks like you', [
//         'A good bridal look does not start with a shade card. It starts with questions. What colour is your lehenga? Is the ceremony at noon under open sky or at night under warm lights? Does your skin turn oily by afternoon, or feel tight in winter? Do you usually wear kajal and little else?',
//         'The answers change the base, the lip colour, the eye work and even the hairstyle. So before we suggest anyone, we build a short brief with you: your functions, city, outfits, skin concerns, budget and a few reference photos. You then see work from artists who suit that brief.',
//         { cards: [['Wedding day bridal look', 'Traditional or contemporary, with hair, lashes, dupatta setting and saree or lehenga draping.'], ['Engagement and reception', 'Softer for a daytime ring ceremony, more definition and shine for an evening reception.'], ['Haldi, mehendi and sangeet', 'Light, sweat-friendly looks that survive turmeric, long sitting hours and dancing.'], ['Family, bridesmaids and groom', 'Party makeup, hairstyling and groom grooming, scheduled so nobody delays the bride.']] },
//       ]),
//       sec('Bridal looks for every function', [{ arches: [['Haldi'], ['Mehendi'], ['Wedding'], ['Reception']] }], { eyebrow: 'Har rasam, ek naya roop' }),
//       sec('HD bridal makeup packages', [
//         'HD makeup uses finely milled products applied in thin layers, so skin still looks like skin in close-up photos and video. Airbrush is a different method: foundation is sprayed on as a fine mist. It often suits long, humid functions, though very dry or flaky skin may need extra preparation. Your trial is the place to decide.',
//         { packages: [['Consultation and trial session', 'HD bridal look with lashes and hair', 'Dupatta setting and draping', 'Touch-ups on the day'], ['Everything in Essential', 'Choice of HD or airbrush', 'Premium products', 'A second function look'], ['Everything in Signature', 'Engagement or reception look', 'Artist on site for outfit change', 'Day-of coordination']] },
//         'Every quote lists what is included. Ask about travel, stay, early-start charges, extra looks and family makeup before you confirm, because these move the final bill most.',
//       ], tint),
//       sec('Bridal makeup trial price and what to check', [
//         'The bridal makeup trial price depends on the artist, the products, whether you visit a studio or the artist comes to you, and how many looks you try. Some artists include it in a package, others bill it separately and may adjust the fee on booking. Get that in writing.',
//         'Book the trial about four to eight weeks ahead. Then make it work for you:',
//         { list: ['Wear a top close to your outfit colour and carry your jewellery, or clear photos of it.', 'Check the face in daylight and take pictures with flash and without.', 'Keep the makeup on for five or six hours. Notice creasing under the eyes, shine and transfer.', 'Mention allergies and sensitive skin, and ask for a patch test for lash glue or new products.', 'Say what you dislike. “Less shimmer” is far more useful than a polite nod.'] },
//       ]),
//       sec('Destination wedding makeup artist', [
//         'Away from home, you cannot walk into your usual salon if something goes wrong. A destination wedding makeup artist travels with a full kit, plans around your function timings and stays close for touch-ups. Weather matters too:',
//         { cards: [['Goa', 'Humidity and sea breeze call for a long-wear base and hair that holds.'], ['Jaisalmer, Jaipur, Udaipur', 'Dry air and bright sun need good hydration under makeup and SPF before day events.'], ['Rishikesh, Jim Corbett, Uttarakhand', 'Cool mornings and outdoor mandaps mean rich skin prep and pinned, wind-proof draping.']] },
//         'We also help couples in Delhi NCR. If you are still choosing a location, see our [wedding venues](/wedding-venues).',
//       ], tint),
//       sec('Plan your wedding morning backwards', [
//         'Start from the time you must be at the mandap, not the time you want to wake up. Bridal makeup, hair and draping usually need about two and a half to three hours. Add 30 minutes of buffer and time for solo portraits. Eat before the artist begins, wear a front-open top, and keep safety pins, bindis, lip colour and blotting paper with one trusted person.',
//         'With Weddings Vibe, your makeup team, photographer, decor and venue can share one schedule and one point of contact.',
//       ]),
//       sec('Bridal makeup FAQs', [{ faqs: [
//         ['How do I choose a bridal makeup artist in India?', 'Look at recent brides with a skin tone like yours, in unfiltered photos and video. Confirm who will actually do your face, which products are used and what the quote covers.'],
//         ['What do HD bridal makeup packages include?', 'Usually skin prep, HD base, eye makeup, lashes, contouring, hair and draping. Inclusions differ, so check your written quote.'],
//         ['Is HD makeup better than regular makeup?', 'It tends to look finer on camera. Skill, skin prep and the right shade matter just as much as the label.'],
//         ['How early should I book?', 'Six to twelve months ahead is ideal for popular wedding dates. For a closer date, send it to us and we will check.'],
//         ['Can I book makeup without booking a venue?', 'Yes. Makeup can be booked on its own or along with your venue.'],
//       ] }], tint),
//     ],
//     cta: { title: 'Tell us your date and city', copy: 'Share your functions and the look you have in mind. A planner will call you back about artists and packages.', maroon: true },
//   }),

//   catering: detail('catering', {
//     seo: { title: 'Wedding Catering Services in India | Weddings Vibe', description: 'Wedding catering services in India with menu ideas, live counters and tasting before you book. Share your date and guest count for a free quote.' },
//     hero: { eyebrow: 'Atithi Devo Bhava', title: 'Wedding Catering Services in India', photoLabel: 'Wedding feast', price: 'From ₹950 per plate', copy: 'Guests may forget the colour of the drapes. They will not forget cold paneer or a twenty-minute wait for a roti. Weddings Vibe helps you plan the menu, taste it before you book and get it served on time.' },
//     sections: [
//       sec('Food planned around your guests', [
//         'A good caterer starts by asking who is coming. How many elders eat early and light? Are there Jain guests? Will the baraat arrive hungry at 9 pm or at midnight? Is the pheras muhurat late enough that close family needs a second round of chai and snacks?',
//         'These details matter more than the length of the menu card. Our wedding catering services in India begin with your functions, city, guest count, food habits and budget. You then get a written quote with inclusions, and a tasting before anything is final. Planning the rest of the celebration too? Explore our [wedding services](https://weddingsvibe.com/services), or start with [mandap decoration ideas](https://weddingsvibe.com/services/decor).',
//       ]),
//       sec('Wedding menu ideas India families love', [
//         'Pick food that suits the season, the hour and your family. A menu with a clear character is remembered longer than one with a little of everything.',
//         { cards: [['North Indian winter wedding', 'Tomato shorba, paneer tikka, dal makhani, sarson da saag with makki roti, gajar halwa and hot jalebi.'], ['Summer day function', 'Aam panna, dahi bhalla, light paneer gravy, jeera rice, phulka, mango kulfi and plenty of chaas.'], ['Rajasthani flavours', 'Dal baati churma, gatte ki sabzi, ker sangri, bajra roti and malpua. A lovely fit for [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur) or [Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer).'], ['South Indian celebration', 'Banana-leaf service with sambar, rasam, avial, poriyal, curd rice, payasam and filter coffee.'], ['Jain and satvik', 'Dishes without onion, garlic or root vegetables, cooked and served with separate utensils and clear labels.'], ['Mixed guest list', 'Familiar Indian mains with one Asian or Italian corner for the younger crowd. One corner is enough.']] },
//         'A balanced starting point: three or four starters, two or three gravies, one dal, one rice, two or three breads and three desserts. Share allergies early, and label dishes with nuts or dairy.',
//       ], tint),
//       sec('Live counters wedding catering', [
//         'Food made in front of guests tastes better because it arrives hot. It also gives people something to gather around between rituals.',
//         { arches: [['Chaat and golgappa', 'Always busy, so give it room.'], ['Tandoor', 'Fresh rotis, tikkas and kebabs.'], ['Dosa and appam', 'A light, filling choice for all ages.'], ['Jalebi and rabri', 'Best near the end of dinner.']] },
//         'Five well-run counters beat twelve rushed ones. Keep them away from the entrance and stage, leave space for a queue, and check that the venue allows open flame, charcoal or extra power load.',
//       ]),
//       sec('Wedding catering cost per plate', [
//         'Our catering packages start at ₹950 per plate. The final rate moves with your city, date, menu, number of live counters, non-vegetarian dishes and the style of service. See what each of our [catering packages](https://weddingsvibe.com/services/catering/details) includes.',
//         { packages: [['Planning consultation', 'Vegetarian buffet menu', 'Basic service staff and crockery'], ['Menu tasting', 'Wider menu with live counters', 'Uniformed service team'], ['Dedicated coordinator', 'Premium menu and counters', 'On-day coordination']] },
//         { sub: 'What the starting rates add up to, per meal' },
//         { table: [200, 300, 500] },
//         'These are simple multiplications of starting rates, not a quote. Before you sign, ask about GST, fuel, transport, crockery, water, extra plates and overtime. Also ask how guests are counted: by plates used, or by a fixed minimum.',
//       ], tint),
//       sec('Before you book: a tasting checklist', [{ list: ['Taste the dishes you will actually serve, especially dal, paneer, bread and one dessert.', 'Bring one elder and one fussy eater. Their feedback is useful.', 'Ask who will cook on the day and how many servers and buffet lines are planned.', "Check the caterer’s FSSAI licence or registration and ask what water is used for cooking and ice.", 'Agree on what happens if more guests arrive, and who handles leftover food.', 'Write the final menu, timings and counts into the agreement.'] }]),
//       sec('Wedding catering FAQs', [{ faqs: [
//         ['How early should we book?', 'Six to twelve months is ideal for popular dates. For a closer date, send it to us and we will check.'],
//         ['Can we book catering without a venue?', 'Yes. First confirm that your venue allows outside caterers, as many hotels do not.'],
//         ['Can we change a package?', 'Yes. Add or drop dishes and counters, and we will revise the written quote.'],
//         ['Are vegetarian and non-vegetarian food kept apart?', 'Ask for separate cooking areas, counters, utensils and servers, and have it written into the quote.'],
//         ['Which cities do you cover?', '[Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), Delhi NCR, Rishikesh, Jaipur, Uttarakhand, Jaisalmer and [Goa](https://weddingsvibe.com/wedding-venues/goa). Also see our [wedding venues](https://weddingsvibe.com/wedding-venues).'],
//       ] }], tint),
//     ],
//     cta: { title: 'Let’s plan your wedding feast', copy: 'Share your date, city and guest count. A planner will call you back about menus and tasting.' },
//   }),

//   'mehendi-artists': detail('mehendi-artists', {
//     seo: { title: 'Bridal Mehendi Artist in India | Weddings Vibe', description: 'Find a bridal mehendi artist in India with Weddings Vibe. Arabic and traditional designs, wedding booking and guest artists for sangeet.' },
//     hero: { eyebrow: 'Mehendi ki Raat', title: 'Bridal Mehendi Artist in India for Your Wedding', photoLabel: 'Bridal hands', price: 'From ₹12,000', copy: 'You will sit still for hours, then look at your hands for days. Weddings Vibe helps you find a bridal mehendi artist whose lines you love, with a written quote and timings agreed before the first cone opens.' },
//     sections: [
//       sec('Choosing your bridal mehendi artist', [
//         'Look past the first photo in a portfolio. Zoom in. Are the fine lines separate, or have they bled into each other? Are both hands equally neat? Ask for a picture of the stain two days later, because that is the colour your guests will actually see.',
//         'Then talk about yourself. Your lehenga, your jewellery, how long you can sit, whether you want your partner’s name, a baraat scene or your pet tucked into the palm. A good artist plans coverage around these, not around a fixed catalogue. For the paste, ask what goes into it. Natural henna stains orange first and deepens to reddish brown over a day or two. Avoid “black mehendi”: it may contain a hair-dye chemical called PPD, which can burn or scar skin.',
//       ]),
//       sec('Arabic bridal mehendi designs and other styles', [
//         { arches: [['Arabic', 'Bold vines running diagonally, with open skin between. Quicker to apply.'], ['Traditional', 'Dense paisleys, peacocks and jaal up to the elbows. Needs the most time.'], ['Indo-Arabic', 'Flowing outlines with detailed filling. A good middle path.'], ['Minimal', 'A mandala or fine finger work, for light outfits and day weddings.']] },
//         'Saved a design online? Bring it, but let the artist adjust it. A pattern drawn on a long palm can look crowded on a small one.',
//       ], tint),
//       sec('Mehendi artist for wedding booking: plan it right', [
//         'Book six to twelve months ahead for popular dates. Keep your mehendi one or two days before the wedding so the colour has time to deepen. Full bridal hands and feet can take four to seven hours, depending on detail. Before you confirm, settle these:',
//         { list: ['Date, start time, venue and the city, with travel and stay if the artist is coming from outside.', 'Coverage for hands and feet, and the name of the artist who will do the bride’s work.', 'Guest count, number of assisting artists and the hours they will stay.', 'Advance, balance, overtime and what happens if the date moves.', 'A patch test a few days before if your skin is sensitive.'] },
//       ]),
//       sec('Guest mehendi artists for sangeet and family functions', [
//         'Guest mehendi works best when nobody has to choose between their turn and the dance floor. A simple palm or back-of-hand design takes about ten minutes. If 60 guests want one hand each, that is roughly ten hours of work, so three artists need a little over three hours.',
//         'Seat the artists away from speakers and food counters, give them bright light and chairs with arm support, and keep tissues nearby. Start early with elders, so they are done before dinner. Planning the food too? See our [wedding catering services](/services/catering), and for the setting, [mandap and function decor](/services/decor).',
//       ], tint),
//       sec('Mehendi packages', [
//         { packages: [['Design consultation', 'Bridal mehendi on hands', 'Aftercare guidance'], ['Detailed bridal hands and feet', 'Personalised motifs', 'Guest mehendi support'], ['Lead bridal artist and team', 'Guest mehendi counter', 'Dedicated coordination']] },
//         'Your [mehendi package](https://weddingsvibe.com/services/mehendi-artists/details) quote lists coverage, artists and hours, so you know what is included.',
//       ]),
//       sec('Aftercare for a darker stain', [{ list: ['Leave the paste on for six hours or more if your skin is comfortable.', 'Dab lemon and sugar lightly once it starts drying. Skip it if it stings.', 'Scrape the paste off. Keep water away for as long as you can, ideally 12 hours.', 'Apply a little mustard or coconut oil, and keep your hands warm.', 'Finish waxing and manicure before mehendi day, not after.'] }], tint),
//       sec('Mehendi FAQs', [{ faqs: [
//         ['How much does a bridal mehendi artist cost?', 'Our packages start at ₹12,000. Coverage, detail, city, travel and guest count change the final quote.'],
//         ['Can I book mehendi without booking a venue?', 'Yes. Book it on its own or along with your venue.'],
//         ['Are Arabic designs suitable for brides?', 'Yes. Ask for fuller filling on the palms if you want a richer bridal look.'],
//         ['Which cities do you cover?', 'Couples in [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), [Goa](https://weddingsvibe.com/wedding-venues/goa), [Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr), Jim Corbett, Rishikesh, Jaisalmer and Uttarakhand can enquire. See all [wedding venues](/wedding-venues).'],
//         ['Who else can you arrange?', 'You can add [bridal makeup](/services/bridal-makeup) and other [wedding services](/services).'],
//       ] }]),
//     ],
//     cta: { title: 'Tell us your date and style', copy: 'Share your city, functions and guest count. A planner will call you back about artists and packages.' },
//   }),

//   'dj-music': detail('dj-music', {
//     seo: { title: 'Wedding DJ in India | Dhol & Live Band – Weddings Vibe', description: 'Book a wedding DJ in India with dhol players, a live band and sangeet choreography. Plan your music with Weddings Vibe and get a free quote.' },
//     hero: { eyebrow: 'Shaadi ki dhun', title: 'Wedding DJ in India for Every Function, from Haldi to the Last Dance', photoLabel: 'Real dance floor', copy: "Ask your guests a year later what they remember. Someone will bring up the song that finally got Nani dancing. If you are looking for a wedding DJ in India, [Weddings Vibe](https://weddingsvibe.com/) can also line up the dhol, the singers and the sangeet choreographer, so you explain your wedding once and not four times." },
//     sections: [
//       sec('Music that reads the room', [
//         "You already have a playlist. What it cannot do is notice that the floor has just emptied, or that your mama is walking up with a request and a very hopeful face. That part is the DJ's job.",
//         "So before we suggest anyone, we ask about your people. Is it a Punjabi side marrying a Tamil side? Do the elders love Kishore Kumar? Is there a song that was played at your parents' wedding? Is there one that must never, ever come on? Ten minutes of this tells a DJ more than a form with a tick box for \"Bollywood\".",
//         { cards: [['Wedding DJ', 'Sound, mixing and crowd reading for sangeet, cocktail, reception and after-party.'], ['Dhol players', 'Baraat, groom and bride entries, mehendi and that unplanned bhangra circle.'], ['Live band or singers', 'Sufi, retro Bollywood, acoustic or instrumental sets for slower hours.'], ['Sangeet choreography', 'Routines for the couple, parents, cousins and friends, including people who say they cannot dance.']] },
//       ]),
//       sec('A sound for every function', [
//         { arches: [['Haldi'], ['Mehendi'], ['Sangeet'], ['Reception']] },
//         // 'Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help.',
//         { cards: [['Haldi: light and playful', 'Folk songs, a dholki and upbeat old numbers. Keep speakers away from the turmeric and water.'], ['Mehendi: relaxed', 'Hands are busy for hours, so choose acoustic sets, folk singers or a mellow playlist. Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help.'], ['Sangeet: the big night', 'Family performances first, open floor after. Your DJ needs every track in final, cut form.'], ['Reception: warm, then loud', 'Instrumental while guests greet you, then dance music once the stage photos are done.']] },
//       ], { eyebrow: 'Har rasam ka apna sur', tint: true }),
//       sec('How to choose your wedding DJ', [
//         "One quote says ₹25,000 and another says ₹70,000, and both just say \"DJ with sound\". Before you decide either is cheap or costly, ask what is inside it:",
//         { list: ['**Who is actually playing?** Get the name of the DJ, not only the company.', '**Can we see a full video?** A 20 second reel shows the best moment. Ten minutes shows how they hold a floor.', '**What equipment is included?** Speakers, console, microphones, lights, LED wall and generator are often priced separately.', '**Is there a backup?** A spare laptop, spare microphone and a copy of your tracks.', '**How many hours, and what is overtime?** Get both in writing.', '**Are travel and stay extra?** This matters most for destination weddings.'] },
//         "Once you book, send two lists. One has ten songs you really want. The other has the songs you don't, whether that is an ex's favourite or a track the family is simply tired of. Also write down who is allowed to give requests, or the DJ will be taking them from every eight year old at the venue.",
//         { cols: 1, cards: [['Plan around the 10 pm rule', "Under India's Noise Pollution Rules, 2000, loudspeakers are generally not allowed between 10 pm and 6 am in open areas. States can relax this up to midnight on a limited number of festive days, so do not assume your wedding is covered. Ask the venue what it permits, whether an indoor hall is available afterwards, and who arranges permissions. Then put your best dance set before the cut-off."]] },
//       ]),
//       sec('Dhol players for wedding baraats and entries', [
//         "Nobody needs to be told the baraat has started once the dhol begins. The shy friends are suddenly dancing, and the groom is wondering if he will reach the gate before the muhurat. A little planning keeps the fun and saves the timing.",
//         { cards: [['How many players?', 'Two is a sensible minimum for a long baraat, so one can rest without the rhythm stopping. A very large procession may need more.'], ['Which route?', 'Share the start point, the distance and the milni timing. A walk through a hotel driveway is not the same as a lane through a colony.'], ['When to build up?', "Start easy, save the fastest beats for the gate. Grandparents and the groom's mare will both thank you."]] },
//         "The dhol is not only for the groom. It can bring in the bride with her brothers, open the mehendi or welcome the couple to the reception. Just decide who signals the players to stop. Otherwise the pandit starts the mantras and the drum carries on.",
//       ], tint),
//       sec('Sangeet choreographer near me: what to look for', [
//         "Searching \"sangeet choreographer near me\" usually starts after the first family meeting, when everyone has agreed to perform and nobody has agreed to practise. Papa says he will only clap. The cousins live in three cities.",
//         "A good choreographer has seen all of this. Parents get a few easy steps they can do while smiling at each other. The cousins who want to show off get something harder. The couple gets a number they can finish without counting under their breath.",
//         { cards: [['6 weeks before', 'Fix the list of performances and songs. Name one family member to chase attendance.'], ['4 to 5 weeks before', 'Start practice. Living rooms and video lessons work for relatives in other cities.'], ['2 weeks before', 'Send the DJ the final edited tracks, named by performance order.'], ['On the day', 'Do one run on the actual stage, checking entry side, shoes and microphone.']] },
//         "Try to keep each act near three minutes and the full show under an hour. Even loving relatives start checking the dinner counter after that, and you want them with energy left for the open floor.",
//         { sub: 'A sample sangeet running order' },
//         'Use this as a starting point and move the timings to suit your venue. It assumes an outdoor function where loud music has to end by 10 pm.',
//         { list: ["**6:30 pm:** Sound check is over. Soft music as guests arrive.", "**7:15 pm:** Welcome by the host or anchor, kept short.", "**7:20 pm:** Family performances. Open with a confident group, not the most nervous one.", "**8:15 pm:** The couple's number, while everyone is still watching.", "**8:30 pm:** Open floor, with dinner served alongside.", "**9:30 pm:** The biggest songs of the night.", "**9:55 pm:** Last track. Move indoors if the venue has a permitted space.",] },
//         'Put every performance track in one folder and number the files in order. Carry a copy on a pen drive too, because venue internet has a habit of giving up at the wrong moment.',
//       ]),
//       sec('Live band for wedding evenings', [
//         "Picture dinner under the lights and a singer who sees your grandmother humming, so she sings the chorus once more. That is what a live band for wedding evenings gives you. It works best when people are seated, eating and talking.",
//         { cards: [['Choose a band when', ['Conversation matters as much as dancing', 'You love Sufi, ghazal or retro sets', 'The venue has room for a stage']], ['Choose a DJ when', ['The floor is the main event', 'Your list jumps across languages and decades', 'Space or budget is tight']], ['Book both when', ['The evening is long', 'You want a soft opening and a loud finish', 'Both teams can sound check early']]] },
//         "Ask how many musicians will actually come, how long each set runs, what plays during their break and how much stage space they need. Video from a real event tells you more than a studio recording.",
//       ], tint),
//       sec('Music packages and prices', [
//         { packages: [['Planning consultation', 'Music brief and song list', 'Good for one smaller function'], ['Core service coverage', 'Professional team', 'Priority support'], ['Dedicated coordinator', 'On-day coordination', 'Good for multi-function weddings']] },
//         "Treat these as starting points. A two hour haldi in Delhi and a three day wedding in Jaisalmer are very different jobs. City, date, hours, equipment and travel all move the figure, and your written quote shows what you are paying for. See [DJ and music package details](https://weddingsvibe.com/services/dj-music/details).",
//       ]),
//       sec('Destination wedding music across India', [
//         'Away from home, small things matter: how far the sound team travels, where they stay and whether the venue has power backup. We help couples plan music in these locations.',
//         { cards: [['[Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr)', 'Farmhouse lawns and banquet halls need very different speaker setups.'], ['[Jaipur](https://weddingsvibe.com/wedding-venues/jaipur), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), [Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer)', 'Rajasthani folk artists suit a welcome dinner beautifully. Ask early about courtyard sound limits.'], ['[Goa](https://weddingsvibe.com/wedding-venues/goa)', 'Beach breeze and open sand affect sound. Confirm local timing rules and cover for equipment.'], ['[Rishikesh](https://weddingsvibe.com/wedding-venues/rishikesh), [Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett), [Uttarakhand](https://weddingsvibe.com/wedding-venues/uttarakhand)', 'Riverside and forest properties can have stricter limits. Check before you book a late set.']] },
//       ], tint),
//       sec('One team, one running order', [
//         "On the wedding day, everyone needs to know something from someone else. The DJ wants the final tracks, the dhol players want the baraat time and the photographer wants a warning before the couple enters. With Weddings Vibe, this can sit on one running order with one person to call, and that person does not have to be you or your sister.",
//         'You can book music on its own, or plan it with your [wedding venue](https://weddingsvibe.com/wedding-venues), [decor](/services/decor) and [photography and film](/services/photography-film).',
//         'You can also add [bridal makeup](https://weddingsvibe.com/services/bridal-makeup) and [wedding catering](https://weddingsvibe.com/services/catering), or browse [real weddings](https://weddingsvibe.com/real-weddings) for ideas.',
//       ]),
//       sec('Wedding DJ and music FAQs', [{ faqs: [
//         ['How much does a wedding DJ in India cost?', 'Weddings Vibe music packages start from ₹22,000. City, hours, equipment and the number of functions change the total, so compare written quotes line by line.'],
//         ['How early should I book?', 'Six to twelve months ahead is ideal for popular dates. If your wedding is sooner, send us the date and we will check.'],
//         ['Can the DJ play after 10 pm?', 'Loud outdoor sound is generally restricted after 10 pm. What is possible depends on your state, venue and permissions, so confirm it before booking.'],
//         ['Can I book only dhol players or only a choreographer?', 'Yes. Tell us what you need and we will quote for that alone.'],
//         ['Can we share our own playlist?', 'Please do. Mark the must-play songs, the never-play songs and the track for each entry.'],
//         ['Can I book music without booking a venue?', 'Yes. We can help with music on its own or coordinate it with your venue.'],
//       ] }], tint),
//     ],
//     cta: { title: 'Tell us your date, city and first-dance song', copy: 'No song yet? That is fine too. A planner will call you back about DJs, dhol, bands and choreography.', maroon: true, phone: true },
//   }),
// });

// // ----- JSON-LD schema (FAQ aur price page ke data se hi bante hain) -----
// const SITE = 'https://weddingsvibe.com';
// const cityNames = ['Jim Corbett', 'Udaipur', 'Delhi NCR', 'Rishikesh', 'Jaipur', 'Uttarakhand', 'Jaisalmer', 'Goa'];

// function buildSchema(slug, { name, serviceType, local, unitText }) {
//   const s = serviceDetails[slug];
//   const url = `${SITE}/services/${slug}`;
//   const bizId = `${SITE}/#${local ? 'business' : 'organization'}`;
//   const faqs = s.sections.flatMap((x) => x.blocks).find((b) => b.faqs).faqs;
//   const offers = s.packages.map((p) => ({
//     '@type': 'Offer', name: p.name, ...(!local && { url: `${url}/details` }),
//     priceSpecification: { '@type': unitText ? 'UnitPriceSpecification' : 'PriceSpecification', minPrice: p.price, priceCurrency: 'INR', ...(unitText && { unitText }) },
//   }));

//   return {
//     '@context': 'https://schema.org',
//     '@graph': [
//       {
//         '@type': local ? 'LocalBusiness' : 'Organization', '@id': bizId, name: 'Weddings Vibe', url: `${SITE}/`,
//         logo: `${SITE}/images/logo.png`, ...(local && { image: `${SITE}/images/logo.png` }),
//         email: 'celebrate@weddingsvibe.com', telephone: ['+91-92667-30494', '+91-93105-40905'],
//         address: { '@type': 'PostalAddress', streetAddress: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road', addressLocality: local ? 'New Delhi' : 'Delhi', ...(local && { addressRegion: 'Delhi' }), postalCode: '110045', addressCountry: 'IN' },
//         ...(local && { openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' } }),
//         sameAs: ['https://instagram.com/weddingsvibe', 'https://www.facebook.com/weddingsvibee', 'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg', 'https://in.pinterest.com/weddingsvibe01'],
//       },
//       { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: s.seo.title, description: s.seo.description, inLanguage: 'en-IN', breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#service` } },
//       { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [['Home', `${SITE}/`], ['Services', `${SITE}/services`], [s.name, url]].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) },
//       {
//         '@type': 'Service', '@id': `${url}#service`, name, serviceType, url, provider: { '@id': bizId },
//         areaServed: local ? { '@type': 'Country', name: 'India' } : cityNames,
//         ...(local ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Music packages', itemListElement: offers } } : { offers }),
//       },
//       { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })) },
//     ],
//   };
// }

// serviceDetails.catering.schema = buildSchema('catering', { name: 'Wedding Catering Services in India', serviceType: 'Wedding catering', unitText: 'per plate' });
// serviceDetails['mehendi-artists'].schema = buildSchema('mehendi-artists', { name: 'Bridal Mehendi Artist in India', serviceType: 'Bridal and guest mehendi' });
// serviceDetails['dj-music'].schema = buildSchema('dj-music', { name: 'Wedding DJ and Music Services', serviceType: 'Wedding DJ, dhol players, live band and sangeet choreography', local: true });

// oldest data 
// import { weddingImages } from './wedding-images';

// const serviceInfo = [
//   ['Decor', 'decor', 'Stage, mandap, entry and table styling to match your theme.', 35000, weddingImages.decor, 'Thoughtful mandap, stage and tablescape styling.'],
//   ['Photography & film', 'photography-film', 'Candid photos, cinematic films and pre-wedding shoots.', 45000, weddingImages.couple, 'Candid photography and films that hold every moment.'],
//   ['Bridal makeup', 'bridal-makeup', 'Trial session, bridal look and touch-ups on the day.', 18000, weddingImages.makeup, 'Bridal looks, trials and on-day touch-ups.'],
//   ['Catering', 'catering', 'Menus, live counters and tasting before you book.', 950, weddingImages.buffet, 'Menus and live counters your guests will remember.'],
//   ['Mehendi artists', 'mehendi-artists', 'Bridal and guest mehendi, traditional and modern designs.', 12000, weddingImages.mehendi, 'Beautiful bridal and guest mehendi designs.'],
//   ['DJ & music', 'dj-music', 'DJ, dhol, live band and sangeet choreography.', 22000, weddingImages.music, 'DJs, dhol and live music for every celebration.'],
// ];

// export const services = serviceInfo.map(([name, slug, description, from, image, shortDescription]) => ({
//   name, slug, description, from, image, shortDescription,
//   packages: ['Essential', 'Signature', 'Luxe'].map((name, index) => ({
//     name, price: from * (index + 1),
//     inclusions: [['Planning consultation', 'Core service coverage'], ['Personalised design or schedule', 'Professional team'], ['Premium materials and upgrades', 'On-day coordination']][index],
//   })),
//   faqs: [
//     ['Can I book this service without a venue?', 'Absolutely. Our team can help with a standalone service or coordinate it with your venue booking.'],
//     ['Can I customise a package?', 'Yes. Share your plans and we will tailor the inclusions and quote.'],
//     ['How early should I book?', 'Six to twelve months is ideal for popular dates; ask us about your date.'],
//   ],
// }));

// const detail = (slug, content) => ({ ...services.find((service) => service.slug === slug), ...content });

// export const serviceDetails = {
//   decor: detail('decor', {
//     seo: { title: 'Wedding Mandap Decoration Ideas & Decor in India | Weddings Vibe', description: 'Explore wedding mandap decoration ideas, floral decor and stage design across India. Weddings Vibe plans decor around your venue and quotes in writing.' },
//     hero: { eyebrow: 'Shubh Vivah', title: 'Wedding Mandap Decoration Ideas, Planned Around Your Venue', copy: 'Decor starts with your venue, guest count and ceremony timing. We shape the mandap, stage and every detail around all three.', image: weddingImages.decor },
//     intro: { title: 'Decor that feels like your celebration', paragraphs: ['The mandap is where the pheras happen and where most of your photographs will be taken, so it is the one piece of decor nobody wants to get wrong.', 'At Weddings Vibe, we start with the venue, the guest count and the time of the ceremony, and only then pick a design that suits all three.'] },
//     cards: { title: 'Wedding mandap decoration ideas', items: [['Fresh floral mandap', 'Marigold, rose, tuberose and jasmine in warm, layered arrangements.'], ['Palace-inspired mandap', 'Carved pillars, heavy drapes and brass accents for heritage venues.'], ['Pastel and minimal', 'Soft white, blush and sage with clean lines for daytime ceremonies.'], ['Garden and greenery', 'Foliage, hanging greens and lanterns for open lawns.'], ['Beachfront mandap', 'Light fabric, bamboo or driftwood frames and flowers that can handle sea wind.'], ['Chandelier and crystal', 'Made for evening ceremonies indoors, where the lighting does half the work.'], ['Temple-style mandap', 'Carved frames and traditional pillars for families who want the ceremony to feel rooted in ritual.']] },
//     gallery: { eyebrow: 'Har rasam, ek naya roop', title: 'Decor for every function', items: [['Haldi', weddingImages.haldi], ['Mehendi', weddingImages.mehendi], ['Sangeet', weddingImages.ceremony], ['Ceremony', weddingImages.decor], ['Reception', weddingImages.couple]] },
//     packagesIntro: 'Every quote lists what is included, so you can compare ideas and costs clearly before you confirm.',
//     articles: [{ title: 'Floral wedding decor price and stage cost', copy: 'Flower type, how much is installed, venue size, ceiling height, season, lighting and destination logistics shape the final number. We list every inclusion in your written quote.' }, { title: 'Destination wedding decor in India', copy: 'Open-air setups need the right structure as much as the right flowers. Palace, beach, desert and forest venues each need a different approach.', cards: [['Goa', 'Wind-ready structures, lighter fabrics and flowers that hold in sea air.'], ['Udaipur and Jaipur', 'Decor that works with palace architecture instead of covering it.'], ['Jaisalmer', 'Daytime heat and evening dust shape material choices.'], ['Rishikesh, Jim Corbett and Uttarakhand', 'Natural settings suit greenery and softer palettes.']] }, { title: 'How decor works with Weddings Vibe', copy: 'Tell us your city, date and guest count. We hold a design consultation, share ideas, give a written quote and coordinate setup and breakdown on the day.' }],
//     faqs: [['What are the latest wedding mandap decoration ideas in India?', 'Floral mandaps, palace-inspired designs, pastel minimal setups, garden themes and chandelier designs are the styles couples ask for most.'], ['Do you provide destination wedding decor across India?', 'Yes. We plan decor for destination weddings across India.'], ['What decides the floral wedding decor price?', 'Flower type, quantity, venue size, season and destination logistics all affect the final quote.']],
//   }),
//   'photography-film': detail('photography-film', {
//     seo: { title: 'Candid Wedding Photographer for Destination Weddings | Weddings Vibe', description: 'Book a candid wedding photographer for your destination wedding in India. Films, pre-wedding shoots and written quotes, all planned by Weddings Vibe.' },
//     hero: { eyebrow: 'Shubh Vivah', title: 'Candid Wedding Photography and Films for Destination Weddings', copy: 'Real moments, beautifully documented. Find photographers and filmmakers whose work suits your celebration, with a written quote before you commit.', image: '/images/wedding/Photography%20%26%20film.jpg.jpeg' },
//     intro: { title: 'Photos that still feel like you', paragraphs: ['Most couples can tell within ten seconds whether a wedding album is posed or real. The real ones hold the moments you did not have to stop and arrange.', 'We put together photographers and filmmakers for celebrations across India, from a lakeside ceremony in Udaipur to a beach wedding in Goa.'] },
//     cards: { title: 'What makes candid coverage different', items: [['They stay in the background', 'People forget the camera is there, so the moments feel natural.'], ['They know the light', 'Every setting, from sandstone to a beach sunset, needs different handling.'], ['They cover the formal photos too', 'A short must-have list keeps family portraits easy and the rest relaxed.']] },
//     gallery: { eyebrow: 'Har rasam, ek naya roop', title: 'Stories from every function', items: [['Haldi', weddingImages.haldi], ['Mehendi', weddingImages.mehendi], ['Wedding', weddingImages.ceremony], ['Reception', weddingImages.couple]] },
//     packagesIntro: 'Your quote can cover stills, films, drone coverage, albums and each function separately—so the final scope is clear.',
//     articles: [{ title: 'Wedding cinematography packages in India', copy: 'Ask what is included: a highlight film, teaser, full ceremony edit, drone coverage and clean audio. Small details like audio are difficult to repair later.', cards: [['Highlight film', 'A short edit of the best moments for sharing with family.'], ['Teaser', 'A short clip for social media or soon after the wedding.'], ['Full ceremony film', 'The pheras, vows and rituals covered with more than one camera.'], ['Drone coverage', 'Useful for palaces, lakes, beaches and desert settings.'], ['Audio', 'Confirm speeches, vows and mantras are recorded properly.']] }, { title: 'Pre-wedding shoot locations in Udaipur', copy: 'Lake Pichola, Fateh Sagar Lake, City Palace surroundings, heritage courtyards, gardens and old stone lanes all offer different light and character.' }, { title: 'Wedding photographer price: what changes the number', copy: 'Team size, hours of coverage, number of functions, film and drone, albums, editing and travel all affect the final quote.' }, { title: 'Destination wedding photography', copy: 'A destination wedding has more moving parts, changing light and functions across multiple days. The right team plans for all of it before the wedding day.', cards: [['Udaipur and Jaipur', 'Heritage architecture and soft evening light.'], ['Goa', 'Sea wind, bright sun and quick sunsets reward early and late shoots.'], ['Rishikesh and Jim Corbett', 'Rivers, forests and hills reward a patient team.']] }, { title: 'How it works with Weddings Vibe', copy: 'Tell us your city, dates and functions. We share teams whose past work suits your style, give a written quote and coordinate through the wedding.' }],
//     faqs: [['Why should I book a candid wedding photographer for a destination wedding?', 'Candid photography captures real moments as they happen, along with the setting around them.'], ['What is included in wedding cinematography packages in India?', 'Most include a highlight film and main-ceremony coverage; some add teaser, drone and multi-camera coverage.'], ['What affects wedding photographer price?', 'Team size, coverage hours, functions, film, albums, editing and travel change the price.']],
//   }),
// };

// export const getService = (slug) => services.find((service) => service.slug === slug);


// // ===== Is poore block ko services.js ke END mein paste karo =====
// const sec = (title, blocks, extra = {}) => ({ title, blocks, ...extra });
// const tint = { tint: true };

// Object.assign(serviceDetails, {
//   'bridal-makeup': detail('bridal-makeup', {
//     seo: { title: 'Bridal Makeup Artist in India | Weddings Vibe', description: 'Find a bridal makeup artist in India with Weddings Vibe. Get trial sessions, HD bridal makeup packages and destination wedding makeup support.' },
//     hero: { eyebrow: 'Shubh Vivah', title: 'Bridal Makeup Artist in India for Your Wedding Day', photoLabel: 'Real bride', copy: 'You will see these photos for the rest of your life, and you will wear this face for ten hours or more. Weddings Vibe helps you find a bridal makeup artist who can manage both, with a trial, a written quote and touch-ups on the day.' },
//     sections: [
//       sec('Makeup that still looks like you', [
//         'A good bridal look does not start with a shade card. It starts with questions. What colour is your lehenga? Is the ceremony at noon under open sky or at night under warm lights? Does your skin turn oily by afternoon, or feel tight in winter? Do you usually wear kajal and little else?',
//         'The answers change the base, the lip colour, the eye work and even the hairstyle. So before we suggest anyone, we build a short brief with you: your functions, city, outfits, skin concerns, budget and a few reference photos. You then see work from artists who suit that brief.',
//         { cards: [['Wedding day bridal look', 'Traditional or contemporary, with hair, lashes, dupatta setting and saree or lehenga draping.'], ['Engagement and reception', 'Softer for a daytime ring ceremony, more definition and shine for an evening reception.'], ['Haldi, mehendi and sangeet', 'Light, sweat-friendly looks that survive turmeric, long sitting hours and dancing.'], ['Family, bridesmaids and groom', 'Party makeup, hairstyling and groom grooming, scheduled so nobody delays the bride.']] },
//       ]),
//       sec('Bridal looks for every function', [{ arches: [['Haldi'], ['Mehendi'], ['Wedding'], ['Reception']] }], { eyebrow: 'Har rasam, ek naya roop' }),
//       sec('HD bridal makeup packages', [
//         'HD makeup uses finely milled products applied in thin layers, so skin still looks like skin in close-up photos and video. Airbrush is a different method: foundation is sprayed on as a fine mist. It often suits long, humid functions, though very dry or flaky skin may need extra preparation. Your trial is the place to decide.',
//         { packages: [['Consultation and trial session', 'HD bridal look with lashes and hair', 'Dupatta setting and draping', 'Touch-ups on the day'], ['Everything in Essential', 'Choice of HD or airbrush', 'Premium products', 'A second function look'], ['Everything in Signature', 'Engagement or reception look', 'Artist on site for outfit change', 'Day-of coordination']] },
//         'Every quote lists what is included. Ask about travel, stay, early-start charges, extra looks and family makeup before you confirm, because these move the final bill most.',
//       ], tint),
//       sec('Bridal makeup trial price and what to check', [
//         'The bridal makeup trial price depends on the artist, the products, whether you visit a studio or the artist comes to you, and how many looks you try. Some artists include it in a package, others bill it separately and may adjust the fee on booking. Get that in writing.',
//         'Book the trial about four to eight weeks ahead. Then make it work for you:',
//         { list: ['Wear a top close to your outfit colour and carry your jewellery, or clear photos of it.', 'Check the face in daylight and take pictures with flash and without.', 'Keep the makeup on for five or six hours. Notice creasing under the eyes, shine and transfer.', 'Mention allergies and sensitive skin, and ask for a patch test for lash glue or new products.', 'Say what you dislike. “Less shimmer” is far more useful than a polite nod.'] },
//       ]),
//       sec('Destination wedding makeup artist', [
//         'Away from home, you cannot walk into your usual salon if something goes wrong. A destination wedding makeup artist travels with a full kit, plans around your function timings and stays close for touch-ups. Weather matters too:',
//         { cards: [['Goa', 'Humidity and sea breeze call for a long-wear base and hair that holds.'], ['Jaisalmer, Jaipur, Udaipur', 'Dry air and bright sun need good hydration under makeup and SPF before day events.'], ['Rishikesh, Jim Corbett, Uttarakhand', 'Cool mornings and outdoor mandaps mean rich skin prep and pinned, wind-proof draping.']] },
//         'We also help couples in Delhi NCR. If you are still choosing a location, see our [wedding venues](/wedding-venues).',
//       ], tint),
//       sec('Plan your wedding morning backwards', [
//         'Start from the time you must be at the mandap, not the time you want to wake up. Bridal makeup, hair and draping usually need about two and a half to three hours. Add 30 minutes of buffer and time for solo portraits. Eat before the artist begins, wear a front-open top, and keep safety pins, bindis, lip colour and blotting paper with one trusted person.',
//         'With Weddings Vibe, your makeup team, photographer, decor and venue can share one schedule and one point of contact.',
//       ]),
//       sec('Bridal makeup FAQs', [{ faqs: [
//         ['How do I choose a bridal makeup artist in India?', 'Look at recent brides with a skin tone like yours, in unfiltered photos and video. Confirm who will actually do your face, which products are used and what the quote covers.'],
//         ['What do HD bridal makeup packages include?', 'Usually skin prep, HD base, eye makeup, lashes, contouring, hair and draping. Inclusions differ, so check your written quote.'],
//         ['Is HD makeup better than regular makeup?', 'It tends to look finer on camera. Skill, skin prep and the right shade matter just as much as the label.'],
//         ['How early should I book?', 'Six to twelve months ahead is ideal for popular wedding dates. For a closer date, send it to us and we will check.'],
//         ['Can I book makeup without booking a venue?', 'Yes. Makeup can be booked on its own or along with your venue.'],
//       ] }], tint),
//     ],
//     cta: { title: 'Tell us your date and city', copy: 'Share your functions and the look you have in mind. A planner will call you back about artists and packages.', maroon: true },
//   }),

//   catering: detail('catering', {
//     seo: { title: 'Wedding Catering Services in India | Weddings Vibe', description: 'Wedding catering services in India with menu ideas, live counters and tasting before you book. Share your date and guest count for a free quote.' },
//     hero: { eyebrow: 'Atithi Devo Bhava', title: 'Wedding Catering Services in India', photoLabel: 'Wedding feast', price: 'From ₹950 per plate', copy: 'Guests may forget the colour of the drapes. They will not forget cold paneer or a twenty-minute wait for a roti. Weddings Vibe helps you plan the menu, taste it before you book and get it served on time.' },
//     sections: [
//       sec('Food planned around your guests', [
//         'A good caterer starts by asking who is coming. How many elders eat early and light? Are there Jain guests? Will the baraat arrive hungry at 9 pm or at midnight? Is the pheras muhurat late enough that close family needs a second round of chai and snacks?',
//         'These details matter more than the length of the menu card. Our wedding catering services in India begin with your functions, city, guest count, food habits and budget. You then get a written quote with inclusions, and a tasting before anything is final. Planning the rest of the celebration too? Explore our [wedding services](https://weddingsvibe.com/services), or start with [mandap decoration ideas](https://weddingsvibe.com/services/decor).',
//       ]),
//       sec('Wedding menu ideas India families love', [
//         'Pick food that suits the season, the hour and your family. A menu with a clear character is remembered longer than one with a little of everything.',
//         { cards: [['North Indian winter wedding', 'Tomato shorba, paneer tikka, dal makhani, sarson da saag with makki roti, gajar halwa and hot jalebi.'], ['Summer day function', 'Aam panna, dahi bhalla, light paneer gravy, jeera rice, phulka, mango kulfi and plenty of chaas.'], ['Rajasthani flavours', 'Dal baati churma, gatte ki sabzi, ker sangri, bajra roti and malpua. A lovely fit for [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur) or [Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer).'], ['South Indian celebration', 'Banana-leaf service with sambar, rasam, avial, poriyal, curd rice, payasam and filter coffee.'], ['Jain and satvik', 'Dishes without onion, garlic or root vegetables, cooked and served with separate utensils and clear labels.'], ['Mixed guest list', 'Familiar Indian mains with one Asian or Italian corner for the younger crowd. One corner is enough.']] },
//         'A balanced starting point: three or four starters, two or three gravies, one dal, one rice, two or three breads and three desserts. Share allergies early, and label dishes with nuts or dairy.',
//       ], tint),
//       sec('Live counters wedding catering', [
//         'Food made in front of guests tastes better because it arrives hot. It also gives people something to gather around between rituals.',
//         { arches: [['Chaat and golgappa', 'Always busy, so give it room.'], ['Tandoor', 'Fresh rotis, tikkas and kebabs.'], ['Dosa and appam', 'A light, filling choice for all ages.'], ['Jalebi and rabri', 'Best near the end of dinner.']] },
//         'Five well-run counters beat twelve rushed ones. Keep them away from the entrance and stage, leave space for a queue, and check that the venue allows open flame, charcoal or extra power load.',
//       ]),
//       sec('Wedding catering cost per plate', [
//         'Our catering packages start at ₹950 per plate. The final rate moves with your city, date, menu, number of live counters, non-vegetarian dishes and the style of service. See what each of our [catering packages](https://weddingsvibe.com/services/catering/details) includes.',
//         { packages: [['Planning consultation', 'Vegetarian buffet menu', 'Basic service staff and crockery'], ['Menu tasting', 'Wider menu with live counters', 'Uniformed service team'], ['Dedicated coordinator', 'Premium menu and counters', 'On-day coordination']] },
//         { sub: 'What the starting rates add up to, per meal' },
//         { table: [200, 300, 500] },
//         'These are simple multiplications of starting rates, not a quote. Before you sign, ask about GST, fuel, transport, crockery, water, extra plates and overtime. Also ask how guests are counted: by plates used, or by a fixed minimum.',
//       ], tint),
//       sec('Before you book: a tasting checklist', [{ list: ['Taste the dishes you will actually serve, especially dal, paneer, bread and one dessert.', 'Bring one elder and one fussy eater. Their feedback is useful.', 'Ask who will cook on the day and how many servers and buffet lines are planned.', "Check the caterer’s FSSAI licence or registration and ask what water is used for cooking and ice.", 'Agree on what happens if more guests arrive, and who handles leftover food.', 'Write the final menu, timings and counts into the agreement.'] }]),
//       sec('Wedding catering FAQs', [{ faqs: [
//         ['How early should we book?', 'Six to twelve months is ideal for popular dates. For a closer date, send it to us and we will check.'],
//         ['Can we book catering without a venue?', 'Yes. First confirm that your venue allows outside caterers, as many hotels do not.'],
//         ['Can we change a package?', 'Yes. Add or drop dishes and counters, and we will revise the written quote.'],
//         ['Are vegetarian and non-vegetarian food kept apart?', 'Ask for separate cooking areas, counters, utensils and servers, and have it written into the quote.'],
//         ['Which cities do you cover?', '[Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), Delhi NCR, Rishikesh, Jaipur, Uttarakhand, Jaisalmer and [Goa](https://weddingsvibe.com/wedding-venues/goa). Also see our [wedding venues](https://weddingsvibe.com/wedding-venues).'],
//       ] }], tint),
//     ],
//     cta: { title: 'Let’s plan your wedding feast', copy: 'Share your date, city and guest count. A planner will call you back about menus and tasting.' },
//   }),

//   'mehendi-artists': detail('mehendi-artists', {
//     seo: { title: 'Bridal Mehendi Artist in India | Weddings Vibe', description: 'Find a bridal mehendi artist in India with Weddings Vibe. Arabic and traditional designs, wedding booking and guest artists for sangeet.' },
//     hero: { eyebrow: 'Mehendi ki Raat', title: 'Bridal Mehendi Artist in India for Your Wedding', photoLabel: 'Bridal hands', price: 'From ₹12,000', copy: 'You will sit still for hours, then look at your hands for days. Weddings Vibe helps you find a bridal mehendi artist whose lines you love, with a written quote and timings agreed before the first cone opens.' },
//     sections: [
//       sec('Choosing your bridal mehendi artist', [
//         'Look past the first photo in a portfolio. Zoom in. Are the fine lines separate, or have they bled into each other? Are both hands equally neat? Ask for a picture of the stain two days later, because that is the colour your guests will actually see.',
//         'Then talk about yourself. Your lehenga, your jewellery, how long you can sit, whether you want your partner’s name, a baraat scene or your pet tucked into the palm. A good artist plans coverage around these, not around a fixed catalogue. For the paste, ask what goes into it. Natural henna stains orange first and deepens to reddish brown over a day or two. Avoid “black mehendi”: it may contain a hair-dye chemical called PPD, which can burn or scar skin.',
//       ]),
//       sec('Arabic bridal mehendi designs and other styles', [
//         { arches: [['Arabic', 'Bold vines running diagonally, with open skin between. Quicker to apply.'], ['Traditional', 'Dense paisleys, peacocks and jaal up to the elbows. Needs the most time.'], ['Indo-Arabic', 'Flowing outlines with detailed filling. A good middle path.'], ['Minimal', 'A mandala or fine finger work, for light outfits and day weddings.']] },
//         'Saved a design online? Bring it, but let the artist adjust it. A pattern drawn on a long palm can look crowded on a small one.',
//       ], tint),
//       sec('Mehendi artist for wedding booking: plan it right', [
//         'Book six to twelve months ahead for popular dates. Keep your mehendi one or two days before the wedding so the colour has time to deepen. Full bridal hands and feet can take four to seven hours, depending on detail. Before you confirm, settle these:',
//         { list: ['Date, start time, venue and the city, with travel and stay if the artist is coming from outside.', 'Coverage for hands and feet, and the name of the artist who will do the bride’s work.', 'Guest count, number of assisting artists and the hours they will stay.', 'Advance, balance, overtime and what happens if the date moves.', 'A patch test a few days before if your skin is sensitive.'] },
//       ]),
//       sec('Guest mehendi artists for sangeet and family functions', [
//         'Guest mehendi works best when nobody has to choose between their turn and the dance floor. A simple palm or back-of-hand design takes about ten minutes. If 60 guests want one hand each, that is roughly ten hours of work, so three artists need a little over three hours.',
//         'Seat the artists away from speakers and food counters, give them bright light and chairs with arm support, and keep tissues nearby. Start early with elders, so they are done before dinner. Planning the food too? See our [wedding catering services](/services/catering), and for the setting, [mandap and function decor](/services/decor).',
//       ], tint),
//       sec('Mehendi packages', [
//         { packages: [['Design consultation', 'Bridal mehendi on hands', 'Aftercare guidance'], ['Detailed bridal hands and feet', 'Personalised motifs', 'Guest mehendi support'], ['Lead bridal artist and team', 'Guest mehendi counter', 'Dedicated coordination']] },
//         'Your [mehendi package](https://weddingsvibe.com/services/mehendi-artists/details) quote lists coverage, artists and hours, so you know what is included.',
//       ]),
//       sec('Aftercare for a darker stain', [{ list: ['Leave the paste on for six hours or more if your skin is comfortable.', 'Dab lemon and sugar lightly once it starts drying. Skip it if it stings.', 'Scrape the paste off. Keep water away for as long as you can, ideally 12 hours.', 'Apply a little mustard or coconut oil, and keep your hands warm.', 'Finish waxing and manicure before mehendi day, not after.'] }], tint),
//       sec('Mehendi FAQs', [{ faqs: [
//         ['How much does a bridal mehendi artist cost?', 'Our packages start at ₹12,000. Coverage, detail, city, travel and guest count change the final quote.'],
//         ['Can I book mehendi without booking a venue?', 'Yes. Book it on its own or along with your venue.'],
//         ['Are Arabic designs suitable for brides?', 'Yes. Ask for fuller filling on the palms if you want a richer bridal look.'],
//         ['Which cities do you cover?', 'Couples in [Jaipur](https://weddingsvibe.com/wedding-venues/jaipur), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), [Goa](https://weddingsvibe.com/wedding-venues/goa), [Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr), Jim Corbett, Rishikesh, Jaisalmer and Uttarakhand can enquire. See all [wedding venues](/wedding-venues).'],
//         ['Who else can you arrange?', 'You can add [bridal makeup](/services/bridal-makeup) and other [wedding services](/services).'],
//       ] }]),
//     ],
//     cta: { title: 'Tell us your date and style', copy: 'Share your city, functions and guest count. A planner will call you back about artists and packages.' },
//   }),

//   'dj-music': detail('dj-music', {
//     seo: { title: 'Wedding DJ in India | Dhol & Live Band – Weddings Vibe', description: 'Book a wedding DJ in India with dhol players, a live band and sangeet choreography. Plan your music with Weddings Vibe and get a free quote.' },
//     hero: { eyebrow: 'Shaadi ki dhun', title: 'Wedding DJ in India for Every Function, from Haldi to the Last Dance', photoLabel: 'Real dance floor', copy: "Ask your guests a year later what they remember. Someone will bring up the song that finally got Nani dancing. If you are looking for a wedding DJ in India, [Weddings Vibe](https://weddingsvibe.com/) can also line up the dhol, the singers and the sangeet choreographer, so you explain your wedding once and not four times." },
//     sections: [
//       sec('Music that reads the room', [
//         "You already have a playlist. What it cannot do is notice that the floor has just emptied, or that your mama is walking up with a request and a very hopeful face. That part is the DJ's job.",
//         "So before we suggest anyone, we ask about your people. Is it a Punjabi side marrying a Tamil side? Do the elders love Kishore Kumar? Is there a song that was played at your parents' wedding? Is there one that must never, ever come on? Ten minutes of this tells a DJ more than a form with a tick box for \"Bollywood\".",
//         { cards: [['Wedding DJ', 'Sound, mixing and crowd reading for sangeet, cocktail, reception and after-party.'], ['Dhol players', 'Baraat, groom and bride entries, mehendi and that unplanned bhangra circle.'], ['Live band or singers', 'Sufi, retro Bollywood, acoustic or instrumental sets for slower hours.'], ['Sangeet choreography', 'Routines for the couple, parents, cousins and friends, including people who say they cannot dance.']] },
//       ]),
//       sec('A sound for every function', [
//         { arches: [['Haldi'], ['Mehendi'], ['Sangeet'], ['Reception']] },
//         // 'Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help.',
//         { cards: [['Haldi: light and playful', 'Folk songs, a dholki and upbeat old numbers. Keep speakers away from the turmeric and water.'], ['Mehendi: relaxed', 'Hands are busy for hours, so choose acoustic sets, folk singers or a mellow playlist. Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help.or a mellow playlist. Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help. Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help. Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help. Still looking for [mehendi artists](https://weddingsvibe.com/services/mehendi-artists)? We can help.'], ['Sangeet: the big night', 'Family performances first, open floor after. Your DJ needs every track in final, cut form.'], ['Reception: warm, then loud', 'Instrumental while guests greet you, then dance music once the stage photos are done.']] },
//       ], { eyebrow: 'Har rasam ka apna sur', tint: true }),
//       sec('How to choose your wedding DJ', [
//         "One quote says ₹25,000 and another says ₹70,000, and both just say \"DJ with sound\". Before you decide either is cheap or costly, ask what is inside it:",
//         { list: ['**Who is actually playing?** Get the name of the DJ, not only the company.', '**Can we see a full video?** A 20 second reel shows the best moment. Ten minutes shows how they hold a floor.', '**What equipment is included?** Speakers, console, microphones, lights, LED wall and generator are often priced separately.', '**Is there a backup?** A spare laptop, spare microphone and a copy of your tracks.', '**How many hours, and what is overtime?** Get both in writing.', '**Are travel and stay extra?** This matters most for destination weddings.'] },
//         "Once you book, send two lists. One has ten songs you really want. The other has the songs you don't, whether that is an ex's favourite or a track the family is simply tired of. Also write down who is allowed to give requests, or the DJ will be taking them from every eight year old at the venue.",
//         { cols: 1, cards: [['Plan around the 10 pm rule', "Under India's Noise Pollution Rules, 2000, loudspeakers are generally not allowed between 10 pm and 6 am in open areas. States can relax this up to midnight on a limited number of festive days, so do not assume your wedding is covered. Ask the venue what it permits, whether an indoor hall is available afterwards, and who arranges permissions. Then put your best dance set before the cut-off."]] },
//       ]),
//       sec('Dhol players for wedding baraats and entries', [
//         "Nobody needs to be told the baraat has started once the dhol begins. The shy friends are suddenly dancing, and the groom is wondering if he will reach the gate before the muhurat. A little planning keeps the fun and saves the timing.",
//         { cards: [['How many players?', 'Two is a sensible minimum for a long baraat, so one can rest without the rhythm stopping. A very large procession may need more.'], ['Which route?', 'Share the start point, the distance and the milni timing. A walk through a hotel driveway is not the same as a lane through a colony.'], ['When to build up?', "Start easy, save the fastest beats for the gate. Grandparents and the groom's mare will both thank you."]] },
//         "The dhol is not only for the groom. It can bring in the bride with her brothers, open the mehendi or welcome the couple to the reception. Just decide who signals the players to stop. Otherwise the pandit starts the mantras and the drum carries on.",
//       ], tint),
//       sec('Sangeet choreographer near me: what to look for', [
//         "Searching \"sangeet choreographer near me\" usually starts after the first family meeting, when everyone has agreed to perform and nobody has agreed to practise. Papa says he will only clap. The cousins live in three cities.",
//         "A good choreographer has seen all of this. Parents get a few easy steps they can do while smiling at each other. The cousins who want to show off get something harder. The couple gets a number they can finish without counting under their breath.",
//         { cards: [['6 weeks before', 'Fix the list of performances and songs. Name one family member to chase attendance.'], ['4 to 5 weeks before', 'Start practice. Living rooms and video lessons work for relatives in other cities.'], ['2 weeks before', 'Send the DJ the final edited tracks, named by performance order.'], ['On the day', 'Do one run on the actual stage, checking entry side, shoes and microphone.']] },
//         "Try to keep each act near three minutes and the full show under an hour. Even loving relatives start checking the dinner counter after that, and you want them with energy left for the open floor.",
//         { sub: 'A sample sangeet running order' },
//         'Use this as a starting point and move the timings to suit your venue. It assumes an outdoor function where loud music has to end by 10 pm.',
//         { list: ["**6:30 pm:** Sound check is over. Soft music as guests arrive.", "**7:15 pm:** Welcome by the host or anchor, kept short.", "**7:20 pm:** Family performances. Open with a confident group, not the most nervous one.", "**8:15 pm:** The couple's number, while everyone is still watching.", "**8:30 pm:** Open floor, with dinner served alongside.", "**9:30 pm:** The biggest songs of the night.", "**9:55 pm:** Last track. Move indoors if the venue has a permitted space.",] },
//         'Put every performance track in one folder and number the files in order. Carry a copy on a pen drive too, because venue internet has a habit of giving up at the wrong moment.',
//       ]),
//       sec('Live band for wedding evenings', [
//         "Picture dinner under the lights and a singer who sees your grandmother humming, so she sings the chorus once more. That is what a live band for wedding evenings gives you. It works best when people are seated, eating and talking.",
//         { cards: [['Choose a band when', ['Conversation matters as much as dancing', 'You love Sufi, ghazal or retro sets', 'The venue has room for a stage']], ['Choose a DJ when', ['The floor is the main event', 'Your list jumps across languages and decades', 'Space or budget is tight']], ['Book both when', ['The evening is long', 'You want a soft opening and a loud finish', 'Both teams can sound check early']]] },
//         "Ask how many musicians will actually come, how long each set runs, what plays during their break and how much stage space they need. Video from a real event tells you more than a studio recording.",
//       ], tint),
//       sec('Music packages and prices', [
//         { packages: [['Planning consultation', 'Music brief and song list', 'Good for one smaller function'], ['Core service coverage', 'Professional team', 'Priority support'], ['Dedicated coordinator', 'On-day coordination', 'Good for multi-function weddings']] },
//         "Treat these as starting points. A two hour haldi in Delhi and a three day wedding in Jaisalmer are very different jobs. City, date, hours, equipment and travel all move the figure, and your written quote shows what you are paying for. See [DJ and music package details](https://weddingsvibe.com/services/dj-music/details).",
//       ]),
//       sec('Destination wedding music across India', [
//         'Away from home, small things matter: how far the sound team travels, where they stay and whether the venue has power backup. We help couples plan music in these locations.',
//         { cards: [['[Delhi NCR](https://weddingsvibe.com/wedding-venues/delhi-ncr)', 'Farmhouse lawns and banquet halls need very different speaker setups.'], ['[Jaipur](https://weddingsvibe.com/wedding-venues/jaipur), [Udaipur](https://weddingsvibe.com/wedding-venues/udaipur), [Jaisalmer](https://weddingsvibe.com/wedding-venues/jaisalmer)', 'Rajasthani folk artists suit a welcome dinner beautifully. Ask early about courtyard sound limits.'], ['[Goa](https://weddingsvibe.com/wedding-venues/goa)', 'Beach breeze and open sand affect sound. Confirm local timing rules and cover for equipment.'], ['[Rishikesh](https://weddingsvibe.com/wedding-venues/rishikesh), [Jim Corbett](https://weddingsvibe.com/wedding-venues/jim-corbett), [Uttarakhand](https://weddingsvibe.com/wedding-venues/uttarakhand)', 'Riverside and forest properties can have stricter limits. Check before you book a late set.']] },
//       ], tint),
//       sec('One team, one running order', [
//         "On the wedding day, everyone needs to know something from someone else. The DJ wants the final tracks, the dhol players want the baraat time and the photographer wants a warning before the couple enters. With Weddings Vibe, this can sit on one running order with one person to call, and that person does not have to be you or your sister.",
//         'You can book music on its own, or plan it with your [wedding venue](https://weddingsvibe.com/wedding-venues), [decor](/services/decor) and [photography and film](/services/photography-film).',
//         'You can also add [bridal makeup](https://weddingsvibe.com/services/bridal-makeup) and [wedding catering](https://weddingsvibe.com/services/catering), or browse [real weddings](https://weddingsvibe.com/real-weddings) for ideas.',
//       ]),
//       sec('Wedding DJ and music FAQs', [{ faqs: [
//         ['How much does a wedding DJ in India cost?', 'Weddings Vibe music packages start from ₹22,000. City, hours, equipment and the number of functions change the total, so compare written quotes line by line.'],
//         ['How early should I book?', 'Six to twelve months ahead is ideal for popular dates. If your wedding is sooner, send us the date and we will check.'],
//         ['Can the DJ play after 10 pm?', 'Loud outdoor sound is generally restricted after 10 pm. What is possible depends on your state, venue and permissions, so confirm it before booking.'],
//         ['Can I book only dhol players or only a choreographer?', 'Yes. Tell us what you need and we will quote for that alone.'],
//         ['Can we share our own playlist?', 'Please do. Mark the must-play songs, the never-play songs and the track for each entry.'],
//         ['Can I book music without booking a venue?', 'Yes. We can help with music on its own or coordinate it with your venue.'],
//       ] }], tint),
//     ],
//     cta: { title: 'Tell us your date, city and first-dance song', copy: 'No song yet? That is fine too. A planner will call you back about DJs, dhol, bands and choreography.', maroon: true, phone: true },
//   }),
// });

// // ----- JSON-LD schema (FAQ aur price page ke data se hi bante hain) -----
// const SITE = 'https://weddingsvibe.com';
// const cityNames = ['Jim Corbett', 'Udaipur', 'Delhi NCR', 'Rishikesh', 'Jaipur', 'Uttarakhand', 'Jaisalmer', 'Goa'];

// function buildSchema(slug, { name, serviceType, local, unitText }) {
//   const s = serviceDetails[slug];
//   const url = `${SITE}/services/${slug}`;
//   const bizId = `${SITE}/#${local ? 'business' : 'organization'}`;
//   const faqs = s.sections.flatMap((x) => x.blocks).find((b) => b.faqs).faqs;
//   const offers = s.packages.map((p) => ({
//     '@type': 'Offer', name: p.name, ...(!local && { url: `${url}/details` }),
//     priceSpecification: { '@type': unitText ? 'UnitPriceSpecification' : 'PriceSpecification', minPrice: p.price, priceCurrency: 'INR', ...(unitText && { unitText }) },
//   }));

//   return {
//     '@context': 'https://schema.org',
//     '@graph': [
//       {
//         '@type': local ? 'LocalBusiness' : 'Organization', '@id': bizId, name: 'Weddings Vibe', url: `${SITE}/`,
//         logo: `${SITE}/images/logo.png`, ...(local && { image: `${SITE}/images/logo.png` }),
//         email: 'celebrate@weddingsvibe.com', telephone: ['+91-92667-30494', '+91-93105-40905'],
//         address: { '@type': 'PostalAddress', streetAddress: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road', addressLocality: local ? 'New Delhi' : 'Delhi', ...(local && { addressRegion: 'Delhi' }), postalCode: '110045', addressCountry: 'IN' },
//         ...(local && { openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' } }),
//         sameAs: ['https://instagram.com/weddingsvibe', 'https://www.facebook.com/weddingsvibee', 'https://www.youtube.com/channel/UCHwLUq22LVu0MTHlFNZ0NTg', 'https://in.pinterest.com/weddingsvibe01'],
//       },
//       { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: s.seo.title, description: s.seo.description, inLanguage: 'en-IN', breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#service` } },
//       { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [['Home', `${SITE}/`], ['Services', `${SITE}/services`], [s.name, url]].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) },
//       {
//         '@type': 'Service', '@id': `${url}#service`, name, serviceType, url, provider: { '@id': bizId },
//         areaServed: local ? { '@type': 'Country', name: 'India' } : cityNames,
//         ...(local ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Music packages', itemListElement: offers } } : { offers }),
//       },
//       { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })) },
//     ],
//   };
// }

// serviceDetails.catering.schema = buildSchema('catering', { name: 'Wedding Catering Services in India', serviceType: 'Wedding catering', unitText: 'per plate' });
// serviceDetails['mehendi-artists'].schema = buildSchema('mehendi-artists', { name: 'Bridal Mehendi Artist in India', serviceType: 'Bridal and guest mehendi' });
// serviceDetails['dj-music'].schema = buildSchema('dj-music', { name: 'Wedding DJ and Music Services', serviceType: 'Wedding DJ, dhol players, live band and sangeet choreography', local: true });