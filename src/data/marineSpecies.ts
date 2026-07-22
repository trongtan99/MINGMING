import { MarineSpecies } from '../types/dive';

export const MARINE_SPECIES: MarineSpecies[] = [
  {
    id: 'sp-clownfish',
    commonName: 'Ocellaris Clownfish',
    scientificName: 'Amphiprion ocellaris',
    depthRangeMeters: [1, 15],
    zone: 'Epipelagic',
    category: 'Fish',
    description: 'Bright orange fish with white vertical bands bordered in black. Lives in symbiotic harmony with sea anemones whose stinging tentacles protect the clownfish from predators.',
    funFact: 'All clownfish are born male! The dominant male converts to female if the group’s breeding female dies.',
    dangerLevel: 'Harmless',
    icon: '🐠'
  },
  {
    id: 'sp-green-turtle',
    commonName: 'Green Sea Turtle',
    scientificName: 'Chelonia mydas',
    depthRangeMeters: [0, 50],
    zone: 'Epipelagic',
    category: 'Reptile',
    description: 'Majestic marine reptile with a smooth teardrop-shaped shell and paddle-like flippers. Feeds primarily on seagrass and algae on shallow coral reefs.',
    funFact: 'Can hold their breath under water for up to 5 hours when resting!',
    dangerLevel: 'Harmless',
    icon: '🐢'
  },
  {
    id: 'sp-manta-ray',
    commonName: 'Reef Manta Ray',
    scientificName: 'Mobula alfredi',
    depthRangeMeters: [0, 120],
    zone: 'Epipelagic',
    category: 'Elasmobranch',
    description: 'Gentle oceanic giant with wingspans up to 5.5 meters (18 feet). Glides gracefully over coral cleaning stations to filter feed on plankton.',
    funFact: 'Has the highest brain-to-body mass ratio of any fish in the sea and can recognize itself in mirrors!',
    dangerLevel: 'Harmless',
    icon: '🌊'
  },
  {
    id: 'sp-whale-shark',
    commonName: 'Whale Shark',
    scientificName: 'Rhincodon typus',
    depthRangeMeters: [0, 1900],
    zone: 'Epipelagic',
    category: 'Elasmobranch',
    description: 'The largest living fish species on Earth, growing up to 18 meters (60 feet) in length. Covered in a unique constellation pattern of spots and stripes.',
    funFact: 'Every whale shark’s spot pattern behind its gills is unique like a human fingerprint!',
    dangerLevel: 'Harmless',
    icon: '🦈'
  },
  {
    id: 'sp-giant-squid',
    commonName: 'Giant Squid',
    scientificName: 'Architeuthis dux',
    depthRangeMeters: [300, 1000],
    zone: 'Mesopelagic',
    category: 'Invertebrate',
    description: 'Elusive deep-sea predator growing up to 13 meters (43 feet) long. Equipped with dinner-plate sized eyes designed to detect light in pitch darkness.',
    funFact: 'Has the largest eyes in the animal kingdom, measuring up to 27 cm (10.5 inches) across.',
    dangerLevel: 'Caution Needed',
    icon: '🦑'
  },
  {
    id: 'sp-anglerfish',
    commonName: 'Deep Sea Anglerfish',
    scientificName: 'Melanocetus johnsonii',
    depthRangeMeters: [1000, 3000],
    zone: 'Bathypelagic',
    category: 'Deep Sea',
    description: 'Iconic midnight zone predator with a glowing bioluminescent fishing rod (esca) dangling over a gaping mouth full of translucent needle-like teeth.',
    funFact: 'Tiny males fuse parasitically onto the giant female’s body for life, sharing her bloodstream!',
    dangerLevel: 'Caution Needed',
    icon: '💡'
  },
  {
    id: 'sp-gulper-eel',
    commonName: 'Gulper Eel (Pelican Eel)',
    scientificName: 'Eurypharynx pelecanoides',
    depthRangeMeters: [1200, 3000],
    zone: 'Bathypelagic',
    category: 'Deep Sea',
    description: 'Possesses an enormous pouch-like lower jaw hinged loosely to its head, allowing it to swallow prey much larger than itself.',
    funFact: 'The tip of its long whip-like tail glows with red bioluminescent light to attract curious prey.',
    dangerLevel: 'Harmless',
    icon: '🐍'
  },
  {
    id: 'sp-mariana-snailfish',
    commonName: 'Mariana Snailfish',
    scientificName: 'Pseudoliparis swirei',
    depthRangeMeters: [6000, 8178],
    zone: 'Hadal',
    category: 'Deep Sea',
    description: 'Translucent, scale-less fish holding the record for the deepest living fish ever discovered in the Mariana Trench.',
    funFact: 'Survives hydrostatic pressure equal to 1,600 elephants standing on a car body!',
    dangerLevel: 'Harmless',
    icon: '🫧'
  }
];
