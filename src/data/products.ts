export type CollectionKey = 'french-tips' | 'chrome-dreams' | 'minimal-chic' | 'best-sellers';
export type NailShape = 'almond' | 'coffin' | 'square' | 'stiletto';
export type NailLength = 'Short' | 'Medium' | 'Long';

export type StudioFinish =
  | 'classic-french'
  | 'pearl-aura'
  | 'lilac-haze'
  | 'rose-gold-stiletto'
  | 'nude-minimal'
  | 'black-velvet'
  | 'glazed-donut';

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  fullDescription: string;
  shape: NailShape;
  length: NailLength;
  collections: CollectionKey[];
  primaryCollectionLabel: string;
  finish: string;
  isBestSeller?: boolean;
  /** Either a generated editorial photograph path or null for a custom studio flat-lay illustration */
  image: string | null;
  /** Custom studio flat-lay finish key when image is null (or used as fallback if photo fails to load) */
  studioFinish?: StudioFinish;
  imageAlt: string;
  swatchHex: string;
  objectPosition?: string;
}

export interface CollectionMeta {
  key: CollectionKey;
  title: string;
  subtitle: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  count: number;
}

export interface CareGuideArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  steps: { heading: string; body: string }[];
  proTip: string;
}

export interface NailSizeRow {
  size: 'XS' | 'S' | 'M' | 'L';
  label: string;
  fitNote: string;
  thumb: number;
  index: number;
  middle: number;
  ring: number;
  pinky: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  productName: string;
  title: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/real_lilac_haze_1797714139231.jpg',
  alt: 'Candid morning window photograph of hands wearing sheer lavender-lilac coffin nails gently holding a soft cream knit sweater against a pale stone-grey wall',
};

