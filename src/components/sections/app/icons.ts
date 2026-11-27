import {
  Bluetooth,
  BookOpen,
  Calendar,
  Check,
  ClipboardList,
  Clock,
  Factory,
  FileText,
  Layers,
  Mail,
  MapPin,
  Newspaper,
  Package,
  Phone,
  Plus,
  Printer,
  ShieldCheck,
  Tag,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { AppIconName } from "@/content/apps/types";

/**
 * Icon name → Lucide component. App content stays serializable by naming
 * its icons; this map is the only place that knows the components. To add
 * an icon, extend `AppIconName` in `content/apps/types.ts` and this map.
 */
export const APP_ICONS: Record<AppIconName, LucideIcon> = {
  check: Check,
  calendar: Calendar,
  users: Users,
  package: Package,
  plus: Plus,
  wallet: Wallet,
  "map-pin": MapPin,
  bluetooth: Bluetooth,
  printer: Printer,
  "file-text": FileText,
  "book-open": BookOpen,
  newspaper: Newspaper,
  phone: Phone,
  mail: Mail,
  clock: Clock,
  factory: Factory,
  "clipboard-list": ClipboardList,
  layers: Layers,
  tag: Tag,
  "shield-check": ShieldCheck,
};
