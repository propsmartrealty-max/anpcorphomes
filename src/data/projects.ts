export type ProjectCategory = 'Ultra-Luxury' | 'Signature Residences' | 'Commercial';
export type CorridorName =
  | 'Baner'
  | 'Balewadi'
  | 'Wakad'
  | 'Tathawade'
  | 'Punawale'
  | 'Pimple Saudagar'
  | 'Pimple Nilakh';

export interface ProjectUnit {
  type: string;
  carpetArea: string;
  description: string;
  tag: string;
}

export interface ProjectSpecItem {
  category: string;
  detail: string;
}

export interface MasterLayoutZone {
  code: string;
  label: string;
  type: string;
}

export interface FloorPlanDetail {
  unitType: string;
  carpetArea: string;
  facing: string;
  rooms: { name: string; dimensions: string }[];
}

export interface Project {
  id: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  corridor: CorridorName;
  location: string;
  reraNumber: string;
  possession: string;
  carpetAreaRange: string;
  indicativePrice: string;
  lowPriceInr: number;
  highPriceInr: number;
  configurations: string[];
  configSummary: string;
  scale: string;
  elevation: string;
  openSpace?: string;
  status: string;
  heroImage: string;
  masterPlanImage?: string;
  elevationImage?: string;
  locationMapImage?: string;
  galleryImages: { url: string; caption: string }[];
  architecturalStyle:
    | 'twin-spire'
    | 'sky-deck'
    | 'travertine-fins'
    | 'podium-courtyard'
    | 'monolith-glass'
    | 'waterfront-step'
    | 'boutique-terrace'
    | 'commercial-atrium';
  palette: {
    skyTop: string;
    skyBottom: string;
    accent: string;
    glow: string;
  };
  narrative: string;
  highlights: string[];
  amenities: string[];
  specifications: ProjectSpecItem[];
  masterLayout: {
    towers: string;
    openGreens: string;
    zones: MasterLayoutZone[];
  };
  floorPlans: FloorPlanDetail[];
  connectivity: { place: string; time: string }[];
  units: ProjectUnit[];
  featured?: boolean;
}

