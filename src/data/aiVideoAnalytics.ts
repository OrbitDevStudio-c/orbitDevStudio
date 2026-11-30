import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Bell,
  BellRing,
  Boxes,
  Building2,
  Camera,
  ChefHat,
  Cloud,
  Cpu,
  Factory,
  FileBarChart,
  FlaskConical,
  Flame,
  Fingerprint,
  HardHat,
  HeartPulse,
  LayoutDashboard,
  Package,
  Plug,
  ScanFace,
  Shirt,
  Store,
  Users,
  Utensils,
  Video,
  Wrench,
  Zap,
} from 'lucide-react';

/**
 * Content for /ai-video-analytics (product: SpaceSense AI, internal name Cabin Monitor).
 *
 * Rules from the content brief: no accuracy percentages, no gender estimation, no screenshots with
 * real names, faces or live links, and privacy wording that matches how the system really works.
 */

export const PRODUCT_NAME = 'SpaceSense AI';

export interface Capability {
  area: string;
  title: string;
  text: string;
  icon: LucideIcon;
}

export const capabilities: Capability[] = [
  { area: 'People', title: 'Live occupancy', text: 'People in the room now, visitors today and peak occupancy.', icon: Users },
  { area: 'People', title: 'Visit tracking', text: 'Every entry and exit, time spent inside, and a daily visit log with CSV export.', icon: Activity },
  { area: 'Identity', title: 'Returning-person recognition', text: 'The same person leaving and coming back keeps the same number, using body, clothing colours and face when visible.', icon: Fingerprint },
  { area: 'Identity', title: 'Time per person', text: 'Total time in the room per person per day, across all their visits.', icon: Users },
  { area: 'Activity', title: 'Posture and actions', text: 'Sitting or standing, working on a laptop, using a phone, talking, attention and drowsiness.', icon: Activity },
  { area: 'Safety', title: 'PPE check', text: 'Whether items such as gloves or helmets are seen or missing, per person.', icon: HardHat },
  { area: 'Appearance', title: 'Clothing description', text: 'Top and bottom type, sleeves and main colours of each person’s clothing.', icon: Shirt },
  { area: 'Objects', title: 'Room inventory', text: 'Counts of laptops, monitors, chairs, keyboards, mice, bottles, cups, ceiling fans and lights.', icon: Boxes },
  { area: 'Objects', title: 'Object activity log', text: 'When each item came into view and when it left.', icon: Package },
  { area: 'Smart table', title: 'Table state', text: 'Empty, items on table, person present, food present, or person with food.', icon: Utensils },
  { area: 'Smart table', title: 'Seats and meals', text: 'Who sat at the table and for how long, when a meal started, and when it finished.', icon: ChefHat },
  { area: 'Security', title: 'Camera-moved alert', text: 'Warns when the camera has been knocked or turned away from its set view.', icon: BellRing },
  { area: 'Video', title: 'Live and raw feeds', text: 'Analysed live video with boxes and labels, plus a clean raw camera view.', icon: Video },
  { area: 'Video', title: 'One-click recording', text: 'Records a 2-minute clip on the device, both analysed and plain, ready to download.', icon: Camera },
  { area: 'Dashboard', title: 'Live web app', text: 'Real-time updates on any phone, tablet or laptop, with online/offline status and history charts.', icon: LayoutDashboard },
];

export const howItWorks: { step: string; title: string; text: string; icon: LucideIcon }[] = [
  { step: '01', title: 'Your IP camera', text: 'A standard IP / CCTV camera streams video to the device in the same room.', icon: Camera },
  { step: '02', title: 'Edge device', text: 'A compact on-site device analyses the video. Detection, tracking and activity checks all happen here.', icon: Cpu },
  { step: '03', title: 'Cloud', text: 'Only counts and events travel to the cloud database, not a stream of video.', icon: Cloud },
  { step: '04', title: 'Live dashboard', text: 'Managers open a web dashboard on any browser and see the room in real time.', icon: LayoutDashboard },
];

export const industries: { title: string; text: string; icon: LucideIcon }[] = [
  { title: 'Offices and co-working', text: 'Measure desk and cabin occupancy, time spent per person, peak hours, and which rooms sit empty.', icon: Building2 },
  { title: 'Cafeterias and restaurants', text: 'See which tables are free, occupied or have food waiting, how long meals take, and when to clear a table.', icon: Utensils },
  { title: 'Factories and warehouses', text: 'Check PPE such as gloves and helmets on every person, and log who was in a zone and for how long.', icon: Factory },
  { title: 'Retail stores', text: 'Count visitors, measure dwell time and spot repeat visits during the day.', icon: Store },
  { title: 'Hospitals and canteens', text: 'Monitor seating and meal times, and see crowding by hour.', icon: HeartPulse },
  { title: 'Labs and server rooms', text: 'Log who entered and when, track equipment in the room, and alert if the camera is moved.', icon: FlaskConical },
  { title: 'Facility management', text: 'Keep an automatic count of assets such as laptops, monitors and chairs in each room.', icon: Wrench },
];

export const buildForYou: { title: string; text: string; icon: LucideIcon }[] = [
  { title: 'Custom detection', text: 'We train the AI on your own items, such as your products, uniforms, dishes or equipment.', icon: ScanFace },
  { title: 'Your rules and alerts', text: 'Zones, time limits, PPE requirements and occupancy thresholds that match your operations.', icon: Bell },
  { title: 'Works with your cameras', text: 'We connect to the IP cameras you already have and tune zoom, focus and stream quality for best accuracy.', icon: Camera },
  { title: 'Branded dashboard', text: 'A web app in your branding, with the pages and reports your team needs.', icon: LayoutDashboard },
  { title: 'Integration', text: 'Live data through an API for your ERP, HR, facility or BI tools.', icon: Plug },
  { title: 'Setup and support', text: 'Installation, calibration, testing on your own footage, and ongoing improvements.', icon: Wrench },
];

