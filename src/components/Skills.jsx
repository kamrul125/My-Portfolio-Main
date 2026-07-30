import { motion } from 'framer-motion';
import { Code2, Database, ServerCog, Sparkles } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    description: 'Modern UI development with performant component patterns.',
    icon: Code2,
    skills: [
      { name: 'React', level: 90 },
      { name: 'Tailwind CSS', level: 88 },
      { name: 'JavaScript', level: 92 },
    ],
  },
  {
    title: 'Backend',
    description: 'APIs, authentication, and server-side logic for real applications.',
    icon: ServerCog,
    skills: [
      { name: 'Node.js', level: 84 },
      { name: 'Express', level: 82 },
      { name: 'REST APIs', level: 88 },
    ],
  },
  {
    title: 'Database',
    description: 'Reliable data storage with modern schema and query styles.',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', level: 78 },
      { name: 'MongoDB', level: 76 },
      { name: 'Firebase', level: 70 },
    ],
  },
  {
    title: 'Tools',
    description: 'Best practices for version control, CI, and developer workflows.',
    icon: Sparkles,
    skills: [
      { name: 'Git', level: 92 },
      { name: 'Figma', level: 80 },
      { name: 'Vite', level: 88 },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="mt-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-10">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Skills</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Technologies I use daily</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            I build high-performing applications with a polished stack for both frontend and backend, using tools that support speed, reliability, and modern design.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div key={category.title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.08, duration: 0.7 }} className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-950/90">
                <div className="mb-5 flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/15 text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                    <p className="mt-2 text-sm text-slate-300">{category.description}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm text-slate-200">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                        <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-sky-400" style={{ width: `${skill.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
