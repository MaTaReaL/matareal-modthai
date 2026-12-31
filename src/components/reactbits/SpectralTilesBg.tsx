"use client";

import { useEffect, useRef } from "react";

interface SpectralTilesBgProps {
  className?: string;
  opacity?: number;
  speed?: number;
  interactive?: boolean;
  glassColor?: [number, number, number];
  glowColor?: [number, number, number];
}

const VERT_SRC = `#version 300 es
out vec2 v_uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/**
 * Real-time WebGL2 3D Beveled Frosted-Glass Spectral Tiles Shader
 * Inspired by React Bits Pro Spectral Tiles (Glass #375A9C, Glow #E1EBFD, 45° diamond angle,
 * 44° tilt, 4 drifting spectral lights, cursor lift/lean, and click ripple wave).
 */
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_mouseActive;
uniform vec2 u_ripplePos;
uniform float u_rippleTime;
uniform vec3 u_glass;
uniform vec3 u_glow;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Rounded box SDF in 2D
float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// Perspective ground-plane projection (tilt ~44 deg, 45 deg diamond rotation)
vec3 screenToPlane(vec2 uv) {
  float aspect = u_res.x / max(1.0, u_res.y);
  vec2 ndc = (uv * 2.0 - 1.0) * vec2(aspect, 1.0);
  // Camera looking down at ~44 degrees
  vec3 ro = vec3(0.0, 4.2, 4.6);
  vec3 target = vec3(0.0, 0.0, 0.0);
  vec3 fwd = normalize(target - ro);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  vec3 rd = normalize(fwd * 1.95 + right * ndc.x + up * ndc.y);

  float t = -ro.y / min(-0.04, rd.y);
  vec3 hit = ro + rd * t;
  return vec3(hit.x, hit.z, t);
}

void main() {
  vec3 proj = screenToPlane(v_uv);
  vec2 plane = proj.xy;
  float distCam = proj.z;

  // Rotate 45 degrees for iconic diamond tile orientation
  float c45 = 0.70710678;
  mat2 rot45 = mat2(c45, -c45, c45, c45);
  vec2 g = rot45 * plane * 0.72;

  // Mouse projected onto the same tile plane
  vec3 mProj = screenToPlane(u_mouse);
  vec2 mGrid = rot45 * mProj.xy * 0.72;

  vec3 rProj = screenToPlane(u_ripplePos);
  vec2 rGrid = rot45 * rProj.xy * 0.72;

  vec2 cellId = floor(g);
  vec2 cellUv = fract(g) - 0.5;

  // Per-tile organic height variance
  float rnd = hash21(cellId + 7.0);
  float baseH = (rnd - 0.5) * 0.14;

  // Interactive cursor lift + lean toward pointer
  vec2 toMouse = mGrid - (cellId + 0.5);
  float mDist = length(toMouse);
  float hoverLift = u_mouseActive * exp(-mDist * mDist * 0.42) * 0.52;

  // Expanding click ripple wave
  float rAge = max(0.0, u_time - u_rippleTime);
  float rDist = length(rGrid - (cellId + 0.5));
  float ripple = exp(-rAge * 1.45) * exp(-pow(rDist - rAge * 3.4, 2.0) * 1.4) * step(0.001, u_rippleTime) * 0.65;

  // Gentle breathing wave so the grid feels alive even at rest
  float idleWave = sin(cellId.x * 0.55 + cellId.y * 0.35 - u_time * 0.65) * 0.06;
  float tileLift = baseH + hoverLift + ripple + idleWave;

  // Parallax offset from tile thickness & lift (simulates 3D slab extrusion & bevel!)
  vec2 shift = (cellUv - toMouse * 0.08 * hoverLift) - vec2(0.0, tileLift * 0.11);
  float tileHalf = 0.435;
  float cornerR = 0.085;
  float d = sdRoundBox(shift, vec2(tileHalf), cornerR);

  // Top face mask, bevel rim mask, and deep gap mask
  float inside = smoothstep(0.012, -0.014, d);
  float bevel = smoothstep(0.022, -0.004, d) * smoothstep(-0.075, -0.012, d);
  float outerGlow = exp(-max(d, 0.0) * 18.0) * (1.0 - inside * 0.65);

  // Subtle side skirt below elevated tiles
  float dBase = sdRoundBox(cellUv + vec2(0.0, 0.045), vec2(tileHalf), cornerR);
  float skirt = smoothstep(0.01, -0.01, dBase) * (1.0 - inside);

  // 4 drifting spectral lights beneath the glass grid + cursor spotlight
  vec2 l1 = vec2(sin(u_time * 0.27) * 2.4, cos(u_time * 0.21) * 1.8);
  vec2 l2 = vec2(cos(u_time * 0.19 + 1.8) * 2.9, sin(u_time * 0.31 + 0.7) * 2.0);
  vec2 l3 = vec2(sin(u_time * 0.16 + 3.9) * 3.1, cos(u_time * 0.24 + 2.4) * 2.2);
  vec2 l4 = vec2(cos(u_time * 0.23 + 5.1) * 2.2, sin(u_time * 0.18 + 4.1) * 2.5);

  float lightSum = 0.0;
  lightSum += 0.95 * exp(-dot(g - l1, g - l1) * 0.34);
  lightSum += 0.80 * exp(-dot(g - l2, g - l2) * 0.30);
  lightSum += 0.65 * exp(-dot(g - l3, g - l3) * 0.28);
  lightSum += 0.70 * exp(-dot(g - l4, g - l4) * 0.36);
  lightSum += u_mouseActive * 1.15 * exp(-dot(g - mGrid, g - mGrid) * 0.48);
  lightSum += ripple * 1.1;

  // Directional bevel normal highlight pointing toward nearest bright light
  vec2 grad = normalize(shift + 1e-4);
  float rimDir = 0.55 + 0.45 * clamp(dot(grad, normalize(l1 - g + 1e-3)), -1.0, 1.0);

  // Base obsidian void
  vec3 col = vec3(0.018, 0.022, 0.042);

  // Frosted sapphire glass face with subtle internal gradient
  float frostGrad = smoothstep(-0.45, 0.45, shift.y + shift.x * 0.4);
  vec3 faceCol = u_glass * (0.14 + 0.62 * lightSum) * (0.65 + 0.45 * frostGrad);
  faceCol += u_glow * pow(max(0.0, lightSum), 1.65) * 0.22 * (0.5 + 0.5 * frostGrad);

  // Specular beveled glass edge & bright gap light leakage
  vec3 bevelCol = mix(u_glass * 1.4, u_glow, 0.72) * (0.16 + 1.15 * lightSum) * rimDir;
  vec3 gapLeak = u_glow * outerGlow * (0.12 + 0.95 * pow(max(0.0, lightSum), 1.25));
  vec3 skirtCol = u_glass * (0.12 + 0.45 * lightSum);

  col = mix(col, skirtCol, skirt * 0.85);
  col = mix(col, faceCol, inside);
  col += bevelCol * bevel * 0.92;
  col += gapLeak * 0.62;

  // Fine tactile frost grain
  float grain = (hash21(gl_FragCoord.xy + fract(u_time * 13.0)) - 0.5) * 0.024;
  col += grain * (inside + bevel * 0.5);

  // Atmospheric distance fog dissolving cleanly into #05060b at horizon and corners
  float fog = exp(-max(0.0, distCam - 3.6) * 0.24);
  float vig = 1.0 - smoothstep(0.28, 1.18, length((v_uv - 0.5) * vec2(1.15, 1.35)));
  col = mix(vec3(0.019, 0.023, 0.043), col, clamp(fog * (0.35 + 0.65 * vig), 0.0, 1.0));

  fragColor = vec4(col, 1.0);
}`;

