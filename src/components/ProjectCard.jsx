import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function ProjectCard({ project }) {
  const navigate = useNavigate();

  return (
    <motion.article whileHover={{ y: -6 }} className="glass-card group overflow-hidden rounded-[2rem] border border-white/10 shadow-soft transition hover:border-cyan-300/30 hover:shadow-xl">
      <div className="h-64 overflow-hidden bg-slate-900/70">
        <img src={project.image} alt={project.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="space-y-5 p-6 sm:p-7">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-300">Project</p>
          <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
        </div>
        <p className="text-slate-300">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200">
              {tech}
            </span>
          ))}
        </div>
        <button onClick={() => navigate(`/projects/${project.id}`)} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          View Details
        </button>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
