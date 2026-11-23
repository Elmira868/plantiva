"use client";

import { useQuery } from "convex/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { api } from "@/convex/_generated/api";

type NewsDetailProps = {
  slug: string;
};

const NewsDetail = ({ slug }: NewsDetailProps) => {
  const news = useQuery(api.news.getNewsBySlug, {
    slug,
  });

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

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
      <Link
        href="/pages/news"
        className="mb-8 inline-flex items-center gap-2 text-sm font-inter font-medium text-gray-600"
      >
        <ArrowLeft size={16} />
        All news
      </Link>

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
    </main>
  );
};

export default NewsDetail;