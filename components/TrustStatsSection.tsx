"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Temps moyen de reponse WhatsApp", value: "< 5 min" },
  { label: "Services operationnels", value: "4 piliers" },
  { label: "Disponibilite", value: "7j / 7" },
  { label: "Couverture", value: "Local + Diaspora" },
];

export default function TrustStatsSection() {
  return (
    <section className="bg-[#FBFBFD] py-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat, index) => (
          <motion.article
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="rounded-3xl border border-gray-100 bg-white p-6"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-gray-400">{stat.label}</p>
            <p className="mt-2 title-tight text-xl font-black text-[#006837]">{stat.value}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
