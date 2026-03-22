"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import StaggeredText from "@/components/ui/StaggeredText";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#FBFBFD] py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#006837]">
          On est la, tout pres
        </p>

        <StaggeredText
          as="h2"
          text="Pret a simplifier votre logistique ?"
          className="title-tight text-3xl font-black text-[#0f172a] sm:text-4xl"
        />

        <div className="mt-7 flex justify-center">
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_20px_40px_rgba(37,211,102,0.3)]"
          >
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full border border-[#25D366]/40"
              animate={{ scale: [1, 1.35], opacity: [0.45, 0] }}
              transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
            />
            <MessageCircle className="h-9 w-9" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600"
        >
          <span className="relative flex h-3 w-3 items-center justify-center">
            <span className="status-dot absolute inline-flex h-3 w-3 rounded-full bg-[#006837]/40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#006837]" />
          </span>
          Disponibilite live WhatsApp
          <span className="font-semibold text-[#006837]">+228 97 87 37 37</span>
        </motion.div>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
          Contactez-nous directement par WhatsApp pour un devis ou une prise en charge rapide.
        </p>

        <div className="mt-10">
          <MagneticButton
            href="https://wa.me/22897873737?text=Bonjour%20Biliv%2C%20je%20souhaite%20demarrer%20une%20expedition."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#F15A24] px-7 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(241,90,36,0.28)]"
          >
            <MessageCircle className="h-4 w-4" />
            📞 +228 97 87 37 37 (WhatsApp)
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
