import { BarChart3, Binary, Cpu, Layers } from "lucide-react";
import Image from "next/image";
import type { Course, DomainId } from "@/data/courses";

export const domainIcons: Record<DomainId, typeof Binary> = { dsa: Binary, fullstack: Layers, data: BarChart3, systems: Cpu };

/** 56 x 40 badge with the tools of a course. White in both themes so brand marks stay readable. */
export function CourseBadge({ course, className = "" }: { course: Course; className?: string }) {
  const size = course.elementIcon.length > 1 ? 20 : 26;
  return (
    <span aria-hidden className={`flex h-10 w-14 shrink-0 items-center justify-center gap-1 rounded-md bg-white/95 ${className}`}>
      {course.elementIcon.map((id) => <Image key={id} src={`/tech/${id}.svg`} alt="" width={size} height={size} unoptimized loading="lazy" className="object-contain" style={{ width: size, height: size }} />)}
    </span>
  );
}
