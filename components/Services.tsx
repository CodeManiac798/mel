"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  return (
    <section id="services" className="bg-cream py-24 lg:py-36">
      <div className="container-luxe">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="eyebrow justify-center">What I Offer</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-serif mt-6 text-4xl sm:text-5xl lg:text-[3.5rem]">
              Tailored Beauty Services
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-charcoal-soft sm:text-lg">
              A considered edit of treatments, each one shaped entirely around
              you — your features, your preferences, your sense of self.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {services.map((service, i) => (
            <motion.article
              key={service.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease }}
              className="group relative overflow-hidden rounded-[2px] bg-ivory shadow-[0_10px_40px_-24px_rgba(59,52,46,0.4)] transition-all duration-700 ease-soft hover:shadow-[0_24px_60px_-28px_rgba(59,52,46,0.5)]"
            >
              <div className="grid sm:grid-cols-[1fr]">
                {/* Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <div className="h-full w-full transition-transform duration-[1200ms] ease-soft group-hover:scale-105">
                    <SmartImage
                      photo={service.photo}
                      src={service.localSrc}
                      alt={`${service.name} treatment at Beleza by Mel`}
                      width={900}
                      sizes="(max-width: 640px) 100vw, 45vw"
                    />
                  </div>
                  <span className="absolute left-5 top-5 rounded-full bg-ivory/85 px-4 py-1.5 text-[0.65rem] uppercase tracking-wide text-charcoal backdrop-blur-sm">
                    {service.tagline}
                  </span>
                </div>

                {/* Body */}
                <div className="p-7 lg:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-3xl text-charcoal lg:text-4xl">
                      {service.name}
                    </h3>
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-taupe/40 text-mocha transition-all duration-500 ease-soft group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
                    {service.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-sand px-3.5 py-1.5 text-xs text-mocha"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 text-center">
          <a href="#book" className="btn-primary">
            Book Your Treatment
          </a>
        </Reveal>
      </div>
    </section>
  );
}
