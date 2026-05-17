import {
  Code2,
  BrainCircuit,
  Smartphone,
  Database,
} from 'lucide-react'

export default function Programs() {
  const programs = [
    {
      icon: <Code2 size={45} />,
      title: 'Web Development',
      desc: 'Learn React, Next.js, APIs and modern frontend development.',
    },
    {
      icon: <BrainCircuit size={45} />,
      title: 'Artificial Intelligence',
      desc: 'Build AI-powered applications using modern AI tools.',
    },
    {
      icon: <Smartphone size={45} />,
      title: 'App Development',
      desc: 'Create modern Android and cross-platform mobile apps.',
    },
    {
      icon: <Database size={45} />,
      title: 'Data Science',
      desc: 'Master data analysis, Python and machine learning concepts.',
    },
  ]

  return (
    <section id="programs" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-extrabold mb-6">
            Our Programs
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Explore industry-focused programs designed to build real-world skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <div
              key={program.title}
              className="group bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 hover:-translate-y-3 hover:bg-white/10 transition duration-500 shadow-xl"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 flex items-center justify-center text-cyan-400 mb-8 group-hover:scale-110 transition">
                {program.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {program.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {program.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}