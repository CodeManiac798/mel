import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { localImages } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="bg-ivory py-24 lg:py-36">
      <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Imagery */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
            <SmartImage
              photo="1616683693504-3ea7e9ad6fec"
              src={localImages.about}
              alt="Mel, founder of Beleza by Mel, in her studio"
              width={900}
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          {/* Floating accent image */}
          <div className="absolute -bottom-10 -right-6 hidden aspect-square w-40 overflow-hidden rounded-[2px] border-8 border-ivory shadow-xl sm:block lg:w-48">
            <SmartImage
              photo="1522337660859-02fbefca4702"
              alt="Close-up of precision beauty work"
              width={400}
              sizes="200px"
            />
          </div>
          {/* Signature plate */}
          <div className="absolute -left-4 top-8 hidden rounded-[2px] bg-charcoal px-6 py-4 text-ivory shadow-lg md:block">
            <p className="font-serif text-3xl leading-none">Mel</p>
            <p className="mt-1 text-[0.6rem] uppercase tracking-luxe text-champagne">
              Founder &amp; Beauty Expert
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="eyebrow">The Hands Behind The Beauty</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-serif mt-6 text-4xl sm:text-5xl lg:text-[3.5rem]">
              Beauty In Trusted Hands
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 text-base leading-relaxed text-charcoal-soft sm:text-lg">
              Beleza by Mel was born from a simple belief — that beauty should
              feel personal. Every treatment begins with a conversation, a close
              look, and a genuine understanding of what makes you, you.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-base leading-relaxed text-charcoal-soft">
              With years of refined expertise and an unwavering eye for detail,
              Mel approaches each appointment as a quiet ritual. No rushing. No
              templates. Just considered, premium care designed to enhance your
              natural beauty — never mask it.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-taupe/30 pt-8">
              <div>
                <p className="font-serif text-2xl text-charcoal">
                  Personal Attention
                </p>
                <p className="mt-2 text-sm text-charcoal-soft">
                  One client at a time, with your comfort at the centre.
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-charcoal">
                  Refined Expertise
                </p>
                <p className="mt-2 text-sm text-charcoal-soft">
                  Precision techniques honed over years of dedicated craft.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <a href="#book" className="btn-secondary mt-10">
              Begin Your Consultation
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
