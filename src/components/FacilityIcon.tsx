import React from 'react';
import {
  BedDouble,
  Briefcase,
  Building2,
  Cake,
  CalendarHeart,
  Camera,
  Car,
  Fan,
  Flower2,
  HeartHandshake,
  Snowflake,
  Sparkles,
  Users,
  UtensilsCrossed,
  Video,
  Wifi,
  Wind,
  Wine,
  Zap,
} from 'lucide-react';
import type { FacilityItem } from '../types';

const ICON_MAP: Record<FacilityItem['iconName'], React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Building2,
  Flower2,
  CalendarHeart,
  UtensilsCrossed,
  Wine,
  BedDouble,
  Car,
  Wind,
  Sparkles,
  Briefcase,
  Cake,
  Users,
  Camera,
  Video,
  Snowflake,
  Fan,
  Zap,
  HeartHandshake,
  Wifi,
};

export const FacilityIcon: React.FC<{
  name: FacilityItem['iconName'];
  className?: string;
}> = ({ name, className = 'w-5 h-5' }) => {
  const Icon = ICON_MAP[name];
  return <Icon className={className} strokeWidth={1.4} aria-hidden="true" />;
};
