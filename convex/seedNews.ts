
import { internalMutation } from "./_generated/server";

const sampleNews = [
  {
    title: "Complete Guide to Monstera Plant Care",
    slug: "monstera-care-guide",
    excerpt:
      "Learn how to properly water, provide light, and care for your Monstera plant.",
    content:
      "Monstera is one of the most popular indoor plants. It thrives in bright, indirect light and requires moderate watering. Always check the soil moisture before watering to prevent overwatering. With proper care, Monstera can grow beautiful, large leaves and become a stunning addition to your home.",
    imageUrl: "/news/news-1.jpg",
    author: "Dresy",
    isPublished: true,
    createdAt: Date.now(),
  },
  {
    title: "Best Indoor Plants for Your Home",
    slug: "best-indoor-plants",
    excerpt:
      "Discover beautiful and easy-to-care-for plants that are perfect for indoor spaces.",
    content:
      "Choosing the right indoor plants can make your home feel more welcoming and fresh. Popular options include Pothos, Snake Plant, and ZZ Plant. These plants are known for their adaptability and relatively easy care requirements. Consider your home's lighting conditions before choosing a plant.",
    imageUrl: "/news/news-2.jpg",
    author: "Dresy",
    isPublished: true,
    createdAt: Date.now() - 86400000,
  },
  {
    title: "Essential Watering Tips for Indoor Plants",
    slug: "indoor-plants-watering-tips",
    excerpt:
      "Proper watering is one of the most important factors in keeping your indoor plants healthy.",
    content:
      "Watering is essential for healthy plant growth, but every plant has different needs. Factors such as plant type, season, temperature, and sunlight affect watering frequency. Overwatering can damage the roots, so always check the soil before adding more water.",
    imageUrl: "/news/news-3.jpg",
    author: "Dresy",
    isPublished: true,
    createdAt: Date.now() - 172800000,
  },
  {
    title: "How to Choose the Right Light for Your Plants",
    slug: "indoor-plants-light-guide",
    excerpt:
      "Understand direct and indirect sunlight and learn how lighting affects plant growth.",
    content:
      "Light plays an important role in the growth and health of indoor plants. Some plants prefer bright, indirect sunlight, while others can tolerate low-light environments. Understanding your plant's lighting requirements will help you choose the best location in your home.",
    imageUrl: "/news/news-1.jpg",
    author: "Dresy",
    isPublished: true,
    createdAt: Date.now() - 259200000,
  },
];

export const insertSampleNews = internalMutation({
  args: {},
  handler: async (ctx) => {
    for (const news of sampleNews) {
      const existing = await ctx.db
        .query("news")
        .withIndex("by_slug", (q) =>
          q.eq("slug", news.slug)
        )
        .unique();

      if (!existing) {
        await ctx.db.insert("news", news);
      } else {
        await ctx.db.patch(existing._id, { imageUrl: news.imageUrl });
      }
    }
  },
});
