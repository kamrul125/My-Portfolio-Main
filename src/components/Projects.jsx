import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/projects.js';

function Projects() {
  return (
    <section id="projects" className="mt-20">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-10">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Projects</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Selected work</h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
            Professional projects with strong design, clean code, and product-focused details.
          </p>
        </div>
        <motion.div initial="hidden" animate="visible" className="grid gap-6 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div key={project.id} variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: index * 0.12, duration: 0.6 } } }}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
