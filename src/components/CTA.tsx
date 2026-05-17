export default function CTA() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 p-16 text-center backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-3xl" />

        <div className="relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-8">
            Start Your
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {' '}Tech Journey{' '}
            </span>
            Today
          </h2>

          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-8 mb-10">
            Join thousands of students learning modern technologies and building successful careers.
          </p>

          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition shadow-2xl shadow-cyan-500/30">
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  )
}