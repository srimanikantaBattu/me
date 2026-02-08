"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-black text-white">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
        >
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                Let&apos;s build something <br/> 
                <span className="text-zinc-600">extraordinary.</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
                Open to full-time opportunities and interesting projects.
            </p>

            <div className="pt-8">
                <a href="mailto:srimanikantabattu04@gmail.com">
                    <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-zinc-200">
                        <Mail className="mr-2 h-5 w-5" />
                        Get in Touch
                    </Button>
                </a>
            </div>
            
            <div className="pt-16 flex justify-center gap-8 text-zinc-500 text-sm font-mono uppercase tracking-widest">
                <a href="https://www.linkedin.com/in/srimanikanta-battu-597b2a294/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                <a href="https://github.com/srimanikantaBattu" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
                <a href="#" className="hover:text-white transition-colors">LeetCode</a>
                <span className="hidden md:inline text-zinc-700">|</span>
                <span className="hover:text-zinc-300 transition-colors cursor-default">+91 7075659983</span>
            </div>
        </motion.div>

      </div>
    </section>
  );
}
