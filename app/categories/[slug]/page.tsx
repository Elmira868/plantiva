import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { categories } from "@/lib/categories";
import CategoryProducts from "@/components/categories/CategoryProducts";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

const CategoryPage = async ({ params }: Props) => {
  const { slug } = await params;

  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-8 sm:px-6 sm:py-10 lg:py-14">
      {/* Back Navigation */}
      <Link
        href="/"
        className="group mb-8 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-800 focus-visible:ring-offset-4 sm:mb-12"
      >
        <ArrowLeft
          size={17}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
        />
        Back to Home
      </Link>

      {/* Category Header */}
      <header className="mb-8 border-b border-stone-200 pb-6 sm:mb-12 sm:pb-8">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
          {category.title}
        </h1>

        <p className="mt-3 max-w-2xl text-pretty text-sm leading-7 text-stone-500 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
          {category.description}
        </p>
      </header>

      {/* Products */}
      <section aria-label={`${category.title} products`}>
        <CategoryProducts slug={slug} />
      </section>
    </main>
  );
};

export default CategoryPage;