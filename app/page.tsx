import HeroSlider from "@/components/shared/HeroSlider";
import { featuresItem } from "@/constants/features";


const HomePage = () => {

  return ( <div>
  {/* Hero Slider */}
<HeroSlider/>
{/* Features */}
<div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 rounded-xl py-4">
  {featuresItem.map((feature) => (
    <div
      key={feature.title}
      className="flex flex-col gap-y-3 px-4 py-5 sm:px-5 lg:py-3"
    >
      <div className="flex items-center gap-x-3">
        <div className="shrink-0 text-gray-400">
          {feature.icon}
        </div>

        <h3 className="text-sm sm:text-base font-semibold text-gray-800">
          {feature.title}
        </h3>
      </div>

      <p className="text-xs sm:text-sm leading-6 text-gray-500 wrap-break-word">
        {feature.description}
      </p>
    </div>
  ))}
</div>
  </div> );
}
 
export default HomePage;