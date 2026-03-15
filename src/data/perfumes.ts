
export interface Perfume {
  id: string;
  name: string;
  type: string;
  category: "Perfume Oil & Roll On" | "Solid Perfume" | "Aromatherapy" | "Eau de Toilette";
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
  ingredients: string[];
}

export const perfumes: Perfume[] = [
  // PERFUME OIL & ROLL ON (The Signature 12)
  {
    id: "winter-musk",
    name: "Winter Musk Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A crisp, grounding scent that captures the stillness of a winter forest. Fern and jasmine open into a heart of cool moss, before settling into a deep base of vetiver and musk.",
    maromaUrl: "https://www.maroma.com/product/maroma-perfume-winter-musk-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    topNotes: ["Fern", "Jasmine"],
    heartNotes: ["Cool Moss"],
    baseNotes: ["Vetiver", "Musk"],
    noteFamilies: ["Earthy", "Fresh"],
    warmth: 65, freshness: 40, sweetness: 35, earthiness: 70,
    season: ["Winter"], mood: ["Grounding", "Calm"], occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Jasmine", "Fern", "Moss", "Vetiver", "Musk"]
  },
  {
    id: "desert-blooms",
    name: "Desert Blooms Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Inspired by rare flowers kissed by sunlight. Bright citrus and mandarin oil lead into a balanced heart of fresh balsamic notes, ending in warm amber and patchouli.",
    maromaUrl: "https://www.maroma.com/product/desert-blooms-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-desert-bloomsm-perfume-oil-10ml-01.webp",
    topNotes: ["Sparkling Citrus", "Mandarin"],
    heartNotes: ["Balsamic Notes"],
    baseNotes: ["Warm Amber", "Patchouli"],
    noteFamilies: ["Warm", "Citrus"],
    warmth: 80, freshness: 70, sweetness: 20, earthiness: 60,
    season: ["Spring", "Summer"], mood: ["Radiant", "Uplifting"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Mandarin", "Balsamic Notes", "Amber", "Patchouli"]
  },
  {
    id: "spring-rose",
    name: "Spring Rose Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Bright, floral, and quietly powerful. Opens with sparkling citrus and light geranium, unfolding into rose absolute and green herbs, grounded by earthy vetiver.",
    maromaUrl: "https://www.maroma.com/product/spring-rose-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-spring-rose-roll-on-perfume-oil-01.webp",
    topNotes: ["Sparkling Citrus", "Geranium"],
    heartNotes: ["Rose Absolute", "Green Herbs"],
    baseNotes: ["Earthy Vetiver", "Woods"],
    noteFamilies: ["Floral", "Fresh"],
    warmth: 40, freshness: 85, sweetness: 45, earthiness: 60,
    season: ["Spring"], mood: ["Uplifting", "Elegant"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Geranium", "Rose", "Vetiver", "Citrus"]
  },
  {
    id: "mystical-sandal",
    name: "Mystical Sandal Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A quiet moment of inner delight. Vibrant citrus leads to a soft heart of rose, finishing with a warm, musky, and woody embrace of authentic sandalwood.",
    maromaUrl: "https://www.maroma.com/product/mystical-sandal-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-mystic-sandal-roll-on-perfume-oil-01.webp",
    topNotes: ["Fresh Citrus"],
    heartNotes: ["Soft Rose"],
    baseNotes: ["Sandalwood", "Amber"],
    noteFamilies: ["Woody", "Earthy"],
    warmth: 85, freshness: 25, sweetness: 30, earthiness: 70,
    season: ["Autumn", "Winter"], mood: ["Meditative", "Calm"], occasion: ["Introspection"],
    price: "₹450.00",
    ingredients: ["Amyris", "Cedarwood", "Lemon", "Rose"]
  },
  {
    id: "vanilla-passion",
    name: "Vanilla Passion Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Soft, warm, and irresistibly comforting. Creamy vanilla and sweet citrus emerge into warm spices of cinnamon and clove, with a base of smooth vanilla bean.",
    maromaUrl: "https://www.maroma.com/product/vanilla-passion-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-vanilla-passion-roll-on-perfume-oil-01.webp",
    topNotes: ["Sweet Citrus"],
    heartNotes: ["Cinnamon", "Clove"],
    baseNotes: ["Vanilla Bean", "Amber"],
    noteFamilies: ["Gourmand", "Sweet"],
    warmth: 90, freshness: 20, sweetness: 95, earthiness: 30,
    season: ["Winter"], mood: ["Comfort", "Sensual"], occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Vanilla", "Cinnamon", "Clove", "Citrus"]
  },
  {
    id: "night-blossom",
    name: "Night Blossom Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A deep, velvety floral with a sensual edge. Opulent red rose and soft tuberose create a romantic heart over a base of smoky, resinous mystic woods.",
    maromaUrl: "https://www.maroma.com/product/night-blossom-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-night-blossom-roll-on-perfume-oil-01.webp",
    topNotes: ["Red Rose"],
    heartNotes: ["Tuberose"],
    baseNotes: ["Mystic Woods", "Olibanum"],
    noteFamilies: ["Floral", "Resinous"],
    warmth: 75, freshness: 30, sweetness: 60, earthiness: 50,
    season: ["Autumn"], mood: ["Mysterious", "Elegant"], occasion: ["Night"],
    price: "₹450.00",
    ingredients: ["Rose", "Tuberose", "Olibanum", "Guaiac Wood"]
  },
  {
    id: "opium-flower",
    name: "Opium Flower Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Daring and sensual bold oriental floral. Warm cinnamon and exotic spice draw you into a heart of crimson rose and myrrh, with a smoldering base of cedarwood.",
    maromaUrl: "https://www.maroma.com/product/opium-flower-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-opium-flower-roll-on-perfume-oil-01.webp",
    topNotes: ["Warm Cinnamon", "Spice"],
    heartNotes: ["Crimson Rose", "Myrrh"],
    baseNotes: ["Cedarwood", "Amber"],
    noteFamilies: ["Spice", "Floral"],
    warmth: 95, freshness: 15, sweetness: 40, earthiness: 75,
    season: ["Winter"], mood: ["Bold", "Intoxicating"], occasion: ["Formal"],
    price: "₹450.00",
    ingredients: ["Cedarwood", "Mandarin", "Patchouli", "Cinnamon", "Myrrh", "Rose"]
  },
  {
    id: "cranberry-mist",
    name: "Cranberry Mist Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A refreshing blend of well-being and cheer. Tangy tart berries and black cherry are grounded by a base of green fern and moss for an earthy balance.",
    maromaUrl: "https://www.maroma.com/product/cranberry-mist-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-cranberry-mist-roll-on-perfume-oil-01.webp",
    topNotes: ["Tart Berries"],
    heartNotes: ["Black Cherry"],
    baseNotes: ["Fern", "Moss"],
    noteFamilies: ["Fruity", "Fresh"],
    warmth: 30, freshness: 90, sweetness: 70, earthiness: 40,
    season: ["Spring", "Summer"], mood: ["Cheerful", "Uplifting"], occasion: ["Outdoor"],
    price: "₹450.00",
    ingredients: ["Cassia", "Orange", "Vanilla", "Black Cherry", "Moss"]
  },
  {
    id: "night-jasmine",
    name: "Night Jasmine Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Captures the allure of a blooming night. Sweet floral notes of jasmine in full bloom mingle with green spice over a warm, lingering musky base.",
    maromaUrl: "https://www.maroma.com/product/night-jasmine-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-night-jasmine-roll-on-perfume-oil-01.webp",
    topNotes: ["Sweet Floral"],
    heartNotes: ["Green Spice"],
    baseNotes: ["Warm Musk"],
    noteFamilies: ["Floral"],
    warmth: 60, freshness: 70, sweetness: 80, earthiness: 30,
    season: ["Spring", "Summer"], mood: ["Alluring", "Elegant"], occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Cananga", "Elemi", "Jasmine", "Musk"]
  },
  {
    id: "strawberry-blush",
    name: "Strawberry Blush Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Playful yet elegant. Captures the sweetness of ripe strawberries with orange and peach nectar, finishing with a tropical whisper of mango.",
    maromaUrl: "https://www.maroma.com/product/strawberry-blush-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-strawberry-blush-roll-on-perfume-oil-01.webp",
    topNotes: ["Sweet Orange"],
    heartNotes: ["Peach Nectar"],
    baseNotes: ["Sweet Mango"],
    noteFamilies: ["Fruity", "Sweet"],
    warmth: 40, freshness: 80, sweetness: 95, earthiness: 10,
    season: ["Spring", "Summer"], mood: ["Playful", "Joyful"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Lavandin", "Palmarosa", "Sweet Orange", "Peach", "Mango"]
  },
  {
    id: "cherry-blossom-oil",
    name: "Cherry Blossom Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Romantic and gently uplifting. Sparkling bergamot and pink rose bloom over a velvety base of tonka bean and smooth vanilla.",
    maromaUrl: "https://www.maroma.com/product/cherry-blossom-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-cherry-blossom-roll-on-perfume-oil-01.webp",
    topNotes: ["Bergamot", "Citrus Zest"],
    heartNotes: ["Pink Rose", "Geranium"],
    baseNotes: ["Tonka Bean", "Vanilla"],
    noteFamilies: ["Floral", "Fresh"],
    warmth: 40, freshness: 80, sweetness: 50, earthiness: 20,
    season: ["Spring"], mood: ["Romantic", "Uplifting"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Bergamot", "Geranium", "Tonka Bean", "Rose", "Vanilla"]
  },
  {
    id: "exotic-patchouli",
    name: "Exotic Patchouli Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Rich, earthy, and deeply grounding. Sun-warmed soil sets the tone, giving way to smooth balsamic warmth and a lasting woody intensity.",
    maromaUrl: "https://www.maroma.com/product/exotic-patchouli-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/exotic-patchouliroll-on-p-scaled.webp",
    topNotes: ["Dry Earthy"],
    heartNotes: ["Balsamic"],
    baseNotes: ["Woods"],
    noteFamilies: ["Earthy", "Woody"],
    warmth: 80, freshness: 20, sweetness: 10, earthiness: 95,
    season: ["Autumn", "Winter"], mood: ["Grounding", "Meditative"], occasion: ["Meditation"],
    price: "₹450.00",
    ingredients: ["Himalayan Cedarwood", "Indian Tulsi", "Patchouli"]
  },

  // SOLID PERFUME
  {
    id: "solid-mystic-sandal",
    name: "Solid Perfume - Mystic Sandal",
    type: "Solid Perfume",
    category: "Solid Perfume",
    description: "A compact, long-lasting solid balm that captures the meditative essence of sandalwood. Perfect for travel and subtle re-application.",
    maromaUrl: "https://www.maroma.com/product/solid-perfume-mystic-sandal-8gms/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-mystic-sandal-roll-on-perfume-oil-01.webp",
    topNotes: ["Citrus"], heartNotes: ["Rose"], baseNotes: ["Sandalwood"],
    noteFamilies: ["Woody"],
    warmth: 80, freshness: 30, sweetness: 20, earthiness: 70,
    season: ["All Seasons"], mood: ["Meditative"], occasion: ["Daytime"],
    price: "₹350.00",
    ingredients: ["Beeswax", "Sandalwood", "Coconut Oil"]
  },

  // AROMATHERAPY
  {
    id: "aromatherapy-pulse-inspire",
    name: "Aromatherapy Pulse Point - Inspire",
    type: "Pulse Point Roll On",
    category: "Aromatherapy",
    description: "A functional aromatherapy blend designed to spark creativity and focus. Applied to pulse points for immediate sensory impact.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-inspire-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-men-elevate-cedar-lavender-solid-deodorant-50gm-01.webp",
    topNotes: ["Lemon"], heartNotes: ["Rosemary"], baseNotes: ["Frankincense"],
    noteFamilies: ["Herbal", "Citrus"],
    warmth: 50, freshness: 90, sweetness: 10, earthiness: 40,
    season: ["All Seasons"], mood: ["Inspirational"], occasion: ["Study", "Intention Setting"],
    price: "₹550.00",
    ingredients: ["Lemon", "Rosemary", "Frankincense", "Jojoba"]
  },

  // EAU DE TOILETTE / PARFUM
  {
    id: "olibanum-citrus-parfum",
    name: "Olibanum Citrus Perfume",
    type: "Eau de Parfum",
    category: "Eau de Toilette",
    description: "A sophisticated, high-projection perfume that balances the ancient resonance of Olibanum with modern, zesty citrus notes.",
    maromaUrl: "https://www.maroma.com/product/natural-olibanum-citrus-perfume-for-men-10ml-2/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-olibanum-citrus-men-100-natural-hair-body-wash-henna-leaf-fenugreek-220ml-01.webp",
    topNotes: ["Lemon", "Citrus Zest"], heartNotes: ["Marine", "Ozonic"], baseNotes: ["Olibanum", "Balsamic"],
    noteFamilies: ["Citrus", "Marine", "Resinous"],
    warmth: 45, freshness: 95, sweetness: 15, earthiness: 40,
    season: ["Spring", "Summer"], mood: ["Uplifting", "Clean"], occasion: ["Daytime"],
    price: "₹1,250.00",
    ingredients: ["Lemon", "Olibanum", "Bergamot"]
  }
];

export const noteCategories = ["Woody", "Floral", "Citrus", "Spice", "Fresh", "Earthy", "Resinous", "Gourmand", "Sweet", "Herbal", "Marine"];
export const ingredientsList = [
  "Amyris", "Aloe Vera", "Balsam Copaiba", "Basil", "Benzoin", "Bergamot", "Bitter Orange", 
  "Cananga", "Cardamom", "Cassia", "Cedarwood", "Chamomile", "Cinnamon", 
  "Clary Sage", "Clove", "Cypriol", "Elemi", "Frankincense", "Galbanum Resin", 
  "Geranium", "Grapefruit", "Grapeseed", "Guaiac Wood", "Himalayan Cedarwood", 
  "Indian Borage", "Indian Tulsi", "Jasmine", "Labdanum", "Lavandin", 
  "Lavender", "Lemon", "Lime", "Mandarin", "Neroli", "Nutmeg", "Olibanum", 
  "Orange", "Palmarosa", "Patchouli", "Peppermint", "Petitgrain", "Rockrose", 
  "Rose", "Rosemary", "Sandalwood", "Shiu", "Spikenard", "Sweet Orange", 
  "Tonka Bean", "Vanilla", "Vetiver", "Ylang Ylang", "Fern", "Moss", "Peach", "Mango", "Myrrh"
];
export const moods = ["Grounding", "Calm", "Uplifting", "Romantic", "Meditative", "Mysterious", "Bold", "Sensual", "Inspirational", "Resilient", "Cheerful", "Alluring", "Intoxicating"];
export const seasons = ["Spring", "Summer", "Autumn", "Winter", "All Seasons"];
export const occasions = ["Meditation", "Evening", "Morning Ritual", "Night", "Formal", "Outdoor", "Intention Setting", "Study", "Daytime", "Introspection"];
export const categoryList = ["Perfume Oil & Roll On", "Solid Perfume", "Aromatherapy", "Eau de Toilette"];
