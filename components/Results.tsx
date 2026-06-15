import BeforeAfter from "@/components/ui/BeforeAfter";
import Reveal from "@/components/ui/Reveal";
import { results } from "@/lib/content";

export default function Results() {
  return (
    <section id="results" className="bg-ivory py-24 lg:py-36">
      <div className="container-luxe">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <span className="eyebrow">Real Transformations</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="heading-serif mt-6 text-4xl sm:text-5xl lg:text-[3.5rem]">
                Subtle Enhancements.
                <span className="block italic text-mocha">
                  Beautiful Results.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-charcoal-soft lg:pb-3">
              Drag to reveal the difference. Every result is achieved gently —
              enhancing what's already there, so you always look like you, on
              your most confident day.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:gap-8">
          {results.map((result, i) => (
            <Reveal key={result.title} delay={i * 0.08} as="article">
              <div className="overflow-hidden rounded-[2px] shadow-[0_14px_44px_-26px_rgba(59,52,46,0.5)]">
                <BeforeAfter
                  before={result.before}
                  after={result.after}
                  alt={result.title}
                />
              </div>
              <div className="mt-5">
                <h3 className="font-serif text-2xl text-charcoal">
                  {result.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-wide text-mocha">
                  {result.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
