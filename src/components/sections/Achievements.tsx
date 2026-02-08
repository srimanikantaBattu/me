"use client";

import { motion } from "framer-motion";
import { Trophy, Award, Star, Medal } from "lucide-react";

const achievements = [
  {
    title: "1st Prize - Generative AI Hackathon",
    organization: "NNRG",
    year: "2024",
    icon: <Trophy className="h-5 w-5 text-yellow-500" />,
  },
  {
    title: "Finalist - JPMC Code for Good",
    organization: "JPMorgan Chase & Co.",
    year: "2024",
    icon: <Star className="h-5 w-5 text-blue-400" />,
  },
   {
    title: "Finalist - Krithothon 2.0",
    organization: "Hackathon",
    year: "2024",
    icon: <Award className="h-5 w-5 text-purple-400" />,
  },
  {
    title: "NPTEL Responsible and Safe AI Topper",
    organization: "IIT Certification",
    year: "2023",
    icon: <Medal className="h-5 w-5 text-green-400" />,
  },
  {
    title: "Elite in Modern C++ Programming",
    organization: "NPTEL",
    year: "2023",
    icon: <Award className="h-5 w-5 text-cyan-400" />,
  },
  {
    title: "Gold Medalist - Ramanujan's Math Olympiad",
    organization: "District Level",
    year: "2020",
    icon: <Trophy className="h-5 w-5 text-yellow-600" />,
  },
];

export default function Achievements() {
  return (
    <section className="py-24 bg-zinc-950 text-white border-b border-zinc-900">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
             <h2 className="text-3xl font-bold">Honors & Achievements</h2>
             <span className="h-px bg-zinc-800 flex-1 mx-8 hidden md:block"></span>
             <span className="text-zinc-500 font-mono text-sm">Recognitions</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group flex flex-col justify-between p-6 rounded-lg bg-zinc-900/30 border border-zinc-800 hover:border-zinc-600 transition-colors h-full"
                >
                    <div className="flex items-start gap-4 mb-4">
                        <div className="p-2 bg-zinc-900 rounded-md border border-zinc-800 group-hover:border-zinc-700">
                            {item.icon}
                        </div>
                        <div>
                            <h3 className="font-bold text-lg group-hover:text-white transition-colors">{item.title}</h3>
                            <p className="text-sm text-zinc-500 mt-1">{item.organization}</p>
                        </div>
                    </div>
                    <span className="font-mono text-sm text-zinc-600 self-end">{item.year}</span>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
