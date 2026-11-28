import { KnowledgeItem } from '../types';

export const CURATED_KNOWLEDGE: KnowledgeItem[] = [
  {
    id: 'daily-space-1',
    kind: 'daily',
    category: 'Space',
    title: 'Neutron Stars Spin Faster Than Kitchen Blenders',
    summary:
      'Millisecond pulsars pack more mass than our Sun into a city-sized sphere and complete over 700 full rotations every single second.',
    details:
      'When a massive star collapses in a supernova, conservation of angular momentum accelerates its spin dramatically—just like an ice skater pulling in their arms. The fastest known pulsar, PSR J1748-2446ad, spins at 716 revolutions per second, meaning its equator moves at roughly 24% the speed of light. One teaspoon of its matter would weigh billions of tons on Earth.',
    imageUrl: '/src/assets/images/daily_cosmos_nebula_1795883764271.jpg',
    sourceLabel: 'Curated Astrophysics Archive',
    readTime: '2 min read',
    creatorHook: 'Imagine something heavier than the Sun spinning 700 times in one second.',
    createdAt: '2026-11-28T08:00:00Z',
  },
  {
    id: 'daily-tech-2',
    kind: 'daily',
    category: 'Technology',
    title: 'Light-Based Photonic Chips Process Data Without Heat Bottlenecks',
    summary:
      'Optical silicon waveguides replace electrons with laser pulses for matrix math, cutting energy losses in high-throughput inference.',
    details:
      'Traditional copper interconnects waste substantial power as resistive heat when moving data between memory and compute cores. Silicon photonics routes modulated laser light through microscopic etched channels at the speed of light in glass. By encoding numbers in light intensity and phase, photonic accelerators perform parallel wave interference math almost instantaneously.',
    imageUrl: '/src/assets/images/fact_quantum_chip_1795883765171.jpg',
    sourceLabel: 'Curated Engineering Brief',
    readTime: '3 min read',
    creatorHook: 'Why future AI chips are swapping electricity for microscopic laser beams.',
    createdAt: '2026-11-27T08:00:00Z',
  },
  {
    id: 'daily-history-3',
    kind: 'daily',
    category: 'History',
    title: 'The Astrolabe Served as a Pocket Smartphone of the Medieval Sky',
    summary:
      'Astronomers across Baghdad, Cordoba, and Samarkand used precision brass astrolabes to tell time, map star positions, and measure mountain heights.',
    details:
      'Far more than a decorative compass, a planispheric astrolabe projected the three-dimensional celestial sphere onto flat interchangeable brass plates calibrated for specific latitudes. Scholars could dial in a star altitude through a sighting rule and immediately calculate local solar time, sunrise, or latitude without electronic sensors.',
    imageUrl: '/src/assets/images/fact_ancient_astrolabe_1795883765388.jpg',
    sourceLabel: 'Curated History of Science',
    readTime: '3 min read',
    creatorHook: 'A thousand years ago, this brass disc could calculate time just by aiming at a star.',
    createdAt: '2026-11-26T08:00:00Z',
  },
  {
    id: 'fact-nature-1',
    kind: 'fact',
    category: 'Nature',
    title: 'Deep-Sea Bioluminescence Produces Almost Zero Wasted Heat',
    summary:
      'Over 75% of open-ocean deep-sea creatures generate their own cold blue light through a chemical reaction that approaches 100% efficiency.',
    details:
      'When luciferin reacts with oxygen in the presence of the enzyme luciferase, virtually all released energy becomes visible photons rather than infrared heat. Blue wavelengths travel farthest through seawater, which is why abyssal jellyfish, comb jellies, and anglerfish overwhelmingly emit electric blue light to signal mates, startle predators, or lure prey.',
    imageUrl: '/src/assets/images/fact_bioluminescent_ocean_1795883764826.jpg',
    sourceLabel: 'Curated Marine Biology Note',
    readTime: '2 min read',
    creatorHook: 'In the pitch-black ocean, three out of four animals glow—and stay ice cold.',
    createdAt: '2026-11-25T08:00:00Z',
  },
  {
    id: 'fact-inventions-1',
    kind: 'fact',
    category: 'Inventions',
    title: 'Tokamak Magnets Suspend Plasma Hotter Than the Sun’s Core',
    summary:
      'Superconducting coils cooled near absolute zero confine fusion plasma at 150 million degrees Celsius inside a vacuum chamber.',
    details:
      'No solid material can survive touching fusion plasma directly, so engineers shape powerful toroidal and poloidal magnetic fields to trap charged deuterium and tritium ions in a floating ring. The temperature gradient between the cryogenically cooled magnets and the core plasma spans over 150 million Kelvin across just a few meters.',
    imageUrl: '/src/assets/images/fact_clean_energy_fusion_1795883765312.jpg',
    sourceLabel: 'Curated Energy & Inventions',
    readTime: '3 min read',
    creatorHook: 'The coldest magnets on Earth are built just feet away from 150-million-degree plasma.',
    createdAt: '2026-11-24T08:00:00Z',
  },
  {
    id: 'fact-science-1',
    kind: 'fact',
    category: 'Science',
    title: 'Hot Water Can Sometimes Freeze Faster Than Cold Water',
    summary:
      'Known as the Mpemba effect, warmer water can occasionally crystallize sooner than cooler water under specific convection and evaporation conditions.',
    details:
      'First documented by Aristotle and rediscovered in 1963 by Tanzanian student Erasto Mpemba while making ice cream, the effect arises from a blend of faster evaporation reducing mass, stronger thermal convection currents, and dissolved gas differences that alter supercooling thresholds.',
    sourceLabel: 'Curated Physics Archive',
    readTime: '2 min read',
    creatorHook: 'Why boiling water can actually turn to ice faster than cold tap water.',
    createdAt: '2026-11-23T08:00:00Z',
  },
  {
    id: 'fact-world-1',
    kind: 'fact',
    category: 'World',
    title: 'The Sahara Desert Nourishes the Amazon Rainforest Across an Ocean',
    summary:
      'Satellite measurements confirm roughly 27 million tons of phosphorus-rich Saharan dust blow across the Atlantic into the Amazon basin each year.',
    details:
      'Heavy tropical rains wash vital nutrients out of Amazonian soil. High-altitude winds lift mineral dust from the Bodélé Depression in Chad—an ancient dried lakebed rich in fossilized microorganisms—and deposit phosphorus directly onto South American canopies, replenishing the exact nutrient lost to runoff.',
    sourceLabel: 'Curated Earth Systems',
    readTime: '2 min read',
    creatorHook: 'The Amazon rainforest depends on dust storms blowing in from Africa every year.',
    createdAt: '2026-11-22T08:00:00Z',
  },
  {
    id: 'fact-space-2',
    kind: 'fact',
    category: 'Space',
    title: 'A Day on Venus Lasts Longer Than Its Entire Year',
    summary:
      'Venus takes 243 Earth days to rotate once on its axis, yet completes a full orbit around the Sun in just 225 Earth days.',
    details:
      'Even stranger, Venus rotates backwards (retrograde) compared to most planets in the solar system, meaning the Sun would appear to rise in the west and set in the east if you could see past its dense sulfuric acid cloud decks.',
    imageUrl: '/src/assets/images/daily_cosmos_nebula_1795883764271.jpg',
    sourceLabel: 'Curated Planetary Science',
    readTime: '1 min read',
    creatorHook: 'On Venus, you celebrate your birthday before a single day even finishes.',
    createdAt: '2026-11-21T08:00:00Z',
  },
  {
    id: 'fact-tech-2',
    kind: 'fact',
    category: 'Technology',
    title: 'Subsea Fiber Cables Carry Over 98% of Intercontinental Internet Traffic',
    summary:
      'Hair-thin glass strands bundled along the ocean floor transmit nearly every international video call, cloud backup, and search query—not satellites.',
    details:
      'Modern subsea cables span hundreds of thousands of kilometers across abyssal plains, armored against fishing trawlers and tectonic shifts, with optical repeaters powered by high-voltage DC shoreside feeds every 60 to 80 kilometers.',
    imageUrl: '/src/assets/images/fact_quantum_chip_1795883765171.jpg',
    sourceLabel: 'Curated Infrastructure Atlas',
    readTime: '2 min read',
    creatorHook: 'Almost everything you watch online travels along cables resting miles under the ocean.',
    createdAt: '2026-11-20T08:00:00Z',
  },
  {
    id: 'fact-history-2',
    kind: 'fact',
    category: 'History',
    title: 'Oxford University Predates the Aztec Empire by Over Two Centuries',
    summary:
      'Teaching at Oxford began around 1096 CE, while the Mexica founded Tenochtitlan and built the Aztec Triple Alliance in the 14th and 15th centuries.',
    details:
      'Human timelines often feel compressed when taught in separate chapters. By the time Tenochtitlan grew into one of the largest cities on Earth in 1428, Oxford scholars had already been debating philosophy and mathematics for more than 330 years.',
    imageUrl: '/src/assets/images/fact_ancient_astrolabe_1795883765388.jpg',
    sourceLabel: 'Curated World Chronology',
    readTime: '2 min read',
    creatorHook: 'Oxford University was already centuries old before the Aztec Empire even began.',
    createdAt: '2026-11-19T08:00:00Z',
  },
  {
    id: 'fact-nature-2',
    kind: 'fact',
    category: 'Nature',
    title: 'Octopuses Edit Their Own RNA Faster Than Almost Any Animal',
    summary:
      'Coleoid cephalopods rewrite tens of thousands of RNA instructions inside their nervous systems, adapting neural proteins to cold or changing seas.',
    details:
      'Instead of waiting generations for DNA mutations, octopuses and squids extensively modify messenger RNA transcripts on the fly—trade-offs that preserve neural flexibility at the cost of slower long-term genomic evolution.',
    imageUrl: '/src/assets/images/fact_bioluminescent_ocean_1795883764826.jpg',
    sourceLabel: 'Curated Evolutionary Biology',
    readTime: '2 min read',
    creatorHook: 'Octopuses rewrite their own genetic messages in real time to adapt their brains.',
    createdAt: '2026-11-18T08:00:00Z',
  },
  {
    id: 'fact-inventions-2',
    kind: 'fact',
    category: 'Inventions',
    title: 'Noise-Canceling Headphones Were Born Inside a Loud Cockpit Flight',
    summary:
      'In 1978, engineer Amar Bose sketched active phase-inversion acoustics on a flight from Zurich to Boston because engine roar ruined his classical music.',
    details:
      'By capturing ambient sound with an ear-cup microphone and generating an inverted sound wave 180 degrees out of phase, destructive interference cancels low-frequency drone before it reaches the eardrum—a breakthrough first deployed for pilots before consumer audio.',
    imageUrl: '/src/assets/images/fact_clean_energy_fusion_1795883765312.jpg',
    sourceLabel: 'Curated Invention Stories',
    readTime: '2 min read',
    creatorHook: 'One noisy airplane flight accidentally gave us noise-canceling headphones.',
    createdAt: '2026-11-17T08:00:00Z',
  },
  {
    id: 'daily-world-2',
    kind: 'daily',
    category: 'World',
    title: 'Point Nemo Is Closer to Astronauts in Orbit Than to Any Land',
    summary:
      'Located in the South Pacific 2,688 kilometers from the nearest island, the oceanic pole of inaccessibility is the remotest spot on Earth.',
    details:
      'Sailors passing Point Nemo are 2,688 km away from Ducie Island, Motu Nui, and Maher Island—yet astronauts aboard the International Space Station orbit only about 400 kilometers directly overhead.',
    sourceLabel: 'Curated Geography Brief',
    readTime: '2 min read',
    creatorHook: 'At the loneliest point in the ocean, the closest humans to you are in outer space.',
    createdAt: '2026-11-16T08:00:00Z',
  },
];
