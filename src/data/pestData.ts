export type PestId =
  | 'roaches'
  | 'ants'
  | 'termites'
  | 'rodents'
  | 'mosquitoes'
  | 'spiders';

export interface PestProblem {
  id: PestId;
  name: string;
  speciesNote: string;
  severity: 'Urgent' | 'Structural Risk' | 'Health & Bite' | 'High Activity';
  responseWindow: string;
  startingPrice: string;
  summary: string;
  signs: string[];
  protocol: string[];
  safeWindow: string;
}

export interface ServicePlan {
  id: string;
  code: string;
  badge: string;
  title: string;
  audience: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export interface ServiceZone {
  city: string;
  county: string;
  zips: string[];
  dispatchTime: string;
  x: number; // % on vector radar map
  y: number; // % on vector radar map
  hub?: boolean;
}

export const PEST_PROBLEMS: PestProblem[] = [
  {
    id: 'roaches',
    name: 'Cockroaches',
    speciesNote: 'German, American & Smokybrown',
    severity: 'Urgent',
    responseWindow: 'Same-Day Dispatch',
    startingPrice: 'from $149',
    summary:
      'Targeted crack-and-crevice gel baiting, IGR growth regulators, and low-odor botanical flushing that break the breeding cycle behind appliances and plumbing voids.',
    signs: [
      'Nighttime sightings near kitchen sinks, dishwashers, or fridge motors',
      'Pepper-like droppings inside cabinet hinges or pantry corners',
      'Musty odor or shed nymph skins along baseboards',
    ],
    protocol: [
      'Thermal & flashlight inspection of kitchen/bath harborage voids',
      'Non-repellent micro-gel baiting + Insect Growth Regulator (IGR)',
      'Exterior perimeter barrier & drain-line enzyme sanitation',
    ],
    safeWindow: 'Pet & kid safe once dry (~45 min)',
  },
  {
    id: 'ants',
    name: 'Ants & Fire Ants',
    speciesNote: 'Carpenter, Crazy, Pharaoh & Red Fire Ants',
    severity: 'High Activity',
    responseWindow: 'Within 24 Hours',
    startingPrice: 'from $129',
    summary:
      'Colony-eliminating transfer baits that foraging workers carry back to the queen—stopping indoor trails without scattering satellites into new rooms.',
    signs: [
      'Trailing lines along window sills, countertops, or bath tile',
      'Fresh dirt mounds along driveways, AC pads, or lawn edges',
      'Fine sawdust shavings near damp wood trim (Carpenter ants)',
    ],
    protocol: [
      'Trail mapping to locate exterior satellite nests & moisture bridges',
      'Slow-acting transfer matrix bait (eliminates queen & brood)',
      'Granular yard barrier & foundation entry-point micro-sealing',
    ],
    safeWindow: 'Zero-odor interior application',
  },
  {
    id: 'termites',
    name: 'Subterranean Termites',
    speciesNote: 'Formosan & Eastern Subterranean',
    severity: 'Structural Risk',
    responseWindow: 'Free Termite Audit',
    startingPrice: 'from $690',
    summary:
      'Non-invasive perimeter bait stations and liquid termiticide trenching designed to intercept foraging colonies before they compromise framing or slab joists.',
    signs: [
      'Pencil-width mud tubes climbing exterior foundation concrete',
      'Discarded translucent wings near porch lights or window frames',
      'Hollow-sounding baseboards or bubbling interior paint',
    ],
    protocol: [
      'Moisture-meter & borescope slab/pier-and-beam structural audit',
      'Continuous Termidor® / Trelona® perimeter interception zone',
      'Annual monitoring warranty with $1M repair protection option',
    ],
    safeWindow: 'Sub-surface targeted barrier',
  },
  {
    id: 'rodents',
    name: 'Rodents & Mice',
    speciesNote: 'Roof Rats, Norway Rats & House Mice',
    severity: 'Urgent',
    responseWindow: 'Same-Day Dispatch',
    startingPrice: 'from $249',
    summary:
      'Complete exclusion engineering—not just traps. We seal roofline gaps with stainless steel mesh, clear attic activity, and sanitize contaminated insulation.',
    signs: [
      'Scratching or scurrying sounds in attic or wall cavities after dusk',
      'Gnawed pantry packaging, AC wiring insulation, or garage weatherstripping',
      'Dark spindle-shaped droppings along garage walls or water heaters',
    ],
    protocol: [
      'Full roof-to-slab entry-point mapping (1/4-inch gap tolerance)',
      'Galvanized hardware cloth & copper mesh exclusion sealing',
      'Tamper-resistant bait/snap stations + HEPA attic deodorizing',
    ],
    safeWindow: 'Locked pet-proof exterior stations',
  },
  {
    id: 'mosquitoes',
    name: 'Mosquitoes & Ticks',
    speciesNote: 'Aedes aegypti, Culex & Lone Star Ticks',
    severity: 'Health & Bite',
    responseWindow: 'Within 24 Hours',
    startingPrice: 'from $89/mo',
    summary:
      'Precision misting of shaded foliage, underside of patio decks, and standing-water larvicide zones so you reclaim your yard all season.',
    signs: [
      'Biting swarms around patios, pool decks, or shaded hedges at dusk',
      'Standing water in French drains, gutters, or plant saucers',
      'Tick activity along wooded fence lines and pet play areas',
    ],
    protocol: [
      'Larvicide briquets in catch basins, drains & ornamental ponds',
      'Botanical-blend misting of foliage undersides & damp rest zones',
      '21-day or 30-day seasonal suppression cycle',
    ],
    safeWindow: 'Pollinator-conscious · Dry in 30 min',
  },
  {
    id: 'spiders',
    name: 'Spiders & Scorpions',
    speciesNote: 'Black Widow, Brown Recluse & Bark Scorpions',
    severity: 'Health & Bite',
    responseWindow: 'Within 24 Hours',
    startingPrice: 'from $139',
    summary:
      'De-webbing of eaves and soffits combined with residual crack-and-crevice desiccant dust in garages, attics, and stone retaining walls.',
    signs: [
      'Dense webbing in garage corners, porch eaves, or outdoor furniture',
      'Scorpion sightings near stone landscaping, closets, or bath rugs',
      'High prey insect activity around exterior floodlights',
    ],
    protocol: [
      'Full eave, soffit & pergola web-sweep up to 24 feet',
      'Silica desiccant dusting in weep holes, attic eaves & plumbing',
      'Micro-encapsulated exterior foundation shield',
    ],
    safeWindow: 'Low-impact targeted crack treatment',
  },
];

export const SERVICE_PLANS: ServicePlan[] = [
  {
    id: 'home-shield',
    code: 'PLAN 01 · RESIDENTIAL',
    badge: 'Most Popular',
    title: 'Quarterly Home Perimeter Shield',
    audience: 'Single-family homes, townhomes & condos',
    price: '$44 / mo',
    cadence: 'billed quarterly ($132/visit) · initial cleanout $149',
    description:
      'Year-round four-season protection targeting 25+ household pests before they cross your threshold, backed by free between-visit re-treatments.',
    features: [
      '30-foot exterior foundation & yard granular barrier',
      'Eave & soffit de-webbing + wasp nest removal',
      'Interior crack-and-crevice spot treatment on request',
      'Unlimited free callback service within 48 hours',
    ],
    featured: true,
  },
  {
    id: 'flush-out',
    code: 'PLAN 02 · ON-DEMAND',
    badge: 'Same-Day',
    title: 'Targeted Indoor Cleanout & Flush',
    audience: 'Active roach, ant, spider or flea infestations',
    price: '$179 flat',
    cadence: 'one-time intensive treatment · 60-day guarantee',
    description:
      'Rapid-response interior and exterior reset for sudden pest outbreaks, move-in clearances, or post-renovation infestations.',
    features: [
      'Deep kitchen, bath, garage & utility room inspection',
      'IGR growth regulator + multi-mode gel & dust treatment',
      'Exterior perimeter seal to block re-entry',
      'Detailed technician photo report & prevention checklist',
    ],
  },
  {
    id: 'termite-rodent',
    code: 'PLAN 03 · STRUCTURAL',
    badge: 'Home Equity Defense',
    title: 'Termite & Rodent Exclusion',
    audience: 'Slab foundations, pier-and-beam & attics',
    price: 'from $690',
    cadence: 'custom quote after free 45-min structural inspection',
    description:
      'Permanent physical exclusion for mice/rats paired with sub-surface termite baiting stations to protect your property’s structural value.',
    features: [
      'Moisture & thermal imaging structural scan',
      'Stainless mesh sealing of roof vents, weep holes & soffits',
      '24/7 monitored termite interception bait stations',
      'Transferable home warranty certificate',
    ],
  },
  {
    id: 'commercial-ipm',
    code: 'PLAN 04 · COMMERCIAL IPM',
    badge: 'Audit-Ready',
    title: 'Commercial IPM & Hospitality',
    audience: 'Restaurants, medical offices, warehouses & retail',
    price: 'Custom IPM',
    cadence: 'monthly or bi-weekly discreet off-hours visits',
    description:
      'Health-department & FDA-compliant Integrated Pest Management with digital QR station logs, drain care, and fly-light servicing.',
    features: [
      'Unmarked service vehicles & off-hours scheduling',
      'Digital audit binder with SDS sheets & trend analytics',
      'Grease-trap & floor-drain bio-enzymatic foaming',
      'Dedicated commercial account lead on 24/7 dispatch',
    ],
  },
];

export const SERVICE_ZONES: ServiceZone[] = [
  {
    city: 'Downtown Austin',
    county: 'Travis County',
    zips: ['78701', '78702', '78703', '78705'],
    dispatchTime: '35 min avg dispatch',
    x: 49,
    y: 52,
    hub: true,
  },
  {
    city: 'South Congress & Zilker',
    county: 'Travis County',
    zips: ['78704', '78745', '78748'],
    dispatchTime: '40 min avg dispatch',
    x: 47,
    y: 67,
  },
  {
    city: 'Westlake & Rollingwood',
    county: 'Travis County',
    zips: ['78746', '78731'],
    dispatchTime: '45 min avg dispatch',
    x: 34,
    y: 50,
  },
  {
    city: 'Lakeway & Bee Cave',
    county: 'Western Travis',
    zips: ['78734', '78738'],
    dispatchTime: 'Same-Day (AM/PM)',
    x: 19,
    y: 44,
  },
  {
    city: 'Round Rock',
    county: 'Williamson County',
    zips: ['78664', '78665', '78681'],
    dispatchTime: '45 min avg dispatch',
    x: 56,
    y: 23,
  },
  {
    city: 'Cedar Park & Leander',
    county: 'Williamson County',
    zips: ['78613', '78641'],
    dispatchTime: 'Same-Day (AM/PM)',
    x: 32,
    y: 22,
  },
  {
    city: 'Pflugerville',
    county: 'Travis County',
    zips: ['78660'],
    dispatchTime: '45 min avg dispatch',
    x: 69,
    y: 33,
  },
  {
    city: 'Georgetown',
    county: 'Williamson County',
    zips: ['78626', '78628', '78633'],
    dispatchTime: 'Next-Day / Same-Day',
    x: 57,
    y: 10,
  },
  {
    city: 'Dripping Springs & Buda',
    county: 'Hays County',
    zips: ['78620', '78610', '78640'],
    dispatchTime: 'Next-Day Guarantee',
    x: 28,
    y: 80,
  },
];