export const ONGOING_PROJECTS: Project[] = [
  {
    id: 'anp-new-launch-wakad',
    slug: '/anp-new-launch-wakad/',
    seoTitle: 'ANP New Launch Wakad | 2, 3 & 4 BHK Homes Near Kasturi Chowk, Pune',
    seoDescription: 'Explore ANP New Launch in Wakad near Kasturi Chowk & Bhumkar Nagar: ~4.5 acres, ~35 storeys, 2 BHK (750–850 sq.ft.) & 3 BHK (1,075–1,200 sq.ft.) with EOI privileges.',
    name: 'ANP New Launch — Wakad',
    tagline: 'Priority Pre-Launch · 4.5 Acres of Elevated Living',
    category: 'Ultra-Luxury',
    corridor: 'Wakad',
    location: 'Near Kasturi Chowk / Bhumkar Nagar, Wakad, Pune',
    reraNumber: 'EOI Priority Phase (MahaRERA Awaited)',
    possession: 'New Launch · EOI Open',
    carpetAreaRange: '750 – 1,200+ sq. ft.',
    indicativePrice: '₹1.10 Cr – ₹1.89 Cr+',
    lowPriceInr: 11000000,
    highPriceInr: 18900000,
    configurations: ['2 BHK', '3 BHK', '4 BHK'],
    configSummary: '2, 3 & Select 4 BHK Sky Residences',
    scale: '~4.5 Acres Land Parcel',
    elevation: 'High-Rise ~35 Storeys',
    openSpace: 'Multi-Tier Podium & Rooftop',
    status: 'Priority New Launch',
    heroImage: '/images/projects/ultimus-hero.jpg',
    galleryImages: [
      { url: '/images/projects/ultimus-hero.jpg', caption: 'ANP New Launch Wakad — High-Rise Elevation Concept' },
      { url: '/images/projects/ultimus-overview.jpg', caption: 'Vehicle-Free Podium & Rooftop Lifestyle' },
      { url: '/images/projects/memento-club1.jpg', caption: 'Multi-Tier Clubhouse & Pool Deck' },
    ],
    architecturalStyle: 'sky-deck',
    palette: {
      skyTop: '#0E1219',
      skyBottom: '#2B2219',
      accent: '#C8A46B',
      glow: '#F2C98A',
    },
    narrative:
      'ANP Corp’s flagship Priority New Launch in Wakad spans an expansive ~4.5-acre land parcel near Kasturi Chowk & Bhumkar Nagar. Rising ~35 storeys with multi-tier podium and rooftop amenities, early Expression of Interest (EOI) privileges are now open for discerning 2 & 3 BHK homebuyers.',
    highlights: [
      'Priority EOI Open: ₹2 Lakhs (2 BHK) | ₹5 Lakhs (3 BHK) — ANP Landmarks LLP',
      'Expansive ~4.5-acre prime Wakad parcel near Kasturi Chowk',
      'Soaring ~35-storey towers with multi-tier clubhouse & rooftop amenities',
      'Indicative Launch Range: 2 BHK ₹1.10–1.25 Cr | 3 BHK ₹1.65–1.75 Cr+',
    ],
    amenities: [
      'Grand Multi-Tier Clubhouse',
      'Rooftop Sky Lounge & Observatory',
      'Temperature-Controlled Swimming Pool',
      'Multi-Sport Courts & Fitness Studio',
      'EV Charging Bays Across Parking',
      'Vehicle-Free Landscaped Podium',
    ],
    specifications: [
      { category: 'EOI Priority', detail: '₹2L for 2 BHK (750–850 sq.ft.) · ₹5L for 3 BHK (1,075–1,200 sq.ft.)' },
      { category: 'Structure', detail: 'High-rise ~35-storey earthquake-resistant monolithic RCC towers' },
      { category: 'Smart & EV Ready', detail: 'EV charging infrastructure, smart access & acoustic glazing' },
      { category: 'Connectivity', detail: 'Minutes from Kasturi Chowk, Bhumkar Chowk & Hinjewadi IT Park' },
    ],
    masterLayout: {
      towers: 'Multi-Tower ~35-Storey High-Rise',
      openGreens: '~4.5 Acres · Podium + Rooftop Greens',
      zones: [
        { code: '01', label: 'Kasturi Chowk Grand Arrival Boulevard', type: 'Arrival' },
        { code: '02', label: 'Multi-Tier Clubhouse & Infinity Pool Deck', type: 'Clubhouse' },
        { code: '03', label: 'Vehicle-Free Landscaped Podium & Sports', type: 'Leisure' },
        { code: '04', label: 'Rooftop Sky Lounge & Viewing Terrace', type: 'Sky Level' },
      ],
    },
    floorPlans: [
      {
        unitType: '2 BHK Priority',
        carpetArea: '750 – 850 sq. ft.',
        facing: 'East / West Vastu',
        rooms: [
          { name: 'Living & Dining Salon', dimensions: '11\'0" × 19\'6"' },
          { name: 'Kitchen + Dry Balcony', dimensions: '8\'6" × 12\'0"' },
          { name: 'Master Bedroom Suite', dimensions: '11\'0" × 13\'6"' },
          { name: 'Guest Bedroom', dimensions: '10\'0" × 12\'0"' },
        ],
      },
      {
        unitType: '3 BHK Signature',
        carpetArea: '1,075 – 1,200 sq. ft.',
        facing: 'Corner Dual Aspect',
        rooms: [
          { name: 'Grand Living & Dining', dimensions: '12\'6" × 22\'6"' },
          { name: 'Gourmet Kitchen + Utility', dimensions: '9\'0" × 13\'0"' },
          { name: 'Primary Master Suite', dimensions: '12\'0" × 14\'6"' },
          { name: 'Two Bedrooms + Sky Deck', dimensions: '10\'6" × 12\'6"' },
        ],
      },
      {
        unitType: '4 BHK Luxury (Select)',
        carpetArea: '1,650+ sq. ft.',
        facing: 'Panoramic Corner',
        rooms: [
          { name: 'Formal Living & Dining', dimensions: '14\'6" × 26\'0"' },
          { name: 'Chef’s Kitchen + Utility', dimensions: '10\'0" × 14\'0"' },
          { name: 'Master Suite', dimensions: '13\'0" × 16\'0"' },
          { name: 'Three En-Suite Bedrooms', dimensions: '11\'0" × 13\'6"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Kasturi Chowk / Bhumkar Nagar', time: '2 mins' },
      { place: 'Hinjewadi IT Park', time: '7 mins' },
      { place: 'Mumbai–Pune Expressway', time: '4 mins' },
      { place: 'Wakad Metro Station', time: '4 mins' },
    ],
    units: [
      {
        type: '2 BHK Priority (EOI ₹2L)',
        carpetArea: '750 – 850 sq. ft.',
        description: 'Indicative ₹1.10 Cr – ₹1.25 Cr+ · Early-bird unit selection',
        tag: 'EOI Open',
      },
      {
        type: '3 BHK Signature (EOI ₹5L)',
        carpetArea: '1,075 – 1,200 sq. ft.',
        description: 'Indicative ₹1.65 Cr – ₹1.75 Cr+ · Corner & podium views',
        tag: 'Priority Launch',
      },
      {
        type: '4 BHK Luxury (Select)',
        carpetArea: '1,650+ sq. ft.',
        description: 'Expansive sky residences starting upwards of ₹1.89 Cr+',
        tag: 'Limited Inventory',
      },
    ],
    featured: true,
  },
  {
    id: 'anp-privado',
    slug: '/anp-privado-baner/',
    seoTitle: 'ANP Privado Baner | 3, 4 & 5 BHK Luxury Residences on Pan Card Club Road',
    seoDescription: 'ANP Privado on Pan Card Club Road, Baner, Pune: 10+ acres, 80% open space, 50,000+ sq.ft. clubhouse, 3, 4 & 5 BHK sky residences (1,276–4,850 sq.ft.). MahaRERA PR1260002500840.',
    name: 'ANP Privado',
    tagline: 'Ten Acres of Unhurried Grandeur',
    category: 'Ultra-Luxury',
    corridor: 'Baner',
    location: 'Off Pan Card Club Road, Baner, Pune',
    reraNumber: 'PR1260002500840',
    possession: 'Sep 2031 – Jan 2032 (Phased)',
    carpetAreaRange: '1,276 – 4,850 sq. ft.',
    indicativePrice: '₹2.15 Cr – ₹8.50 Cr+',
    lowPriceInr: 21500000,
    highPriceInr: 85000000,
    configurations: ['3 BHK', '4 BHK', '5 BHK'],
    configSummary: '3, 4 & 5 BHK Sky Residences',
    scale: '10+ Acres Estate',
    elevation: 'G + 33 Storeys',
    openSpace: '80% Open Greens',
    status: 'Ongoing Flagship',
    heroImage: '/images/projects/privado-hero.jpg',
    masterPlanImage: '/images/plans/privado-master-plan.jpg',
    elevationImage: '/images/plans/privado-elevation.jpg',
    locationMapImage: '/images/plans/privado-location-map.jpg',
    galleryImages: [
      { url: '/images/projects/privado-hero.jpg', caption: 'ANP Privado — High-Rise Elevation' },
      { url: '/images/plans/privado-aerial.jpg', caption: '10-Acre Aerial Master View — Pan Card Club Road' },
      { url: '/images/plans/privado-pool.jpg', caption: 'Podium Infinity Pool & Lounge Deck' },
      { url: '/images/plans/privado-indoor-pool.jpg', caption: 'Temperature-Controlled Indoor Pool' },
      { url: '/images/plans/privado-theatre.jpg', caption: 'Private Luxe Cinema Theatre' },
      { url: '/images/projects/privado-overview.jpg', caption: 'Landscaped Podium & Arrival Court' },
    ],
    architecturalStyle: 'twin-spire',
    palette: {
      skyTop: '#0E1219',
      skyBottom: '#2B2219',
      accent: '#C8A46B',
      glow: '#F2C98A',
    },
    narrative:
      'Set along the coveted Pan Card Club Road in Baner, ANP Privado is an expansive 10+ acre sanctuary where 80% of the land is dedicated to sculpted landscapes, reflective water courts, and serene woodland promenades. Rising 33 storeys, each residence is engineered for cross-ventilation, panoramic Sahyadri views, and quiet privacy.',
    highlights: [
      '50,000+ sq. ft. bespoke residents-only clubhouse',
      '60+ curated wellness, sport, and social amenities',
      'Elevated Canopy Walk between Towers 5 & 7 & Drop-Off to Clubhouse Level',
      'Zero vehicular movement on the landscaped podium',
    ],
    amenities: [
      'Temperature-Controlled Infinity Pool',
      'Private Screening Lounge',
      'Executive Co-Working Atelier',
      'Ayurveda & Hydrotherapy Spa',
      'Championship Tennis & Squash Courts',
      'Elevated Sky Observatory Deck',
      'Miyawaki Forest & Canopy Walk',
      'Children’s Discovery & Splash Zone',
    ],
    specifications: [
      { category: 'Structure', detail: 'Earthquake-resistant RCC monolithic shear-wall construction' },
      { category: 'Flooring', detail: 'Imported Italian marble finish in living/dining; engineered wood in master suite' },
      { category: 'Windows & Facade', detail: 'Double-glazed acoustic UPVC/aluminium floor-to-ceiling sliders' },
      { category: 'Automation & Security', detail: 'Digital biometric main lock, video door phone & smart lighting provision' },
    ],
    masterLayout: {
      towers: '9 Meditative Towers (G+33 / G+34 Floors)',
      openGreens: '80% Open Vehicle-Free Podium',
      zones: [
        { code: '01', label: 'Grand Porte-Cochere & Tower A–B Lobby', type: 'Arrival' },
        { code: '02', label: '50,000+ Sq.Ft. Private Residents Clubhouse', type: 'Wellness' },
        { code: '03', label: 'Miyawaki Forest & Canopy Walkway', type: 'Biophilic' },
        { code: '04', label: 'Central Reflecting Water Court & Infinity Pool', type: 'Leisure' },
      ],
    },
    floorPlans: [
      {
        unitType: '3 BHK Sovereign',
        carpetArea: '1,276 – 1,489 sq. ft.',
        facing: 'East / West Vastu',
        rooms: [
          { name: 'Living & Dining Salon', dimensions: '13\'6" × 24\'0"' },
          { name: 'Gourmet Kitchen & Dry Yard', dimensions: '10\'0" × 14\'0"' },
          { name: 'Master Suite + Walk-in', dimensions: '13\'0" × 16\'0"' },
          { name: 'Guest & Junior Suites', dimensions: '11\'6" × 13\'6"' },
        ],
      },
      {
        unitType: '4 BHK Imperial',
        carpetArea: '1,855 – 3,000 sq. ft.',
        facing: 'Corner Dual Aspect',
        rooms: [
          { name: 'Grand Living & Formal Dining', dimensions: '15\'0" × 28\'0"' },
          { name: 'Chef’s Kitchen + Staff Suite', dimensions: '11\'0" × 15\'0"' },
          { name: 'Primary Master Suite', dimensions: '14\'0" × 18\'0"' },
          { name: 'Three En-Suite Bedrooms', dimensions: '12\'0" × 14\'6"' },
        ],
      },
      {
        unitType: '5 BHK Penthouse',
        carpetArea: '4,850 sq. ft.',
        facing: '360° Sky Panorama',
        rooms: [
          { name: 'Double-Height Living Pavilion', dimensions: '18\'0" × 32\'0"' },
          { name: 'Show Kitchen & Service Pantry', dimensions: '12\'0" × 16\'0"' },
          { name: 'Owner’s Private Wing', dimensions: '16\'0" × 20\'0"' },
          { name: 'Sky Terrace & Entertainment Lounge', dimensions: '14\'0" × 24\'0"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Baner High Street', time: '4 mins' },
      { place: 'Mumbai–Pune Expressway', time: '8 mins' },
      { place: 'Balewadi High Street', time: '7 mins' },
      { place: 'Hinjewadi IT Park', time: '14 mins' },
    ],
    units: [
      {
        type: '3 BHK Sovereign',
        carpetArea: '1,276 – 1,489 sq. ft.',
        description: 'Expansive living-dining spine with private wrap-around deck',
        tag: 'Corner Aspect',
      },
      {
        type: '4 BHK Imperial',
        carpetArea: '1,855 – 3,000 sq. ft.',
        description: 'Dual master suites with staff quarters & private elevator foyer',
        tag: 'Sky Level',
      },
      {
        type: '5 BHK Penthouse',
        carpetArea: '4,850 sq. ft.',
        description: 'Bespoke duplex volume with panoramic Sahyadri terrace',
        tag: 'Limited Edition',
      },
    ],
    featured: true,
  },
  {
    id: 'anp-universe',
    slug: '/anp-universe-balewadi/',
    seoTitle: 'ANP Universe Balewadi | 2, 3 & 4 BHK Luxury Flats & Simplex in Pune',
    seoDescription: 'ANP Universe near Balewadi High Street, Pune: 15-acre mixed development, 5 towers, 2.5-acre central podium, 2, 3 & 4 BHK homes (819–3,895 sq.ft.). MahaRERA P52100030318.',
    name: 'ANP Universe',
    tagline: 'Where the Skyline Meets the Infinity Edge',
    category: 'Ultra-Luxury',
    corridor: 'Balewadi',
    location: 'Balewadi High Street Belt, Pune',
    reraNumber: 'P52100030318',
    possession: 'December 2026',
    carpetAreaRange: '819 – 3,895 sq. ft.',
    indicativePrice: '₹1.91 Cr – ₹5.80 Cr+',
    lowPriceInr: 19100000,
    highPriceInr: 58000000,
    configurations: ['2 BHK', '3 BHK', '4 BHK'],
    configSummary: '2, 3 & 4 BHK Luxury Homes',
    scale: '15 Acres Mixed Development',
    elevation: '5 Elite Sky Towers',
    openSpace: '2.5-Acre Central Podium',
    status: 'Nearing Possession',
    heroImage: '/images/projects/universe-hero.jpg',
    galleryImages: [
      { url: '/images/projects/universe-hero.jpg', caption: 'ANP Universe — Tower Facade' },
      { url: '/images/projects/universe-overview.jpg', caption: 'Balewadi High Street Enclave' },
      { url: '/images/projects/universe-club1.jpg', caption: 'Infinity Pool & Sunken Lounge' },
      { url: '/images/projects/universe-club2.jpg', caption: 'Clubhouse & Landscape Terrace' },
    ],
    architecturalStyle: 'sky-deck',
    palette: {
      skyTop: '#0B131E',
      skyBottom: '#1F2937',
      accent: '#D4B079',
      glow: '#9AD4F5',
    },
    narrative:
      'Anchored on the high street of Balewadi overlooking the Mula riverfront belt, ANP Universe spans 15 acres of mixed development with 5 elite residential towers and a lush 2.5-acre central podium oasis — pairing cosmopolitan energy with elevated resort tranquility.',
    highlights: [
      'Signature infinity-edge pool with sunken lounge bar',
      'Double-height grand arrival lobby with concierge',
      'Walking distance to Balewadi High Street dining & retail',
      'Acoustic-insulated glazing and smart home automation',
    ],
    amenities: [
      'Sky-Deck Infinity Pool',
      'Sunken Poolside Bar',
      'Rooftop Stargazing Pavilion',
      'Sculpted Zen & Reflexology Path',
      'Indoor Badminton & Fitness Studio',
      'EV Charging Bays',
    ],
    specifications: [
      { category: 'Flooring', detail: 'Large-format vitrified marble-look slabs across living & bedrooms' },
      { category: 'Kitchen', detail: 'Granite counter with stainless sink, exhaust & utility dry balcony' },
      { category: 'Bathrooms', detail: 'Designer sanitaryware with concealed diverters & solar heated water' },
      { category: 'Safety', detail: '24/7 CCTV surveillance, DG backup for lifts & common areas' },
    ],
    masterLayout: {
      towers: 'High-Rise Sky Towers',
      openGreens: 'Elevated Podium & Rooftop Deck',
      zones: [
        { code: '01', label: 'Double-Height Concierge Arrival Plaza', type: 'Arrival' },
        { code: '02', label: 'Sky-Deck Infinity Pool & Sunken Bar', type: 'Signature' },
        { code: '03', label: 'Zen Garden & Senior Citizen Promenade', type: 'Landscape' },
        { code: '04', label: 'Indoor Sports & Fitness Atelier', type: 'Club' },
      ],
    },
    floorPlans: [
      {
        unitType: '2 BHK Horizon',
        carpetArea: '819 – 912 sq. ft.',
        facing: 'East / North',
        rooms: [
          { name: 'Living & Dining Area', dimensions: '11\'6" × 20\'0"' },
          { name: 'Modular Kitchen + Utility', dimensions: '8\'6" × 12\'0"' },
          { name: 'Master Bedroom Suite', dimensions: '11\'0" × 13\'6"' },
          { name: 'Guest Bedroom', dimensions: '10\'6" × 12\'0"' },
        ],
      },
      {
        unitType: '3 BHK Celestial',
        carpetArea: '1,064 – 1,279 sq. ft.',
        facing: 'Corner Aspect',
        rooms: [
          { name: 'Grand Living & Dining', dimensions: '12\'6" × 22\'6"' },
          { name: 'Kitchen + Dry Balcony', dimensions: '9\'0" × 13\'0"' },
          { name: 'Master Suite', dimensions: '12\'0" × 14\'6"' },
          { name: 'Two Bedrooms + Decks', dimensions: '11\'0" × 12\'6"' },
        ],
      },
      {
        unitType: '4 BHK / Simplex',
        carpetArea: '1,714 – 3,895 sq. ft.',
        facing: '270° Skyline View',
        rooms: [
          { name: 'Panoramic Salon & Dining', dimensions: '15\'6" × 27\'0"' },
          { name: 'Chef’s Kitchen & Utility', dimensions: '10\'6" × 14\'0"' },
          { name: 'Primary Master Suite', dimensions: '13\'6" × 16\'6"' },
          { name: 'Three En-Suite Bedrooms', dimensions: '11\'6" × 14\'0"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Balewadi High Street', time: '2 mins' },
      { place: 'Baner Road', time: '5 mins' },
      { place: 'Hinjewadi Phase 1', time: '10 mins' },
      { place: 'University Circle', time: '16 mins' },
    ],
    units: [
      {
        type: '2 BHK Horizon',
        carpetArea: '819 – 912 sq. ft.',
        description: 'Efficient luxury plan with deep sit-out balcony',
        tag: 'Urban Luxe',
      },
      {
        type: '3 BHK Celestial',
        carpetArea: '1,064 – 1,279 sq. ft.',
        description: 'Generous entertaining salon with twin decks',
        tag: 'Signature',
      },
      {
        type: '4 BHK / Simplex',
        carpetArea: '1,714 – 3,895 sq. ft.',
        description: 'Panoramic 270-degree views over Balewadi skyline',
        tag: 'Sky Villa',
      },
    ],
  },
  {
    id: 'anp-autograph',
    slug: '/anp-autograph-punawale/',
    seoTitle: 'ANP Autograph Punawale | 2, 3 & 4 BHK Flats on Aundh-Ravet BRTS Road',
    seoDescription: 'ANP Autograph on Aundh-Ravet BRTS Road (Punawale–Tathawade), Pune: 2, 3 & 4 BHK residences (846–1,777 sq.ft.) with 45+ amenities. MahaRERA P52100051641.',
    name: 'ANP Autograph',
    tagline: 'Architectural Geometry Carved in Light',
    category: 'Signature Residences',
    corridor: 'Tathawade',
    location: 'Aundh–Ravet BRTS Road, Tathawade, Pune',
    reraNumber: 'P52100051641',
    possession: 'Under Construction',
    carpetAreaRange: '846 – 1,777 sq. ft.',
    indicativePrice: '₹95 L – ₹2.35 Cr+',
    lowPriceInr: 9500000,
    highPriceInr: 23500000,
    configurations: ['2 BHK', '3 BHK', '4 BHK'],
    configSummary: '2, 3 & 4 BHK Signature Homes',
    scale: 'Multi-Tower Boulevard',
    elevation: 'Contemporary High-Rise',
    openSpace: 'Central Courtyard',
    status: 'Ongoing',
    heroImage: '/images/projects/autograph-hero.jpg',
    galleryImages: [
      { url: '/images/projects/autograph-hero.jpg', caption: 'ANP Autograph — Boulevard Facade' },
      { url: '/images/projects/autograph-1.jpg', caption: 'Grand Arrival Porte-Cochere' },
      { url: '/images/projects/autograph-2.jpg', caption: 'Podium & Pergola Courtyards' },
      { url: '/images/projects/autograph-3.jpg', caption: 'Sky Deck & Leisure Lawns' },
    ],
    architecturalStyle: 'travertine-fins',
    palette: {
      skyTop: '#13100E',
      skyBottom: '#2E2318',
      accent: '#C8A46B',
      glow: '#FFE0A3',
    },
    narrative:
      'Commanding a prime frontage on the Aundh–Ravet BRTS corridor, ANP Autograph is defined by rhythmic travertine-inspired vertical fins, terraced sky gardens, and generous floor plates crafted for multi-generational comfort.',
    highlights: [
      'Direct frontage on Aundh–Ravet BRTS Corridor',
      '45+ lifestyle amenities across podium and rooftop levels',
      'Triple-height grand porte-cochere arrival',
      'Vastu-compliant orientations with abundant natural light',
    ],
    amenities: [
      'Designer Swimming Pool & Kids’ Splash Deck',
      'Multi-Purpose Banquet Lawn',
      'Library & Quiet Reading Salon',
      'Jogging & Cycling Boulevard',
      'Outdoor Amphitheatre',
      'Glamping & Pets’ Park',
    ],
    specifications: [
      { category: 'Structure', detail: 'Monolithic RCC frame engineered for seismic zone compliance' },
      { category: 'Doors & Windows', detail: 'Veneered laminated main door; powder-coated aluminium sliding windows' },
      { category: 'Electrical', detail: 'Concealed copper wiring with modular switches & AC points in all rooms' },
      { category: 'Sustainability', detail: 'Rainwater harvesting, STP water recycling & solar water heating' },
    ],
    masterLayout: {
      towers: 'Multi-Tower High-Rise Boulevard',
      openGreens: '45+ Podium & Sky Amenities',
      zones: [
        { code: '01', label: 'Aundh–Ravet BRTS Grand Boulevard Entry', type: 'Arrival' },
        { code: '02', label: 'Central Swimming Pool & Pergola Deck', type: 'Leisure' },
        { code: '03', label: 'Kids’ Adventure Park & Climbing Wall', type: 'Recreation' },
        { code: '04', label: 'Glamping Lawn & Amphitheatre', type: 'Social' },
      ],
    },
    floorPlans: [
      {
        unitType: '2 BHK Atelier',
        carpetArea: '846 sq. ft.',
        facing: 'East / West',
        rooms: [
          { name: 'Living & Dining Room', dimensions: '11\'0" × 19\'6"' },
          { name: 'Kitchen & Dry Balcony', dimensions: '8\'6" × 11\'6"' },
          { name: 'Master Bedroom', dimensions: '11\'0" × 13\'0"' },
          { name: 'Second Bedroom', dimensions: '10\'0" × 12\'0"' },
        ],
      },
      {
        unitType: '3 BHK Signature',
        carpetArea: '1,108 – 1,247 sq. ft.',
        facing: 'Corner Aspect',
        rooms: [
          { name: 'Expansive Living & Dining', dimensions: '12\'0" × 22\'0"' },
          { name: 'Kitchen + Utility', dimensions: '9\'0" × 12\'6"' },
          { name: 'Master Suite', dimensions: '11\'6" × 14\'0"' },
          { name: 'Two Bedrooms + Balcony', dimensions: '10\'6" × 12\'0"' },
        ],
      },
      {
        unitType: '4 BHK Crown',
        carpetArea: '1,777 sq. ft.',
        facing: 'Dual Terrace Corner',
        rooms: [
          { name: 'Grand Living & Dining', dimensions: '14\'0" × 25\'0"' },
          { name: 'Kitchen & Service Yard', dimensions: '10\'0" × 13\'6"' },
          { name: 'Primary Master Suite', dimensions: '13\'0" × 15\'6"' },
          { name: 'Three En-Suite Bedrooms', dimensions: '11\'0" × 13\'6"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Mumbai–Pune Expressway', time: '5 mins' },
      { place: 'Hinjewadi IT Park', time: '10 mins' },
      { place: 'Wakad Bhumkar Chowk', time: '6 mins' },
      { place: 'Aundh', time: '15 mins' },
    ],
    units: [
      {
        type: '2 BHK Atelier',
        carpetArea: '846 sq. ft.',
        description: 'Thoughtful proportions with zero wasted corridor',
        tag: 'Bestseller',
      },
      {
        type: '3 BHK / Signature',
        carpetArea: '1,108 – 1,247 sq. ft.',
        description: 'Expansive master suite & dedicated dining alcove',
        tag: 'Family Choice',
      },
      {
        type: '4 BHK Crown',
        carpetArea: '1,777 sq. ft.',
        description: 'Corner residence with dual terraces & study zone',
        tag: 'Limited',
      },
    ],
  },
  {
    id: 'anp-memento',
    slug: '/anp-memento-wakad/',
    seoTitle: 'ANP Memento Wakad | 2, 2.5, 3 & 3.5 BHK Flats Near Bhumkar Chowk',
    seoDescription: 'ANP Memento near Bhumkar Chowk, Wakad, Pune: 4 towers, G+3P+23 storeys, 1.25-acre podium, 2 to 3.5 BHK homes (749–1,201 sq.ft.). MahaRERA P52100026219.',
    name: 'ANP Memento',
    tagline: 'Crafted Moments at the Heart of Wakad',
    category: 'Signature Residences',
    corridor: 'Wakad',
    location: 'Near Bhumkar Chowk, Wakad, Pune',
    reraNumber: 'P52100026219',
    possession: 'Late 2026 (Nearing Completion)',
    carpetAreaRange: '749 – 1,201 sq. ft.',
    indicativePrice: '₹92 L – ₹1.68 Cr+',
    lowPriceInr: 9200000,
    highPriceInr: 16800000,
    configurations: ['2 BHK', '2.5 BHK', '3 BHK', '3.5 BHK'],
    configSummary: '2, 2.5, 3 & 3.5 BHK Residences',
    scale: '1.25 Acres Podium Bliss',
    elevation: '4 Towers · G+3P+23 Storeys',
    openSpace: 'Vehicle-Free Podium',
    status: 'Nearing Possession',
    heroImage: '/images/projects/memento-hero.jpg',
    galleryImages: [
      { url: '/images/projects/memento-hero.jpg', caption: 'ANP Memento — Towers & Podium' },
      { url: '/images/projects/memento-overview.jpg', caption: 'Bhumkar Chowk Arrival' },
      { url: '/images/projects/memento-club1.jpg', caption: 'Podium Lap Pool & Deck' },
      { url: '/images/projects/memento-club2.jpg', caption: 'Clubhouse Lounge & Fitness' },
    ],
    architecturalStyle: 'podium-courtyard',
    palette: {
      skyTop: '#0F1418',
      skyBottom: '#232C33',
      accent: '#C8A46B',
      glow: '#F7D08A',
    },
    narrative:
      'Steps from Bhumkar Chowk in Wakad, ANP Memento reimagines urban family living with flexible 2.5 and 3.5 BHK layouts — seamlessly accommodating private home offices, creative studios, and sunlit gathering spaces.',
    highlights: [
      'Versatile half-bedroom flex spaces for hybrid work',
      'Prime Bhumkar Chowk connectivity to Hinjewadi & Baner',
      'Elevated vehicle-free podium garden',
      'Dedicated co-working conservatory & creche',
    ],
    amenities: [
      'Podium Lap Pool',
      'Co-Working Conservatory',
      'Children’s Adventure Grove',
      'Cross-Fit & Yoga Lawn',
      'Indoor Games Lounge',
      'Barbecue & Pergola Deck',
    ],
    specifications: [
      { category: 'Flooring', detail: '800x800mm vitrified tiles in living/dining; anti-skid tiles in balconies' },
      { category: 'Kitchen', detail: 'Modular-ready granite platform with dado tiles & water purifier point' },
      { category: 'Doors', detail: 'Laminated flush doors with stainless-steel architectural hardware' },
      { category: 'Security', detail: 'Video door phone, intercom & gated RFID boom barriers' },
    ],
    masterLayout: {
      towers: '3 Harmonious High-Rise Wings',
      openGreens: 'Vehicle-Free Landscaped Podium',
      zones: [
        { code: '01', label: 'Bhumkar Chowk Security Gatehouse', type: 'Arrival' },
        { code: '02', label: 'Central Podium Lap Pool & Pergola', type: 'Leisure' },
        { code: '03', label: 'Co-Working Conservatory & Indoor Club', type: 'Work-Life' },
        { code: '04', label: 'Kids’ Adventure Grove & Yoga Lawn', type: 'Wellness' },
      ],
    },
    floorPlans: [
      {
        unitType: '2 BHK Classic',
        carpetArea: '749 – 805 sq. ft.',
        facing: 'East / North',
        rooms: [
          { name: 'Living & Dining', dimensions: '10\'6" × 18\'6"' },
          { name: 'Kitchen + Dry Area', dimensions: '8\'0" × 11\'0"' },
          { name: 'Master Bedroom', dimensions: '10\'6" × 13\'0"' },
          { name: 'Bedroom 2', dimensions: '10\'0" × 11\'6"' },
        ],
      },
      {
        unitType: '2.5 BHK Studio-Plus',
        carpetArea: '896 sq. ft.',
        facing: 'Garden Facing',
        rooms: [
          { name: 'Living & Dining', dimensions: '11\'0" × 19\'6"' },
          { name: 'Kitchen + Utility', dimensions: '8\'6" × 11\'6"' },
          { name: 'Master Suite', dimensions: '11\'0" × 13\'0"' },
          { name: 'Bedroom 2 + Study Alcove', dimensions: '10\'0" × 12\'0"' },
        ],
      },
      {
        unitType: '3 & 3.5 BHK Luxe',
        carpetArea: '1,068 – 1,201 sq. ft.',
        facing: 'Corner Aspect',
        rooms: [
          { name: 'Spacious Living & Dining', dimensions: '11\'6" × 21\'6"' },
          { name: 'Kitchen + Utility Veranda', dimensions: '9\'0" × 12\'6"' },
          { name: 'Master Suite', dimensions: '11\'6" × 14\'0"' },
          { name: '2 Bedrooms + Flex Studio', dimensions: '10\'6" × 12\'0"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Bhumkar Chowk', time: '2 mins' },
      { place: 'Hinjewadi Phase 1', time: '8 mins' },
      { place: 'Phoenix Marketcity Wakad', time: '5 mins' },
      { place: 'Baner', time: '10 mins' },
    ],
    units: [
      {
        type: '2 BHK Classic',
        carpetArea: '749 – 805 sq. ft.',
        description: 'Bright open-plan living with spacious balcony',
        tag: 'Smart Layout',
      },
      {
        type: '2.5 BHK Studio-Plus',
        carpetArea: '896 sq. ft.',
        description: 'Dedicated study alcove for remote professionals',
        tag: 'Hybrid Living',
      },
      {
        type: '3 & 3.5 BHK Luxe',
        carpetArea: '1,068 – 1,201 sq. ft.',
        description: 'Spacious family quarters with utility veranda',
        tag: 'Corner Suite',
      },
    ],
  },
  {
    id: 'anp-ultimus',
    slug: '/anp-ultimus-wakad/',
    seoTitle: 'ANP Ultimus Wakad | 2, 2.5, 3 & 3.5 BHK Smart Homes Near Wakad Metro',
    seoDescription: 'ANP Ultimus in Wakad, Pune: smart 2, 2.5, 3 & 3.5 BHK apartments (841–1,233 sq.ft.) minutes from Wakad Metro & Hinjewadi IT Park. MahaRERA P52100047835.',
    name: 'ANP Ultimus',
    tagline: 'Elevated Vertical Living in Wakad',
    category: 'Signature Residences',
    corridor: 'Wakad',
    location: 'Wakad, Pune West',
    reraNumber: 'P52100047835',
    possession: 'June 2027 (Phase 1)',
    carpetAreaRange: '841 – 1,233 sq. ft.',
    indicativePrice: '₹1.05 Cr – ₹1.75 Cr+',
    lowPriceInr: 10500000,
    highPriceInr: 17500000,
    configurations: ['2 BHK', '2.5 BHK', '3 BHK', '3.5 BHK'],
    configSummary: '2, 2.5, 3 & 3.5 BHK Smart Homes',
    scale: 'High-Rise Towers',
    elevation: 'Contemporary Glass & Stone',
    openSpace: 'Terrace & Podium Greens',
    status: 'Ongoing',
    heroImage: '/images/projects/ultimus-hero.jpg',
    galleryImages: [
      { url: '/images/projects/ultimus-hero.jpg', caption: 'ANP Ultimus — Architectural Elevation' },
      { url: '/images/projects/ultimus-overview.jpg', caption: 'Vehicle-Free Podium Landscape' },
      { url: '/images/projects/ultimus-club1.jpg', caption: 'Sunken Bar & Pool Deck' },
      { url: '/images/projects/ultimus-club2.jpg', caption: 'Rooftop Recreation & Cricket Zone' },
    ],
    architecturalStyle: 'monolith-glass',
    palette: {
      skyTop: '#0D1017',
      skyBottom: '#26202A',
      accent: '#D4B079',
      glow: '#E5B97F',
    },
    narrative:
      'Designed for Pune’s next-generation global professionals, ANP Ultimus blends clean architectural lines with intelligent space planning, rooftop leisure zones, and effortless access to the Mumbai–Pune Expressway and IT corridors.',
    highlights: [
      'Smart-home ready infrastructure & digital access',
      'Elevated rooftop recreation and fitness circuit',
      'Seamless access to top international schools & healthcare',
      'Superior natural light and cross-breeze engineering',
    ],
    amenities: [
      'Rooftop Sky Lounge',
      'Fully Equipped Gymnasium',
      'Multipurpose Sports Court',
      'Meditation & Mindfulness Deck',
      'Kids’ Learning & Play Zone',
      '24/7 Tiered Security',
    ],
    specifications: [
      { category: 'Smart Living', detail: 'Provision for app-controlled lighting, AC & smart door lock' },
      { category: 'Flooring', detail: 'Premium glazed vitrified flooring throughout living & bedrooms' },
      { category: 'Windows', detail: 'Three-track powder-coated aluminium windows with mosquito mesh' },
      { category: 'Power & Backup', detail: '100% DG backup for elevators, pumps & common lighting' },
    ],
    masterLayout: {
      towers: 'High-Rise Smart Residential Towers',
      openGreens: 'Podium + Rooftop Sky Circuit',
      zones: [
        { code: '01', label: 'Grand Arrival Lobby & Smart Access', type: 'Arrival' },
        { code: '02', label: 'Podium Pool & Sunken Lounge', type: 'Leisure' },
        { code: '03', label: 'Aroma Garden & Cascading Seating', type: 'Landscape' },
        { code: '04', label: 'Rooftop Sky Lounge & Fitness Circuit', type: 'Sky Level' },
      ],
    },
    floorPlans: [
      {
        unitType: '2 BHK Modern',
        carpetArea: '841 sq. ft.',
        facing: 'East / West',
        rooms: [
          { name: 'Living & Dining', dimensions: '11\'0" × 19\'0"' },
          { name: 'Kitchen + Utility', dimensions: '8\'6" × 11\'6"' },
          { name: 'Master Suite', dimensions: '11\'0" × 13\'0"' },
          { name: 'Bedroom 2', dimensions: '10\'0" × 12\'0"' },
        ],
      },
      {
        unitType: '2.5 BHK Flex',
        carpetArea: '960 sq. ft.',
        facing: 'Podium View',
        rooms: [
          { name: 'Living & Dining', dimensions: '11\'6" × 20\'0"' },
          { name: 'Kitchen + Dry Yard', dimensions: '8\'6" × 12\'0"' },
          { name: 'Master Suite', dimensions: '11\'6" × 13\'6"' },
          { name: 'Bedroom 2 + Home Office', dimensions: '10\'6" × 12\'0"' },
        ],
      },
      {
        unitType: '3 & 3.5 BHK Sovereign',
        carpetArea: '1,148 – 1,233 sq. ft.',
        facing: 'Corner Aspect',
        rooms: [
          { name: 'Grand Living & Dining', dimensions: '12\'0" × 22\'0"' },
          { name: 'Kitchen + Utility', dimensions: '9\'0" × 12\'6"' },
          { name: 'Master Suite', dimensions: '12\'0" × 14\'0"' },
          { name: '2 Bedrooms + Flex Room', dimensions: '10\'6" × 12\'6"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Mumbai–Pune Highway', time: '3 mins' },
      { place: 'Wakad Metro Station', time: '3 mins' },
      { place: 'Hinjewadi IT Park', time: '9 mins' },
      { place: 'Balewadi Stadium', time: '8 mins' },
    ],
    units: [
      {
        type: '2 BHK Modern',
        carpetArea: '841 sq. ft.',
        description: 'Crisp proportions with wide terrace balcony',
        tag: 'Contemporary',
      },
      {
        type: '2.5 BHK Flex',
        carpetArea: '960 sq. ft.',
        description: 'Extra room tailored for study or guest suite',
        tag: 'Popular',
      },
      {
        type: '3 & 3.5 BHK Sovereign',
        carpetArea: '1,148 – 1,233 sq. ft.',
        description: 'Expansive multi-zone family residence',
        tag: 'Top Tier',
      },
    ],
  },
  {
    id: 'anp-atlantis',
    slug: '/anp-atlantis-balewadi/',
    seoTitle: 'ANP Atlantis Balewadi | 2, 3 & 4 BHK Boutique Luxury Flats in Pune',
    seoDescription: 'ANP Atlantis in Balewadi near Jupiter Hospital, Pune: 2, 3 & 4 BHK boutique luxury homes (803–2,003 sq.ft.) with water-court podium. MahaRERA P52100024229.',
    name: 'ANP Atlantis',
    tagline: 'Fluid Forms & Serene Courtyard Living',
    category: 'Ultra-Luxury',
    corridor: 'Balewadi',
    location: 'Balewadi (Near Jupiter Hospital), Pune West',
    reraNumber: 'P52100024229',
    possession: 'Under Construction',
    carpetAreaRange: '803 – 2,003 sq. ft.',
    indicativePrice: '₹1.25 Cr – ₹3.40 Cr+',
    lowPriceInr: 12500000,
    highPriceInr: 34000000,
    configurations: ['2 BHK', '3 BHK', '4 BHK'],
    configSummary: '2, 3 & 4 BHK Boutique Residences',
    scale: 'Boutique High-Rise',
    elevation: 'Sculpted Terraces',
    openSpace: 'Water-Court Landscapes',
    status: 'Ongoing',
    heroImage: '/images/projects/atlantis-hero.jpg',
    galleryImages: [
      { url: '/images/projects/atlantis-hero.jpg', caption: 'ANP Atlantis — Sculpted Exterior' },
      { url: '/images/projects/atlantis-overview.jpg', caption: 'Balewadi Boutique Enclave' },
      { url: '/images/projects/atlantis-1.jpg', caption: 'Water-Court & Cabana Deck' },
      { url: '/images/projects/atlantis-2.jpg', caption: 'Arrival & Wellness Pavilion' },
    ],
    architecturalStyle: 'waterfront-step',
    palette: {
      skyTop: '#09151B',
      skyBottom: '#16303A',
      accent: '#C8A46B',
      glow: '#7CC6D8',
    },
    narrative:
      'Inspired by the tranquil cadence of water courts and stepped terraces, ANP Atlantis brings boutique low-density luxury to Balewadi — offering intimate community living just minutes from Pune’s premier lifestyle district.',
    highlights: [
      'Water-court inspired central landscaped plaza',
      'Low-density floor plates ensuring privacy',
      'Curated wellness spa and open-air amphitheatre',
      'Premium imported marble-finish living spaces',
    ],
    amenities: [
      'Reflecting Pool & Cabanas',
      'Wellness Spa & Sauna',
      'Sunken Amphitheatre',
      'Private Celebration Lounge',
      'Sculpted Jogging Trail',
      'Indoor Yoga Studio',
    ],
    specifications: [
      { category: 'Flooring', detail: 'Italian-inspired large-format marble vitrified slabs' },
      { category: 'Bathrooms', detail: 'Wall-hung EWC, glass shower enclosures & premium CP fittings' },
      { category: 'Balcony', detail: 'Toughened glass railings with laminated safety handrails' },
      { category: 'Elevators', detail: 'High-speed automatic passenger & stretcher lifts' },
    ],
    masterLayout: {
      towers: 'Low-Density Boutique Wings',
      openGreens: 'Stepped Water-Court Plaza',
      zones: [
        { code: '01', label: 'Boutique Concierge Drop-Off', type: 'Arrival' },
        { code: '02', label: 'Central Reflecting Pool & Cabanas', type: 'Water Court' },
        { code: '03', label: 'Sunken Amphitheatre & Yoga Studio', type: 'Wellness' },
        { code: '04', label: 'Private Celebration Lounge', type: 'Club' },
      ],
    },
    floorPlans: [
      {
        unitType: '2 BHK Cascade',
        carpetArea: '803 – 823 sq. ft.',
        facing: 'Courtyard Facing',
        rooms: [
          { name: 'Living & Dining', dimensions: '11\'0" × 19\'0"' },
          { name: 'Kitchen + Dry Balcony', dimensions: '8\'6" × 11\'6"' },
          { name: 'Master Suite', dimensions: '11\'0" × 13\'0"' },
          { name: 'Guest Bedroom', dimensions: '10\'0" × 12\'0"' },
        ],
      },
      {
        unitType: '3 BHK Oasis',
        carpetArea: '1,327 sq. ft.',
        facing: 'Water-Court Panorama',
        rooms: [
          { name: 'Grand Living & Dining', dimensions: '13\'0" × 23\'6"' },
          { name: 'Kitchen + Utility', dimensions: '9\'6" × 13\'0"' },
          { name: 'Master Suite', dimensions: '12\'6" × 15\'0"' },
          { name: 'Two Bedrooms + Decks', dimensions: '11\'0" × 13\'0"' },
        ],
      },
      {
        unitType: '4 BHK Penthouse',
        carpetArea: '2,003 sq. ft.',
        facing: 'Corner Sky Terrace',
        rooms: [
          { name: 'Formal Living & Dining', dimensions: '15\'0" × 26\'0"' },
          { name: 'Show Kitchen & Utility', dimensions: '10\'6" × 14\'0"' },
          { name: 'Primary Master Suite', dimensions: '13\'6" × 16\'0"' },
          { name: 'Three En-Suite Bedrooms', dimensions: '11\'6" × 13\'6"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Balewadi High Street', time: '4 mins' },
      { place: 'Jupiter Hospital Baner', time: '3 mins' },
      { place: 'Hinjewadi IT Park', time: '11 mins' },
      { place: 'Chandni Chowk', time: '15 mins' },
    ],
    units: [
      {
        type: '2 BHK Cascade',
        carpetArea: '803 – 823 sq. ft.',
        description: 'Serene courtyard-facing living quarters',
        tag: 'Boutique',
      },
      {
        type: '3 BHK Oasis',
        carpetArea: '1,327 sq. ft.',
        description: 'Expansive deck overlooking landscaped water courts',
        tag: 'Flagship',
      },
      {
        type: '4 BHK Penthouse',
        carpetArea: '2,003 sq. ft.',
        description: 'Grand corner residence with panoramic sky terrace',
        tag: 'Rare Edition',
      },
    ],
  },
  {
    id: 'anp-retreat',
    slug: '/anp-retreat-wakad/',
    seoTitle: 'ANP Retreat Wakad | Spacious 1 BHK Apartments Near Bhumkar Chowk',
    seoDescription: 'ANP Retreat near Bhumkar Chowk, Wakad, Pune: spacious 492 sq.ft. 1 BHK apartments with rooftop leisure terrace & high rental yield. MahaRERA P52100034557.',
    name: 'ANP Retreat',
    tagline: 'Compact Luxury, Thoughtfully Perfected',
    category: 'Signature Residences',
    corridor: 'Wakad',
    location: 'Near Bhumkar Chowk, Wakad, Pune',
    reraNumber: 'P52100034557',
    possession: 'Under Construction',
    carpetAreaRange: '492 sq. ft.',
    indicativePrice: '₹55 L – ₹65 L+',
    lowPriceInr: 5500000,
    highPriceInr: 6500000,
    configurations: ['1 BHK'],
    configSummary: 'Spacious 1 BHK Boutique Homes',
    scale: 'Boutique Urban Enclave',
    elevation: 'Refined Mid-Rise',
    openSpace: 'Terrace Sanctuary',
    status: 'Ongoing',
    heroImage: '/images/projects/retreat-hero.jpg',
    galleryImages: [
      { url: '/images/projects/retreat-hero.jpg', caption: 'ANP Retreat — Boutique Facade' },
      { url: '/images/projects/retreat-overview.jpg', caption: 'Wakad Urban Sanctuary' },
      { url: '/images/projects/retreat-club1.jpg', caption: 'Rooftop Leisure Terrace' },
      { url: '/images/projects/retreat-club2.jpg', caption: 'Fitness & Lounge Studio' },
    ],
    architecturalStyle: 'boutique-terrace',
    palette: {
      skyTop: '#121318',
      skyBottom: '#2A2521',
      accent: '#C8A46B',
      glow: '#F2C98A',
    },
    narrative:
      'A rare offering in Pune West: ANP Retreat elevates the 1 BHK residence into a generous, design-forward urban sanctuary — crafted for discerning young executives, minimalist connoisseurs, and high-yield investors.',
    highlights: [
      'Generously proportioned 492 sq. ft. 1 BHK layouts',
      'High rental yield potential near Hinjewadi & Wakad hubs',
      'Rooftop terrace lounge and landscaped leisure zones',
      'Signature ANP Corp build quality and finishes',
    ],
    amenities: [
      'Rooftop Leisure Terrace',
      'Fitness & Cardio Studio',
      'Landscaped Sit-Out Plaza',
      'High-Speed Elevators',
      '24/7 CCTV & Access Control',
      'Dedicated Covered Parking',
    ],
    specifications: [
      { category: 'Layout', detail: 'Zero-dead-space 1 BHK plan with attached sit-out balcony' },
      { category: 'Kitchen', detail: 'Granite countertop with stainless sink & loft provision' },
      { category: 'Finish', detail: 'Gypsum-finished internal walls with premium emulsion paint' },
      { category: 'Security', detail: 'Intercom, CCTV in lobby & perimeter access control' },
    ],
    masterLayout: {
      towers: 'Boutique Mid-Rise Tower',
      openGreens: 'Rooftop Sanctuary & Plaza',
      zones: [
        { code: '01', label: 'Bhumkar Chowk Approach & Lobby', type: 'Arrival' },
        { code: '02', label: 'Landscaped Sit-Out & Senior Plaza', type: 'Landscape' },
        { code: '03', label: 'Fitness & Cardio Studio', type: 'Wellness' },
        { code: '04', label: 'Rooftop Terrace Lounge', type: 'Sky Level' },
      ],
    },
    floorPlans: [
      {
        unitType: '1 BHK Sanctuary',
        carpetArea: '492 sq. ft.',
        facing: 'East / North',
        rooms: [
          { name: 'Living & Dining Room', dimensions: '10\'0" × 16\'0"' },
          { name: 'Kitchen + Dry Balcony', dimensions: '7\'6" × 10\'0"' },
          { name: 'Master Bedroom', dimensions: '10\'6" × 12\'0"' },
          { name: 'Sit-Out Balcony', dimensions: '4\'6" × 10\'0"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Bhumkar Chowk', time: '3 mins' },
      { place: 'Hinjewadi Phase 1', time: '8 mins' },
      { place: 'Symbiosis / Indira Institutes', time: '6 mins' },
      { place: 'Mumbai–Pune Expressway', time: '4 mins' },
    ],
    units: [
      {
        type: '1 BHK Sanctuary',
        carpetArea: '492 sq. ft.',
        description: 'Spacious bedroom, modular kitchen zone & sit-out balcony',
        tag: 'High Yield',
      },
    ],
  },
  {
    id: 'anp-bizsquare',
    slug: '/anp-bizsquare-wakad/',
    seoTitle: 'ANP Bizsquare Wakad | Grade-A Offices & High-Street Showrooms at Bhumkar Chowk',
    seoDescription: 'ANP Bizsquare at Bhumkar Chowk, Wakad, Pune: double-height showrooms & Grade-A office spaces (306–3,150 sq.ft.). MahaRERA P52100055995.',
    name: 'ANP Bizsquare',
    tagline: 'The New Commercial Crest of Wakad',
    category: 'Commercial',
    corridor: 'Wakad',
    location: 'Bhumkar Chowk, Wakad, Pune',
    reraNumber: 'P52100055995',
    possession: 'Nearing Possession',
    carpetAreaRange: '306 – 3,150 sq. ft.',
    indicativePrice: '₹65 L – ₹4.50 Cr+',
    lowPriceInr: 6500000,
    highPriceInr: 45000000,
    configurations: ['Showrooms', 'Offices'],
    configSummary: 'High-Street Showrooms & Grade-A Offices',
    scale: 'Landmark Commercial Hub',
    elevation: 'Double-Height Retail + Glass Tower',
    openSpace: 'Public Arrival Plaza',
    status: 'Nearing Possession',
    heroImage: '/images/projects/bizsquare-hero.jpg',
    galleryImages: [
      { url: '/images/projects/bizsquare-hero.jpg', caption: 'ANP Bizsquare — Corner Glass Elevation' },
      { url: '/images/projects/bizsquare-bnr.jpg', caption: 'High-Street Retail Promenade' },
      { url: '/images/projects/bizsquare-key2.jpg', caption: 'Corporate Atrium & Lobby' },
      { url: '/images/projects/bizsquare-key3.jpg', caption: 'Grade-A Office Floor Plates' },
    ],
    architecturalStyle: 'commercial-atrium',
    palette: {
      skyTop: '#0B0F17',
      skyBottom: '#1B2536',
      accent: '#C8A46B',
      glow: '#88C4FF',
    },
    narrative:
      'Strategically anchored at Bhumkar Chowk, ANP Bizsquare is a sculptural commercial destination featuring double-height luxury retail showrooms at street level and column-free Grade-A office suites above — engineered for high-visibility brands and thriving enterprises.',
    highlights: [
      'Unmatched corner visibility at Bhumkar Chowk, Wakad',
      'Double-height glass-fronted retail showrooms',
      'Flexible, column-free Grade-A office floor plates',
      'Ample multi-level visitor and executive parking',
    ],
    amenities: [
      'Grand Corporate Atrium',
      'High-Speed Destination Elevators',
      '100% DG Power Backup',
      'Conference & Boardroom Suites',
      'Landscaped Break-Out Terrace',
      '24/7 Enterprise Security',
    ],
    specifications: [
      { category: 'Facade', detail: 'Heat-reflective structural curtain glazing with bronze fins' },
      { category: 'Retail Height', detail: 'Double-height ground floor showrooms for flagship signage' },
      { category: 'Office Floor Plate', detail: 'Column-free flexible bays combinable up to 3,150+ sq. ft.' },
      { category: 'MEP', detail: 'Dedicated chiller/VRV ODU zones & fire-fighting sprinkler network' },
    ],
    masterLayout: {
      towers: 'Corner Commercial Glass Tower',
      openGreens: 'High-Street Arrival Plaza',
      zones: [
        { code: '01', label: 'Bhumkar Chowk High-Street Frontage', type: 'Retail' },
        { code: '02', label: 'Double-Height Showroom Promenade', type: 'Flagship' },
        { code: '03', label: 'Corporate Atrium & Destination Lifts', type: 'Enterprise' },
        { code: '04', label: 'Multi-Level Executive & Visitor Parking', type: 'Infra' },
      ],
    },
    floorPlans: [
      {
        unitType: 'Grade-A Office Suite',
        carpetArea: '306 – 1,171 sq. ft.',
        facing: 'Bhumkar Chowk Glass View',
        rooms: [
          { name: 'Column-Free Work Bay', dimensions: '18\'0" × 26\'0"' },
          { name: 'Executive Cabin Zone', dimensions: '10\'0" × 12\'0"' },
          { name: 'Pantry & Washroom Core', dimensions: '6\'0" × 8\'0"' },
          { name: 'VRV ODU Service Ledge', dimensions: '4\'0" × 8\'0"' },
        ],
      },
      {
        unitType: 'High-Street Showroom',
        carpetArea: 'Up to 3,150 sq. ft.',
        facing: 'Direct Plaza Frontage',
        rooms: [
          { name: 'Double-Height Retail Floor', dimensions: '28\'0" × 48\'0"' },
          { name: 'Mezzanine Display Deck', dimensions: '28\'0" × 22\'0"' },
          { name: 'Back-of-House Storage', dimensions: '10\'0" × 12\'0"' },
          { name: 'Dedicated Signage Fascia', dimensions: '28\'0" Wide' },
        ],
      },
    ],
    connectivity: [
      { place: 'Bhumkar Chowk Junction', time: '0 mins' },
      { place: 'Mumbai–Pune Expressway', time: '2 mins' },
      { place: 'Hinjewadi IT Park', time: '7 mins' },
      { place: 'Baner Commercial Hub', time: '9 mins' },
    ],
    units: [
      {
        type: 'Grade-A Office Suite',
        carpetArea: '306 – 1,171 sq. ft.',
        description: 'Scalable office suites with panoramic glass frontage',
        tag: 'Enterprise',
      },
      {
        type: 'High-Street Showroom',
        carpetArea: 'Up to 3,150 sq. ft.',
        description: 'Double-height glazing with direct arrival plaza frontage',
        tag: 'Prime Retail',
      },
    ],
  },
  {
    id: 'anp-landmark',
    slug: '/anp-landmark-wakad/',
    seoTitle: 'ANP Landmark Wakad | Retail Shops, Showrooms & Commercial Offices',
    seoDescription: 'ANP Landmark in Wakad, Pune: high-street retail shops, showrooms & commercial office suites (350–2,800 sq.ft.) near Bhumkar Chowk & Hinjewadi.',
    name: 'ANP Landmark',
    tagline: 'Thoughtfully Crafted Retail & Enterprise Hub',
    category: 'Commercial',
    corridor: 'Wakad',
    location: 'Wakad, Pune West',
    reraNumber: 'MahaRERA Registered',
    possession: 'Ongoing Commercial',
    carpetAreaRange: '350 – 2,800 sq. ft.',
    indicativePrice: '₹72 L – ₹3.90 Cr+',
    lowPriceInr: 7200000,
    highPriceInr: 39000000,
    configurations: ['Showrooms', 'Offices'],
    configSummary: 'Retail Shops, Showrooms & Office Spaces',
    scale: 'High-Street Commercial',
    elevation: 'Contemporary Glass & Stone',
    openSpace: 'Retail Arrival Forecourt',
    status: 'Ongoing Commercial',
    heroImage: '/images/projects/landmark-hero.jpg',
    galleryImages: [
      { url: '/images/projects/landmark-hero.jpg', caption: 'ANP Landmark — Wakad Commercial Facade' },
    ],
    architecturalStyle: 'commercial-atrium',
    palette: { skyTop: '#0B0F17', skyBottom: '#1B2536', accent: '#C8A46B', glow: '#88C4FF' },
    narrative:
      'ANP Landmark caters to your aspirations of commercial success with thoughtfully crafted office spaces, retail shops, and showrooms standing tall in Wakad — one of Pune’s fastest-growing business corridors.',
    highlights: [
      'Prime Wakad frontage with high daily footfall',
      'Flexible retail shops, showrooms & corporate suites',
      'Dedicated visitor parking & modern elevator lobby',
      'Seamless access to Bhumkar Chowk & Hinjewadi',
    ],
    amenities: [
      'Double-Height Retail Frontage',
      'Corporate Reception Lobby',
      '100% DG Power Backup',
      'High-Speed Passenger Elevators',
      'Ample Visitor Parking',
      '24/7 CCTV Security',
    ],
    specifications: [
      { category: 'Facade', detail: 'Toughened structural glazing with modern aluminium composite cladding' },
      { category: 'Retail', detail: 'High-visibility ground & first-floor retail bays' },
      { category: 'Offices', detail: 'Column-free layouts with attached pantry & washroom provisions' },
      { category: 'Safety', detail: 'Automated fire detection & sprinkler network' },
    ],
    masterLayout: {
      towers: 'Commercial & Retail Block',
      openGreens: 'Wide Pedestrian Forecourt',
      zones: [
        { code: '01', label: 'High-Street Retail Arcade', type: 'Retail' },
        { code: '02', label: 'Corporate Office Atrium', type: 'Enterprise' },
        { code: '03', label: 'Visitor Drop-Off & Parking', type: 'Infra' },
        { code: '04', label: 'Rooftop Terrace Lounge', type: 'Breakout' },
      ],
    },
    floorPlans: [
      {
        unitType: 'Retail Showroom',
        carpetArea: '650 – 2,800 sq. ft.',
        facing: 'Main Road Frontage',
        rooms: [
          { name: 'Display Floor Area', dimensions: '22\'0" × 38\'0"' },
          { name: 'Back Office / Storage', dimensions: '10\'0" × 12\'0"' },
          { name: 'Washroom Core', dimensions: '5\'0" × 7\'0"' },
          { name: 'Frontage Fascia', dimensions: '22\'0" Wide' },
        ],
      },
      {
        unitType: 'Office Suite',
        carpetArea: '350 – 1,200 sq. ft.',
        facing: 'Boulevard View',
        rooms: [
          { name: 'Open Workstation Bay', dimensions: '16\'0" × 24\'0"' },
          { name: 'Director Cabin', dimensions: '10\'0" × 12\'0"' },
          { name: 'Pantry & Restroom', dimensions: '6\'0" × 8\'0"' },
          { name: 'Reception Alcove', dimensions: '8\'0" × 10\'0"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Bhumkar Chowk', time: '3 mins' },
      { place: 'Hinjewadi IT Park', time: '7 mins' },
      { place: 'Mumbai–Pune Expressway', time: '4 mins' },
      { place: 'Baner', time: '9 mins' },
    ],
    units: [
      { type: 'Retail Showroom', carpetArea: '650 – 2,800 sq. ft.', description: 'High-visibility street-facing retail bays', tag: 'High Footfall' },
      { type: 'Office Suite', carpetArea: '350 – 1,200 sq. ft.', description: 'Modern workspaces for enterprises & startups', tag: 'Enterprise' },
    ],
  },
  {
    id: 'anp-universe-commercial',
    slug: '/anp-universe-commercial-balewadi/',
    seoTitle: 'ANP Universe Commercial Balewadi | Grade-A Business Park & Offices',
    seoDescription: 'ANP Universe Commercial Towers in Balewadi, Pune: Grade-A corporate offices (550–4,500 sq.ft.) in a 15-acre mixed-use hub near Balewadi High Street.',
    name: 'ANP Universe Commercial',
    tagline: 'Balewadi’s Premier Business Park',
    category: 'Commercial',
    corridor: 'Balewadi',
    location: 'Balewadi High Street Belt, Pune',
    reraNumber: 'MahaRERA Registered',
    possession: 'Ongoing Commercial',
    carpetAreaRange: '550 – 4,500 sq. ft.',
    indicativePrice: '₹1.15 Cr – ₹7.50 Cr+',
    lowPriceInr: 11500000,
    highPriceInr: 75000000,
    configurations: ['Offices', 'Showrooms'],
    configSummary: 'Grade-A Business Park & Showrooms',
    scale: '15-Acre Mixed-Use Hub',
    elevation: 'Landmark Business Towers',
    openSpace: 'Landscaped Business Plaza',
    status: 'Ongoing Commercial',
    heroImage: '/images/projects/universe-comm-hero.jpg',
    galleryImages: [
      { url: '/images/projects/universe-comm-hero.jpg', caption: 'ANP Universe Commercial Towers — Balewadi' },
    ],
    architecturalStyle: 'commercial-atrium',
    palette: { skyTop: '#0B131E', skyBottom: '#1F2937', accent: '#C8A46B', glow: '#9AD4F5' },
    narrative:
      'Strategically placed in Balewadi as part of the 15-acre mixed-use ANP Universe development, ANP Universe Commercial Towers offer world-class corporate facilities, exceptional visibility, and strong appreciation prospects.',
    highlights: [
      'Part of the 15-acre ANP Universe mixed-use ecosystem',
      'Walking distance to Balewadi High Street dining & retail',
      'Large scalable floor plates for IT & corporate HQs',
      'High-speed destination elevators & grand corporate lobby',
    ],
    amenities: [
      'Grand Business Atrium',
      'Executive Breakout Terraces',
      'High-Speed Elevators',
      '100% Power Backup',
      'EV Charging Bays',
      '24/7 Tiered Security',
    ],
    specifications: [
      { category: 'Glazing', detail: 'Energy-efficient double-glazed curtain wall system' },
      { category: 'Floor Plates', detail: 'Column-free flexible corporate bays' },
      { category: 'HVAC', detail: 'Dedicated VRV outdoor unit ledges & chilled-water readiness' },
      { category: 'Parking', detail: 'Multi-level basement & podium corporate parking' },
    ],
    masterLayout: {
      towers: 'Dedicated Commercial Towers',
      openGreens: 'Integrated 15-Acre Mixed-Use Plaza',
      zones: [
        { code: '01', label: 'Balewadi High Street Retail Edge', type: 'Retail' },
        { code: '02', label: 'Corporate Business Towers Lobby', type: 'Enterprise' },
        { code: '03', label: 'Landscaped Executive Courtyard', type: 'Breakout' },
        { code: '04', label: 'Multi-Level Corporate Parking', type: 'Infra' },
      ],
    },
    floorPlans: [
      {
        unitType: 'Corporate Office Bay',
        carpetArea: '550 – 4,500 sq. ft.',
        facing: 'Balewadi High Street View',
        rooms: [
          { name: 'Column-Free Workspace', dimensions: '24\'0" × 42\'0"' },
          { name: 'Conference Suite', dimensions: '12\'0" × 16\'0"' },
          { name: 'Executive Cabins', dimensions: '10\'0" × 14\'0"' },
          { name: 'Pantry & Utility Core', dimensions: '8\'0" × 10\'0"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Balewadi High Street', time: '1 min' },
      { place: 'Baner Road', time: '4 mins' },
      { place: 'Hinjewadi IT Park', time: '10 mins' },
      { place: 'Mumbai–Pune Expressway', time: '7 mins' },
    ],
    units: [
      { type: 'Corporate Office Bay', carpetArea: '550 – 4,500 sq. ft.', description: 'Scalable Grade-A corporate offices in Balewadi', tag: 'Business Park' },
    ],
  },
  {
    id: 'anp-qrate',
    slug: '/anp-qrate-pimple-nilakh/',
    seoTitle: 'ANP Qrate Pimple Nilakh | Boutique Showrooms & Commercial Spaces',
    seoDescription: 'ANP Qrate in Pimple Nilakh, Pune: limited-edition high-street showrooms & boutique commercial offices (800–3,200 sq.ft.) near Aundh & Baner.',
    name: 'ANP Qrate',
    tagline: 'Curated Exclusivity in Pimple Nilakh',
    category: 'Commercial',
    corridor: 'Pimple Nilakh',
    location: 'Pimple Nilakh, Pune West',
    reraNumber: 'MahaRERA Registered',
    possession: 'Ongoing Commercial',
    carpetAreaRange: '800 – 3,200 sq. ft.',
    indicativePrice: '₹1.45 Cr – ₹5.20 Cr+',
    lowPriceInr: 14500000,
    highPriceInr: 52000000,
    configurations: ['Showrooms', 'Offices'],
    configSummary: 'Limited Boutique Showrooms & Offices',
    scale: 'Boutique Commercial',
    elevation: 'Sculpted Glass Frontage',
    openSpace: 'High-Street Promenade',
    status: 'Ongoing Commercial',
    heroImage: '/images/projects/qrate-hero.jpg',
    galleryImages: [
      { url: '/images/projects/qrate-hero.jpg', caption: 'ANP Qrate — Pimple Nilakh' },
    ],
    architecturalStyle: 'commercial-atrium',
    palette: { skyTop: '#121318', skyBottom: '#2A2521', accent: '#C8A46B', glow: '#F2C98A' },
    narrative:
      'Experience exclusivity at ANP Qrate in Pimple Nilakh — featuring limited-edition showrooms and boutique office spaces designed to elevate flagship brands in one of Pune’s affluent residential catchments.',
    highlights: [
      'Limited boutique showrooms for flagship retail brands',
      'Prime Pimple Nilakh–Baner–Aundh catchment',
      'High-visibility glass facade & wide promenade',
      'Dedicated customer & executive parking',
    ],
    amenities: [
      'Boutique Retail Forecourt',
      'High-Speed Elevator',
      '100% DG Backup',
      '24/7 CCTV Monitoring',
      'Dedicated Parking',
      'Modern Lobby Finish',
    ],
    specifications: [
      { category: 'Frontage', detail: 'Full-height toughened glass showroom elevation' },
      { category: 'Structure', detail: 'RCC framed commercial structure with seismic compliance' },
      { category: 'Utilities', detail: 'Dedicated washroom & pantry plumbing provisions' },
      { category: 'Power', detail: 'Three-phase power supply with DG backup' },
    ],
    masterLayout: {
      towers: 'Boutique Commercial Building',
      openGreens: 'Street-Level Retail Plaza',
      zones: [
        { code: '01', label: 'Flagship Showroom Frontage', type: 'Retail' },
        { code: '02', label: 'Boutique Office Suites', type: 'Enterprise' },
        { code: '03', label: 'Customer Arrival Plaza', type: 'Arrival' },
        { code: '04', label: 'Basement & Surface Parking', type: 'Infra' },
      ],
    },
    floorPlans: [
      {
        unitType: 'Boutique Showroom',
        carpetArea: '800 – 3,200 sq. ft.',
        facing: 'Main Street',
        rooms: [
          { name: 'Showroom Display Floor', dimensions: '24\'0" × 40\'0"' },
          { name: 'Consultation Zone', dimensions: '10\'0" × 12\'0"' },
          { name: 'Back-of-House Core', dimensions: '8\'0" × 10\'0"' },
          { name: 'Glazed Display Fascia', dimensions: '24\'0" Wide' },
        ],
      },
    ],
    connectivity: [
      { place: 'Aundh', time: '6 mins' },
      { place: 'Baner', time: '7 mins' },
      { place: 'Wakad', time: '8 mins' },
      { place: 'Hinjewadi IT Park', time: '14 mins' },
    ],
    units: [
      { type: 'Boutique Showroom', carpetArea: '800 – 3,200 sq. ft.', description: 'Limited-edition flagship retail spaces', tag: 'Exclusive' },
    ],
  },
  {
    id: 'anp-thinq',
    slug: '/anp-thinq-balewadi/',
    seoTitle: 'ANP THINQ Balewadi | Commercial Tech Park & Smart Office Spaces, Pune',
    seoDescription: 'ANP THINQ in Balewadi–Wakad corridor, Pune: next-generation IT/tech park & smart office spaces (450–2,400 sq.ft.) with modern corporate amenities.',
    name: 'ANP THINQ',
    tagline: 'Next-Generation Smart Workspaces',
    category: 'Commercial',
    corridor: 'Wakad',
    location: 'Wakad–Baner Corridor, Pune',
    reraNumber: 'MahaRERA Registered',
    possession: 'Ongoing Commercial',
    carpetAreaRange: '450 – 2,400 sq. ft.',
    indicativePrice: '₹95 L – ₹4.20 Cr+',
    lowPriceInr: 9500000,
    highPriceInr: 42000000,
    configurations: ['Offices', 'Showrooms'],
    configSummary: 'Smart Offices & Retail Spaces',
    scale: 'Modern Business Hub',
    elevation: 'Contemporary Commercial Tower',
    openSpace: 'Breakout Terrace',
    status: 'Ongoing Commercial',
    heroImage: '/images/projects/thinq-hero.jpg',
    galleryImages: [
      { url: '/images/projects/thinq-hero.jpg', caption: 'ANP Thinq — Commercial Workspace' },
    ],
    architecturalStyle: 'commercial-atrium',
    palette: { skyTop: '#0D1017', skyBottom: '#232C33', accent: '#C8A46B', glow: '#88C4FF' },
    narrative:
      'Designed for forward-thinking enterprises, ANP Thinq combines smart office ergonomics, high-street retail convenience, and rapid connectivity across Pune’s western IT corridor.',
    highlights: [
      'Smart-ready office suites for agile teams & studios',
      'Prime connectivity to Hinjewadi, Baner & Expressway',
      'Contemporary glass facade & landscaped breakout zones',
      'High-speed elevators & 100% power backup',
    ],
    amenities: [
      'Executive Lobby',
      'Rooftop Breakout Terrace',
      '100% DG Power Backup',
      'High-Speed Elevators',
      '24/7 Access Control',
      'EV Charging Bays',
    ],
    specifications: [
      { category: 'Facade', detail: 'Low-E glass curtain wall for thermal efficiency' },
      { category: 'Interiors', detail: 'Bare-shell flexible bays for custom enterprise fit-outs' },
      { category: 'Connectivity', detail: 'Fiber-optic telecom & high-speed data ducting' },
      { category: 'Safety', detail: 'Sprinkler network, smoke detectors & CCTV' },
    ],
    masterLayout: {
      towers: 'Smart Commercial Tower',
      openGreens: 'Breakout Terrace & Plaza',
      zones: [
        { code: '01', label: 'Street-Level Retail Bays', type: 'Retail' },
        { code: '02', label: 'Smart Office Floors', type: 'Enterprise' },
        { code: '03', label: 'Rooftop Breakout Deck', type: 'Leisure' },
        { code: '04', label: 'Multi-Level Parking', type: 'Infra' },
      ],
    },
    floorPlans: [
      {
        unitType: 'Smart Office Suite',
        carpetArea: '450 – 2,400 sq. ft.',
        facing: 'Corridor View',
        rooms: [
          { name: 'Agile Studio Floor', dimensions: '18\'0" × 28\'0"' },
          { name: 'Meeting Pod', dimensions: '10\'0" × 12\'0"' },
          { name: 'Pantry & Washroom', dimensions: '6\'0" × 8\'0"' },
          { name: 'Service Balcony', dimensions: '4\'0" × 10\'0"' },
        ],
      },
    ],
    connectivity: [
      { place: 'Hinjewadi IT Park', time: '8 mins' },
      { place: 'Bhumkar Chowk', time: '4 mins' },
      { place: 'Baner', time: '8 mins' },
      { place: 'Mumbai–Pune Expressway', time: '5 mins' },
    ],
    units: [
      { type: 'Smart Office Suite', carpetArea: '450 – 2,400 sq. ft.', description: 'Flexible smart workspaces for growing enterprises', tag: 'Smart Office' },
    ],
  },
  {
    id: 'anp-commerce-centre',
    slug: '/anp-commerce-centre-pimple-saudagar/',
    seoTitle: 'ANP Commerce Centre Pimple Saudagar | Offices, Retail Shops & Showrooms',
    seoDescription: 'ANP Commerce Centre in Pimple Saudagar, Pune: commercial office spaces, retail shops & showrooms (400–2,800 sq.ft.) with strong rental yield & connectivity.',
    name: 'ANP Commerce Centre',
    tagline: 'Prime Commercial Address in Pimple Saudagar',
    category: 'Commercial',
    corridor: 'Pimple Saudagar',
    location: 'Pimple Saudagar, Pune West',
    reraNumber: 'MahaRERA Registered',
    possession: 'Ongoing Commercial',
    carpetAreaRange: '400 – 2,800 sq. ft.',
    indicativePrice: '₹80 L – ₹4.10 Cr+',
    lowPriceInr: 8000000,
    highPriceInr: 41000000,
    configurations: ['Offices', 'Showrooms'],
    configSummary: 'Retail Shops, Showrooms & Office Spaces',
    scale: 'High-Visibility Commercial Hub',
    elevation: 'Contemporary Retail & Office Tower',
    openSpace: 'High-Street Forecourt',
    status: 'Ongoing Commercial',
    heroImage: '/images/projects/bizsquare-bnr.jpg',
    galleryImages: [
      { url: '/images/projects/bizsquare-bnr.jpg', caption: 'ANP Commerce Centre — Pimple Saudagar' },
    ],
    architecturalStyle: 'commercial-atrium',
    palette: { skyTop: '#0B0F17', skyBottom: '#1B2536', accent: '#C8A46B', glow: '#88C4FF' },
    narrative:
      'Anchored in the thriving residential and retail hub of Pimple Saudagar, ANP Commerce Centre offers high-visibility retail shops, showrooms, and modern office spaces engineered for strong rental yield and long-term capital appreciation.',
    highlights: [
      'Dense affluent residential catchment in Pimple Saudagar',
      'Street-facing retail shops, showrooms & flexible office suites',
      'Ample customer parking & high-speed elevator access',
      'Minutes from Rahatani, Wakad, Aundh & Nashik Phata',
    ],
    amenities: [
      'High-Street Retail Frontage',
      'Modern Corporate Lobby',
      '100% DG Power Backup',
      'Dedicated Visitor Parking',
      '24/7 CCTV Surveillance',
      'High-Speed Elevators',
    ],
    specifications: [
      { category: 'Facade', detail: 'Toughened glass showroom frontage with contemporary cladding' },
      { category: 'Floor Plates', detail: 'Flexible column-free bays for offices & retail brands' },
      { category: 'Utilities', detail: 'Dedicated washroom & pantry provisions per unit' },
      { category: 'Safety', detail: 'Fire-fighting sprinklers, alarms & gated access' },
    ],
    masterLayout: {
      towers: 'Commercial & Retail Block',
      openGreens: 'Pedestrian Retail Forecourt',
      zones: [
        { code: '01', label: 'Pimple Saudagar High-Street Retail', type: 'Retail' },
        { code: '02', label: 'Upper-Level Office Suites', type: 'Enterprise' },
        { code: '03', label: 'Customer Drop-Off & Plaza', type: 'Arrival' },
        { code: '04', label: 'Basement & Surface Parking', type: 'Infra' },
      ],
    },
    floorPlans: [
      {
        unitType: 'Showroom / Office Bay',
        carpetArea: '400 – 2,800 sq. ft.',
        facing: 'Main Road Frontage',
        rooms: [
          { name: 'Primary Commercial Floor', dimensions: '20\'0" × 34\'0"' },
          { name: 'Executive Cabin / Store', dimensions: '10\'0" × 12\'0"' },
          { name: 'Pantry & Washroom Core', dimensions: '6\'0" × 8\'0"' },
          { name: 'Signage Fascia Zone', dimensions: '20\'0" Wide' },
        ],
      },
    ],
    connectivity: [
      { place: 'Kunal Icon / Pimple Saudagar', time: '2 mins' },
      { place: 'Wakad & Bhumkar Chowk', time: '8 mins' },
      { place: 'Aundh', time: '10 mins' },
      { place: 'Hinjewadi IT Park', time: '14 mins' },
    ],
    units: [
      { type: 'Retail Shop & Showroom', carpetArea: '600 – 2,800 sq. ft.', description: 'High-visibility street frontage in Pimple Saudagar', tag: 'Prime Retail' },
      { type: 'Office Space', carpetArea: '400 – 1,400 sq. ft.', description: 'Modern commercial suites for clinics, firms & studios', tag: 'High Yield' },
    ],
  },
];

export interface CorridorInfo {
  name: CorridorName;
  subtitle: string;
  description: string;
  keyNodes: string[];
  projectCount: number;
}

export const CORRIDORS: CorridorInfo[] = [
  {
    name: 'Baner',
    subtitle: 'The Ultra-Luxury Crest',
    description:
      'Lush hillside vistas along Pan Card Club Road paired with Baner High Street’s fine dining and effortless expressway access.',
    keyNodes: ['Pan Card Club Road', 'Baner High Street', 'Jupiter Hospital'],
    projectCount: 1,
  },
  {
    name: 'Balewadi',
    subtitle: 'Cosmopolitan High-Street Belt',
    description:
      'Pune’s premier urban lifestyle corridor, anchored by Balewadi High Street, sports complexes, and global corporate campuses.',
    keyNodes: ['Balewadi High Street', 'Balewadi Stadium', 'Baner-Balewadi Link'],
    projectCount: 3,
  },
  {
    name: 'Wakad',
    subtitle: 'The IT & Commercial Epicentre',
    description:
      'High-velocity residential and commercial hub at Bhumkar Chowk, offering 7-minute connectivity to Hinjewadi IT Park.',
    keyNodes: ['Bhumkar Chowk', 'Hinjewadi IT Park', 'Phoenix Marketcity'],
    projectCount: 7,
  },
  {
    name: 'Tathawade',
    subtitle: 'The Express Growth Boulevard',
    description:
      'Wide Aundh–Ravet BRTS boulevards, top educational institutions, and direct access to the Mumbai–Pune Expressway.',
    keyNodes: ['Aundh–Ravet BRTS', 'Mumbai–Pune E-Way', 'Educational Hub'],
    projectCount: 1,
  },
  {
    name: 'Pimple Saudagar',
    subtitle: 'Retail & Office Catchment',
    description:
      'Established affluent micro-market anchored by Spot 18 Mall, Royal Imperio, and ANP Commerce Centre.',
    keyNodes: ['Pimple Saudagar Main Rd', 'Spot 18 Mall', 'Rahatani Link'],
    projectCount: 1,
  },
  {
    name: 'Pimple Nilakh',
    subtitle: 'Affluent Retail Catchment',
    description:
      'Boutique commercial & high-street destination bridging Aundh, Baner, and Wakad with high-net-worth residential density.',
    keyNodes: ['Pimple Nilakh Main Rd', 'Aundh Bridge', 'Baner Link'],
    projectCount: 1,
  },
];

export interface DeliveredLandmark {
  name: string;
  location: string;
  category: string;
  scale: string;
  year: string;
}

export const DELIVERED_LANDMARKS: DeliveredLandmark[] = [
  { name: 'Royal Homes & Royal Grandeur', location: 'Aundh, Pune', category: '3, 4 & 5 BHK Duplexes', scale: 'Flagship Aundh Estates', year: 'Delivered' },
  { name: 'Royal Grace, Heights & Impressions', location: 'Aundh, Pune', category: '2, 3 & 4 BHK', scale: 'Prime Aundh Residences', year: 'Delivered' },
  { name: 'Royal Residency & Royal Retreat', location: 'Aundh Road, Khadki', category: 'Residential & Commercial', scale: '2 & 3 BHK + Retail', year: 'Delivered' },
  { name: 'Royal Arcade', location: 'Bopodi, Pune', category: 'Residential', scale: '1 & 2 BHK Homes', year: 'Delivered' },
  { name: 'Royal Glory, Entrada & Grande', location: 'Wakad, Pune', category: 'Residential', scale: '2 & 3 BHK Communities', year: 'Delivered' },
  { name: 'Royal Meadows, Majestic, Mystic & Elegance', location: 'Rahatani, Pune', category: 'Residential & Commercial', scale: '1 & 2 BHK + Retail', year: 'Delivered' },
  { name: 'Royal Imperio, Tranquil, Radiance & Avenue', location: 'Pimple Saudagar', category: 'Mixed-Use & Commercial', scale: '2 & 3 BHK + Showrooms', year: 'Delivered' },
  { name: 'Spot 18 Mall & ANP One (Royal Spaces)', location: 'Pimple Saudagar & Baner', category: 'Retail & Multiplex', scale: 'Commercial Landmarks', year: 'Delivered' },
  { name: 'ANP Royal Hostel & Euro School', location: 'Tathawade & Wakad', category: 'Education & Student Living', scale: 'Institutional Ventures', year: 'Operational' },
  { name: 'ANP Essentia & Hilton Hospitality', location: 'Wakad, Pune', category: 'Hospitality', scale: 'Business & Luxury Stay', year: 'Ventures' },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What are the ongoing residential projects by ANP Corp in Pune West?',
    answer:
      'ANP Corp’s ongoing residential portfolio includes ANP New Launch — Wakad (2, 3 & select 4 BHK near Kasturi Chowk), ANP Privado on Pan Card Club Road in Baner (3, 4 & 5 BHK), ANP Universe and ANP Atlantis in Balewadi (2, 3 & 4 BHK), ANP Autograph on Aundh–Ravet BRTS Road in Punawale–Tathawade (2, 3 & 4 BHK), and ANP Memento, ANP Ultimus (2–3.5 BHK), and ANP Retreat (1 BHK) in Wakad.',
  },
  {
    question: 'Which ANP Corp commercial and IT park projects are available for investment?',
    answer:
      'ANP Corp offers Grade-A office spaces, high-street retail shops, and showrooms across ANP Bizsquare and ANP Landmark in Wakad, ANP Universe Commercial and ANP THINQ in Balewadi, ANP Commerce Centre in Pimple Saudagar, and ANP Qrate in Pimple Nilakh.',
  },
  {
    question: 'Which ANP Corp projects are closest to Hinjewadi IT Park and Wakad Metro?',
    answer:
      'ANP New Launch — Wakad, ANP Ultimus, ANP Memento, ANP Retreat, ANP Bizsquare, and ANP Landmark in Wakad are within 3 to 9 minutes of Hinjewadi IT Park, Bhumkar Chowk, Mumbai–Pune Expressway, and Wakad Metro Station.',
  },
  {
    question: 'How can buyers verify MahaRERA registration numbers for ANP Corp projects?',
    answer:
      'Each registered project’s MahaRERA ID (such as PR1260002500840 for ANP Privado, P52100030318 for ANP Universe, P52100051641 for ANP Autograph, P52100026219 for ANP Memento, P52100047835 for ANP Ultimus, P52100024229 for ANP Atlantis, P52100034557 for ANP Retreat, and P52100055995 for ANP Bizsquare) can be verified directly on maharera.mahaonline.gov.in.',
  },
  {
    question: 'What is ANP Corp’s delivered track record in Aundh, Wakad, Rahatani, and Pimple Saudagar?',
    answer:
      'Since 1996, ANP Corp has delivered 12M+ sq. ft. across 15,000+ families, including Royal Homes, Royal Grace, and Royal Grandeur in Aundh, Royal Glory and Royal Entrada in Wakad, Royal Meadows and Royal Majestic in Rahatani, Royal Imperio and Spot 18 Mall in Pimple Saudagar, ANP One in Baner, and Euro School in Wakad.',
  },
];

export interface TestimonialItem {
  quote: string;
  project: string;
  highlight: string;
}

export const OFFICIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'ANP has been transparent in their communication and timely with the progress of ANP Memento. Quality construction, legally clear, and true peace of mind as a customer.',
    project: 'ANP Memento · Wakad',
    highlight: 'Timely Progress & Transparency',
  },
  {
    quote:
      'ANP Universe at Balewadi is a luxurious project overlooking the Mula river. One of the best floor layouts, prime location, and ample amenities in Pune West.',
    project: 'ANP Universe · Balewadi',
    highlight: 'Riverfront Vistas & Layouts',
  },
  {
    quote:
      'Experienced true professionalism and transparency in our apartment purchase — from flexibility in financing to proactive support during every site visit.',
    project: 'ANP Corp Homeowner',
    highlight: 'Client-First Concierge',
  },
];

