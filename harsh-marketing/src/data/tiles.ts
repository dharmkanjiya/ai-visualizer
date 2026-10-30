export interface TileItem {
  id: string;
  name: string;
  category: "Marble" | "Wooden" | "Ceramic" | "Glossy" | "Stone";
  dimensions: string;
  finish: "Polished" | "Matte" | "Honed" | "Glossy" | "Textured" | "Satin";
  colorTone: string;
  image: string;
  fallbackGradient: string;
  description: string;
  idealFor: string;
}

export const TILE_COLLECTIONS: TileItem[] = [
  // Marble Tiles
  {
    id: "marble-calacatta",
    name: "Calacatta Gold Supreme",
    category: "Marble",
    dimensions: "120 × 240 cm",
    finish: "Polished",
    colorTone: "Warm White & Subtle Gold Veins",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#F7F5F0] via-[#EDE6D6] to-[#DFCBB5]",
    description: "Iconic Italian marble styling with sweeping honey-gold and warm amber veining across a radiant white field.",
    idealFor: "Luxury Living Rooms, Grand Foyers, Master Baths",
  },
  {
    id: "marble-statuario",
    name: "Royal Statuario Imperial",
    category: "Marble",
    dimensions: "80 × 160 cm",
    finish: "Polished",
    colorTone: "Crisp Pure White & Charcoal Veining",
    image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#FFFFFF] via-[#F0F0F0] to-[#D5D5D5]",
    description: "Timeless Carrara marble aesthetic featuring bold, sculptural charcoal-grey veining with mirror-like polish.",
    idealFor: "Feature Accent Walls, Penthouse Bathrooms, Hallways",
  },
  {
    id: "marble-nero",
    name: "Nero Marquina Velvet",
    category: "Marble",
    dimensions: "60 × 120 cm",
    finish: "Satin",
    colorTone: "Deep Charcoal Black & Fine White Veins",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#1F1F1F] via-[#2A2A2A] to-[#141414]",
    description: "Dramatic midnight black Spanish marble contrast laced with lightning-thin crystallized calcite lines.",
    idealFor: "Modern Powder Rooms, Bar Counters, Statement Floors",
  },

  // Wooden Tiles
  {
    id: "wood-scandi-oak",
    name: "Scandinavian White Oak",
    category: "Wooden",
    dimensions: "20 × 120 cm Plank",
    finish: "Matte",
    colorTone: "Light Honey Beige",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#EADEC9] via-[#DECBB1] to-[#CCAFA0]",
    description: "Organic Nordic timber grain with soft tactile texture, bringing effortless warmth and acoustic softness.",
    idealFor: "Bedrooms, Minimalist Lounges, Home Studios",
  },
  {
    id: "wood-smoked-walnut",
    name: "Smoked French Walnut",
    category: "Wooden",
    dimensions: "20 × 120 cm Plank",
    finish: "Satin",
    colorTone: "Deep Mocha Brown & Amber",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#5B4033] via-[#483226] to-[#342217]",
    description: "Rich, multi-tonal smoked walnut graining capturing the stately dignity of traditional European parquet.",
    idealFor: "Executive Studies, Master Suites, Dining Rooms",
  },
  {
    id: "wood-teak-chevron",
    name: "Royal Teak Chevron",
    category: "Wooden",
    dimensions: "15 × 90 cm Chevron",
    finish: "Textured",
    colorTone: "Warm Golden Amber",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#BF8D58] via-[#A87441] to-[#8F5F31]",
    description: "Precision-cut chevron planks that add geometric motion and architectural rhythm to open-plan interiors.",
    idealFor: "Living Rooms, Penthouse Corridors, Boutique Spaces",
  },

  // Ceramic Tiles
  {
    id: "ceramic-artisan-sand",
    name: "Artisan Sand Dune",
    category: "Ceramic",
    dimensions: "60 × 60 cm",
    finish: "Matte",
    colorTone: "Warm Beige & Soft Clay",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#F5EFE6] via-[#E8DEC8] to-[#D5C7AF]",
    description: "Handcrafted earthenware touch with micro-relief surface, imparting understated Mediterranean serenity.",
    idealFor: "Open Kitchens, Breakfast Nooks, Coastal Bathrooms",
  },
  {
    id: "ceramic-terracotta",
    name: "Moroccan Warm Terracotta",
    category: "Ceramic",
    dimensions: "30 × 30 cm",
    finish: "Matte",
    colorTone: "Earthy Ochre & Rust",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#D9825B] via-[#C56B43] to-[#B0532E]",
    description: "Kiln-baked natural terracotta hues with artisanal edges that infuse sunlit organic charm into any space.",
    idealFor: "Courtyards, Kitchen Splashbacks, Sunrooms",
  },

  // Glossy Tiles
  {
    id: "glossy-opal-pearl",
    name: "Opal Pearl Luminescence",
    category: "Glossy",
    dimensions: "80 × 160 cm",
    finish: "Glossy",
    colorTone: "Iridescent Ivory & Champagne",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#FFFDF9] via-[#F4EFE6] to-[#E3D9C6]",
    description: "High-spec vitreous enamel glaze reflecting ambient natural light to maximize visual room volume and elegance.",
    idealFor: "Light-filled Living Areas, Hotel-style Bathrooms",
  },
  {
    id: "glossy-amber-onyx",
    name: "Imperial Amber Onyx",
    category: "Glossy",
    dimensions: "120 × 120 cm",
    finish: "Glossy",
    colorTone: "Translucent Honey & Gold Swirls",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#F3D59B] via-[#DFB86B] to-[#BF923B]",
    description: "Hypnotic concentric waves of crystalline amber with high-gloss depth reminiscent of backlit precious gemstone.",
    idealFor: "Feature Walls, Spa Bathrooms, VIP Lounges",
  },

  // Stone Tiles
  {
    id: "stone-roman-travertine",
    name: "Roman Travertine Honed",
    category: "Stone",
    dimensions: "60 × 120 cm",
    finish: "Honed",
    colorTone: "Silky Warm Cream & Earth Pores",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#F0ECE1] via-[#E2DAC8] to-[#CEC3AC]",
    description: "Porous architectural limestone cross-cut to reveal delicate linear mineral deposits with velvet-smooth touch.",
    idealFor: "Spa Ensuites, Modern Villas, Terrace Transitions",
  },
  {
    id: "stone-charcoal-slate",
    name: "Pietra Charcoal Slate",
    category: "Stone",
    dimensions: "80 × 80 cm",
    finish: "Textured",
    colorTone: "Volcanic Graphite & Pewter",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    fallbackGradient: "from-[#3A3D40] via-[#2D2F32] to-[#1E2022]",
    description: "Deep cleft natural slate with tactile grip and earthy mineral depth, grounding contemporary architectural forms.",
    idealFor: "Minimalist Kitchens, Indoor-Outdoor Patios, Wet Rooms",
  },
];

