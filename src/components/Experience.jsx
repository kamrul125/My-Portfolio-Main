import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experienceItems = [
  {
    title: 'IT Support & Technical Assistant',
    company: 'US Software Ltd.',
    location: 'Kazi Nazrul Islam Ave, Dhaka 1215',
    duration: '03 Mar, 2022 - 01 Jan, 2025',
    description:
      'Delivered day-to-day technical support for office systems, hardware troubleshooting, and software onboarding across workstations.',
    skills: ['MS Word', 'System Software Installation', 'Hardware Troubleshooting'],
    responsibilities: [
      'Managed system software installation, hardware troubleshooting, and environment setups for office workstations.',
      'Assisted non-technical staff and clients with technical onboarding, software configurations, and system issues.',
      'Managed company documentation, system logs, and basic data workflows to ensure smooth operational continuity.',
      'Maintained system updates, network access, and routine data backups across workspace endpoints.',
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-10">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Professional snapshot</h2>
        </div>
        <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
          Strong delivery mindset with experience spanning frontend development, technical support, and reliable day-to-day operations.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {experienceItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.1, duration: 0.7 }}
            className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-slate-950/90"
          >
            <div className="mb-5 flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-fuchsia-500/15 text-fuchsia-300">
                <Briefcase className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{item.duration}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-base font-medium text-cyan-300">{item.company}</p>
              <p className="text-sm text-slate-400">{item.location}</p>
            </div>

            <p className="mt-4 text-slate-300">{item.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-cyan-200">
                  {skill}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-sm text-slate-300">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility} className="flex gap-2">
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-fuchsia-400" />
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
