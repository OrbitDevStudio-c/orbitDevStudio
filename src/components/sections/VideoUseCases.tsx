import { motion } from 'framer-motion';
import { buildForYou, industries } from '../../data/aiVideoAnalytics';
import GradientIcon from '../ui/GradientIcon';

export default function VideoUseCases() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Where it helps</span>
          <h2 className="mb-5 text-3xl font-bold tracking-tight text-white md:text-5xl light:text-slate-900">
            Any space with <span className="text-gradient">a camera</span>
          </h2>
          <p className="text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
            These are the uses we can offer today.
          </p>
        </div>

        <div className="mb-24 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="card-dark group p-6"
            >
              <GradientIcon icon={s.icon} boxClassName="mb-4 h-11 w-11 rounded-xl" size={20} />
              <h3 className="mb-1.5 text-[16px] font-bold text-white light:text-slate-900">{s.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-slate-400 light:text-slate-600">{s.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">What we can build for you</span>
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-white md:text-4xl light:text-slate-900">
              The full stack, <span className="text-gradient">shaped around your site</span>
            </h2>
            <p className="text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
              We deliver everything from the camera to the dashboard, and tailor it to how you operate.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {buildForYou.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: (i % 2) * 0.07 }}
                className="card-dark group flex items-start gap-4 p-5"
              >
                <GradientIcon icon={b.icon} boxClassName="h-11 w-11 rounded-xl" size={20} />
                <div>
                  <h3 className="mb-1 text-[15px] font-bold text-white light:text-slate-900">{b.title}</h3>
                  <p className="text-[13.5px] leading-relaxed text-slate-400 light:text-slate-600">{b.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
