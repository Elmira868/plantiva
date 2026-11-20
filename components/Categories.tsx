
import Image from "next/image";
import Link from "next/link";

type Category = {
  image: string;
  title: string;
  href: string;
  className: string;
};

const categories: Category[] = [
  {
    image: "/categories/garden-plants.jpg",
    title: "Garden Plants",
    href: "/categories/garden-plants",
    className: "garden",
  },
  {
    image: "/categories/house-plants.jpg",
    title: "House Plants",
    href: "/categories/house-plants",
    className: "house",
  },
  {
    image: "/categories/office-plants.jpg",
    title: "Office Plants",
    href: "/categories/office-plants",
    className: "office",
  },
  {
    image: "/categories/small-plants.jpg",
    title: "Small Plants",
    href: "/categories/small-plants",
    className: "small",
  },
  {
    image: "/categories/succulent.jpg",
    title: "Succulents",
    href: "/categories/succulents",
    className: "succulent",
  },
];

const Categories = () => {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Categories Grid */}
        <div className="
          grid grid-cols-2 gap-3
          sm:grid-cols-3
          lg:grid-cols-4 lg:grid-rows-[190px_190px]
          lg:gap-4
          xl:grid-rows-[220px_220px]
        ">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className={`
                group relative min-h-32.5 overflow-hidden
                rounded-xl sm:min-h-42.5
                lg:min-h-0
                ${category.className === "garden" ? "col-span-2 row-span-2" : ""}
                ${category.className === "house" ? "col-span-1 row-span-1" : ""}
                ${category.className === "office" ? "col-span-1 row-span-1" : ""}
                ${category.className === "small" ? "col-span-1 row-span-1" : ""}
                ${category.className === "succulent" ? "col-span-1 row-span-1" : ""}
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
