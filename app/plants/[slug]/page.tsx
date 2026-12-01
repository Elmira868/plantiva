import { notFound } from "next/navigation";

import CategoryProducts from "@/components/categories/CategoryProducts";
import { categories } from "@/lib/categories";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

const PlantCategoryPage = async ({ params }: Props) => {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-8 sm:px-6 sm:py-10 lg:py-14">
      <header className="mb-8 border-b border-stone-200 pb-6 sm:mb-12 sm:pb-8">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
          {category.title}
        </h1>
        <p className="mt-3 max-w-2xl text-pretty text-sm leading-7 text-stone-500 sm:mt-4 sm:text-base sm:leading-8 lg:text-lg">
          {category.description}
        </p>
      </header>

      <section aria-label={`${category.title} plants`}>
        <CategoryProducts slug={slug} />
      </section>
    </main>
  );
};

export default PlantCategoryPage;
