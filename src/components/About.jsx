import { motion } from 'framer-motion';

function About() {
  return (
    <section id="about" className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-10">
      <motion.div initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }}>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">About Me</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Professional story and goals</h2>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
            Software Engineering • Full-Stack Development • Technical Support
          </div>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-slate-300">
            <p>
              I started my journey in tech with a strong background in IT support and systems troubleshooting, which built my foundation for logical thinking and user-centric problem-solving. Transitioning into modern software development, I embraced TypeScript, Node.js, Express, and modern web frameworks like React and Next.js.
            </p>
            <p>
              I enjoy building robust full-stack applications—combining clean backend architecture (Node.js, PostgreSQL, Prisma ORM, JWT) with responsive, interactive UIs (Tailwind CSS, Shadcn UI). My workflow focuses on scalability, clean code, dynamic data handling, and automated error handling.
            </p>
            <p>
              My goal is to join an engineering team where I can deliver production-ready full-stack applications, contribute to core product features, and continuously expand my software engineering skills.
            </p>
          </div>
          <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-slate-950/85 p-6 text-slate-200 shadow-soft">
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">I build with</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>TypeScript + Node.js</li>
                <li>React + Next.js</li>
                <li>PostgreSQL + Prisma ORM</li>
                <li>Tailwind CSS + Shadcn UI</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">What I enjoy</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li>Designing resilient full-stack systems</li>
                <li>Solving real user problems</li>
                <li>Building scalable backend services</li>
                <li>Continuous engineering growth</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
