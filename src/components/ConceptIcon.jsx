import { Heart, LayoutTemplate, Palette, Server, Sparkles, Users, Wrench } from 'lucide-react';

const icons = {
  layout: LayoutTemplate,
  server: Server,
  wrench: Wrench,
  sparkles: Sparkles,
  heart: Heart,
  palette: Palette,
  users: Users,
};

export default function ConceptIcon({ name, size = 20, className = '', ...rest }) {
  const Icon = icons[name];
  if (!Icon) return null;
  return <Icon size={size} className={className} aria-hidden="true" focusable="false" {...rest} />;
}
