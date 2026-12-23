import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Skylark Computer, programming classes in Nigdi, Pune since 2007";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#090723", color: "white", borderBottom: "24px solid #dbac31" }}>
        <div style={{ fontSize: 34, color: "#e9c25a" }}>{`Nigdi, Pune. Since ${site.established}.`}</div>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05 }}>Skylark Computer</div>
        <div style={{ fontSize: 40 }}>Start with one loop. Climb to your first job.</div>
      </div>
    ),
    size,
  );
}
