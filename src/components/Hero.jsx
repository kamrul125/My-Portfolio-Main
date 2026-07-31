import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Facebook } from 'lucide-react';
import { FiDownload } from 'react-icons/fi';

const socialLinks = [
  { icon: Github, href: 'https://github.com/kamrul125', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/md-kamruzzaman-7499a4220/', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=100007496567882', label: 'Facebook' },
];

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden rounded-[2.5rem] bg-hero-pattern p-8 shadow-soft sm:p-10 lg:p-14">
      <div className="glass-card overflow-hidden rounded-[2rem] border border-white/10 p-8 shadow-soft sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="inline-flex rounded-full bg-cyan-500/15 px-4 py-2 text-sm font-medium uppercase tracking-[0.28em] text-cyan-300">
              Full Stack Developer
            </span>
            <h1 className="mt-8 text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Md. Kamruzzaman — building modern web solutions with premium UX.
            </h1>
            <p className="mt-6 max-w-xl text-slate-300 sm:text-lg">
              I design and develop premium web applications with polished UI, clean code, and meaningful motion. My focus is building products that look professional, feel fast, and scale easily.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="https://drive.google.com/file/d/11IfNwX5sOkDaHEY-QvdgcItU3Hj8b6lN/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                <FiDownload className="mr-2 h-4 w-4" />
                Download Resume
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
              <a href="#projects" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300">
                View Projects
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4 text-slate-300">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/70 text-white transition hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-500/15 hover:text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.9 }} className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-8 top-12 h-32 w-32 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="absolute -right-8 -bottom-6 h-28 w-28 rounded-full bg-fuchsia-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-soft">
              <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-cyan-300 via-fuchsia-500 to-sky-400" />
              <div className="relative rounded-[1.5rem] border border-white/10 bg-slate-900 p-5">
                <div className="mx-auto h-72 w-72 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-bl from-cyan-500/15 via-transparent to-fuchsia-500/10">
                  <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Profile" className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
