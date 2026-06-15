import { Quote, Star } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { metrics, testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-charcoal py-24 text-ivory lg:py-36">
      <div className="container-luxe">
        {/* Trust metrics */}
        <Reveal>
          <div className="grid grid-cols-2 gap-y-10 border-b border-ivory/15 pb-16 lg:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.label} className="text-center">
                <p className="font-serif text-5xl font-light text-champagne lg:text-6xl">
                  {m.value}
                </p>
                <p className="mt-3 text-[0.65rem] uppercase tracking-luxe text-ivory/60">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Heading */}
        <div className="mt-16 text-center">
          <Reveal>
            <span className="eyebrow justify-center text-champagne before:bg-champagne/60">
              Client Experience
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-serif mt-6 text-4xl text-ivory sm:text-5xl lg:text-[3.5rem]">
              Loved By Clients
            </h2>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 0.1}
              as="article"
              className="flex h-full flex-col rounded-[2px] border border-ivory/10 bg-ivory/[0.04] p-8 backdrop-blur-sm transition-colors duration-500 hover:bg-ivory/[0.07]"
            >
              <Quote
                className="h-8 w-8 text-champagne/70"
                strokeWidth={1}
                fill="currentColor"
              />
              <p className="mt-5 flex-1 font-serif text-xl font-light leading-relaxed text-ivory/90">
                “{t.quote}”
              </p>

              <div className="mt-7 flex items-center gap-4 border-t border-ivory/10 pt-6">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                  <SmartImage
                    photo={t.photo}
                    alt={t.name}
                    width={120}
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="text-sm text-ivory">{t.name}</p>
                  <p className="text-xs text-ivory/55">{t.detail}</p>
                </div>
                <div className="ml-auto flex gap-0.5 text-gold-soft">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
