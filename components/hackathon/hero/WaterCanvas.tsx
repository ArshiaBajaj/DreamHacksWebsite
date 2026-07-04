"use client";

import { useEffect, useRef } from "react";

export default function WaterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let raf = 0;

    const resize = () => {
      const dpr = devicePixelRatio;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      if (mq.matches) {
        ctx.fillStyle = "rgba(0, 180, 216, 0.15)";
        ctx.fillRect(0, h * 0.6, w, h * 0.4);
        return;
      }

      frame += 0.02;
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const baseY = h * (0.55 + layer * 0.12);
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= w; x += 4) {
          const y =
            baseY +
            Math.sin(x * 0.012 + frame + layer) * (8 - layer * 2) +
            Math.sin(x * 0.006 + frame * 1.3) * 4;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = `rgba(0, 180, 216, ${0.12 - layer * 0.03})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    if (!mq.matches) draw();
    else draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute bottom-0 left-0 right-0 h-[45%] w-full pointer-events-none z-[6]"
      aria-hidden
    />
  );
}
