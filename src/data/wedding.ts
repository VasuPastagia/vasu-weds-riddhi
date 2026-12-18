import type { CharacterAssetManifest } from '@/types/character';
import type { WeddingData } from '@/types/wedding';

/**
 * Centralised wedding data source containing all confirmed details
 * for Vasu Pastagia & Riddhi Rana (15 & 16 February 2027, Surat, Gujarat, India).
 */
export const WEDDING_DATA: WeddingData = {
  couple: {
    groom: {
      firstName: 'Vasu',
      fullName: 'Vasu Pastagia',
      parents: 'Smt. Anita & Shri. Sanjay Pastagia',
    },
    bride: {
      firstName: 'Riddhi',
      fullName: 'Riddhi Rana',
      parents: 'Smt. Dimple & Shri. Satish Rana',
    },
    hashtag: '#VasuWedsRiddhi',
    themeTitle: 'Blooming Together',
  },
  scheduleMeta: {
    displayDates: '15 & 16 February 2027',
    isoDates: ['2027-02-15', '2027-02-16'],
    city: 'Surat',
    state: 'Gujarat',
    country: 'India',
    fullLocation: 'Surat, Gujarat, India',
  },
  dayOneEvents: [
    {
      id: 'grah-shanti-satak',
      day: 1,
      name: 'Grah Shanti',
      dateLabel: 'Monday, 15 February 2027',
      timeLabel: '9:00 AM',
      venueName: 'Shree Party Plot, Surat',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Party+Plot+Surat',
      dressCodeSummary: 'Marigold Yellow or Blush Pink Traditional Wear',
      attireLook: 'marigold-blush',
      gentlemanOptions: [
        { name: 'Marigold', hex: '#F4A922', accentHex: '#D9860B' },
        { name: 'Blush Pink', hex: '#F6D6DE', accentHex: '#7D2948' },
      ],
      ladyOptions: [
        { name: 'Blush Pink', hex: '#F6D6DE', accentHex: '#F4A922' },
        { name: 'Marigold', hex: '#F9CB64', accentHex: '#EEB8C6' },
      ],
      defaultGentlemanIndex: 0,
      defaultLadyIndex: 0,
      illustrationSrc: '/assets/ceremonies/grah-shanti.jpg',
      illustrationAlt: 'Watercolour illustration of Vasu and Riddhi seated together performing the morning Grah Shanti puja',
      highlightTag: 'Sacred Morning Puja',
      highlights: ['Ganesh & Navagraha Puja', 'Morning Blessings', 'Traditional Rituals'],
      gentlemenAttire: 'Mustard/marigold yellow or Blush Pink silk kurtas with ivory churidar',
      ladiesAttire: 'Blush pink or marigold yellow zari sarees, lehengas & floral jewelry',
    },
    {
      id: 'phoolon-ki-haldi',
      day: 1,
      name: 'Phoolon Ki Haldi',
      dateLabel: 'Monday, 15 February 2027',
      timeLabel: '12:00 PM',
      venueName: 'Shree Party Plot, Surat',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Party+Plot+Surat',
      description: 'Followed by Grah Shanti.',
      dressCodeSummary: 'Marigold Yellow or Blush Pink Traditional Wear',
      attireLook: 'marigold-blush',
      gentlemanOptions: [
        { name: 'Marigold', hex: '#F4A922', accentHex: '#D9860B' },
        { name: 'Blush Pink', hex: '#F6D6DE', accentHex: '#7D2948' },
      ],
      ladyOptions: [
        { name: 'Blush Pink', hex: '#F6D6DE', accentHex: '#F4A922' },
        { name: 'Marigold', hex: '#F9CB64', accentHex: '#EEB8C6' },
      ],
      defaultGentlemanIndex: 1,
      defaultLadyIndex: 1,
      illustrationSrc: '/assets/ceremonies/phoolon-ki-haldi.jpg',
      illustrationAlt: 'Watercolour illustration of Vasu and Riddhi laughing and playing Phoolon Ki Haldi with marigold and rose petals',
      highlightTag: 'Phoolon Ki Holi & Haldi',
      highlights: ['Marigold & Rose Petal Shower', 'Haldi & Floral Jewelry', 'Immediately After Grah Shanti'],
      gentlemenAttire: 'Mustard/marigold yellow or Blush Pink silk kurtas with ivory churidar',
      ladiesAttire: 'Blush pink or marigold yellow zari sarees, lehengas & floral jewelry',
    },
    {
      id: 'mocktail-reception-sangeet',
      day: 1,
      name: 'Reception & Sangeet',
      dateLabel: 'Monday, 15 February 2027',
      timeLabel: '7:30 PM Onwards',
      venueName: 'Shree Party Plot, Surat',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Party+Plot+Surat',
      dressCodeSummary: 'Western Outfits — Suits/ Tuxedos & Gowns/ Sarees',
      attireLook: 'western-cocktail',
      gentlemanOptions: [
        { name: 'Midnight Navy', hex: '#1B2845', accentHex: '#D8B979' },
        { name: 'Velvet Black', hex: '#232026', accentHex: '#C89B96' },
      ],
      ladyOptions: [
        { name: 'Champagne', hex: '#D8B979', accentHex: '#F3DFB4' },
        { name: 'Metallic Rose', hex: '#C89B96', accentHex: '#E8C5C0' },
        { name: 'Silver', hex: '#C4C9D2', accentHex: '#E6E9EE' },
        { name: 'Wine Shimmer', hex: '#7D2948', accentHex: '#D8B979' },
      ],
      defaultGentlemanIndex: 0,
      defaultLadyIndex: 0,
      illustrationSrc: '/assets/ceremonies/sangeet-reception.jpg',
      illustrationAlt: 'Watercolour illustration of Vasu in a navy velvet tuxedo and Riddhi in a navy fishcut lehenga dancing together at Reception & Sangeet',
      highlightTag: 'Music, Dance & Celebration',
      highlights: ['Evening Reception', 'Family Sangeet Performances', 'Evening Dance & Celebrations'],
      gentlemenAttire: 'Midnight navy or black tuxedos, tailored velvet suits & crisp formal blazers',
      ladiesAttire: 'Champagne gold shimmer cocktail sarees, pre-draped metallic sarees & evening gowns',
    },
  ],
  dayTwoEvents: [
    {
      id: 'varghodo-varmala-hast-melap',
      day: 2,
      name: 'Varghodo & Hast Melap (Marriage Ceremony)',
      dateLabel: 'Tuesday, 16 February 2027',
      timeLabel: '6:00 PM Onwards',
      venueName: 'Khambhati Wadi, Surat',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Khambhati+Wadi+Surat',
      dressCodeSummary: 'Indian Traditional Attire',
      attireLook: 'indian-traditional',
      gentlemanOptions: [
        { name: 'Ivory Silk', hex: '#FAF5EB', accentHex: '#7D2948' },
        { name: 'Sage Green', hex: '#7A9A7E', accentHex: '#D9860B' },
        { name: 'Marigold', hex: '#F4A922', accentHex: '#7D2948' },
      ],
      ladyOptions: [
        { name: 'Rose Wine', hex: '#7D2948', accentHex: '#F6D6DE' },
        { name: 'Tomato Red', hex: '#DF3B2E', accentHex: '#F9CB64' },
        { name: 'Peach Zari', hex: '#F7C5A8', accentHex: '#7D2948' },
        { name: 'Blush Pink', hex: '#F6D6DE', accentHex: '#D9860B' },
      ],
      defaultGentlemanIndex: 0,
      defaultLadyIndex: 0,
      illustrationSrc: '/assets/ceremonies/varghodo-varmala.jpg',
      illustrationAlt: 'Watercolour illustration of Vasu and Riddhi beneath a marigold mandap for the Marriage Ceremony',
      highlightTag: 'Baraat & Sacred Union',
      highlights: ['Royal Varghodo Procession', 'Sacred Hast Melap', 'Wedding Blessings'],
    },
  ],
  venues: [
    {
      id: 'shree-party-plot',
      dayLabel: 'Day 1 · Monday, 15 February 2027',
      ceremoniesLabel: 'Grah Shanti · Phoolon Ki Haldi · Reception & Sangeet',
      name: 'Shree Party Plot, Surat',
      addressLines: ['Shree Party Plot', 'Surat, Gujarat, India'],
      city: 'Surat, Gujarat, India',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Party+Plot+Surat',
      embedQuery: 'Shree+Party+Plot+Surat',
    },
    {
      id: 'khambhati-wadi',
      dayLabel: 'Day 2 · Tuesday, 16 February 2027',
      ceremoniesLabel: 'Varghodo & Hast Melap (Marriage Ceremony)',
      name: 'Khambhati Wadi, Surat',
      addressLines: ['Khambhati Wadi', 'Surat, Gujarat, India'],
      city: 'Surat, Gujarat, India',
      googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Khambhati+Wadi+Surat',
      embedQuery: 'Khambhati+Wadi+Surat',
    },
  ],
  sections: [
    { id: 'entrance', order: 1, label: 'Animated Floral Entrance', status: 'complete' },
    { id: 'hero', order: 2, label: 'Hero — Vasu & Riddhi', status: 'complete' },
    { id: 'day-one', order: 3, label: 'Celebrations & Dress Code — Day 1', status: 'complete' },
    { id: 'day-two', order: 4, label: 'Celebrations & Dress Code — Day 2', status: 'complete' },
    { id: 'venue', order: 5, label: 'Wedding Venues & Google Maps', status: 'complete' },
    { id: 'family-rsvp', order: 6, label: 'Family Invitation & RSVP', status: 'complete' },
    { id: 'finale', order: 7, label: 'Animated Wedding Finale', status: 'complete' },
  ],
};

