import { Code2, BrainCircuit, Smartphone, Database } from 'lucide-react'

export default function Programs() {
  const programs = [
    {
      icon: <Code2 size={40} />,
      title: 'Web Development',
    },
    {
      icon: <BrainCircuit size={40} />,
      title: 'Artificial Intelligence',
    },
    {
      icon: <Smartphone size={40} />,
      title: 'App Development',
    },
    {
      icon: <Database size={40} />,
      title: 'Data Science',
    },
  ]

  return (
    <section id="programs" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16">Our Programs</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <div
              key={program.title}
              className="bg-white/5 hover:bg-white/10 transition border border-white/10 p-8 rounded-3xl"
            >
              <div className="text-cyan-400 mb-6">{program.icon}</div>
              <h3 className="text-2xl font-semibold">{program.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}