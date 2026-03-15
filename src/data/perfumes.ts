
export interface Perfume {
  id: string;
  name: string;
  description: string;
  maromaUrl: string;
  mainImageUrl: string;
  category: "Perfume Oil & Roll On" | "Solid Perfume" | "Aromatherapy" | "Eau de Toilette";
  warmth: number;
  freshness: number;
  sweetness: number;
  earthiness: number;
  ingredients: string[];
  noteFamilies: string[];
  topNotes?: string[];
  heartNotes?: string[];
  baseNotes?: string[];
  price?: string;
}

export const categoryList = ["Perfume Oil & Roll On", "Solid Perfume", "Aromatherapy", "Eau de Toilette"];

export const noteCategories = ["Floral", "Woody", "Earthy", "Fresh", "Citrus", "Spice", "Resinous", "Gourmand", "Fruity", "Herbal", "Musk", "Green", "Sweet", "Warm", "Minty"];

export const moods = ["Grounding", "Calm", "Radiant", "Uplifting", "Elegant", "Meditative", "Comfort", "Sensual", "Mysterious", "Bold", "Intoxicating", "Cheerful", "Alluring", "Joyful", "Spiritual", "Deep", "Romantic", "Inspirational", "Energizing", "Sophisticated", "Resilient", "Clean"];

export const ingredientsList = [
  "Amyris", "Balsam Copaiba", "Basil", "Benzoin", "Bergamot", "Bitter Orange", "Cananga", "Cardamom", "Cassia", "Cedarwood", "Chamomile", "Cinnamon", "Clary Sage", "Clove", "Cypriol", "Elemi", "Frankincense", "Galbanum Resin", "Geranium", "Grapefruit", "Grapeseed", "Guaiac Wood", "Himalayan Cedarwood", "Indian Borage", "Indian Tulsi", "Jasmine", "Labdanum", "Lavandin", "Lavender", "Lemon", "Lime", "Mandarin", "Neroli", "Nutmeg", "Olibanum", "Orange", "Palmarosa", "Patchouli", "Peppermint", "Petitgrain", "Rockrose", "Rose", "Rosemary", "Sandalwood", "Shiu", "Spikenard", "Sweet Orange", "Tonka Bean", "Vanilla", "Vetiver", "Ylang Ylang"
];

