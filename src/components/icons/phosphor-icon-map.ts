import {
  Books,
  Briefcase,
  Calendar,
  ChartBar,
  CheckCircle,
  ClipboardText,
  Gear,
  GraduationCap,
  MagnifyingGlass,
  ShieldCheck,
  StarFour,
  Users,
} from '@phosphor-icons/react';
import type { Icon } from '@phosphor-icons/react';

/**
 * Icons referenced by name in src/constants (services.ts, stats.ts, homepage.ts).
 *
 * Only these icons are bundled. `import * as PhosphorIcons` pulled the whole
 * library (about 3,000 icons, ~1 MB gzip) into every page. To use a new icon
 * name in those constants, import it here and add it to this map; TypeScript
 * reports any name that is missing.
 */
export const PHOSPHOR_ICONS = {
  Books,
  Briefcase,
  Calendar,
  ChartBar,
  CheckCircle,
  ClipboardText,
  Gear,
  GraduationCap,
  MagnifyingGlass,
  ShieldCheck,
  StarFour,
  Users,
} satisfies Record<string, Icon>;

export type PhosphorIconName = keyof typeof PHOSPHOR_ICONS;
