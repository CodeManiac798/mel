import { Instagram as InstagramIcon } from "lucide-react";
import SmartImage from "@/components/ui/SmartImage";
import Reveal from "@/components/ui/Reveal";
import { brand, instagramPosts } from "@/lib/content";

export default function Instagram() {
  return (
    <section className="bg-ivory pb-24 pt-8 lg:pb-32">
      <div className="container-luxe">
        <div className="text-center">
          <Reveal>
            <span className="eyebrow justify-center">{brand.instagramHandle}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-serif mt-6 text-4xl sm:text-5xl lg:text-[3.5rem]">
              Follow The Beauty Journey
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-prose text-base leading-relaxed text-charcoal-soft">
              A quiet diary of transformations, behind-the-scenes detail and
              everyday inspiration.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {instagramPosts.map((photo, i) => (
            <Reveal key={`${photo}-${i}`} delay={(i % 6) * 0.05}>
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-[2px]"
              >
                <div className="h-full w-full transition-transform duration-[1100ms] ease-soft group-hover:scale-110">
                  <SmartImage
                    photo={photo}
                    alt="Beleza by Mel on Instagram"
                    width={500}
                    sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 16vw"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 opacity-0 transition-all duration-500 group-hover:bg-charcoal/40 group-hover:opacity-100">
                  <InstagramIcon className="h-6 w-6 text-ivory" strokeWidth={1.5} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <InstagramIcon className="h-4 w-4" strokeWidth={1.5} />
            Follow on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}
