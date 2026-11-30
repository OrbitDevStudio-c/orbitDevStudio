import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from './PageHero';
import VideoAnalyticsFigure from '../hero-figures/VideoAnalyticsFigure';
import { PRODUCT_NAME } from '../../data/aiVideoAnalytics';

export default function VideoHero() {
  return (
    <PageHero
      eyebrow={`AI Video Analytics · ${PRODUCT_NAME}`}
      title="Turn your existing CCTV into"
      highlight="a smart workspace analyst."
      description="Our edge-AI vision system counts people, recognises returning visitors, understands what they are doing, tracks objects and monitors tables in real time. It runs on a small on-site device and shows everything on a live web dashboard."
      actions={
        <>
          <Link
            to="/hire"
            data-track="video_hero_book_demo"
            data-track-location="ai_video_analytics_hero"
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-[14px] font-bold"
          >
            Book a live demo
            <ArrowRight size={18} />
          </Link>
          <a
            href="#dashboard-preview"
            data-track="video_hero_see_dashboard"
            data-track-location="ai_video_analytics_hero"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('dashboard-preview')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 px-8 py-3.5 text-[14px] font-bold text-white transition-all hover:border-white/30 hover:bg-white/[0.04] light:border-slate-300 light:text-slate-900 light:hover:bg-slate-50"
          >
            See the dashboard
          </a>
        </>
      }
      figure={<VideoAnalyticsFigure />}
    />
  );
}
