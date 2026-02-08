"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "TutlyLabs",
    category: "LMS Platform",
    description: "Developed and deployed an LMS currently adopted by 4 colleges, serving 4000+ students and 50+ mentors. Features course creation, student enrollment, attendance tracking, visual analytics, interactive coding playgrounds, and mentor evaluation tools.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "AWS", "Docker", "Turborepo"],
    link: "https://github.com/srimanikantaBattu",
    year: "2024",
  },
  {
    title: "Capture The Flag",
    category: "Cybersecurity Platform",
    description: "Architected a custom room-based CTF platform with sequential unlocking logic, automated challenge validation, team-based scoring, and real-time leaderboards to replace traditional static formats.",
    tech: ["Vite", "Convex", "Node.js", "Socket.io", "TailwindCSS"],
    link: "https://github.com/srimanikantaBattu",
    year: "2023",
  },
  {
    title: "Boarding House Control",
    category: "Hostel Management System",
    description: "Developed a comprehensive Hostel Management System enabling members to perform essential functions such as hostel fee payments, ground-slot bookings, and online outpass approvals.",
    tech: ["SpringBoot", "MongoDB", "React.js", "TailwindCSS"],
    link: "https://github.com/srimanikantaBattu",
    year: "2023",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-black text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800 pb-8">
            <div>
                <span className="text-zinc-500 font-mono text-sm tracking-wider uppercase">01 / Selected Works</span>
                <h2 className="mt-2 text-4xl font-bold md:text-5xl">Featured Projects</h2>
            </div>
            <p className="max-w-md text-zinc-400 text-sm md:text-base">
                Engineering scalable solutions for real-world problems.
            </p>
        </div>

        <div className="space-y-0">
            {projects.map((project, index) => (
                <div key={index} className="group relative border-t border-zinc-800 py-12 transition-all hover:bg-zinc-900/20">
                    <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-12">
                        
                        {/* Title & Year */}
                        <div className="md:w-1/4">
                            <span className="text-xs font-mono text-zinc-500 mb-2 block">{project.year}</span>
                            <h3 className="text-2xl font-bold group-hover:text-white transition-colors">{project.title}</h3>
                            <p className="text-sm text-zinc-500 mt-1">{project.category}</p>
                        </div>

                        {/* Description */}
                        <div className="md:w-2/4">
                            <p className="text-zinc-400 text-lg leading-relaxed group-hover:text-zinc-300 transition-colors">
                                {project.description}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                    <span key={t} className="text-xs font-mono text-zinc-500 border border-zinc-800 rounded px-2 py-0.5">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Link */}
                        <div className="md:w-1/4 flex items-start justify-end">
                            <Link 
                                href={project.link} 
                                className="full-link inline-flex items-center justify-center h-12 w-12 rounded-full border border-zinc-700 text-white transition-transform group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black"
                            >
                                <ArrowUpRight className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="border-t border-zinc-800" />
      </div>
    </section>
  );
}
