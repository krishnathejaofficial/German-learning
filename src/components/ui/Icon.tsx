import {
  BookOpen,
  CircleCheck,
  Clock,
  Ear,
  Flag,
  Globe,
  GraduationCap,
  Hand,
  Hash,
  Languages,
  Lightbulb,
  ListChecks,
  MessageCircle,
  Mic,
  PenLine,
  Puzzle,
  Repeat,
  School,
  Sparkles,
  SpellCheck,
  Trophy,
  Type,
  Users,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';
import type { IconName } from '../../content/schema/index.ts';

/** Content files refer to icons by name; this maps names to the lucide icon set. */
const ICONS: Record<IconName, LucideIcon> = {
  'book-open': BookOpen,
  hand: Hand,
  'message-circle': MessageCircle,
  'spell-check': SpellCheck,
  'graduation-cap': GraduationCap,
  mic: Mic,
  globe: Globe,
  languages: Languages,
  hash: Hash,
  'list-checks': ListChecks,
  users: Users,
  sparkles: Sparkles,
  flag: Flag,
  puzzle: Puzzle,
  lightbulb: Lightbulb,
  trophy: Trophy,
  clock: Clock,
  school: School,
  type: Type,
  ear: Ear,
  'pen-line': PenLine,
  repeat: Repeat,
  'check-circle': CircleCheck,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = ICONS[name];
  return <C aria-hidden="true" strokeWidth={1.75} {...props} />;
}
