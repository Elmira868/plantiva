import { bestFeatures } from "@/constants/aboutUs";

const BestFeatures = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 bg-white">
      {/* Features Text */}
      <div className="mb-12 text-center sm:mb-16">
        <h3 className="mb-3 text-sm font-inter font-semibold uppercase tracking-[0.2em] text-primary">
          Best Features
        </h3>

        <h1 className="text-2xl font-bold font-lora text-primary sm:text-3xl lg:text-4xl">
          Complete Customer Ideas
        </h1>

        <p className="mx-auto mt-4 max-w-2xl font-inter text-sm leading-7 text-gray-500 sm:text-base">
          Discover what makes our plant store special and how we make
          bringing nature into your home easier.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {bestFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-100 hover:shadow-lg sm:p-8"
            >
              {/* Icon */}
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-background text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon className="h-7 w-7" />
              </div>

              {/* Feature Title */}
              <h2 className="mb-3 text-lg font-semibold font-lora text-primary sm:text-xl">
                {feature.title}
              </h2>

              {/* Feature Description */}
              <p className="text-sm leading-7 font-inter text-gray-500 sm:text-base">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BestFeatures;