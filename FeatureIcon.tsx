import { Newspaper, Brain, LineChart, GraduationCap, Bot, Building2, Target, Mail, Users, type LucideIcon } from 'lucide-react';
import type { IconName } from '@/data/content';

const iconMap: Record<IconName, LucideIcon> = {
  Newspaper,
  Brain,
  LineChart,
  GraduationCap,
  Bot,
  Building2,
  Target,
  Mail,
  Users,
};

export function FeatureIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = iconMap[name];
  return <Icon className={className} strokeWidth={1.75} />;
}
