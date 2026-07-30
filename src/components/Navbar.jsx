import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ mode, setMode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeSection = (href) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      window.location.hash = href;
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? 'border-b border-white/10 bg-slate-950/90 backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 text-sm md:px-10">
        <Link to="/" className="flex items-center gap-3 font-semibold uppercase tracking-[0.24em] text-slate-100 transition hover:text-cyan-300">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-fuchsia-500 text-base font-bold text-white shadow-soft">KZ</span>
          <span>Md. Kamruzzaman</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <button key={item.href} onClick={() => changeSection(item.href)} className="transition hover:text-cyan-300">
              {item.label}
            </button>
          ))}
          <button
            onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
            aria-label="Toggle theme"
          >
            {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
            aria-label="Toggle theme"
          >
            {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden">
          <div className="mx-4 rounded-3xl border border-white/10 bg-slate-950/95 p-6 shadow-soft backdrop-blur-xl">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button key={item.href} onClick={() => changeSection(item.href)} className="w-full rounded-2xl px-4 py-3 text-left text-slate-100 transition hover:bg-white/5 hover:text-cyan-300">
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
