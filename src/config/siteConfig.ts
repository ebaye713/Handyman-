/**
 * ============================================================================
 * HANDYMAN MANCHESTER — SITE CONFIGURATION & EDITABLE PLACEHOLDERS
 * ============================================================================
 *
 * HOW TO UPDATE PLACEHOLDER CONTENT:
 * 1. PHOTOS: Replace the generated image paths below (`/src/assets/images/...`)
 *    with your own real project photographs placed inside `src/assets/images/`
 *    or hosted reliably on your domain. Keep descriptive `alt` text.
 * 2. PROJECTS GALLERY: Update `PLACEHOLDER_PROJECTS` with real completed jobs,
 *    areas, and captions.
 * 3. TESTIMONIALS: `PLACEHOLDER_TESTIMONIALS` contains clearly labelled sample
 *    quotes. Replace them with genuine customer reviews when available.
 * 4. SERVICE AREAS: Edit `PLACEHOLDER_SERVICE_AREAS` to match the exact
 *    Manchester neighbourhoods you cover.
 * 5. BUSINESS FACTS: Verified contact details live in `BUSINESS`. Update only
 *    if phone numbers, WhatsApp, or email ever change.
 * ============================================================================
 */

export const BUSINESS = {
  name: 'Handyman Manchester',
  phoneDisplay: '+44 161 531 0865',
  phoneHref: 'tel:+441615310865',
  mobileDisplay: '+44 7822 012 286',
  mobileHref: 'tel:+447822012286',
  whatsappNumber: '447822012286',
  whatsappUrl: 'https://wa.me/447822012286',
  whatsappPrefilledUrl:
    "https://wa.me/447822012286?text=Hello%2C%20I%27d%20like%20a%20quote%20for%20a%20job%20in%20Manchester.",
  email: 'info@handyman-manchester.com',
  emailHref: 'mailto:info@handyman-manchester.com',
  location: 'Manchester, United Kingdom',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why us', href: '#why-us' },
  { label: 'Work', href: '#work' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Quote', href: '#quote' },
] as const;

// PLACEHOLDER: replace with your own interior working photograph and matching foreground mask.
export const HERO_MEDIA = {
  backgroundSrc: '/src/assets/images/hero_working_interior.webp',
  backgroundFallbackSrc: '/src/assets/images/hero_working_interior_1797078679767.jpg',
  backgroundAlt:
    'Craftsmen working inside a dark charcoal Manchester workshop, adjusting brass cabinet hinges and hand-planing oak at a joiner bench',
  foregroundSrc: '/src/assets/images/hero_working_foreground.webp',
  foregroundFallbackSrc: '/src/assets/images/hero_working_foreground.png',
};

// PLACEHOLDER: replace with your own real craft detail photos.
export const HERO_CRAFT_TILES = [
  {
    title: 'Joinery & Shelves',
    headline: 'Measured shelves & neat alcove joinery.',
    description:
      'Level oak shelving, heavy mirror brackets, and clean timber work fitted square across Manchester homes.',
    src: '/src/assets/images/hero_tile_joinery.webp',
    alt: 'Brass spirit level and hand saw resting on newly fitted solid oak floating shelves',
  },
  {
    title: 'Doors & Painting',
    headline: 'Crisp doors, latches & tidy paintwork.',
    description:
      'Sticking doors planed cleanly, brass ironmongery aligned, and woodwork finished with spotless edges.',
    src: '/src/assets/images/hero_tile_doors.webp',
    alt: 'Freshly painted slate-navy panelled interior door with brushed brass handle',
  },
  {
    title: 'Tiling & Sealing',
    headline: 'Sharp tiling, grouting & clean silicone.',
    description:
      'Bathroom splashbacks, minor tap swaps, and fresh mould-free perimeter seals applied with care.',
    src: '/src/assets/images/hero_tile_tiling.webp',
    alt: 'Minimalist tiled bathroom wall with brushed brass tap and clean silicone seal',
  },
  {
    title: 'Garden & Fencing',
    headline: 'Tidy fencing, gates & outdoor repairs.',
    description:
      'Boundary slats, sturdy timber gate latches, and practical exterior maintenance built to last.',
    src: '/src/assets/images/hero_tile_fencing.webp',
    alt: 'Horizontal cedar slatted garden fencing and sandstone paving in a Manchester garden',
  },
] as const;

// PLACEHOLDER: replace with a real workshop or detail photograph.
export const WHY_US_IMAGE = {
  src: '/src/assets/images/craft_joinery_shelves_1797074163482.jpg',
  alt: 'Brass spirit level and hand saw resting on newly fitted solid oak floating shelves',
  caption: 'Measured joinery, clean edges, and tidy finishes.',
};

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | 'hammer'
    | 'package'
    | 'paintbrush'
    | 'layers'
    | 'doorOpen'
    | 'grid'
    | 'droplets'
    | 'fence'
    | 'sparkles'
    | 'wrench';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'general-repairs',
    number: '01',
    title: 'General repairs',
    description:
      'Everyday household fixes sorted properly, from loose hinges and skirting to sticking drawers and trim.',
    iconName: 'hammer',
  },
  {
    id: 'flat-pack-assembly',
    number: '02',
    title: 'Flat-pack assembly',
    description:
      'Careful assembly and wall anchoring for wardrobes, beds, desks, and modular storage units.',
    iconName: 'package',
  },
  {
    id: 'painting-decorating',
    number: '03',
    title: 'Painting and decorating',
    description:
      'Clean wall preparation, crisp cutting-in, and interior painting for rooms, hallways, and woodwork.',
    iconName: 'paintbrush',
  },
  {
    id: 'shelving-mounting',
    number: '04',
    title: 'Shelving and mounting',
    description:
      'Level shelving, heavy mirrors, curtain poles, blinds, and TV brackets secured to brick or stud walls.',
    iconName: 'layers',
  },
  {
    id: 'door-lock-fitting',
    number: '05',
    title: 'Door and lock fitting',
    description:
      'Interior door easing, planing, latch adjustments, replacement handles, and internal locks fitted cleanly.',
    iconName: 'doorOpen',
  },
  {
    id: 'tiling-grouting',
    number: '06',
    title: 'Tiling and grouting',
    description:
      'Small splashbacks, cracked tile replacements, and neat re-grouting for kitchens, hallways, and bathrooms.',
    iconName: 'grid',
  },
  {
    id: 'plumbing-odd-jobs',
    number: '07',
    title: 'Plumbing odd jobs',
    description:
      'Minor tap swaps, dripping trap washers, toilet seat fittings, and straightforward under-sink fixes.',
    iconName: 'droplets',
  },
  {
    id: 'garden-fencing',
    number: '08',
    title: 'Garden and fencing repairs',
    description:
      'Fence panel replacements, timber gate latches, shed repairs, and tidy exterior woodwork upkeep.',
    iconName: 'fence',
  },
  {
    id: 'silicone-sealing',
    number: '09',
    title: 'Silicone and sealing',
    description:
      'Stripping tired sealant and applying neat, clean silicone joints around baths, showers, and worktops.',
    iconName: 'sparkles',
  },
  {
    id: 'small-property-maintenance',
    number: '10',
    title: 'Small property maintenance',
    description:
      'Practical snagging lists and upkeep jobs for homeowners, tenants moving out, and local landlords.',
    iconName: 'wrench',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Clear communication',
    detail:
      'Straight answers from your first message through to finishing the job, with clear scheduling.',
  },
  {
    title: 'Tidy workmanship',
    detail:
      'Floors covered, dust kept down, and offcuts cleared away before we pack up for the day.',
  },
  {
    title: 'Straightforward quotes',
    detail:
      'Tell us what needs doing—even a quick list or photo—and we will give you a clear quote before starting.',
  },
  {
    title: 'Flexible scheduling',
    detail:
      'Single small repairs or a full snagging list bundled into one organised visit to suit your week.',
  },
  {
    title: 'One point of contact',
    detail:
      'Deal directly with the person planning and carrying out the work—no call centres or hand-offs.',
  },
] as const;

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
  // PLACEHOLDER: replace with real project process photos.
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export const HOW_IT_WORKS: ProcessStep[] = [
  {
    step: '01',
    title: 'Tell us the job',
    summary: 'Send a quick list by phone, WhatsApp, or the quote form.',
    detail:
      'Include your Manchester area and a brief note on what needs repairing, assembling, or fitting. Photos on WhatsApp are always helpful.',
    // PLACEHOLDER: replace with real project photo
    imageSrc: '/src/assets/images/craft_door_painting_1797074164394.jpg',
    imageAlt: 'Freshly painted slate-navy panelled interior door with brushed brass handle',
    imageCaption: 'Doors, hardware, and crisp interior finishes',
  },
  {
    step: '02',
    title: 'Get a quote',
    summary: 'We review the details and confirm a clear quote and slot.',
    detail:
      'If anything needs a closer look or measurement, we will ask a couple of quick questions so there are no surprises on the day.',
    // PLACEHOLDER: replace with real project photo
    imageSrc: '/src/assets/images/craft_bathroom_tiling_1797074165189.jpg',
    imageAlt: 'Newly tiled bathroom wall with brass tap and clean silicone sealing',
    imageCaption: 'Tiling, sealing, and minor bathroom fittings',
  },
  {
    step: '03',
    title: 'We get it done',
    summary: 'Calm, tidy work completed with care for your home.',
    detail:
      'We arrive prepared with the right tools and fixings, complete the work neatly, and leave the room ready to use.',
    // PLACEHOLDER: replace with real project photo
    imageSrc: '/src/assets/images/hero_after_interior_1797074163765.jpg',
    imageAlt: 'Finished Victorian terrace living room with fitted oak shelves and freshly painted walls',
    imageCaption: 'Ready-to-live-in rooms across Manchester',
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  area: string;
  caption: string;
  src: string;
  alt: string;
}

// PLACEHOLDER: replace with real completed Manchester projects and photographs.
export const PLACEHOLDER_PROJECTS: ProjectItem[] = [
  {
    id: 'alcove-shelving',
    title: 'Victorian Alcove Shelving & Refresh',
    category: 'Shelving & Decorating',
    area: 'Didsbury (Sample)',
    caption: 'Fitted alcove joinery, plaster touch-ups, and warm alabaster wall finish.',
    src: '/src/assets/images/hero_after_interior_1797074163765.jpg',
    alt: 'Finished Manchester Victorian living room with bespoke alcove oak shelving',
  },
  {
    id: 'floating-oak',
    title: 'Solid Oak Floating Shelves',
    category: 'Shelving & Mounting',
    area: 'Chorlton (Sample)',
    caption: 'Heavy-duty concealed brackets levelled into solid brick masonry.',
    src: '/src/assets/images/craft_joinery_shelves_1797074163482.jpg',
    alt: 'Close-up of spirit level and pull saw resting on fitted solid oak floating shelves',
  },
  {
    id: 'panel-door-hardware',
    title: 'Interior Door Painting & Brass Ironmongery',
    category: 'Doors & Painting',
    area: 'Sale (Sample)',
    caption: 'Eased sticking timber door, fresh satin finish, and brushed brass lever latch.',
    src: '/src/assets/images/craft_door_painting_1797074164394.jpg',
    alt: 'Freshly painted dark slate timber door with brushed brass handle and neat architrave',
  },
  {
    id: 'bathroom-tiling-seal',
    title: 'Bathroom Tiling, Tap Fit & Silicone Seal',
    category: 'Tiling & Sealing',
    area: 'Ancoats (Sample)',
    caption: 'Re-grouted porcelain wall tiles, replacement basin tap, and sharp perimeter seal.',
    src: '/src/assets/images/craft_bathroom_tiling_1797074165189.jpg',
    alt: 'Minimalist tiled bathroom wall with brushed brass tap and clean oak vanity',
  },
  {
    id: 'cedar-fencing',
    title: 'Slatted Garden Fence & Step Tidy',
    category: 'Garden & Fencing',
    area: 'Withington (Sample)',
    caption: 'Horizontal cedar boundary slats fitted square along a Victorian brick garden wall.',
    src: '/src/assets/images/craft_garden_fencing_1797074164922.jpg',
    alt: 'Horizontal cedar slatted garden fencing and sandstone paving in a Manchester garden',
  },
  {
    id: 'plaster-prep-restoration',
    title: 'Pre-Decorating Preparation & Making Good',
    category: 'General Repairs',
    area: 'Salford (Sample)',
    caption: 'Stripping loose finish, patching uneven plaster, and priming woodwork ready for paint.',
    src: '/src/assets/images/hero_before_interior_1797074163167.jpg',
    alt: 'Unrenovated Manchester living room prepared for plaster patching and redecoration',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  attribution: string;
  jobType: string;
}

// PLACEHOLDER: These are sample testimonials only. Replace with genuine customer reviews before publishing.
export const PLACEHOLDER_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      'Turned up when agreed, mounted four heavy shelves into awkward Victorian brickwork, and left the room spotless afterwards.',
    attribution: 'Customer, Didsbury',
    jobType: 'Shelving & general repairs (Sample review)',
  },
  {
    id: 'sample-2',
    quote:
      'Sorted a whole snagging list in one visit—two sticking internal doors, a dripping bathroom tap, and fresh silicone around the bath.',
    attribution: 'Homeowner, Chorlton',
    jobType: 'Doors, sealing & minor plumbing (Sample review)',
  },
  {
    id: 'sample-3',
    quote:
      'Clear communication from my first WhatsApp message with photos. Straightforward quote and very tidy paintwork in the hallway.',
    attribution: 'Resident, Altrincham',
    jobType: 'Painting & flat-pack assembly (Sample review)',
  },
];

