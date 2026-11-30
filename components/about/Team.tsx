import { team } from "@/constants/aboutUs";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const Team = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      {/* Section Header */}
      <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mb-3 block text-sm font-medium uppercase tracking-[0.2em] text-green-700">
            Meet Our People
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            The People Behind Plantiva
          </h2>
        </div>

        <p className="max-w-md text-sm leading-7 text-gray-500 sm:text-base">
          Meet the passionate team dedicated to bringing nature closer to your
          home and making every plant journey easier.
        </p>
      </div>

      {/* Team Members */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {team.map((member) => (
          <div
            key={member.image}
            className="group overflow-hidden rounded-2xl bg-gray-50"
          >
            {/* Member Image */}
            <div className="relative aspect-4/5 overflow-hidden">
              <Image
                src={member.image}
                fill
                alt={member.name}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

              {/* Contact Icons */}
              <div className="absolute right-3 top-3 flex flex-col gap-2 sm:right-4 sm:top-4 sm:translate-y-2 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                <a
                  href={`mailto:${member.email}`}
                  aria-label={`Email ${member.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow-sm transition-colors hover:bg-primary hover:text-white"
                >
                  <Mail size={18} />
                </a>

                <a
                  href={`tel:${member.phone}`}
                  aria-label={`Call ${member.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow-sm transition-colors hover:bg-primary hover:text-white"
                >
                  <Phone size={18} />
                </a>
              </div>

              {/* Image Label */}
              <div className="absolute bottom-4 left-4 right-4 sm:translate-y-3 sm:opacity-0 sm:transition-all sm:duration-500 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                <p className="text-sm font-medium font-inter text-white">
                  Growing together, naturally.
                </p>
              </div>
            </div>

            {/* Member Info */}
            <div className="flex items-center justify-between gap-3 p-4 sm:p-6">
              <div className="min-w-0">
                <p className="mb-2 text-xs font-inter font-medium uppercase tracking-wider text-secondary">
                  {member.job_title}
                </p>

                <h3 className="text-lg font-lora font-semibold text-gray-900">
                  {member.name}
                </h3>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-all duration-300 group-hover:border-secondary group-hover:bg-secondary group-hover:text-white">
                <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;