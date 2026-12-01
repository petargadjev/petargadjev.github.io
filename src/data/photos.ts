// Photography gallery. Images live in src/assets/photos/ (resized to 2400 px,
// metadata stripped). Astro turns them into responsive WebP/AVIF at build time.
//
// To add a photo: drop the file into src/assets/photos/ and add an entry here.
// `title` is optional and shown as the caption in the lightbox.

import type { ImageMetadata } from 'astro';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export const seasons: { id: Season; name: string; icon: string; blurb: string }[] = [
  { id: 'spring', name: 'Spring', icon: 'tabler:flower', blurb: 'Blossoms, villages and forest light' },
  { id: 'summer', name: 'Summer', icon: 'tabler:beach', blurb: 'Seas, coastlines and long evenings' },
  { id: 'autumn', name: 'Autumn', icon: 'tabler:leaf', blurb: 'Golden fields, fog and fallen leaves' },
  { id: 'winter', name: 'Winter', icon: 'tabler:snowflake', blurb: 'Snow, ice and quiet' },
];

export interface Photo {
  file: string;
  season: Season;
  alt: string;
  title?: string;
}

export const photos: Photo[] = [
  // Spring
  { file: 'dsc02673', season: 'spring', alt: 'Pink magnolia blossoms against a blue sky with white clouds' },
  { file: 'dsc02837', season: 'spring', alt: 'Cherry blossom branch against a deep blue sky with a contrail' },
  { file: 'dsc02710', season: 'spring', alt: 'Village road with blooming trees, a church and old tractors' },
  { file: 'dsc02712', season: 'spring', alt: 'Old wooden barn and a hay loft beside a forest path' },
  { file: 'dsc02714', season: 'spring', alt: 'Weathered wooden shed with a tiled roof covered in posted notices' },
  { file: 'dsc02651', season: 'spring', alt: 'Ginger and white cat peeking through tall grass' },
  { file: 'dsc02659', season: 'spring', alt: 'Black and white photo of a bare tree beside a neoclassical column' },
  { file: 'dsc02740', season: 'spring', alt: 'Old Volkswagen Beetle decorated with giant Easter eggs' },
  { file: 'dsc02947', season: 'spring', alt: 'Lilac bushes in front of a white Ferris wheel' },
  { file: 'dsc02977', season: 'spring', alt: 'Crowd of cyclists gathered on a tree-lined city boulevard' },
  { file: 'dsc03181', season: 'spring', alt: 'Sunlight streaming through a pine forest above a narrow path' },
  { file: 'dsc03185', season: 'spring', alt: 'Close-up of two pale mushrooms with soft green background' },

  // Summer
  { file: 'dsc03389', season: 'summer', alt: 'Turquoise bay with smooth white rocks and a catamaran' },
  { file: 'full-moon-harbour', season: 'summer', alt: 'Full moon rising over a calm harbour with small boats at dusk' },
  { file: 'olive-tree-sunset', season: 'summer', alt: 'Sun setting behind the trunk of an old olive tree' },
  { file: 'dsc03446', season: 'summer', alt: 'Black and white cat resting on a stone floor' },
  { file: 'dsc03540', season: 'summer', alt: 'Colourful beach umbrellas seen from a hill above the sea' },
  { file: 'dsc03574', season: 'summer', alt: 'Canopy of bright yellow, pink, green and purple umbrellas' },
  { file: 'dsc03659', season: 'summer', alt: 'Panorama of a hillside town with red-roofed houses' },
  {
    file: 'dsc03691',
    season: 'summer',
    alt: 'Figure in traditional costume leaning out of a doorway in a narrow street',
  },
  { file: 'dsc03804', season: 'summer', alt: 'Panorama of a mountain lake below green slopes' },
  { file: 'dsc03832', season: 'summer', alt: 'Light breaking through storm clouds over a dark sea' },
  { file: 'dsc03871', season: 'summer', alt: 'Old watchtower on a green headland above the sea' },
  { file: 'dsc03993', season: 'summer', alt: 'Colourful coastal town and harbour seen from above' },
  { file: 'dsc04077', season: 'summer', alt: 'Busy beach with turquoise water below granite boulders' },
  { file: 'dsc04083', season: 'summer', alt: 'Yachts anchored in a turquoise bay near rocky islets' },
  { file: 'dsc04230', season: 'summer', alt: 'Limestone cliff dropping into a misty sea with a small boat' },
  { file: 'dsc04245', season: 'summer', alt: 'Tangled bare branches against a pale sky' },
  { file: 'dsc04251', season: 'summer', alt: 'Long sandy beach and waves under grey clouds and green hills' },
  { file: 'dsc04261', season: 'summer', alt: 'People fishing from rocks beside blue umbrellas at the shore' },
  { file: 'dsc04265', season: 'summer', alt: 'Grassy coastline and a calm bay in evening light' },

  // Autumn
  { file: 'dsc04396', season: 'autumn', alt: 'Rolling golden grassland under a blue sky' },
  { file: 'dsc04310', season: 'autumn', alt: 'Wooden boardwalk between tufts of dry grass' },
  { file: 'dsc04323', season: 'autumn', alt: 'Field of pink fireweed gone to seed' },
  { file: 'dsc04352', season: 'autumn', alt: 'Water pouring from a wooden trough in long silky streams' },
  { file: 'dsc04370', season: 'autumn', alt: 'Daytime moon framed between two tree trunks' },
  { file: 'dsc04401', season: 'autumn', alt: 'Close-up of golden autumn grass' },
  { file: 'dsc04519', season: 'autumn', alt: 'Mallard ducks among fallen leaves at the edge of a pond' },
  { file: 'dsc04541', season: 'autumn', alt: 'Red squirrel sitting among brown autumn leaves' },
  { file: 'dsc04573', season: 'autumn', alt: 'Misty forest path in autumn' },
  { file: 'dsc04604', season: 'autumn', alt: 'Hands holding small red wild apples' },
  { file: 'dsc04626', season: 'autumn', alt: 'Motion-blurred country road lined with yellow trees' },
  { file: 'dsc04674', season: 'autumn', alt: 'Kite flying beside a rainbow in a cloudy sky' },
  { file: 'dsc04699', season: 'autumn', alt: 'Vintage off-road car parked under autumn trees' },

  // Winter
  { file: 'dsc07585', season: 'winter', alt: 'Panorama of snow-laden fir trees and bushes in a mountain forest' },
  { file: 'dsc04761', season: 'winter', alt: 'Snow-covered meadow and forest under a grey winter sky' },
  { file: 'dsc07582', season: 'winter', alt: 'Path through frosted bushes in a snowy fir forest' },
  {
    file: 'dsc07591',
    season: 'winter',
    alt: 'Panorama of a snowy mountain slope with sledders below a hut and dark clouds',
  },
  { file: 'dsc04752', season: 'winter', alt: 'Snow-laden branches forming arches in a white forest' },
  { file: 'dsc04713', season: 'winter', alt: 'Graffiti-covered utility box in a snowy park' },
  { file: 'dsc04724', season: 'winter', alt: 'Ducks and coots swimming in an icy pond' },
  { file: 'dsc04747', season: 'winter', alt: 'Snow-covered tree trunks and branches' },
];

// Hero photo for each seasonal theme.
export const seasonHero: Record<Season, string> = {
  spring: 'dsc02673',
  summer: 'dsc03389',
  autumn: 'dsc04396',
  winter: 'dsc07585',
};

const files = import.meta.glob<{ default: ImageMetadata }>('~/assets/photos/*.jpg', { eager: true });

export const photoSrc = (file: string): ImageMetadata => {
  const entry = Object.entries(files).find(([path]) => path.endsWith(`/${file}.jpg`));
  if (!entry) throw new Error(`Photo not found: ${file}`);
  return entry[1].default;
};