export const SAMPLE_ROOMS = [
  {
    id: "room-living-modern",
    name: "Contemporary Grand Salon",
    type: "Living Room",
    aspectRatio: "16/9",
    originalImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    defaultTileId: "marble-calacatta",
    description: "Spacious sunlit open living area with floor-to-ceiling glass and minimalist bespoke furniture.",
  },
  {
    id: "room-bath-master",
    name: "Palatial Master Ensuite",
    type: "Bathroom",
    aspectRatio: "4/3",
    originalImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85",
    defaultTileId: "glossy-amber-onyx",
    description: "Freestanding stone bathtub with ambient cove lighting and dual architectural vanity niches.",
  },
  {
    id: "room-kitchen-chef",
    name: "Gourmet Island Kitchen",
    type: "Kitchen",
    aspectRatio: "16/9",
    originalImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
    defaultTileId: "ceramic-artisan-sand",
    description: "Sleek European cabinetry, central dining counter, and natural morning light orientation.",
  },
  {
    id: "room-bedroom-suite",
    name: "Minimalist Sanctuary Suite",
    type: "Bedroom",
    aspectRatio: "16/9",
    originalImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85",
    defaultTileId: "wood-scandi-oak",
    description: "Serene bedroom with warm organic textures, low-profile bedframe, and garden courtyard view.",
  },
];
