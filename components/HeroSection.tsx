"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import StaggeredText from "@/components/ui/StaggeredText";

export default function HeroSection() {
  return (
    <section id="accueil" className="grain-overlay relative overflow-hidden bg-[#FBFBFD] pt-32 md:pt-40">
      <div className="absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(circle_at_70%_20%,rgba(0,104,55,0.16),transparent_55%)]" />
      <div className="absolute -left-20 top-52 h-56 w-56 rounded-full bg-[#F15A24]/8 blur-3xl" />

      <div className="mx-auto grid min-h-[88vh] w-full max-w-7xl gap-14 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500"
          >
            <span className="h-2 w-2 rounded-full bg-[#006837]" />
            On est la, tout pres
          </motion.p>

          <StaggeredText
            as="h1"
            text="Biliv. La logistique, l'effort en moins."
            splitBy="word"
            className="title-tight max-w-2xl text-4xl font-black leading-[1.03] text-[#0f172a] sm:text-5xl lg:text-6xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg"
          >
            Livraison locale, courses, reexpedition et coursiers pro. Une execution invisible,
            une experience ultra-propre pour le Togo et la diaspora.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#services"
              className="inline-flex items-center gap-2 rounded-full bg-[#006837] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(0,104,55,0.2)]"
            >
              Start Shipping
              <motion.span whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 350, damping: 20 }}>
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </MagneticButton>

            <a
              href="#contact"
              className="rounded-full border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition-colors hover:text-[#006837]"
            >
              Parler a un expert
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="absolute -inset-8 rounded-[2.2rem] bg-[radial-gradient(circle,rgba(0,104,55,0.22)_0%,rgba(0,104,55,0.02)_54%,transparent_74%)] blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-6 shadow-[0_35px_90px_rgba(15,23,42,0.12)]">
            <Image
              src="/hero-parcel.svg"
              alt="Colis premium Biliv avec aura lumineuse"
              width={960}
              height={640}
              priority
              className="h-auto w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
