
export interface Perfume {
  id: string;
  name: string;
  type: string;
  description: string;
  maromaUrl: string;
  imageUrl: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  noteFamilies: string[];
  warmth: number;
  freshness: number;
  sweetness: number;
  earthiness: number;
  season: string[];
  mood: string[];
  occasion: string[];
  price: string;
  ingredients?: string[];
}

export const perfumes: Perfume[] = [
  {
    id: "spring-rose",
    name: "Spring Rose Roll On",
    type: "Perfume Oil",
    description: "Bright, floral, and quietly powerful, Spring Rose opens with sparkling Citrus and light Geranium, awakening the senses with a fresh, uplifting brightness.",
    maromaUrl: "https://www.maroma.com/product/spring-rose-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-spring-rose-roll-on-perfume-oil-01.webp",
    topNotes: ["Sparkling Citrus", "Light Geranium"],
    heartNotes: ["Rose Absolute", "Green Herbs"],
    baseNotes: ["Earthy Vetiver", "Dry Woods"],
    noteFamilies: ["Floral", "Fresh"],
    warmth: 40,
    freshness: 85,
    sweetness: 45,
    earthiness: 60,
    season: ["Spring"],
    mood: ["Uplifting", "Elegant"],
    occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Geranium", "Rose", "Vetiver"]
  },
  {
    id: "mystical-sandal",
    name: "Mystical Sandal Roll On",
    type: "Perfume Oil",
    description: "A fragrance that imbues a quiet moment of inner delight. It begins with a burst of fresh citrus, bright and invigorating, before unfolding into soft rose.",
    maromaUrl: "https://www.maroma.com/product/mystical-sandal-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-mystic-sandal-roll-on-perfume-oil-01.webp",
    topNotes: ["Fresh Citrus"],
    heartNotes: ["Soft Rose"],
    baseNotes: ["Sandalwood", "Amber"],
    noteFamilies: ["Woody", "Earthy"],
    warmth: 85,
    freshness: 25,
    sweetness: 30,
    earthiness: 70,
    season: ["Autumn", "Winter"],
    mood: ["Meditative", "Calm"],
    occasion: ["Introspection"],
    price: "₹450.00",
    ingredients: ["Amyris", "Cedarwood", "Lemon"]
  },
  {
    id: "vanilla-passion",
    name: "Vanilla Passion Roll On",
    type: "Perfume Oil",
    description: "Soft, warm, and irresistibly comforting, Vanilla Passion wraps you in pure indulgence with creamy Vanilla and subtle spices.",
    maromaUrl: "https://www.maroma.com/product/vanilla-passion-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-vanilla-passion-roll-on-perfume-oil-01.webp",
    topNotes: ["Sweet Citrus"],
    heartNotes: ["Cinnamon", "Clove"],
    baseNotes: ["Vanilla Bean", "Amber"],
    noteFamilies: ["Gourmand", "Sweet"],
    warmth: 90,
    freshness: 20,
    sweetness: 95,
    earthiness: 30,
    season: ["Winter"],
    mood: ["Comfort", "Sensual"],
    occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Vanilla", "Cinnamon", "Clove"]
  },
  {
    id: "night-blossom",
    name: "Night Blossom Roll On",
    type: "Perfume Oil",
    description: "A deep, velvety floral with a sensual edge, opening with the richness of red rose and soft tuberose.",
    maromaUrl: "https://www.maroma.com/product/night-blossom-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-night-blossom-roll-on-perfume-oil-01.webp",
    topNotes: ["Red Rose"],
    heartNotes: ["Tuberose"],
    baseNotes: ["Mystic Woods", "Olibanum"],
    noteFamilies: ["Floral", "Resinous"],
    warmth: 75,
    freshness: 30,
    sweetness: 60,
    earthiness: 50,
    season: ["Autumn"],
    mood: ["Mysterious", "Elegant"],
    occasion: ["Night"],
    price: "₹450.00",
    ingredients: ["Rose", "Tuberose", "Olibanum", "Guaiac Wood"]
  },
  {
    id: "opium-flower",
    name: "Opium Flower Roll On",
    type: "Perfume Oil",
    description: "Daring and sensual, Opium Flower is a bold oriental floral infused with warmth and exotic spice.",
    maromaUrl: "https://www.maroma.com/product/opium-flower-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-opium-flower-roll-on-perfume-oil-01.webp",
    topNotes: ["Cinnamon", "Spice"],
    heartNotes: ["Crimson Rose"],
    baseNotes: ["Cedarwood", "Myrrh"],
    noteFamilies: ["Spice", "Floral"],
    warmth: 95,
    freshness: 15,
    sweetness: 40,
    earthiness: 75,
    season: ["Winter"],
    mood: ["Bold", "Intoxicating"],
    occasion: ["Formal"],
    price: "₹450.00",
    ingredients: ["Cedarwood", "Mandarin", "Patchouli"]
  },
  {
    id: "golden-amber",
    name: "Golden Amber Roll On",
    type: "Perfume Oil",
    description: "Radiant and grounding, Golden Amber opens with rich, fruity citrus before settling into a warm, calming embrace.",
    maromaUrl: "https://www.maroma.com/product/golden-amber-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-golden-amber-roll-on-perfume-oil-01.webp",
    topNotes: ["Fruity Citrus"],
    heartNotes: ["Tropical Floral"],
    baseNotes: ["Woody Amber", "Labdanum"],
    noteFamilies: ["Warm", "Resinous"],
    warmth: 90,
    freshness: 30,
    sweetness: 50,
    earthiness: 60,
    season: ["Autumn"],
    mood: ["Radiant", "Calming"],
    occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Cypriol", "Labdanum", "Orange"]
  },
  {
    id: "sandalwood-gel",
    name: "Sandalwood Shower Gel",
    type: "Body Care",
    description: "A comforting body cleanser that envelops skin in a warm Sandalwood, woody lather while cleansing without dryness.",
    maromaUrl: "https://www.maroma.com/product/sandalwood-shower-gel-100ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2026/03/auroville-maroma-body-care-natural-sandalwood-shower-gel-organic-coconut-oil-01-scaled.webp",
    topNotes: ["Sandalwood"],
    heartNotes: ["Brahmi", "Turmeric"],
    baseNotes: ["Coconut Oil"],
    noteFamilies: ["Woody", "Fresh"],
    warmth: 70,
    freshness: 60,
    sweetness: 20,
    earthiness: 80,
    season: ["All Seasons"],
    mood: ["Grounding", "Soothing"],
    occasion: ["Morning Ritual"],
    price: "₹350.00",
    ingredients: ["Bergamot", "Geranium", "Lavender", "Rosemary", "Coconut", "Turmeric"]
  }
];

export const noteCategories = ["Woody", "Floral", "Citrus", "Spice", "Fresh", "Earthy", "Resinous", "Gourmand", "Sweet"];
export const ingredientsList = ["Amyris", "Benzoin", "Bergamot", "Cananga", "Cedarwood", "Cinnamon", "Clove", "Coconut", "Cypriol", "Elemi", "Geranium", "Guaiac Wood", "Jasmine", "Labdanum", "Lavender", "Lemon", "Mandarin", "Olibanum", "Orange", "Patchouli", "Rose", "Rosemary", "Sandalwood", "Turmeric", "Vanilla", "Vetiver"];
export const moods = ["Grounding", "Calm", "Uplifting", "Romantic", "Meditative", "Mysterious", "Bold", "Sensual"];
export const seasons = ["Spring", "Summer", "Autumn", "Winter", "All Seasons"];
export const occasions = ["Meditation", "Evening", "Morning Ritual", "Night", "Formal", "Outdoor"];
