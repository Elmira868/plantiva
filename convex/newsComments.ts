
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { authComponent } from "./auth";

export const createNewsComment = mutation({
  args: {
    newsId: v.id("news"),
    content: v.string(),
  },

  handler: async (ctx, args) => {
    const user = await authComponent.safeGetAuthUser(ctx);

    if (!user) {
      throw new Error("You must be logged in to comment.");
    }

    const content = args.content.trim();

    if (content.length < 3) {
      throw new Error("Comment must be at least 3 characters.");
    }

    return await ctx.db.insert("newsComments", {
      newsId: args.newsId,
      userId: user._id,
      userName: user.name,
      content,
      createdAt: Date.now(),
    });
  },
});

export const getNewsComments = query({
  args: {
    newsId: v.id("news"),
  },

  handler: async (ctx, args) => {
    const comments = await ctx.db
      .query("newsComments")
      .withIndex("by_news", (q) => q.eq("newsId", args.newsId))
      .order("desc")
      .collect();

    return comments;
  },
});
