import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { honestNotes, roadmap, shortFaqs, techStack, type Effort } from '../../data/aiVideoAnalytics';

const FILTERS: ('All' | Effort)[] = ['All', 'Small', 'Medium', 'Larger'];
const badge: Record<Effort, string> = {
  Small: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300 light:text-emerald-700',
  Medium: 'border-sky-400/30 bg-sky-400/10 text-sky-300 light:text-sky-700',
  Larger: 'border-violet-400/30 bg-violet-400/10 text-violet-300 light:text-violet-700',
};

export default function VideoMore() {
  const [filter, setFilter] = useState<'All' | Effort>('All');
  const [open, setOpen] = useState<number | null>(0);
  const items = roadmap.filter((r) => filter === 'All' || r.effort === filter);

  return (
    <>
      {/* Roadmap */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">More we can build on this platform</span>
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-5xl light:text-slate-900">
                Extend it <span className="text-gradient">as you grow</span>
              </h2>
              <p className="text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
                These are possible extensions, not part of the system running today. Effort shows how much new work each needs: <strong>Small</strong> reuses what we have, <strong>Medium</strong> needs new rules or model training, <strong>Larger</strong> needs a new model or hardware.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by effort">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-4 py-2 text-[12px] font-bold transition-colors ${
                    filter === f
                      ? 'border-accent bg-accent/15 text-white light:text-slate-900'
                      : 'border-white/10 text-slate-400 hover:text-white light:border-slate-300 light:text-slate-600 light:hover:text-slate-900'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((r) => (
              <li key={r.feature} className="card-dark flex flex-col p-5">
                <span className={`mb-3 w-fit rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${badge[r.effort]}`}>{r.effort}</span>
                <h3 className="mb-1.5 text-[15px] font-bold text-white light:text-slate-900">{r.feature}</h3>
                <p className="text-[13px] leading-relaxed text-slate-400 light:text-slate-600">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Technology */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Technology</span>
              <h2 className="mb-5 text-3xl font-bold tracking-tight text-white md:text-4xl light:text-slate-900">
                Proven open-source AI, <span className="text-gradient">modern cloud tools</span>
              </h2>
              <p className="text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
                Built this way, the system is low-cost to run and easy to extend.
              </p>
            </div>
            <dl className="card-dark divide-y divide-white/[0.07] overflow-hidden !rounded-2xl lg:col-span-8 light:divide-slate-200">
              {techStack.map((t) => (
                <div key={t.layer} className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="text-[12px] font-bold uppercase tracking-wider text-[#9EC3FF] light:text-[#1659C7]">{t.layer}</dt>
                  <dd className="text-[14px] text-slate-300 light:text-slate-700">{t.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Privacy & honest limits */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="card-dark p-7 md:p-10">
            <div className="mb-5 flex items-center gap-3">
              <ShieldCheck size={26} className="text-accent" aria-hidden="true" />
              <h2 className="text-2xl font-bold text-white md:text-3xl light:text-slate-900">Privacy and honest limits</h2>
            </div>
            <ul className="space-y-3">
              {honestNotes.map((n) => (
                <li key={n} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-slate-300 light:text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00d9ff]" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">FAQ</span>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl light:text-slate-900">
              Common <span className="text-gradient">questions</span>
            </h2>
          </div>
          <ul className="space-y-3 lg:col-span-8">
            {shortFaqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.question} className="card-dark !rounded-2xl !transform-none">
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`va-faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                      <span className="text-[15px] font-semibold text-white light:text-slate-900">{f.question}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        {isOpen ? <Minus size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div id={`va-faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                        <p className="px-5 pb-5 text-[14px] leading-relaxed text-slate-400 light:text-slate-600">{f.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-5xl light:text-slate-900">
            Your cameras, <span className="text-gradient">now with insight.</span>
          </h2>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
            Tell us about your space and your cameras. We will show you the system running and scope what it would take for your site.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/hire" data-track="video_cta_book_demo" data-track-location="ai_video_analytics_cta" className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-[14px] font-bold">
              Book a live demo <ArrowRight size={16} />
            </Link>
            <Link to="/pricing" data-track="video_cta_pricing" data-track-location="ai_video_analytics_cta" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-8 py-3.5 text-[14px] font-bold text-white transition-all hover:border-white/30 hover:bg-white/[0.04] light:border-slate-300 light:text-slate-900 light:hover:bg-slate-50">
              Get a free quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
