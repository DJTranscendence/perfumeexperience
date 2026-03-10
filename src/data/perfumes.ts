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
    description:
      "A timeless, spiritual fragrance blending the sacred warmth of frankincense with the earthy depth of myrrh.",
    noteFamilies: ["Woody", "Oriental"],
    mood: ["Grounding", "Calm"],
    season: ["Winter", "Autumn"],
    occasion: ["Evening", "Meditation"],
    topNotes: ["Bergamot", "Lemon"],
    heartNotes: ["Olibanum", "Frankincense", "Cinnamon"],
    baseNotes: ["Myrrh", "Patchouli", "Sandalwood"],
    imageUrl:
      "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FResinous.png?alt=media&token=fe89046d-e26c-4c28-84e2-28ebb7c9b4ac",
    price: "$85.00",
  },
  {
    id: "m-002",
    name: "Lavender & Rosemary",
    description:
      "A bright herbal composition evoking Mediterranean gardens and the clarity of fresh mountain air.",
    noteFamilies: ["Fresh", "Aromatic"],
    mood: ["Uplifting", "Focus"],
    season: ["Spring", "Summer"],
    occasion: ["Daytime", "Work"],
    topNotes: ["Lavender", "Eucalyptus"],
    heartNotes: ["Rosemary", "Sage"],
    baseNotes: ["Pine", "Cedarwood"],
    imageUrl:
      "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFresh%20%26%20Herbal.png?alt=media&token=feea45c5-dd26-4f9c-8a1d-2dd302593363",
    price: "$72.00",
  },
  {
    id: "m-003",
    name: "Night Jasmine",
    description:
      "An intoxicating floral bloom capturing the sensual mystery of jasmine unfolding at night.",
    noteFamilies: ["Floral"],
    mood: ["Sensual", "Romantic"],
    season: ["Summer", "Spring"],
    occasion: ["Date Night", "Evening"],
    topNotes: ["Ylang Ylang", "Neroli"],
    heartNotes: ["Jasmine Sambac", "Tuberose"],
    baseNotes: ["Vanilla", "Musk"],
    imageUrl:
      "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FFloral.png?alt=media&token=baa5f1cd-ecef-48b1-a725-ed886b6a92fc",
    price: "$95.00",
  },
  {
    id: "m-004",
    name: "Patchouli & Cedar",
    description:
      "Deep forest woods layered with earthy patchouli, evoking soil, bark, and quiet strength.",
    noteFamilies: ["Woody", "Earthy"],
    mood: ["Confident", "Grounded"],
    season: ["Autumn", "Winter"],
    occasion: ["Daily", "Outdoor"],
    topNotes: ["Grapefruit", "Orange"],
    heartNotes: ["Cedarwood", "Vetiver"],
    baseNotes: ["Patchouli", "Amber", "Oakmoss"],
    imageUrl:
      "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FWoody%20%26%20Earthy.png?alt=media&token=84b79ecf-108b-4d97-9745-9b7e5bcee0ef",
    price: "$78.00",
  },
  {
    id: "m-005",
    name: "Orange Blossom",
    description:
      "A radiant citrus-floral fragrance like sunlight filtering through an orchard in bloom.",
    noteFamilies: ["Citrus", "Floral"],
    mood: ["Happy", "Bright"],
    season: ["Summer", "Spring"],
    occasion: ["Daytime", "Weekend"],
    topNotes: ["Petitgrain", "Mandarin"],
    heartNotes: ["Orange Blossom", "Rose"],
    baseNotes: ["Honey", "White Musk"],
    imageUrl:
      "https://firebasestorage.googleapis.com/v0/b/studio-7371164780-d8b87.firebasestorage.app/o/Notes%2FCitrus%20%26%20Fresh.png?alt=media&token=22127941-ea73-4669-aa21-63f5067918e4",
    price: "$80.00",
  },
];

export const noteCategories = [
  "Woody",
  "Oriental",
  "Floral",
  "Citrus",
  "Spicy",
  "Fresh",
  "Aromatic",
  "Earthy",
];

export const moods = [
  "Grounding",
  "Calm",
  "Uplifting",
  "Focus",
  "Sensual",
  "Romantic",
  "Confident",
  "Happy",
  "Bright",
];

export const seasons = ["Spring", "Summer", "Autumn", "Winter"];

export const occasions = [
  "Daytime",
  "Evening",
  "Date Night",
  "Work",
  "Daily",
  "Meditation",
  "Outdoor",
  "Weekend",
];
