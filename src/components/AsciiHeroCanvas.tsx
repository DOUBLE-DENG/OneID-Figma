"use client";

import { useEffect, useRef } from "react";

// ── 视觉参数 ──────────────────────────────────────────────────────────
const RAMP      = " .,:;~=+|iltox#%@";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const FG        = "#5F646D";
const BG        = "#F7F8FB";
const FONT_SIZE = 12;

// ── 各硬币颜色（0=默认, 1=#BBD3FB 淡蓝, 2=#67DBB3 薄荷绿）────────────
//   8 枚：默认4 + 淡蓝2(位置1,5) + 薄荷2(位置3,7)，均匀穿插
const COIN_FG = [
  "#5F646D", // 0
  "#74A3F7", // 1
  "#5F646D", // 2
  "#2FC691", // 3
  "#5F646D", // 4
  "#74A3F7", // 5
  "#5F646D", // 6
  "#2FC691", // 7
] as const;

// ── 各硬币中心镂空图形（1=圆, 2=正方, 3=三角, 4=六边, 5=4角星, 6=五角星, 7=闪电）────
const COIN_SHAPE = [1, 7, 3, 4, 5, 6, 3, 5] as const;

// ── 星环参数 ──────────────────────────────────────────────────────────
const N_COINS   = 8;     // 硬币数量
const COIN_R    = 91;    // 硬币半径 px
const COIN_T    = 16;    // 硬币厚度 px（可见边缘）
const RING_A    = 312;   // 轨道椭圆半长轴 px
const RING_B    = 94;    // 轨道椭圆半短轴 px
const RING_SPD  = 0.22;  // 公转角速度 rad/s
const CX_FRAC   = 0.74;  // 轨道中心 X（右移 ~200px @ 1440）
const CY_FRAC   = 0.52;  // 轨道中心 Y

// ── 整体逆时针倾斜 30° ──────────────────────────────────────────────
//   在屏幕空间中将椭圆轨道整体旋转 -30°（视觉上逆时针）
const TILT     = -Math.PI / 6;
const TILT_C   = Math.cos(TILT);   //  √3/2 ≈ 0.866
const TILT_S   = Math.sin(TILT);   // -1/2  = -0.5

// ── 各硬币独立翻转参数（绕垂直轴自转翻面）────────────────────────────
const FLIP_SPD = [0.23, 0.17, 0.29, 0.20, 0.26, 0.15, 0.22, 0.19] as const;
const FLIP_PH  = [
  0,
  Math.PI * 0.52,
  Math.PI * 1.08,
  Math.PI * 1.72,
  Math.PI * 0.27,
  Math.PI * 0.91,
  Math.PI * 1.45,
  Math.PI * 1.88,
] as const;

// ── 平行光（左上方）──────────────────────────────────────────────────
const _lx = 0.55, _ly = -0.75;
const _ln = Math.sqrt(_lx * _lx + _ly * _ly);
const LXN = _lx / _ln, LYN = _ly / _ln;

