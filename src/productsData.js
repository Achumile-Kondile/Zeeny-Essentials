export const products = [
  // --- SUPERFOODS & POWDERS ---
  { 
    id: 1, 
    name: "100% Pure Collagen Powder", 
    weight: "50g", 
    category: "Superfoods", 
    description: "Premium bioactive bovine collagen. Supports skin elasticity, hair growth, and joint health by replenishing essential proteins.", 
    price: "70",
    image: require('./images/pure collagen powder.png') 
  },
  { 
    id: 2, 
    name: "Soursop Leaf Powder", 
    weight: "60g", 
    category: "Superfoods", 
    description: "Derived from Graviola leaves; rich in antioxidants and traditionally used for cellular health and immune system support.", 
    price: "70",
    image: require('./images/soursop leaf powder.png') 
  },
  { 
    id: 3, 
    name: "Moringa Powder", 
    weight: "100g", 
    category: "Superfoods", 
    description: "The 'Miracle Tree' powder. A nutrient-dense green superfood containing 90+ vitamins and minerals for natural energy.", 
    price: "55",
    image: require('./images/moringa powder.png')
  },
  { 
    id: 4, 
    name: "Spirulina", 
    weight: "50g", 
    category: "Superfoods", 
    description: "Nutrient-dense blue-green algae. A powerful source of vegan protein, chlorophyll, and B-vitamins for daily detox.", 
    price: "55",
    image: require('./images/spirulina.png')
  },
  { 
    id: 5, 
    name: "Sea Moss Powder", 
    weight: "60g", 
    category: "Superfoods", 
    description: "Finely ground Irish Moss. Provides 92 of the 102 minerals the body needs, specifically for thyroid and digestive health.", 
    price: "70",
    image: require('./images/sea moss powder.png')
  },
  { 
    id: 6, 
    name: "Sea Moss", 
    weight: "50g", 
    category: "Superfoods", 
    description: "Raw, wild-harvested Gold Sea Moss. Sun-dried and mineral-rich, perfect for making organic sea moss gels at home.", 
    price: "50",
    image: require('./images/sea moss.png')
  },
  { 
    id: 8, 
    name: "Amla Powder", 
    weight: "100g", 
    category: "Superfoods", 
    description: "Indian Gooseberry powder. One of nature's highest sources of Vitamin C, promoting immunity and radiant skin.", 
    price: "33",
    image: require('./images/amla powder.png')
  },

  // --- TEAS & DRIED LEAVES ---
  { 
    id: 10, 
    name: "Dried Soursop Leaves", 
    weight: "20g", 
    category: "Teas", 
    description: "Whole sun-dried Graviola leaves. Known for anti-inflammatory properties and used as a relaxing evening tonic.", 
    price: "40",
    image: require('./images/dried soursop leaves.png')
  },
  { 
    id: 11, 
    name: "Buchu Leaves", 
    weight: "20g", 
    category: "Teas", 
    description: "A South African Fynbos classic. Used traditionally as a natural diuretic and to support kidney and urinary health.", 
    price: "70",
    image: require('./images/buchu leaves.png')
  },
  { 
    id: 12, 
    name: "Cancer Bush", 
    weight: "20g", 
    category: "Teas", 
    description: "Sutherlandia Frutescens. A powerful local adaptogen used to support the immune system and manage physical stress.", 
    price: "35",
    image: require('./images/cancer bush.png')
  },
  { 
    id: 13, 
    name: "Chamomile Flowers Dried", 
    weight: "100g", 
    category: "Teas", 
    description: "Premium whole dried blossoms. A soothing, caffeine-free herbal tea to aid digestion and promote restful sleep.", 
    price: "100",
    image: require('./images/chamomile flowers dried.png')
  },
  { 
    id: 14, 
    name: "Yerba Mate", 
    weight: "30g", 
    category: "Teas", 
    description: "South American energizing tea. Provides a clean caffeine boost for mental focus and physical endurance.", 
    price: "55",
    image: require('./images/yerba mate.png')
  },

  // --- AYURVEDIC & ROOTS ---
  { 
    id: 15, 
    name: "Ashwagandha Powder", 
    weight: "100g", 
    category: "Superfoods", 
    description: "A premier Ayurvedic adaptogen. Helps lower stress levels, balances hormones, and improves overall vitality.", 
    price: "50",
    image: require('./images/ashwagandha powder.png')
  },
  { 
    id: 16, 
    name: "Neem Leaf Powder", 
    weight: "100g", 
    category: "Superfoods", 
    description: "Nature's blood purifier. Anti-bacterial root powder used for clear skin and internal detoxification.", 
    price: "30",
    image: require('./images/neem leaf powder.png')
  },
  { 
    id: 17, 
    name: "Maca Powder", 
    weight: "100g", 
    category: "Superfoods", 
    description: "Peruvian root for stamina and balance. Known for boosting energy levels and supporting reproductive health.", 
    price: "60",
    image: require('./images/maca powder.png')
  },
  { 
    id: 19, 
    name: "Triphala Powder", 
    weight: "100g", 
    category: "Superfoods", 
    description: "A digestive blend of three Indian fruits. Promotes regular bowel movements and gentle colon cleansing.", 
    price: "55",
    image: require('./images/triphala powder.png')
  },
  { 
    id: 20, 
    name: "Liquorice Root Powder", 
    weight: "100g", 
    category: "Superfoods", 
    description: "Naturally sweet and soothing root. Supports the respiratory system and maintains a healthy digestive lining.", 
    price: "50",
    image: require('./images/liquorice root powder.png')
  },
  { 
    id: 21, 
    name: "Lion’s Mane Mushroom Powder", 
    weight: "40g", 
    category: "Superfoods", 
    description: "The ultimate brain-booster. Supports memory, focus, and cognitive health by promoting nerve growth factors.", 
    price: "100",
    image: require("./images/lion’s mane mushroom powder.png")
  },

  // --- SEEDS & SPICES ---
  { 
    id: 22, 
    name: "Black Seeds", 
    weight: "100g", 
    category: "Seeds", 
    description: "Nigella Sativa; the 'seed of blessing'. High in Thymoquinone for respiratory support and daily wellness.", 
    price: "40",
    image: require('./images/black seeds.png')
  },
  { 
    id: 23, 
    name: "Chia Seeds", 
    weight: "100g", 
    category: "Seeds", 
    description: "High-fiber powerhouses. Rich in Omega-3 fatty acids for heart health and long-lasting hydration.", 
    price: "40",
    image: require('./images/chia seeds.png')
  },
  { 
    id: 24, 
    name: "Flax Seeds", 
    weight: "100g", 
    category: "Seeds", 
    description: "Superior plant-based essential fats. Supports digestive regularity and provides heart-healthy nutrients.", 
    price: "40",
    image: require('./images/flax seeds.png')
  },
  { 
    id: 25, 
    name: "Cloves Whole", 
    weight: "35g", 
    category: "Seeds", 
    description: "Aromatic whole spice. Boasts high antioxidant levels and supports digestive and oral hygiene.", 
    price: "30",
    image: require('./images/cloves whole.png')
  },
  { 
    id: 26, 
    name: "Fenugreek Powder", 
    weight: "100g", 
    category: "Seeds", 
    description: "Supports healthy metabolism and nursing mothers. Traditionally used to regulate blood sugar levels.", 
    price: "30",
    image: require('./images/fenugreek powder.png')
  },
  { 
    id: 27, 
    name: "Amchoor (Mango Powder)", 
    weight: "100g", 
    category: "Seeds", 
    description: "Tangy dried Green Mango. A citrusy digestive aid rich in vitamins A and C.", 
    price: "40",
    image: require('./images/amchoor (mango powder).png')
  },

  // --- FITNESS ---
  { 
    id: 28, 
    name: "100% Pure Whey Protein", 
    weight: "100g", 
    category: "Fitness", 
    description: "Clean muscle recovery. Fast-absorbing whey isolate to rebuild lean muscle tissue after exercise.", 
    price: "90",
    image: require('./images/pure whey protein.png')
  },
  { 
    id: 30, 
    name: "Pea Protein Powder", 
    weight: "100g", 
    category: "Fitness", 
    description: "Hypoallergenic vegan protein isolate. Supports muscle growth with a complete amino acid profile.", 
    price: "40",
    image: require('./images/pea protein powder.png')
  },
  { 
    id: 31, 
    name: "Pure Matcha Powder", 
    weight: "50g", 
    category: "Fitness", 
    description: "High-grade Japanese Green Tea. Provides calm, focused energy through high levels of L-Theanine.", 
    price: "90",
    image: require('./images/pure matcha powder.png')
  },

  // --- SPECIALTY ---
  { 
    id: 33, 
    name: "Senna Leaf Powder", 
    weight: "100g", 
    category: "Teas", 
    description: "Natural herbal digestive aid. Stimulates gentle bowel movement for temporary relief of constipation.", 
    price: "30",
    image: require('./images/senna leaf powder.png')
  },

  // --- MISSING PHOTOS (image: null) ---
  /*{ id: 7, name: "Cacao Powder", weight: "50g", category: "Superfoods", description: "Pure raw cacao powder.", price: "50", image: null },
  { id: 9, name: "Hibiscus Flowers Dried", weight: "30g", category: "Teas", description: "Whole dried hibiscus flowers.", price: "70", image: null },
  { id: 18, name: "Shatavari Powder", weight: "100g", category: "Superfoods", description: "Hormonal support for women.", price: "55", image: null },
  { id: 29, name: "Creatine Monohydrate", weight: "50g", category: "Fitness", description: "Strength and power support.", price: "50", image: null },
  { id: 32, name: "Buchu Leaves Powder", weight: "50g", category: "Teas", description: "Powdered SA Buchu leaves.", price: "130", image: null },
  { id: 34, name: "Neem Powder", weight: "100g", category: "Superfoods", description: "General wellness neem powder.", price: "30", image: null }*/
];