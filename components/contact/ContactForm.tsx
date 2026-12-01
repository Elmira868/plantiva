"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle2 } from "lucide-react";
import Image from "next/image";

import {
  contactSchema,
  ContactFormValues,
} from "@/app/schemas/contactSchema";

const ContactForm = () => {
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  // Handle form submission
  const onSubmit = async (data: ContactFormValues) => {
    try {
      setSuccessMessage("");

      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Display submitted data
      console.log("Contact Form Data:", data);

      setSuccessMessage(
        "Your message has been received successfully!"
      );

      reset();
    } catch {
      setSuccessMessage("");
    }
  };

  // Shared input styles
  const inputStyles =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:bg-white";

  // Shared error styles
  const errorStyles = "mt-1.5 text-xs text-red-500";

  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Form Content */}
        <div>
          <span className="mb-3 block font-lora text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Get In Touch
          </span>

          <h2 className="mb-4 font-lora text-3xl font-bold text-gray-900 sm:text-4xl">
            Send Us a Message
          </h2>

          <p className="mb-8 max-w-lg font-inter text-sm leading-7 text-gray-500 sm:text-base">
            Have a question about our plants? We'd love to hear from you.
            Send us a message and we'll get back to you soon.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >
            {/* Name & Email */}
            <div className="grid gap-5 sm:grid-cols-2">

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Your name"
                  {...register("name")}
                  className={inputStyles}
                />

                {errors.name && (
                  <p className={errorStyles}>
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Your email"
                  {...register("email")}
                  className={inputStyles}
                />

                {errors.email && (
                  <p className={errorStyles}>
                    {errors.email.message}
                  </p>
                )}
              </div>

            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Subject
              </label>

              <input
                id="subject"
                type="text"
                placeholder="What is this about?"
                {...register("subject")}
                className={inputStyles}
              />

              {errors.subject && (
                <p className={errorStyles}>
                  {errors.subject.message}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Your Message
              </label>

              <textarea
                id="message"
                rows={6}
                placeholder="Write your message here..."
                {...register("message")}
                className={`${inputStyles} resize-none`}
              />

              {errors.message && (
                <p className={errorStyles}>
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Success Message */}
            {successMessage && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700"
              >
                <CheckCircle2 size={18} />
                {successMessage}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white transition hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
            >
              {isSubmitting ? "Sending..." : "Send Message"}

              <Send
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

          </form>
        </div>

        {/* Contact Image */}
        <div className="relative hidden min-h-137.5 overflow-hidden rounded-3xl bg-green-100 lg:block">

          <Image
            src="/contact-us-form.jpg"
            alt="Contact us"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />

          {/* Image Content */}
          <div className="absolute bottom-10 left-8 right-8 text-white">
            <h3 className="mb-3 font-lora text-3xl font-semibold">
              Let's Grow Together
            </h3>

            <p className="max-w-md text-sm leading-7 text-white/80">
              Every plant has a story. Let us help you find the perfect
              green companion for your space.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactForm;