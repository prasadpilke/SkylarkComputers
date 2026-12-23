import { ImageResponse } from "next/og";
import { courses, getCourse } from "@/data/courses";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const course = getCourse((await params).slug)!;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#090723", color: "white", borderBottom: "24px solid #dbac31" }}>
        <div style={{ fontSize: 34, color: "#e9c25a" }}>Skylark Computer, Nigdi</div>
        <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.1 }}>{course.title}</div>
        <div style={{ fontSize: 36 }}>{course.covers}</div>
      </div>
    ),
    size,
  );
}
