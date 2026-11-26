
import { mutation , query} from "./_generated/server";
import { v } from "convex/values";

// Seed planters
export const seedPlanters = mutation({
  args: {
    planters: v.array(
      v.object({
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
    ),
  },

  handler: async (ctx, args) => {
    const existingPlanter = await ctx.db
      .query("planters")
      .first();

    if (existingPlanter) {
      return "Planters already exist!";
    }

    for (const planter of args.planters) {
      await ctx.db.insert("planters", planter);
    }

    return "Planters seeded successfully!";
  },
});

export const getAllPlanters = query({
  handler: async (ctx) => {
    return await ctx.db.query("planters").collect();
  },
});