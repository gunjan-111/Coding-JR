export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rahul Sharma',
      image: 'https://i.pravatar.cc/100?img=1',
      text: 'Amazing mentorship and practical projects helped me improve rapidly.',
    },
    {
      name: 'Priya Singh',
      image: 'https://i.pravatar.cc/100?img=5',
      text: 'The community and mentors are extremely supportive and motivating.',
    },
    {
      name: 'Aman Verma',
      image: 'https://i.pravatar.cc/100?img=8',
      text: 'I gained confidence in web development and modern technologies.',
    },
  ]

  return (
    <section id="testimonials" className="py-28 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl font-extrabold mb-20">
          What Students Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-10 hover:-translate-y-2 transition duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-full mx-auto mb-6 border-2 border-cyan-500"
              />

              <div className="flex justify-center mb-4 text-yellow-400">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-300 leading-8 mb-6">
                “{item.text}”
              </p>

              <h4 className="text-cyan-400 font-semibold text-lg">
                {item.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}