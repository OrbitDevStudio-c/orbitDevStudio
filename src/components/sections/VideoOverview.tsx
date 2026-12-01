import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { howItWorks, PRODUCT_NAME } from '../../data/aiVideoAnalytics';
import GradientIcon from '../ui/GradientIcon';

export default function VideoOverview() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">Overview</span>
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-white md:text-4xl light:text-slate-900">
              Cameras that <span className="text-gradient">watch for you</span>
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
              <p>
                Most offices, cafeterias and shop floors already have cameras, but the footage is only watched after something goes wrong. We built a system that watches for you and turns video into live numbers and events.
              </p>
              <p>
                {PRODUCT_NAME} connects to a standard IP camera, analyses the video on a compact device in the room, and sends only counts and events to the cloud. Managers see who is in, how long they stay, how tables and spaces are used and which items are in the room, from any browser.
              </p>
              <p className="rounded-xl border border-accent/30 bg-accent/10 p-4 text-[14px] text-white light:text-slate-800">
                The system is working today on a live installation: a Raspberry Pi 5 connected to a standard Dahua IP camera, with a live web dashboard. Read the{' '}
                <Link to="/case-studies/netraiq" className="font-semibold text-accent hover:underline">NetraIQ</Link> and{' '}
                <Link to="/case-studies/dineiq" className="font-semibold text-accent hover:underline">DineIQ</Link> case studies.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">How it works</span>
            <h3 className="mb-6 text-2xl font-bold tracking-tight text-white md:text-3xl light:text-slate-900">
              Video is analysed in the room. Only results travel.
            </h3>
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {howItWorks.map((s, i) => (
                <motion.li
                  key={s.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="card-dark group relative p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <GradientIcon icon={s.icon} boxClassName="h-11 w-11 rounded-xl" size={20} />
                    <span className="text-[11px] font-bold tracking-[0.2em] text-slate-500">{s.step}</span>
                  </div>
                  <h4 className="mb-1.5 text-[16px] font-bold text-white light:text-slate-900">{s.title}</h4>
                  <p className="text-[13.5px] leading-relaxed text-slate-400 light:text-slate-600">{s.text}</p>
                  {i < howItWorks.length - 1 && (
                    <ChevronRight size={18} className="absolute -right-3.5 top-1/2 hidden -translate-y-1/2 text-accent sm:block [&:nth-child(n)]:opacity-60" aria-hidden="true" />
                  )}
                </motion.li>
              ))}
            </ol>
            <p className="mt-5 text-[13px] text-slate-400 light:text-slate-600">
              Setup needs one device per camera and an internet connection. No servers or open network ports are required on site.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
