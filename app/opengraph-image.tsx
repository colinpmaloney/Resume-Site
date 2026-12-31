import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, on a banner flying over mountains`;

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "linear-gradient(#8ccbee, #d9f0fa)", color: "#10264d" }}>
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
        <path d="M560 560L760 380L820 430L980 270L1090 390L1200 330V630H560Z" fill="#4f7fae" />
        <path d="M980 270L920 330L950 324L970 348L994 322L1030 326Z" fill="#fff" />
        <path d="M0 500C300 440 600 540 1200 480V630H0Z" fill="#5fa577" />
        <path d="M0 570C400 530 800 600 1200 560V630H0Z" fill="#ffe08a" />
        <path d="M925 200L1000 215L925 230" stroke="#10264d" strokeWidth="2" fill="none" />
        <g transform="translate(1000 215) scale(1.1)">
          <path d="M4 -5L-9 -45L8 -45L36 -13Z" fill="#c4125f" />
          <path d="M0 -6C34 -13 60 -19 80 -35L112 -35C121 -33 127 -23 134 -19C151 -18 161 -13 162 -5C162 8 149 14 120 14C80 14 38 7 0 2Z" fill="#fff" />
          <path d="M83 -30L98 -30L98 -16L66 -16ZM102 -30L111 -30L125 -16L102 -16Z" fill="#10264d" />
          <path d="M66 -36C74 -44 104 -47 126 -40L126 -35Z" fill="#c4125f" />
          <circle cx="88" cy="28" r="7" fill="#10264d" />
          <circle cx="141" cy="27" r="6" fill="#10264d" />
        </g>
      </svg>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "absolute", left: 60, top: 140, width: 866, height: 150, background: "#c4125f", color: "#fff", fontSize: 118 }}>
        {site.name}
      </div>
      <div style={{ display: "flex", position: "absolute", left: 60, top: 330, fontSize: 34 }}>AI tools and data systems</div>
    </div>,
    size,
  );
}
