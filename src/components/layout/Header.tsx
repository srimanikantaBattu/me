"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-black/50 backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      {isScrolled && (
        <div className="absolute bottom-0 left-0 right-0">
            {/* Main beam */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
            {/* Glow effect */}
            <div className="absolute -bottom-4 left-0 right-0 h-8 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent blur-xl" />
        </div>
      )}
      <div className="container mx-auto max-w-6xl flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold tracking-tighter text-white">
          SMB.
        </Link>
        
        <nav className="hidden md:flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <Button size="sm" className="hidden md:inline-flex rounded-full bg-white text-black hover:bg-zinc-200">
          Resume
        </Button>
      </div>
    </header>
  );
}
