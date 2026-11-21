import Image from "next/image";
import Link from "next/link";

import { categories } from "@/lib/categories";

const Categories = () => {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Categories Grid */}
        <div
          className="
          grid grid-cols-2 gap-3
          sm:grid-cols-3
          lg:grid-cols-4 lg:grid-rows-[190px_190px]
          lg:gap-4
          xl:grid-rows-[220px_220px]
        "
        >
          {categories.map((category, index) => (
            <Link
              key={category.href}
              href={category.href}
              className={`
                group relative min-h-32.5 overflow-hidden
                rounded-xl sm:min-h-42.5
                lg:min-h-0
                ${index === 0 ? "col-span-2 row-span-2" : "col-span-1 row-span-1"}
              `}
            >
              <Image
                src={category.image}
                alt={category.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3 sm:p-4 lg:p-5">
                <h3 className="text-sm font-lora font-semibold text-white sm:text-base lg:text-lg">
                  {category.title}
                </h3>

                <span className="hidden text-sm text-white transition-transform duration-300 group-hover:translate-x-1 lg:block">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
