import { DepthZone } from '../types/dive';

export const DEPTH_ZONES: DepthZone[] = [
  {
    name: 'Epipelagic Zone',
    subName: 'Sunlight Zone (0m - 200m)',
    rangeMeters: [0, 200],
    pressureBarRange: [1, 21],
    lightPercentage: 100,
    tempCelsius: 24,
    bgGradient: 'from-cyan-900 via-sky-800 to-blue-900',
    accentColor: '#38bdf8',
    description: 'The top ocean layer where sunlight penetrates fully, allowing photosynthesis. Home to 90% of all marine life, coral reefs, sea turtles, dolphins, and reef sharks.',
    keyFauna: ['Clownfish', 'Green Sea Turtle', 'Manta Ray', 'Whale Shark', 'Bottlenose Dolphin', 'Coral Reef Systems'],
    environmentalFacts: [
      'Photosynthesis occurs down to ~100m - 200m depth.',
      'Recreational scuba limit is strictly 40 meters (130 ft).',
      'Pressure increases by 1 Bar (1 ATM) for every 10 meters of depth.'
    ]
  },
  {
    name: 'Mesopelagic Zone',
    subName: 'Twilight Zone (200m - 1,000m)',
    rangeMeters: [200, 1000],
    pressureBarRange: [21, 101],
    lightPercentage: 1,
    tempCelsius: 8,
    bgGradient: 'from-blue-900 via-indigo-950 to-slate-950',
    accentColor: '#818cf8',
    description: 'Faint blue twilight where sunlight dims into total darkness. Creatures here rely on large light-sensitive eyes, counter-illumination camouflage, and bioluminescence.',
    keyFauna: ['Giant Squid', 'Sperm Whale (Deep Diver)', 'Hatchetfish', 'Chambered Nautilus', 'Vampire Squid'],
    environmentalFacts: [
      'No plants or algae can grow in this zone.',
      'Diel vertical migration: billions of creatures migrate up to the surface at night to feed.',
      'Water temperature drops rapidly in the thermocline layer.'
    ]
  },
  {
    name: 'Bathypelagic Zone',
    subName: 'Midnight Zone (1,000m - 4,000m)',
    rangeMeters: [1000, 4000],
    pressureBarRange: [101, 401],
    lightPercentage: 0,
    tempCelsius: 4,
    bgGradient: 'from-indigo-950 via-slate-950 to-zinc-950',
    accentColor: '#a855f7',
    description: 'Pitch black abyss except for organic bioluminescent lures. Extreme hydrostatic pressure crushes unadapted organisms. Water temperature hovers just above freezing.',
    keyFauna: ['Deep Sea Anglerfish', 'Gulper Eel', 'Fangtooth Fish', 'Dumbo Octopus', 'Bioluminescent Jellyfish'],
    environmentalFacts: [
      'Pressure reaches up to 400 kg/cm² (equivalent to an elephant standing on your thumb).',
      'Bioluminescence is used by 90% of organisms here for hunting, signaling, and defense.',
      'Hydrothermal vents erupt superheated mineral water up to 400°C.'
    ]
  },
  {
    name: 'Abyssopelagic Zone',
    subName: 'Abyssal Zone (4,000m - 6,000m)',
    rangeMeters: [4000, 6000],
    pressureBarRange: [401, 601],
    lightPercentage: 0,
    tempCelsius: 2,
    bgGradient: 'from-slate-950 via-black to-zinc-950',
    accentColor: '#c084fc',
    description: 'Covers over 80% of the ocean floor. Continuous cold, high salinity, and dark abyssal plains covered in soft marine snow sediment accumulated over millions of years.',
    keyFauna: ['Tripod Fish', 'Abyssal Sea Cucumber', 'Basket Star', 'Giant Isopod', 'Glass Sponge'],
    environmentalFacts: [
      'Covers 60% of Earth’s total surface area.',
      'Food arrives purely as "Marine Snow" - falling organic detritus from upper layers.',
      'Water oxygen levels remain surprisingly high due to polar deep-water currents.'
    ]
  },
  {
    name: 'Hadalpelagic Zone',
    subName: 'Hadal Zone & Trenches (6,000m - 11,000m)',
    rangeMeters: [6000, 11000],
    pressureBarRange: [601, 1100],
    lightPercentage: 0,
    tempCelsius: 1,
    bgGradient: 'from-black via-zinc-950 to-neutral-950',
    accentColor: '#f43f5e',
    description: 'The deepest oceanic trenches, including the Mariana Trench (Challenger Deep at 10,994m). Unfathomable pressure exceeding 1,100 Bar (8 tons per square inch).',
    keyFauna: ['Mariana Snailfish', 'Gigantic Amphipods', 'Xenophyophores (Giant Single Cells)', 'Benthic Tube Worms'],
    environmentalFacts: [
      'Named after Hades, the ancient Greek underworld.',
      'Challenger Deep (10,994m) is deeper than Mount Everest is tall (8,848m).',
      'Organisms use piezolytes (special cellular compounds) to prevent proteins from collapsing under extreme pressure.'
    ]
  }
];
