
export interface Perfume {
  id: string;
  name: string;
  description: string;
  noteFamilies: string[];
  mood: string[];
  season: string[];
  occasion: string[];
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  imageUrl: string;
  price: string;
}

export const perfumes: Perfume[] = [
  {
    id: "m-001",
    name: "Olibanum & Myrrh",
    description: "A timeless, spiritual fragrance that blends the ancient warmth of frankincense with the earthy richness of myrrh.",
    noteFamilies: ["Woody", "Oriental"],
    mood: ["Grounding", "Calm"],
    season: ["Winter", "Autumn"],
    occasion: ["Evening", "Meditation"],
    topNotes: ["Bergamot", "Lemon"],
    heartNotes: ["Olibanum", "Frankincense", "Cinnamon"],
    baseNotes: ["Myrrh", "Patchouli", "Sandalwood"],
    imageUrl: "https://picsum.photos/seed/maroma-om/600/800",
    price: "$85.00"
  },
  {
    id: "m-002",
    name: "Lavender & Rosemary",
    description: "A refreshing and aromatic journey through sun-drenched herbal gardens, evoking clarity and natural freshness.",
    noteFamilies: ["Fresh", "Aromatic"],
    mood: ["Uplifting", "Focus"],
    season: ["Spring", "Summer"],
    occasion: ["Daytime", "Work"],
    topNotes: ["Lavender", "Eucalyptus"],
    heartNotes: ["Rosemary", "Sage"],
    baseNotes: ["Pine", "Cedarwood"],
    imageUrl: "https://picsum.photos/seed/maroma-lr/600/800",
    price: "$72.00"
  },
  {
    id: "m-003",
    name: "Night Jasmine",
    description: "A seductive and intoxicating floral bloom that captures the essence of a mysterious tropical night.",
    noteFamilies: ["Floral"],
    mood: ["Sensual", "Romantic"],
    season: ["Summer", "Spring"],
    occasion: ["Date Night", "Evening"],
    topNotes: ["Ylang Ylang", "Neroli"],
    heartNotes: ["Jasmine Sambac", "Tuberose"],
    baseNotes: ["Vanilla", "Musk"],
    imageUrl: "https://picsum.photos/seed/maroma-nj/600/800",
    price: "$95.00"
  },
  {
    id: "m-004",
    name: "Patchouli & Cedar",
    description: "An earthy, deep exploration of wood and soil, providing a robust and enduring scent profile for the bold.",
    noteFamilies: ["Woody", "Earthy"],
    mood: ["Confident", "Grounded"],
    season: ["Autumn", "Winter"],
    occasion: ["Daily", "Outdoor"],
    topNotes: ["Grapefruit", "Orange"],
    heartNotes: ["Cedarwood", "Vetiver"],
    baseNotes: ["Patchouli", "Amber", "Oakmoss"],
    imageUrl: "https://picsum.photos/seed/maroma-pc/600/800",
    price: "$78.00"
  },
  {
    id: "m-005",
    name: "Orange Blossom",
    description: "A bright, honeyed citrus fragrance that feels like a warm embrace from a Mediterranean orchard.",
    noteFamilies: ["Citrus", "Floral"],
    mood: ["Happy", "Bright"],
    season: ["Summer", "Spring"],
    occasion: ["Daytime", "Weekend"],
    topNotes: ["Petitgrain", "Mandarin"],
    heartNotes: ["Orange Blossom", "Rose"],
    baseNotes: ["Honey", "White Musk"],
    imageUrl: "https://picsum.photos/seed/maroma-ob/600/800",
    price: "$80.00"
  }
];

export const noteCategories = ["Woody", "Oriental", "Floral", "Citrus", "Spicy", "Fresh", "Aromatic", "Earthy"];
export const moods = ["Grounding", "Calm", "Uplifting", "Focus", "Sensual", "Romantic", "Confident", "Happy", "Bright"];
export const seasons = ["Spring", "Summer", "Autumn", "Winter"];
export const occasions = ["Daytime", "Evening", "Date Night", "Work", "Daily", "Meditation", "Outdoor", "Weekend"];
