
"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsComments } from "@/app/schemas/newsComments";
import z from "zod";
import { toast } from "sonner";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";
import MainButton from "../shared/Button";

type NewsCommentsValue = z.infer<typeof newsComments>;

type Props = {
  newsId: Id<"news">;
};

const NewsCommentForm = ({ newsId }: Props) => {
  const user = useQuery(api.auth.getCurrentUser, {});
  const createComment = useMutation(api.newsComments.createNewsComment);

  const form = useForm<NewsCommentsValue>({
    resolver: zodResolver(newsComments),
    defaultValues: {
      content: "",
    },
  });

  const onSubmit = async (data: NewsCommentsValue) => {
    try {
      await createComment({
        newsId,
        content: data.content,
      });

      form.reset();
      toast.success("Your comment was submitted successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to submit your comment.",
      );
    }
  };

  if (user === undefined) {
    return <p>Loading...</p>;
  }

  if (!user) {
    return (
      <Card className="rounded-2xl">
        <CardContent className="py-8 text-center space-y-3">
          <p className="font-inter text-muted-foreground">
            Please log in to leave a comment.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full rounded-2xl">
      <CardHeader>
        <CardTitle className="font-lora text-2xl text-primary">
          Leave a Reply
        </CardTitle>
        <CardDescription className="font-inter">
          Share your thoughts about this news.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <FieldGroup>
            <Field>
              <FieldLabel>Your Comment *</FieldLabel>

              <Textarea
                {...form.register("content")}
                placeholder="Write your comment here..."
                aria-invalid={!!form.formState.errors.content}
                className="min-h-36 rounded-xl resize-y"
              />

              {form.formState.errors.content && (
                <FieldError
                  errors={[form.formState.errors.content]}
                />
              )}
            </Field>
          </FieldGroup>

          <MainButton type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? "Posting..." : "Post Comment"}
          </MainButton>
        </form>
      </CardContent>
    </Card>
  );
};

export default NewsCommentForm;
