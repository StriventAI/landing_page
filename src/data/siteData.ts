// ─── Interfaces ──────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Problem {
  icon: string;
  title: string;
  desc: string;
}

export interface Feature {
  icon: string;
  title: string;
  desc: string;
  color: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  desc: string;
}

export interface Metric {
  label: string;
  value: number;
  unit: string;
  color: string;
}

export interface AICapability {
  title: string;
  desc: string;
}

export interface UseCase {
  icon: string;
  title: string;
  desc: string;
  tag: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  initials: string;
  rating: number;
}

export interface FAQEntry {
  q: string;
  a: string;
}

// ─── Navigation ──────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: 'Features',   href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Dashboard',  href: '#dashboard' },
  { label: 'Pricing',    href: '#cta' },
  { label: 'Contact',    href: '#contact' },
];

// ─── Stats ────────────────────────────────────────────────────
export const STATS: Stat[] = [
  { value: '50K+',  label: 'Athletes Monitored' },
  { value: '94%',   label: 'Performance Improvement' },
  { value: '3,200+', label: 'Trainers Using Platform' },
  { value: '180+',  label: 'Pro Sports Teams' },
];

// ─── Trusted Logos (text-based) ───────────────────────────────
export const TRUSTED_ORGS: string[] = [
  'Nike Sports Lab', 'Under Armour', 'Adidas Pro',
  'NBA Analytics', 'NFL Performance', 'Olympic Committee',
];

// ─── Problems ────────────────────────────────────────────────
export const PROBLEMS: Problem[] = [
  {
    icon: 'Target',
    title: 'Data Without Clear Insights',
    desc: 'Athletes generate large amounts of performance data from wearables and training logs, but interpreting this data into actionable insights remains complex and time-consuming.',
  },
  {
    icon: 'AlertTriangle',
    title: 'Generic Training Programs',
    desc: 'Many athletes follow standardized training plans that fail to consider individual performance metrics, recovery needs, and physical limitations.',
  },
  {
    icon: 'Moon',
    title: 'Recovery Monitoring Gaps',
    desc: 'Without proper monitoring of fatigue levels and recovery cycles, athletes risk overtraining, which can lead to reduced performance and increased injury potential.',
  },
  {
    icon: 'BarChart2',
    title: 'Limited Data Intelligence',
    desc: 'Coaches and sports organizations often lack advanced analytics systems capable of analyzing performance patterns and delivering intelligent training recommendations.',
  },
];

// ─── Features ────────────────────────────────────────────────
export const FEATURES: Feature[] = [
  {
    icon: 'Activity',
    title: 'Real-time Performance Analytics',
    desc: 'Live streaming data from wearables processed by AI to surface actionable insights instantly.',
    color: '#FF7A00',
  },
  {
    icon: 'Brain',
    title: 'AI Personalized Training Plans',
    desc: 'Machine learning adapts training load, intensity, and volume to your unique physiology daily.',
    color: '#FF9A2A',
  },
  {
    icon: 'Shield',
    title: 'Injury Prevention Insights',
    desc: 'Predictive risk models flag injury probability 72 hours before symptoms appear.',
    color: '#FF7A00',
  },
  {
    icon: 'Zap',
    title: 'Recovery Optimization',
    desc: 'Sleep, HRV, and muscle data combined to prescribe exact recovery protocols.',
    color: '#FF9A2A',
  },
  {
    icon: 'Wifi',
    title: 'Real-time Monitoring',
    desc: 'Continuous biometric tracking with instant alerts when athletes exceed safe thresholds.',
    color: '#FF7A00',
  },
  {
    icon: 'LayoutDashboard',
    title: 'Coach Dashboard',
    desc: 'Centralized team analytics, athlete comparison, and performance reporting for coaches.',
    color: '#FF9A2A',
  },
];

// ─── How It Works Steps ───────────────────────────────────────
export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Connect Wearable Devices',
    desc: 'Sync your GPS watches, heart rate monitors, and smart clothing.',
  },
  {
    step: '02',
    title: 'Collect Athlete Data',
    desc: 'Capture biometric, performance, and recovery signals seamlessly.',
  },
  {
    step: '03',
    title: 'AI Analyzes Patterns',
    desc: 'Our neural models identify patterns and anomalies in your history.',
  },
  {
    step: '04',
    title: 'Receive Smart Insights',
    desc: 'Personalized recommendations delivered in real time to your device.',
  },
  {
    step: '05',
    title: 'Adjust Training Load',
    desc: 'Dynamically adapt workouts to optimize performance and prevent injury.',
  },
  {
    step: '06',
    title: 'Maximize Performance',
    desc: 'Peak exactly when it matters most, breaking personal records.',
  },
];

