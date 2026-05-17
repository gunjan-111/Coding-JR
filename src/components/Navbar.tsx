'use client'

import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 backdrop-blur-lg bg-black/40 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-cyan-400">CodingJR</h1>

        <div className="hidden md:flex gap-8 text-sm">
          <a href="#about">About</a>
          <a href="#programs">Programs</a>
          <a href="#features">Features</a>
          <a href="#testimonials">Testimonials</a>
        </div>

        <button className="bg-cyan-500 hover:bg-cyan-400 px-5 py-2 rounded-full font-semibold transition">
          Get Started
        </button>
      </div>
    </motion.nav>
  )
}