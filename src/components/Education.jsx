import { motion } from 'framer-motion';

const educationItems = [
  {
    year: 'Certification',
    title: 'AI-Powered Web Development | Level-2, Batch 6',
    institution: 'Programming Hero | Online',
    description: 'AI-powered web development certification completed online.',
  },
  {
    year: 'Degree',
    title: 'B.Sc. in Computer Science and Engineering',
    institution: 'Bangladesh University of Business and Technology',
    description: 'Result: CGPA: 3.26',
  },
  {
    year: 'Diploma',
    title: 'Diploma in Engineering (Computer Technology)',
    institution: 'Institute Of Engineering And Technology',
    description: 'Result: CGPA: 3.18',
  },
];

function Education() {
  return (
    <section id="education" className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-10">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Education</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Academic timeline</h2>
        </div>
        <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
          Structured learning and practical development experience that supports my commitment to well-crafted web products.
        </p>
      </div>
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-6 shadow-soft sm:p-8">
        <div className="absolute left-7 top-8 h-[calc(100%-4rem)] w-1 rounded-full bg-gradient-to-b from-cyan-400 to-fuchsia-500" />
        <div className="space-y-8 pl-12">
          {educationItems.map((item, index) => (
            <motion.div key={item.year} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.12, duration: 0.6 }} className="relative rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-soft">
              <div className="absolute left-[-33px] top-6 flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-xs text-cyan-300 ring-8 ring-slate-950/80">
                <span className="text-[10px] font-bold">✓</span>
              </div>
              <span className="text-sm uppercase tracking-[0.24em] text-cyan-300">{item.year}</span>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm font-medium text-slate-300">{item.institution}</p>
              <p className="mt-4 text-slate-400">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