export const COLLECTIONS: CollectionMeta[] = [
  {
    key: 'french-tips',
    title: 'French Tips',
    subtitle: 'Crisp smile lines and ultra-sheer neutral bases.',
    linkLabel: 'Explore French Tips collection',
    image: '/src/assets/images/real_classic_french_1797714136606.jpg',
    imageAlt: 'Natural hands resting on rumpled cream linen bedsheets wearing short square classic French tip nails',
    objectPosition: 'center 52%',
    count: 3,
  },
  {
    key: 'chrome-dreams',
    title: 'Chrome Dreams',
    subtitle: 'Soft pearl glazes, sheer sheen, and velvet shimmer.',
    linkLabel: 'Explore Chrome Dreams collection',
    image: '/src/assets/images/hero_nail_editorial_1797713590949.jpg',
    imageAlt: 'Manicured hands resting on brushed silver and cream silk wearing soft pearl champagne almond nails',
    objectPosition: 'center 50%',
    count: 5,
  },
  {
    key: 'minimal-chic',
    title: 'Minimal Chic',
    subtitle: 'Clean builder-gel silhouettes tailored for everyday wear.',
    linkLabel: 'Explore Minimal Chic collection',
    image: '/src/assets/images/real_nude_minimal_1797714140268.jpg',
    imageAlt: 'Hands cradling a warm matte grey ceramic tea cup wearing sheer milky-nude short almond nails',
    objectPosition: 'center 50%',
    count: 4,
  },
  {
    key: 'best-sellers',
    title: 'Best Sellers',
    subtitle: 'Our most-reordered finishes across the USA.',
    linkLabel: 'Shop all Best Sellers nail sets',
    image: '/src/assets/images/real_lilac_haze_1797714139231.jpg',
    imageAlt: 'Close-up of sheer misty lavender coffin nails framed against a soft cream knit cuff',
    objectPosition: 'center 46%',
    count: 6,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'pink-champagne-chrome',
    name: 'Pink Champagne Chrome',
    price: 24,
    rating: 4.9,
    reviewCount: 148,
    shortDescription: 'Mirror-buffed rose champagne powder over a luminous sheer pink base.',
    fullDescription:
      'Hand-finished with ultra-fine pearl pigment for a liquid mirror reflection that shifts from soft blush to warm champagne in daylight. Built with flexible salon-grade gel-acrylic tips for comfortable two-week wear.',
    shape: 'almond',
    length: 'Medium',
    collections: ['chrome-dreams', 'best-sellers'],
    primaryCollectionLabel: 'Chrome Dreams',
    finish: 'Mirror Chrome',
    isBestSeller: true,
    image: '/src/assets/images/nail_pink_chrome_1797713591485.jpg',
    studioFinish: 'pearl-aura',
    imageAlt: 'Pink Champagne Chrome medium almond press-on nails poised over travertine stone with a pink silk reflection',
    swatchHex: '#E8B8C8',
    objectPosition: 'center 48%',
  },
  {
    id: 'morning-linen-micro-french',
    name: 'Morning Linen Micro-French',
    price: 22,
    rating: 4.9,
    reviewCount: 112,
    shortDescription: 'Ultra-thin milky ivory tips painted over a translucent warm cream base.',
    fullDescription:
      'Our cleanest take on the classic manicure. A razor-fine micro-French line elongates the nail bed effortlessly—polished enough for bridal weekends, subtle enough for coffee runs and studio days.',
    shape: 'almond',
    length: 'Short',
    collections: ['french-tips', 'minimal-chic', 'best-sellers'],
    primaryCollectionLabel: 'French Tips',
    finish: 'Glossy Sheer',
    isBestSeller: true,
    image: '/src/assets/images/nail_micro_french_1797713592716.jpg',
    studioFinish: 'classic-french',
    imageAlt: 'Morning Linen Micro-French short almond nails styled next to a silver espresso saucer on linen fabric',
    swatchHex: '#F3EAE0',
    objectPosition: 'center 52%',
  },
  {
    id: 'cocoa-luxe-mocha',
    name: 'Cocoa Luxe Mocha',
    price: 26,
    rating: 4.8,
    reviewCount: 96,
    shortDescription: 'High-gloss espresso and warm latte gradient tones in sculpted coffin.',
    fullDescription:
      'Rich chocolate tones curated in an alternating tonal palette that flatters every skin undertone. Sealed with a chip-resistant hard gel topcoat that keeps its glass-like shine through typing and washing.',
    shape: 'coffin',
    length: 'Medium',
    collections: ['minimal-chic', 'best-sellers'],
    primaryCollectionLabel: 'Minimal Chic',
    finish: 'High-Gloss Gel',
    isBestSeller: true,
    image: '/src/assets/images/nail_cocoa_luxe_1797713593563.jpg',
    studioFinish: 'black-velvet',
    imageAlt: 'Cocoa Luxe Mocha medium coffin nails in espresso and milk-chocolate gel tones on a reflective silver tray',
    swatchHex: '#4A2C20',
    objectPosition: 'center 55%',
  },
  {
    id: 'cherry-glaze',
    name: 'Cherry Glaze',
    price: 23,
    rating: 4.9,
    reviewCount: 134,
    shortDescription: 'Juicy translucent black-cherry jelly layered for depth and wet shine.',
    fullDescription:
      'Inspired by glass-skin gloss, Cherry Glaze delivers a deep ruby-wine finish that catches overhead light like freshly cured salon gel. A bold signature set that pairs effortlessly with silver jewelry.',
    shape: 'almond',
    length: 'Medium',
    collections: ['minimal-chic', 'best-sellers'],
    primaryCollectionLabel: 'Minimal Chic',
    finish: 'Jelly Gloss',
    isBestSeller: true,
    image: '/src/assets/images/nail_cherry_glaze_1797713593411.jpg',
    studioFinish: 'pearl-aura',
    imageAlt: 'Cherry Glaze deep red jelly almond press-on nails displaying sharp studio specular highlights on brushed metal',
    swatchHex: '#7A0E1F',
    objectPosition: 'center 48%',
  },
  {
    id: 'cat-eye-galaxy',
    name: 'Cat Eye Galaxy',
    price: 28,
    rating: 5.0,
    reviewCount: 89,
    shortDescription: 'Magnetic lilac and stardust silver velvet sheen that moves with the light.',
    fullDescription:
      'Each tip is magnetized by hand to lock a glowing diagonal light band across shimmering lilac and icy silver pigments. Hypnotic in dim dinner lighting and soft-focus iridescent outdoors.',
    shape: 'almond',
    length: 'Medium',
    collections: ['chrome-dreams', 'best-sellers'],
    primaryCollectionLabel: 'Chrome Dreams',
    finish: 'Magnetic Cat Eye',
    isBestSeller: true,
    image: '/src/assets/images/nail_lilac_cateye_1797713593865.jpg',
    studioFinish: 'lilac-haze',
    imageAlt: 'Cat Eye Galaxy magnetic lilac and silver almond press-on nails catching diagonal light over cream silk',
    swatchHex: '#B28DFF',
    objectPosition: 'center 45%',
  },
  {
    id: 'classic-french-tip',
    name: 'Classic French Tip',
    price: 20,
    rating: 4.8,
    reviewCount: 204,
    shortDescription: 'Timeless bright ivory French arc over a healthy sheer blush base.',
    fullDescription:
      'The iconic square French engineered with balanced tip proportions so it never looks bulky or dated. Waterproof, reusable up to three wears, and tailored for crisp everyday confidence.',
    shape: 'square',
    length: 'Short',
    collections: ['french-tips'],
    primaryCollectionLabel: 'French Tips',
    finish: 'Classic Gloss',
    image: '/src/assets/images/real_classic_french_1797714136606.jpg',
    studioFinish: 'classic-french',
    imageAlt: 'Candid morning photo of Classic French Tip short square nails with sheer blush bases and thin ivory tips resting on cream linen',
    swatchHex: '#EDE6EB',
    objectPosition: 'center 55%',
  },
  {
    id: 'pearl-aura',
    name: 'Pearl Aura',
    price: 27,
    rating: 4.9,
    reviewCount: 74,
    shortDescription: 'Soft pearl blush aura veiled under a delicate luminous glaze.',
    fullDescription:
      'Soft-focus color diffusion radiates gently from the center of every almond nail, then gets dusted in luminous oyster pearl shimmer. Dreamy, romantic, and flattering in soft daylight.',
    shape: 'almond',
    length: 'Medium',
    collections: ['chrome-dreams'],
    primaryCollectionLabel: 'Chrome Dreams',
    finish: 'Aura Pearl Chrome',
    image: '/src/assets/images/hero_nail_editorial_1797713590949.jpg',
    studioFinish: 'pearl-aura',
    imageAlt: 'Editorial photograph of Pearl Aura medium almond press-on nails resting across brushed silver and warm cream silk',
    swatchHex: '#BFAEE0',
    objectPosition: 'center 52%',
  },
  {
    id: 'lilac-haze',
    name: 'Lilac Haze',
    price: 24,
    rating: 4.7,
    reviewCount: 63,
    shortDescription: 'Sheer wisteria lilac layered beneath a dreamy glossy lavender glaze.',
    fullDescription:
      'Cool pastel lilac dialed to the exact airy shade that pops against cream knits and soft grey denim. Lightweight curved cuticle edges sit flush for a seamless natural-nail look.',
    shape: 'coffin',
    length: 'Medium',
    collections: ['chrome-dreams', 'minimal-chic'],
    primaryCollectionLabel: 'Chrome Dreams',
    finish: 'Glazed Pastel',
    image: '/src/assets/images/real_lilac_haze_1797714139231.jpg',
    studioFinish: 'lilac-haze',
    imageAlt: 'Dreamy 35mm close-up of Lilac Haze sheer lavender medium coffin nails holding a soft cream knit sweater sleeve',
    swatchHex: '#BFAEE0',
    objectPosition: 'center 46%',
  },
  {
    id: 'rose-gold-stiletto',
    name: 'Rose Gold Stiletto',
    price: 30,
    rating: 4.9,
    reviewCount: 58,
    shortDescription: 'Soft satin mauve-champagne metallic sheen sculpted into sleek tips.',
    fullDescription:
      'Made for dinners, soft evening light, and quiet statement moments. Reinforced acrylic-blend apex strength keeps the tapered silhouette sturdy without feeling heavy on your fingertips.',
    shape: 'stiletto',
    length: 'Long',
    collections: ['chrome-dreams'],
    primaryCollectionLabel: 'Chrome Dreams',
    finish: 'Soft Satin Metallic',
    image: '/src/assets/images/real_rose_gold_stiletto_1797714138874.jpg',
    studioFinish: 'rose-gold-stiletto',
    imageAlt: 'Natural window-lit photo of Rose Gold Stiletto nails with muted mauve-champagne metallic sheen beside a grey ceramic dish',
    swatchHex: '#C5A6B4',
    objectPosition: 'center 52%',
  },
  {
    id: 'nude-minimal-almond',
    name: 'Nude Minimal Almond',
    price: 21,
    rating: 4.8,
    reviewCount: 167,
    shortDescription: 'Warm translucent milky builder-gel look for effortless clean beauty.',
    fullDescription:
      'Your go-to "my nails but better" manicure in five minutes flat. Semi-sheer milky neutral pigment blurs nail ridges cleanly while maintaining an airy, natural translucency at the free edge.',
    shape: 'almond',
    length: 'Short',
    collections: ['minimal-chic', 'french-tips'],
    primaryCollectionLabel: 'Minimal Chic',
    finish: 'Natural Builder Gloss',
    image: '/src/assets/images/real_nude_minimal_1797714140268.jpg',
    studioFinish: 'nude-minimal',
    imageAlt: 'Candid morning film photograph of Nude Minimal Almond short sheer nails cradling a warm grey ceramic tea cup',
    swatchHex: '#DED3CE',
    objectPosition: 'center 55%',
  },
  {
    id: 'black-velvet-coffin',
    name: 'Black Velvet Coffin',
    price: 29,
    rating: 4.9,
    reviewCount: 105,
    shortDescription: 'Deep plum-espresso black with a soft cashmere-velvet satin sheen.',
    fullDescription:
      'Elevated beyond flat black polish, our velvet formula scatters quiet plum-charcoal light along the tapered coffin walls. Softly moody, understated, and unforgettably chic.',
    shape: 'coffin',
    length: 'Long',
    collections: ['minimal-chic'],
    primaryCollectionLabel: 'Minimal Chic',
    finish: 'Soft Velvet Matte',
    image: '/src/assets/images/real_black_velvet_1797714139142.jpg',
    studioFinish: 'black-velvet',
    imageAlt: 'Overcast daylight photograph of Black Velvet Coffin nails in deep plum-black resting on warm grey cashmere fabric',
    swatchHex: '#2B2335',
    objectPosition: 'center 54%',
  },
  {
    id: 'glazed-donut-short-square',
    name: 'Glazed Donut Short Square',
    price: 22,
    rating: 4.9,
    reviewCount: 183,
    shortDescription: 'Sheer milky ivory dusted in soft pearl shimmer on practical short squares.',
    fullDescription:
      'All the luminous calm of a salon glazed manicure shaped to a keyboard-friendly short square. One of our most-reordered everyday staples across the country.',
    shape: 'square',
    length: 'Short',
    collections: ['chrome-dreams', 'best-sellers'],
    primaryCollectionLabel: 'Chrome Dreams',
    finish: 'Glazed Pearl',
    isBestSeller: true,
    image: '/src/assets/images/real_glazed_donut_1797714139963.jpg',
    studioFinish: 'glazed-donut',
    imageAlt: 'Dreamy 35mm film photo of Glazed Donut Short Square pearl ivory nails touching cream ribbed linen with soft lavender curtains',
    swatchHex: '#EEEBF3',
    objectPosition: 'center 58%',
  },
];

