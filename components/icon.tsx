import {
  BarChart3,
  Bot,
  BrainCircuit,
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Database,
  Eye,
  Factory,
  FileText,
  Filter,
  Globe,
  GraduationCap,
  Hammer,
  Handshake,
  HandHeart,
  HeartPulse,
  Landmark,
  Layers,
  LayoutTemplate,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  Monitor,
  Plane,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
  Users,
  Utensils,
  Workflow,
  Zap,
  type LucideProps,
} from 'lucide-react';

/**
 * Maps kebab-case icon names (stored in data) to Lucide components so content
 * can reference icons by string without importing them everywhere.
 */
const iconMap = {
  'bar-chart-3': BarChart3,
  bot: Bot,
  'brain-circuit': BrainCircuit,
  briefcase: Briefcase,
  'building-2': Building2,
  'code-2': Code2,
  cpu: Cpu,
  database: Database,
  eye: Eye,
  factory: Factory,
  'file-text': FileText,
  filter: Filter,
  globe: Globe,
  'graduation-cap': GraduationCap,
  hammer: Hammer,
  handshake: Handshake,
  'hand-heart': HandHeart,
  'heart-pulse': HeartPulse,
  landmark: Landmark,
  layers: Layers,
  'layout-template': LayoutTemplate,
  lightbulb: Lightbulb,
  mail: Mail,
  'map-pin': MapPin,
  megaphone: Megaphone,
  monitor: Monitor,
  plane: Plane,
  search: Search,
  'share-2': Share2,
  'shield-check': ShieldCheck,
  'shopping-bag': ShoppingBag,
  sparkles: Sparkles,
  target: Target,
  'trending-up': TrendingUp,
  'user-round': UserRound,
  users: Users,
  utensils: Utensils,
  workflow: Workflow,
  zap: Zap,
} as const;

export type IconName = keyof typeof iconMap;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = iconMap[name as IconName] ?? Sparkles;
  return <Component {...props} />;
}

/** TikTok isn't in lucide — provide a brand-accurate glyph. */
export function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.5c-1.3.1-2.5-.3-3.5-1v5.9c0 3.3-2.6 5.9-5.9 5.9S4.7 17.5 4.7 14.2c0-3 2.2-5.4 5.1-5.8v2.6c-.2 0-.4.1-.6.1-1.6.3-2.7 1.9-2.3 3.5.4 1.6 1.9 2.7 3.5 2.3 1.3-.3 2.2-1.5 2.2-2.9V3h1.9z" />
    </svg>
  );
}