/**
 * Separate illustrated character asset registry preserving distinct
 * visual identity for Vasu and Riddhi across all interactive scenes.
 */
export const CHARACTER_REGISTRY: Record<'vasu' | 'riddhi' | 'couple', CharacterAssetManifest> = {
  vasu: {
    characterId: 'vasu',
    displayName: 'Vasu Pastagia',
    outfitTheme: 'Ivory & Marigold Embroidered Sherwani with Rose Wine Silk Stole',
    assetSrc: '/assets/characters/vasu-hero.png',
    supportedStates: ['blinking', 'smiling', 'waving', 'walkingTogether', 'dancing'],
  },
  riddhi: {
    characterId: 'riddhi',
    displayName: 'Riddhi Rana',
    outfitTheme: 'Blush Pink & Rose Wine Floral Lehenga with Peach Dupatta',
    assetSrc: '/assets/characters/riddhi-hero.png',
    supportedStates: ['blinking', 'smiling', 'waving', 'walkingTogether', 'dancing'],
  },
  couple: {
    characterId: 'couple',
    displayName: 'Vasu & Riddhi',
    outfitTheme: 'Coordinated Bridal & Groom Floral Ensemble',
    assetSrc: '/assets/characters/couple-mandap.png',
    supportedStates: ['walkingTogether', 'holdingHands', 'dancing', 'mandapFinale'],
  },
};
