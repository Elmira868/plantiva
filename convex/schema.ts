
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  plants: defineTable({
    name: v.string(),
    scientificName: v.string(),
    slug: v.string(),
    description: v.string(),

    price: v.number(),
    category: v.string(),

    light: v.string(),
    watering: v.string(),
    temperature: v.string(),
    difficulty: v.string(),

    imageUrl: v.string(),
    isAvailable: v.boolean(),
  })
    .index("by_slug", ["slug"])
    .index("by_category", ["category"])
    .searchIndex("search_name", {
      searchField: "name",
    })
    .searchIndex("search_scientific_name", {
      searchField: "scientificName",
    }),

  reviews: defineTable({
    productId: v.id("plants"),
    userName: v.string(),
    rating: v.number(),
    comment: v.string(),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_product", ["productId"]),

news: defineTable({
  title: v.string(),
  slug: v.string(),
  excerpt: v.string(),
  content: v.string(),
  imageStorageId: v.optional(v.id("_storage")),
  imageUrl: v.optional(v.string()),
  author: v.string(),
  isPublished: v.boolean(),
  createdAt: v.number(),
})
  .index("by_slug", ["slug"])
  .index("by_published_createdAt", [
    "isPublished",
    "createdAt",
  ]),

newsComments: defineTable({
  newsId: v.id("news"),
  userId: v.string(),
  content: v.string(),
  createdAt: v.number(),
  userName: v.string(),
})
  .index("by_news", ["newsId"])
  .index("by_news_createdAt", ["newsId", "createdAt"])
  .index("by_user", ["userId"]),


planters: defineTable({
  name: v.string(),
  slug: v.string(),
  description: v.string(),
  price: v.number(),
  imageUrl: v.string(),

  material: v.string(),
  color: v.string(),
  size: v.string(),

  isAvailable: v.boolean(),
})
  .index("by_slug", ["slug"])
  .index("by_price", ["price"]),


});