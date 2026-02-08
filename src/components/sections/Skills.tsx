"use client";

import { motion } from "framer-motion";

const skills = [
  { category: "Languages", items: ["Java", "C", "C++", "Python", "Javascript", "Typescript"] },
  { category: "CS Fundamentals", items: ["Computer Networks", "OS", "OOPs", "Software Engineering", "Data Structures"] },
  { category: "Development", items: ["SpringBoot", "React.js", "Node.js", "Next.js", "HTML/CSS", "TailwindCSS", "Spark", "ORM"] },
  { category: "Cloud & Databases", items: ["AWS (EC2, S3, Lambda)", "Firebase", "MySQL", "MongoDB", "PostgreSQL", "Convex"] },
  { category: "Tools", items: ["Git", "GitHub", "Docker", "Linux"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-black text-white border-b border-zinc-900">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="mb-16">
            <h2 className="text-4xl font-bold mb-6">Technical Arsenal</h2>
            <p className="text-zinc-400 max-w-xl">
                 A robust set of tools and technologies I leverage to build efficient, scalable systems.
            </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {skills.map((group, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                >
                    <h3 className="text-sm font-mono text-zinc-500 mb-6 uppercase tracking-wider border-b border-zinc-800 pb-2">
                        {group.category}
                    </h3>
                    <ul className="space-y-3">
                        {group.items.map((item) => (
                            <li key={item} className="text-zinc-300 font-medium hover:text-white transition-colors cursor-default block">
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
