
import { query } from "./_generated/server";
import { v } from "convex/values";

export const getNewsImageUrl = query({
  args: {
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});

export const getLatestNews = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("news")
      .withIndex("by_published_createdAt", (q) =>
        q.eq("isPublished", true)
      )
      .order("desc")
      .take(4);
  },
});

export const getAllNews = query({
  args: {},
  handler: async (ctx) => {
    const news = await ctx.db
      .query("news")
      .collect();

    return news
      .filter((item) => item.isPublished)
      .sort((a, b) => b.createdAt - a.createdAt);
  },
});


export const getNewsBySlug = query({
  args: {
    slug: v.string(),
  },
  handler: async (ctx, args) => {
    const news = await ctx.db
      .query("news")
      .withIndex("by_slug", (q) =>
        q.eq("slug", args.slug)
      )
      .unique();

    if (!news || !news.isPublished) {
      return null;
    }

    const imageUrl = news.imageStorageId
      ? await ctx.storage.getUrl(news.imageStorageId)
      : news.imageUrl ?? null;

    return {
      ...news,
      imageUrl,
    };
  },
});
