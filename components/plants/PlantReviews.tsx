"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

import Image from "next/image";
import { Star } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { formatDate } from "@/lib/date";

import "swiper/css";

// Stars
const Stars = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5" aria-label={`${rating} out of 5`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        size={14}
        className={
          i < rating
            ? "fill-amber-400 text-amber-400"
            : "fill-transparent text-muted-foreground/30"
        }
      />
    ))}
  </div>
);

const PlantReviews = () => {
  const reviews = useQuery(api.reviews.getAllReviews);

  if (reviews === undefined) {
    return (
      <section className="mt-16">
        <div className="mb-6 h-7 w-48 animate-pulse rounded-md bg-muted" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-44 animate-pulse rounded-2xl bg-muted/60"
            />
          ))}
        </div>
      </section>
    );
  }

  if (reviews.length === 0) {
    return (
      <section className="mt-16 rounded-2xl border border-dashed py-12 text-center">
        <p className="text-sm text-muted-foreground">No reviews yet.</p>
      </section>
    );
  }
// Average score
  const average =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <section className="mt-16 bg-white">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div className="md:ml-5 mt-5">
          <h2 className="text-2xl font-lora font-semibold tracking-tight sm:text-3xl">
            Customer Reviews
          </h2>
          <p className="mt-1 font-inter text-sm text-muted-foreground">
            What people say about our plants
          </p>
        </div>
{/* Average score box */}
        <div className="flex items-center gap-2 rounded-full border bg-background md:mr-5 px-4 py-2">
          <Star size={16} className="fill-amber-400 text-amber-400" />
          <span className="text-sm font-semibold">{average.toFixed(1)}</span>
          <span className="text-sm font-inter text-muted-foreground">
            · {reviews.length} reviews
          </span>
        </div>
      </div>

      {/* Slider */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={reviews.length > 3}
        speed={700}
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        className="pb-2"
      >
        {reviews.map((review) => (
          <SwiperSlide key={review._id} className="h-auto mb-8">
            <article className="flex h-full flex-col gap-4  border bg-card p-5 transition-colors hover:border-foreground/20">
              {/* User */}
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-muted">
                  {review.imageUrl ? (
                    <Image
                      src={review.imageUrl}
                      alt={review.userName}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center text-sm font-semibold font-inter text-muted-foreground">
                      {review.userName?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-inter font-semibold">
                    {review.userName}
                  </h3>
                  <time
                    className="text-xs font-inter text-muted-foreground"
                    dateTime={new Date(review.createdAt).toISOString()}
                  >
                  {formatDate(review.createdAt)}
                  </time>
                </div>
              </div>

              <Stars rating={review.rating} />

              <p className="line-clamp-4 wrap-break-word font-inter text-sm leading-6 text-muted-foreground">
                {review.comment}
              </p>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default PlantReviews;