// PLACEHOLDER: Edit this list to reflect the exact Manchester areas covered.
export const PLACEHOLDER_SERVICE_AREAS = [
  'Manchester City Centre',
  'Didsbury',
  'Chorlton',
  'Ancoats & New Islington',
  'Salford & Quays',
  'Withington',
  'Fallowfield',
  'Sale',
  'Altrincham',
  'Stretford',
  'Prestwich',
  'Stockport',
] as const;

export const FAQS = [
  {
    question: 'What types of jobs can you take on?',
    answer:
      'We handle everyday home repairs and improvements—shelving, flat-pack assembly, door easing and hardware, interior painting, small tiling and silicone jobs, minor tap or trap plumbing fixes, garden fencing repairs, and general snagging lists.',
  },
  {
    question: 'How do I get a quote?',
    answer:
      'Send a brief description using the quote form below, call us directly, or message us on WhatsApp. If you have several small jobs, feel free to list them together so we can quote for one combined visit.',
  },
  {
    question: 'Can I send photos of the job on WhatsApp?',
    answer:
      'Yes. Sending two or three clear photos—one close-up and one wider shot showing the wall or area around it—helps us understand the fixings or materials needed before we quote.',
  },
  {
    question: 'Which areas of Manchester do you cover?',
    answer:
      'We are based in Manchester and cover neighbourhoods across the city and surrounding suburbs. If you are unsure whether your postcode is within our usual patch, please give us a quick call or message to confirm.',
  },
  {
    question: 'Do I need to supply the materials and fixings?',
    answer:
      'We carry standard wall plugs, screws, sealants, and everyday hardware. For specific items like paint shades, tiles, taps, or flat-pack furniture, you can either have them ready on site or ask us to discuss options when quoting.',
  },
  {
    question: 'How do I book a slot once I have a quote?',
    answer:
      'Once you are happy with the quote, simply reply by email, WhatsApp, or phone and we will arrange a convenient date and arrival window.',
  },
] as const;

export const TIMING_OPTIONS = [
  'Flexible / whenever convenient',
  'Weekday mornings',
  'Weekday afternoons',
  'This week if possible',
  'Next couple of weeks',
] as const;
