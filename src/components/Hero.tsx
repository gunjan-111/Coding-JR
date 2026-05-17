'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-28">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/30 rounded-full blur-3xl" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block bg-cyan-500/10 border border-cyan-500/20 px-4 py-2 rounded-full text-cyan-400 text-sm mb-6">
            🚀 Learn Future Ready Skills
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Build Your
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {' '}Tech Career{' '}
            </span>
            Faster.
          </h1>

          <p className="mt-8 text-gray-300 text-lg leading-8 max-w-xl">
            Master coding, AI, web development, and modern technologies through live mentorship and practical projects.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-8 py-4 rounded-full font-semibold hover:scale-105 transition shadow-lg shadow-cyan-500/30">
              Explore Courses
            </button>

            <button className="border border-white/20 backdrop-blur-xl bg-white/5 px-8 py-4 rounded-full hover:bg-white/10 transition">
              Watch Demo
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-[40px] blur-3xl opacity-20" />

          <div className="relative bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-4 shadow-2xl hover:-translate-y-2 transition duration-500">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              alt="Students Learning"
              className="rounded-[30px] w-full h-[500px] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}