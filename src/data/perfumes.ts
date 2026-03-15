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

export const categoryList = ["Perfume Oil & Roll On", "Solid Perfume", "Aromatherapy", "Eau de Toilette"];

export const noteCategories = ["Floral", "Woody", "Earthy", "Fresh", "Citrus", "Spice", "Resinous", "Gourmand", "Fruity", "Herbal", "Musk", "Green", "Sweet", "Warm"];

export const moods = ["Grounding", "Calm", "Radiant", "Uplifting", "Elegant", "Meditative", "Comfort", "Sensual", "Mysterious", "Bold", "Intoxicating", "Cheerful", "Alluring", "Joyful", "Spiritual", "Deep", "Romantic", "Inspirational", "Energizing", "Sophisticated", "Resilient", "Clean"];

export const ingredientsList = [
  "Amyris", "Balsam Copaiba", "Basil", "Benzoin", "Bergamot", "Bitter Orange", "Cananga", "Cardamom", "Cassia", "Cedarwood", "Chamomile", "Cinnamon", "Clary Sage", "Clove", "Cypriol", "Elemi", "Frankincense", "Galbanum Resin", "Geranium", "Grapefruit", "Grapeseed", "Guaiac Wood", "Himalayan Cedarwood", "Indian Borage", "Indian Tulsi", "Jasmine", "Labdanum", "Lavandin", "Lavender", "Lemon", "Lime", "Mandarin", "Neroli", "Nutmeg", "Olibanum", "Orange", "Palmarosa", "Patchouli", "Peppermint", "Petitgrain", "Rockrose", "Rose", "Rosemary", "Sandalwood", "Shiu", "Spikenard", "Sweet Orange", "Tonka Bean", "Vanilla", "Vetiver", "Ylang Ylang"
];

