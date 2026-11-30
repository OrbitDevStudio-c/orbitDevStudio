import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

/**
 * An illustrative, code-drawn dashboard preview. It uses generic labels and sample numbers on purpose:
 * no real names, faces or live links, as the content brief requires.
 */
const visits = [
  ['Person 1', '09:02', '09:48', '46 min'],
  ['Person 2', '09:15', '—', 'In room'],
  ['Person 3', '09:31', '09:40', '9 min'],
  ['Person 1', '10:05', '—', 'In room'],
];
const tables: [string, string, string][] = [
  ['Table 1', 'Person with food', 'bg-amber-400'],
  ['Table 2', 'Empty', 'bg-emerald-400'],
  ['Table 3', 'Items on table', 'bg-sky-400'],
  ['Table 4', 'Person present', 'bg-violet-400'],
];
const inventory = [['Laptops', 3], ['Monitors', 4], ['Chairs', 8], ['Bottles', 2]] as const;
const bars = [20, 35, 52, 70, 64, 80, 58, 42, 30];

const panel = 'rounded-2xl border border-white/10 bg-[#0F1A30]/80 p-4 light:border-slate-200 light:bg-white';
const label = 'text-[10px] font-bold uppercase tracking-wider text-slate-400';

export default function VideoDashboard() {
  return (
    <section id="dashboard-preview" className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-accent">The dashboard</span>
          <h2 className="mb-5 text-3xl font-bold tracking-tight text-white md:text-5xl light:text-slate-900">
            One live view of <span className="text-gradient">your whole room</span>
          </h2>
          <p className="text-base leading-relaxed text-[#C7D2E4] light:text-slate-600">
            Open it on a phone, tablet or laptop. Updates arrive in real time, with online/offline status and history charts.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="rounded-[1.75rem] border border-white/10 bg-[#0B1222] p-4 shadow-[0_20px_60px_rgba(5,11,46,0.4)] sm:p-6 light:border-slate-200 light:bg-slate-50"
        >
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 text-[13px] font-bold text-white light:text-slate-900">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> Camera 1 · Online
            </span>
            <span className="ml-auto rounded-full border border-[#F6B73C]/30 bg-[#F6B73C]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F6B73C] light:text-[#B45309]">
              Illustrative preview · sample values
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className={`${panel} lg:col-span-2`}>
              <div className="mb-4 grid grid-cols-3 gap-3">
                {[['In room now', '2'], ['Visitors today', '7'], ['Peak occupancy', '4']].map(([k, v]) => (
                  <div key={k} className="rounded-xl bg-white/[0.04] p-3 light:bg-slate-50">
                    <div className={label}>{k}</div>
                    <div className="text-2xl font-bold text-white light:text-slate-900">{v}</div>
                  </div>
                ))}
              </div>
              <div className={`${label} mb-2`}>Occupancy through the day</div>
              <div className="flex h-24 items-end gap-2" role="img" aria-label="Bar chart of occupancy through the day">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-[#1677ff] to-[#00d9ff]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>

            <div className={panel}>
              <div className={`${label} mb-3`}>Smart table</div>
              <ul className="space-y-2.5">
                {tables.map(([t, s, c]) => (
                  <li key={t} className="flex items-center justify-between text-[13px]">
                    <span className="font-semibold text-white light:text-slate-900">{t}</span>
                    <span className="flex items-center gap-2 text-slate-400"><span className={`h-2 w-2 rounded-full ${c}`} />{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${panel} lg:col-span-2`}>
              <div className="mb-3 flex items-center justify-between">
                <span className={label}>Visit log</span>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-accent"><Download size={12} aria-hidden="true" /> CSV export</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-[13px]">
                  <thead className="text-[10px] uppercase tracking-wider text-slate-500">
                    <tr><th className="pb-2 font-bold">Person</th><th className="pb-2 font-bold">Entered</th><th className="pb-2 font-bold">Left</th><th className="pb-2 font-bold">Time</th></tr>
                  </thead>
                  <tbody className="text-slate-300 light:text-slate-700">
                    {visits.map((r, i) => (
                      <tr key={i} className="border-t border-white/[0.06] light:border-slate-200">
                        {r.map((c, j) => <td key={j} className="py-2">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={panel}>
              <div className={`${label} mb-3`}>Room inventory</div>
              <ul className="grid grid-cols-2 gap-2.5">
                {inventory.map(([k, v]) => (
                  <li key={k} className="rounded-xl bg-white/[0.04] p-3 light:bg-slate-50">
                    <div className="text-xl font-bold text-white light:text-slate-900">{v}</div>
                    <div className="text-[11px] text-slate-400">{k}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
