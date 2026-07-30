import { Github, Linkedin, Twitter } from 'lucide-react';

const socials = [
  { icon: Github, href: 'https://github.com/mdkamruzzaman', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/mdkamruzzaman', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/mdkamruzzaman', label: 'Twitter' },
];

function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 pt-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:px-10 md:flex-row md:items-center md:justify-between">
        <p className="text-sm">© 2026 KZ | Md. Kamruzzaman. Built with React, Tailwind, and motion.</p>
        <div className="flex items-center gap-4">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300">
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
