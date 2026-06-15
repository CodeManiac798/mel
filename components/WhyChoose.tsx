import { Gem, HeartHandshake, Leaf, ScanEye, Sparkles } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { reasons } from "@/lib/content";

const icons = [HeartHandshake, Leaf, Gem, ScanEye, Sparkles];

export default function WhyChoose() {
  return (
    <section className="bg-cream py-24 lg:py-36">
      <div className="container-luxe grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Sticky intro + image */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="eyebrow">The Difference</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-serif mt-6 text-4xl sm:text-5xl lg:text-[3.5rem]">
              Why Clients Keep Coming Back
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal-soft">
              It's never just a treatment. It's the feeling of being truly cared
              for — of being in expert hands that notice the details others miss.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 hidden aspect-[5/4] w-full overflow-hidden rounded-[2px] lg:block">
              <SmartImage
                photo="1512496015851-a90fb38ba796"
                alt="The calm, intimate Beleza by Mel studio experience"
                width={800}
                sizes="40vw"
              />
            </div>
          </Reveal>
        </div>

        {/* Reason cards */}
        <div className="flex flex-col">
          {reasons.map((reason, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <Reveal
                key={reason.title}
                delay={i * 0.06}
                as="article"
                className="group flex gap-6 border-t border-taupe/30 py-7 transition-colors duration-500 first:border-t-0"
              >
                <span className="font-serif text-2xl text-taupe">
                  0{i + 1}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ivory text-mocha transition-colors duration-500 group-hover:bg-charcoal group-hover:text-ivory">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-serif text-2xl text-charcoal lg:text-[1.75rem]">
                      {reason.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal-soft">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
