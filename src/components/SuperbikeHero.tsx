"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Asset constants
const LOCAL_SHEET_URL = "/superbike-sheet.png";
const PNG_FALLBACK =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261122_131809_0c1477f1-f13a-4b07-84e4-6ad1f33c15c5.png";

export interface BikeSlide {
  name: string;
  color: string;
  rgb: [number, number, number];
  bounds: { left: number; top: number; right: number; bottom: number };
}

export const SLIDES: BikeSlide[] = [
  {
    name: "Magenta satin",
    color: "#782956",
    rgb: [0x78, 0x29, 0x56],
    bounds: { left: 92, top: 122, right: 1749, bottom: 992 },
  },
  {
    name: "Deep sapphire",
    color: "#033878",
    rgb: [0x03, 0x38, 0x78],
    bounds: { left: 1972, top: 121, right: 3636, bottom: 996 },
  },
  {
    name: "Cocoa copper",
    color: "#593429",
    rgb: [0x59, 0x34, 0x29],
    bounds: { left: 91, top: 1113, right: 1748, bottom: 1992 },
  },
  {
    name: "Violet pearl",
    color: "#5b44a7",
    rgb: [0x5b, 0x44, 0xa7],
    bounds: { left: 1970, top: 1111, right: 3636, bottom: 1991 },
  },
];

// 12-stop Gradient stops definition
const GRADIENT_STOPS = [
  { row: 0, amount: -0.34 },
  { row: 70, amount: -0.26 },
  { row: 120, amount: -0.2 },
  { row: 200, amount: -0.08 },
  { row: 248, amount: 0 },
  { row: 300, amount: 0.08 },
  { row: 380, amount: 0.21 },
  { row: 450, amount: 0.36 },
  { row: 530, amount: 0.53 },
  { row: 610, amount: 0.66 },
  { row: 700, amount: 0.755 },
  { row: 810, amount: 0.82 },
];

// Cubic-bezier(0.51, 0, 0, 0.98) solver
function solveCubicBezier(p1x: number, p1y: number, p2x: number, p2y: number) {
  function sampleCurveX(t: number) {
    return ((1 - 3 * p2x + 3 * p1x) * t + (3 * p2x - 6 * p1x)) * t * t + 3 * p1x * t;
  }
  function sampleCurveY(t: number) {
    return ((1 - 3 * p2y + 3 * p1y) * t + (3 * p2y - 6 * p1y)) * t * t + 3 * p1y * t;
  }
  function solveCurveX(x: number) {
    let t0 = 0;
    let t1 = 1;
    let t2 = x;
    for (let i = 0; i < 24; i++) {
      const x2 = sampleCurveX(t2);
      if (Math.abs(x2 - x) < 1e-5) return t2;
      if (x > x2) t0 = t2;
      else t1 = t2;
      t2 = (t1 + t0) * 0.5;
    }
    return t2;
  }
  return function ease(x: number) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    return sampleCurveY(solveCurveX(x));
  };
}

const easeCurve = solveCubicBezier(0.51, 0, 0, 0.98);

function solveInverseBezier(easeFn: (t: number) => number) {
  return function inverseEase(y: number) {
    if (y <= 0) return 0;
    if (y >= 1) return 1;
    let low = 0;
    let high = 1;
    let mid = y;
    for (let i = 0; i < 24; i++) {
      const val = easeFn(mid);
      if (Math.abs(val - y) < 1e-5) return mid;
      if (val < y) low = mid;
      else high = mid;
      mid = (low + high) * 0.5;
    }
    return mid;
  };
}

const inverseEaseCurve = solveInverseBezier(easeCurve);

