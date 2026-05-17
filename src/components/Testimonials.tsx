export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rahul Sharma',
      text: 'Amazing learning experience with real-world projects.',
    },
    {
      name: 'Priya Singh',
      text: 'The mentors and community are extremely supportive.',
    },
    {
      name: 'Aman Verma',
      text: 'I improved my coding skills significantly.',
    },
  ]

  return (
    <section id="testimonials" className="py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-16">Testimonials</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white/5 border border-white/10 rounded-3xl p-8"
            >
              <p className="text-gray-300 mb-6">“{item.text}”</p>
              <h4 className="font-semibold text-cyan-400">{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}