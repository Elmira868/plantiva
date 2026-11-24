import HeroSlider from "@/components/shared/HeroSlider";
import LatestProducts from "@/components/products/LatestProducts";
import { featuresItem } from "@/constants/features";
import Image from "next/image";
import Categories from "@/components/categories/Categories";
import AllProductsSlider from "@/components/products/AllProductsSlider";
import PlantReviews from "@/components/plants/PlantReviews";
import LatestNews from "@/components/news/LatestNews";

const HomePage = () => {
  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />
      {/* Features */}
      <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 rounded-xl py-4">
        {featuresItem.map((feature) => (
          <div
            key={feature.title}
            className="flex flex-col gap-y-3 px-4 py-5 sm:px-5 lg:py-3"
          >
            <div className="flex items-center gap-x-3">
              <div className="shrink-0 text-gray-400">{feature.icon}</div>

              <h3 className="text-sm sm:text-base font-semibold text-gray-800">
                {feature.title}
              </h3>
            </div>

            <p className="text-xs sm:text-sm leading-6 text-gray-500 wrap-break-word">
              {feature.description}
            </p>
          </div>
        ))}
      </section>

      {/* New Collections */}
      <section className="flex flex-col lg:flex-row justify-evenly items-center gap-10 lg:gap-16 bg-white px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
        {/* Left */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 w-full lg:w-auto">
          <Image
            className="rounded-md w-[55%] sm:w-[400px] h-auto object-cover"
            src="/new-collection-11.jpg"
            alt="New Collection 1"
            width={400}
            height={200}
          />
          <Image
            className="rounded-md w-[40%] sm:w-[300px] h-auto object-cover"
            src="/new-collection-22.jpg"
            alt="New Collection 2"
            width={300}
            height={200}
          />
        </div>

        {/* Right */}
        <div className="flex flex-col items-start gap-y-5 w-full sm:w-3/4 lg:w-auto lg:max-w-xs">
          <span className="text-sm text-gray-400 font-inter font-bold">
            New Collections
          </span>

          <h2 className="text-2xl sm:text-3xl font-lora">House Shape Plant</h2>

          <p className="text-xs sm:text-sm text-gray-400 leading-6 max-w-xs">
            Casual multifunctional sofa beds head elevation comfortable sofa at
            daytime transforms into changes to a very comfortable bed at night.
          </p>
        </div>
      </section>
      {/* Latest Products */}
      <LatestProducts />
      {/* Categories */}
      <Categories />
      {/* All Products */}
      <AllProductsSlider />
      {/* Plant Review */}
      <PlantReviews />
      {/* Latest News */}
      <LatestNews />
    </div>
  );
};

export default HomePage;
