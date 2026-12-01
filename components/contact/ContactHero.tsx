
import { ArrowDown } from "lucide-react";

const ContactHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#f5f7f2] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      {/* Decorative Circle */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          {/* Section Label */}
          <span className="mb-5 inline-block rounded-full border border-accent bg-white px-4 py-2 text-xs font-medium font-lora uppercase tracking-[0.2em] text-primary">
            Contact Plantiva
          </span>

          {/* Heading */}
          <h1 className="font-lora text-4xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-7xl">
            Let's Talk About
            <span className="mt-2 block text-secondary">
              Plants & You
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 font-inter text-gray-600 sm:text-base sm:leading-8">
            Have a question, need some plant advice or want to share your
            experience? We'd love to hear from you. Let's grow together.
          </p>

          {/* CTA */}
          <a
            href="#contact-form"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-secondary"
          >
            Send Us a Message
            <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
