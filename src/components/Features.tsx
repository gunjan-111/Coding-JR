export default function Features() {
  const features = [
    'Live Interactive Classes',
    'Industry Mentors',
    'Project Based Learning',
    'Certificates',
    'Placement Support',
    'Community Access',
  ]

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-16">Why Choose Us?</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature}
              className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/10 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-semibold">{feature}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}