// ── 工具 ──────────────────────────────────────────────────────────────
function hexRgb(h: string): [number, number, number] {
  const m = /^#([0-9a-f]{6})$/i.exec(h);
  if (!m) return [255, 255, 255];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function makeLUT(fg: string, bg: string) {
  const [fr, fg2, fb] = hexRgb(fg);
  const [br, bg2, bb] = hexRgb(bg);
  return Array.from({ length: 256 }, (_, i) => {
    const t = i / 255;
    return `rgb(${((br + (fr - br) * t) | 0)},${
      (bg2 + (fg2 - bg2) * t) | 0},${((bb + (fb - bb) * t) | 0)})`;
  });
}

// ── 组件 ──────────────────────────────────────────────────────────────
export function AsciiHeroCanvas() {
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = divRef.current;
    if (!el) return;

    Object.assign(el.style, {
      background:     BG,
      fontFamily:     'ui-monospace,"SF Mono",Menlo,Consolas,monospace',
      fontSize:       `${FONT_SIZE}px`,
      fontWeight:     "400",
      lineHeight:     "1",
      whiteSpace:     "pre",
      overflow:       "hidden",
      display:        "flex",
      alignItems:     "center",
      justifyContent: "center",
      userSelect:     "none",
    });

    const pre = document.createElement("pre");
    pre.style.cssText =
      "margin:0;font:inherit;color:inherit;background:transparent;white-space:pre;";
    el.innerHTML = "";
    el.appendChild(pre);

    // 测量字符格尺寸
    const probe = document.createElement("span");
    probe.textContent = "M".repeat(40);
    probe.style.cssText =
      "font:inherit;position:absolute;visibility:hidden;white-space:pre;";
    el.appendChild(probe);
    const pb    = probe.getBoundingClientRect();
    const charW = pb.width / 40 || FONT_SIZE * 0.55;
    const charH = pb.height     || FONT_SIZE;
    probe.remove();

    const colorLUTs = COIN_FG.map(fg => makeLUT(fg, BG));
    const rampN    = RAMP.length - 1;

    let timerId: ReturnType<typeof setTimeout> | null = null;
    let stopped = false;
    const startT = performance.now();
    let lastHtml = "";

    // ── 渲染帧 ──────────────────────────────────────────────────────
    function frame() {
      if (stopped) return;

      const t    = (performance.now() - startT) / 1000;
      const rect = el!.getBoundingClientRect();
      const W    = rect.width  || 900;
      const H    = rect.height || 350;
      const cols = Math.max(8, Math.floor(W / charW));
      const rows = Math.max(4, Math.floor(H / charH));

      const ocx = W * CX_FRAC;
      const ocy = H * CY_FRAC;

      // 计算各硬币：轨道位置（含 30° 整体倾斜） + 独立翻转角 + 旋转轴方向
      // 按深度远→近排序，近处硬币渲染时覆盖远处
      const coins = Array.from({ length: N_COINS }, (_, i) => {
        const phase     = (i / N_COINS) * Math.PI * 2 + t * RING_SPD;
        const flipAngle = t * FLIP_SPD[i] + FLIP_PH[i];

        // 原始椭圆坐标
        const rx = RING_A * Math.cos(phase);
        const ry = RING_B * Math.sin(phase);

        // 应用整体 30° 逆时针倾斜（屏幕空间旋转）
        const cx = ocx + rx * TILT_C - ry * TILT_S;
        const cy = ocy + rx * TILT_S + ry * TILT_C;

        // 旋转轴方向：从硬币指向轨道中心
        const rdx  = ocx - cx;
        const rdy  = ocy - cy;
        const rLen = Math.sqrt(rdx * rdx + rdy * rdy) || 1;

        return {
          x:        cx,
          y:        cy,
          depth:    Math.sin(phase),
          cosFlip:  Math.cos(flipAngle),
          sinFlipA: Math.abs(Math.sin(flipAngle)),
          ax:       rdx / rLen,   // 旋转轴方向 x（指向轨道中心）
          ay:       rdy / rLen,   // 旋转轴方向 y
          lutIdx:    i,            // 颜色 LUT 索引
          shapeIdx:  COIN_SHAPE[i], // 中心镂空图形
        };
      }).sort((a, b) => a.depth - b.depth);  // 远→近

      const parts: string[] = [];

      for (let row = 0; row < rows; row++) {
        const py = row * charH + charH * 0.5;
        let runColor = "";
        let seg      = "";

        for (let col = 0; col < cols; col++) {
          const px = col * charW + charW * 0.5;

          let lumOut   = 0;
          let winLutIdx = 0;

          for (const coin of coins) {
            const dx = px - coin.x;
            const dy = py - coin.y;

            // ── 几何参数 ────────────────────────────────────────────
            const absCF  = Math.abs(coin.cosFlip);
            const edgeW  = COIN_T * coin.sinFlipA;    // 可见边缘宽度

            // 快速剔除（bbox）
            if (Math.abs(dy) >= COIN_R) continue;
            if (Math.abs(dx) >= COIN_R + edgeW + 2) continue;

            // 分解到旋转轴坐标系
            // dAlong：沿旋转轴方向（不被压缩）
            // dPerp ：垂直旋转轴方向（被 cosFlip 压缩）
            const dAlong =  dx * coin.ax + dy * coin.ay;
            const dPerp  = -dx * coin.ay + dy * coin.ax;

            if (Math.abs(dAlong) >= COIN_R) continue;

            // ── 圆角矩形边界（超椭圆 n=4，Apple squircle 风格）──────
            const dAN4    = (dAlong / COIN_R) ** 4;
            const innerA  = 1 - dAN4;
            if (innerA <= 0) continue;
            const rAtAlong  = COIN_R * Math.pow(innerA, 0.25);
            const faceEdge  = rAtAlong * absCF;
            const outerEdge = faceEdge + edgeW;
            const absDPerp  = Math.abs(dPerp);

            let lum = 0;

            if (absDPerp < faceEdge && absCF > 0.08) {
              // ── 硬币正面 ────────────────────────────────────────
              const dPerpF = dPerp / Math.max(absCF, 0.08);  // 展开到正面坐标系

              // ── 中心镂空图形检测 ──────────────────────────────────
              const sx = dPerpF, sy = dAlong, IR = COIN_R * 0.40;
              const sd2 = sx * sx + sy * sy;
              let inShape = false;
              const si = coin.shapeIdx as number;
              if (si === 1) {
                // 圆
                inShape = sd2 < IR * IR;
              } else if (si === 2) {
                // 正方形（缩小）
                const s = IR * 0.52;
                inShape = Math.abs(sx) < s && Math.abs(sy) < s;
              } else if (si === 3) {
                // 正三角形（顶点朝 sy+ 方向，稍微放大）
                const TR = IR * 1.2;
                inShape = sy >= -TR * 0.5 &&
                          sy + Math.sqrt(3) * Math.abs(sx) <= TR;
              } else if (si === 4) {
                // 正六边形（稍微缩小）
                const HR = IR * 1.15;
                const asy = Math.abs(sy);
                inShape = asy <= HR * 0.866 &&
                          Math.abs(sx * 0.866 + sy * 0.5) <= HR * 0.866 &&
                          Math.abs(sx * 0.866 - sy * 0.5) <= HR * 0.866;
              } else if (si === 5) {
                // 4角星（星芒形 / 星形线，放大）
                const IR5 = IR * 1.35;
                const ax2 = Math.abs(sx) / IR5, ay2 = Math.abs(sy) / IR5;
                inShape = Math.pow(ax2, 0.667) + Math.pow(ay2, 0.667) <= 1;
              } else if (si === 6) {
                // 五角星（放大）
                const ang  = Math.atan2(sy, sx) - Math.PI * 0.5;
                const dist = Math.sqrt(sd2);
                const r5   = IR * 1.35 * (0.38 + 0.62 * (Math.cos(ang * 5 - Math.PI) + 1) * 0.5);
                inShape = dist < r5;
              } else if (si === 7) {
                // ⚡ 闪电：上半段右→左下，下半段是其竖向镜像（左→右下）
                // 8顶点，射线投射
                const R = IR * 0.80;  // 笔画宽度
                const H = IR * 1.10;  // 半高
                const e = IR * 0.22;  // 中段缺口半高
                const bX = [ R,  0, -R,  0,  0,  R,  0, -R];
                const bY = [-H, -H, -e, -e, +e, +e,  H,  H];
                let c = false;
                for (let ii = 0, jj = 7; ii < 8; jj = ii++) {
                  const xi = bX[ii], yi = bY[ii], xj = bX[jj], yj = bY[jj];
                  if (((yi > sy) !== (yj > sy)) && sx < (xj-xi)*(sy-yi)/(yj-yi)+xi) c = !c;
                }
                inShape = c;
              }

              if (!inShape) {
                // ── 正面着色 ─────────────────────────────────────
                const distF  = Math.sqrt(dPerpF * dPerpF + dAlong * dAlong);
                // 用超椭圆参数做 nt（0=中心，1=边界），避免角部越界
                const nt     = Math.pow(
                  Math.pow(Math.abs(dPerpF) / COIN_R, 4) + Math.pow(Math.abs(dAlong) / COIN_R, 4),
                  0.25
                );

                // 基础 + 正/背面平滑过渡（避免硬跳变）
                lum = 0.50 + coin.cosFlip * 0.05;

                // 正面法线：先在面坐标系算，再旋转回屏幕空间
                const nPerpF  = distF > 0.5 ? dPerpF / distF : 0;
                const nAlongF = distF > 0.5 ? dAlong  / distF : 0;
                const nx = nPerpF * (-coin.ay) + nAlongF * coin.ax;
                const ny = nPerpF *   coin.ax  + nAlongF * coin.ay;
                const diff = -(nx * LXN + ny * LYN);
                lum += diff * 0.22;

                // 镜面高光（随 cosFlip 平滑开关，正面朝向光时才出现）
                const specMask = Math.max(0, coin.cosFlip);
                lum += Math.pow(Math.max(0, diff), 5) * 0.14 * specMask;

                // 边缘暗环（硬币轮廓感）
                if (nt > 0.80) {
                  lum *= 1 - ((nt - 0.80) / 0.20) * 0.62;
                }
              }
              // inShape → lum 保持 0 → 覆盖远处硬币，渲染为留白
            } else if (absDPerp < outerEdge) {
              // ── 硬币侧面（厚度）────────────────────────────────
              const edgeT = edgeW > 0.5 ? (absDPerp - faceEdge) / edgeW : 0.5;

              // 侧面比正面暗，内侧稍亮（受面反光）
              lum = 0.30 - edgeT * 0.14;

              // 顶部侧面受光略亮
              lum += Math.max(0, -dy / COIN_R) * 0.07;

            } else {
              continue;
            }

            // 深度明暗（后方硬币稍暗）
            lum *= 0.68 + 0.32 * ((coin.depth + 1) * 0.5);

            // 近处覆盖远处
            lumOut    = lum < 0 ? 0 : lum > 1 ? 1 : lum;
            winLutIdx = coin.lutIdx;
          }

          const ch    = RAMP[Math.min(rampN, (lumOut * rampN + 0.001) | 0)];
          const color = colorLUTs[winLutIdx][(lumOut * 255) | 0];

          if (color === runColor) {
            seg += ch;
          } else {
            if (seg) parts.push(`<span style="color:${runColor}">${seg}</span>`);
            runColor = color;
            seg = ch;
          }
        }
        if (seg) parts.push(`<span style="color:${runColor}">${seg}</span>`);
        parts.push("\n");
      }

      const html = parts.join("");
      if (html !== lastHtml) { pre.innerHTML = html; lastHtml = html; }

      timerId = setTimeout(frame, 33);
    }

    timerId = setTimeout(frame, 0);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && stopped) {
            stopped = false;
            timerId = setTimeout(frame, 0);
          } else if (!entry.isIntersecting && !stopped) {
            stopped = true;
            if (timerId) clearTimeout(timerId);
          }
        },
        { threshold: 0.01 }
      );
      io.observe(el);
    }

    return () => {
      stopped = true;
      if (timerId) clearTimeout(timerId);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={divRef}
      className="absolute inset-x-0 -top-[168px] pointer-events-none"
      aria-hidden
      style={{
        transform: "translateX(-80px)",
        contain: "layout",
        bottom: "-180px",
        zIndex: -1,
        maskImage: "linear-gradient(to right, transparent 0%, black 38%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 38%)",
      }}
    />
  );
}
