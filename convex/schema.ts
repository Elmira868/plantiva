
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
    .index("by_category", ["category"]),

  reviews: defineTable({
    productId: v.id("plants"),
    userName: v.string(),
    rating: v.number(),
    comment: v.string(),
    imageUrl: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_product", ["productId"]),
});