/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as http from "../http.js";
import type * as latestProducts from "../latestProducts.js";
import type * as news from "../news.js";
import type * as newsComments from "../newsComments.js";
import type * as planters from "../planters.js";
import type * as plants from "../plants.js";
import type * as reviews from "../reviews.js";
import type * as seed from "../seed.js";
import type * as seedNews from "../seedNews.js";
import type * as seedReviews from "../seedReviews.js";
import type * as updateCategories from "../updateCategories.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  http: typeof http;
  latestProducts: typeof latestProducts;
  news: typeof news;
  newsComments: typeof newsComments;
  planters: typeof planters;
  plants: typeof plants;
  reviews: typeof reviews;
  seed: typeof seed;
  seedNews: typeof seedNews;
  seedReviews: typeof seedReviews;
  updateCategories: typeof updateCategories;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("@convex-dev/better-auth/_generated/component.js").ComponentApi<"betterAuth">;
};
