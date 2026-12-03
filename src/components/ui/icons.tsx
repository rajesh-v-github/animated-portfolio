import type { SVGProps } from "react";
import {
  AppWindow,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  BookOpen,
  Briefcase,
  Bug,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Compass,
  Copy,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileSearch,
  FileSpreadsheet,
  FileText,
  Flag,
  Gauge,
  GraduationCap,
  Handshake,
  HardDrive,
  Laptop,
  Layers,
  Lightbulb,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  MessagesSquare,
  Milestone,
  Monitor,
  MousePointerClick,
  PackageCheck,
  Phone,
  Presentation,
  Printer,
  Quote,
  RefreshCw,
  Rocket,
  Scale,
  ScanSearch,
  School,
  Search,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  SquareCode,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";

import type { IconName } from "@/data/portfolio";

/** Every icon referenced from src/data/portfolio.ts must be registered here. */
export const iconMap: Record<IconName, LucideIcon> = {
  AppWindow,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  BookOpen,
  Briefcase,
  Bug,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Compass,
  Copy,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileSearch,
  FileSpreadsheet,
  FileText,
  Flag,
  Gauge,
  GraduationCap,
  Handshake,
  HardDrive,
  Laptop,
  Layers,
  Lightbulb,
  ListChecks,
  Mail,
  MapPin,
  Menu,
  MessagesSquare,
  Milestone,
  Monitor,
  MousePointerClick,
  PackageCheck,
  Phone,
  Presentation,
  Printer,
  Quote,
  RefreshCw,
  Rocket,
  Scale,
  ScanSearch,
  School,
  Search,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  SquareCode,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Wrench,
  X,
};

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const Component = iconMap[name];
  return <Component className={className} aria-hidden="true" />;
}

/** Lucide no longer ships brand icons, so LinkedIn is inlined here. */
export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}