// ─── Metrics ──────────────────────────────────────────────────
export const METRICS: Metric[] = [
  { label: 'Speed',         value: 88, unit: 'km/h', color: '#FF7A00' },
  { label: 'Heart Rate',    value: 72, unit: 'bpm',  color: '#FF9A2A' },
  { label: 'VO₂ Max',       value: 65, unit: 'ml/kg', color: '#FF7A00' },
  { label: 'Recovery Score',value: 91, unit: '%',    color: '#FF9A2A' },
  { label: 'Training Load', value: 76, unit: 'AU',   color: '#FF7A00' },
  { label: 'Muscle Fatigue',value: 34, unit: '%',    color: '#FF9A2A' },
  { label: 'Sleep Quality', value: 82, unit: '%',    color: '#FF7A00' },
];

// ─── AI Capabilities ──────────────────────────────────────────
export const AI_CAPABILITIES: AICapability[] = [
  {
    title: 'Predictive Performance Modeling',
    desc: 'Forecasts performance trajectories 30–90 days out using longitudinal training data.',
  },
  {
    title: 'Injury Risk Detection',
    desc: 'Multi-layer risk scoring that combines biomechanics, load, and fatigue signals.',
  },
  {
    title: 'Adaptive Training Recommendations',
    desc: 'Plans that self-adjust based on daily readiness, competition schedule, and recovery state.',
  },
  {
    title: 'Smart Recovery Insights',
    desc: 'Personalized protocols: sleep windows, nutrition timing, and active recovery prescriptions.',
  },
];

// ─── Use Cases ────────────────────────────────────────────────
export const USE_CASES: UseCase[] = [
  {
    icon: 'Trophy',
    title: 'Professional Athletes',
    desc: 'Olympic and elite athletes use real-time AI to peak at exactly the right moment.',
    tag: 'Elite Performance',
  },
  {
    icon: 'Users',
    title: 'Sports Teams',
    desc: 'Team-wide analytics with individual profiles, load management, and match-readiness scores.',
    tag: 'Team Management',
  },
  {
    icon: 'Clipboard',
    title: 'Coaches & Trainers',
    desc: 'Comprehensive coaching dashboards with AI-assisted session planning and athlete monitoring.',
    tag: 'Coaching Tools',
  },
  {
    icon: 'Heart',
    title: 'Fitness Enthusiasts',
    desc: 'Bring pro-level intelligence to your personal training, regardless of your starting point.',
    tag: 'Personal Fitness',
  },
  {
    icon: 'Activity',
    title: 'Rehabilitation Centers',
    desc: 'Monitor recovery progress with precision data to ensure safe return-to-play timelines.',
    tag: 'Recovery & Rehab',
  },
  {
    icon: 'UserPlus',
    title: 'Youth Academies',
    desc: 'Identify talent early and manage long-term development with age-appropriate AI models.',
    tag: 'Talent Development',
  },
];

// ─── Testimonials ─────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Michael Carter',
    role: 'Performance Coach',
    quote: 'STRIVENTAI cut my injury downtime by 60% in the first season. The predictive insights are genuinely scary accurate.',
    initials: 'MR',
    rating: 5,
  },
  {
    name: 'Coach Sarah Volkov',
    role: 'Head Coach, FC Meridian',
    quote: 'I can see every player\'s readiness before morning training starts. It\'s like having a sports scientist for each athlete.',
    initials: 'SV',
    rating: 5,
  },
  {
    name: 'Priya Nakamura',
    role: 'Triathlete & Ironman Finisher',
    quote: 'The recovery optimization alone made me 12% faster at Kona. Data-driven training isn\'t the future—it\'s now.',
    initials: 'PN',
    rating: 5,
  },
];

// ─── FAQs ─────────────────────────────────────────────────────
export const FAQS: FAQEntry[] = [
  {
    q: ' What is StriventAI MotionIQ Engine?',
    a: 'StriventAI MotionIQ Engine is an AI-powered platform that analyzes athlete performance data to provide personalized training insights, recovery recommendations, and performance optimization strategies.',
  },
  {
    q: 'Who can use this platform?',
    a: 'Professional and amateur athletes, fitness enthusiasts, personal trainers, sports teams, and coaches can use it to improve training efficiency and monitor performance.',
  },
  {
    q: 'How does the AI analyze my performance?',
    a: 'The platform collects data from wearables, training logs, and performance metrics, then uses AI algorithms to identify patterns in movement, fatigue, and recovery.',
  },
  {
    q: 'Do I need special devices to use it?',
    a: 'No. You can connect standard wearable devices, upload training logs, or manually input performance data for analysis.',
  },
  {
    q: 'Can coaches track multiple athletes?',
    a: 'Yes. The platform supports multi-athlete tracking and team management, allowing coaches to monitor performance trends, recovery, and training optimization across athletes.',
  },
  {
    q: 'How does it help with recovery?',
    a: 'The AI monitors fatigue levels, training intensity, and rest periods, then provides actionable recommendations to optimize recovery and prevent overtraining.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. All performance data is encrypted and stored securely. Only you and authorized team members can access the insights.',
  },
  {
    q: 'Can it integrate with other sports technology?',
    a: 'Yes. StriventAI MotionIQ Engine supports integration with popular wearable devices and fitness platforms, allowing seamless import of performance data for analysis.',
  },
];

