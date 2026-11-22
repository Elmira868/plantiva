
import { internalMutation } from "./_generated/server";

const initialReviews = [
  {
    productSlug: "snake-plant",
    userName: "Sarah",
    rating: 5,
    comment: "Beautiful plant! It arrived in excellent condition.",
    imageUrl: "/Testimonials/Testimonials-1.jpg",
  },
  {
    productSlug: "areca-palm",
    userName: "Emma",
    rating: 4,
    comment: "Very healthy plant. I love it!",
    imageUrl: "/Testimonials/Testimonials-4.jpg",
  },
  {
    productSlug: "golden-pothos",
    userName: "Jon",
    rating: 3,
    comment: "It is difficult to take care of.",
    imageUrl: "/Testimonials/Testimonials-2.jpg",
  },
  {
    productSlug: "jade-plant",
    userName: "Emma",
    rating: 2,
    comment: "It wasn't suitable for an apartment.",
    imageUrl: "/Testimonials/Testimonials-3.jpg",
  },
];

export const seed = internalMutation({
  handler: async (ctx) => {
    const results = [];

    for (const review of initialReviews) {
      const plant = await ctx.db
        .query("plants")
        .withIndex("by_slug", (q) =>
          q.eq("slug", review.productSlug)
        )
        .unique();

      if (!plant) {
        results.push(`Plant not found: ${review.productSlug}`);
        continue;
      }

      const existingReview = await ctx.db
        .query("reviews")
        .withIndex("by_product", (q) =>
          q.eq("productId", plant._id)
        )
        .filter((q) =>
          q.eq(q.field("userName"), review.userName)
        )
        .first();

      if (existingReview) continue;

      await ctx.db.insert("reviews", {
        productId: plant._id,
        userName: review.userName,
        rating: review.rating,
        comment: review.comment,
        imageUrl: review.imageUrl,
        createdAt: Date.now(),
      });

      results.push(`Review added: ${review.productSlug}`);
    }

    return results;
  },
});
