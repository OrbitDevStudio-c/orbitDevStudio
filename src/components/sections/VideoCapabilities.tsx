import { motion } from 'framer-motion';
import { capabilities } from '../../data/aiVideoAnalytics';
import GradientIcon from '../ui/GradientIcon';

export default function VideoCapabilities() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">What it can do</span>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl light:text-slate-900">
              Built and running on <span className="text-gradient">our live installation</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
            Every capability below is built and running today, not a roadmap item.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
              className="card-dark group p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <GradientIcon icon={c.icon} boxClassName="h-11 w-11 rounded-xl" size={20} />
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#9EC3FF] light:border-slate-200 light:text-[#1659C7]">{c.area}</span>
              </div>
              <h3 className="mb-1.5 text-[16px] font-bold text-white light:text-slate-900">{c.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-slate-400 light:text-slate-600">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