export const CARE_GUIDES: CareGuideArticle[] = [
  {
    id: 'apply-press-on-nails',
    title: 'How to apply press-on nails',
    category: 'Prep & Wear',
    readTime: '3 min read',
    summary: 'Follow our five-minute salon prep routine for a flush, gap-free bond that lasts up to 14 days.',
    image: '/src/assets/images/real_nude_minimal_1797714140268.jpg',
    imageAlt: 'Relaxed hands wearing natural sheer almond press-ons holding a warm ceramic cup',
    objectPosition: 'center 55%',
    steps: [
      { heading: '1. Push back cuticles & dry-prep', body: 'Soak-free prep lasts longest. Gently push back your cuticles with the birchwood stick so the nail sits cleanly at the base.' },
      { heading: '2. Buff & dehydrate thoroughly', body: 'Lightly remove surface shine with the soft buffer, then wipe every nail with the included alcohol pad to clear natural oils.' },
      { heading: '3. Angle & press for 30 seconds', body: 'Apply a pea-sized drop of glue or adhesive tab, place at a 45-degree angle tucked under the cuticle edge, and hold firmly for 30 seconds.' },
    ],
    proTip: 'Wait at least 2 hours before doing dishes or taking a hot shower so the bond cures completely.',
  },
  {
    id: 'remove-acrylics-safely',
    title: 'How to remove acrylics safely',
    category: 'Nail Health',
    readTime: '4 min read',
    summary: 'Skip the peeling and protect your natural nail beds with warm oil and gentle soaking techniques.',
    image: '/src/assets/images/real_black_velvet_1797714139142.jpg',
    imageAlt: 'Deep plum-black velvet manicured hands resting softly on warm grey cashmere',
    objectPosition: 'center 54%',
    steps: [
      { heading: '1. Trim length & break the topcoat seal', body: 'Clip down excess acrylic or long extensions, then gently file away the glossy surface layer to let remover penetrate evenly.' },
      { heading: '2. Warm oil + soapy water soak (press-ons)', body: 'For press-ons, soak fingertips in warm water mixed with mild soap and cuticle oil for 10 to 15 minutes until edges lift effortlessly.' },
      { heading: '3. Nourish immediately after', body: 'Never force a stubborn tip off. Once released, wash hands, buff lightly, and massage in rich jojoba oil and hand cream.' },
    ],
    proTip: 'Saving your press-on set for reuse? Skip acetone completely—it clouds the gloss and weakens the acrylic tip.',
  },
  {
    id: 'chrome-nails-care',
    title: 'Chrome nails care',
    category: 'Finish Guide',
    readTime: '3 min read',
    summary: 'Keep mirror chrome, pearl aura, and glazed finishes radiant without dulling or tip scuffing.',
    image: '/src/assets/images/real_rose_gold_stiletto_1797714138874.jpg',
    imageAlt: 'Satin mauve-champagne nails catching soft afternoon window light on travertine stone',
    objectPosition: 'center 50%',
    steps: [
      { heading: '1. Avoid harsh household solvents', body: 'Wear cotton-lined gloves when cleaning with bleach, bathroom sprays, or acetone polish remover—they can fog mirror chrome pigments.' },
      { heading: '2. Use your finger pads, not tips', body: 'Opening soda tabs or peeling stickers with the free edge puts extra stress on chrome topcoats. Let everyday tools do the prying.' },
      { heading: '3. Wipe with a soft microfiber cloth', body: 'Lotion and sunscreen film can temporarily mute shine. A quick dry swipe restores that crisp liquid-mirror reflection.' },
    ],
    proTip: 'For extra longevity on heavy-wear weeks, swipe a thin clear gel topcoat exclusively over the free edge and cure.',
  },
  {
    id: 'nail-sizing-tips',
    title: 'Nail sizing tips',
    category: 'Fit & Shape',
    readTime: '2 min read',
    summary: 'Measure accurately in millimeters so every tip hugs sidewall-to-sidewall with zero pinching.',
    image: '/src/assets/images/real_glazed_donut_1797714139963.jpg',
    imageAlt: 'Close-up of naturally fitted short square pearl ivory nails resting on ribbed cream linen',
    objectPosition: 'center 58%',
    steps: [
      { heading: '1. Measure at the widest curve', body: 'Press clear tape horizontally across your nail bed, mark both sidewalls with a fine-tip pen, lay flat, and measure in millimeters.' },
      { heading: '2. When in between, size up', body: 'If a tip sits right between two numbers, choose the larger size and gently file the sides inward—never force a narrow nail flat.' },
      { heading: '3. Match length to your lifestyle', body: 'Short square and short almond are easiest for typing and contact lenses; medium coffin and long stiletto shine for editorial moments.' },
    ],
    proTip: 'Every Aesthetic Alley kit includes 24 salon-graded tips in 12 sizes so you can always find a tailored fit without guessing.',
  },
];

