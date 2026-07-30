import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects.js';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';

function ProjectDetails() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <div className="mx-auto mt-28 max-w-4xl px-6 text-center text-slate-200 sm:px-10">
        <button onClick={() => navigate('/')} className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:border-cyan-300 hover:text-cyan-300">
          <ArrowLeft className="h-4 w-4" /> Back home
        </button>
        <h1 className="text-4xl font-semibold">Project not found</h1>
        <p className="mt-4 text-slate-400">Please return to the homepage and select a project from the portfolio section.</p>
      </div>
    );
  }

  return (
    <main className="mx-auto mt-24 max-w-6xl px-6 pb-20 sm:px-10">
      <button onClick={() => navigate(-1)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/80 px-5 py-3 text-sm text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
        <ArrowLeft className="h-4 w-4" /> Back to Portfolio
      </button>
      <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_0.45fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Featured Project</p>
            <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">{project.title}</h1>
            <p className="mt-6 text-slate-300 sm:text-lg">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-slate-950/80 px-4 py-2 text-sm text-slate-200">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                Live Demo
                <ExternalLink className="h-4 w-4" />
              </a>
              <a href={project.clientRepoUrl || project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300">
                Client Repo
                <Github className="h-4 w-4" />
              </a>
              <a href={project.serverRepoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300">
                Server Repo
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-soft">
            <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
            <h2 className="text-xl font-semibold text-white">Key highlights</h2>
            <ul className="mt-5 space-y-3 text-slate-300">
              {project.highlights?.map((highlight) => (
                <li key={highlight} className="flex gap-2">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8">
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
              <h2 className="text-xl font-semibold text-white">Challenges faced</h2>
              <p className="mt-4 text-slate-300">{project.challenges}</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft">
              <h2 className="text-xl font-semibold text-white">Future improvements</h2>
              <p className="mt-4 text-slate-300">{project.improvements}</p>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

export default ProjectDetails;
