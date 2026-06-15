"use client";

import { FormEvent, useState } from "react";
import { Calendar, Check, ChevronDown, Phone, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { bookingServices } from "@/lib/content";

export default function Booking() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo only — wire to a booking provider / email service before launch.
    setSubmitted(true);
  };

  return (
    <section id="book" className="bg-ivory py-24 lg:py-36">
      <div className="container-luxe">
        <div className="overflow-hidden rounded-[2px] bg-sand shadow-[0_30px_80px_-50px_rgba(59,52,46,0.6)] lg:grid lg:grid-cols-2">
          {/* Editorial side */}
          <div className="relative min-h-[320px] overflow-hidden lg:min-h-full">
            <SmartImage
              photo="1457972729786-0411a3b2b626"
              alt="A serene moment of premium self-care"
              width={900}
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 lg:p-12">
              <p className="font-serif text-3xl font-light text-ivory lg:text-4xl">
                Your moment of calm
                <span className="block italic text-champagne">
                  begins here.
                </span>
              </p>
            </div>
          </div>

          {/* Form side */}
          <div className="p-8 sm:p-12 lg:p-14">
            <Reveal>
              <span className="eyebrow">Book Your Appointment</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="heading-serif mt-5 text-4xl sm:text-5xl">
                Ready To Feel Your Best?
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
                Book your personalised beauty appointment today. Share a few
                details and Mel will be in touch to confirm your time.
              </p>
            </Reveal>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 flex flex-col items-start gap-4 rounded-[2px] border border-gold/40 bg-ivory p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="font-serif text-2xl text-charcoal">
                    Thank you, beautiful.
                  </p>
                  <p className="mt-2 text-sm text-charcoal-soft">
                    Your request has been received. Mel will reach out shortly to
                    confirm your appointment and answer any questions.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-9 space-y-5">
                {/* Service */}
                <div>
                  <label
                    htmlFor="service"
                    className="mb-2 block text-xs uppercase tracking-wide text-mocha"
                  >
                    Service
                  </label>
                  <div className="relative">
                    <Sparkles className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
                    <select
                      id="service"
                      name="service"
                      required
                      defaultValue=""
                      className="w-full appearance-none rounded-[2px] border border-taupe/40 bg-ivory py-3.5 pl-11 pr-10 text-sm text-charcoal outline-none transition-colors duration-300 focus:border-charcoal"
                    >
                      <option value="" disabled>
                        Select a treatment
                      </option>
                      {bookingServices.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label
                    htmlFor="date"
                    className="mb-2 block text-xs uppercase tracking-wide text-mocha"
                  >
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      className="w-full rounded-[2px] border border-taupe/40 bg-ivory py-3.5 pl-11 pr-4 text-sm text-charcoal outline-none transition-colors duration-300 focus:border-charcoal"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs uppercase tracking-wide text-mocha"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" strokeWidth={1.5} />
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="Your contact number"
                      className="w-full rounded-[2px] border border-taupe/40 bg-ivory py-3.5 pl-11 pr-4 text-sm text-charcoal outline-none transition-colors duration-300 placeholder:text-taupe focus:border-charcoal"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary mt-2 w-full">
                  Book Consultation
                </button>
                <p className="text-center text-xs text-taupe">
                  No payment required to request your appointment.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
