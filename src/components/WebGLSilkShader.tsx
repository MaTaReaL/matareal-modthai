"use client";

import { useEffect, useRef } from "react";

const VERT_SRC = `#version 300 es
in vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform float u_festive;

out vec4 fragColor;

// Smooth domain-warped FBM liquid silk wave (PlayStation 5 Pro x Apple Pro XDR obsidian)
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += amp * noise(p);
    p = rot * p * 2.02 + vec2(0.17, -0.11);
    amp *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  float aspect = u_res.x / max(1.0, u_res.y);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Subtle pointer + scroll drift
  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0) * 0.22;
  float t = u_time * 0.14;
  float sy = u_scroll * 0.35;

  // Domain warp for silky folds
  vec2 q = vec2(
    fbm(p * 1.45 + vec2(t * 0.45, sy * 0.6)),
    fbm(p * 1.45 + vec2(-t * 0.32, 3.2 - sy * 0.4))
  );
  vec2 r = vec2(
    fbm(p * 1.85 + 1.65 * q + vec2(1.7, 9.2) - t * 0.25 + m),
    fbm(p * 1.85 + 1.65 * q + vec2(8.3, 2.8) + t * 0.18 - m * 0.6)
  );

  float f = fbm(p * 1.6 + 1.9 * r + vec2(0.0, sy * 0.5));

  // Crisp optical silk ribbon crest
  float ribbon1 = smoothstep(0.42, 0.78, sin((p.y * 2.6 + q.x * 2.2 - t * 0.65) * 2.2) * 0.5 + 0.5);
  float ribbon2 = smoothstep(0.48, 0.88, cos((p.x * 1.7 + p.y * 1.4 + r.y * 2.4 + t * 0.42) * 2.1) * 0.5 + 0.5);

  // Obsidian Atelier base
  vec3 obsidian = vec3(0.018, 0.022, 0.042);

  // Normal: Synapse Deep Royal Indigo (#2a1368) + PlayStation Cobalt (#0070D1) + Soft Pearl Ice (#69BEFF) + Plum Glow
  vec3 psCobalt = mix(vec3(0.02, 0.27, 0.68), vec3(0.32, 0.22, 0.08), u_festive);
  vec3 psIce = mix(vec3(0.38, 0.68, 1.0), vec3(0.95, 0.82, 0.48), u_festive);
  vec3 deepIndigo = mix(vec3(0.18, 0.09, 0.42), vec3(0.06, 0.18, 0.30), u_festive);
  vec3 violetAura = mix(vec3(0.42, 0.16, 0.66), vec3(0.38, 0.25, 0.12), u_festive);

  // Compose calm atmospheric luminescence (Synapse field × PlayStation sapphire × ÉTOFFE shafts)
  vec3 col = obsidian;
  col += deepIndigo * (0.36 * f);
  col += psCobalt * (0.24 * ribbon1 * (0.42 + 0.58 * f));
  col += violetAura * (0.14 * pow(ribbon2, 1.35) * (1.0 - uv.x * 0.45));
  col += psIce * (0.09 * pow(ribbon1 * ribbon2, 1.6));

  // Soft diagonal chiaroscuro volumetric light shafts (ÉTOFFE motif)
  float diag = (p.x * 0.72 + p.y * 0.69) + t * 0.06;
  float shafts = pow(max(0.0, sin(diag * 7.5) * 0.5 + 0.5), 4.0);
  float shaftMask = smoothstep(0.95, -0.35, p.x) * smoothstep(-0.6, 0.55, p.y);
  col += vec3(0.65, 0.74, 0.96) * shafts * shaftMask * 0.045;

  // Ambient studio bloom on the right showcase quadrant
  float spot = exp(-length((p - vec2(0.42 * aspect * 0.52, 0.08) - m * 0.45)) * 1.45);
  col += mix(psCobalt, violetAura, 0.42) * spot * 0.22;
  col += psIce * exp(-length((p - vec2(0.44 * aspect * 0.52, 0.14) - m * 0.45)) * 2.2) * 0.085;

  float vig = 1.0 - smoothstep(0.42, 1.38, length(p * vec2(0.72, 1.02)));
  col *= mix(0.56, 1.0, vig);

  // Subtle anti-banding dither
  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.0045;

  fragColor = vec4(col, 1.0);
}`;

interface WebGLSilkShaderProps {
  isFestive?: boolean;
}

/**
 * Real GPU WebGL2 GLSL Liquid Obsidian Silk Shader.
 * Automatically pauses when tab is hidden and falls back gracefully on reduced-motion or no WebGL2.
 */
export function WebGLSilkShader({ isFestive = false }: WebGLSilkShaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const festiveRef = useRef(isFestive);
  festiveRef.current = isFestive;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");
    const uFestive = gl.getUniformLocation(prog, "u_festive");

    gl.useProgram(prog);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    let mx = 0.5;
    let my = 0.5;
    let tmx = 0.5;
    let tmy = 0.5;
    let scrollNorm = 0;
    let rafId = 0;
    let running = true;
    const start = performance.now();

    const resize = () => {
      // Half-res shader buffer is silky-smooth, razor soft, and ultra fast even on integrated GPUs
      const scale = window.innerWidth < 768 ? 0.45 : 0.6;
      const w = Math.max(2, Math.floor(window.innerWidth * scale));
      const h = Math.max(2, Math.floor(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tmx = e.clientX / Math.max(1, window.innerWidth);
      tmy = 1.0 - e.clientY / Math.max(1, window.innerHeight);
    };

    const onScroll = () => {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollNorm = Math.min(1, Math.max(0, window.scrollY / maxS));
    };

    const render = (now: number) => {
      if (!running) return;
      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;
      const elapsed = (now - start) * 0.001;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uScroll, scrollNorm);
      gl.uniform1f(uFestive, festiveRef.current ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = requestAnimationFrame(render);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!rafId) {
        running = true;
        rafId = requestAnimationFrame(render);
      }
    };

    resize();
    onScroll();
    rafId = requestAnimationFrame(render);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block opacity-95"
      style={{ imageRendering: "auto" }}
    />
  );
}
