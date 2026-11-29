
import Image from "next/image";
import Link from "next/link";
import {
  Sprout,
  Leaf,
  Flower2,
  ArrowUpRight,
  CircleHelp,
} from "lucide-react";

import {careCategories , careGuides , tips , faqs} from "@/constants/plantCare"

const PlantCarePage = () => {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#24352b]">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28">
          {/* Hero Text */}
          <div>
            <span className="mb-5 inline-block rounded-full bg-[#e5ece3] px-4 py-2 text-sm font-medium text-[#55745c]">
              GROW WITH CONFIDENCE
            </span>

            <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              A little care,
              <span className="block text-[#77967a]">
                a lot of growth.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600 md:text-lg">
              Every plant has its own needs. Discover simple
              tips and practical guides to help your plants
              thrive in every season.
            </p>

            <Link
              href="#care-guides"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#344b3b] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#526b57]"
            >
              Explore Care Guides
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Hero Image */}
          <div className="relative h-[350px] overflow-hidden rounded-3xl md:h-[500px]">
            <Image
              src="/plants/Monstera.jpg"
              alt="Green indoor plant"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Care Categories */}
      <section className="px-6 py-16 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#77967a]">
              Plant essentials
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              The basics of plant care
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-600">
              Understanding a few basic needs is the first
              step toward keeping your plants healthy.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careCategories.map((category) => {
              const Icon = category.icon;

              return (
                <div
                  key={category.title}
                  className="rounded-2xl border border-[#e8e6df] bg-white p-6 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8efe7] text-[#55745c]">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-semibold">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {category.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Care Guides */}
      <section
        id="care-guides"
        className="bg-[#f0f1eb] px-6 py-20 md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#77967a]">
                Learn & grow
              </p>

              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                Plant care guides
              </h2>
            </div>

            <p className="max-w-md leading-7 text-gray-600">
              Simple guides to help you build better habits
              and understand your plants.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {careGuides.map((guide) => (
              <article
                key={guide.title}
                className="overflow-hidden rounded-2xl bg-white"
              >
                {/* Guide Image */}
                <div className="relative h-64">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    className="object-cover transition duration-500 hover:scale-105"
                  />
                </div>

                {/* Guide Content */}
                <div className="p-6">
                  <span className="text-xs font-semibold tracking-widest text-[#77967a]">
                    {guide.tag}
                  </span>

                  <h3 className="mt-3 text-xl font-semibold leading-snug">
                    {guide.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {guide.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#55745c]">
                    Read Guide
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative h-[350px] overflow-hidden rounded-3xl md:h-[450px]">
            <Image
              src="/plants/Monstera.jpg"
              alt="Indoor plant care"
              fill
              className="object-cover"
            />
          </div>

          {/* Tips */}
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8efe7] text-[#55745c]">
              <Leaf size={24} />
            </div>

            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#77967a]">
              Daily care
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Small habits,
              <span className="block">healthy plants.</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Caring for plants doesn't have to be complicated.
              A few simple habits can make a big difference.
            </p>

            <ul className="mt-8 space-y-5">
              {tips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e8efe7] text-[#55745c]">
                    <Flower2 size={15} />
                  </div>

                  <span className="leading-7 text-gray-700">
                    {tip}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#f0f1eb] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#55745c]">
              <CircleHelp size={24} />
            </div>

            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#77967a]">
              Got questions?
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl bg-white p-6"
              >
                <summary className="cursor-pointer list-none font-medium">
                  <div className="flex items-center justify-between gap-4">
                    {faq.question}

                    <span className="text-xl text-[#77967a] transition group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-20 text-center md:px-12">
        <div className="mx-auto max-w-3xl">
          <Sprout
            size={36}
            className="mx-auto text-[#77967a]"
          />

          <h2 className="mt-5 text-3xl font-semibold md:text-4xl">
            Find your next green companion
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-600">
            Bring a little more nature into your space.
            Explore our collection and find the plant
            that's right for you.
          </p>

          <Link
            href="/plants"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#344b3b] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#526b57]"
          >
            Explore Plants
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default PlantCarePage;