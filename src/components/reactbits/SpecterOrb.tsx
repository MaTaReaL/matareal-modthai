"use client";

import { useEffect, useRef } from "react";

interface SpecterOrbProps {
  className?: string;
}

const VERT_SRC = `#version 300 es
out vec2 v_uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

/**
 * Raymarched 3D WebGL2 Liquid-Smoke Obsidian Orb
 * Inspired by React Bits Pro Specter Orb (#092BFF key, #4218FF fill, #38FEFF cyan spec,
 * #D375FF violet spec, 3-octave turbulence, Fresnel rim glow, cursor-orbiting lighting).
 */
const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(
      mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
      mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x),
      f.y
    ),
    mix(
      mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
      mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x),
      f.y
    ),
    f.z
  );
}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise3(p);
    p = p * 2.04 + vec3(0.31, -0.27, 0.19);
    a *= 0.5;
  }
  return v;
}

float mapOrb(vec3 p) {
  float t = u_time * 0.28;
  float disp = (fbm(p * 1.45 + vec3(t, -t * 0.7, t * 0.5)) - 0.5) * 0.32;
  return length(p) - (0.86 + disp);
}

vec3 calcNormal(vec3 p) {
  const vec2 e = vec2(0.008, 0.0);
  return normalize(vec3(
    mapOrb(p + e.xyy) - mapOrb(p - e.xyy),
    mapOrb(p + e.yxy) - mapOrb(p - e.yxy),
    mapOrb(p + e.yyx) - mapOrb(p - e.yyx)
  ));
}

void main() {
  vec2 uv = (v_uv * 2.0 - 1.0) * vec2(u_res.x / max(1.0, u_res.y), 1.0);
  vec3 ro = vec3(0.0, 0.0, 2.75);
  vec3 rd = normalize(vec3(uv, -1.65));

  float t = 0.0;
  float minD = 10.0;
  bool hit = false;
  for (int i = 0; i < 34; i++) {
    vec3 p = ro + rd * t;
    float d = mapOrb(p);
    minD = min(minD, d);
    if (d < 0.004) {
      hit = true;
      break;
    }
    t += d * 0.78;
    if (t > 5.0) break;
  }

  // Cursor orbits the opposing cyan/violet lights around the orb
  float mx = (u_mouse.x - 0.5) * 2.6;
  float my = (u_mouse.y - 0.5) * 2.2;
  vec3 lightKey = normalize(vec3(0.65 + mx, 0.65 + my, 0.85));
  vec3 lightFill = normalize(vec3(-0.75 - mx * 0.7, -0.65 - my * 0.6, 0.65));

  vec3 keyCol = vec3(0.035, 0.169, 1.0);     // #092BFF
  vec3 fillCol = vec3(0.259, 0.094, 1.0);    // #4218FF
  vec3 specCyan = vec3(0.22, 0.996, 1.0);    // #38FEFF
  vec3 specViolet = vec3(0.827, 0.459, 1.0); // #D375FF

  vec3 col = vec3(0.0);
  float alpha = 0.0;

  // Soft outer halo falloff
  float halo = exp(-max(0.0, minD) * 7.5);
  col += mix(keyCol, fillCol, 0.5 + 0.5 * uv.y) * halo * 0.55;
  alpha = clamp(halo * 0.68, 0.0, 1.0);

  if (hit) {
    vec3 p = ro + rd * t;
    vec3 n = calcNormal(p);
    vec3 v = -rd;

    float fres = pow(1.0 - max(0.0, dot(n, v)), 2.8);
    float diffKey = max(0.0, dot(n, lightKey));
    float diffFill = max(0.0, dot(n, lightFill));

    vec3 hKey = normalize(lightKey + v);
    vec3 hFill = normalize(lightFill + v);
    float spKey = pow(max(0.0, dot(n, hKey)), 16.0);
    float spFill = pow(max(0.0, dot(n, hFill)), 14.0);

    vec3 core = vec3(0.02, 0.025, 0.055);
    core += keyCol * diffKey * 0.52;
    core += fillCol * diffFill * 0.46;
    core += mix(specCyan, specViolet, smoothstep(-0.6, 0.6, -n.x - n.y * 0.5)) * fres * 1.15;
    core += specCyan * spKey * 0.72;
    core += specViolet * spFill * 0.58;

    // Smooth anti-aliased edge blend against outer halo (zero jagged silhouette pixels!)
    float edgeSoft = smoothstep(0.0, 0.28, max(0.0, dot(n, v)));
    col = mix(col + core * 0.45, core, edgeSoft);
    alpha = mix(clamp(halo * 0.9, 0.0, 0.95), 0.96, edgeSoft);
  }

  fragColor = vec4(col, alpha);
}`;

export function SpecterOrb({ className = "" }: SpecterOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      depth: false,
      powerPreference: "high-performance",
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

    let mx = 0.5;
    let my = 0.5;
    let tmx = 0.5;
    let tmy = 0.5;
    let raf = 0;
    let visible = true;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(2, Math.floor(rect.width * dpr));
      const h = Math.max(2, Math.floor(rect.height * dpr));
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

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !raf && !document.hidden) raf = requestAnimationFrame(render);
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const render = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(render);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    raf = requestAnimationFrame(render);

    window.addEventListener("pointermove", onMove, { passive: true });
    const onVis = () => {
      if (!document.hidden && visible && !raf) raf = requestAnimationFrame(render);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full pointer-events-none ${className}`}
    />
  );
}
