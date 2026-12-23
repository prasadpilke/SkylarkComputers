"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getCourse } from "@/data/courses";
import { techTools } from "@/data/home";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";

type Point = { x: number; y: number; z: number };
type Drawn = { i: number; x: number; y: number; r: number; z: number };

// Evenly spread points on a sphere (Fibonacci lattice).
const sphere: Point[] = techTools.map((_, i) => {
  const y = 1 - ((i + 0.5) / techTools.length) * 2;
  const radius = Math.sqrt(1 - y * y);
  const angle = i * Math.PI * (3 - Math.sqrt(5));
  return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
});

export default function TechIconCloud() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const state = useRef({ rx: -0.2, ry: 0, vx: 0, vy: 0, steerX: 0, steerY: 0, drag: null as null | { x: number; y: number; moved: number }, drawn: [] as Drawn[], paused: false, picked: null as number | null });
  const redraw = useRef(() => {});

  useEffect(() => {
    Object.assign(state.current, { paused, picked });
    redraw.current();
  }, [paused, picked]);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const s = state.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let size = 0, frame = 0, visible = false, last = 0;

    // Each SVG is rasterised once into its own offscreen canvas, so frames only copy bitmaps.
    // Nothing loads until the cloud is close to the screen.
    const sprites: (HTMLCanvasElement | undefined)[] = [];
    let loading = false;
    const load = () => {
      if (loading) return;
      loading = true;
      techTools.forEach((t, i) => {
        const img = new window.Image();
        img.onload = () => {
          const k = 128 / Math.max(img.naturalWidth, img.naturalHeight);
          const sprite = document.createElement("canvas");
          sprite.width = Math.round(img.naturalWidth * k);
          sprite.height = Math.round(img.naturalHeight * k);
          sprite.getContext("2d")!.drawImage(img, 0, 0, sprite.width, sprite.height);
          sprites[i] = sprite;
          if (!frame) draw();
        };
        img.src = `/tech/${t.id}.svg`;
      });
    };

    function draw() {
      ctx.clearRect(0, 0, size, size);
      const R = size * 0.4, icon = size * 0.135;
      const cy = Math.cos(s.ry), sy = Math.sin(s.ry), cx = Math.cos(s.rx), sx = Math.sin(s.rx);
      s.drawn = sphere.map((p, i) => {
        const x = p.x * cy + p.z * sy;
        const z1 = p.z * cy - p.x * sy;
        const y = p.y * cx - z1 * sx;
        const z = p.y * sx + z1 * cx;
        const depth = (z + 1) / 2;
        return { i, x: size / 2 + x * R, y: size / 2 + y * R, z, r: (icon / 2) * (0.65 + 0.45 * depth) };
      }).sort((a, b) => a.z - b.z); // painter's algorithm: far icons first
      for (const d of s.drawn) {
        const depth = (d.z + 1) / 2;
        const img = sprites[d.i];
        ctx.globalAlpha = 0.2 + 0.8 * depth;
        // A light disc behind each mark keeps dark logos readable on navy.
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 1.3, 0, Math.PI * 2);
        ctx.fillStyle = "#f1f5f9";
        ctx.fill();
        if (img) {
          const k = (d.r * 1.7) / Math.max(img.width, img.height);
          const w = img.width * k, h = img.height * k;
          ctx.drawImage(img, d.x - w / 2, d.y - h / 2, w, h);
        }
        if (d.i === s.picked) {
          ctx.globalAlpha = 1;
          ctx.strokeStyle = "#e5c36e";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r * 1.55, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!s.drag) {
        const auto = s.paused || reduced || s.picked !== null ? 0 : 0.22;
        s.vy += (auto + s.steerX - s.vy) * Math.min(dt * 4, 1);
        s.vx += (s.steerY - s.vx) * Math.min(dt * 4, 1);
        s.ry += s.vy * dt;
        s.rx += s.vx * dt;
      }
      draw();
      frame = visible ? requestAnimationFrame(tick) : 0;
    }

    const resize = () => {
      size = el.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      el.width = el.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    redraw.current = draw;
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) load();
      if (visible && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
      redraw.current = () => {};
    };
  }, []);

  const local = (e: React.PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top, size: box.width };
  };

  const onMove = (e: React.PointerEvent) => {
    const s = state.current, p = local(e);
    if (s.drag) {
      const dx = p.x - s.drag.x, dy = p.y - s.drag.y;
      s.ry += dx * 0.008;
      s.rx += dy * 0.008;
      s.drag = { x: p.x, y: p.y, moved: s.drag.moved + Math.abs(dx) + Math.abs(dy) };
    } else if (e.pointerType === "mouse") {
      s.steerX = (p.x / p.size - 0.5) * 0.9;
      s.steerY = (p.y / p.size - 0.5) * 0.7;
    }
  };

  const onUp = (e: React.PointerEvent) => {
    const s = state.current, p = local(e);
    if (s.drag && s.drag.moved < 8) {
      const hit = [...s.drawn].reverse().find((d) => Math.hypot(d.x - p.x, d.y - p.y) < d.r * 1.4);
      setPicked(hit ? hit.i : null);
    }
    s.drag = null;
  };

  const tool = picked === null ? null : techTools[picked];

  return (
    <div className="mx-auto w-full max-w-[440px]">
      <canvas
        ref={canvas}
        role="img"
        aria-label={`Rotating cloud of the tools taught: ${techTools.map((t) => t.name).join(", ")}`}
        className="aspect-square w-full cursor-grab touch-pan-y active:cursor-grabbing"
        onPointerDown={(e) => { const p = local(e); state.current.drag = { x: p.x, y: p.y, moved: 0 }; }}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => (state.current.drag = null)}
        onPointerLeave={() => Object.assign(state.current, { drag: null, steerX: 0, steerY: 0 })}
      />
      <div className="flex min-h-20 flex-col items-center gap-2 text-center">
        <AnimatePresence mode="wait">
          <motion.p key={tool?.id ?? "hint"} {...pop} role="status" className="text-sm">
            {tool
              ? <><strong className="text-ink">{tool.name}</strong> is covered in <Link href={`/courses/${tool.course}`} className="link">{getCourse(tool.course)?.title}</Link></>
              : "Drag to spin. Tap an icon to see which course covers it."}
          </motion.p>
        </AnimatePresence>
        <button type="button" onClick={() => { setPaused((p) => !p); setPicked(null); }} className="btn btn-quiet motion-reduce:hidden">
          {paused ? <Play aria-hidden size={15} /> : <Pause aria-hidden size={15} />}{paused ? "Play rotation" : "Pause rotation"}
        </button>
      </div>
    </div>
  );
}
