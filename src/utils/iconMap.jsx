import React from 'react';
import { 
  Code, 
  Users, 
  Brain, 
  Shield, 
  Database, 
  Layout, 
  Server,
  Terminal,
  Globe,
  FileText,
  Clock,
  CircleDashed
} from 'lucide-react';

// Icon mapping - converts string names to actual components
export const iconMap = {
  Code,
  Users,
  Brain,
  Shield,
  Database,
  Layout,
  Server,
  Terminal,
  Globe,
  FileText,
  Clock,
  CircleDashed
};

// Helper function to render icon from string name
export const renderIcon = (iconName, className = "w-6 h-6") => {
  const IconComponent = iconMap[iconName];
  return IconComponent ? <IconComponent className={className} /> : null;
};
