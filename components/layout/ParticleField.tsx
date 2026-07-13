"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface Beam {
  x: number;
  width: number;
  alpha: number;
  speed: number;
  color: string;
}

interface Fog {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  drift: number;
}

interface Wave {
  y: number;
  amplitude: number;
  speed: number;
  color: string;
  width: number;
}

interface Bar {
  x: number;
  baseHeight: number;
  speed: number;
  color: string;
}

interface SceneObjects {
  beams: Beam[];
  fog: Fog[];
  waves: Wave[];
  bars: Bar[];
}

function createSceneObjects(width: number, height: number): SceneObjects {
  return {
    beams: [
      { x: width * 0.28, width: width * 0.02, alpha: 0.7, speed: 0.0008, color: "rgba(0, 209, 255, 0.85)" },
      { x: width * 0.5, width: width * 0.026, alpha: 0.75, speed: 0.00065, color: "rgba(164, 73, 255, 0.8)" },
      { x: width * 0.72, width: width * 0.02, alpha: 0.7, speed: 0.00075, color: "rgba(255, 72, 188, 0.78)" },
    ],
    fog: [
      { x: width * 0.2, y: height * 0.18, radius: width * 0.24, alpha: 0.08, drift: 0.0009 },
      { x: width * 0.78, y: height * 0.3, radius: width * 0.18, alpha: 0.06, drift: 0.0012 },
      { x: width * 0.52, y: height * 0.12, radius: width * 0.16, alpha: 0.05, drift: 0.0007 },
    ],
    waves: [
      { y: height * 0.32, amplitude: height * 0.035, speed: 0.0011, color: "rgba(0, 209, 255, 0.35)", width: 2 },
      { y: height * 0.38, amplitude: height * 0.025, speed: 0.0014, color: "rgba(164, 73, 255, 0.3)", width: 1.6 },
      { y: height * 0.44, amplitude: height * 0.02, speed: 0.0018, color: "rgba(255, 72, 188, 0.28)", width: 1.3 },
    ],
    bars: Array.from({ length: 34 }, (_, i) => ({
      x: (i / 33) * width,
      baseHeight: 60 + (i % 7) * 8,
      speed: 0.0022 + (i % 5) * 0.0003,
      color: i % 2 === 0 ? "rgba(0, 209, 255, 0.75)" : "rgba(164, 73, 255, 0.7)",
    })),
  };
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const canvasEl = canvas;
    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;

    const drawContext = ctx;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scene = createSceneObjects(width, height);
    let rafId: number | null = null;
    let isRunning = true;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = width * dpr;
      canvasEl.height = height * dpr;
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      drawContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene = createSceneObjects(width, height);
    }

    function draw(time: number) {
      if (!isRunning) return;

      drawContext.clearRect(0, 0, width, height);

      const background = drawContext.createLinearGradient(0, 0, 0, height);
      background.addColorStop(0, "#02030b");
      background.addColorStop(0.45, "#070419");
      background.addColorStop(1, "#02020c");
      drawContext.fillStyle = background;
      drawContext.fillRect(0, 0, width, height);

      const haloA = drawContext.createRadialGradient(width * 0.2, height * 0.18, 20, width * 0.2, height * 0.18, width * 0.65);
      haloA.addColorStop(0, "rgba(124, 75, 255, 0.25)");
      haloA.addColorStop(1, "rgba(124, 75, 255, 0)");
      drawContext.fillStyle = haloA;
      drawContext.fillRect(0, 0, width, height);

      const haloB = drawContext.createRadialGradient(width * 0.82, height * 0.12, 20, width * 0.82, height * 0.12, width * 0.4);
      haloB.addColorStop(0, "rgba(0, 209, 255, 0.22)");
      haloB.addColorStop(1, "rgba(0, 209, 255, 0)");
      drawContext.fillStyle = haloB;
      drawContext.fillRect(0, 0, width, height);

      drawContext.save();
      drawContext.globalCompositeOperation = "screen";

      scene.fog.forEach((fog) => {
        const pulse = 0.75 + Math.sin(time * fog.drift + fog.radius * 0.00002) * 0.2;
        const gradient = drawContext.createRadialGradient(fog.x, fog.y, 0, fog.x, fog.y, fog.radius);
        gradient.addColorStop(0, `rgba(255,255,255,${fog.alpha * pulse})`);
        gradient.addColorStop(0.45, `rgba(150, 96, 255,${fog.alpha * 0.35 * pulse})`);
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        drawContext.fillStyle = gradient;
        drawContext.fillRect(fog.x - fog.radius, fog.y - fog.radius, fog.radius * 2, fog.radius * 2);
      });

      scene.beams.forEach((beam, index) => {
        const offset = Math.sin(time * beam.speed + index) * width * 0.03;
        const startY = height * 0.2 + index * height * 0.08;
        const beamHeight = height * 0.58;
        const gradient = drawContext.createLinearGradient(beam.x + offset, startY, beam.x + offset, startY + beamHeight);
        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(0.16, beam.color);
        gradient.addColorStop(0.5, "rgba(255,255,255,0.16)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        drawContext.fillStyle = gradient;
        drawContext.fillRect(beam.x + offset - beam.width / 2, startY, beam.width, beamHeight);
      });

      for (let index = 0; index < 5; index += 1) {
        const y = height * (0.25 + index * 0.08) + Math.sin(time * 0.00018 + index) * 12;
        const gradient = drawContext.createLinearGradient(0, y, width, y + 100);
        gradient.addColorStop(0, "rgba(255,255,255,0)");
        gradient.addColorStop(0.5, "rgba(95, 183, 255, 0.06)");
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        drawContext.fillStyle = gradient;
        drawContext.fillRect(0, y, width, 110);
      }

      scene.waves.forEach((wave, index) => {
        const y = wave.y + Math.sin(time * 0.0009 + index) * 6;
        drawContext.beginPath();
        drawContext.strokeStyle = wave.color;
        drawContext.lineWidth = wave.width;
        drawContext.lineCap = "round";
        drawContext.globalAlpha = 0.7;
        for (let x = 0; x <= width; x += 18) {
          const progress = x / width;
          const offset = Math.sin(progress * Math.PI * 3 + time * 0.0014 + index) * wave.amplitude;
          const pointY = y + offset;
          if (x === 0) {
            drawContext.moveTo(x, pointY);
          } else {
            drawContext.lineTo(x, pointY);
          }
        }
        drawContext.stroke();
      });

      drawContext.translate(0, height * 0.73);
      scene.bars.forEach((bar, index) => {
        const amplitude = 0.6 + Math.sin(time * bar.speed + index * 0.55) * 0.3 + Math.cos(time * 0.00035 + index * 0.2) * 0.12;
        const barHeight = bar.baseHeight * amplitude;
        const barWidth = width / scene.bars.length * 0.5;
        const gradient = drawContext.createLinearGradient(0, 0, 0, -barHeight);
        gradient.addColorStop(0, "rgba(255,255,255,0.08)");
        gradient.addColorStop(0.4, bar.color);
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        drawContext.fillStyle = gradient;
        drawContext.fillRect(bar.x - barWidth / 2, 0, barWidth, -barHeight);
      });
      drawContext.translate(0, -(height * 0.73));

      const horizonY = height * 0.68;
      const floorY = height * 0.95;
      const vanishingX = width * 0.5;
      drawContext.strokeStyle = "rgba(72, 193, 255, 0.16)";
      drawContext.lineWidth = 1;
      for (let index = 0; index <= 10; index += 1) {
        const t = index / 10;
        const y = horizonY + (floorY - horizonY) * t;
        drawContext.beginPath();
        for (let lane = 0; lane <= 12; lane += 1) {
          const laneT = lane / 12;
          const x = width * 0.12 + (width * 0.76) * laneT;
          const perspectiveX = vanishingX + (x - vanishingX) * (1 - (y - horizonY) / (floorY - horizonY) * 0.25);
          if (lane === 0) {
            drawContext.moveTo(perspectiveX, y);
          } else {
            drawContext.lineTo(perspectiveX, y);
          }
        }
        drawContext.stroke();
      }

      for (let index = 0; index <= 10; index += 1) {
        const row = index / 10;
        const startX = width * 0.08 + (width * 0.84) * row;
        const endX = vanishingX + (startX - vanishingX) * 0.32;
        drawContext.beginPath();
        drawContext.moveTo(startX, floorY);
        drawContext.lineTo(endX, horizonY);
        drawContext.stroke();
      }

      drawContext.restore();

      const vignette = drawContext.createRadialGradient(width * 0.5, height * 0.28, 60, width * 0.5, height * 0.28, Math.max(width, height) * 0.7);
      vignette.addColorStop(0, "rgba(0,0,0,0)");
      vignette.addColorStop(1, "rgba(2,3,10,0.6)");
      drawContext.fillStyle = vignette;
      drawContext.fillRect(0, 0, width, height);

      rafId = window.requestAnimationFrame(draw);
    }

    function loop() {
      if (prefersReduced) {
        draw(0);
        return;
      }
      rafId = window.requestAnimationFrame(draw);
    }

    function onVisibilityChange() {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        isRunning = true;
        loop();
      }
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (prefersReduced) {
      draw(0);
      return () => {
        isRunning = false;
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    }

    loop();

    return () => {
      isRunning = false;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
