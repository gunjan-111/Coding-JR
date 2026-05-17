export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
          className="rounded-3xl"
        />

        <div>
          <h2 className="text-5xl font-bold mb-6">About Us</h2>

          <p className="text-gray-300 leading-8 text-lg">
            CodingJR helps students become industry-ready developers through practical projects,
            live mentorship, and modern technology training.
          </p>

          <button className="mt-8 bg-cyan-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}