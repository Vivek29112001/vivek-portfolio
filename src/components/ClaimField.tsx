"use client";

import { useEffect, useRef } from "react";

type Claim = { x: number; y: number; w: number; speed: number; fate: boolean; fall: number };

/** Backdrop: claims drift to a checkpoint. Most pass. Some are rejected and drop. */
export function ClaimField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0, height = 0, gate = 0, frame = 0, visible = true, last = 0;
    let claims: Claim[] = [];
    const pointer = { x: -999, y: -999 };
    const row = 26;
    // Keep the backdrop quiet behind the headline and paragraph.
    let text = { left: 0, right: 0, top: 0, bottom: 0 };

    const make = (x: number): Claim => ({
      x,
      y: (Math.floor(Math.random() * (height / row)) + 0.5) * row,
      w: 14 + Math.random() * 54,
      speed: 18 + Math.random() * 34,
      fate: Math.random() > 0.28,
      fall: 0,
    });

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      gate = width * (width < 900 ? 0.62 : 0.5);
      const intro = canvas.parentElement?.querySelector(".intro")?.getBoundingClientRect();
      if (intro) text = { left: intro.left - box.left, right: intro.right - box.left, top: intro.top - box.top, bottom: intro.bottom - box.top };
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      claims = Array.from({ length: Math.round((width * height) / 9500) }, () => make(Math.random() * width));
      draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(223,240,227,.16)";
      for (let y = 0; y < height; y += 13) ctx.fillRect(gate, y, 1, 6);
      claims.forEach((c, i) => {
        const past = c.x + c.w / 2 > gate;
        const rejected = past && !c.fate;
        if (rejected) c.fall += dt * 150;
        c.x += c.speed * dt * (rejected ? 0.25 : 1);
        c.y += rejected ? c.fall * dt : 0;
        const gap = Math.hypot(c.x + c.w / 2 - pointer.x, c.y - pointer.y);
        const near = Math.max(0, 1 - gap / 130);
        const behind = c.y > text.top && c.y < text.bottom && c.x < text.right && c.x + c.w > text.left;
        ctx.globalAlpha = behind ? 0.3 : 1;
        ctx.fillStyle = rejected
          ? `rgba(255,140,120,${Math.max(0, 0.6 - c.fall / 420)})`
          : past ? `rgba(150,226,180,${0.3 + near * 0.6})` : `rgba(223,240,227,${0.13 + near * 0.6})`;
        ctx.fillRect(c.x, c.y - 2 - near * 2, c.w, 4 + near * 4);
        ctx.globalAlpha = 1;
        if (c.x > width || c.y > height || c.fall > 250) claims[i] = make(-80 - Math.random() * 60);
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) draw(dt);
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
    io.observe(canvas);
    if (!still) {
      window.addEventListener("pointermove", move, { passive: true });
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="claim-field" aria-hidden="true" />;
}