export type Effort = 'Small' | 'Medium' | 'Larger';

export const roadmap: { feature: string; text: string; effort: Effort }[] = [
  { feature: 'Instant alerts', text: 'WhatsApp, email or SMS when a room is over capacity, PPE is missing or the camera is moved.', effort: 'Small' },
  { feature: 'Daily and weekly reports', text: 'Automatic PDF or email summary of visits, peak hours and table use.', effort: 'Small' },
  { feature: 'Zone and intrusion alerts', text: 'Warn when someone enters a restricted area or stays too long.', effort: 'Small' },
  { feature: 'Occupancy heatmaps', text: 'Show which parts of a room are used most through the day.', effort: 'Medium' },
  { feature: 'Queue and wait time', text: 'Count people in a queue and estimate waiting time at counters or canteens.', effort: 'Medium' },
  { feature: 'Table turnover', text: 'Time from a guest leaving to the table being cleared and reused.', effort: 'Medium' },
  { feature: 'Energy saving', text: 'Signal lights or AC to switch off when a room has been empty for a set time.', effort: 'Medium' },
  { feature: 'Phone or smoking detection', text: 'Flag phone use or smoking in areas where it is not allowed.', effort: 'Medium' },
  { feature: 'Shelf and stock check', text: 'Spot empty shelves or missing items in a store or storeroom.', effort: 'Medium' },
  { feature: 'Opt-in face attendance', text: 'Mark attendance for staff who have registered their face.', effort: 'Medium' },
  { feature: 'Fall and safety events', text: 'Detect a person falling or lying still, for factories and hospitals.', effort: 'Larger' },
  { feature: 'Fire and smoke detection', text: 'Early visual warning of smoke or flames.', effort: 'Larger' },
  { feature: 'Number plate recognition', text: 'Log vehicles entering and leaving a gate or parking area.', effort: 'Larger' },
  { feature: 'Multi-camera, multi-site', text: 'One dashboard for many cameras and branches, with people followed across cameras.', effort: 'Larger' },
  { feature: 'Faster hardware', text: 'AI accelerator module for higher frame rates and more cameras per device.', effort: 'Larger' },
  { feature: 'Mobile app', text: 'Android and iOS app with push notifications.', effort: 'Larger' },
];

export const roadmapIcons = { Small: Zap, Medium: FileBarChart, Larger: Flame };

export const techStack: { layer: string; what: string }[] = [
  { layer: 'Edge device', what: 'Raspberry Pi 5, running all video analysis on site' },
  { layer: 'Camera', what: 'Standard IP / CCTV cameras over RTSP (tested with Dahua), with remote zoom and focus' },
  { layer: 'Detection', what: 'YOLO11 object and pose models, plus open-vocabulary YOLOE that finds new item types from a text description' },
  { layer: 'Custom model', what: 'Our own model fine-tuned for table items: plates, bowls, cups, food, cutlery, bottles, laptops, phones' },
  { layer: 'Tracking and identity', what: 'ByteTrack tracking, person re-identification from body and clothing, face recognition when visible' },
  { layer: 'Activity', what: 'Pose-based posture, hand-to-mouth eating detection, attention and drowsiness checks' },
  { layer: 'Cloud', what: 'Supabase database with real-time updates' },
  { layer: 'Dashboard', what: 'Next.js web app on Vercel, live on any device' },
  { layer: 'Video access', what: 'Secure tunnel for live and raw video, with no open ports on the customer network' },
];

export const honestNotes: string[] = [
  'Video is analysed on the device. The cloud stores counts and events.',
  'The live video view streams through a secure tunnel and is not recorded in the cloud.',
  'Results are described in words, not percentages: we have tested on our own recordings and will test on your footage before go-live.',
  'Small items such as bottles are found when visible, but can be missed when far away or hidden behind people.',
  'Analysis on a single compact device runs at a few frames per second, which suits occupancy and activity rather than fast motion. Larger sites can use an AI accelerator or a stronger device.',
  'Depending on where you operate, you may need notices and consent for video analytics under local law (in India, the DPDP Act 2023). We can help you plan for this.',
];

export const shortFaqs: { question: string; answer: string }[] = [
  { question: 'Do I need to buy new cameras?', answer: 'Usually not. The system works with standard IP / CCTV cameras over RTSP. We check your existing cameras and tune zoom, focus and stream quality for the best results.' },
  { question: 'Is video stored in the cloud?', answer: 'No. Video is analysed on the on-site device and only counts and events go to the cloud. Live and raw views stream through a secure tunnel and are not recorded in the cloud. One-click recordings are saved on the device.' },
  { question: 'Does the customer network need open ports?', answer: 'No. The device connects outwards over the internet, so no servers or open network ports are required on site.' },
  { question: 'How accurate is it?', answer: 'We do not quote accuracy percentages yet. We have tested on our own recordings, and for a real project we test on your own footage before go-live and tune it to your site.' },
  { question: 'Can it be customised for our site?', answer: 'Yes. We can train detection on your own items, set your own zones, thresholds and PPE rules, brand the dashboard and connect to your systems through an API.' },
  { question: 'What about privacy and consent?', answer: 'Video stays on the device, but clients may still need notices and consent under local law (in India, the DPDP Act 2023). We can help plan this when scoping the project.' },
];
