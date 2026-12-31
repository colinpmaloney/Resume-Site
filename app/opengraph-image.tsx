import { ImageResponse } from "next/og";
import { points, questions, SENT } from "@/data/rag";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, with a map of the 650 passages in the RAG project`;

const lit = new Set(questions[0].passages.filter((p) => p.after <= SENT).map((p) => p.chunk));

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#a5d8f3", color: "#10264d" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 560, paddingLeft: 72 }}>
        <div style={{ fontSize: 88, lineHeight: 1 }}>{site.name}</div>
        <div style={{ fontSize: 32, marginTop: 28 }}>AI tools and data systems, tested in the open.</div>
      </div>
      <svg width="600" height="630" viewBox="0 0 600 630">
        {points.map(([x, y], i) => (
          <circle
            key={i}
            cx={40 + x * 510}
            cy={50 + y * 530}
            r={lit.has(i) ? 11 : 4}
            fill={lit.has(i) ? "#c4125f" : "#10264d"}
            fillOpacity={lit.has(i) ? 1 : 0.45}
          />
        ))}
      </svg>
    </div>,
    size,
  );
}
