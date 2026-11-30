import { Suspense, lazy, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import VideoHero from '../components/sections/VideoHero';
import { SITE_URL } from '../config/site';
import { shortFaqs } from '../data/aiVideoAnalytics';

const VideoOverview = lazy(() => import('../components/sections/VideoOverview'));
const VideoCapabilities = lazy(() => import('../components/sections/VideoCapabilities'));
const VideoDashboard = lazy(() => import('../components/sections/VideoDashboard'));
const VideoUseCases = lazy(() => import('../components/sections/VideoUseCases'));
const VideoMore = lazy(() => import('../components/sections/VideoMore'));

const PAGE_URL = `${SITE_URL}/ai-video-analytics`;
const TITLE = 'AI Video Analytics for Your Existing CCTV | OrbitDevStudio';
const DESCRIPTION =
  'Turn existing CCTV into live workspace analytics. SpaceSense AI counts people, recognises returning visitors, checks PPE and monitors tables on a small on-site device, with a live web dashboard.';

function Sections() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 150);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <Suspense fallback={null}>
      <VideoOverview />
      <VideoCapabilities />
      <VideoDashboard />
      <VideoUseCases />
      <VideoMore />
    </Suspense>
  );
}

export default function AiVideoAnalytics() {
  return (
    <>
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={`${SITE_URL}/companylogo-social.webp`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={PAGE_URL} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE_URL}/companylogo-social.webp`} />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'AI Video Analytics', item: PAGE_URL },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: shortFaqs.map((f) => ({
                  '@type': 'Question',
                  name: f.question,
                  acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
              },
            ],
          })}
        </script>
      </Helmet>

      <div className="relative min-h-screen bg-navy">
        <VideoHero />
        <Sections />
      </div>
    </>
  );
}