export const NAIL_SIZE_CHART: NailSizeRow[] = [
  { size: 'XS', label: 'Extra Small', fitNote: 'Petite nail beds', thumb: 14, index: 11, middle: 12, ring: 11, pinky: 8 },
  { size: 'S', label: 'Small', fitNote: 'Slim to narrow beds', thumb: 15, index: 12, middle: 13, ring: 12, pinky: 9 },
  { size: 'M', label: 'Medium', fitNote: 'Most common US fit', thumb: 16, index: 13, middle: 14, ring: 13, pinky: 10 },
  { size: 'L', label: 'Large', fitNote: 'Wider or flatter beds', thumb: 18, index: 14, middle: 15, ring: 14, pinky: 11 },
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Maya Lin',
    location: 'Los Angeles, CA',
    rating: 5,
    date: 'Nov 2026',
    productName: 'Pink Champagne Chrome',
    title: 'Looks straight out of a West Hollywood salon',
    quote: 'My coworkers literally refused to believe these were press-ons. I got 11 days of glossy wear through Pilates and typing, and the chrome never scuffed once.',
  },
  {
    id: 'rev-2',
    author: 'Hannah Brooks',
    location: 'Austin, TX',
    rating: 5,
    date: 'Nov 2026',
    productName: 'Morning Linen Micro-French',
    title: 'The cleanest micro-French smile line ever',
    quote: 'Most store-bought French tips look thick and fake. These sit completely flush at the cuticle and look like fresh builder gel. Reordering a backup pair for wedding season.',
  },
  {
    id: 'rev-3',
    author: 'Camila Reyes',
    location: 'Miami, FL',
    rating: 5,
    date: 'Oct 2026',
    productName: 'Cat Eye Galaxy',
    title: 'Obsessed with the magnetic lilac shift',
    quote: 'Every time I move my hands under restaurant lights the silver velvet stripe catches fire. Took me maybe six minutes to apply while watching TikTok.',
  },
  {
    id: 'rev-4',
    author: 'Chloe Bennett',
    location: 'Chicago, IL',
    rating: 5,
    date: 'Oct 2026',
    productName: 'Glazed Donut Short Square',
    title: 'Finally a short square that stays chic',
    quote: 'I type all day as a product designer and cannot handle extra-long tips. These short squares give me the full glazed glow without getting in the way.',
  },
  {
    id: 'rev-5',
    author: 'Nadia Patel',
    location: 'New York, NY',
    rating: 4,
    date: 'Oct 2026',
    productName: 'Cocoa Luxe Mocha',
    title: 'Rich espresso shades, zero chipping',
    quote: 'The tonal mocha palette looks so expensive with gold rings. Removed easily with warm soapy oil after ten days and my real nails felt totally healthy underneath.',
  },
  {
    id: 'rev-6',
    author: 'Sierra Davis',
    location: 'Seattle, WA',
    rating: 5,
    date: 'Sep 2026',
    productName: 'Cherry Glaze',
    title: 'High-shine jelly red perfection',
    quote: 'I dropped my salon appointment because Cherry Glaze hits the exact translucent deep red I always ask for. Plus I can swap sets in minutes for weekend trips.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How long do The Aesthetic Alley press-on nails last?',
    answer:
      'With proper dry prep and nail glue, sets typically last 10 to 14 days. If you prefer weekend wear or easy swaps, use the included adhesive jelly tabs for a gentle 2- to 4-day hold.',
  },
  {
    id: 'faq-2',
    question: 'Are the nails reusable?',
    answer:
      'Yes. When removed gently with warm soapy water and oil instead of acetone, our salon-grade gel-acrylic tips retain their curvature and gloss and can be worn 2 to 3 times.',
  },
  {
    id: 'faq-3',
    question: 'What comes inside every nail kit?',
    answer:
      'Each box includes 24 handcrafted press-on tips across 12 inclusive sizes, 24 double-sided adhesive tabs, a travel-size nail glue, a dual-grit file and buffer, a birchwood cuticle stick, and two alcohol prep pads.',
  },
  {
    id: 'faq-4',
    question: 'How does US shipping work and when is it free?',
    answer:
      'Orders ship across all 50 US states within 1 to 2 business days. Standard shipping is $4.95 USD, and orders totaling $50 USD or more automatically qualify for free US shipping.',
  },
  {
    id: 'faq-5',
    question: 'Will press-on nails damage my natural nails?',
    answer:
      'Never when applied and removed correctly. Unlike harsh salon electric files, our prep only requires a light buffer. Soaking off with warm water and cuticle oil prevents peeling or thinning.',
  },
  {
    id: 'faq-6',
    question: 'Can I file or reshape the tips?',
    answer:
      'Yes, you can lightly refine the free edge with the included file. For chrome and French tip designs, file gently in one direction to preserve the sealed tip artwork.',
  },
];

export const FREE_SHIPPING_THRESHOLD = 50;
