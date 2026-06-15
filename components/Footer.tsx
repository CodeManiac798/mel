import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { brand, nav } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-luxe py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-3xl tracking-tight">Beleza</span>
              <span className="mt-1 text-[0.65rem] uppercase tracking-luxe text-champagne">
                by Mel
              </span>
            </div>
            <p className="mt-6 max-w-xs font-serif text-2xl font-light leading-snug text-ivory/80">
              Enhancing beauty, effortlessly.
            </p>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors duration-500 hover:bg-ivory hover:text-charcoal"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>

          {/* Explore */}
          <div>
            <p className="text-[0.65rem] uppercase tracking-luxe text-ivory/50">
              Explore
            </p>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-sm text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[0.65rem] uppercase tracking-luxe text-ivory/50">
              Get In Touch
            </p>
            <ul className="mt-6 space-y-4 text-sm text-ivory/80">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-champagne" strokeWidth={1.5} />
                <a href={`mailto:${brand.email}`} className="hover:text-ivory">
                  {brand.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-champagne" strokeWidth={1.5} />
                <a
                  href={`tel:${brand.phone.replace(/\s+/g, "")}`}
                  className="hover:text-ivory"
                >
                  {brand.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-champagne" strokeWidth={1.5} />
                <span>{brand.location}</span>
              </li>
            </ul>
            <a href="#book" className="btn-secondary mt-8 border-ivory/30 text-ivory hover:bg-ivory hover:text-charcoal">
              Book Appointment
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/40 sm:flex-row">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <p className="tracking-wide">Crafted with care · Beauty in trusted hands</p>
        </div>
      </div>
    </footer>
  );
}
