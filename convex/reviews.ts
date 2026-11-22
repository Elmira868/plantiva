
import { query } from "./_generated/server";

export const getAllReviews = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("reviews")
      .order("desc")
      .collect();
  },
});