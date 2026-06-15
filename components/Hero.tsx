"use client";

import { motion } from "framer-motion";
import { ArrowDown, Check } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import { heroImages, trust } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-cream pt-28"
    >
      {/* Background image, right side on desktop */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 lg:left-[42%]">
          <div className="h-full w-full animate-kenburns">
            <SmartImage
              photo={heroImages.main}
              alt="A client glowing after a beauty treatment at Beleza by Mel"
              width={1600}
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>
        </div>
        {/* Editorial wash so text stays legible and the mood stays soft */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-cream/10 lg:via-cream/40 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/70 via-transparent to-cream/30" />
      </div>

      {/* Content */}
      <div className="container-luxe relative z-10">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="eyebrow"
          >
            Luxury Beauty, Tailored To You
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="heading-serif mt-6 text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
          >
            Enhancing Beauty,
            <span className="block italic text-mocha">Effortlessly.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="mt-7 max-w-md text-base leading-relaxed text-charcoal-soft sm:text-lg"
          >
            Luxury beauty treatments designed to help you feel confident,
            refreshed, and beautifully yourself.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a href="#book" className="btn-primary">
              Book Consultation
            </a>
            <a href="#services" className="btn-secondary">
              Explore Services
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55, ease }}
            className="mt-12 grid max-w-lg grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2"
          >
            {trust.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm text-charcoal-soft"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
                {item}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-mocha lg:flex"
        aria-label="Scroll to discover more"
      >
        <span className="text-[0.65rem] uppercase tracking-luxe">Discover</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
        </motion.span>
      </motion.a>
    </section>
  );
}