export const perfumes: Perfume[] = [
  {
    id: "winter-musk-roll-on",
    name: "Winter Musk Roll On",
    description: "A crisp, grounding 100% natural scent that captures the stillness of a winter forest. Fern and jasmine open into a heart of cool moss, before settling into a deep base of vetiver and musk.",
    maromaUrl: "https://www.maroma.com/product/maroma-perfume-winter-musk-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 65, freshness: 40, sweetness: 35, earthiness: 70,
    ingredients: ["Jasmine", "Fern", "Moss", "Vetiver", "Musk"],
    noteFamilies: ["Musk", "Earthy", "Green"],
    topNotes: ["Fern", "Jasmine"], heartNotes: ["Cool Moss"], baseNotes: ["Vetiver", "Musk"],
    price: "₹450.00"
  },
  {
    id: "desert-blooms-roll-on",
    name: "Desert Blooms Roll On",
    description: "Inspired by rare desert flowers kissed by sunlight. This 100% natural blend uses bright citrus and mandarin oil leading into a balanced heart of fresh balsamic notes, ending in warm amber and patchouli.",
    maromaUrl: "https://www.maroma.com/product/desert-blooms-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-desert-bloomsm-perfume-oil-10ml-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 80, freshness: 70, sweetness: 20, earthiness: 60,
    ingredients: ["Mandarin", "Balsamic Notes", "Amber", "Patchouli"],
    noteFamilies: ["Warm", "Citrus", "Fresh"],
    topNotes: ["Mandarin", "Citrus"], heartNotes: ["Balsamic Notes"], baseNotes: ["Amber", "Patchouli"],
    price: "₹450.00"
  },
  {
    id: "spring-rose-roll-on",
    name: "Spring Rose Roll On",
    description: "Bright, floral, and quietly powerful. 100% natural fragrance that opens with sparkling citrus and light geranium, unfolding into rose absolute and green herbs, grounded by earthy vetiver.",
    maromaUrl: "https://www.maroma.com/product/spring-rose-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-spring-rose-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 40, freshness: 85, sweetness: 45, earthiness: 60,
    ingredients: ["Geranium", "Rose", "Vetiver", "Citrus"],
    noteFamilies: ["Floral", "Fresh"],
    topNotes: ["Citrus", "Geranium"], heartNotes: ["Rose Absolute"], baseNotes: ["Vetiver"],
    price: "₹450.00"
  },
  {
    id: "mystical-sandal-roll-on",
    name: "Mystical Sandal Roll On",
    description: "A quiet moment of inner delight. Vibrant 100% natural citrus leads to a soft heart of rose, finishing with a warm, musky, and woody embrace of authentic sandalwood.",
    maromaUrl: "https://www.maroma.com/product/mystical-sandal-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-mystic-sandal-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 85, freshness: 25, sweetness: 30, earthiness: 70,
    ingredients: ["Sandalwood", "Cedarwood", "Lemon", "Rose"],
    noteFamilies: ["Woody", "Warm", "Earthy"],
    topNotes: ["Lemon"], heartNotes: ["Rose"], baseNotes: ["Sandalwood", "Cedarwood"],
    price: "₹450.00"
  },
  {
    id: "vanilla-passion-roll-on",
    name: "Vanilla Passion Roll On",
    description: "Soft, warm, and irresistibly comforting. Creamy 100% natural vanilla and sweet citrus emerge into warm spices of cinnamon and clove, with a base of smooth vanilla bean.",
    maromaUrl: "https://www.maroma.com/product/vanilla-passion-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-vanilla-passion-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 90, freshness: 20, sweetness: 95, earthiness: 30,
    ingredients: ["Vanilla", "Cinnamon", "Clove", "Citrus"],
    noteFamilies: ["Gourmand", "Sweet", "Spice"],
    topNotes: ["Citrus"], heartNotes: ["Cinnamon", "Clove"], baseNotes: ["Vanilla Bean"],
    price: "₹450.00"
  },
  {
    id: "night-blossom-roll-on",
    name: "Night Blossom Roll On",
    description: "A deep, velvety 100% natural floral with a sensual edge. Opulent red rose and soft tuberose create a romantic heart over a base of smoky, resinous mystic woods.",
    maromaUrl: "https://www.maroma.com/product/night-blossom-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-night-blossom-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 75, freshness: 30, sweetness: 60, earthiness: 50,
    ingredients: ["Rose", "Tuberose", "Olibanum", "Guaiac Wood"],
    noteFamilies: ["Floral", "Resinous"],
    topNotes: ["Red Rose"], heartNotes: ["Tuberose"], baseNotes: ["Mystic Woods"],
    price: "₹450.00"
  },
  {
    id: "opium-flower-roll-on",
    name: "Opium Flower Roll On",
    description: "Daring and sensual bold 100% natural oriental floral. Warm cinnamon and exotic spice draw you into a heart of crimson rose and myrrh, with a smoldering base of cedarwood.",
    maromaUrl: "https://www.maroma.com/product/opium-flower-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-opium-flower-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 95, freshness: 15, sweetness: 40, earthiness: 75,
    ingredients: ["Cedarwood", "Mandarin", "Patchouli", "Cinnamon", "Myrrh"],
    noteFamilies: ["Spice", "Resinous", "Floral"],
    topNotes: ["Cinnamon", "Spice"], heartNotes: ["Rose", "Myrrh"], baseNotes: ["Cedarwood"],
    price: "₹450.00"
  },
  {
    id: "cranberry-mist-roll-on",
    name: "Cranberry Mist Roll On",
    description: "A refreshing 100% natural blend of well-being and cheer. Tangy tart berries and black cherry are grounded by a base of green fern and moss for an earthy balance.",
    maromaUrl: "https://www.maroma.com/product/cranberry-mist-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-cranberry-mist-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 30, freshness: 90, sweetness: 70, earthiness: 40,
    ingredients: ["Cassia", "Orange", "Vanilla", "Black Cherry"],
    noteFamilies: ["Fruity", "Fresh"],
    topNotes: ["Tart Berries"], heartNotes: ["Black Cherry"], baseNotes: ["Fern", "Moss"],
    price: "₹450.00"
  },
  {
    id: "night-jasmine-roll-on",
    name: "Night Jasmine Roll On",
    description: "Captures the allure of a blooming night. 100% natural sweet floral notes of jasmine in full bloom mingle with green spice over a warm, lingering musky base.",
    maromaUrl: "https://www.maroma.com/product/night-jasmine-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-night-jasmine-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 60, freshness: 70, sweetness: 80, earthiness: 30,
    ingredients: ["Cananga", "Elemi", "Jasmine", "Musk"],
    noteFamilies: ["Floral", "Green"],
    topNotes: ["Sweet Floral"], heartNotes: ["Green Spice"], baseNotes: ["Warm Musk"],
    price: "₹450.00"
  },
  {
    id: "strawberry-blush-roll-on",
    name: "Strawberry Blush Roll On",
    description: "Playful yet elegant. 100% natural perfume that captures the sweetness of ripe strawberries with orange and peach nectar, finishing with a tropical whisper of mango.",
    maromaUrl: "https://www.maroma.com/product/strawberry-blush-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-strawberry-blush-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 40, freshness: 80, sweetness: 95, earthiness: 10,
    ingredients: ["Lavandin", "Palmarosa", "Sweet Orange", "Peach", "Mango"],
    noteFamilies: ["Fruity", "Sweet"],
    topNotes: ["Sweet Orange"], heartNotes: ["Peach"], baseNotes: ["Mango"],
    price: "₹450.00"
  },
  {
    id: "cherry-blossom-roll-on",
    name: "Cherry Blossom Roll On",
    description: "Romantic and gently uplifting. Sparkling 100% natural bergamot and pink rose bloom over a velvety base of tonka bean and smooth vanilla.",
    maromaUrl: "https://www.maroma.com/product/cherry-blossom-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-cherry-blossom-roll-on-perfume-oil-01.webp",
    category: "Perfume Oil & Roll On",
    warmth: 40, freshness: 80, sweetness: 50, earthiness: 20,
    ingredients: ["Bergamot", "Geranium", "Tonka Bean", "Rose", "Vanilla"],
    noteFamilies: ["Floral", "Fresh", "Gourmand"],
    topNotes: ["Bergamot"], heartNotes: ["Pink Rose"], baseNotes: ["Tonka Bean", "Vanilla"],
    price: "₹450.00"
  },
  {
    id: "exotic-patchouli-roll-on",
    name: "Exotic Patchouli Roll On",
    description: "Rich, earthy, and deeply grounding. 100% natural sun-warmed soil sets the tone, giving way to smooth balsamic warmth and a lasting woody intensity.",
    maromaUrl: "https://www.maroma.com/product/exotic-patchouli-roll-on-perfume-oil/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/exotic-patchouliroll-on-p-scaled.webp",
    category: "Perfume Oil & Roll On",
    warmth: 80, freshness: 20, sweetness: 10, earthiness: 95,
    ingredients: ["Himalayan Cedarwood", "Indian Tulsi", "Patchouli"],
    noteFamilies: ["Earthy", "Woody", "Warm"],
    topNotes: ["Earthy Notes"], heartNotes: ["Patchouli"], baseNotes: ["Cedarwood"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-inspire",
    name: "Aromatherapy - Inspire",
    description: "Spark 100% natural creativity and focus with a blend of Lemon and Frankincense.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-inspire-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 50, freshness: 90, sweetness: 10, earthiness: 40,
    ingredients: ["Lemon", "Rosemary", "Frankincense"],
    noteFamilies: ["Citrus", "Herbal"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-recharge",
    name: "Aromatherapy - Recharge",
    description: "Revitalize your 100% natural energy with zesty Peppermint and Orange.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-recharge-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 40, freshness: 95, sweetness: 20, earthiness: 50,
    ingredients: ["Peppermint", "Orange", "Cedarwood"],
    noteFamilies: ["Fresh", "Minty"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-stress-away",
    name: "Aromatherapy - Stress Away",
    description: "Melt away 100% natural tension with Lavender and Clary Sage.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-stressaway-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 45, freshness: 80, sweetness: 15, earthiness: 70,
    ingredients: ["Lavender", "Clary Sage", "Vetiver"],
    noteFamilies: ["Herbal", "Earthy"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-serene",
    name: "Aromatherapy - Serene",
    description: "Find 100% natural inner peace with a delicate blend of Petitgrain and Neroli.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-serene-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 55, freshness: 85, sweetness: 30, earthiness: 30,
    ingredients: ["Petitgrain", "Neroli", "Rosewood"],
    noteFamilies: ["Citrus", "Floral"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-nurture",
    name: "Aromatherapy - Nurture",
    description: "Soothing 100% natural care with Rose and Palmarosa for emotional balance.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-nurture-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 65, freshness: 60, sweetness: 40, earthiness: 50,
    ingredients: ["Rose", "Palmarosa", "Sandalwood"],
    noteFamilies: ["Floral", "Woody"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-dream",
    name: "Aromatherapy - Dream",
    description: "Prepare for 100% natural rest with Lavender and Chamomile.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-dream-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 40, freshness: 85, sweetness: 35, earthiness: 30,
    ingredients: ["Chamomile", "Lavender", "Ylang Ylang"],
    noteFamilies: ["Herbal", "Floral"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-bliss",
    name: "Aromatherapy - Bliss",
    description: "Uplift your 100% natural spirit with Orange and Ylang Ylang.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-pulse-point-rollon-bliss-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 75, freshness: 70, sweetness: 85, earthiness: 20,
    ingredients: ["Orange", "Ylang Ylang", "Vanilla"],
    noteFamilies: ["Citrus", "Floral", "Sweet"],
    price: "₹450.00"
  },
  {
    id: "aromatherapy-clear-mind-spray",
    name: "Aromatherapy Spray - Clear Mind",
    description: "Refresh your environment with this 100% natural crisp botanical spray.",
    maromaUrl: "https://www.maroma.com/product/aromatherapy-spray-10ml-clear-mind/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-winter-musk-roll-on-perfume-oil-01.webp",
    category: "Aromatherapy",
    warmth: 30, freshness: 95, sweetness: 10, earthiness: 60,
    ingredients: ["Peppermint", "Lemon", "Eucalyptus"],
    noteFamilies: ["Fresh", "Minty"],
    price: "₹450.00"
  },
  {
    id: "cedar-lavender-edt",
    name: "Cedar Lavender Perfume for Men",
    description: "A classic, sophisticated 100% natural masculine scent.",
    maromaUrl: "https://www.maroma.com/product/natural-cedar-lavender-perfume-for-men-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-spring-rose-roll-on-perfume-oil-01.webp",
    category: "Eau de Toilette",
    warmth: 60, freshness: 85, sweetness: 10, earthiness: 70,
    ingredients: ["Lavender", "Himalayan Cedarwood", "Geranium"],
    noteFamilies: ["Woody", "Herbal"],
    price: "₹450.00"
  },
  {
    id: "tonka-vetiver-edt",
    name: "Tonka Vetiver Perfume for Men",
    description: "A deep, smoky 100% natural Vetiver balanced by Tonka Bean.",
    maromaUrl: "https://www.maroma.com/product/natural-tonka-vetiver-perfume-for-men-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-spring-rose-roll-on-perfume-oil-01.webp",
    category: "Eau de Toilette",
    warmth: 40, freshness: 75, sweetness: 50, earthiness: 85,
    ingredients: ["Vetiver", "Tonka Bean", "Bergamot"],
    noteFamilies: ["Woody", "Gourmand"],
    price: "₹450.00"
  },
  {
    id: "orange-patchouli-edt",
    name: "Orange Patchouli Perfume for Men",
    description: "Vibrant 100% natural orange meets the depth of Patchouli.",
    maromaUrl: "https://www.maroma.com/product/natural-orange-patchouli-perfume-for-men-10ml/",
    mainImageUrl: "https://www.maroma.com/wp-content/uploads/2025/08/auroville-maroma-body-care-spring-rose-roll-on-perfume-oil-01.webp",
    category: "Eau de Toilette",
    warmth: 70, freshness: 65, sweetness: 30, earthiness: 80,
    ingredients: ["Orange", "Patchouli", "Black Pepper"],
    noteFamilies: ["Citrus", "Earthy", "Spice"],
    price: "₹450.00"
  }
]
