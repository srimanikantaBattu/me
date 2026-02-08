"use client";

import { motion } from "framer-motion";

const roles = [
  {
    role: "GDG Campus Head",
    org: "Google Developer Groups",
    period: "2023 - Present",
    desc: "Led a community of 500+ developers. Organized 10+ workshops on Cloud & AI.",
  },
  {
    role: "Full-Stack Mentor",
    org: "CodeForCause",
    period: "2022 - 2023",
    desc: "Mentored 50+ students in React & Node.js. Conducted code reviews and pair programming sessions.",
  },
];

export default function Leadership() {
  return (
    <section className="py-24 bg-zinc-950 text-white border-b border-zinc-900">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-12">
            <h2 className="text-3xl font-bold">Leadership & Community</h2>
            <p className="text-zinc-500 mt-2">Giving back to the developer ecosystem.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
            {roles.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="p-8 rounded-2xl bg-zinc-900/20 border border-zinc-800 hover:bg-zinc-900/40 transition-colors"
                >
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-xl font-bold text-white">{item.role}</h3>
                            <p className="text-zinc-400 font-mono text-sm">{item.org}</p>
                        </div>
                        <span className="text-xs font-mono text-zinc-600 bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                            {item.period}
                        </span>
                    </div>
                    <p className="text-zinc-300 leading-relaxed">
                        {item.desc}
                    </p>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
