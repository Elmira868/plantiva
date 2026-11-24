"use client";

import { useQuery } from "convex/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { api } from "@/convex/_generated/api";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";
import NewsCommentForm from "./NewsCommentForm";
import NewsComments from "./NewsComments";

type NewsDetailProps = {
  slug: string;
};

const NewsDetail = ({ slug }: NewsDetailProps) => {
  const news = useQuery(api.news.getNewsBySlug, {
    slug,
  });
  const latestNews = useQuery(api.news.getLatestNews);

  if (news === undefined) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="h-10 w-3/4 animate-pulse rounded bg-gray-200" />
        <div className="mt-8 h-96 animate-pulse rounded-xl bg-gray-100" />
      </main>
    );
  }

  if (!news) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">News not found</h1>
        <Link
          href="/pages/news"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Back to news
        </Link>
      </main>
    );
  }

  const recentNews = latestNews
    ?.filter((item) => item._id !== news._id)
    .slice(0, 2);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
      <Link
        href="/pages/news"
        className="mb-8 inline-flex items-center gap-2 text-sm font-inter font-medium text-gray-600"
      >
        <ArrowLeft size={16} />
        All news
      </Link>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article>
          <h1 className="text-3xl font-montserrat font-bold text-primary sm:text-4xl">
            {news.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 font-inter text-sm text-gray-500">
            <CalendarDays size={16} />
            {new Date(news.createdAt).toLocaleDateString("en-US")}
          </div>

          {news.imageUrl && (
            <div className="relative mt-8 aspect-video overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={news.imageUrl}
                alt={news.title}
                fill
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}

          <p className="mt-8 whitespace-pre-line text-base leading-8 font-inter text-gray-700">
            {news.content}
          </p>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-8">
          <NewsComments newsId={news._id} />
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle className="font-lora text-xl text-primary">
                Latest News
              </CardTitle>
            </CardHeader>
            <CardContent>
              {latestNews === undefined ? (
                <ul aria-label="Loading latest news" className="space-y-5">
                  {[0, 1].map((item) => (
                    <li key={item} className="animate-pulse space-y-2">
                      <div className="h-4 w-4/5 rounded bg-muted" />
                      <div className="h-3 w-1/3 rounded bg-muted" />
                      <div className="h-3 w-full rounded bg-muted" />
                    </li>
                  ))}
                </ul>
              ) : recentNews?.length ? (
                <ul className="space-y-5">
                  {recentNews.map((item) => (
                    <li
                      key={item._id}
                      className="border-b border-border pb-5 last:border-b-0 last:pb-0"
                    >
                      <Link
                        href={`/pages/news/${item.slug}`}
                        className="group block"
                      >
                        <h3 className="font-montserrat text-sm font-semibold leading-6 text-foreground transition-colors group-hover:text-primary">
                          {item.title}
                        </h3>
                        <time
                          className="mt-1 flex items-center gap-1.5 font-inter text-xs text-muted-foreground"
                          dateTime={new Date(item.createdAt).toISOString()}
                        >
                          <CalendarDays
                            aria-hidden="true"
                            className="size-3.5"
                          />
                          {new Date(item.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            },
                          )}
                        </time>
                        <p className="mt-2 line-clamp-2 font-inter text-sm leading-5 text-muted-foreground">
                          {item.excerpt}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-1 font-inter text-xs font-medium text-secondary transition-colors group-hover:text-primary">
                          Read news
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 transition-transform group-hover:translate-x-0.5"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-inter text-sm text-muted-foreground">
                  No other news available.
                </p>
              )}
            </CardContent>
          </Card>
        </aside>

        <div className="lg:col-start-1">
          <NewsCommentForm newsId={news._id} />
        </div>
      </div>
    </main>
  );
};

export default NewsDetail;