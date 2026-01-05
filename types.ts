import { LucideIcon } from 'lucide-react';

export interface LinkItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  url?: string;
  action?: () => void;
  highlight?: boolean;
}

export interface ScheduleItem {
  title: string;
  time: string;
  location: string;
  details?: string;
}