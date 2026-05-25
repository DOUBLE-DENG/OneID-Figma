"use client";

import { useEffect, useRef, useCallback } from "react";

// ── 视觉参数 ────────────────────────────────────────────────────────
const CELL = 64;                        // 格子尺寸 px
const DASH: [number, number] = [3, 8]; // 虚线 dash / gap
const R = 0, G = 102, B = 204;         // 主色 #0066cc（项目 action-blue）
const LINE_OPACITY = 0.08;             // 格线透明度（极淡）
const GLOW_COUNT = 10;                 // 固定脉冲点数量
const H_DOTS = 7;                      // 水平游走点
const V_DOTS = 4;                      // 垂直游走点

// ── 类型 ─────────────────────────────────────────────────────────────
interface MovingDot {
  axis: "h" | "v";
  line: number;      // 行索引（h）或列索引（v）
  from: number;      // 起点格坐标
  to: number;        // 终点格坐标
  progress: number;  // 0→1 动画进度
  speed: number;
  opacity: number;
  size: number;
}

interface GlowDot {
  col: number;
  row: number;
  phase: number;
  phaseSpeed: number;
  baseOpacity: number;
  baseSize: number;
}

// ── 工具函数 ──────────────────────────────────────────────────────────
function rnd(min: number, max: number) {
  return min + Math.random() * (max - min);
}
function rndInt(min: number, max: number) {
  return Math.floor(rnd(min, max));
}

function spawnDot(axis: "h" | "v", cols: number, rows: number): MovingDot {
  if (axis === "h") {
    const from = rndInt(0, Math.max(1, cols - 2));
    const span = rndInt(1, 4);
    return {
      axis,
      line: rndInt(0, rows + 1),
      from,
      to: Math.min(from + span, cols),
      progress: Math.random(),
      speed: rnd(0.005, 0.012),
      opacity: rnd(0.45, 0.9),
      size: rnd(2, 3.5),
    };
  } else {
    const from = rndInt(0, Math.max(1, rows - 2));
    const span = rndInt(1, 3);
    return {
      axis,
      line: rndInt(0, cols + 1),
      from,
      to: Math.min(from + span, rows),
      progress: Math.random(),
      speed: rnd(0.005, 0.01),
      opacity: rnd(0.35, 0.75),
      size: rnd(2, 3),
    };
  }
}

// ── 组件 ──────────────────────────────────────────────────────────────
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 全部可变状态放 ref，避免 React 重渲染
  const s = useRef({
    raf: 0,
    dots: [] as MovingDot[],
    glows: [] as GlowDot[],
    cols: 0,
    rows: 0,
    w: 0,
    h: 0,
    dpr: 1,
  });

  const initGrid = useCallback((cols: number, rows: number) => {
    // 游走点
    const dots: MovingDot[] = [
      ...Array.from({ length: H_DOTS }, () => spawnDot("h", cols, rows)),
      ...Array.from({ length: V_DOTS }, () => spawnDot("v", cols, rows)),
    ];

    // 固定脉冲点（交叉位置随机）
    const used = new Set<string>();
    const glows: GlowDot[] = [];
    let tries = 0;
    while (glows.length < GLOW_COUNT && tries++ < 200) {
      const col = rndInt(1, cols);
      const row = rndInt(1, rows);
      const key = `${col},${row}`;
      if (used.has(key)) continue;
      used.add(key);
      glows.push({
        col,
        row,
        phase: rnd(0, Math.PI * 2),
        phaseSpeed: rnd(0.018, 0.038),
        baseOpacity: rnd(0.15, 0.38),
        baseSize: rnd(2, 3.5),
      });
    }

    Object.assign(s.current, { dots, glows, cols, rows });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    s.current.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // ── Resize ─────────────────────────────────────────────────────
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      s.current.w = rect.width;
      s.current.h = rect.height;
      canvas.width = rect.width * s.current.dpr;
      canvas.height = rect.height * s.current.dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      s.current.cols = Math.ceil(rect.width / CELL);
      s.current.rows = Math.ceil(rect.height / CELL);
      initGrid(s.current.cols, s.current.rows);
    };

    resize();

    // ── 渲染循环 ────────────────────────────────────────────────────
    const draw = () => {
      const { w, h, dpr, dots, glows, cols, rows } = s.current;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // 1. 虚线网格
      ctx.save();
      ctx.setLineDash(DASH);
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = `rgba(${R},${G},${B},${LINE_OPACITY})`;

      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * CELL);
        ctx.lineTo(w, r * CELL);
        ctx.stroke();
      }
      for (let c = 0; c <= cols; c++) {
        ctx.beginPath();
        ctx.moveTo(c * CELL, 0);
        ctx.lineTo(c * CELL, h);
        ctx.stroke();
      }
      ctx.restore();

      // 2. 固定脉冲点（交叉节点发光）
      for (const gd of glows) {
        gd.phase += gd.phaseSpeed;
        const pulse = 0.6 + 0.4 * Math.sin(gd.phase);
        const op = gd.baseOpacity * pulse;
        const sz = gd.baseSize * (0.85 + 0.15 * pulse);
        const x = gd.col * CELL;
        const y = gd.row * CELL;

        // 外层光晕
        const grd = ctx.createRadialGradient(x, y, 0, x, y, sz * 6);
        grd.addColorStop(0, `rgba(${R},${G},${B},${op * 0.45})`);
        grd.addColorStop(1, `rgba(${R},${G},${B},0)`);
        ctx.beginPath();
        ctx.arc(x, y, sz * 6, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // 实心核心
        ctx.beginPath();
        ctx.arc(x, y, sz, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${R},${G},${B},${Math.min(op * 1.6, 0.95)})`;
        ctx.fill();
      }

      // 3. 游走点（沿格线移动）
      for (const dot of dots) {
        dot.progress += dot.speed;

        if (dot.progress >= 1) {
          // 抵达终点，重新随机生成
          const fresh = spawnDot(dot.axis, cols, rows);
          Object.assign(dot, { ...fresh, progress: 0 });
          continue;
        }

        const t = dot.progress;
        let x: number, y: number;
        if (dot.axis === "h") {
          x = (dot.from + t * (dot.to - dot.from)) * CELL;
          y = dot.line * CELL;
        } else {
          x = dot.line * CELL;
          y = (dot.from + t * (dot.to - dot.from)) * CELL;
        }

        // 光晕
        const halo = ctx.createRadialGradient(x, y, 0, x, y, dot.size * 5);
        halo.addColorStop(0, `rgba(${R},${G},${B},${dot.opacity * 0.28})`);
        halo.addColorStop(1, `rgba(${R},${G},${B},0)`);
        ctx.beginPath();
        ctx.arc(x, y, dot.size * 5, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();

        // 核心点
        ctx.beginPath();
        ctx.arc(x, y, dot.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${R},${G},${B},${dot.opacity})`;
        ctx.fill();
      }

      s.current.raf = requestAnimationFrame(draw);
    };

    s.current.raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    return () => {
      cancelAnimationFrame(s.current.raf);
      ro.disconnect();
    };
  }, [initGrid]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden
    />
  );
}
