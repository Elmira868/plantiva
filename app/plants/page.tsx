import Link from "next/link";

import CategoryProducts from "@/components/categories/CategoryProducts";
import { categories } from "@/lib/categories";

const PlantsPage = () => {
  return (
    <main className="container mx-auto px-4 py-8 sm:px-6 sm:py-10 lg:py-14">
      <header className="mb-8 border-b border-stone-200 pb-6 sm:mb-12 sm:pb-8">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-emerald-700">
          Find your next green companion
        </p>
        <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
          All Plants
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-sm leading-7 text-stone-500 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
          Explore our full collection or browse plants by category.
        </p>
      </header>

      <nav
        aria-label="Plant categories"
        className="mb-8 flex flex-wrap gap-2 sm:mb-10"
      >
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/plants/${category.slug}`}
            className="rounded-full border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {category.title}
          </Link>
        ))}
      </nav>

      <section aria-label="All plants">
        <CategoryProducts />
      </section>
    </main>
  );
};

export default PlantsPage;
