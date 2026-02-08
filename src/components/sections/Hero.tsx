"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, FileText, Linkedin, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 py-24 md:px-8 bg-black/50 backdrop-blur-sm">
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-sm text-zinc-400 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for new projects
          </div>

          <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-white sm:text-7xl md:text-8xl lg:leading-[0.9]">
            Sri Manikanta <br className="hidden md:block" />
            <span className="text-zinc-500">Battu.</span>
          </h1>

          <p className="max-w-2xl text-lg text-zinc-400 md:text-xl leading-relaxed">
            Full-Stack Engineer & Cloud Enthusiast. <br/>
            Optimizing performance and reliability at scale.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button size="lg" className="group h-12 min-w-[160px] cursor-pointer rounded-full bg-white text-black hover:bg-zinc-200">
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="outline" size="lg" className="h-12 min-w-[160px] cursor-pointer rounded-full border-zinc-700 bg-transparent text-white hover:bg-zinc-800">
            <FileText className="mr-2 h-4 w-4" />
            Resume
          </Button>
        </motion.div>

        <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.5, delay: 0.6 }}
             className="mt-16 flex items-center gap-6 text-zinc-500"
        >
            <a href="https://github.com/srimanikantaBattu" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Github className="h-6 w-6" /></a>
            <a href="https://www.linkedin.com/in/srimanikanta-battu-597b2a294/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors"><Linkedin className="h-6 w-6" /></a>
            <div className="h-px w-12 bg-zinc-800" />
            <div className="flex items-center gap-2 text-sm font-mono">
                <Terminal className="h-4 w-4" />
                <span>based in India</span>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