export default function SuperbikeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const wordH1Ref = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const liveRegionRef = useRef<HTMLParagraphElement>(null);

  const [activeTier, setActiveTier] = useState<"wide" | "short" | "tall">("wide");
  const [tierClasses, setTierClasses] = useState<string>("");
  const [uVar, setUVar] = useState<number>(1);
  const [isPending, setIsPending] = useState<boolean>(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  // Position & carousel states in refs for 60fps loop
  const posRef = useRef<number>(0);
  const animRef = useRef<{
    active: boolean;
    startTime: number;
    duration: number;
    from: number;
    to: number;
  }>({
    active: false,
    startTime: 0,
    duration: 1400,
    from: 0,
    to: 0,
  });

  const queuedMoveRef = useRef<number | null>(null);
  const autoPlayTimerRef = useRef<NodeJS.Timeout | null>(null);
  const dragTrailRef = useRef<{ t: number; x: number }[]>([]);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number; startPos: number; active: boolean }>({
    x: 0,
    y: 0,
    startPos: 0,
    active: false,
  });

  // Layout geometries
  const geomRef = useRef({
    W: 1440,
    H: 810,
    u: 1,
    tier: "wide",
    wordBox: { x: 22.5, top: 159, width: 1357, capHeight: 198.5 },
    centreBike: { x: 710, y: 427, width: 762, ground: 628 },
    step: 776,
    arrowLeft: { x: 229, y: 433, d: 36 },
    arrowRight: { x: 1197.5, y: 433, d: 36 },
  });

  // Texture canvases & WebGL
  const bikeCanvasesRef = useRef<HTMLCanvasElement[]>([]);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const texturesRef = useRef<WebGLTexture[]>([]);
  const shaderProgramRef = useRef<WebGLProgram | null>(null);
  const vertBufferRef = useRef<WebGLBuffer | null>(null);

  // Clean tank marks & create textures
  const processBikeCanvases = useCallback((img: HTMLImageElement) => {
    const scale = img.naturalWidth / 3840;
    const bikeCanvases: HTMLCanvasElement[] = [];

    SLIDES.forEach((slide) => {
      const b = slide.bounds;
      const sx = b.left * scale;
      const sy = b.top * scale;
      const sw = (b.right - b.left) * scale;
      const sh = (b.bottom - b.top) * scale;

      const rawC = document.createElement("canvas");
      rawC.width = sw;
      rawC.height = sh;
      const ctx = rawC.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

      // Solidify body alpha
      try {
        const imgData = ctx.getImageData(0, 0, sw, sh);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          const a = data[i + 3];
          if (a < 8) {
            data[i + 3] = 0;
          } else {
            data[i + 3] = Math.min(255, Math.floor(((a - 6) * 255) / 236));
          }
        }
        ctx.putImageData(imgData, 0, 0);
      } catch {
        // Fallback if cross-origin tainted
      }

      // Compose 2048x1024 texture with soft shadows
      const comp = document.createElement("canvas");
      comp.width = 2048;
      comp.height = 1024;
      const cCtx = comp.getContext("2d");
      if (!cCtx) return;

      const bikeW = 1780;
      const bikeH = (sh / sw) * bikeW;
      const bikeLeft = 134;
      const groundY = 960;
      const bikeTop = groundY - bikeH;

      // 4 soft elliptical shadows
      const shadows = [
        { cx: 1024, cy: 954, rx: 1010, ry: 58, a: 0.3 },
        { cx: 1024, cy: 956, rx: 720, ry: 34, a: 0.26 },
        { cx: bikeLeft + 0.158 * bikeW, cy: 957, rx: 300, ry: 26, a: 0.85 },
        { cx: bikeLeft + 0.843 * bikeW, cy: 957, rx: 300, ry: 26, a: 0.85 },
      ];

      shadows.forEach(({ cx, cy, rx, ry, a }) => {
        cCtx.save();
        cCtx.translate(cx, cy);
        cCtx.scale(rx, ry);
        const grad = cCtx.createRadialGradient(0, 0, 0, 0, 0, 1);
        grad.addColorStop(0, `rgba(10, 7, 10, ${a})`);
        grad.addColorStop(0.45, `rgba(10, 7, 10, ${a * 0.55})`);
        grad.addColorStop(1, "rgba(10, 7, 10, 0)");
        cCtx.fillStyle = grad;
        cCtx.beginPath();
        cCtx.arc(0, 0, 1, 0, Math.PI * 2);
        cCtx.fill();
        cCtx.restore();
      });

      // Draw high-quality bike image
      cCtx.imageSmoothingEnabled = true;
      cCtx.imageSmoothingQuality = "high";
      cCtx.drawImage(rawC, 0, 0, sw, sh, bikeLeft, bikeTop, bikeW, bikeH);

      bikeCanvases.push(comp);
    });

    bikeCanvasesRef.current = bikeCanvases;
    return bikeCanvases;
  }, []);

  // WebGL initialization
  const initWebGL = useCallback((canvases: HTMLCanvasElement[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const gl = canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
      });

      if (!gl) return;
      glRef.current = gl;

      const vsSource = `
        attribute vec2 a_pos;
        attribute vec2 a_uv;
        uniform vec2 u_resolution;
        varying vec2 v_uv;
        void main() {
          vec2 zeroToOne = a_pos / u_resolution;
          vec2 clipSpace = zeroToOne * 2.0 - 1.0;
          gl_Position = vec4(clipSpace.x, -clipSpace.y, 0.0, 1.0);
          v_uv = a_uv;
        }
      `;

      const fsSource = `
        precision mediump float;
        uniform sampler2D u_image;
        uniform float u_sigma;
        uniform vec2 u_texSize;
        varying vec2 v_uv;

        void main() {
          if (u_sigma <= 0.06) {
            gl_FragColor = texture2D(u_image, v_uv);
            return;
          }

          vec4 col = vec4(0.0);
          float totalWeight = 0.0;
          vec2 radius = (2.0 * u_sigma) / u_texSize;

          for (int i = 0; i < 28; i++) {
            float f = float(i) + 0.5;
            float r = sqrt(f / 28.0);
            float angle = f * 2.399963;
            float weight = exp(-2.0 * r * r);
            vec2 offset = vec2(cos(angle), sin(angle)) * r * radius;
            col += texture2D(u_image, v_uv + offset) * weight;
            totalWeight += weight;
          }

          gl_FragColor = col / totalWeight;
        }
      `;

      function createShader(gl: WebGLRenderingContext, type: number, src: string) {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        return shader;
      }

      const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
      const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
      if (!vs || !fs) return;

      const program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      shaderProgramRef.current = program;

      // Load textures
      const textures: WebGLTexture[] = [];
      canvases.forEach((compCanvas) => {
        const tex = gl.createTexture();
        if (!tex) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          compCanvas
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.generateMipmap(gl.TEXTURE_2D);
        textures.push(tex);
      });
      texturesRef.current = textures;

      vertBufferRef.current = gl.createBuffer();
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    } catch {
      // Use Canvas 2D fallback
    }
  }, []);

  // Compute Layout Geometries
  const computeGeometry = useCallback(() => {
    if (!containerRef.current) return;
    const hero = containerRef.current;
    const W = hero.clientWidth || window.innerWidth;
    const H = hero.clientHeight || window.innerHeight;

    const aspect = W / H;
    let tier: "wide" | "short" | "tall" = "wide";
    if (aspect < 1.2) tier = "tall";
    else if (aspect >= 1.2 && (H <= 500 || W < 900)) tier = "short";

    setActiveTier(tier);

    let classes = "";
    if ((tier === "tall" && W >= 560) || (tier === "short" && W < 840)) {
      classes += " cols-3";
    }
    if (tier === "tall" && W < 360) {
      classes += " narrow";
    }
    if (tier === "tall" && W >= 560 && H >= 720) {
      classes += " roomy";
    }
    if (tier === "tall" && W >= 580 && H >= 900) {
      classes += " tablet";
    }
    setTierClasses(classes);

    const isTablet = tier === "tall" && W >= 580 && H >= 900;
    const u = tier === "wide" ? Math.min(W / 1440, H / 810) : 1;
    setUVar(u);

    const panelTop = panelRef.current ? panelRef.current.offsetTop : H - 120;

    let wordX = 0;
    let wordTop = 0;
    let wordW = 1357;
    let wordCapH = 198.5;

    let centreBikeX = W / 2;
    let centreBikeY = 427;
    let bikeWidth = 762;
    let groundLine = 628;
    let step = 776;
    let arrowLeft = { x: 229, y: 433, d: 36 };
    let arrowRight = { x: 1197.5, y: 433, d: 36 };

    if (tier === "wide") {
      const ox = W / 2 - 720 * u;
      let oy = (H - 810 * u) * 0.5;
      const room = panelTop - 8 - (oy + 628 * u);
      if (room < 0) oy += room;

      wordX = ox + 22.5 * u;
      wordTop = oy + 159 * u;
      wordW = 1357 * u;
      wordCapH = 198.5 * u;

      centreBikeX = ox + 710 * u;
      centreBikeY = oy + 427 * u;
      bikeWidth = 762 * u;
      groundLine = oy + 628 * u;
      step = 776 * u;

      const d = Math.max(28, 36 * u);
      arrowLeft = { x: ox + 229 * u, y: oy + 433 * u, d };
      arrowRight = { x: ox + 1197.5 * u, y: oy + 433 * u, d };
    } else if (tier === "short") {
      const navBottom = 46;
      const band = panelTop - 46;
      const shortU = Math.min(W / 1440, (band - 10) / 478);
      const ox = W / 2 - 720 * shortU;
      const oy = 46 + (band - 478 * shortU) * 0.5 - 150 * shortU;

      wordX = ox + 22.5 * shortU;
      wordTop = oy + 159 * shortU;
      wordW = 1357 * shortU;
      wordCapH = 198.5 * shortU;

      centreBikeX = ox + 710 * shortU;
      centreBikeY = oy + 427 * shortU;
      bikeWidth = 762 * shortU;
      groundLine = oy + 628 * shortU;
      step = 776 * shortU;

      const d = Math.max(28, 36 * shortU);
      arrowLeft = { x: ox + 229 * shortU, y: oy + 433 * shortU, d };
      arrowRight = { x: ox + 1197.5 * shortU, y: oy + 433 * shortU, d };
    } else {
      // Tall tier
      const navBottom = isTablet ? 84 : 58;
      const band = panelTop - navBottom;
      const wordK = (W - 14) / 1357;
      const bikeW = 0.92 * W;
      const overlap = 0.34 * 198.5 * wordK;
      const bikeH = 0.527 * bikeW;
      const d = isTablet ? 54 : H >= 720 ? 44 : 38;
      const gap = 12 + d;
      const k = Math.min(1, (band - 16 - gap) / (overlap + bikeH));
      const top = navBottom + (band - (overlap + bikeH) * k - gap) * 0.5;

      wordW = 1357 * wordK * k;
      wordX = (W - wordW) / 2;
      wordCapH = 198.5 * wordK * k;
      // Lift the YAMAHA word slightly higher in mobile/tall responsive viewports
      wordTop = Math.max(navBottom + 6, top - wordCapH * 0.45);

      bikeWidth = bikeW * k;
      centreBikeX = W / 2;
      centreBikeY = top + overlap * k + (bikeH * k) / 2;
      groundLine = top + (overlap + bikeH) * k;
      step = W / 2 - 0.022 * W + (bikeW * k * 0.596774) / 2;

      arrowLeft = { x: W / 2 - 0.85 * d, y: groundLine + 12 + d / 2, d };
      arrowRight = { x: W / 2 + 0.85 * d, y: groundLine + 12 + d / 2, d };
    }

    geomRef.current = {
      W,
      H,
      u,
      tier,
      wordBox: { x: wordX, top: wordTop, width: wordW, capHeight: wordCapH },
      centreBike: { x: centreBikeX, y: centreBikeY, width: bikeWidth, ground: groundLine },
      step,
      arrowLeft,
      arrowRight,
    };

    // Update canvas dimensions
    if (canvasRef.current) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasRef.current.width = Math.round(W * dpr);
      canvasRef.current.height = Math.round(H * dpr);
      if (glRef.current) {
        glRef.current.viewport(0, 0, Math.round(W * dpr), Math.round(H * dpr));
      }
    }
  }, []);

  // Keep hero background pure white to match the whole website
  const updateBackground = useCallback((_pos: number) => {
    if (!containerRef.current) return;
    containerRef.current.style.background = "#ffffff";
  }, []);

  // WebGL & Canvas Render Loop
  const renderFrame = useCallback(() => {
    const { W, H, step, centreBike } = geomRef.current;
    const pos = posRef.current;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const reach = Math.ceil((W / 2 + 0.4 * centreBike.width) / step) + 1;
    const baseI = Math.round(pos);

    // Collect visible quads sorted by distance from centre descending
    const items: {
      index: number;
      dist: number;
      slideIdx: number;
      scale: number;
      cx: number;
      q: number;
      sigma: number;
      quad: { x0: number; y0: number; x1: number; y1: number };
    }[] = [];

    for (let di = -reach; di <= reach; di++) {
      const i = baseI + di;
      const o = i - pos;
      const t = Math.min(1, Math.abs(o));
      const s = 1 + (0.596774 - 1) * t;
      const cx = centreBike.x + o * step;
      const q = (centreBike.width * s) / 1780;
      const sigma = 4.5 * (centreBike.width / 762) * t;

      const left = cx - 1024 * q;
      const top = centreBike.y - 490.5 * q;
      const w = 2048 * q;
      const h = 1024 * q;

      if (left + w < -20 || left > W + 20) continue;

      const slideIdx = ((i % 4) + 4) % 4;
      items.push({
        index: i,
        dist: Math.abs(o),
        slideIdx,
        scale: s,
        cx,
        q,
        sigma,
        quad: { x0: left, y0: top, x1: left + w, y1: top + h },
      });
    }

    items.sort((a, b) => b.dist - a.dist);

    const gl = glRef.current;
    const prog = shaderProgramRef.current;
    const textures = texturesRef.current;
    const vertBuffer = vertBufferRef.current;

    // 1. Try WebGL Rendering
    if (gl && prog && textures.length >= 4 && vertBuffer) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);

      const uResLoc = gl.getUniformLocation(prog, "u_resolution");
      gl.uniform2f(uResLoc, W * dpr, H * dpr);

      const uSigmaLoc = gl.getUniformLocation(prog, "u_sigma");
      const uTexSizeLoc = gl.getUniformLocation(prog, "u_texSize");
      gl.uniform2f(uTexSizeLoc, 2048, 1024);

      const aPosLoc = gl.getAttribLocation(prog, "a_pos");
      const aUvLoc = gl.getAttribLocation(prog, "a_uv");

      items.forEach((item) => {
        let { x0, y0, x1, y1 } = item.quad;
        let uv0x = 0;
        let uv0y = 0;
        let uv1x = 1;
        let uv1y = 1;

        if (item.sigma > 0.06) {
          const grow = 2.2 * item.sigma;
          const growUvX = grow / (2048 * item.q);
          const growUvY = grow / (1024 * item.q);

          x0 -= grow;
          y0 -= grow;
          x1 += grow;
          y1 += grow;

          uv0x -= growUvX;
          uv0y -= growUvY;
          uv1x += growUvX;
          uv1y += growUvY;
        }

        const px0 = x0 * dpr;
        const py0 = y0 * dpr;
        const px1 = x1 * dpr;
        const py1 = y1 * dpr;

        const vertData = new Float32Array([
          px0, py0, uv0x, uv0y,
          px1, py0, uv1x, uv0y,
          px0, py1, uv0x, uv1y,
          px0, py1, uv0x, uv1y,
          px1, py0, uv1x, uv0y,
          px1, py1, uv1x, uv1y,
        ]);

        gl.bindBuffer(gl.ARRAY_BUFFER, vertBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertData, gl.DYNAMIC_DRAW);

        gl.enableVertexAttribArray(aPosLoc);
        gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 16, 0);

        gl.enableVertexAttribArray(aUvLoc);
        gl.vertexAttribPointer(aUvLoc, 2, gl.FLOAT, false, 16, 8);

        gl.uniform1f(uSigmaLoc, item.sigma);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[item.slideIdx]);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      });
    } else if (canvasRef.current && bikeCanvasesRef.current.length >= 4) {
      // 2. 2D Canvas Fallback
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, W * dpr, H * dpr);
        ctx.save();
        ctx.scale(dpr, dpr);

        items.forEach((item) => {
          const { x0, y0, x1, y1 } = item.quad;
          const w = x1 - x0;
          const h = y1 - y0;
          ctx.save();
          if (item.sigma > 0.1) {
            ctx.filter = `blur(${item.sigma.toFixed(1)}px)`;
          }
          ctx.drawImage(bikeCanvasesRef.current[item.slideIdx], x0, y0, w, h);
          ctx.restore();
        });

        ctx.restore();
      }
    }

    updateBackground(pos);
  }, [updateBackground]);

  // Animation controller
  const startTransition = useCallback(
    (toPos: number, fromPosOverride?: number, customTime?: number) => {
      const from = fromPosOverride !== undefined ? fromPosOverride : posRef.current;
      animRef.current = {
        active: true,
        startTime: customTime !== undefined ? customTime : performance.now(),
        duration: 1400,
        from,
        to: toPos,
      };
    },
    []
  );

  // Autoplay schedule
  const scheduleAutoplay = useCallback(() => {
    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    autoPlayTimerRef.current = setTimeout(() => {
      const current = Math.round(posRef.current);
      startTransition(current + 1);
    }, 2000);
  }, [startTransition]);

  // Main tick animation loop
  useEffect(() => {
    let reqId: number;
    function tick(now: number) {
      if (animRef.current.active) {
        const { startTime, duration, from, to } = animRef.current;
        const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
        const eased = easeCurve(progress);
        posRef.current = from + (to - from) * eased;

        if (progress >= 1) {
          posRef.current = to;
          animRef.current.active = false;
          const nearest = Math.round(to);
          const slideIdx = ((nearest % 4) + 4) % 4;
          setActiveSlideIndex(slideIdx);

          if (queuedMoveRef.current !== null) {
            const nextTarget = to + queuedMoveRef.current;
            queuedMoveRef.current = null;
            startTransition(nextTarget);
          } else {
            scheduleAutoplay();
          }
        }
      }

      renderFrame();
      reqId = requestAnimationFrame(tick);
    }

    reqId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(reqId);
  }, [renderFrame, scheduleAutoplay, startTransition]);

  // Arrows navigation
  const handleNavClick = useCallback(
    (dir: 1 | -1) => {
      if (isDraggingRef.current) return;
      if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const next = Math.round(posRef.current) + dir;
        posRef.current = next;
        setActiveSlideIndex(((next % 4) + 4) % 4);
        renderFrame();
        return;
      }

      if (animRef.current.active) {
        queuedMoveRef.current = dir;
      } else {
        const current = Math.round(posRef.current);
        startTransition(current + dir);
      }

      const nextSlide =
        SLIDES[
          (((Math.round(posRef.current) + dir) % SLIDES.length) + SLIDES.length) %
            SLIDES.length
        ];
      if (liveRegionRef.current) {
        liveRegionRef.current.textContent = nextSlide.name;
      }
    },
    [renderFrame, startTransition]
  );

  // Resize handler
  useEffect(() => {
    computeGeometry();
    const handleResize = () => {
      computeGeometry();
      renderFrame();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [computeGeometry, renderFrame]);

  // Load Image and Init sequence
  useEffect(() => {
    let isCancelled = false;
    const img = new Image();

    function onLoadSuccess() {
      if (isCancelled) return;
      const canvases = processBikeCanvases(img);
      if (canvases) {
        initWebGL(canvases);
      }
      computeGeometry();
      renderFrame();

      // Complete reveal
      setIsPending(false);
      setTimeout(() => {
        scheduleAutoplay();
      }, 2000);
    }

    img.onload = onLoadSuccess;
    img.onerror = () => {
      if (img.src !== PNG_FALLBACK) {
        img.src = PNG_FALLBACK;
      }
    };

    // Load local sprite sheet
    img.src = LOCAL_SHEET_URL;

    return () => {
      isCancelled = true;
    };
  }, [computeGeometry, initWebGL, processBikeCanvases, renderFrame, scheduleAutoplay]);

  // Drag & Flick handling
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    if (autoPlayTimerRef.current) clearTimeout(autoPlayTimerRef.current);
    queuedMoveRef.current = null;

    animRef.current.active = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startPos: posRef.current,
      active: false,
    };
    dragTrailRef.current = [{ t: performance.now(), x: e.clientX }];
    try {
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignored
    }
    isDraggingRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    if (!dragStartRef.current.active) {
      if (Math.abs(dx) > 5 && Math.abs(dx) > Math.abs(dy)) {
        dragStartRef.current.active = true;
      } else if (Math.abs(dy) > 5) {
        isDraggingRef.current = false;
        return;
      }
    }

    if (dragStartRef.current.active) {
      const step = geomRef.current.step;
      posRef.current = dragStartRef.current.startPos - dx / step;

      const now = performance.now();
      dragTrailRef.current.push({ t: now, x: e.clientX });
      dragTrailRef.current = dragTrailRef.current.filter((pt) => now - pt.t <= 90);
      renderFrame();
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignored
    }

    if (!dragStartRef.current.active) {
      scheduleAutoplay();
      return;
    }

    const now = performance.now();
    const trail = dragTrailRef.current;
    let speed = 0;
    if (trail.length >= 2) {
      const dt = now - trail[0].t;
      if (dt > 0 && dt <= 90) {
        speed = (trail[trail.length - 1].x - trail[0].x) / dt;
      }
    }

    const currentPos = posRef.current;
    let target = Math.round(currentPos);
    if (Math.abs(speed) > 0.45) {
      target = speed < 0 ? Math.ceil(currentPos) : Math.floor(currentPos);
    }

    const remaining = Math.min(1, Math.abs(target - currentPos));
    const dir = Math.sign(target - currentPos) || 1;
    const from = target - dir;
    const startTime = now - inverseEaseCurve(1 - remaining) * 1400;

    startTransition(target, from, startTime);
  };

  // GSAP entrance & ScrollTrigger animations matching the rest of the website
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // ScrollTrigger parallax as user scrolls past the hero (on wrapper or explicit fromTo)
      if (containerRef.current && wordH1Ref.current) {
        gsap.fromTo(
          wordH1Ref.current,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (panelRef.current) {
        gsap.from(panelRef.current, {
          y: 40,
          opacity: 0,
          duration: 0.85,
          delay: 0.15,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      gsap.from("[data-hero-gsap='nav']", {
        y: -24,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from("[data-hero-gsap='arrow']", {
        scale: 0.85,
        opacity: 0,
        duration: 0.7,
        delay: 0.2,
        stagger: 0.08,
        ease: "back.out(1.2)",
        clearProps: "transform,opacity",
      });

      // Subtle ScrollTrigger parallax on the background word wrapper
      if (containerRef.current) {
        gsap.fromTo(
          "[data-hero-gsap='word-wrap']",
          { y: 0, opacity: 1 },
          {
            y: -60,
            opacity: 0.25,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const { wordBox } = geomRef.current;

  return (
    <section
      ref={containerRef}
      className={`relative w-full h-[100vh] h-[100svh] overflow-hidden select-none isolate bg-white ${tierClasses}`}
      style={{
        background: "#ffffff",
        ["--u" as string]: `${uVar}px`,
      }}
      aria-roledescription="carousel"
      aria-label="HalvenMotos paint colours"
    >
      {/* Layer 0: Dot Grid */}
      <div
        className="absolute top-0 left-0 w-full pointer-events-none z-0"
        style={{
          height: `${wordBox.top + 0.75 * wordBox.capHeight}px`,
          backgroundImage:
            "radial-gradient(circle, rgba(12,43,78,0.14) 0px, rgba(12,43,78,0.14) 1.15px, transparent 1.75px)",
          backgroundSize: `${Math.max(22, 45.4 * (geomRef.current.centreBike.width / 762))}px ${Math.max(20, 41 * (geomRef.current.centreBike.width / 762))}px`,
          WebkitMaskImage:
            "linear-gradient(to bottom, black 25%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 25%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Layer 1: Giant Background Word */}
      <div data-hero-gsap="word-wrap" className="absolute inset-0 pointer-events-none select-none z-[1]">
        <h1
          ref={wordH1Ref}
          className="absolute pointer-events-none select-none"
          style={{
            left: `${wordBox.x}px`,
            top: `${wordBox.top}px`,
            width: `${wordBox.width}px`,
            height: `${wordBox.capHeight}px`,
          }}
        >
          <span className="sr-only">YAMAHA</span>
          <svg
            viewBox="0 0 1357 198.5"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <text
              x="170"
              y="198.5"
              fill="#0C2B4E"
              fontSize="360"
              fontWeight="700"
              fontFamily="'BBH Bogle', var(--font-sans), sans-serif"
              letterSpacing="0.04em"
            >
              YAMAHA
            </text>
          </svg>
        </h1>
      </div>

      {/* Layer 2: WebGL/Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
        aria-hidden="true"
      />

      {/* Layer 3: Drag & Swipe Surface */}
      <div
        ref={dragRef}
        className="absolute inset-0 w-full h-full z-[3] cursor-grab active:cursor-grabbing touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-hidden="true"
      />

      {/* Layer 4: Header & Navigation */}
      <header
        data-hero-gsap="nav"
        className="absolute top-0 left-0 w-full pointer-events-none z-[4] flex items-center justify-start md:justify-center px-4 md:px-8 py-4"
        style={{
          height: activeTier === "wide" ? `calc(72 * var(--u))` : "56px",
        }}
      >
        {/* Yamaha Logo in BBH Bogle typography */}
        <div className="flex items-center gap-2.5 pointer-events-auto">
          {/* Tuning Fork Emblem Icon */}
          <div className="w-6 h-6 rounded-full bg-[#0C2B4E] flex items-center justify-center shadow-lg shadow-[#0C2B4E]/25 shrink-0">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
              <path d="M12 2L9 8h6l-3-6zm0 20l3-6H9l3 6zm-8-9l6-3V4L4 13zm16 0l-6-3V4l6 9zm-6 2l-6 3 6 3v-6zm0 0l6 3-6 3v-6z" />
            </svg>
          </div>
          <span
            className="text-[#0C2B4E] text-[20px] md:text-[26px] leading-none uppercase tracking-[0.14em]"
            style={{ fontFamily: "'BBH Bogle', var(--font-sans), sans-serif", fontWeight: 700 }}
          >
            YAMAHA
          </span>
          <span
            className="text-[#0C2B4E] text-[11px] align-super leading-none opacity-85"
            style={{ fontFamily: "'BBH Bogle', var(--font-sans), sans-serif" }}
          >
            ®
          </span>
          <span
            className="hidden sm:inline-block ml-1.5 px-2 py-0.5 text-[9px] uppercase tracking-wider bg-[#1D546C]/10 text-[#1D546C] border border-[#1D546C]/20 rounded-full"
            style={{ fontFamily: "'BBH Bogle', var(--font-sans), sans-serif", fontWeight: 600 }}
          >
            HALVENMOTOS
          </span>
        </div>
      </header>

      {/* Layer 5: Arrow Controls */}
      <button
        data-hero-gsap="arrow"
        onClick={() => handleNavClick(-1)}
        className="absolute z-[5] rounded-full bg-[#0C2B4E] hover:bg-[#1A3D64] text-white border border-[#1D546C]/30 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 focus-ring-ink shadow-lg shadow-[#0C2B4E]/25 transition-colors"
        style={{
          left: `${geomRef.current.arrowLeft.x}px`,
          top: `${geomRef.current.arrowLeft.y}px`,
          width: `${geomRef.current.arrowLeft.d}px`,
          height: `${geomRef.current.arrowLeft.d}px`,
        }}
        aria-label="Previous colour"
      >
        <span className="absolute -inset-1.5" />
        <svg
          viewBox="0 0 16 16"
          className="w-2/5 h-2/5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 8H1.6M7 2.4 1.4 8 7 13.6" />
        </svg>
      </button>

      <button
        data-hero-gsap="arrow"
        onClick={() => handleNavClick(1)}
        className="absolute z-[5] rounded-full bg-[#0C2B4E] hover:bg-[#1A3D64] text-white border border-[#1D546C]/30 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 focus-ring-ink shadow-lg shadow-[#0C2B4E]/25 transition-colors"
        style={{
          left: `${geomRef.current.arrowRight.x}px`,
          top: `${geomRef.current.arrowRight.y}px`,
          width: `${geomRef.current.arrowRight.d}px`,
          height: `${geomRef.current.arrowRight.d}px`,
        }}
        aria-label="Next colour"
      >
        <span className="absolute -inset-1.5" />
        <svg
          viewBox="0 0 16 16"
          className="w-2/5 h-2/5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 8h13.4M9 2.4 14.6 8 9 13.6" />
        </svg>
      </button>

      {/* Layer 4: Translucent Spec Row */}
      <section
        ref={panelRef}
        aria-labelledby="spec-heading"
        className="absolute left-1/2 -translate-x-1/2 z-[4] bg-white/95 backdrop-blur-md border border-[#1A3D64]/15 rounded-2xl p-4 md:p-6 text-[#0C2B4E] shadow-2xl"
        style={{
          bottom: activeTier === "wide" ? `calc(29 * var(--u))` : "14px",
          width:
            activeTier === "wide"
              ? "min(calc(100% - 48px), max(calc(1313 * var(--u)), 880px))"
              : "min(calc(100% - 24px), 960px)",
        }}
      >
        {/* Panel Head */}
        <div className="flex items-center justify-between pb-3 border-b border-[#0C2B4E]/10">
          <div className="flex items-center gap-3">
            <h2
              id="spec-heading"
              className="text-base md:text-lg font-semibold tracking-tight text-[#0C2B4E]"
            >
              Bike Spec Details
            </h2>
            <span className="text-xs uppercase font-bold text-[#1D546C] bg-[#1D546C]/10 border border-[#1D546C]/20 px-2.5 py-0.5 rounded-full">
              {SLIDES[activeSlideIndex].name}
            </span>
          </div>
          <button className="px-3.5 py-1.5 rounded-full bg-[#0C2B4E] hover:bg-[#1A3D64] text-white text-xs font-semibold shadow-sm hover:shadow focus-ring-ink transition">
            View Full Specs
          </button>
        </div>

        {/* 6 Specs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-3">
          {/* Spec 1: Range */}
          <div className="flex items-center gap-2.5">
            <svg
              viewBox="0 0 20 22"
              className="w-4 h-4 text-[#4b4f57] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 20.5S2 13.4 2 8.6a8 8 0 0 1 16 0c0 4.8-8 11.9-8 11.9z" />
              <path d="M10 13.6s-4.2-2.2-4.2-5.2a4.2 4.2 0 0 1 8.4 0c0 3-4.2 5.2-4.2 5.2z" />
              <circle cx="10" cy="8.5" r="0.9" fill="currentColor" />
            </svg>
            <dl className="leading-tight">
              <dt className="text-[11px] text-[#1A3D64] whitespace-nowrap">
                Range (per tank)
              </dt>
              <dd className="text-[13px] font-bold text-[#0C2B4E] whitespace-nowrap">
                310 km
              </dd>
            </dl>
          </div>

          {/* Spec 2: Top Speed */}
          <div className="flex items-center gap-2.5 border-l border-[#0C2B4E]/10 pl-2">
            <svg
              viewBox="0 0 20 22"
              className="w-4 h-4 text-[#1D546C] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 11.5V2.8a8.7 8.7 0 1 1-6.6 3z" />
            </svg>
            <dl className="leading-tight">
              <dt className="text-[11px] text-[#1A3D64] whitespace-nowrap">
                Top Speed
              </dt>
              <dd className="text-[13px] font-bold text-[#0C2B4E] whitespace-nowrap">
                299 km/h
              </dd>
            </dl>
          </div>

          {/* Spec 3: Acceleration */}
          <div className="flex items-center gap-2.5 border-l border-[#0C2B4E]/10 pl-2">
            <svg
              viewBox="0 0 20 22"
              className="w-4 h-4 text-[#1D546C] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7.2 2h7.3l-2.4 6.6h5.2L6.8 20.4l2.1-7.8H3.3z" />
            </svg>
            <dl className="leading-tight">
              <dt className="text-[11px] text-[#1A3D64] whitespace-nowrap">
                Acceleration
              </dt>
              <dd className="text-[13px] font-bold text-[#0C2B4E] whitespace-nowrap">
                2.9 seconds
              </dd>
            </dl>
          </div>

          {/* Spec 4: Cooling */}
          <div className="flex items-center gap-2.5 border-l border-[#0C2B4E]/10 pl-2">
            <svg
              viewBox="0 0 20 22"
              className="w-4 h-4 text-[#1D546C] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="10" cy="11" r="2" />
              <path d="M10 9C6 7 6.2 2.6 9.4 2.4c3.4-.2 3.5 4 .6 6.6zM12 11c2-4 6.4-3.8 6.6-.6.2 3.4-4 3.5-6.6.6zM10 13c4 2 3.8 6.4.6 6.6-3.4.2-3.5-4-.6-6.6zM8 11c-2 4-6.4 3.8-6.6.6C1.2 8.2 5.4 8.1 8 11z" />
            </svg>
            <dl className="leading-tight">
              <dt className="text-[11px] text-[#1A3D64] whitespace-nowrap">
                Cooling
              </dt>
              <dd className="text-[13px] font-bold text-[#0C2B4E] whitespace-nowrap">
                Liquid
              </dd>
            </dl>
          </div>

          {/* Spec 5: Engine Layout */}
          <div className="flex items-center gap-2.5 border-l border-[#0C2B4E]/10 pl-2">
            <svg
              viewBox="0 0 22 22"
              className="w-4 h-4 text-[#1D546C] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m8.6 14.4-6-7.3 4.6-3.8 3.8 4.6 3.8-4.6 4.6 3.8-6 7.3M4.5 9.4l4.6-3.8M17.5 9.4l-4.6-3.8" />
              <circle cx="11" cy="15.8" r="3.6" />
              <circle cx="11" cy="15.8" r="0.9" fill="currentColor" />
            </svg>
            <dl className="leading-tight">
              <dt className="text-[11px] text-[#1A3D64] whitespace-nowrap">
                Engine Layout
              </dt>
              <dd className="text-[13px] font-bold text-[#0C2B4E] whitespace-nowrap">
                1200 cc V4
              </dd>
            </dl>
          </div>

          {/* Spec 6: Seat Capacity */}
          <div className="flex items-center gap-2.5 border-l border-[#0C2B4E]/10 pl-2">
            <svg
              viewBox="0 0 20 22"
              className="w-4 h-4 text-[#1D546C] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5.4 12.2V5.6A3.6 3.6 0 0 1 9 2h2a3.6 3.6 0 0 1 3.6 3.6v6.6" />
              <path d="M5.4 12.2h9.2l2 3.2a1.5 1.5 0 0 1-1.3 2.3H4.7a1.5 1.5 0 0 1-1.3-2.3zM7.4 17.7v2.6M12.6 17.7v2.6" />
            </svg>
            <dl className="leading-tight">
              <dt className="text-[11px] text-[#1A3D64] whitespace-nowrap">
                Seat Capacity
              </dt>
              <dd className="text-[13px] font-bold text-[#0C2B4E] whitespace-nowrap">
                2 seats
              </dd>
            </dl>
          </div>
        </div>
      </section>

      {/* Accessible Polite Status Live Region */}
      <p ref={liveRegionRef} className="sr-only" aria-live="polite">
        Magenta satin
      </p>
    </section>
  );
}
