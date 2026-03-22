"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-3 z-50 px-4 md:top-5">
      <motion.div
        animate={{
          width: isScrolled ? "min(980px, calc(100vw - 1.5rem))" : "min(1100px, calc(100vw - 1.5rem))",
          y: isScrolled ? 0 : 6,
        }}
        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
        className="mx-auto rounded-full border border-gray-100 bg-white/75 px-5 py-3 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl"
      >
        <div className="flex items-center justify-between">
          <a href="#accueil" className="group inline-flex items-center gap-3">
            <div className="relative grid h-8 w-8 place-items-center rounded-2xl bg-[#006837]">
              <span className="text-xs font-black tracking-tight text-white">B</span>
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#F15A24]" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-black tracking-[-0.04em] text-[#0f172a]">
                Biliv Services
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-gray-400">
                Invisible Tech Logistics
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-500 transition-colors hover:text-[#006837]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <MagneticButton
              href="https://wa.me/22897873737"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#006837] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0a7d46]"
            >
              <MessageCircle className="w-4 h-4" />
              Contact
            </MagneticButton>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <motion.a
              href="https://wa.me/22897873737"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center overflow-hidden rounded-full bg-[#006837] px-3 text-white"
              animate={{ width: isScrolled ? 36 : 92 }}
              transition={{ duration: 0.28 }}
              aria-label="Contact WhatsApp"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <AnimatePresence mode="wait">
                {!isScrolled ? (
                  <motion.span
                    key="label"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 4 }}
                    className="ml-2 text-xs font-semibold"
                  >
                    Contact
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </motion.a>
            <button
              className="rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label="Ouvrir le menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen ? (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 overflow-hidden rounded-2xl border border-gray-100 bg-white p-3 md:hidden"
            >
              <div className="space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-[#006837]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
