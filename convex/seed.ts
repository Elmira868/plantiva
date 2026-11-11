
import { internalMutation } from "./_generated/server";

const initialPlants = [
  {
    name: "Monstera",
    scientificName: "Monstera",
    slug: "monstera",
    description:
      "A popular tropical houseplant known for its large, beautiful leaves with natural splits.",
    price: 35,
    category: "Indoor Plants",
    light: "Bright indirect light",
    watering: "Water when the top 2-3 inches of soil are dry",
    temperature: "18-30°C",
    difficulty: "Easy",
    imageUrl: "/plants/Monstera.jpg",
    isAvailable: true,
  },
  {
    name: "Snake Plant",
    scientificName: "Dracaena trifasciata",
    slug: "snake-plant",
    description:
      "A hardy indoor plant with upright leaves that requires minimal maintenance.",
    price: 22,
    category: "Indoor Plants",
    light: "Low to bright indirect light",
    watering: "Water every 2-4 weeks, allowing soil to dry completely",
    temperature: "15-30°C",
    difficulty: "Very Easy",
    imageUrl: "/plants/snake-plant.jpg",
    isAvailable: true,
  },
  {
    name: "Golden Pothos",
    scientificName: "Epipremnum aureum",
    slug: "golden-pothos",
    description:
      "A trailing tropical plant with heart-shaped green leaves and golden patterns.",
    price: 18,
    category: "Indoor Plants",
    light: "Medium to bright indirect light",
    watering: "Water when the top layer of soil becomes dry",
    temperature: "18-29°C",
    difficulty: "Easy",
    imageUrl: "/plants/golden-pothos.jpg",
    isAvailable: true,
  },
  {
    name: "Peace Lily",
    scientificName: "Spathiphyllum wallisii",
    slug: "peace-lily",
    description:
      "An elegant indoor plant featuring dark green leaves and beautiful white flowers.",
    price: 28,
    category: "Flowering Plants",
    light: "Medium indirect light",
    watering: "Water when the soil surface starts to dry",
    temperature: "18-27°C",
    difficulty: "Moderate",
    imageUrl: "/plants/Peace Lily.jpg",
    isAvailable: true,
  },
  {
    name: "Aloe Vera",
    scientificName: "Aloe vera",
    slug: "aloe-vera",
    description:
      "A popular succulent with thick green leaves that stores water and needs little care.",
    price: 15,
    category: "Succulents",
    light: "Bright indirect light",
    watering: "Water deeply after the soil has completely dried",
    temperature: "15-30°C",
    difficulty: "Easy",
    imageUrl: "/plants/Aloe Vera.jpg",
    isAvailable: true,
  },
  {
    name: "Rubber Plant",
    scientificName: "Ficus elastica",
    slug: "rubber-plant",
    description:
      "A decorative tropical plant with large, glossy leaves and an attractive appearance.",
    price: 32,
    category: "Indoor Plants",
    light: "Bright indirect light",
    watering: "Water when the top 1-2 inches of soil are dry",
    temperature: "18-29°C",
    difficulty: "Easy",
    imageUrl: "/plants/Rubber Plant.jpg",
    isAvailable: true,
  },
  {
    name: "Jade Plant",
    scientificName: "Crassula ovata",
    slug: "jade-plant",
    description:
      "A long-living succulent with thick branches and rounded fleshy green leaves.",
    price: 20,
    category: "Succulents",
    light: "Bright indirect light",
    watering: "Water when the soil is completely dry",
    temperature: "18-24°C",
    difficulty: "Easy",
    imageUrl: "/plants/Jade Plant.jpg",
    isAvailable: true,
  },
  {
    name: "Areca Palm",
    scientificName: "Dypsis lutescens",
    slug: "areca-palm",
    description:
      "A tropical palm with graceful feather-like leaves that adds a fresh look to interiors.",
    price: 45,
    category: "Indoor Plants",
    light: "Bright indirect light",
    watering: "Keep soil slightly moist but avoid waterlogging",
    temperature: "18-27°C",
    difficulty: "Moderate",
    imageUrl: "/plants/Areca Palm.jpg",
    isAvailable: true,
  },
];

export const seedPlants = internalMutation({
  args: {},
  handler: async (ctx) => {
    const existingPlants = await ctx.db.query("plants").collect();

    if (existingPlants.length > 0) {
      return {
        message: "Plants already exist.",
        inserted: 0,
      };
    }

    for (const plant of initialPlants) {
      await ctx.db.insert("plants", plant);
    }

    return {
      message: "Plants seeded successfully.",
      inserted: initialPlants.length,
    };
  },
});
