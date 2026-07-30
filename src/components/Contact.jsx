import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Send } from 'lucide-react';
import { useState } from 'react';

const SERVICE_ID = 'service_11rtuvs';
const TEMPLATE_ID = 'template_gtfqd5o';
const PUBLIC_KEY = 'DaFPTT75tBMNpvmQj';

function Contact() {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback({ type: '', message: '' });

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY);
      setFeedback({ type: 'success', message: 'Message sent successfully. I will get back to you soon.' });
      setFormData({ from_name: '', from_email: '', message: '' });
    } catch (error) {
      setFeedback({ type: 'error', message: 'Unable to send message right now. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-xl sm:p-10">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Let’s build something great</h2>
        </div>
        <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
          I’m available for new opportunities and open to remote/full-time roles. Send a note and let’s connect.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 text-slate-200 shadow-soft">
          <div className="space-y-6">
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Email</p>
              <a href="mailto:kamrul.bubtr@gmail.com" className="mt-3 block text-lg font-medium text-white transition hover:text-cyan-300">
                kamrul.bubtr@gmail.com
              </a>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Phone</p>
              <a href="tel:+8801827187835" className="mt-3 block text-lg font-medium text-white transition hover:text-cyan-300">
                +8801827187835
              </a>
            </div>
            <div className="rounded-3xl bg-slate-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">WhatsApp</p>
              <a href="https://wa.me/8801794968571" target="_blank" rel="noopener noreferrer" className="mt-3 block text-lg font-medium text-white transition hover:text-cyan-300">
                +8801794968571
              </a>
            </div>
          </div>
        </div>
        <motion.form initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-8 shadow-soft backdrop-blur-xl" onSubmit={handleSubmit}>
          <div className="grid gap-5">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Name</span>
              <input type="text" name="from_name" value={formData.from_name} onChange={handleChange} placeholder="Your name" required className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Email</span>
              <input type="email" name="from_email" value={formData.from_email} onChange={handleChange} placeholder="your@email.com" required className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20" />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Message</span>
              <textarea rows="5" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project" required className="w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/20" />
            </label>
          </div>
          {feedback.message ? (
            <div className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${feedback.type === 'success' ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-rose-400/30 bg-rose-400/10 text-rose-300'}`}>
              {feedback.message}
            </div>
          ) : null}
          <button type="submit" disabled={isSubmitting} className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-400/70">
            <Send className="h-4 w-4" />
            {isSubmitting ? 'Sending...' : 'Send message'}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;
