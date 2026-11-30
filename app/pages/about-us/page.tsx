import BestFeatures from "@/components/about/BestFeatures";
import OurFeatures from "@/components/about/Features";
import Team from "@/components/about/Team";
import Image from "next/image";

const AboutUsPage = () => {
  return (
    <main className="w-full">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-20">
        {/* Hero Text */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <span className="text-sm tracking-[3px] text-secondary font-medium">
            ABOUT OUR ONLINE STORE
          </span>

          <div className="flex flex-col gap-4">
            <h1 className="text-4xl sm:text-5xl font-semibold font-lora text-gray-900">
              Hello,
            </h1>

            <h2 className="text-3xl sm:text-4xl font-lora font-medium text-gray-800 leading-tight">
              With 25+ Years Of Experience
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed">
              Over 25 years Ecommerce helping companies reach their financial
              and branding goals.
            </p>
          </div>

          <p className="text-gray-600 leading-8">
            The perfect way to enjoy brewing tea on low hanging fruit to
            identify. Duis autem vel eum iriure dolor in hendrerit in vulputate
            velit esse molestie consequat, vel illum dolore eu feugiat nulla
            facilisis. For me, the most important part of improving at
            photography.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative w-full lg:w-1/2 h-75 sm:h-100 lg:h-125">
          <Image
            src="/about-us/about-us-hero.jpg"
            fill
            alt="Hero image"
            className="object-cover rounded-2xl"
          />
        </div>
      </section>
      <OurFeatures />
      {/* Our Team */}
      <section className="py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Team Text */}
          <div className="mb-10 text-center sm:mb-14">
            <span className="mb-3 block text-sm font-inter font-medium uppercase tracking-[0.25em] text-secondary">
              Meet Our Team
            </span>

            <h2 className="text-3xl font-semibold font-lora text-primary sm:text-4xl lg:text-5xl">
              Our Best Team
            </h2>

            <p className="mx-auto mt-4 max-w-2xl font-inter text-sm leading-7 text-gray-500 sm:text-base">
              Behind every beautiful plant is a team of passionate people
              dedicated to bringing nature closer to your home.
            </p>
          </div>

          {/* Team Images */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {/* Image 1 */}
            <div className="group relative h-72 overflow-hidden rounded-2xl sm:h-80 lg:h-[420px]">
              <Image
                src="/about-us/about-1.jpg"
                fill
                alt="Our team working together"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Passionate About Plants
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Bringing nature into everyday life.
                </p>
              </div>
            </div>

            {/* Image 2 */}
            <div className="group relative h-72 overflow-hidden rounded-2xl sm:h-80 lg:h-[420px]">
              <Image
                src="/about-us/about-2.jpg"
                fill
                alt="Our team taking care of plants"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">
                  Growing Together
                </h3>
                <p className="mt-2 text-sm text-white/80">
                  Making green living easier for everyone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <BestFeatures/>
      <Team/>
    </main>
  );
};

export default AboutUsPage;
