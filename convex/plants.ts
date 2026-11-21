import { v } from "convex/values";
import { query } from "./_generated/server";

export const getCategories = query({
  args: {},
  handler: async (ctx) => {
    const plants = await ctx.db.query("plants").collect();

    const categories = [...new Set(plants.map((plant) => plant.category))];

    return categories;
  },
});

export const getPlantsByCategory = query({
  args: { category: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (args.category) {
      return await ctx.db
        .query("plants")
        .withIndex("by_category", (q) => q.eq("category", args.category!))
        .collect();
    }
    return await ctx.db.query("plants").collect();
  },
});



export const getAllPlants = query({
  handler: async (ctx) => {
    return await ctx.db.query("plants").collect();
  },
});
