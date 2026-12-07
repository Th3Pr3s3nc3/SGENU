import { Briefcase, GraduationCap, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { ProgramItem } from "@/lib/types";

export function ProgramIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: ProgramItem["icon"];
  className?: string;
}) {
  switch (icon) {
    case "GraduationCap":
      return <GraduationCap className={className} />;
    case "HeartPulse":
      return <HeartPulse className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Sparkles":
    default:
      return <Sparkles className={className} />;
  }
}
