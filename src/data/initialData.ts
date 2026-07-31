import { DesignItem } from '../types';

export const INITIAL_DESIGN_ITEMS: DesignItem[] = [
  {
    id: 'des-01',
    title: 'Stillpage',
    subtitle: 'warm editorial x print DNA',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    category: 'PRINT-TECH PAPER',
    indexNumber: 1,
    vocabulary: [
      'halftone CMYK dot texture',
      'warm paper ground',
      'mono coordinate labels',
      'serif display typography',
      'generous negative space'
    ],
    aestheticDescription: 'A quiet AI companion essay & workspace layout featuring a warm paper ground texture, subtle CMYK dot halftone overlay, monospaced coordinate labels (35.6762° N, 139.6503° E), and elegant serif headlines.',
    imagePrompt: '[SUBJECT: minimal editorial landing page for AI workspace] warm paper texture ground #F4F0EA, CMYK halftone dot background, serif display title "The AI workspace for one thing at a time", monospaced coordinates, isolated autumn tree illustration on gentle hill, clean horizontal divide, quiet atmosphere.',
    brief: `IMAGE RECIPE — fill [SUBJECT], send to Higgsfield gpt_image_2 @ 2K

[SUBJECT: serene editorial workspace landing page] built with warm paper texture, archival print CMYK halftone dot patterns, crisp serif typography, muted earth tones, and precise monospaced coordinate labels. Muted color palette: warm cream ground (#F4F0EA), dark charcoal text (#1A1918), and subtle terracotta accents.`,
    createdAt: '2026-07-28'
  },
  {
    id: 'des-02',
    title: 'SPADE',
    subtitle: 'print-tech x data',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    category: 'PRINT-TECH PAPER',
    indexNumber: 2,
    vocabulary: [
      'pale sage ground',
      'topographic line illustration',
      'mono data callouts',
      '3D wireframe mesh',
      'tactile UI badges'
    ],
    aestheticDescription: 'Financial platform interface using a pale sage ground (#E8EDE6), technical 3D isometric topographic block diagram, crisp monospaced price callouts ($14.00), and clean dark borders.',
    imagePrompt: 'UI design for modern finance platform "SPADE", pale sage green background #E8EDE6, large black bold sans-serif headline "The data & AI platform for modern finance", central 3D wireframe isometric topographic landscape diagram, small green Starbucks transaction badge floating, monospaced data callouts.',
    brief: `IMAGE RECIPE — fill [SUBJECT], send to Midjourney v6 @ 4K

[SUBJECT: isometric financial analytics interface] pale sage background, topographic wireframe contours, monospaced transaction badges, strict technical aesthetic, black grid dividers, minimalist data visualization.`,
    createdAt: '2026-07-27'
  },
  {
    id: 'des-03',
    title: 'Halftone Sails Collage',
    subtitle: 'archival x dot field',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    category: 'PRINT-TECH PAPER',
    indexNumber: 3,
    vocabulary: [
      'halftone dot fields',
      'cream paper ground',
      'archival sailing photography',
      'stark vertical dividers',
      'sans badge pill'
    ],
    aestheticDescription: 'Collage composition featuring archival sailing photography juxtaposed with high-contrast dithered halftone dot fields, dark solid geometric pillars, and cream paper background.',
    imagePrompt: 'Archival sailing vessel black and white photograph, overlaid on dithered dot field, cream paper ground #F0EBE1, vertical dark rectangle accent, serif title "Halftone Sails Collage", high print contrast, vintage graphic print design.',
    brief: `IMAGE RECIPE — fill [SUBJECT], send to FLUX.1 Pro @ 2K

[SUBJECT: vintage nautical graphic collage] archival black and white photograph of sailing boat, coarse dither dot grid background, warm off-white cream paper stock (#F0EBE1), stark dark vertical shapes and crisp typography layout.`,
    createdAt: '2026-07-26'
  },
  {
    id: 'des-04',
    title: 'Stillness',
    subtitle: 'editorial x voxel 3D',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    category: 'ILLUSTRATED STORYBOOK',
    indexNumber: 4,
    vocabulary: [
      'voxel-rendered landscape',
      'pixel mountains and river',
      'serif headline with green emphasis',
      'clean white ground',
      'muted blue-coral-green palette',
      'soft product buttons'
    ],
    aestheticDescription: 'The meditation landscape is built from blocks - digital material, calm subject. Muted blue-coral-green palette with pine trees and winding river in voxel diorama style on clean cream paper.',
    imagePrompt: '[SUBJECT: a serene mountain landscape with river and pine trees] built entirely from small 3D voxels, Minecraft-diorama style, high fidelity, STRICT muted palette: slate-blue and dusty navy with white snow, coral-salmon accent patches, sage-green foliage, no browns, soft even studio light, isolated diorama on a clean white ground with generous empty space above for typography.',
    brief: `IMAGE RECIPE — fill [SUBJECT], send to Higgsfield gpt_image_2 @ 2K

[SUBJECT: a serene mountain landscape with river and pine trees] built entirely from small 3D voxels, Minecraft-diorama style, high fidelity, STRICT muted palette: slate-blue and dusty navy with white snow, coral-salmon accent patches, sage-green foliage, soft even studio light, isolated diorama on a clean white ground.`,
    createdAt: '2026-07-25'
  },
  {
    id: 'des-05',
    title: 'Dithered Monolith',
    subtitle: 'bitonal x architectural',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    category: 'DITHER MONO',
    indexNumber: 5,
    vocabulary: [
      '1-bit dither gradient',
      'brutalist structure',
      'stark monochrome',
      'bitmap texture field',
      'grotesk typography'
    ],
    aestheticDescription: '1-bit monochrome architectural photography rendered with Bayer dithering algorithm, creating granular bitmap gradients across brutalist concrete steps.',
    imagePrompt: 'Brutalist concrete architecture rendering in 1-bit monochrome dithered style, extreme contrast, coarse bitmap grain, off-white background #F5F5F0, sharp geometric shadows, technical mono labels "01 / STRUCTURE".',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: brutalist concrete monolith] rendered in high-contrast 1-bit Bayer dithered black and white, extreme grain, sharp geometric line work, industrial brutalism, cream paper ground.`,
    createdAt: '2026-07-24'
  },
  {
    id: 'des-06',
    title: 'Vast Dunes Horizon',
    subtitle: 'dunescape x solitude',
    imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
    category: 'VAST QUIET CINEMATIC',
    indexNumber: 6,
    vocabulary: [
      'cream desert dunescape',
      'lone walking silhouette',
      'soft horizon blur',
      'cinematic atmosphere',
      'dusty pastel palette'
    ],
    aestheticDescription: 'Minimalist cinematic scene of a lone traveler walking across sweeping cream sand dunes under a soft hazy pale pink sky, with vast negative space.',
    imagePrompt: 'Cinematic wide shot of lone walking silhouette on minimalist sand dune, warm cream sand #EDE6D8, soft hazy pastel sky, extreme negative space, quiet atmosphere, editorial photography style.',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: solitary wanderer on sweeping desert dune] minimalist composition, warm cream paper dunes, muted pastel atmospheric haze, cinematic 16:9 ratio, quiet contemplation tone.`,
    createdAt: '2026-07-23'
  },
  {
    id: 'des-07',
    title: 'Data Flow Matrix',
    subtitle: 'telemetry x typography',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    category: 'DATA-AS-TEXTURE',
    indexNumber: 7,
    vocabulary: [
      'dense character matrix',
      'terminal green accent',
      'ascii telemetry grid',
      'monospaced code column',
      'dark mode contrast'
    ],
    aestheticDescription: 'Data visualization treating dense monospaced code characters as background visual texture with highlighted terminal green metrics and crisp borders.',
    imagePrompt: 'UI interface showing dense monospaced code matrix as graphic background texture, dark charcoal canvas #121212, glowing terminal sage green highlights, structured metric boxes.',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: financial telemetry dashboard] dense ASCII text matrix background, terminal green highlight accents, crisp dark background with monospaced data grids.`,
    createdAt: '2026-07-22'
  },
  {
    id: 'des-08',
    title: 'Classical Sculpture Remix',
    subtitle: 'antiquity x digital glitch',
    imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    category: 'CLASSICAL REMIX',
    indexNumber: 8,
    vocabulary: [
      'marble bust sculpture',
      'rgb laser slice',
      'neoclassical engraving',
      'gold foil accent',
      'asymmetric editorial grid'
    ],
    aestheticDescription: 'Neoclassical marble bust sculpture sliced with ultra-fine digital laser scanlines and overlaid with Swiss typography grid on warm off-white paper.',
    imagePrompt: 'Classical Roman marble statue bust portrait, fine red and cyan glitch scanlines, off-white background, Swiss grid typography layout, high art editorial print style.',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: Renaissance statue portrait] combined with modern Swiss typography grid, subtle RGB glitch line artifacts, high-contrast print layout, warm paper stock.`,
    createdAt: '2026-07-21'
  },
  {
    id: 'des-09',
    title: 'Glitched Botanical Etching',
    subtitle: 'archival x pixel distortion',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    category: 'GLITCHED ANTIQUITY',
    indexNumber: 9,
    vocabulary: [
      'distorted tapestry print',
      'scanline artifacting',
      'sepia tone shift',
      'pixelated ornament',
      'vintage engraving'
    ],
    aestheticDescription: '18th century botanical engraving distorted through digital VHS pixel displacement and sepia tone shifts across fine copperplate line art.',
    imagePrompt: 'Vintage 18th century botanical illustration with pixel stretch glitch distortion across center, sepia parchment paper ground, fine copperplate line art.',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: botanical etching] with pixel stretch glitching across horizontal axis, warm sepia parchment paper, copperplate engraving with digital artifact overlays.`,
    createdAt: '2026-07-20'
  },
  {
    id: 'des-10',
    title: 'Storybook Forest Diorama',
    subtitle: 'painterly x woodcut',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    category: 'ILLUSTRATED STORYBOOK',
    indexNumber: 10,
    vocabulary: [
      'painterly voxel terrain',
      'woodcut stroke texture',
      'whimsical diorama',
      'storybook color story',
      'soft rounded buttons'
    ],
    aestheticDescription: 'Charming storybook diorama scene combining traditional woodcut line work with soft 3D voxel terrain rendering in coral and sage tones.',
    imagePrompt: 'Charming storybook illustration of a cozy cottage in pine forest, diorama style with woodcut line textures, soft coral and sage palette, clean off-white background.',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: cozy forest cottage] storybook woodcut illustration aesthetic, diorama perspective, soft pastel palette, warm paper backdrop.`,
    createdAt: '2026-07-19'
  },
  {
    id: 'des-11',
    title: 'Swiss International Grid',
    subtitle: 'swiss grid x typography',
    imageUrl: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=1200&q=80',
    category: 'REFERENCE STYLES',
    indexNumber: 11,
    vocabulary: [
      'swiss typographic grid',
      'asymmetric baseline',
      'strict hairline borders',
      'monochrome layout',
      'system font stack'
    ],
    aestheticDescription: 'Reference layout demonstrating pure Swiss International Typographic Style with 12-column grid and strict hairline rules.',
    imagePrompt: 'Swiss style graphic design poster, bold black typography "SWISS GRID", red accent square, 12-column grid structure, cream background, perfectly balanced whitespace.',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: poster layout] Swiss International Typographic Style, asymmetric 12-column grid, red accent geometric shapes, strict hairline borders.`,
    createdAt: '2026-07-18'
  },
  {
    id: 'des-12',
    title: 'Cogni AI Interface',
    subtitle: 'print-tech x light streak',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    category: 'PRINT-TECH PAPER',
    indexNumber: 12,
    vocabulary: [
      'long-exposure light streak photography',
      'deep emerald dark ground',
      'subtle wireframe grid',
      'tactile pill controls',
      'mono header metadata'
    ],
    aestheticDescription: 'High-tech AI interface blending long-exposure green light streaks with dark emerald grounds and monospaced technical metadata labels.',
    imagePrompt: 'Web design for AI intelligence platform "Cogni", deep emerald green background #0B1914, high speed long exposure light streak photo artwork in center, clean monospaced UI controls.',
    brief: `IMAGE RECIPE — fill [SUBJECT]

[SUBJECT: AI workspace interface] dark emerald canvas, abstract light trail long exposure artwork, crisp white serif typography, monospaced tech metadata.`,
    createdAt: '2026-07-17'
  }
];
