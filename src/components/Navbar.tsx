'use client'

import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl"
    >
      <div className="backdrop-blur-xl bg-black/40 border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between shadow-2xl">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          CodingJR
        </h1>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>

          <a href="#programs" className="hover:text-cyan-400 transition">
            Programs
          </a>

          <a href="#features" className="hover:text-cyan-400 transition">
            Features
          </a>

          <a href="#testimonials" className="hover:text-cyan-400 transition">
            Testimonials
          </a>
        </div>

        <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition shadow-lg shadow-cyan-500/30">
          Enroll Now
        </button>
      </div>
    </motion.nav>
  )
}