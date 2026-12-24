/**
 * Photo gallery. `events` lists the ids in events.js a photo suits; it is shown
 * under the first one, and the filters find it under all of them. Photos without
 * `events` show the venue itself and appear with every filter. The first photo of
 * an event is often shown wide. `isWhole` keeps a photo from being cropped.
 */
export const galleryImages = [
  {
    src: '/img/web/gallery/13.jpg',
    title: 'Air-Conditioned Indoor Mandap',
    description:
      'Experience your sacred pheras in absolute comfort with a beautifully decorated traditional wedding mandap set up inside our fully air-conditioned hall.',
    events: ['weddings'],
  },
  {
    src: '/img/web/gallery/22.jpg',
    title: 'Rose & Gold Reception Stage',
    description:
      'A reception stage covered in pink and white roses, with golden fans and a classic carved sofa for the couple.',
    events: ['weddings', 'birthdays'],
  },
  {
    src: '/img/web/gallery/21.jpg',
    title: 'Floral Mandap on the Lawn',
    description:
      'A lawn mandap crowned with roses and draped in deep orange, set for the wedding rituals under the evening lights.',
    events: ['weddings'],
  },
  {
    src: '/img/web/gallery/15.jpg',
    title: 'Hall & Mandap Integration',
    description:
      'A comprehensive view of our spacious indoor hall seamlessly integrating the core wedding mandap setup, ensuring everyone gets a perfect view.',
    events: ['weddings'],
  },
  {
    src: '/img/web/gallery/16.jpg',
    title: 'The Grand Celebrations Stage',
    description:
      'A majestic and versatile main stage backdrop, beautifully designed to host weddings, receptions, annaprashans, and milestone occasions.',
    events: ['weddings', 'annaprashan', 'birthdays'],
  },
  {
    src: '/img/web/gallery/23.jpg',
    title: 'Flower-Lined Walkway',
    description:
      'Flower arches, soft pink drapes and fairy lights lead guests from the entrance to the celebration.',
    events: ['weddings'],
  },
  {
    src: '/img/web/gallery/24.jpg',
    title: 'Marigold Photo Corner',
    description:
      'Marigold strings, embroidered umbrellas and a yellow drape make a bright backdrop for pre-wedding rituals and family photos.',
    events: ['weddings'],
  },
  {
    src: '/img/web/gallery/2.jpg',
    title: 'Sacred Ganesha Welcome',
    description:
      'An elegant and beautifully adorned Ganesha idol greets every guest upon arrival, bringing traditional blessings and positive energy to your auspicious day.',
    events: ['annaprashan', 'weddings'],
  },
  {
    src: '/img/web/gallery/18.jpg',
    title: 'Instagram-Friendly Photo Zone',
    description:
      'A beautifully curated, picture-perfect backdrop designed specifically for selfie lovers and photography enthusiasts to capture unforgettable moments.',
    events: ['annaprashan', 'birthdays'],
  },
  {
    src: '/img/web/gallery/14.jpg',
    title: 'Valet & Parking Canopy',
    description:
      'A seamless entry point leading directly from our valet and parking zones, featuring a protective canopy to shield guests from weather elements.',
    events: ['annaprashan', 'weddings', 'birthdays'],
  },
  {
    src: '/img/web/gallery/17.jpg',
    title: 'Grand Entrance Decor',
    description:
      'A sample of our magnificent entrance styling, curated by expert decorators to give your guests a truly royal and memorable welcome to Melabagan.',
    events: ['annaprashan', 'weddings', 'birthdays'],
  },
  {
    src: '/img/web/gallery/20.jpg',
    title: 'Grand Lawn Canopy Setup',
    description:
      'A look at our magnificent outdoor canopy installation over the open lawn, perfect for keeping your open-air celebrations elegant and weather-proof.',
    events: ['birthdays', 'weddings', 'annaprashan'],
  },
  {
    src: '/img/web/gallery/25.jpg',
    title: 'Balloon Stage for Little Ones',
    description:
      'A cheerful balloon arch and sofa inside the hall, styled for birthdays and annaprashans.',
    events: ['birthdays', 'annaprashan'],
  },
  {
    src: '/img/web/gallery/19.jpg',
    title: 'Exquisite Ceiling Details',
    description:
      "A close-up of our modern dropped ceiling, integrating advanced soundproofing and dimmable LED systems to control the hall's ambiance.",
    events: ['birthdays', 'corporate'],
  },
  {
    src: '/img/web/gallery/6.jpg',
    title: 'Premium Indoor Ambiance',
    description:
      "Another stunning look inside the banquet hall, highlighting versatile seating arrangements and customizable mood lighting to match your event's theme.",
    events: ['corporate', 'weddings'],
  },
  {
    src: '/img/web/gallery/5.jpg',
    title: 'Majestic Banquet Hall View',
    description:
      'A grand perspective of our indoor hall, showcasing expansive interiors, high ceilings, and premium lighting options designed for large gatherings.',
    events: ['corporate', 'weddings'],
  },
  {
    src: '/img/web/gallery/4.jpg',
    title: 'Sprawling Open-Air Lawn',
    description:
      'Step outdoors into our lush green garden area, perfect for scenic wedding mandaps, vibrant buffet tables, live food stalls, and evening stardust socializing.',
  },
  {
    src: '/img/web/gallery/12.jpg',
    title: 'Family-Friendly Open Lawn',
    description:
      'A lively view of our seamless, age-friendly ground floor lawn where guests mingle, kids play safely, and live food stalls keep the energy buzzing.',
  },
  {
    src: '/img/web/gallery/8.jpg',
    title: 'Lawn Live Kitchen Spaces',
    description:
      'Our open lawn features dedicated, spacious areas for live food counters and interactive stalls, blending outdoor fresh-air dining with exceptional catering.',
  },
  {
    src: '/img/web/gallery/3.jpg',
    title: 'Custom Food Stall Layouts',
    description:
      'Explore premium catering setups tailored to your taste. At Melabagan Banquet, hosts can customize their own food stall designs and thematic layouts.',
  },
  {
    src: '/img/web/gallery/26.jpg',
    title: 'Lawnside Seating',
    description:
      'Sofas along the lawn give guests a comfortable place to sit close to the celebration.',
  },
  {
    src: '/img/web/gallery/1.jpg',
    title: 'Grand Entrance Neon Sign',
    description:
      'A vibrant neon signboard welcoming you to Melabagan Banquet, setting a bright, celebratory, and modern tone right at our main entrance.',
    isWhole: true,
  },
];
