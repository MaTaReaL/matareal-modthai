"use client";

import { useEffect, useRef, type CSSProperties } from "react";

export interface LightRaysProps {
  raysColor?: string;
  secondaryColor?: string;
  raysSpeed?: number;
  lightSpread?: number;
  rayLength?: number;
  pulsating?: boolean;
  fadeDistance?: number;
  saturation?: number;
  followMouse?: boolean;
  mouseInfluence?: number;
  noiseAmount?: number;
  distortion?: number;
  dustAmount?: number;
  className?: string;
  style?: CSSProperties;
}

const VERTEX_SHADER = `#version 300 es
const vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform float uSpeed;
uniform float uSpread;
uniform float uRayLength;
uniform float uFadeDistance;
uniform float uSaturation;
uniform vec2 uMouse;
uniform float uMouseInfluence;
uniform float uNoiseAmount;
uniform float uDistortion;
uniform float uDust;
uniform float uReveal;

out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.04 + vec2(13.7, 7.3);
    a *= 0.48;
  }
  return v;
}

float rayStrength(vec2 raySource, vec2 rayDir, vec2 coord, float seedA, float seedB, float speed) {
  vec2 sourceToCoord = coord - raySource;
  float dist = length(sourceToCoord);
  vec2 dir = sourceToCoord / max(dist, 1e-4);

  float cosAngle = dot(dir, rayDir);
  float distortedAngle = cosAngle + uDistortion * sin(uTime * 0.9 + dist * 1.4) * 0.14;

  float spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / max(uSpread, 0.05));
  float maxDist = uResolution.y * uRayLength;
  float lengthFalloff = clamp((maxDist - dist) / maxDist, 0.0, 1.0);
  float fadeFalloff = clamp((uResolution.y * uFadeDistance - dist) / (uResolution.y * uFadeDistance), 0.0, 1.0);

  float angle = atan(dir.y, dir.x);
  float wave1 = sin(angle * seedA + uTime * speed) * 0.5 + 0.5;
  float wave2 = cos(-angle * seedB + uTime * speed * 0.72) * 0.5 + 0.5;
  float organic = fbm(vec2(angle * 4.8 + uTime * speed * 0.18, dist * 0.0022 - uTime * 0.08));

  float shaft = (0.36 + 0.34 * wave1 + 0.30 * wave2) * mix(0.45, 1.25, organic);
  return clamp(shaft * lengthFalloff * fadeFalloff * spreadFactor, 0.0, 1.4);
}

float dustMotes(vec2 uv, float scale, float t, float seed) {
  vec2 p = uv * scale + vec2(t * 0.12, -t * 0.22) + seed * 9.1;
  vec2 id = floor(p);
  vec2 f = fract(p) - 0.5;
  float h = hash(id + seed);
  if (h < 0.62) return 0.0;
  vec2 offset = (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5) * 0.55;
  offset += 0.08 * vec2(sin(t * 1.1 + h * 25.0), cos(t * 0.9 + h * 19.0));
  float d = length(f - offset);
  float r = mix(0.025, 0.065, hash(id + 11.4));
  float twinkle = 0.45 + 0.55 * sin(t * 2.4 + h * 40.0);
  return smoothstep(r, 0.0, d) * twinkle;
}

void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  vec2 uv = fragCoord / uResolution;

  // Source sits softly above top-center (celestial zenith)
  vec2 raySource = vec2(uResolution.x * 0.5, uResolution.y * 1.16);
  vec2 baseDir = vec2(0.0, -1.0);

  // Mouse-driven ray direction + real volumetric cursor shadow occlusion!
  vec2 mousePos = vec2(uMouse.x * uResolution.x, (1.0 - uMouse.y) * uResolution.y);
  if (uMouseInfluence > 0.0) {
    vec2 mouseDir = normalize(mousePos - raySource);
    baseDir = normalize(mix(baseDir, mouseDir, uMouseInfluence));
  }

  float r1 = rayStrength(raySource, baseDir, fragCoord, 14.0, 21.0, uSpeed * 0.85);
  float r2 = rayStrength(raySource, baseDir, fragCoord, 23.0, 11.0, uSpeed * 0.62);
  float combined = r1 * 0.58 + r2 * 0.48;

  // Volumetric Shadow Cone cast by the user's mouse cursor blocking the golden light rays
  vec2 toPixel = fragCoord - raySource;
  vec2 toMouse = mousePos - raySource;
  float distP = length(toPixel);
  float distM = length(toMouse);
  float shadowMask = 1.0;
  float cursorRim = 0.0;

  if (uMouseInfluence > 0.0 && distM > 8.0) {
    vec2 dirP = toPixel / max(distP, 1e-4);
    vec2 dirM = toMouse / max(distM, 1e-4);
    // Angular & perpendicular distance from ray through cursor
    float proj = dot(toPixel, dirM);
    float perpDist = length(toPixel - dirM * proj);
    float cursorRadius = uResolution.y * 0.048;
    // Shadow widens gently behind the cursor like a physical volumetric penumbra
    float behindFactor = smoothstep(distM - cursorRadius * 0.4, distM + cursorRadius * 1.8, distP);
    float coneRadius = cursorRadius * (1.0 + max(0.0, distP - distM) / max(distM, 80.0) * 1.15);
    float penumbra = smoothstep(coneRadius * 0.45, coneRadius * 1.65, perpDist);
    float shadow = mix(0.14, 1.0, penumbra);
    shadowMask = mix(1.0, shadow, behindFactor);

    // Subtle luminous halo around the cursor itself where light grazes the shadow caster
    float dCursor = length(fragCoord - mousePos);
    cursorRim = exp(-pow((dCursor - cursorRadius * 0.85) / (cursorRadius * 0.7), 2.0)) * 0.22;
  }

  // Soft zenith atmospheric crown halo
  float zenithDist = length((uv - vec2(0.5, 1.04)) * vec2(uResolution.x / uResolution.y, 1.0));
  float zenithHalo = exp(-pow(zenithDist * 1.45, 2.0)) * 0.95;

  // Atmospheric volumetric haze shimmer
  float haze = fbm(vec2(uv.x * 3.5, uv.y * 2.5 - uTime * 0.06));
  float beam = ((combined * shadowMask) * (1.0 - uNoiseAmount * 0.35 + uNoiseAmount * haze * 0.7) + zenithHalo * 0.52 + cursorRim) * uReveal;

  // Color gradient from radiant incandescent cream-white core to warm celestial gold
  vec3 coreColor = mix(uColorSecondary, vec3(1.0, 0.98, 0.92), smoothstep(0.35, 1.15, beam));
  vec3 light = mix(uColorPrimary, coreColor, smoothstep(0.1, 0.85, beam)) * beam * 1.45;

  // Twinkling floating golden dust particles illuminated inside the rays
  if (uDust > 0.0) {
    vec2 aspectUv = vec2(uv.x * (uResolution.x / uResolution.y), uv.y);
    float m = dustMotes(aspectUv, 10.0, uTime, 1.0) + 0.65 * dustMotes(aspectUv, 17.0, uTime * 0.8, 5.0);
    light += vec3(1.0, 0.94, 0.76) * m * (0.25 + combined * 1.4) * uDust * uReveal;
  }

  // Filmic saturation & smooth tone-mapping (zero harsh edges!)
  float luma = dot(light, vec3(0.2126, 0.7152, 0.0722));
  light = max(mix(vec3(luma), light, uSaturation), 0.0);
  vec3 mapped = 1.0 - exp(-light * 1.15);

  float dither = (fract(52.9829189 * fract(dot(fragCoord, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  vec3 finalRgb = clamp(mapped + dither, 0.0, 1.0);
  float alpha = clamp(max(finalRgb.r, max(finalRgb.g, finalRgb.b)), 0.0, 1.0);

  fragColor = vec4(finalRgb * alpha, alpha);
}`;