export function SpectralTilesBg({
  className = "",
  opacity = 0.78,
  speed = 1,
  interactive = true,
  glassColor = [0.215, 0.353, 0.612], // #375A9C
  glowColor = [0.882, 0.922, 0.992], // #E1EBFD
}: SpectralTilesBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    gl.useProgram(prog);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uMouseActive = gl.getUniformLocation(prog, "u_mouseActive");
    const uRipplePos = gl.getUniformLocation(prog, "u_ripplePos");
    const uRippleTime = gl.getUniformLocation(prog, "u_rippleTime");
    const uGlass = gl.getUniformLocation(prog, "u_glass");
    const uGlow = gl.getUniformLocation(prog, "u_glow");

    let mx = 0.62;
    let my = 0.56;
    let tmx = 0.62;
    let tmy = 0.56;
    let mActive = 0;
    let tmActive = 0;
    let rippleX = 0.5;
    let rippleY = 0.5;
    let rippleT = 0;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const scale = window.innerWidth < 768 ? 0.5 : 0.72;
      const w = Math.max(2, Math.floor(rect.width * scale));
      const h = Math.max(2, Math.floor(rect.height * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const onMove = (e: PointerEvent) => {
      if (!interactive || e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        tmx = (e.clientX - rect.left) / Math.max(1, rect.width);
        tmy = 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height);
        tmActive = 1;
      } else {
        tmActive = 0;
      }
    };

    const onDown = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        rippleX = (e.clientX - rect.left) / Math.max(1, rect.width);
        rippleY = 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height);
        rippleT = ((performance.now() - start) * 0.001) * speed;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !raf && !document.hidden) raf = requestAnimationFrame(render);
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const render = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      mx += (tmx - mx) * 0.09;
      my += (tmy - my) * 0.09;
      mActive += (tmActive - mActive) * 0.07;

      const t = ((now - start) * 0.001) * speed;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uMouseActive, mActive);
      gl.uniform2f(uRipplePos, rippleX, rippleY);
      gl.uniform1f(uRippleTime, rippleT);
      gl.uniform3f(uGlass, glassColor[0], glassColor[1], glassColor[2]);
      gl.uniform3f(uGlow, glowColor[0], glowColor[1], glowColor[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    raf = requestAnimationFrame(render);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    const onVis = () => {
      if (!document.hidden && visible && !raf) raf = requestAnimationFrame(render);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("visibilitychange", onVis);
      gl.deleteProgram(prog);
    };
  }, [interactive, speed, glassColor, glowColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full pointer-events-none ${className}`}
      style={{ opacity }}
    />
  );
}
