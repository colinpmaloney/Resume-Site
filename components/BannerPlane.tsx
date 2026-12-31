"use client";

import { useEffect, useRef } from "react";

// Everything is drawn in a 1200 x 330 box that scales with the page.
const HOOK = 985; // where the tow rope meets the tail
const RIGHT = 925;
const LEFT = 55;
const HALF = 66; // half the banner's height
const POINTS = 15;
const REST = 170;

const xs = Array.from({ length: POINTS }, (_, i) => RIGHT - ((RIGHT - LEFT) * i) / (POINTS - 1));

type Point = [number, number];

/** A smooth curve through the points. */
function curve(points: Point[]) {
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const [x0, y0] = points[i - 1] ?? points[i];
    const [x3, y3] = points[i + 2] ?? points[i + 1];
    const f = (n: number) => n.toFixed(1);
    d += `C${f(x1 + (x2 - x0) / 6)} ${f(y1 + (y2 - y0) / 6)} ${f(x2 - (x3 - x1) / 6)} ${f(y2 - (y3 - y1) / 6)} ${f(x2)} ${f(y2)}`;
  }
  return d;
}

function shapes(plane: number, trail: number[], time: number) {
  const middle = xs.map((x, i): Point => {
    const u = i / (POINTS - 1);
    return [x, trail[i] + Math.sin(u * 7.5 - time * 3.4) * (3 + 9 * u)];
  });
  const shift = (points: Point[], by: number) => points.map(([x, y]): Point => [x, y + by]);
  const start = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const top = shift(middle, -HALF);
  const bottom = shift(middle, HALF).reverse();
  const baseline = shift(middle, 33).reverse();
  return {
    cloth: `M${start(top[0])}${curve(top)}L${start(bottom[0])}${curve(bottom)}Z`,
    text: `M${start(baseline[0])}${curve(baseline)}`,
    rope: `M${HOOK} ${plane.toFixed(1)}L${start(top[0])}M${HOOK} ${plane.toFixed(1)}L${start(bottom[bottom.length - 1])}`,
  };
}

const still = shapes(REST, Array(POINTS).fill(REST), 0);

export default function BannerPlane({ name }: { name: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const cloth = useRef<SVGPathElement>(null);
  const text = useRef<SVGPathElement>(null);
  const rope = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = svg.current!;
    const hero = box.closest("header")!;
    const trail: number[] = Array(POINTS).fill(REST);
    let y = REST;
    let steer: number | null = null;
    let last = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = now / 1000;
      const target = steer ?? REST + Math.sin(time * 0.8) * 24;
      const step = (target - y) * (1 - Math.exp(-3 * dt));
      y += step;
      // Each point chases the one ahead of it, so the banner trails the plane.
      const follow = 1 - Math.exp(-20 * dt);
      trail.forEach((value, i) => (trail[i] = value + ((i ? trail[i - 1] : y) - value) * follow));

      const next = shapes(y, trail, time);
      cloth.current!.setAttribute("d", next.cloth);
      text.current!.setAttribute("d", next.text);
      rope.current!.setAttribute("d", next.rope);
      const tilt = Math.max(-14, Math.min(14, dt ? (step / dt) * 0.07 : 0));
      plane.current!.setAttribute("transform", `translate(${HOOK} ${y.toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(1.18)`);
      frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      const { top, height } = box.getBoundingClientRect();
      const at = ((event.clientY - top) / height) * 330;
      steer = Math.max(85, Math.min(250, at));
    };
    const leave = () => (steer = null);

    // Only animate while the banner is on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    watcher.observe(box);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <h1 className="banner" aria-label={name}>
      <svg ref={svg} viewBox="0 0 1200 330" aria-hidden>
        <path ref={rope} d={still.rope} className="rope" />
        <path ref={cloth} d={still.cloth} className="cloth" />
        <path ref={text} id="banner-line" d={still.text} fill="none" />
        <text className="banner-text">
          <textPath href="#banner-line" startOffset="50%" textAnchor="middle">{name}</textPath>
        </text>
        <g ref={plane} transform={`translate(${HOOK} ${REST}) scale(1.18)`}>
          <path d="M96 10L88 29M138 10L141 27" stroke="#10264d" strokeWidth="3" />
          <circle cx="88" cy="31" r="7" fill="#10264d" />
          <circle cx="141" cy="29" r="6" fill="#10264d" />
          <path d="M4 -5L-9 -42Q-9 -45 -5 -45L8 -45L36 -13Z" fill="#c4125f" />
          <path d="M0 -6C34 -13 60 -19 80 -35L112 -35C121 -33 127 -23 134 -19C151 -18 161 -13 162 -5C162 8 149 14 120 14C80 14 38 7 0 2Z" fill="#fff" />
          <path d="M0 -1C50 5 110 6 162 -3C161 8 148 14 120 14C80 14 38 7 0 2Z" fill="#c9dcec" />
          <path d="M0 -4C50 1 110 1 162 -7L162 -3C110 6 50 5 0 -1Z" fill="#c4125f" />
          <path d="M83 -30L98 -30L98 -16L66 -16C73 -19 79 -25 83 -30ZM102 -30L111 -30C117 -28 121 -21 125 -16L102 -16Z" fill="#10264d" />
          <path d="M-8 -5L30 -7Q34 -4 30 -1L-6 1Z" fill="#10264d" />
          <path d="M104 6L92 -36" stroke="#10264d" strokeWidth="3" />
          <path d="M66 -36C74 -44 104 -47 126 -40Q130 -37 126 -35Z" fill="#c4125f" />
          <path d="M160 -13Q170 -9 170 -5Q170 -1 160 3Z" fill="#10264d" />
          <ellipse cx="166" cy="-5" rx="3.5" ry="29" fill="#10264d" opacity="0.28" />
        </g>
      </svg>
    </h1>
  );
}