function parseHexColor(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.replace(/./g, (c) => c + c) : clean;
  if (!/^[0-9a-f]{6}$/i.test(full)) return [1, 0.85, 0.45];
  return [
    parseInt(full.slice(0, 2), 16) / 255,
    parseInt(full.slice(2, 4), 16) / 255,
    parseInt(full.slice(4, 6), 16) / 255,
  ];
}

/**
 * React Bits <LightRays /> — Authentic WebGL2 Volumetric Atmospheric Light Rays Shader.
 * Soft organic FBM god-rays descending from top-center with celestial zenith glow & floating dust motes.
 */
export function LightRays({
  raysColor = "#f59e0b",
  secondaryColor = "#fef08a",
  raysSpeed = 0.85,
  lightSpread = 1.15,
  rayLength = 1.55,
  fadeDistance = 1.25,
  saturation = 1.18,
  followMouse = true,
  mouseInfluence = 0.14,
  noiseAmount = 0.42,
  distortion = 0.18,
  dustAmount = 0.55,
  className = "",
  style,
}: LightRaysProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = vs && fs ? gl.createProgram() : null;
    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const vao = gl.createVertexArray();
    const u = {
      res: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      c1: gl.getUniformLocation(program, "uColorPrimary"),
      c2: gl.getUniformLocation(program, "uColorSecondary"),
      speed: gl.getUniformLocation(program, "uSpeed"),
      spread: gl.getUniformLocation(program, "uSpread"),
      rayLen: gl.getUniformLocation(program, "uRayLength"),
      fade: gl.getUniformLocation(program, "uFadeDistance"),
      sat: gl.getUniformLocation(program, "uSaturation"),
      mouse: gl.getUniformLocation(program, "uMouse"),
      mouseInf: gl.getUniformLocation(program, "uMouseInfluence"),
      noise: gl.getUniformLocation(program, "uNoiseAmount"),
      distort: gl.getUniformLocation(program, "uDistortion"),
      dust: gl.getUniformLocation(program, "uDust"),
      reveal: gl.getUniformLocation(program, "uReveal"),
    };

    const c1 = parseHexColor(raysColor);
    const c2 = parseHexColor(secondaryColor);
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let raf = 0;
    let start = performance.now();

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!followMouse) return;
      const rect = container.getBoundingClientRect();
      mouse.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      mouse.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    window.addEventListener("pointermove", onMove, { passive: true });
    resize();

    const render = (now: number) => {
      const elapsed = (now - start) / 1000;
      const reveal = Math.min(1, elapsed / 1.1);
      const smoothReveal = 1 - Math.pow(1 - reveal, 3);
      mouse.x += (mouse.tx - mouse.x) * 0.22;
      mouse.y += (mouse.ty - mouse.y) * 0.22;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.time, elapsed);
      gl.uniform3f(u.c1, c1[0], c1[1], c1[2]);
      gl.uniform3f(u.c2, c2[0], c2[1], c2[2]);
      gl.uniform1f(u.speed, raysSpeed);
      gl.uniform1f(u.spread, lightSpread);
      gl.uniform1f(u.rayLen, rayLength);
      gl.uniform1f(u.fade, fadeDistance);
      gl.uniform1f(u.sat, saturation);
      gl.uniform2f(u.mouse, mouse.x, mouse.y);
      gl.uniform1f(u.mouseInf, followMouse ? mouseInfluence : 0);
      gl.uniform1f(u.noise, noiseAmount);
      gl.uniform1f(u.distort, distortion);
      gl.uniform1f(u.dust, dustAmount);
      gl.uniform1f(u.reveal, smoothReveal);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      raf = requestAnimationFrame(render);
    };
    start = performance.now();
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        gl.deleteProgram(program);
      }
    };
  }, [
    raysColor,
    secondaryColor,
    raysSpeed,
    lightSpread,
    rayLength,
    fadeDistance,
    saturation,
    followMouse,
    mouseInfluence,
    noiseAmount,
    distortion,
    dustAmount,
  ]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`.trim()}
      style={style}
    >
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden="true" />
    </div>
  );
}

export default LightRays;
