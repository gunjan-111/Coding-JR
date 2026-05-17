'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/10 to-pink-500/20 blur-3xl" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Build Your
            <span className="text-cyan-400"> Tech Career </span>
            Faster.
          </h1>

          <p className="mt-6 text-gray-300 text-lg max-w-xl">
            Learn coding, AI, web development, and modern technologies with industry mentors.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-cyan-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
              Explore Courses
            </button>

            <button className="border border-white/20 px-6 py-3 rounded-full hover:bg-white/10 transition">
              Watch Demo
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              className="rounded-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}