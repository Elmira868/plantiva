import {ArrowUpRight } from "lucide-react";
import {contactInfo} from '@/constants/contact'
const ContactInfo = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      {/* Section Header */}
      <div className="mb-10">
        <span className="mb-3 block text-xs font-lora font-medium uppercase tracking-[0.2em] text-primary">
          Get In Touch
        </span>

        <h2 className="font-lora text-2xl font-semibold text-gray-900 sm:text-3xl">
          We're Here to Help
        </h2>

        <p className="mt-3 max-w-lg text-sm leading-7 font-inter text-gray-500 sm:text-base">
          Whether you have a question about your order or need help caring
          for your plants, our team is ready to help.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contactInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group flex flex-col rounded-2xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:border-accent hover:bg-green-100/15 sm:p-6"
            >
              {/* Icon */}
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon size={22} />
              </div>

              {/* Card Content */}
              <h3 className="text-base font-lora font-semibold text-gray-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm font-inter leading-6 text-gray-500">
                {item.description}
              </p>

              {/* Contact Link */}
              {item.href ? (
                <a
                  href={item.href}
                  className="mt-5 flex items-start justify-between gap-2 text-sm font-medium text-primary transition-colors hover:text-secondary"
                >
                  <span className="break-all">{item.value}</span>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              ) : (
                <p className="mt-5 text-sm font-medium leading-6 text-primary">
                  {item.value}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ContactInfo;
