import { motion, useReducedMotion } from 'framer-motion';
import { Camera, Cpu, Users } from 'lucide-react';
import FigureChip from './FigureChip';

/** Hero figure: an illustrative camera frame with detection boxes, plus an occupancy card. */
export default function VideoAnalyticsFigure() {
  const reduce = useReducedMotion();
  const boxes = [
    { label: 'Person 1 · sitting', cls: 'left-[8%] top-[34%] h-[46%] w-[26%]', color: '#00d9ff' },
    { label: 'Person 2 · standing', cls: 'left-[46%] top-[22%] h-[58%] w-[22%]', color: '#4F8CFF' },
    { label: 'Laptop', cls: 'left-[14%] top-[62%] h-[16%] w-[16%]', color: '#F6B73C' },
  ];
  return (
    <>
      <div className="absolute right-0 top-1/2 z-10 w-[88%] -translate-y-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#0F1A30]/90 shadow-2xl backdrop-blur-xl sm:w-[400px] light:bg-white light:shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
        <div className="flex items-center gap-2 border-b border-white/[0.07] px-3 py-2 light:border-slate-200">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[11px] font-bold tracking-wide text-white light:text-slate-900">Live · Camera 1</span>
          <span className="ml-auto text-[9px] font-bold uppercase tracking-wider text-slate-400">Illustration</span>
        </div>
        <div className="relative aspect-[16/10] bg-gradient-to-br from-[#16233F] via-[#0C1630] to-[#0A1226] light:from-[#E8F0FF] light:via-[#F4F8FF] light:to-[#E3ECFB]">
          <div className="absolute inset-x-0 bottom-0 h-[28%] bg-white/[0.04] light:bg-slate-900/[0.05]" />
          {boxes.map((b, i) => (
            <motion.div
              key={b.label}
              initial={reduce ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.25, duration: 0.5 }}
              className={`absolute rounded-md border-2 ${b.cls}`}
              style={{ borderColor: b.color }}
            >
              <span className="absolute -top-5 left-[-2px] whitespace-nowrap rounded px-1.5 py-0.5 text-[9px] font-bold text-[#050b2e]" style={{ background: b.color }}>
                {b.label}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-3 divide-x divide-white/[0.07] light:divide-slate-200">
          {[['In room now', '2'], ['Visitors today', '7'], ['Peak', '4']].map(([k, v]) => (
            <div key={k} className="px-3 py-2.5">
              <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">{k}</div>
              <div className="text-lg font-bold text-white light:text-slate-900">{v}</div>
            </div>
          ))}
        </div>
      </div>

      <FigureChip icon={Camera} label="Your existing CCTV" className="left-0 top-[6%]" delay={0.2} />
      <FigureChip icon={Cpu} label="Analysed on-site" className="left-[2%] bottom-[10%]" delay={0.9} distance={-8} />
      <FigureChip icon={Users} label="Counts and events only" className="right-[4%] bottom-[-2%]" delay={0.5} distance={-8} />
    </>
  );
}
