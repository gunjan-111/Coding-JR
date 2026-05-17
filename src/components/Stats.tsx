export default function Stats() {
  const stats = [
    ['10K+', 'Students'],
    ['250+', 'Mentors'],
    ['95%', 'Placement Rate'],
    ['50+', 'Courses'],
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map(([number, label]) => (
          <div
            key={label}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
          >
            <h2 className="text-4xl font-bold text-cyan-400">{number}</h2>
            <p className="text-gray-400 mt-2">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}