export const perfumes: Perfume[] = [
  // --- SIGNATURE ROLL ONS (12 CORE SCENTS) ---
  {
    id: "winter-musk-roll-on",
    name: "Winter Musk Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A crisp, grounding scent that captures the stillness of a winter forest. Fern and jasmine open into a heart of cool moss, before settling into a deep base of vetiver and musk.",
    maromaUrl: "https://www.maroma.com/product/maroma-perfume-winter-musk-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    topNotes: ["Fern", "Jasmine"],
    heartNotes: ["Cool Moss"],
    baseNotes: ["Vetiver", "Musk"],
    noteFamilies: ["Earthy", "Musk", "Green"],
    warmth: 65, freshness: 40, sweetness: 35, earthiness: 70,
    season: ["Winter"], mood: ["Grounding", "Quiet", "Deep"], occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Jasmine", "Fern", "Moss", "Vetiver", "Musk"]
  },
  {
    id: "desert-blooms-roll-on",
    name: "Desert Blooms Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Inspired by rare desert flowers kissed by sunlight. Bright citrus and mandarin oil lead into a balanced heart of fresh balsamic notes, ending in warm amber and patchouli.",
    maromaUrl: "https://www.maroma.com/product/desert-blooms-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-desert-bloomsm-perfume-oil-10ml-01.webp",
    topNotes: ["Mandarin", "Citrus"],
    heartNotes: ["Balsamic Notes"],
    baseNotes: ["Amber", "Patchouli"],
    noteFamilies: ["Warm", "Citrus", "Fresh"],
    warmth: 80, freshness: 70, sweetness: 20, earthiness: 60,
    season: ["Spring", "Summer"], mood: ["Radiant", "Uplifting", "Bright"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Mandarin", "Balsamic Notes", "Amber", "Patchouli"]
  },
  {
    id: "spring-rose-roll-on",
    name: "Spring Rose Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Bright, floral, and quietly powerful. Opens with sparkling citrus and light geranium, unfolding into rose absolute and green herbs, grounded by earthy vetiver.",
    maromaUrl: "https://www.maroma.com/product/spring-rose-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-spring-rose-roll-on-perfume-oil-01.webp",
    topNotes: ["Citrus", "Geranium"],
    heartNotes: ["Rose Absolute", "Green Herbs"],
    baseNotes: ["Vetiver", "Woods"],
    noteFamilies: ["Floral", "Fresh"],
    warmth: 40, freshness: 85, sweetness: 45, earthiness: 60,
    season: ["Spring"], mood: ["Uplifting", "Elegant", "Flowers"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Geranium", "Rose", "Vetiver", "Citrus"]
  },
  {
    id: "mystical-sandal-roll-on",
    name: "Mystical Sandal Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A quiet moment of inner delight. Vibrant citrus leads to a soft heart of rose, finishing with a warm, musky, and woody embrace of authentic sandalwood.",
    maromaUrl: "https://www.maroma.com/product/mystical-sandal-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-mystic-sandal-roll-on-perfume-oil-01.webp",
    topNotes: ["Citrus"],
    heartNotes: ["Rose"],
    baseNotes: ["Sandalwood", "Amber"],
    noteFamilies: ["Woody", "Warm", "Earthy"],
    warmth: 85, freshness: 25, sweetness: 30, earthiness: 70,
    season: ["Autumn", "Winter"], mood: ["Meditative", "Calm", "Temple"], occasion: ["Introspection"],
    price: "₹450.00",
    ingredients: ["Amyris", "Cedarwood", "Lemon", "Rose", "Sandalwood"]
  },
  {
    id: "vanilla-passion-roll-on",
    name: "Vanilla Passion Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Soft, warm, and irresistibly comforting. Creamy vanilla and sweet citrus emerge into warm spices of cinnamon and clove, with a base of smooth vanilla bean.",
    maromaUrl: "https://www.maroma.com/product/vanilla-passion-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-vanilla-passion-roll-on-perfume-oil-01.webp",
    topNotes: ["Vanilla Fruit", "Citrus"],
    heartNotes: ["Cinnamon", "Clove"],
    baseNotes: ["Vanilla Bean", "Amber"],
    noteFamilies: ["Gourmand", "Sweet", "Spice"],
    warmth: 90, freshness: 20, sweetness: 95, earthiness: 30,
    season: ["Winter"], mood: ["Comfort", "Sensual", "Sweet"], occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Vanilla", "Cinnamon", "Clove", "Citrus"]
  },
  {
    id: "night-blossom-roll-on",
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
    season: ["Autumn"], mood: ["Mysterious", "Elegant", "Deep"], occasion: ["Night"],
    price: "₹450.00",
    ingredients: ["Rose", "Tuberose", "Olibanum", "Guaiac Wood"]
  },
  {
    id: "opium-flower-roll-on",
    name: "Opium Flower Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Daring and sensual bold oriental floral. Warm cinnamon and exotic spice draw you into a heart of crimson rose and myrrh, with a smoldering base of cedarwood.",
    maromaUrl: "https://www.maroma.com/product/opium-flower-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-opium-flower-roll-on-perfume-oil-01.webp",
    topNotes: ["Cinnamon", "Spice"],
    heartNotes: ["Crimson Rose", "Myrrh"],
    baseNotes: ["Cedarwood", "Amber"],
    noteFamilies: ["Spice", "Resinous", "Floral"],
    warmth: 95, freshness: 15, sweetness: 40, earthiness: 75,
    season: ["Winter"], mood: ["Bold", "Intoxicating", "Mystical"], occasion: ["Formal"],
    price: "₹450.00",
    ingredients: ["Cedarwood", "Mandarin", "Patchouli", "Cinnamon", "Myrrh", "Rose"]
  },
  {
    id: "cranberry-mist-roll-on",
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
    season: ["Spring", "Summer"], mood: ["Cheerful", "Uplifting", "Vibrant"], occasion: ["Outdoor"],
    price: "₹450.00",
    ingredients: ["Cassia", "Orange", "Vanilla", "Black Cherry", "Moss"]
  },
  {
    id: "night-jasmine-roll-on",
    name: "Night Jasmine Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Captures the allure of a blooming night. Sweet floral notes of jasmine in full bloom mingle with green spice over a warm, lingering musky base.",
    maromaUrl: "https://www.maroma.com/product/night-jasmine-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-night-jasmine-roll-on-perfume-oil-01.webp",
    topNotes: ["Sweet Floral"],
    heartNotes: ["Green Spice"],
    baseNotes: ["Warm Musk"],
    noteFamilies: ["Floral", "Green"],
    warmth: 60, freshness: 70, sweetness: 80, earthiness: 30,
    season: ["Spring", "Summer"], mood: ["Alluring", "Elegant", "Romantic"], occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Cananga", "Elemi", "Jasmine", "Musk"]
  },
  {
    id: "strawberry-blush-roll-on",
    name: "Strawberry Blush Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Playful yet elegant. Captures the sweetness of ripe strawberries with orange and peach nectar, finishing with a tropical whisper of mango.",
    maromaUrl: "https://www.maroma.com/product/strawberry-blush-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-strawberry-blush-roll-on-perfume-oil-01.webp",
    topNotes: ["Sweet Orange"],
    heartNotes: ["Peach"],
    baseNotes: ["Mango"],
    noteFamilies: ["Fruity", "Sweet"],
    warmth: 40, freshness: 80, sweetness: 95, earthiness: 10,
    season: ["Spring", "Summer"], mood: ["Playful", "Joyful"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Lavandin", "Palmarosa", "Sweet Orange", "Peach", "Mango"]
  },
  {
    id: "cherry-blossom-roll-on",
    name: "Cherry Blossom Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Romantic and gently uplifting. Sparkling bergamot and pink rose bloom over a velvety base of tonka bean and smooth vanilla.",
    maromaUrl: "https://www.maroma.com/product/cherry-blossom-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-cherry-blossom-roll-on-perfume-oil-01.webp",
    topNotes: ["Bergamot"],
    heartNotes: ["Pink Rose", "Geranium"],
    baseNotes: ["Tonka Bean", "Vanilla"],
    noteFamilies: ["Floral", "Fresh", "Gourmand"],
    warmth: 40, freshness: 80, sweetness: 50, earthiness: 20,
    season: ["Spring"], mood: ["Romantic", "Uplifting", "Soft"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Bergamot", "Geranium", "Tonka Bean", "Rose", "Vanilla"]
  },
  {
    id: "exotic-patchouli-roll-on",
    name: "Exotic Patchouli Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Rich, earthy, and deeply grounding. Sun-warmed soil sets the tone, giving way to smooth balsamic warmth and a lasting woody intensity.",
    maromaUrl: "https://www.maroma.com/product/exotic-patchouli-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/exotic-patchouliroll-on-p-scaled.webp",
    topNotes: ["Earthy Notes"],
    heartNotes: ["Patchouli"],
    baseNotes: ["Himalayan Cedarwood"],
    noteFamilies: ["Earthy", "Woody", "Warm"],
    warmth: 80, freshness: 20, sweetness: 10, earthiness: 95,
    season: ["Autumn", "Winter"], mood: ["Grounding", "Meditative", "Mystic"], occasion: ["Meditation"],
    price: "₹450.00",
    ingredients: ["Himalayan Cedarwood", "Indian Tulsi", "Patchouli"]
  },

  // --- ADDITIONAL FRAGRANCES ---
  {
    id: "golden-amber-roll-on",
    name: "Golden Amber Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Radiant and grounding. Rich fruity citrus opens into a tropical floral heart, settling into smooth woody amber and labdanum.",
    maromaUrl: "https://www.maroma.com/product/golden-amber-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-golden-amber-roll-on-perfume-oil-01.webp",
    topNotes: ["Citrus"],
    heartNotes: ["Tropical Floral"],
    baseNotes: ["Amber", "Labdanum"],
    noteFamilies: ["Warm", "Resinous"],
    warmth: 90, freshness: 30, sweetness: 50, earthiness: 60,
    season: ["Autumn"], mood: ["Radiant", "Calm"], occasion: ["Evening"],
    price: "₹450.00",
    ingredients: ["Cypriol", "Labdanum", "Orange"]
  },
  {
    id: "wild-pomegranate-roll-on",
    name: "Wild Pomegranate Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A bold, captivating fragrance that celebrates the luscious depth of Pomegranate. Juicy, ruby-red notes open with a sparkling brightness.",
    maromaUrl: "https://www.maroma.com/product/wild-pomegranate-roll-on-perfume-oil/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-wild-pomegranate-roll-on-perfume-oil-01.webp",
    topNotes: ["Red Cherry"],
    heartNotes: ["Peach"],
    baseNotes: ["Green Apple"],
    noteFamilies: ["Fruity"],
    warmth: 35, freshness: 85, sweetness: 90, earthiness: 10,
    season: ["Summer"], mood: ["Playful"], occasion: ["Daytime"],
    price: "₹450.00",
    ingredients: ["Benzoin", "Lime", "Tonka Bean"]
  },
  {
    id: "lavender-roll-on",
    name: "Lavender Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "A timeless herbal classic. Fresh, floral, and deeply relaxing, capturing the essence of lavender fields at sunset.",
    maromaUrl: "https://www.maroma.com/product/maroma-perfume-lavender-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-lavender-roll-on-perfume-oil-01.webp",
    topNotes: ["Lavender"],
    heartNotes: ["Bergamot"],
    baseNotes: ["Moss"],
    noteFamilies: ["Herbal", "Fresh", "Floral"],
    warmth: 40, freshness: 85, sweetness: 20, earthiness: 30,
    season: ["Spring", "Summer"], mood: ["Calm", "Peaceful", "Clean"], occasion: ["Night"],
    price: "₹450.00",
    ingredients: ["Lavender", "Bergamot", "Moss"]
  },
  {
    id: "sandalwood-roll-on",
    name: "Sandalwood Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Spiritual and deep. A rich, creamy wood scent that resonates with ancient wisdom and inner strength.",
    maromaUrl: "https://www.maroma.com/product/maroma-perfume-sandalwood-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-mystic-sandal-roll-on-perfume-oil-01.webp",
    topNotes: ["Sandalwood"],
    heartNotes: ["Cedarwood"],
    baseNotes: ["Amyris"],
    noteFamilies: ["Woody", "Earthy"],
    warmth: 85, freshness: 25, sweetness: 30, earthiness: 70,
    season: ["Autumn", "Winter"], mood: ["Spiritual", "Meditative", "Deep"], occasion: ["Meditation"],
    price: "₹450.00",
    ingredients: ["Sandalwood", "Cedarwood", "Amyris"]
  },
  {
    id: "vetiver-roll-on",
    name: "Vetiver Roll On",
    type: "Perfume Oil",
    category: "Perfume Oil & Roll On",
    description: "Smoky, earthy, and powerful. Rooted in the soil, this scent provides an uncompromising foundation of character.",
    maromaUrl: "https://www.maroma.com/product/maroma-perfume-vetiver-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-vetiver-roll-on-perfume-oil-01.webp",
    topNotes: ["Vetiver"],
    heartNotes: ["Patchouli"],
    baseNotes: ["Black Pepper"],
    noteFamilies: ["Earthy", "Woody"],
    warmth: 70, freshness: 35, sweetness: 15, earthiness: 95,
    season: ["Autumn", "Winter"], mood: ["Grounding", "Deep", "Roots"], occasion: ["Meditation"],
    price: "₹450.00",
    ingredients: ["Vetiver", "Patchouli", "Black Pepper"]
  },

  // --- SOLID PERFUMES ---
  {
    id: "solid-perfume-mystic-sandal",
    name: "Solid Perfume - Mystic Sandal",
    type: "Solid Perfume",
    category: "Solid Perfume",
    description: "A compact, long-lasting solid balm version of the classic Sandalwood scent.",
    maromaUrl: "https://www.maroma.com/product/solid-perfume-mystic-sandal-8gms/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-mystic-sandal-roll-on-perfume-oil-01.webp",
    topNotes: ["Sandalwood"],
    heartNotes: ["Rose"],
    baseNotes: ["Wax"],
    noteFamilies: ["Woody"],
    warmth: 80, freshness: 30, sweetness: 20, earthiness: 70,
    season: ["All Seasons"], mood: ["Meditative"], occasion: ["Travel"],
    price: "₹350.00",
    ingredients: ["Beeswax", "Sandalwood", "Coconut Oil"]
  },
  {
    id: "solid-perfume-opium-flower",
    name: "Solid Perfume - Opium Flower",
    type: "Solid Perfume",
    category: "Solid Perfume",
    description: "The bold, oriental warmth of Opium Flower in a skin-nourishing solid base.",
    maromaUrl: "https://www.maroma.com/product/solid-perfume-opium-flower-8gms/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-opium-flower-roll-on-perfume-oil-01.webp",
    topNotes: ["Spice"],
    heartNotes: ["Myrrh"],
    baseNotes: ["Resin"],
    noteFamilies: ["Spice", "Resinous"],
    warmth: 95, freshness: 15, sweetness: 40, earthiness: 75,
    season: ["Winter"], mood: ["Bold"], occasion: ["Evening"],
    price: "₹350.00",
    ingredients: ["Beeswax", "Myrrh", "Spice Oils"]
  },
  {
    id: "solid-perfume-wild-pomegranate",
    name: "Solid Perfume - Wild Pomegranate",
    type: "Solid Perfume",
    category: "Solid Perfume",
    description: "A succulent, fruity solid perfume that lingers with tart sweetness.",
    maromaUrl: "https://www.maroma.com/product/solid-perfume-wild-pomegranate-8gms/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-wild-pomegranate-roll-on-perfume-oil-01.webp",
    topNotes: ["Red Cherry"],
    heartNotes: ["Peach"],
    baseNotes: ["Fruit Musk"],
    noteFamilies: ["Fruity"],
    warmth: 35, freshness: 85, sweetness: 90, earthiness: 10,
    season: ["Summer"], mood: ["Playful"], occasion: ["Daytime"],
    price: "₹350.00",
    ingredients: ["Beeswax", "Red Cherry", "Peach"]
  },

  // --- AROMATHERAPY ---
  {
    id: "aromatherapy-inspire",
    name: "Aromatherapy - Inspire",
    type: "Pulse Point Roll On",
    category: "Aromatherapy",
    description: "Spark creativity and focus with a blend of Lemon and Frankincense.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-inspire-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-men-elevate-cedar-lavender-solid-deodorant-50gm-01.webp",
    topNotes: ["Lemon"],
    heartNotes: ["Frankincense"],
    baseNotes: ["Rosemary"],
    noteFamilies: ["Citrus", "Herbal"],
    warmth: 50, freshness: 90, sweetness: 10, earthiness: 40,
    season: ["All Seasons"], mood: ["Inspirational", "Clean"], occasion: ["Study"],
    price: "₹550.00",
    ingredients: ["Lemon", "Rosemary", "Frankincense"]
  },
  {
    id: "aromatherapy-recharge",
    name: "Aromatherapy - Recharge",
    type: "Pulse Point Roll On",
    category: "Aromatherapy",
    description: "Revitalize your energy with zesty Peppermint and Orange.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-recharge-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-men-elevate-cedar-lavender-solid-deodorant-50gm-01.webp",
    topNotes: ["Peppermint"],
    heartNotes: ["Orange"],
    baseNotes: ["Cedarwood"],
    noteFamilies: ["Fresh", "Minty"],
    warmth: 40, freshness: 95, sweetness: 20, earthiness: 50,
    season: ["All Seasons"], mood: ["Energizing"], occasion: ["Afternoon"],
    price: "₹550.00",
    ingredients: ["Peppermint", "Orange", "Cedarwood"]
  },

  // --- EAU DE TOILETTE ---
  {
    id: "cedar-lavender-edt",
    name: "Cedar Lavender Perfume for Men",
    type: "Eau de Toilette",
    category: "Eau de Toilette",
    description: "A classic, sophisticated masculine scent that blends lavender with Himalayan cedarwood.",
    maromaUrl: "https://www.maroma.com/product/natural-cedar-lavender-perfume-for-men-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-cedar-lavender-men-100-natural-hair-body-wash-henna-leaf-fenugreek-220ml-01.webp",
    topNotes: ["Lavender"],
    heartNotes: ["Himalayan Cedarwood"],
    baseNotes: ["Geranium"],
    noteFamilies: ["Woody", "Herbal"],
    warmth: 60, freshness: 85, sweetness: 10, earthiness: 70,
    season: ["Spring"], mood: ["Sophisticated"], occasion: ["Work"],
    price: "₹1,250.00",
    ingredients: ["Lavender", "Himalayan Cedarwood", "Geranium"]
  },
  {
    id: "tonka-vetiver-edt",
    name: "Tonka Vetiver Perfume for Men",
    type: "Eau de Toilette",
    category: "Eau de Toilette",
    description: "A deep, smoky Vetiver balanced by the creamy sweetness of Tonka Bean.",
    maromaUrl: "https://www.maroma.com/product/natural-tonka-vetiver-perfume-for-men-10ml/",
    imageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-men-elevate-cedar-lavender-solid-deodorant-50gm-01.webp",
    topNotes: ["Vetiver"],
    heartNotes: ["Tonka Bean"],
    baseNotes: ["Bergamot"],
    noteFamilies: ["Woody", "Gourmand"],
    warmth: 40, freshness: 75, sweetness: 50, earthiness: 85,
    season: ["Winter"], mood: ["Resilient"], occasion: ["Formal"],
    price: "₹1,250.00",
    ingredients: ["Vetiver", "Tonka Bean", "Bergamot"]
  }
];
