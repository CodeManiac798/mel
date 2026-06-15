"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brand, nav } from "@/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-soft ${
        scrolled
          ? "bg-ivory/85 backdrop-blur-md shadow-[0_1px_0_rgba(59,52,46,0.06)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container-luxe flex items-center justify-between py-5">
        {/* Logo */}
        <a
          href="#top"
          className="group flex flex-col leading-none"
          aria-label={`${brand.name} home`}
        >
          <span className="font-serif text-2xl tracking-tight text-charcoal">
            Beleza
          </span>
          <span className="text-[0.6rem] uppercase tracking-luxe text-mocha">
            by Mel
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="link-underline text-xs uppercase tracking-wide text-charcoal-soft transition-colors hover:text-charcoal"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a href="#book" className="btn-primary hidden sm:inline-flex">
            Book Appointment
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(true)}
            className="text-charcoal lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-ivory lg:hidden"
          >
            <div className="container-luxe flex items-center justify-between py-5">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-2xl tracking-tight text-charcoal">
                  Beleza
                </span>
                <span className="text-[0.6rem] uppercase tracking-luxe text-mocha">
                  by Mel
                </span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-charcoal"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
              }}
              className="container-luxe mt-10 flex flex-col gap-6"
            >
              {nav.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-4xl font-light text-charcoal"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>

            <div className="container-luxe mt-12">
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
