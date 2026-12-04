
"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

import Image from "next/image";
import Link from "next/link";


import { ArrowRight, ArrowLeft , CalendarDays } from "lucide-react";
import { formatDate } from "@/lib/date";

type LatestNewsProps = {
  showAll?: boolean;
};

const LatestNews = ({ showAll = false }: LatestNewsProps) => {
  const latestNews = useQuery(api.news.getLatestNews);
  const allNews = useQuery(api.news.getAllNews);

  const news = showAll ? allNews : latestNews;

  if (news === undefined) {
    return (
      <section className="py-10 sm:py-14">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="animate-pulse">
              <div className="aspect-[4/3] rounded-xl bg-gray-200" />
              <div className="mt-4 h-3 w-24 rounded bg-gray-200" />
              <div className="mt-3 h-5 w-3/4 rounded bg-gray-200" />
              <div className="mt-3 h-4 w-full rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (news.length === 0) return null;

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      {/* Section Header */}
     
{/* Section Header */}
<div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
  <div className="min-w-0">
    <p className="mb-2 font-inter text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
      Our Journal
    </p>

    <h2 className="font-lora text-2xl font-bold text-gray-900 sm:text-3xl">
      {showAll ? "All News" : "Latest News"}
    </h2>

    <p className="mt-2 font-inter text-sm leading-6 text-gray-500 sm:text-base">
      Discover tips, guides and stories about plants.
    </p>
  </div>

  {showAll ? (
    <Link
      href="/"
      className="group inline-flex w-fit shrink-0 items-center gap-2 font-inter text-sm font-medium text-primary transition-colors hover:text-gray-500"
    >
      <ArrowLeft
        size={17}
        className="transition-transform group-hover:-translate-x-1"
      />
      Back To Home
    </Link>
  ) : (
    <Link
      href="/pages/news"
      className="group inline-flex w-fit shrink-0 items-center gap-2 font-inter text-sm font-medium text-primary transition-colors hover:text-gray-500"
    >
      View All
      <ArrowRight
        size={17}
        className="transition-transform group-hover:translate-x-1"
      />
    </Link>
  )}
</div>


      {/* News Grid */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {news.map((item) => (
          <article key={item._id} className="group min-w-0">
            <Link
              href={`/pages/news/${item.slug}`}
              className="block"
            >
              {/* Image */}
              <div className="relative mb-4 aspect-4/3 overflow-hidden rounded-xl bg-gray-100">
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : item.imageStorageId ? (
                  <NewsImage
                    storageId={item.imageStorageId}
                    title={item.title}
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm font-inter text-gray-400">
                    No image available
                  </div>
                )}
              </div>

              {/* Date */}
              <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
                <CalendarDays size={14} />
                <time dateTime={new Date(item.createdAt).toISOString()}>
                  {formatDate(item.createdAt, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </div>

              {/* Content */}
              <h3 className="mb-2 line-clamp-2 font-montserrat text-base font-semibold leading-7 text-primary transition-colors group-hover:text-gray-600">
                {item.title}
              </h3>

              <p className="line-clamp-2 font-inter text-sm leading-6 text-gray-500">
                {item.excerpt}
              </p>

              {/* Read More */}
              <span className="mt-4 inline-flex items-center gap-2 font-inter text-sm font-medium text-secondary transition-colors group-hover:text-primary">
                Read More
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
};

function NewsImage({
  storageId,
  title,
}: {
  storageId: Id<"_storage">;
  title: string;
}) {
  const imageUrl = useQuery(api.news.getNewsImageUrl, {
    storageId,
  });

  if (imageUrl === undefined) {
    return (
      <div className="h-full w-full animate-pulse bg-gray-200" />
    );
  }

  if (!imageUrl) {
    return (
      <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
        No image available
      </div>
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={title}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default LatestNews;
