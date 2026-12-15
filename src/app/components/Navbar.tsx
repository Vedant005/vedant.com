"use client";

import React from "react";
import Link from "next/link";
import { Command } from "lucide-react";

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Open Source", href: "#opensource" },
  { label: "Projects", href: "#projects" },
  { label: "Blogs", href: "#blogs" },
];

export default function Navbar() {
  const openCommandMenu = () => {
    window.dispatchEvent(new CustomEvent("open-command-menu"));
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800/70 bg-[#0a0a0a]/80 backdrop-blur-md ">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link
          href="#about"
          className="font-mono text-sm font-medium text-zinc-100 hover:text-emerald-400 transition-colors"
        >
          ~/vedant
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs sm:text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <button
            type="button"
            onClick={openCommandMenu}
            aria-label="Open command menu"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-zinc-800 bg-zinc-900/70 hover:border-zinc-700 hover:bg-zinc-900 text-xs font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
