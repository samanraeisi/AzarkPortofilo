import {
  BookOpen,
  BriefcaseBusiness,
  FlaskConical,
  House,
  Layers3,
  Mail,
  UserRound,
  type LucideIcon,
} from "lucide-react";

const navigationIcons: Record<string, LucideIcon> = {
  home: House,
  projects: BriefcaseBusiness,
  capabilities: Layers3,
  lab: FlaskConical,
  writing: BookOpen,
  about: UserRound,
  contact: Mail,
};

export function NavigationIcon({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const Icon = navigationIcons[id] ?? Layers3;

  return (
    <Icon
      aria-hidden="true"
      focusable="false"
      className={className}
      strokeWidth={1.8}
    />
  );
}