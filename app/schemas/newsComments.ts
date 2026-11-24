import { z } from "zod";

export const newsComments = z.object({
  content: z.string().trim().min(3, "Comment must be at least 3 characters."),
});