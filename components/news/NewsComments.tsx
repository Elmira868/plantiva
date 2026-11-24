"use client";

import { useQuery } from "convex/react";
import { MessageCircle } from "lucide-react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";

type NewsCommentsProps = {
  newsId: Id<"news">;
};

const NewsComments = ({ newsId }: NewsCommentsProps) => {
  const comments = useQuery(api.newsComments.getNewsComments, { newsId });

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-lora text-xl text-primary">
          <MessageCircle aria-hidden="true" className="size-5" />
          Comments
          {comments !== undefined && (
            <span className="ml-auto rounded-full bg-muted px-2.5 py-1 font-inter text-sm font-medium text-muted-foreground">
              {comments.length}
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {comments === undefined ? (
          <ul aria-label="Loading comments" className="space-y-4">
            {[0, 1, 2].map((item) => (
              <li key={item} className="animate-pulse space-y-2">
                <div className="h-4 w-2/5 rounded bg-muted" />
                <div className="h-4 w-full rounded bg-muted" />
                <div className="h-4 w-4/5 rounded bg-muted" />
              </li>
            ))}
          </ul>
        ) : comments.length === 0 ? (
          <p className="font-inter text-sm text-muted-foreground">
            No comments yet. Be the first to share your thoughts.
          </p>
        ) : (
          <ul className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
            {comments.map((comment) => (
              <li
                key={comment._id}
                className="border-b border-border pb-4 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <p className="font-inter text-sm font-semibold text-foreground">
                    {comment.userName || "Anonymous"}
                  </p>
                  <time
                    className="font-inter text-xs text-muted-foreground"
                    dateTime={new Date(comment.createdAt).toISOString()}
                  >
                    {new Intl.DateTimeFormat("en-US", {
                      dateStyle: "medium",
                      timeZone: "UTC",
                    }).format(comment.createdAt)}
                  </time>
                </div>
                <p className="mt-2 whitespace-pre-wrap break-words font-inter text-sm leading-6 text-muted-foreground">
                  {comment.content}
                </p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default NewsComments;
