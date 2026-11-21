
import { internalMutation } from "./_generated/server";

const categoryUpdates = [
  { slug: "monstera", category: "house-plants" },
  { slug: "snake-plant", category: "office-plants" },
  { slug: "golden-pothos", category: "garden-plants" },
  { slug: "peace-lily", category: "succulents" },
  { slug: "aloe-vera", category: "succulents" },
  { slug: "rubber-plant", category: "house-plants" },
  { slug: "jade-plant", category: "small-plants" },
  { slug: "areca-palm", category: "small-plants" },
];

export const updatePlantCategories = internalMutation({
  args: {},
  handler: async (ctx) => {
    let updated = 0;
    const missingSlugs: string[] = [];

    for (const item of categoryUpdates) {
      const plant = await ctx.db
        .query("plants")
        .withIndex("by_slug", (q) =>
          q.eq("slug", item.slug)
        )
        .unique();

      if (!plant) {
        missingSlugs.push(item.slug);
        continue;
      }

      await ctx.db.patch(plant._id, {
        category: item.category,
      });

      updated++;
    }

    if (missingSlugs.length > 0) {
      throw new Error(
        `Could not update categories; plants not found: ${missingSlugs.join(", ")}`,
      );
    }

    return {
      updated,
    };
  },
});
