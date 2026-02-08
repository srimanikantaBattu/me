"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950 text-white border-b border-zinc-900">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-start">
            
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
            >
                <h2 className="text-4xl font-bold md:text-5xl leading-tight">
                    Beyond the Code.
                </h2>
                <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
                    <p>
                        I&apos;m a passionate engineer who thrives at the intersection of complex systems and intuitive design. 
                        Driven by curiosity, I build scalable solutions that solve real-world problems.
                    </p>
                    <p>
                        My journey isn&apos;t just about writing code; it&apos;s about understanding the &quot;why&quot; behind every feature. 
                        From optimizing database queries to crafting pixel-perfect UIs, I obsess over the details that matter.
                    </p>
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-6"
            >
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                    <h3 className="text-3xl font-bold text-white mb-2">3+</h3>
                    <p className="text-sm text-zinc-500 uppercase tracking-wider">Years Experience</p>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                    <h3 className="text-3xl font-bold text-white mb-2">15+</h3>
                    <p className="text-sm text-zinc-500 uppercase tracking-wider">Projects Shipped</p>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                    <h3 className="text-3xl font-bold text-white mb-2">4k+</h3>
                    <p className="text-sm text-zinc-500 uppercase tracking-wider">Users Impacted</p>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                    <h3 className="text-3xl font-bold text-white mb-2">8+</h3>
                    <p className="text-sm text-zinc-500 uppercase tracking-wider">Hackathons Won</p>
                </div>
            </motion.div>

        </div>
      </div>
    </section>
  );
}
