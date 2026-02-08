"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "theStage Nonprofit Organization",
    role: "Developer Intern",
    period: "May 2024 - April 2025",
    description: "Architected a full-stack dashboard connecting students and teachers in the organization, implementing RESTful APIs for event management, with deployment on AWS (EC2, S3) using scalable cloud infrastructure.",
    tech: ["Next.js", "RESTful APIs", "AWS EC2", "AWS S3"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-zinc-950 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800 pb-8">
            <div>
                 <span className="text-zinc-500 font-mono text-sm tracking-wider uppercase">02 / Career Path</span>
                 <h2 className="mt-2 text-4xl font-bold md:text-5xl">Experience</h2>
            </div>
            <p className="max-w-md text-zinc-400 text-sm md:text-base">
                Building professional software with impact.
            </p>
        </div>

        <div className="relative border-l border-zinc-800 ml-3 md:ml-6 space-y-12 pl-8 md:pl-16">
            {experiences.map((exp, index) => (
                <div key={index} className="relative">
                    {/* Dot */}
                    <span className="absolute -left-[37px] md:-left-[69px] top-2 h-4 w-4 rounded-full border-2 border-zinc-950 bg-zinc-500" />
                    
                    <div className="bg-zinc-900/50 p-6 md:p-8 rounded-2xl border border-zinc-800/50 hover:border-zinc-700 transition-colors">
                         <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                             <div>
                                 <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                 <p className="text-zinc-400 font-medium">{exp.company}</p>
                             </div>
                             <span className="mt-2 md:mt-0 px-3 py-1 rounded-full bg-zinc-800 text-zinc-400 text-xs font-mono">
                                 {exp.period}
                             </span>
                         </div>
                         <p className="text-zinc-300 leading-relaxed max-w-2xl">
                             {exp.description}
                         </p>
                         <div className="mt-6 flex flex-wrap gap-2">
                             {exp.tech.map(t => (
                                 <span key={t} className="text-xs text-zinc-500 bg-zinc-950 border border-zinc-800 px-2 py-1 rounded">
                                     {t}
                                 </span>
                             ))}
                         </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
