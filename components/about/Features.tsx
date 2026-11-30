import { ourFeatures } from "@/constants/aboutUs";

const OurFeatures = () => {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 bg-white">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-sm tracking-[3px] text-green-700 font-medium">
          WHAT MAKES US DIFFERENT
        </span>

        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4">
          Growing With Our Values
        </h2>

        <p className="text-gray-500 mt-4 leading-relaxed">
          We believe every plant deserves a place to grow and every space
          deserves a little more green.
        </p>
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {ourFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="group border border-gray-200 rounded-2xl p-8 sm:p-10 flex flex-col gap-5 transition-all duration-300 hover:border-green-700 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-green-50 text-green-800 flex items-center justify-center transition-colors duration-300 group-hover:bg-green-800 group-hover:text-white">
                <Icon size={28} strokeWidth={1.5} />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="text-gray-500 leading-7 text-sm sm:text-base">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OurFeatures;